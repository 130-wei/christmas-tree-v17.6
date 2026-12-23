/*! Grand Luxury Tree v17.18.0 bundle (includes three.js, MIT License) */
"use strict";(()=>{var fu=1,ap=2,Di=3,er=0,Mn=1,li=2;var mu=0,Ta=1,ft=2;var fr=100;var $l=204,ec=205;var gu=0,sp=1,op=2,Qi=0,lp=1,ih=2,cp=3,hp=4,dp=5,up=6;var vu=300,oa=301,la=302,tc=303,nc=304,Vo=306,ns=1e3,Oi=1001,ic=1002,An=1003,Uh=1004;var ml=1005;var Hn=1006,pp=1007;var ca=1008;var vr=1009;var rh=1012,yu=1013,Zi=1014,Ji=1015,ai=1016,_u=1017,Mu=1018,yr=1020;var gi=1023;var _r=1026,ha=1027;var xu=1029;var bu=1031,Su=1033,gl=33776,vl=33777,yl=33778,_l=33779,Dh=35840,Nh=35841,Oh=35842,Bh=35843,Eu=36196,Fh=37492,zh=37496,Hh=37808,kh=37809,Gh=37810,Vh=37811,Wh=37812,Xh=37813,jh=37814,Yh=37815,qh=37816,Zh=37817,Jh=37818,Kh=37819,Qh=37820,$h=37821,Ml=36492,ed=36494,td=36495;var nd=36284,id=36285,rd=36286;var ho=2300,uo=2301,xl=2302,ad=2400,sd=2401,od=2402;var Tu=3e3,Mr=3001;var vi="",Vt="srgb",Bi="srgb-linear",ah="display-p3",Wo="display-p3-linear",po="linear",kt="srgb",fo="rec709",mo="p3";var Or=7680;var rc=35044,ci=35048;var ld="300 es",ac=1035,da=2e3,go=2001,tr=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let i=this._listeners;return i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let i=this._listeners[e];if(i!==void 0){let r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let t=this._listeners[e.type];if(t!==void 0){e.target=this;let i=t.slice(0);for(let r=0,a=i.length;r<a;r++)i[r].call(this,e);e.target=null}}},yn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],cd=1234567,ra=Math.PI/180,ua=180/Math.PI;function _i(){let n=4294967295*Math.random()|0,e=4294967295*Math.random()|0,t=4294967295*Math.random()|0,i=4294967295*Math.random()|0;return(yn[255&n]+yn[n>>8&255]+yn[n>>16&255]+yn[n>>24&255]+"-"+yn[255&e]+yn[e>>8&255]+"-"+yn[e>>16&15|64]+yn[e>>24&255]+"-"+yn[63&t|128]+yn[t>>8&255]+"-"+yn[t>>16&255]+yn[t>>24&255]+yn[255&i]+yn[i>>8&255]+yn[i>>16&255]+yn[i>>24&255]).toLowerCase()}function dn(n,e,t){return Math.max(e,Math.min(t,n))}function sc(n,e){return(n%e+e)%e}function Ja(n,e,t){return(1-t)*n+t*e}function oc(n){return(n&n-1)==0&&n!==0}function vo(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function yi(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Bt(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(4294967295*n);case Uint16Array:return Math.round(65535*n);case Uint8Array:return Math.round(255*n);case Int32Array:return Math.round(2147483647*n);case Int16Array:return Math.round(32767*n);case Int8Array:return Math.round(127*n);default:throw new Error("Invalid component type.")}}var nn={DEG2RAD:ra,RAD2DEG:ua,generateUUID:_i,clamp:dn,euclideanModulo:sc,mapLinear:function(n,e,t,i,r){return i+(n-e)*(r-i)/(t-e)},inverseLerp:function(n,e,t){return n!==e?(t-n)/(e-n):0},lerp:Ja,damp:function(n,e,t,i){return Ja(n,e,1-Math.exp(-t*i))},pingpong:function(n,e=1){return e-Math.abs(sc(n,2*e)-e)},smoothstep:function(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e))*n*(3-2*n)},smootherstep:function(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e))*n*n*(n*(6*n-15)+10)},randInt:function(n,e){return n+Math.floor(Math.random()*(e-n+1))},randFloat:function(n,e){return n+Math.random()*(e-n)},randFloatSpread:function(n){return n*(.5-Math.random())},seededRandom:function(n){n!==void 0&&(cd=n);let e=cd+=1831565813;return e=Math.imul(e^e>>>15,1|e),e^=e+Math.imul(e^e>>>7,61|e),((e^e>>>14)>>>0)/4294967296},degToRad:function(n){return n*ra},radToDeg:function(n){return n*ua},isPowerOfTwo:oc,ceilPowerOfTwo:function(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))},floorPowerOfTwo:vo,setQuaternionFromProperEuler:function(n,e,t,i,r){let a=Math.cos,s=Math.sin,o=a(t/2),l=s(t/2),c=a((e+i)/2),h=s((e+i)/2),p=a((e-i)/2),u=s((e-i)/2),m=a((i-e)/2),g=s((i-e)/2);switch(r){case"XYX":n.set(o*h,l*p,l*u,o*c);break;case"YZY":n.set(l*u,o*h,l*p,o*c);break;case"ZXZ":n.set(l*p,l*u,o*h,o*c);break;case"XZX":n.set(o*h,l*g,l*m,o*c);break;case"YXY":n.set(l*m,o*h,l*g,o*c);break;case"ZYZ":n.set(l*g,l*m,o*h,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}},normalize:Bt,denormalize:yi},Ee=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(dn(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),r=Math.sin(t),a=this.x-e.x,s=this.y-e.y;return this.x=a*i-s*r+e.x,this.y=a*r+s*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},wt=class n{constructor(e,t,i,r,a,s,o,l,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,a,s,o,l,c)}set(e,t,i,r,a,s,o,l,c){let h=this.elements;return h[0]=e,h[1]=r,h[2]=o,h[3]=t,h[4]=a,h[5]=l,h[6]=i,h[7]=s,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,a=this.elements,s=i[0],o=i[3],l=i[6],c=i[1],h=i[4],p=i[7],u=i[2],m=i[5],g=i[8],M=r[0],f=r[3],b=r[6],v=r[1],_=r[4],R=r[7],w=r[2],C=r[5],N=r[8];return a[0]=s*M+o*v+l*w,a[3]=s*f+o*_+l*C,a[6]=s*b+o*R+l*N,a[1]=c*M+h*v+p*w,a[4]=c*f+h*_+p*C,a[7]=c*b+h*R+p*N,a[2]=u*M+m*v+g*w,a[5]=u*f+m*_+g*C,a[8]=u*b+m*R+g*N,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],r=e[2],a=e[3],s=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*s*h-t*o*c-i*a*h+i*o*l+r*a*c-r*s*l}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],a=e[3],s=e[4],o=e[5],l=e[6],c=e[7],h=e[8],p=h*s-o*c,u=o*l-h*a,m=c*a-s*l,g=t*p+i*u+r*m;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let M=1/g;return e[0]=p*M,e[1]=(r*c-h*i)*M,e[2]=(o*i-r*s)*M,e[3]=u*M,e[4]=(h*t-r*l)*M,e[5]=(r*a-o*t)*M,e[6]=m*M,e[7]=(i*l-c*t)*M,e[8]=(s*t-i*a)*M,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,a,s,o){let l=Math.cos(a),c=Math.sin(a);return this.set(i*l,i*c,-i*(l*s+c*o)+s+e,-r*c,r*l,-r*(-c*s+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(bl.makeScale(e,t)),this}rotate(e){return this.premultiply(bl.makeRotation(-e)),this}translate(e,t){return this.premultiply(bl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},bl=new wt;function wu(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function yo(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function fp(){let n=yo("canvas");return n.style.display="block",n}var hd={};function Ka(n){n in hd||(hd[n]=!0,console.warn(n))}var dd=new wt().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),ud=new wt().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),Rs={[Bi]:{transfer:po,primaries:fo,toReference:n=>n,fromReference:n=>n},[Vt]:{transfer:kt,primaries:fo,toReference:n=>n.convertSRGBToLinear(),fromReference:n=>n.convertLinearToSRGB()},[Wo]:{transfer:po,primaries:mo,toReference:n=>n.applyMatrix3(ud),fromReference:n=>n.applyMatrix3(dd)},[ah]:{transfer:kt,primaries:mo,toReference:n=>n.convertSRGBToLinear().applyMatrix3(ud),fromReference:n=>n.applyMatrix3(dd).convertLinearToSRGB()}},mp=new Set([Bi,Wo]),Ft={enabled:!0,_workingColorSpace:Bi,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(n){if(!mp.has(n))throw new Error(`Unsupported working color space, "${n}".`);this._workingColorSpace=n},convert:function(n,e,t){if(this.enabled===!1||e===t||!e||!t)return n;let i=Rs[e].toReference;return(0,Rs[t].fromReference)(i(n))},fromWorkingColorSpace:function(n,e){return this.convert(n,this._workingColorSpace,e)},toWorkingColorSpace:function(n,e){return this.convert(n,e,this._workingColorSpace)},getPrimaries:function(n){return Rs[n].primaries},getTransfer:function(n){return n===vi?po:Rs[n].transfer}};function aa(n){return n<.04045?.0773993808*n:Math.pow(.9478672986*n+.0521327014,2.4)}function Sl(n){return n<.0031308?12.92*n:1.055*Math.pow(n,.41666)-.055}var Br,_o=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Br===void 0&&(Br=yo("canvas")),Br.width=e.width,Br.height=e.height;let i=Br.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=Br}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=yo("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let r=i.getImageData(0,0,e.width,e.height),a=r.data;for(let s=0;s<a.length;s++)a[s]=255*aa(a[s]/255);return i.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(255*aa(t[i]/255)):t[i]=aa(t[i]);return{data:t,width:e.width,height:e.height}}return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},gp=0,Mo=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:gp++}),this.uuid=_i(),this.data=e,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let a;if(Array.isArray(r)){a=[];for(let s=0,o=r.length;s<o;s++)r[s].isDataTexture?a.push(El(r[s].image)):a.push(El(r[s]))}else a=El(r);i.url=a}return t||(e.images[this.uuid]=i),i}};function El(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?_o.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var vp=0,In=class n extends tr{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=1001,r=1001,a=1006,s=1008,o=1023,l=1009,c=n.DEFAULT_ANISOTROPY,h=""){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:vp++}),this.uuid=_i(),this.name="",this.source=new Mo(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=a,this.minFilter=s,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Ee(0,0),this.repeat=new Ee(1,1),this.center=new Ee(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new wt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof h=="string"?this.colorSpace=h:(Ka("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=h===Mr?Vt:vi),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==vu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ns:e.x=e.x-Math.floor(e.x);break;case Oi:e.x=e.x<0?0:1;break;case ic:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case ns:e.y=e.y-Math.floor(e.y);break;case Oi:e.y=e.y<0?0:1;break;case ic:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return Ka("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===Vt?Mr:Tu}set encoding(e){Ka("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=e===Mr?Vt:vi}};In.DEFAULT_IMAGE=null,In.DEFAULT_MAPPING=vu,In.DEFAULT_ANISOTROPY=1;var Ot=class n{constructor(e=0,t=0,i=0,r=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,a=this.w,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r+s[12]*a,this.y=s[1]*t+s[5]*i+s[9]*r+s[13]*a,this.z=s[2]*t+s[6]*i+s[10]*r+s[14]*a,this.w=s[3]*t+s[7]*i+s[11]*r+s[15]*a,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,a,l=e.elements,c=l[0],h=l[4],p=l[8],u=l[1],m=l[5],g=l[9],M=l[2],f=l[6],b=l[10];if(Math.abs(h-u)<.01&&Math.abs(p-M)<.01&&Math.abs(g-f)<.01){if(Math.abs(h+u)<.1&&Math.abs(p+M)<.1&&Math.abs(g+f)<.1&&Math.abs(c+m+b-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let _=(c+1)/2,R=(m+1)/2,w=(b+1)/2,C=(h+u)/4,N=(p+M)/4,V=(g+f)/4;return _>R&&_>w?_<.01?(i=0,r=.707106781,a=.707106781):(i=Math.sqrt(_),r=C/i,a=N/i):R>w?R<.01?(i=.707106781,r=0,a=.707106781):(r=Math.sqrt(R),i=C/r,a=V/r):w<.01?(i=.707106781,r=.707106781,a=0):(a=Math.sqrt(w),i=N/a,r=V/a),this.set(i,r,a,t),this}let v=Math.sqrt((f-g)*(f-g)+(p-M)*(p-M)+(u-h)*(u-h));return Math.abs(v)<.001&&(v=1),this.x=(f-g)/v,this.y=(p-M)/v,this.z=(u-h)/v,this.w=Math.acos((c+m+b-1)/2),this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},lc=class extends tr{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Ot(0,0,e,t),this.scissorTest=!1,this.viewport=new Ot(0,0,e,t);let r={width:e,height:t,depth:1};i.encoding!==void 0&&(Ka("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),i.colorSpace=i.encoding===Mr?Vt:vi),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Hn,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},i),this.texture=new In(r,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=i.generateMipmaps,this.texture.internalFormat=i.internalFormat,this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}setSize(e,t,i=1){this.width===e&&this.height===t&&this.depth===i||(this.width=e,this.height=t,this.depth=i,this.texture.image.width=e,this.texture.image.height=t,this.texture.image.depth=i,this.dispose()),this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.texture=e.texture.clone(),this.texture.isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new Mo(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Rn=class extends lc{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},xo=class extends In{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=An,this.minFilter=An,this.wrapR=Oi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var cc=class extends In{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=An,this.minFilter=An,this.wrapR=Oi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var kn=class{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,a,s,o){let l=i[r+0],c=i[r+1],h=i[r+2],p=i[r+3],u=a[s+0],m=a[s+1],g=a[s+2],M=a[s+3];if(o===0)return e[t+0]=l,e[t+1]=c,e[t+2]=h,void(e[t+3]=p);if(o===1)return e[t+0]=u,e[t+1]=m,e[t+2]=g,void(e[t+3]=M);if(p!==M||l!==u||c!==m||h!==g){let f=1-o,b=l*u+c*m+h*g+p*M,v=b>=0?1:-1,_=1-b*b;if(_>Number.EPSILON){let w=Math.sqrt(_),C=Math.atan2(w,b*v);f=Math.sin(f*C)/w,o=Math.sin(o*C)/w}let R=o*v;if(l=l*f+u*R,c=c*f+m*R,h=h*f+g*R,p=p*f+M*R,f===1-o){let w=1/Math.sqrt(l*l+c*c+h*h+p*p);l*=w,c*=w,h*=w,p*=w}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=p}static multiplyQuaternionsFlat(e,t,i,r,a,s){let o=i[r],l=i[r+1],c=i[r+2],h=i[r+3],p=a[s],u=a[s+1],m=a[s+2],g=a[s+3];return e[t]=o*g+h*p+l*m-c*u,e[t+1]=l*g+h*u+c*p-o*m,e[t+2]=c*g+h*m+o*u-l*p,e[t+3]=h*g-o*p-l*u-c*m,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,r=e._y,a=e._z,s=e._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(r/2),p=o(a/2),u=l(i/2),m=l(r/2),g=l(a/2);switch(s){case"XYZ":this._x=u*h*p+c*m*g,this._y=c*m*p-u*h*g,this._z=c*h*g+u*m*p,this._w=c*h*p-u*m*g;break;case"YXZ":this._x=u*h*p+c*m*g,this._y=c*m*p-u*h*g,this._z=c*h*g-u*m*p,this._w=c*h*p+u*m*g;break;case"ZXY":this._x=u*h*p-c*m*g,this._y=c*m*p+u*h*g,this._z=c*h*g+u*m*p,this._w=c*h*p-u*m*g;break;case"ZYX":this._x=u*h*p-c*m*g,this._y=c*m*p+u*h*g,this._z=c*h*g-u*m*p,this._w=c*h*p+u*m*g;break;case"YZX":this._x=u*h*p+c*m*g,this._y=c*m*p+u*h*g,this._z=c*h*g-u*m*p,this._w=c*h*p-u*m*g;break;case"XZY":this._x=u*h*p-c*m*g,this._y=c*m*p-u*h*g,this._z=c*h*g+u*m*p,this._w=c*h*p+u*m*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+s)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],r=t[4],a=t[8],s=t[1],o=t[5],l=t[9],c=t[2],h=t[6],p=t[10],u=i+o+p;if(u>0){let m=.5/Math.sqrt(u+1);this._w=.25/m,this._x=(h-l)*m,this._y=(a-c)*m,this._z=(s-r)*m}else if(i>o&&i>p){let m=2*Math.sqrt(1+i-o-p);this._w=(h-l)/m,this._x=.25*m,this._y=(r+s)/m,this._z=(a+c)/m}else if(o>p){let m=2*Math.sqrt(1+o-i-p);this._w=(a-c)/m,this._x=(r+s)/m,this._y=.25*m,this._z=(l+h)/m}else{let m=2*Math.sqrt(1+p-i-o);this._w=(s-r)/m,this._x=(a+c)/m,this._y=(l+h)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(dn(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,r=e._y,a=e._z,s=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=i*h+s*o+r*c-a*l,this._y=r*h+s*l+a*o-i*c,this._z=a*h+s*c+i*l-r*o,this._w=s*h-i*o-r*l-a*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,r=this._y,a=this._z,s=this._w,o=s*e._w+i*e._x+r*e._y+a*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=s,this._x=i,this._y=r,this._z=a,this;let l=1-o*o;if(l<=Number.EPSILON){let m=1-t;return this._w=m*s+t*this._w,this._x=m*i+t*this._x,this._y=m*r+t*this._y,this._z=m*a+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,o),p=Math.sin((1-t)*h)/c,u=Math.sin(t*h)/c;return this._w=s*p+this._w*u,this._x=i*p+this._x*u,this._y=r*p+this._y*u,this._z=a*p+this._z*u,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=Math.random(),t=Math.sqrt(1-e),i=Math.sqrt(e),r=2*Math.PI*Math.random(),a=2*Math.PI*Math.random();return this.set(t*Math.cos(r),i*Math.sin(a),i*Math.cos(a),t*Math.sin(r))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},D=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(pd.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(pd.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,r=this.z,a=e.elements;return this.x=a[0]*t+a[3]*i+a[6]*r,this.y=a[1]*t+a[4]*i+a[7]*r,this.z=a[2]*t+a[5]*i+a[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,a=e.elements,s=1/(a[3]*t+a[7]*i+a[11]*r+a[15]);return this.x=(a[0]*t+a[4]*i+a[8]*r+a[12])*s,this.y=(a[1]*t+a[5]*i+a[9]*r+a[13])*s,this.z=(a[2]*t+a[6]*i+a[10]*r+a[14])*s,this}applyQuaternion(e){let t=this.x,i=this.y,r=this.z,a=e.x,s=e.y,o=e.z,l=e.w,c=2*(s*r-o*i),h=2*(o*t-a*r),p=2*(a*i-s*t);return this.x=t+l*c+s*p-o*h,this.y=i+l*h+o*c-a*p,this.z=r+l*p+a*h-s*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,r=this.z,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*r,this.y=a[1]*t+a[5]*i+a[9]*r,this.z=a[2]*t+a[6]*i+a[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,r=e.y,a=e.z,s=t.x,o=t.y,l=t.z;return this.x=r*l-a*o,this.y=a*s-i*l,this.z=i*o-r*s,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Tl.copy(this).projectOnVector(e),this.sub(Tl)}reflect(e){return this.sub(Tl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(dn(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,4*t)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,3*t)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=2*(Math.random()-.5),t=Math.random()*Math.PI*2,i=Math.sqrt(1-e**2);return this.x=i*Math.cos(t),this.y=i*Math.sin(t),this.z=e,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Tl=new D,pd=new kn,si=class{constructor(e=new D(1/0,1/0,1/0),t=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(ti.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(ti.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=ti.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let a=i.getAttribute("position");if(t===!0&&a!==void 0&&e.isInstancedMesh!==!0)for(let s=0,o=a.count;s<o;s++)e.isMesh===!0?e.getVertexPosition(s,ti):ti.fromBufferAttribute(a,s),ti.applyMatrix4(e.matrixWorld),this.expandByPoint(ti);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Cs.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Cs.copy(i.boundingBox)),Cs.applyMatrix4(e.matrixWorld),this.union(Cs)}let r=e.children;for(let a=0,s=r.length;a<s;a++)this.expandByObject(r[a],t);return this}containsPoint(e){return!(e.x<this.min.x||e.x>this.max.x||e.y<this.min.y||e.y>this.max.y||e.z<this.min.z||e.z>this.max.z)}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return!(e.max.x<this.min.x||e.min.x>this.max.x||e.max.y<this.min.y||e.min.y>this.max.y||e.max.z<this.min.z||e.min.z>this.max.z)}intersectsSphere(e){return this.clampPoint(e.center,ti),ti.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(za),Ps.subVectors(this.max,za),Fr.subVectors(e.a,za),zr.subVectors(e.b,za),Hr.subVectors(e.c,za),Wi.subVectors(zr,Fr),Xi.subVectors(Hr,zr),cr.subVectors(Fr,Hr);let t=[0,-Wi.z,Wi.y,0,-Xi.z,Xi.y,0,-cr.z,cr.y,Wi.z,0,-Wi.x,Xi.z,0,-Xi.x,cr.z,0,-cr.x,-Wi.y,Wi.x,0,-Xi.y,Xi.x,0,-cr.y,cr.x,0];return!!wl(t,Fr,zr,Hr,Ps)&&(t=[1,0,0,0,1,0,0,0,1],!!wl(t,Fr,zr,Hr,Ps)&&(Ls.crossVectors(Wi,Xi),t=[Ls.x,Ls.y,Ls.z],wl(t,Fr,zr,Hr,Ps)))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ti).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=.5*this.getSize(ti).length()),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(Ci[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ci[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ci[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ci[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ci[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ci[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ci[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ci[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ci)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},Ci=[new D,new D,new D,new D,new D,new D,new D,new D],ti=new D,Cs=new si,Fr=new D,zr=new D,Hr=new D,Wi=new D,Xi=new D,cr=new D,za=new D,Ps=new D,Ls=new D,hr=new D;function wl(n,e,t,i,r){for(let a=0,s=n.length-3;a<=s;a+=3){hr.fromArray(n,a);let o=r.x*Math.abs(hr.x)+r.y*Math.abs(hr.y)+r.z*Math.abs(hr.z),l=e.dot(hr),c=t.dot(hr),h=i.dot(hr);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var yp=new si,Ha=new D,Al=new D,oi=class{constructor(e=new D,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):yp.setFromPoints(e).getCenter(i);let r=0;for(let a=0,s=e.length;a<s;a++)r=Math.max(r,i.distanceToSquared(e[a]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ha.subVectors(e,this.center);let t=Ha.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),r=.5*(i-this.radius);this.center.addScaledVector(Ha,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Al.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ha.copy(e.center).add(Al)),this.expandByPoint(Ha.copy(e.center).sub(Al))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},Pi=new D,Rl=new D,Is=new D,ji=new D,Cl=new D,Us=new D,Pl=new D,pa=class{constructor(e=new D,t=new D(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Pi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Pi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Pi.copy(this.origin).addScaledVector(this.direction,t),Pi.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){Rl.copy(e).add(t).multiplyScalar(.5),Is.copy(t).sub(e).normalize(),ji.copy(this.origin).sub(Rl);let a=.5*e.distanceTo(t),s=-this.direction.dot(Is),o=ji.dot(this.direction),l=-ji.dot(Is),c=ji.lengthSq(),h=Math.abs(1-s*s),p,u,m,g;if(h>0)if(p=s*l-o,u=s*o-l,g=a*h,p>=0)if(u>=-g)if(u<=g){let M=1/h;p*=M,u*=M,m=p*(p+s*u+2*o)+u*(s*p+u+2*l)+c}else u=a,p=Math.max(0,-(s*u+o)),m=-p*p+u*(u+2*l)+c;else u=-a,p=Math.max(0,-(s*u+o)),m=-p*p+u*(u+2*l)+c;else u<=-g?(p=Math.max(0,-(-s*a+o)),u=p>0?-a:Math.min(Math.max(-a,-l),a),m=-p*p+u*(u+2*l)+c):u<=g?(p=0,u=Math.min(Math.max(-a,-l),a),m=u*(u+2*l)+c):(p=Math.max(0,-(s*a+o)),u=p>0?a:Math.min(Math.max(-a,-l),a),m=-p*p+u*(u+2*l)+c);else u=s>0?-a:a,p=Math.max(0,-(s*u+o)),m=-p*p+u*(u+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,p),r&&r.copy(Rl).addScaledVector(Is,u),m}intersectSphere(e,t){Pi.subVectors(e.center,this.origin);let i=Pi.dot(this.direction),r=Pi.dot(Pi)-i*i,a=e.radius*e.radius;if(r>a)return null;let s=Math.sqrt(a-r),o=i-s,l=i+s;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0?!0:e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,a,s,o,l,c=1/this.direction.x,h=1/this.direction.y,p=1/this.direction.z,u=this.origin;return c>=0?(i=(e.min.x-u.x)*c,r=(e.max.x-u.x)*c):(i=(e.max.x-u.x)*c,r=(e.min.x-u.x)*c),h>=0?(a=(e.min.y-u.y)*h,s=(e.max.y-u.y)*h):(a=(e.max.y-u.y)*h,s=(e.min.y-u.y)*h),i>s||a>r?null:((a>i||isNaN(i))&&(i=a),(s<r||isNaN(r))&&(r=s),p>=0?(o=(e.min.z-u.z)*p,l=(e.max.z-u.z)*p):(o=(e.max.z-u.z)*p,l=(e.min.z-u.z)*p),i>l||o>r?null:((o>i||i!=i)&&(i=o),(l<r||r!=r)&&(r=l),r<0?null:this.at(i>=0?i:r,t)))}intersectsBox(e){return this.intersectBox(e,Pi)!==null}intersectTriangle(e,t,i,r,a){Cl.subVectors(t,e),Us.subVectors(i,e),Pl.crossVectors(Cl,Us);let s,o=this.direction.dot(Pl);if(o>0){if(r)return null;s=1}else{if(!(o<0))return null;s=-1,o=-o}ji.subVectors(this.origin,e);let l=s*this.direction.dot(Us.crossVectors(ji,Us));if(l<0)return null;let c=s*this.direction.dot(Cl.cross(ji));if(c<0||l+c>o)return null;let h=-s*ji.dot(Pl);return h<0?null:this.at(h/o,a)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},xt=class n{constructor(e,t,i,r,a,s,o,l,c,h,p,u,m,g,M,f){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,a,s,o,l,c,h,p,u,m,g,M,f)}set(e,t,i,r,a,s,o,l,c,h,p,u,m,g,M,f){let b=this.elements;return b[0]=e,b[4]=t,b[8]=i,b[12]=r,b[1]=a,b[5]=s,b[9]=o,b[13]=l,b[2]=c,b[6]=h,b[10]=p,b[14]=u,b[3]=m,b[7]=g,b[11]=M,b[15]=f,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,r=1/kr.setFromMatrixColumn(e,0).length(),a=1/kr.setFromMatrixColumn(e,1).length(),s=1/kr.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*a,t[5]=i[5]*a,t[6]=i[6]*a,t[7]=0,t[8]=i[8]*s,t[9]=i[9]*s,t[10]=i[10]*s,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,r=e.y,a=e.z,s=Math.cos(i),o=Math.sin(i),l=Math.cos(r),c=Math.sin(r),h=Math.cos(a),p=Math.sin(a);if(e.order==="XYZ"){let u=s*h,m=s*p,g=o*h,M=o*p;t[0]=l*h,t[4]=-l*p,t[8]=c,t[1]=m+g*c,t[5]=u-M*c,t[9]=-o*l,t[2]=M-u*c,t[6]=g+m*c,t[10]=s*l}else if(e.order==="YXZ"){let u=l*h,m=l*p,g=c*h,M=c*p;t[0]=u+M*o,t[4]=g*o-m,t[8]=s*c,t[1]=s*p,t[5]=s*h,t[9]=-o,t[2]=m*o-g,t[6]=M+u*o,t[10]=s*l}else if(e.order==="ZXY"){let u=l*h,m=l*p,g=c*h,M=c*p;t[0]=u-M*o,t[4]=-s*p,t[8]=g+m*o,t[1]=m+g*o,t[5]=s*h,t[9]=M-u*o,t[2]=-s*c,t[6]=o,t[10]=s*l}else if(e.order==="ZYX"){let u=s*h,m=s*p,g=o*h,M=o*p;t[0]=l*h,t[4]=g*c-m,t[8]=u*c+M,t[1]=l*p,t[5]=M*c+u,t[9]=m*c-g,t[2]=-c,t[6]=o*l,t[10]=s*l}else if(e.order==="YZX"){let u=s*l,m=s*c,g=o*l,M=o*c;t[0]=l*h,t[4]=M-u*p,t[8]=g*p+m,t[1]=p,t[5]=s*h,t[9]=-o*h,t[2]=-c*h,t[6]=m*p+g,t[10]=u-M*p}else if(e.order==="XZY"){let u=s*l,m=s*c,g=o*l,M=o*c;t[0]=l*h,t[4]=-p,t[8]=c*h,t[1]=u*p+M,t[5]=s*h,t[9]=m*p-g,t[2]=g*p-m,t[6]=o*h,t[10]=M*p+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(_p,e,Mp)}lookAt(e,t,i){let r=this.elements;return Fn.subVectors(e,t),Fn.lengthSq()===0&&(Fn.z=1),Fn.normalize(),Yi.crossVectors(i,Fn),Yi.lengthSq()===0&&(Math.abs(i.z)===1?Fn.x+=1e-4:Fn.z+=1e-4,Fn.normalize(),Yi.crossVectors(i,Fn)),Yi.normalize(),Ds.crossVectors(Fn,Yi),r[0]=Yi.x,r[4]=Ds.x,r[8]=Fn.x,r[1]=Yi.y,r[5]=Ds.y,r[9]=Fn.y,r[2]=Yi.z,r[6]=Ds.z,r[10]=Fn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,a=this.elements,s=i[0],o=i[4],l=i[8],c=i[12],h=i[1],p=i[5],u=i[9],m=i[13],g=i[2],M=i[6],f=i[10],b=i[14],v=i[3],_=i[7],R=i[11],w=i[15],C=r[0],N=r[4],V=r[8],H=r[12],j=r[1],se=r[5],k=r[9],te=r[13],re=r[2],_e=r[6],Pe=r[10],ce=r[14],he=r[3],me=r[7],J=r[11],K=r[15];return a[0]=s*C+o*j+l*re+c*he,a[4]=s*N+o*se+l*_e+c*me,a[8]=s*V+o*k+l*Pe+c*J,a[12]=s*H+o*te+l*ce+c*K,a[1]=h*C+p*j+u*re+m*he,a[5]=h*N+p*se+u*_e+m*me,a[9]=h*V+p*k+u*Pe+m*J,a[13]=h*H+p*te+u*ce+m*K,a[2]=g*C+M*j+f*re+b*he,a[6]=g*N+M*se+f*_e+b*me,a[10]=g*V+M*k+f*Pe+b*J,a[14]=g*H+M*te+f*ce+b*K,a[3]=v*C+_*j+R*re+w*he,a[7]=v*N+_*se+R*_e+w*me,a[11]=v*V+_*k+R*Pe+w*J,a[15]=v*H+_*te+R*ce+w*K,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],r=e[8],a=e[12],s=e[1],o=e[5],l=e[9],c=e[13],h=e[2],p=e[6],u=e[10],m=e[14];return e[3]*(+a*l*p-r*c*p-a*o*u+i*c*u+r*o*m-i*l*m)+e[7]*(+t*l*m-t*c*u+a*s*u-r*s*m+r*c*h-a*l*h)+e[11]*(+t*c*p-t*o*m-a*s*p+i*s*m+a*o*h-i*c*h)+e[15]*(-r*o*h-t*l*p+t*o*u+r*s*p-i*s*u+i*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],a=e[3],s=e[4],o=e[5],l=e[6],c=e[7],h=e[8],p=e[9],u=e[10],m=e[11],g=e[12],M=e[13],f=e[14],b=e[15],v=p*f*c-M*u*c+M*l*m-o*f*m-p*l*b+o*u*b,_=g*u*c-h*f*c-g*l*m+s*f*m+h*l*b-s*u*b,R=h*M*c-g*p*c+g*o*m-s*M*m-h*o*b+s*p*b,w=g*p*l-h*M*l-g*o*u+s*M*u+h*o*f-s*p*f,C=t*v+i*_+r*R+a*w;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let N=1/C;return e[0]=v*N,e[1]=(M*u*a-p*f*a-M*r*m+i*f*m+p*r*b-i*u*b)*N,e[2]=(o*f*a-M*l*a+M*r*c-i*f*c-o*r*b+i*l*b)*N,e[3]=(p*l*a-o*u*a-p*r*c+i*u*c+o*r*m-i*l*m)*N,e[4]=_*N,e[5]=(h*f*a-g*u*a+g*r*m-t*f*m-h*r*b+t*u*b)*N,e[6]=(g*l*a-s*f*a-g*r*c+t*f*c+s*r*b-t*l*b)*N,e[7]=(s*u*a-h*l*a+h*r*c-t*u*c-s*r*m+t*l*m)*N,e[8]=R*N,e[9]=(g*p*a-h*M*a-g*i*m+t*M*m+h*i*b-t*p*b)*N,e[10]=(s*M*a-g*o*a+g*i*c-t*M*c-s*i*b+t*o*b)*N,e[11]=(h*o*a-s*p*a-h*i*c+t*p*c+s*i*m-t*o*m)*N,e[12]=w*N,e[13]=(h*M*r-g*p*r+g*i*u-t*M*u-h*i*f+t*p*f)*N,e[14]=(g*o*r-s*M*r-g*i*l+t*M*l+s*i*f-t*o*f)*N,e[15]=(s*p*r-h*o*r+h*i*l-t*p*l-s*i*u+t*o*u)*N,this}scale(e){let t=this.elements,i=e.x,r=e.y,a=e.z;return t[0]*=i,t[4]*=r,t[8]*=a,t[1]*=i,t[5]*=r,t[9]*=a,t[2]*=i,t[6]*=r,t[10]*=a,t[3]*=i,t[7]*=r,t[11]*=a,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),r=Math.sin(t),a=1-i,s=e.x,o=e.y,l=e.z,c=a*s,h=a*o;return this.set(c*s+i,c*o-r*l,c*l+r*o,0,c*o+r*l,h*o+i,h*l-r*s,0,c*l-r*o,h*l+r*s,a*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,a,s){return this.set(1,i,a,0,e,1,s,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){let r=this.elements,a=t._x,s=t._y,o=t._z,l=t._w,c=a+a,h=s+s,p=o+o,u=a*c,m=a*h,g=a*p,M=s*h,f=s*p,b=o*p,v=l*c,_=l*h,R=l*p,w=i.x,C=i.y,N=i.z;return r[0]=(1-(M+b))*w,r[1]=(m+R)*w,r[2]=(g-_)*w,r[3]=0,r[4]=(m-R)*C,r[5]=(1-(u+b))*C,r[6]=(f+v)*C,r[7]=0,r[8]=(g+_)*N,r[9]=(f-v)*N,r[10]=(1-(u+M))*N,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){let r=this.elements,a=kr.set(r[0],r[1],r[2]).length(),s=kr.set(r[4],r[5],r[6]).length(),o=kr.set(r[8],r[9],r[10]).length();this.determinant()<0&&(a=-a),e.x=r[12],e.y=r[13],e.z=r[14],ni.copy(this);let l=1/a,c=1/s,h=1/o;return ni.elements[0]*=l,ni.elements[1]*=l,ni.elements[2]*=l,ni.elements[4]*=c,ni.elements[5]*=c,ni.elements[6]*=c,ni.elements[8]*=h,ni.elements[9]*=h,ni.elements[10]*=h,t.setFromRotationMatrix(ni),i.x=a,i.y=s,i.z=o,this}makePerspective(e,t,i,r,a,s,o=2e3){let l=this.elements,c=2*a/(t-e),h=2*a/(i-r),p=(t+e)/(t-e),u=(i+r)/(i-r),m,g;if(o===da)m=-(s+a)/(s-a),g=-2*s*a/(s-a);else{if(o!==go)throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);m=-s/(s-a),g=-s*a/(s-a)}return l[0]=c,l[4]=0,l[8]=p,l[12]=0,l[1]=0,l[5]=h,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,r,a,s,o=2e3){let l=this.elements,c=1/(t-e),h=1/(i-r),p=1/(s-a),u=(t+e)*c,m=(i+r)*h,g,M;if(o===da)g=(s+a)*p,M=-2*p;else{if(o!==go)throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);g=a*p,M=-1*p}return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-u,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-m,l[2]=0,l[6]=0,l[10]=M,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},kr=new D,ni=new xt,_p=new D(0,0,0),Mp=new D(1,1,1),Yi=new D,Ds=new D,Fn=new D,fd=new xt,md=new kn,bo=class n{constructor(e=0,t=0,i=0,r=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let r=e.elements,a=r[0],s=r[4],o=r[8],l=r[1],c=r[5],h=r[9],p=r[2],u=r[6],m=r[10];switch(t){case"XYZ":this._y=Math.asin(dn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,m),this._z=Math.atan2(-s,a)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-dn(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,m),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-p,a),this._z=0);break;case"ZXY":this._x=Math.asin(dn(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-p,m),this._z=Math.atan2(-s,c)):(this._y=0,this._z=Math.atan2(l,a));break;case"ZYX":this._y=Math.asin(-dn(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(u,m),this._z=Math.atan2(l,a)):(this._x=0,this._z=Math.atan2(-s,c));break;case"YZX":this._z=Math.asin(dn(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-p,a)):(this._x=0,this._y=Math.atan2(o,m));break;case"XZY":this._z=Math.asin(-dn(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,a)):(this._x=Math.atan2(-h,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return fd.makeRotationFromQuaternion(e),this.setFromRotationMatrix(fd,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return md.setFromEuler(this),this.setFromQuaternion(md,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};bo.DEFAULT_ORDER="XYZ";var So=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!=0}isEnabled(e){return(this.mask&(1<<e|0))!=0}},xp=0,gd=new D,Gr=new kn,Li=new xt,Ns=new D,ka=new D,bp=new D,Sp=new kn,vd=new D(1,0,0),yd=new D(0,1,0),_d=new D(0,0,1),Ep={type:"added"},Tp={type:"removed"},jt=class n extends tr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:xp++}),this.uuid=_i(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new D,t=new bo,i=new kn,r=new D(1,1,1);t._onChange((function(){i.setFromEuler(t,!1)})),i._onChange((function(){t.setFromQuaternion(i,void 0,!1)})),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new xt},normalMatrix:{value:new wt}}),this.matrix=new xt,this.matrixWorld=new xt,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new So,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Gr.setFromAxisAngle(e,t),this.quaternion.multiply(Gr),this}rotateOnWorldAxis(e,t){return Gr.setFromAxisAngle(e,t),this.quaternion.premultiply(Gr),this}rotateX(e){return this.rotateOnAxis(vd,e)}rotateY(e){return this.rotateOnAxis(yd,e)}rotateZ(e){return this.rotateOnAxis(_d,e)}translateOnAxis(e,t){return gd.copy(e).applyQuaternion(this.quaternion),this.position.add(gd.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(vd,e)}translateY(e){return this.translateOnAxis(yd,e)}translateZ(e){return this.translateOnAxis(_d,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Li.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Ns.copy(e):Ns.set(e,t,i);let r=this.parent;this.updateWorldMatrix(!0,!1),ka.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Li.lookAt(ka,Ns,this.up):Li.lookAt(Ns,ka,this.up),this.quaternion.setFromRotationMatrix(Li),r&&(Li.extractRotation(r.matrixWorld),Gr.setFromRotationMatrix(Li),this.quaternion.premultiply(Gr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.parent!==null&&e.parent.remove(e),e.parent=this,this.children.push(e),e.dispatchEvent(Ep)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Tp)),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Li.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Li.multiply(e.parent.matrixWorld)),e.applyMatrix4(Li),this.add(e),e.updateWorldMatrix(!1,!0),this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let r=this.children;for(let a=0,s=r.length;a<s;a++)r[a].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ka,e,bp),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ka,Sp,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,r=t.length;i<r;i++){let a=t[i];a.matrixWorldAutoUpdate!==!0&&e!==!0||a.updateMatrixWorld(e)}}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.matrixWorldAutoUpdate===!0&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),t===!0){let r=this.children;for(let a=0,s=r.length;a<s;a++){let o=r[a];o.matrixWorldAutoUpdate===!0&&o.updateWorldMatrix(!1,!0)}}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let r={};function a(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.visibility=this._visibility,r.active=this._active,r.bounds=this._bounds.map((o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()}))),r.maxGeometryCount=this._maxGeometryCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.geometryCount=this._geometryCount,r.matricesTexture=this._matricesTexture.toJSON(e),this.boundingSphere!==null&&(r.boundingSphere={center:r.boundingSphere.center.toArray(),radius:r.boundingSphere.radius}),this.boundingBox!==null&&(r.boundingBox={min:r.boundingBox.min.toArray(),max:r.boundingBox.max.toArray()})),this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=a(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let p=l[c];a(e.shapes,p)}else a(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(a(e.materials,this.material[l]));r.material=o}else r.material=a(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];r.animations.push(a(e.animations,l))}}if(t){let o=s(e.geometries),l=s(e.materials),c=s(e.textures),h=s(e.images),p=s(e.shapes),u=s(e.skeletons),m=s(e.animations),g=s(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),p.length>0&&(i.shapes=p),u.length>0&&(i.skeletons=u),m.length>0&&(i.animations=m),g.length>0&&(i.nodes=g)}return i.object=r,i;function s(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let r=e.children[i];this.add(r.clone())}return this}};jt.DEFAULT_UP=new D(0,1,0),jt.DEFAULT_MATRIX_AUTO_UPDATE=!0,jt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ii=new D,Ii=new D,Ll=new D,Ui=new D,Vr=new D,Wr=new D,Md=new D,Il=new D,Ul=new D,Dl=new D,Os=!1,Ki=class n{constructor(e=new D,t=new D,i=new D){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),ii.subVectors(e,t),r.cross(ii);let a=r.lengthSq();return a>0?r.multiplyScalar(1/Math.sqrt(a)):r.set(0,0,0)}static getBarycoord(e,t,i,r,a){ii.subVectors(r,t),Ii.subVectors(i,t),Ll.subVectors(e,t);let s=ii.dot(ii),o=ii.dot(Ii),l=ii.dot(Ll),c=Ii.dot(Ii),h=Ii.dot(Ll),p=s*c-o*o;if(p===0)return a.set(0,0,0),null;let u=1/p,m=(c*l-o*h)*u,g=(s*h-o*l)*u;return a.set(1-m-g,g,m)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,Ui)!==null&&Ui.x>=0&&Ui.y>=0&&Ui.x+Ui.y<=1}static getUV(e,t,i,r,a,s,o,l){return Os===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),Os=!0),this.getInterpolation(e,t,i,r,a,s,o,l)}static getInterpolation(e,t,i,r,a,s,o,l){return this.getBarycoord(e,t,i,r,Ui)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(a,Ui.x),l.addScaledVector(s,Ui.y),l.addScaledVector(o,Ui.z),l)}static isFrontFacing(e,t,i,r){return ii.subVectors(i,t),Ii.subVectors(e,t),ii.cross(Ii).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ii.subVectors(this.c,this.b),Ii.subVectors(this.a,this.b),.5*ii.cross(Ii).length()}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getUV(e,t,i,r,a){return Os===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),Os=!0),n.getInterpolation(e,this.a,this.b,this.c,t,i,r,a)}getInterpolation(e,t,i,r,a){return n.getInterpolation(e,this.a,this.b,this.c,t,i,r,a)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,r=this.b,a=this.c,s,o;Vr.subVectors(r,i),Wr.subVectors(a,i),Il.subVectors(e,i);let l=Vr.dot(Il),c=Wr.dot(Il);if(l<=0&&c<=0)return t.copy(i);Ul.subVectors(e,r);let h=Vr.dot(Ul),p=Wr.dot(Ul);if(h>=0&&p<=h)return t.copy(r);let u=l*p-h*c;if(u<=0&&l>=0&&h<=0)return s=l/(l-h),t.copy(i).addScaledVector(Vr,s);Dl.subVectors(e,a);let m=Vr.dot(Dl),g=Wr.dot(Dl);if(g>=0&&m<=g)return t.copy(a);let M=m*c-l*g;if(M<=0&&c>=0&&g<=0)return o=c/(c-g),t.copy(i).addScaledVector(Wr,o);let f=h*g-m*p;if(f<=0&&p-h>=0&&m-g>=0)return Md.subVectors(a,r),o=(p-h)/(p-h+(m-g)),t.copy(r).addScaledVector(Md,o);let b=1/(f+M+u);return s=M*b,o=u*b,t.copy(i).addScaledVector(Vr,s).addScaledVector(Wr,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Au={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},qi={h:0,s:0,l:0},Bs={h:0,s:0,l:0};function Nl(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+6*(e-n)*t:t<.5?e:t<2/3?n+6*(e-n)*(2/3-t):n}var qe=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Vt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(255&e)/255,Ft.toWorkingColorSpace(this,t),this}setRGB(e,t,i,r=Ft.workingColorSpace){return this.r=e,this.g=t,this.b=i,Ft.toWorkingColorSpace(this,r),this}setHSL(e,t,i,r=Ft.workingColorSpace){if(e=sc(e,1),t=dn(t,0,1),i=dn(i,0,1),t===0)this.r=this.g=this.b=i;else{let a=i<=.5?i*(1+t):i+t-i*t,s=2*i-a;this.r=Nl(s,a,e+1/3),this.g=Nl(s,a,e),this.b=Nl(s,a,e-1/3)}return Ft.toWorkingColorSpace(this,r),this}setStyle(e,t=Vt){function i(a){a!==void 0&&parseFloat(a)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let a,s=r[1],o=r[2];switch(s){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,t);if(a=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(a[4]),this.setRGB(Math.min(100,parseInt(a[1],10))/100,Math.min(100,parseInt(a[2],10))/100,Math.min(100,parseInt(a[3],10))/100,t);break;case"hsl":case"hsla":if(a=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let a=r[1],s=a.length;if(s===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,t);if(s===6)return this.setHex(parseInt(a,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Vt){let i=Au[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=aa(e.r),this.g=aa(e.g),this.b=aa(e.b),this}copyLinearToSRGB(e){return this.r=Sl(e.r),this.g=Sl(e.g),this.b=Sl(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Vt){return Ft.fromWorkingColorSpace(_n.copy(this),e),65536*Math.round(dn(255*_n.r,0,255))+256*Math.round(dn(255*_n.g,0,255))+Math.round(dn(255*_n.b,0,255))}getHexString(e=Vt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ft.workingColorSpace){Ft.fromWorkingColorSpace(_n.copy(this),t);let i=_n.r,r=_n.g,a=_n.b,s=Math.max(i,r,a),o=Math.min(i,r,a),l,c,h=(o+s)/2;if(o===s)l=0,c=0;else{let p=s-o;switch(c=h<=.5?p/(s+o):p/(2-s-o),s){case i:l=(r-a)/p+(r<a?6:0);break;case r:l=(a-i)/p+2;break;case a:l=(i-r)/p+4}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=Ft.workingColorSpace){return Ft.fromWorkingColorSpace(_n.copy(this),t),e.r=_n.r,e.g=_n.g,e.b=_n.b,e}getStyle(e=Vt){Ft.fromWorkingColorSpace(_n.copy(this),e);let t=_n.r,i=_n.g,r=_n.b;return e!==Vt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(255*t)},${Math.round(255*i)},${Math.round(255*r)})`}offsetHSL(e,t,i){return this.getHSL(qi),this.setHSL(qi.h+e,qi.s+t,qi.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(qi),e.getHSL(Bs);let i=Ja(qi.h,Bs.h,t),r=Ja(qi.s,Bs.s,t),a=Ja(qi.l,Bs.l,t);return this.setHSL(i,r,a),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,r=this.b,a=e.elements;return this.r=a[0]*t+a[3]*i+a[6]*r,this.g=a[1]*t+a[4]*i+a[7]*r,this.b=a[2]*t+a[5]*i+a[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},_n=new qe;qe.NAMES=Au;var wp=0,Mi=class extends tr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:wp++}),this.uuid=_i(),this.name="",this.type="Material",this.blending=1,this.side=er,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=$l,this.blendDst=ec,this.blendEquation=fr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new qe(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Or,this.stencilZFail=Or,this.stencilZPass=Or,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r!==void 0?r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i:console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`)}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};function r(a){let s=[];for(let o in a){let l=a[o];delete l.metadata,s.push(l)}return s}if(i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==1&&(i.blending=this.blending),this.side!==er&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==$l&&(i.blendSrc=this.blendSrc),this.blendDst!==ec&&(i.blendDst=this.blendDst),this.blendEquation!==fr&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==3&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==519&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Or&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Or&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Or&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData),t){let a=r(e.textures),s=r(e.images);a.length>0&&(i.textures=a),s.length>0&&(i.images=s)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let r=t.length;i=new Array(r);for(let a=0;a!==r;++a)i[a]=t[a].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Qt=class extends Mi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new qe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=gu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},n0=Ap();function Ap(){let n=new ArrayBuffer(4),e=new Float32Array(n),t=new Uint32Array(n),i=new Uint32Array(512),r=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(i[l]=0,i[256|l]=32768,r[l]=24,r[256|l]=24):c<-14?(i[l]=1024>>-c-14,i[256|l]=1024>>-c-14|32768,r[l]=-c-1,r[256|l]=-c-1):c<=15?(i[l]=c+15<<10,i[256|l]=c+15<<10|32768,r[l]=13,r[256|l]=13):c<128?(i[l]=31744,i[256|l]=64512,r[l]=24,r[256|l]=24):(i[l]=31744,i[256|l]=64512,r[l]=13,r[256|l]=13)}let a=new Uint32Array(2048),s=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;(8388608&c)==0;)c<<=1,h-=8388608;c&=-8388609,h+=947912704,a[l]=c|h}for(let l=1024;l<2048;++l)a[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)s[l]=l<<23;s[31]=1199570944,s[32]=2147483648;for(let l=33;l<63;++l)s[l]=2147483648+(l-32<<23);s[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:e,uint32View:t,baseTable:i,shiftTable:r,mantissaTable:a,exponentTable:s,offsetTable:o}}var en=new D,Fs=new Ee,bt=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=rc,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=Ji,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return console.warn("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,a=this.itemSize;r<a;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Fs.fromBufferAttribute(this,t),Fs.applyMatrix3(e),this.setXY(t,Fs.x,Fs.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)en.fromBufferAttribute(this,t),en.applyMatrix3(e),this.setXYZ(t,en.x,en.y,en.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)en.fromBufferAttribute(this,t),en.applyMatrix4(e),this.setXYZ(t,en.x,en.y,en.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)en.fromBufferAttribute(this,t),en.applyNormalMatrix(e),this.setXYZ(t,en.x,en.y,en.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)en.fromBufferAttribute(this,t),en.transformDirection(e),this.setXYZ(t,en.x,en.y,en.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=yi(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Bt(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=yi(t,this.array)),t}setX(e,t){return this.normalized&&(t=Bt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=yi(t,this.array)),t}setY(e,t){return this.normalized&&(t=Bt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=yi(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Bt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=yi(t,this.array)),t}setW(e,t){return this.normalized&&(t=Bt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=Bt(t,this.array),i=Bt(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=Bt(t,this.array),i=Bt(i,this.array),r=Bt(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,a){return e*=this.itemSize,this.normalized&&(t=Bt(t,this.array),i=Bt(i,this.array),r=Bt(r,this.array),a=Bt(a,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=a,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==rc&&(e.usage=this.usage),e}};var Eo=class extends bt{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var To=class extends bt{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var $e=class extends bt{constructor(e,t,i){super(new Float32Array(e),t,i)}};var Rp=0,jn=new xt,Ol=new jt,Xr=new D,zn=new si,Ga=new si,hn=new D,St=class n extends tr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Rp++}),this.uuid=_i(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(wu(e)?To:Eo)(e,1):this.index=e,this}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let a=new wt().getNormalMatrix(e);i.applyNormalMatrix(a),i.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return jn.makeRotationFromQuaternion(e),this.applyMatrix4(jn),this}rotateX(e){return jn.makeRotationX(e),this.applyMatrix4(jn),this}rotateY(e){return jn.makeRotationY(e),this.applyMatrix4(jn),this}rotateZ(e){return jn.makeRotationZ(e),this.applyMatrix4(jn),this}translate(e,t,i){return jn.makeTranslation(e,t,i),this.applyMatrix4(jn),this}scale(e,t,i){return jn.makeScale(e,t,i),this.applyMatrix4(jn),this}lookAt(e){return Ol.lookAt(e),Ol.updateMatrix(),this.applyMatrix4(Ol.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Xr).negate(),this.translate(Xr.x,Xr.y,Xr.z),this}setFromPoints(e){let t=[];for(let i=0,r=e.length;i<r;i++){let a=e[i];t.push(a.x,a.y,a.z||0)}return this.setAttribute("position",new $e(t,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new si);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),void this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){let a=t[i];zn.setFromBufferAttribute(a),this.morphTargetsRelative?(hn.addVectors(this.boundingBox.min,zn.min),this.boundingBox.expandByPoint(hn),hn.addVectors(this.boundingBox.max,zn.max),this.boundingBox.expandByPoint(hn)):(this.boundingBox.expandByPoint(zn.min),this.boundingBox.expandByPoint(zn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new oi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),void this.boundingSphere.set(new D,1/0);if(e){let i=this.boundingSphere.center;if(zn.setFromBufferAttribute(e),t)for(let a=0,s=t.length;a<s;a++){let o=t[a];Ga.setFromBufferAttribute(o),this.morphTargetsRelative?(hn.addVectors(zn.min,Ga.min),zn.expandByPoint(hn),hn.addVectors(zn.max,Ga.max),zn.expandByPoint(hn)):(zn.expandByPoint(Ga.min),zn.expandByPoint(Ga.max))}zn.getCenter(i);let r=0;for(let a=0,s=e.count;a<s;a++)hn.fromBufferAttribute(e,a),r=Math.max(r,i.distanceToSquared(hn));if(t)for(let a=0,s=t.length;a<s;a++){let o=t[a],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)hn.fromBufferAttribute(o,c),l&&(Xr.fromBufferAttribute(e,c),hn.add(Xr)),r=Math.max(r,i.distanceToSquared(hn))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0)return void console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");let i=e.array,r=t.position.array,a=t.normal.array,s=t.uv.array,o=r.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new bt(new Float32Array(4*o),4));let l=this.getAttribute("tangent").array,c=[],h=[];for(let j=0;j<o;j++)c[j]=new D,h[j]=new D;let p=new D,u=new D,m=new D,g=new Ee,M=new Ee,f=new Ee,b=new D,v=new D;function _(j,se,k){p.fromArray(r,3*j),u.fromArray(r,3*se),m.fromArray(r,3*k),g.fromArray(s,2*j),M.fromArray(s,2*se),f.fromArray(s,2*k),u.sub(p),m.sub(p),M.sub(g),f.sub(g);let te=1/(M.x*f.y-f.x*M.y);isFinite(te)&&(b.copy(u).multiplyScalar(f.y).addScaledVector(m,-M.y).multiplyScalar(te),v.copy(m).multiplyScalar(M.x).addScaledVector(u,-f.x).multiplyScalar(te),c[j].add(b),c[se].add(b),c[k].add(b),h[j].add(v),h[se].add(v),h[k].add(v))}let R=this.groups;R.length===0&&(R=[{start:0,count:i.length}]);for(let j=0,se=R.length;j<se;++j){let k=R[j],te=k.start;for(let re=te,_e=te+k.count;re<_e;re+=3)_(i[re+0],i[re+1],i[re+2])}let w=new D,C=new D,N=new D,V=new D;function H(j){N.fromArray(a,3*j),V.copy(N);let se=c[j];w.copy(se),w.sub(N.multiplyScalar(N.dot(se))).normalize(),C.crossVectors(V,se);let k=C.dot(h[j])<0?-1:1;l[4*j]=w.x,l[4*j+1]=w.y,l[4*j+2]=w.z,l[4*j+3]=k}for(let j=0,se=R.length;j<se;++j){let k=R[j],te=k.start;for(let re=te,_e=te+k.count;re<_e;re+=3)H(i[re+0]),H(i[re+1]),H(i[re+2])}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new bt(new Float32Array(3*t.count),3),this.setAttribute("normal",i);else for(let u=0,m=i.count;u<m;u++)i.setXYZ(u,0,0,0);let r=new D,a=new D,s=new D,o=new D,l=new D,c=new D,h=new D,p=new D;if(e)for(let u=0,m=e.count;u<m;u+=3){let g=e.getX(u+0),M=e.getX(u+1),f=e.getX(u+2);r.fromBufferAttribute(t,g),a.fromBufferAttribute(t,M),s.fromBufferAttribute(t,f),h.subVectors(s,a),p.subVectors(r,a),h.cross(p),o.fromBufferAttribute(i,g),l.fromBufferAttribute(i,M),c.fromBufferAttribute(i,f),o.add(h),l.add(h),c.add(h),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(M,l.x,l.y,l.z),i.setXYZ(f,c.x,c.y,c.z)}else for(let u=0,m=t.count;u<m;u+=3)r.fromBufferAttribute(t,u+0),a.fromBufferAttribute(t,u+1),s.fromBufferAttribute(t,u+2),h.subVectors(s,a),p.subVectors(r,a),h.cross(p),i.setXYZ(u+0,h.x,h.y,h.z),i.setXYZ(u+1,h.x,h.y,h.z),i.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)hn.fromBufferAttribute(e,t),hn.normalize(),e.setXYZ(t,hn.x,hn.y,hn.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,p=o.normalized,u=new c.constructor(l.length*h),m=0,g=0;for(let M=0,f=l.length;M<f;M++){m=o.isInterleavedBufferAttribute?l[M]*o.data.stride+o.offset:l[M]*h;for(let b=0;b<h;b++)u[g++]=c[m++]}return new bt(u,h,p)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,r=this.attributes;for(let o in r){let l=e(r[o],i);t.setAttribute(o,l)}let a=this.morphAttributes;for(let o in a){let l=[],c=a[o];for(let h=0,p=c.length;h<p;h++){let u=e(c[h],i);l.push(u)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let s=this.groups;for(let o=0,l=s.length;o<l;o++){let c=s[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let r={},a=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let p=0,u=c.length;p<u;p++){let m=c[p];h.push(m.toJSON(e.data))}h.length>0&&(r[l]=h,a=!0)}a&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let s=this.groups;s.length>0&&(e.data.groups=JSON.parse(JSON.stringify(s)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone(t));let r=e.attributes;for(let c in r){let h=r[c];this.setAttribute(c,h.clone(t))}let a=e.morphAttributes;for(let c in a){let h=[],p=a[c];for(let u=0,m=p.length;u<m;u++)h.push(p[u].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let s=e.groups;for(let c=0,h=s.length;c<h;c++){let p=s[c];this.addGroup(p.start,p.count,p.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},xd=new xt,dr=new pa,zs=new oi,bd=new D,jr=new D,Yr=new D,qr=new D,Bl=new D,Hs=new D,ks=new Ee,Gs=new Ee,Vs=new Ee,Sd=new D,Ed=new D,Td=new D,Ws=new D,Xs=new D,st=class extends jt{constructor(e=new St,t=new Qt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let i=e[t[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let s=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[s]=r}}}}getVertexPosition(e,t){let i=this.geometry,r=i.attributes.position,a=i.morphAttributes.position,s=i.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(a&&o){Hs.set(0,0,0);for(let l=0,c=a.length;l<c;l++){let h=o[l],p=a[l];h!==0&&(Bl.fromBufferAttribute(p,e),s?Hs.addScaledVector(Bl,h):Hs.addScaledVector(Bl.sub(t),h))}t.add(Hs)}return t}raycast(e,t){let i=this.geometry,r=this.material,a=this.matrixWorld;if(r!==void 0){if(i.boundingSphere===null&&i.computeBoundingSphere(),zs.copy(i.boundingSphere),zs.applyMatrix4(a),dr.copy(e.ray).recast(e.near),zs.containsPoint(dr.origin)===!1&&(dr.intersectSphere(zs,bd)===null||dr.origin.distanceToSquared(bd)>(e.far-e.near)**2))return;xd.copy(a).invert(),dr.copy(e.ray).applyMatrix4(xd),i.boundingBox!==null&&dr.intersectsBox(i.boundingBox)===!1||this._computeIntersections(e,t,dr)}}_computeIntersections(e,t,i){let r,a=this.geometry,s=this.material,o=a.index,l=a.attributes.position,c=a.attributes.uv,h=a.attributes.uv1,p=a.attributes.normal,u=a.groups,m=a.drawRange;if(o!==null)if(Array.isArray(s))for(let g=0,M=u.length;g<M;g++){let f=u[g],b=s[f.materialIndex];for(let v=Math.max(f.start,m.start),_=Math.min(o.count,Math.min(f.start+f.count,m.start+m.count));v<_;v+=3)r=js(this,b,e,i,c,h,p,o.getX(v),o.getX(v+1),o.getX(v+2)),r&&(r.faceIndex=Math.floor(v/3),r.face.materialIndex=f.materialIndex,t.push(r))}else for(let g=Math.max(0,m.start),M=Math.min(o.count,m.start+m.count);g<M;g+=3)r=js(this,s,e,i,c,h,p,o.getX(g),o.getX(g+1),o.getX(g+2)),r&&(r.faceIndex=Math.floor(g/3),t.push(r));else if(l!==void 0)if(Array.isArray(s))for(let g=0,M=u.length;g<M;g++){let f=u[g],b=s[f.materialIndex];for(let v=Math.max(f.start,m.start),_=Math.min(l.count,Math.min(f.start+f.count,m.start+m.count));v<_;v+=3)r=js(this,b,e,i,c,h,p,v,v+1,v+2),r&&(r.faceIndex=Math.floor(v/3),r.face.materialIndex=f.materialIndex,t.push(r))}else for(let g=Math.max(0,m.start),M=Math.min(l.count,m.start+m.count);g<M;g+=3)r=js(this,s,e,i,c,h,p,g,g+1,g+2),r&&(r.faceIndex=Math.floor(g/3),t.push(r))}};function js(n,e,t,i,r,a,s,o,l,c){n.getVertexPosition(o,jr),n.getVertexPosition(l,Yr),n.getVertexPosition(c,qr);let h=(function(p,u,m,g,M,f,b,v){let _;if(_=u.side===Mn?g.intersectTriangle(b,f,M,!0,v):g.intersectTriangle(M,f,b,u.side===er,v),_===null)return null;Xs.copy(v),Xs.applyMatrix4(p.matrixWorld);let R=m.ray.origin.distanceTo(Xs);return R<m.near||R>m.far?null:{distance:R,point:Xs.clone(),object:p}})(n,e,t,i,jr,Yr,qr,Ws);if(h){r&&(ks.fromBufferAttribute(r,o),Gs.fromBufferAttribute(r,l),Vs.fromBufferAttribute(r,c),h.uv=Ki.getInterpolation(Ws,jr,Yr,qr,ks,Gs,Vs,new Ee)),a&&(ks.fromBufferAttribute(a,o),Gs.fromBufferAttribute(a,l),Vs.fromBufferAttribute(a,c),h.uv1=Ki.getInterpolation(Ws,jr,Yr,qr,ks,Gs,Vs,new Ee),h.uv2=h.uv1),s&&(Sd.fromBufferAttribute(s,o),Ed.fromBufferAttribute(s,l),Td.fromBufferAttribute(s,c),h.normal=Ki.getInterpolation(Ws,jr,Yr,qr,Sd,Ed,Td,new D),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let p={a:o,b:l,c,normal:new D,materialIndex:0};Ki.getNormal(jr,Yr,qr,p.normal),h.face=p}return h}var Gn=class n extends St{constructor(e=1,t=1,i=1,r=1,a=1,s=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:a,depthSegments:s};let o=this;r=Math.floor(r),a=Math.floor(a),s=Math.floor(s);let l=[],c=[],h=[],p=[],u=0,m=0;function g(M,f,b,v,_,R,w,C,N,V,H){let j=R/N,se=w/V,k=R/2,te=w/2,re=C/2,_e=N+1,Pe=V+1,ce=0,he=0,me=new D;for(let J=0;J<Pe;J++){let K=J*se-te;for(let Se=0;Se<_e;Se++){let L=Se*j-k;me[M]=L*v,me[f]=K*_,me[b]=re,c.push(me.x,me.y,me.z),me[M]=0,me[f]=0,me[b]=C>0?1:-1,h.push(me.x,me.y,me.z),p.push(Se/N),p.push(1-J/V),ce+=1}}for(let J=0;J<V;J++)for(let K=0;K<N;K++){let Se=u+K+_e*J,L=u+K+_e*(J+1),P=u+(K+1)+_e*(J+1),$=u+(K+1)+_e*J;l.push(Se,L,$),l.push(L,P,$),he+=6}o.addGroup(m,he,H),m+=he,u+=ce}g("z","y","x",-1,-1,i,t,e,s,a,0),g("z","y","x",1,-1,i,t,-e,s,a,1),g("x","z","y",1,1,e,i,t,r,s,2),g("x","z","y",1,-1,e,i,-t,r,s,3),g("x","y","z",1,-1,e,t,i,r,a,4),g("x","y","z",-1,-1,e,t,-i,r,a,5),this.setIndex(l),this.setAttribute("position",new $e(c,3)),this.setAttribute("normal",new $e(h,3)),this.setAttribute("uv",new $e(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function fa(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let r=n[t][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone():Array.isArray(r)?e[t][i]=r.slice():e[t][i]=r}}return e}function wn(n){let e={};for(let t=0;t<n.length;t++){let i=fa(n[t]);for(let r in i)e[r]=i[r]}return e}function Ru(n){return n.getRenderTarget()===null?n.outputColorSpace:Ft.workingColorSpace}var wa={clone:fa,merge:wn},tn=class extends Mi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,this.fragmentShader=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=fa(e.uniforms),this.uniformsGroups=(function(t){let i=[];for(let r=0;r<t.length;r++)i.push(t[r].clone());return i})(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let a=this.uniforms[r].value;a&&a.isTexture?t.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[r]={type:"m4",value:a.toArray()}:t.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},is=class extends jt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new xt,this.projectionMatrix=new xt,this.projectionMatrixInverse=new xt,this.coordinateSystem=da}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},mn=class extends is{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=2*ua*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(.5*ra*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return 2*ua*Math.atan(Math.tan(.5*ra*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(e,t,i,r,a,s){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=a,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(.5*ra*this.fov)/this.zoom,i=2*t,r=this.aspect*i,a=-.5*r,s=this.view;if(this.view!==null&&this.view.enabled){let l=s.fullWidth,c=s.fullHeight;a+=s.offsetX*r/l,t-=s.offsetY*i/c,r*=s.width/l,i*=s.height/c}let o=this.filmOffset;o!==0&&(a+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+r,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Zr=-90,hc=class extends jt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new mn(Zr,1,e,t);r.layers=this.layers,this.add(r);let a=new mn(Zr,1,e,t);a.layers=this.layers,this.add(a);let s=new mn(Zr,1,e,t);s.layers=this.layers,this.add(s);let o=new mn(Zr,1,e,t);o.layers=this.layers,this.add(o);let l=new mn(Zr,1,e,t);l.layers=this.layers,this.add(l);let c=new mn(Zr,1,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,r,a,s,o,l]=t;for(let c of t)this.remove(c);if(e===da)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),s.up.set(0,0,1),s.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else{if(e!==go)throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),s.up.set(0,0,-1),s.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1)}for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[a,s,o,l,c,h]=this.children,p=e.getRenderTarget(),u=e.getActiveCubeFace(),m=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let M=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,r),e.render(t,a),e.setRenderTarget(i,1,r),e.render(t,s),e.setRenderTarget(i,2,r),e.render(t,o),e.setRenderTarget(i,3,r),e.render(t,l),e.setRenderTarget(i,4,r),e.render(t,c),i.texture.generateMipmaps=M,e.setRenderTarget(i,5,r),e.render(t,h),e.setRenderTarget(p,u,m),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},wo=class extends In{constructor(e,t,i,r,a,s,o,l,c,h){super(e=e!==void 0?e:[],t=t!==void 0?t:oa,i,r,a,s,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},dc=class extends Rn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];t.encoding!==void 0&&(Ka("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),t.colorSpace=t.encoding===Mr?Vt:vi),this.texture=new wo(r,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0&&t.generateMipmaps,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Hn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Gn(5,5,5),a=new tn({name:"CubemapFromEquirect",uniforms:fa(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Mn,blending:0});a.uniforms.tEquirect.value=t;let s=new st(r,a),o=t.minFilter;return t.minFilter===ca&&(t.minFilter=Hn),new hc(1,10,this).update(e,s),t.minFilter=o,s.geometry.dispose(),s.material.dispose(),this}clear(e,t,i,r){let a=e.getRenderTarget();for(let s=0;s<6;s++)e.setRenderTarget(this,s),e.clear(t,i,r);e.setRenderTarget(a)}},Fl=new D,Cp=new D,Pp=new wt,Ni=class{constructor(e=new D(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let r=Fl.subVectors(i,t).cross(Cp.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(Fl),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return a<0||a>1?null:t.copy(e.start).addScaledVector(i,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||Pp.getNormalMatrix(e),r=this.coplanarPoint(Fl).applyMatrix4(e),a=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(a),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},ur=new oi,Ys=new D,ma=class{constructor(e=new Ni,t=new Ni,i=new Ni,r=new Ni,a=new Ni,s=new Ni){this.planes=[e,t,i,r,a,s]}set(e,t,i,r,a,s){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(r),o[4].copy(a),o[5].copy(s),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=2e3){let i=this.planes,r=e.elements,a=r[0],s=r[1],o=r[2],l=r[3],c=r[4],h=r[5],p=r[6],u=r[7],m=r[8],g=r[9],M=r[10],f=r[11],b=r[12],v=r[13],_=r[14],R=r[15];if(i[0].setComponents(l-a,u-c,f-m,R-b).normalize(),i[1].setComponents(l+a,u+c,f+m,R+b).normalize(),i[2].setComponents(l+s,u+h,f+g,R+v).normalize(),i[3].setComponents(l-s,u-h,f-g,R-v).normalize(),i[4].setComponents(l-o,u-p,f-M,R-_).normalize(),t===da)i[5].setComponents(l+o,u+p,f+M,R+_).normalize();else{if(t!==go)throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);i[5].setComponents(o,p,M,_).normalize()}return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ur.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ur.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ur)}intersectsSprite(e){return ur.center.set(0,0,0),ur.radius=.7071067811865476,ur.applyMatrix4(e.matrixWorld),this.intersectsSphere(ur)}intersectsSphere(e){let t=this.planes,i=e.center,r=-e.radius;for(let a=0;a<6;a++)if(t[a].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let r=t[i];if(Ys.x=r.normal.x>0?e.max.x:e.min.x,Ys.y=r.normal.y>0?e.max.y:e.min.y,Ys.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Ys)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Cu(){let n=null,e=!1,t=null,i=null;function r(a,s){t(a,s),i=n.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(a){t=a},setContext:function(a){n=a}}}function Lp(n,e){let t=e.isWebGL2,i=new WeakMap;return{get:function(r){return r.isInterleavedBufferAttribute&&(r=r.data),i.get(r)},remove:function(r){r.isInterleavedBufferAttribute&&(r=r.data);let a=i.get(r);a&&(n.deleteBuffer(a.buffer),i.delete(r))},update:function(r,a){if(r.isGLBufferAttribute){let o=i.get(r);return void((!o||o.version<r.version)&&i.set(r,{buffer:r.buffer,type:r.type,bytesPerElement:r.elementSize,version:r.version}))}r.isInterleavedBufferAttribute&&(r=r.data);let s=i.get(r);if(s===void 0)i.set(r,(function(o,l){let c=o.array,h=o.usage,p=c.byteLength,u=n.createBuffer(),m;if(n.bindBuffer(l,u),n.bufferData(l,c,h),o.onUploadCallback(),c instanceof Float32Array)m=n.FLOAT;else if(c instanceof Uint16Array)if(o.isFloat16BufferAttribute){if(!t)throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");m=n.HALF_FLOAT}else m=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)m=n.SHORT;else if(c instanceof Uint32Array)m=n.UNSIGNED_INT;else if(c instanceof Int32Array)m=n.INT;else if(c instanceof Int8Array)m=n.BYTE;else if(c instanceof Uint8Array)m=n.UNSIGNED_BYTE;else{if(!(c instanceof Uint8ClampedArray))throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);m=n.UNSIGNED_BYTE}return{buffer:u,type:m,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:p}})(r,a));else if(s.version<r.version){if(s.size!==r.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");(function(o,l,c){let h=l.array,p=l._updateRange,u=l.updateRanges;if(n.bindBuffer(c,o),p.count===-1&&u.length===0&&n.bufferSubData(c,0,h),u.length!==0){for(let m=0,g=u.length;m<g;m++){let M=u[m];t?n.bufferSubData(c,M.start*h.BYTES_PER_ELEMENT,h,M.start,M.count):n.bufferSubData(c,M.start*h.BYTES_PER_ELEMENT,h.subarray(M.start,M.start+M.count))}l.clearUpdateRanges()}p.count!==-1&&(t?n.bufferSubData(c,p.offset*h.BYTES_PER_ELEMENT,h,p.offset,p.count):n.bufferSubData(c,p.offset*h.BYTES_PER_ELEMENT,h.subarray(p.offset,p.offset+p.count)),p.count=-1),l.onUploadCallback()})(s.buffer,r,a),s.version=r.version}}}}var Yn=class n extends St{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};let a=e/2,s=t/2,o=Math.floor(i),l=Math.floor(r),c=o+1,h=l+1,p=e/o,u=t/l,m=[],g=[],M=[],f=[];for(let b=0;b<h;b++){let v=b*u-s;for(let _=0;_<c;_++){let R=_*p-a;g.push(R,-v,0),M.push(0,0,1),f.push(_/o),f.push(1-b/l)}}for(let b=0;b<l;b++)for(let v=0;v<o;v++){let _=v+c*b,R=v+c*(b+1),w=v+1+c*(b+1),C=v+1+c*b;m.push(_,R,C),m.push(R,w,C)}this.setIndex(m),this.setAttribute("position",new $e(g,3)),this.setAttribute("normal",new $e(M,3)),this.setAttribute("uv",new $e(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},pt={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
}`},Oe={common:{diffuse:{value:new qe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new wt},alphaMap:{value:null},alphaMapTransform:{value:new wt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new wt}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new wt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new wt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new wt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new wt},normalScale:{value:new Ee(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new wt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new wt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new wt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new wt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new qe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new qe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new wt},alphaTest:{value:0},uvTransform:{value:new wt}},sprite:{diffuse:{value:new qe(16777215)},opacity:{value:1},center:{value:new Ee(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new wt},alphaMap:{value:null},alphaMapTransform:{value:new wt},alphaTest:{value:0}}},mi={basic:{uniforms:wn([Oe.common,Oe.specularmap,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.fog]),vertexShader:pt.meshbasic_vert,fragmentShader:pt.meshbasic_frag},lambert:{uniforms:wn([Oe.common,Oe.specularmap,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.fog,Oe.lights,{emissive:{value:new qe(0)}}]),vertexShader:pt.meshlambert_vert,fragmentShader:pt.meshlambert_frag},phong:{uniforms:wn([Oe.common,Oe.specularmap,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.fog,Oe.lights,{emissive:{value:new qe(0)},specular:{value:new qe(1118481)},shininess:{value:30}}]),vertexShader:pt.meshphong_vert,fragmentShader:pt.meshphong_frag},standard:{uniforms:wn([Oe.common,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.roughnessmap,Oe.metalnessmap,Oe.fog,Oe.lights,{emissive:{value:new qe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:pt.meshphysical_vert,fragmentShader:pt.meshphysical_frag},toon:{uniforms:wn([Oe.common,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.gradientmap,Oe.fog,Oe.lights,{emissive:{value:new qe(0)}}]),vertexShader:pt.meshtoon_vert,fragmentShader:pt.meshtoon_frag},matcap:{uniforms:wn([Oe.common,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.fog,{matcap:{value:null}}]),vertexShader:pt.meshmatcap_vert,fragmentShader:pt.meshmatcap_frag},points:{uniforms:wn([Oe.points,Oe.fog]),vertexShader:pt.points_vert,fragmentShader:pt.points_frag},dashed:{uniforms:wn([Oe.common,Oe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:pt.linedashed_vert,fragmentShader:pt.linedashed_frag},depth:{uniforms:wn([Oe.common,Oe.displacementmap]),vertexShader:pt.depth_vert,fragmentShader:pt.depth_frag},normal:{uniforms:wn([Oe.common,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,{opacity:{value:1}}]),vertexShader:pt.meshnormal_vert,fragmentShader:pt.meshnormal_frag},sprite:{uniforms:wn([Oe.sprite,Oe.fog]),vertexShader:pt.sprite_vert,fragmentShader:pt.sprite_frag},background:{uniforms:{uvTransform:{value:new wt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:pt.background_vert,fragmentShader:pt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:pt.backgroundCube_vert,fragmentShader:pt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:pt.cube_vert,fragmentShader:pt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:pt.equirect_vert,fragmentShader:pt.equirect_frag},distanceRGBA:{uniforms:wn([Oe.common,Oe.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:pt.distanceRGBA_vert,fragmentShader:pt.distanceRGBA_frag},shadow:{uniforms:wn([Oe.lights,Oe.fog,{color:{value:new qe(0)},opacity:{value:1}}]),vertexShader:pt.shadow_vert,fragmentShader:pt.shadow_frag}};mi.physical={uniforms:wn([mi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new wt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new wt},clearcoatNormalScale:{value:new Ee(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new wt},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new wt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new wt},sheen:{value:0},sheenColor:{value:new qe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new wt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new wt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new wt},transmissionSamplerSize:{value:new Ee},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new wt},attenuationDistance:{value:0},attenuationColor:{value:new qe(0)},specularColor:{value:new qe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new wt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new wt},anisotropyVector:{value:new Ee},anisotropyMap:{value:null},anisotropyMapTransform:{value:new wt}}]),vertexShader:pt.meshphysical_vert,fragmentShader:pt.meshphysical_frag};var qs={r:0,b:0,g:0};function Ip(n,e,t,i,r,a,s){let o=new qe(0),l,c,h=a===!0?0:1,p=null,u=0,m=null;function g(M,f){M.getRGB(qs,Ru(n)),i.buffers.color.setClear(qs.r,qs.g,qs.b,f,s)}return{getClearColor:function(){return o},setClearColor:function(M,f=1){o.set(M),h=f,g(o,h)},getClearAlpha:function(){return h},setClearAlpha:function(M){h=M,g(o,h)},render:function(M,f){let b=!1,v=f.isScene===!0?f.background:null;v&&v.isTexture&&(v=(f.backgroundBlurriness>0?t:e).get(v)),v===null?g(o,h):v&&v.isColor&&(g(v,1),b=!0);let _=n.xr.getEnvironmentBlendMode();_==="additive"?i.buffers.color.setClear(0,0,0,1,s):_==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,s),(n.autoClear||b)&&n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil),v&&(v.isCubeTexture||v.mapping===Vo)?(c===void 0&&(c=new st(new Gn(1,1,1),new tn({name:"BackgroundCubeMaterial",uniforms:fa(mi.backgroundCube.uniforms),vertexShader:mi.backgroundCube.vertexShader,fragmentShader:mi.backgroundCube.fragmentShader,side:Mn,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(R,w,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(c)),c.material.uniforms.envMap.value=v,c.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,c.material.uniforms.backgroundBlurriness.value=f.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=f.backgroundIntensity,c.material.toneMapped=Ft.getTransfer(v.colorSpace)!==kt,p===v&&u===v.version&&m===n.toneMapping||(c.material.needsUpdate=!0,p=v,u=v.version,m=n.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new st(new Yn(2,2),new tn({name:"BackgroundMaterial",uniforms:fa(mi.background.uniforms),vertexShader:mi.background.vertexShader,fragmentShader:mi.background.fragmentShader,side:er,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=f.backgroundIntensity,l.material.toneMapped=Ft.getTransfer(v.colorSpace)!==kt,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),p===v&&u===v.version&&m===n.toneMapping||(l.material.needsUpdate=!0,p=v,u=v.version,m=n.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null))}}}function Up(n,e,t,i){let r=n.getParameter(n.MAX_VERTEX_ATTRIBS),a=i.isWebGL2?null:e.get("OES_vertex_array_object"),s=i.isWebGL2||a!==null,o={},l=m(null),c=l,h=!1;function p(w){return i.isWebGL2?n.bindVertexArray(w):a.bindVertexArrayOES(w)}function u(w){return i.isWebGL2?n.deleteVertexArray(w):a.deleteVertexArrayOES(w)}function m(w){let C=[],N=[],V=[];for(let H=0;H<r;H++)C[H]=0,N[H]=0,V[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:N,attributeDivisors:V,object:w,attributes:{},index:null}}function g(){let w=c.newAttributes;for(let C=0,N=w.length;C<N;C++)w[C]=0}function M(w){f(w,0)}function f(w,C){let N=c.newAttributes,V=c.enabledAttributes,H=c.attributeDivisors;N[w]=1,V[w]===0&&(n.enableVertexAttribArray(w),V[w]=1),H[w]!==C&&((i.isWebGL2?n:e.get("ANGLE_instanced_arrays"))[i.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](w,C),H[w]=C)}function b(){let w=c.newAttributes,C=c.enabledAttributes;for(let N=0,V=C.length;N<V;N++)C[N]!==w[N]&&(n.disableVertexAttribArray(N),C[N]=0)}function v(w,C,N,V,H,j,se){se===!0?n.vertexAttribIPointer(w,C,N,H,j):n.vertexAttribPointer(w,C,N,V,H,j)}function _(){R(),h=!0,c!==l&&(c=l,p(c.object))}function R(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:function(w,C,N,V,H){let j=!1;if(s){let se=(function(k,te,re){let _e=re.wireframe===!0,Pe=o[k.id];Pe===void 0&&(Pe={},o[k.id]=Pe);let ce=Pe[te.id];ce===void 0&&(ce={},Pe[te.id]=ce);let he=ce[_e];return he===void 0&&(he=m(i.isWebGL2?n.createVertexArray():a.createVertexArrayOES()),ce[_e]=he),he})(V,N,C);c!==se&&(c=se,p(c.object)),j=(function(k,te,re,_e){let Pe=c.attributes,ce=te.attributes,he=0,me=re.getAttributes();for(let J in me)if(me[J].location>=0){let K=Pe[J],Se=ce[J];if(Se===void 0&&(J==="instanceMatrix"&&k.instanceMatrix&&(Se=k.instanceMatrix),J==="instanceColor"&&k.instanceColor&&(Se=k.instanceColor)),K===void 0||K.attribute!==Se||Se&&K.data!==Se.data)return!0;he++}return c.attributesNum!==he||c.index!==_e})(w,V,N,H),j&&(function(k,te,re,_e){let Pe={},ce=te.attributes,he=0,me=re.getAttributes();for(let J in me)if(me[J].location>=0){let K=ce[J];K===void 0&&(J==="instanceMatrix"&&k.instanceMatrix&&(K=k.instanceMatrix),J==="instanceColor"&&k.instanceColor&&(K=k.instanceColor));let Se={};Se.attribute=K,K&&K.data&&(Se.data=K.data),Pe[J]=Se,he++}c.attributes=Pe,c.attributesNum=he,c.index=_e})(w,V,N,H)}else{let se=C.wireframe===!0;c.geometry===V.id&&c.program===N.id&&c.wireframe===se||(c.geometry=V.id,c.program=N.id,c.wireframe=se,j=!0)}H!==null&&t.update(H,n.ELEMENT_ARRAY_BUFFER),(j||h)&&(h=!1,(function(se,k,te,re){if(i.isWebGL2===!1&&(se.isInstancedMesh||re.isInstancedBufferGeometry)&&e.get("ANGLE_instanced_arrays")===null)return;g();let _e=re.attributes,Pe=te.getAttributes(),ce=k.defaultAttributeValues;for(let he in Pe){let me=Pe[he];if(me.location>=0){let J=_e[he];if(J===void 0&&(he==="instanceMatrix"&&se.instanceMatrix&&(J=se.instanceMatrix),he==="instanceColor"&&se.instanceColor&&(J=se.instanceColor)),J!==void 0){let K=J.normalized,Se=J.itemSize,L=t.get(J);if(L===void 0)continue;let P=L.buffer,$=L.type,de=L.bytesPerElement,W=i.isWebGL2===!0&&($===n.INT||$===n.UNSIGNED_INT||J.gpuType===yu);if(J.isInterleavedBufferAttribute){let ie=J.data,X=ie.stride,q=J.offset;if(ie.isInstancedInterleavedBuffer){for(let ne=0;ne<me.locationSize;ne++)f(me.location+ne,ie.meshPerAttribute);se.isInstancedMesh!==!0&&re._maxInstanceCount===void 0&&(re._maxInstanceCount=ie.meshPerAttribute*ie.count)}else for(let ne=0;ne<me.locationSize;ne++)M(me.location+ne);n.bindBuffer(n.ARRAY_BUFFER,P);for(let ne=0;ne<me.locationSize;ne++)v(me.location+ne,Se/me.locationSize,$,K,X*de,(q+Se/me.locationSize*ne)*de,W)}else{if(J.isInstancedBufferAttribute){for(let ie=0;ie<me.locationSize;ie++)f(me.location+ie,J.meshPerAttribute);se.isInstancedMesh!==!0&&re._maxInstanceCount===void 0&&(re._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let ie=0;ie<me.locationSize;ie++)M(me.location+ie);n.bindBuffer(n.ARRAY_BUFFER,P);for(let ie=0;ie<me.locationSize;ie++)v(me.location+ie,Se/me.locationSize,$,K,Se*de,Se/me.locationSize*ie*de,W)}}else if(ce!==void 0){let K=ce[he];if(K!==void 0)switch(K.length){case 2:n.vertexAttrib2fv(me.location,K);break;case 3:n.vertexAttrib3fv(me.location,K);break;case 4:n.vertexAttrib4fv(me.location,K);break;default:n.vertexAttrib1fv(me.location,K)}}}}b()})(w,C,N,V),H!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(H).buffer))},reset:_,resetDefaultState:R,dispose:function(){_();for(let w in o){let C=o[w];for(let N in C){let V=C[N];for(let H in V)u(V[H].object),delete V[H];delete C[N]}delete o[w]}},releaseStatesOfGeometry:function(w){if(o[w.id]===void 0)return;let C=o[w.id];for(let N in C){let V=C[N];for(let H in V)u(V[H].object),delete V[H];delete C[N]}delete o[w.id]},releaseStatesOfProgram:function(w){for(let C in o){let N=o[C];if(N[w.id]===void 0)continue;let V=N[w.id];for(let H in V)u(V[H].object),delete V[H];delete N[w.id]}},initAttributes:g,enableAttribute:M,disableUnusedAttributes:b}}function Dp(n,e,t,i){let r=i.isWebGL2,a;this.setMode=function(s){a=s},this.render=function(s,o){n.drawArrays(a,s,o),t.update(o,a,1)},this.renderInstances=function(s,o,l){if(l===0)return;let c,h;if(r)c=n,h="drawArraysInstanced";else if(c=e.get("ANGLE_instanced_arrays"),h="drawArraysInstancedANGLE",c===null)return void console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");c[h](a,s,o,l),t.update(o,a,l)},this.renderMultiDraw=function(s,o,l){if(l===0)return;let c=e.get("WEBGL_multi_draw");if(c===null)for(let h=0;h<l;h++)this.render(s[h],o[h]);else{c.multiDrawArraysWEBGL(a,s,0,o,0,l);let h=0;for(let p=0;p<l;p++)h+=o[p];t.update(h,a,1)}}}function Np(n,e,t){let i;function r(R){if(R==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let a=typeof WebGL2RenderingContext<"u"&&n.constructor.name==="WebGL2RenderingContext",s=t.precision!==void 0?t.precision:"highp",o=r(s);o!==s&&(console.warn("THREE.WebGLRenderer:",s,"not supported, using",o,"instead."),s=o);let l=a||e.has("WEBGL_draw_buffers"),c=t.logarithmicDepthBuffer===!0,h=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),p=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),u=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),g=n.getParameter(n.MAX_VERTEX_ATTRIBS),M=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),f=n.getParameter(n.MAX_VARYING_VECTORS),b=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),v=p>0,_=a||e.has("OES_texture_float");return{isWebGL2:a,drawBuffers:l,getMaxAnisotropy:function(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let R=e.get("EXT_texture_filter_anisotropic");i=n.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:r,precision:s,logarithmicDepthBuffer:c,maxTextures:h,maxVertexTextures:p,maxTextureSize:u,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:M,maxVaryings:f,maxFragmentUniforms:b,vertexTextures:v,floatFragmentTextures:_,floatVertexTextures:v&&_,maxSamples:a?n.getParameter(n.MAX_SAMPLES):0}}function Op(n){let e=this,t=null,i=0,r=!1,a=!1,s=new Ni,o=new wt,l={value:null,needsUpdate:!1};function c(h,p,u,m){let g=h!==null?h.length:0,M=null;if(g!==0){if(M=l.value,m!==!0||M===null){let f=u+4*g,b=p.matrixWorldInverse;o.getNormalMatrix(b),(M===null||M.length<f)&&(M=new Float32Array(f));for(let v=0,_=u;v!==g;++v,_+=4)s.copy(h[v]).applyMatrix4(b,o),s.normal.toArray(M,_),M[_+3]=s.constant}l.value=M,l.needsUpdate=!0}return e.numPlanes=g,e.numIntersection=0,M}this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,p){let u=h.length!==0||p||i!==0||r;return r=p,i=h.length,u},this.beginShadows=function(){a=!0,c(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(h,p){t=c(h,p,0)},this.setState=function(h,p,u){let m=h.clippingPlanes,g=h.clipIntersection,M=h.clipShadows,f=n.get(h);if(!r||m===null||m.length===0||a&&!M)a?c(null):(function(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0})();else{let b=a?0:i,v=4*b,_=f.clippingState||null;l.value=_,_=c(m,p,v,u);for(let R=0;R!==v;++R)_[R]=t[R];f.clippingState=_,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=b}}}function Bp(n){let e=new WeakMap;function t(r,a){return a===tc?r.mapping=oa:a===nc&&(r.mapping=la),r}function i(r){let a=r.target;a.removeEventListener("dispose",i);let s=e.get(a);s!==void 0&&(e.delete(a),s.dispose())}return{get:function(r){if(r&&r.isTexture){let a=r.mapping;if(a===tc||a===nc){if(e.has(r))return t(e.get(r).texture,r.mapping);{let s=r.image;if(s&&s.height>0){let o=new dc(s.height/2);return o.fromEquirectangularTexture(n,r),e.set(r,o),r.addEventListener("dispose",i),t(o.texture,r.mapping)}return null}}}return r},dispose:function(){e=new WeakMap}}}var ga=class extends is{constructor(e=-1,t=1,i=1,r=-1,a=.1,s=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=a,this.far=s,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,a,s){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=a,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,a=i-e,s=i+e,o=r+t,l=r-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=c*this.view.offsetX,s=a+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(a,s,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},wd=[.125,.215,.35,.446,.526,.582],Va=20,zl=new ga,Ad=new qe,Hl=null,kl=0,Gl=0,pr=(1+Math.sqrt(5))/2,Jr=1/pr,Rd=[new D(1,1,1),new D(-1,1,1),new D(1,1,-1),new D(-1,1,-1),new D(0,pr,Jr),new D(0,pr,-Jr),new D(Jr,0,pr),new D(-Jr,0,pr),new D(pr,Jr,0),new D(-pr,Jr,0)],va=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,r=100){Hl=this._renderer.getRenderTarget(),kl=this._renderer.getActiveCubeFace(),Gl=this._renderer.getActiveMipmapLevel(),this._setSize(256);let a=this._allocateTargets();return a.depthBuffer=!0,this._sceneToCubeUV(e,i,r,a),t>0&&this._blur(a,0,0,t),this._applyPMREM(a),this._cleanup(a),a}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ld(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Pd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Hl,kl,Gl),e.scissorTest=!1,Zs(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===oa||e.mapping===la?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Hl=this._renderer.getRenderTarget(),kl=this._renderer.getActiveCubeFace(),Gl=this._renderer.getActiveMipmapLevel();let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:Hn,minFilter:Hn,generateMipmaps:!1,type:ai,format:gi,colorSpace:Bi,depthBuffer:!1},r=Cd(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Cd(e,t,i);let{_lodMax:a}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=(function(s){let o=[],l=[],c=[],h=s,p=s-4+1+wd.length;for(let u=0;u<p;u++){let m=Math.pow(2,h);l.push(m);let g=1/m;u>s-4?g=wd[u-s+4-1]:u===0&&(g=0),c.push(g);let M=1/(m-2),f=-M,b=1+M,v=[f,f,b,f,b,b,f,f,b,b,f,b],_=6,R=6,w=3,C=2,N=1,V=new Float32Array(w*R*_),H=new Float32Array(C*R*_),j=new Float32Array(N*R*_);for(let k=0;k<_;k++){let te=k%3*2/3-1,re=k>2?0:-1,_e=[te,re,0,te+2/3,re,0,te+2/3,re+1,0,te,re,0,te+2/3,re+1,0,te,re+1,0];V.set(_e,w*R*k),H.set(v,C*R*k);let Pe=[k,k,k,k,k,k];j.set(Pe,N*R*k)}let se=new St;se.setAttribute("position",new bt(V,w)),se.setAttribute("uv",new bt(H,C)),se.setAttribute("faceIndex",new bt(j,N)),o.push(se),h>4&&h--}return{lodPlanes:o,sizeLods:l,sigmas:c}})(a)),this._blurMaterial=(function(s,o,l){let c=new Float32Array(Va),h=new D(0,1,0);return new tn({name:"SphericalGaussianBlur",defines:{n:Va,CUBEUV_TEXEL_WIDTH:1/o,CUBEUV_TEXEL_HEIGHT:1/l,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:c},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:h}},vertexShader:sh(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})})(a,e,t)}return r}_compileMaterial(e){let t=new st(this._lodPlanes[0],e);this._renderer.compile(t,zl)}_sceneToCubeUV(e,t,i,r){let a=new mn(90,1,t,i),s=[1,-1,1,1,1,1],o=[1,1,1,-1,-1,-1],l=this._renderer,c=l.autoClear,h=l.toneMapping;l.getClearColor(Ad),l.toneMapping=Qi,l.autoClear=!1;let p=new Qt({name:"PMREM.Background",side:Mn,depthWrite:!1,depthTest:!1}),u=new st(new Gn,p),m=!1,g=e.background;g?g.isColor&&(p.color.copy(g),e.background=null,m=!0):(p.color.copy(Ad),m=!0);for(let M=0;M<6;M++){let f=M%3;f===0?(a.up.set(0,s[M],0),a.lookAt(o[M],0,0)):f===1?(a.up.set(0,0,s[M]),a.lookAt(0,o[M],0)):(a.up.set(0,s[M],0),a.lookAt(0,0,o[M]));let b=this._cubeSize;Zs(r,f*b,M>2?b:0,b,b),l.setRenderTarget(r),m&&l.render(u,a),l.render(e,a)}u.geometry.dispose(),u.material.dispose(),l.toneMapping=h,l.autoClear=c,e.background=g}_textureToCubeUV(e,t){let i=this._renderer,r=e.mapping===oa||e.mapping===la;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ld()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Pd());let a=r?this._cubemapMaterial:this._equirectMaterial,s=new st(this._lodPlanes[0],a);a.uniforms.envMap.value=e;let o=this._cubeSize;Zs(t,0,0,3*o,2*o),i.setRenderTarget(t),i.render(s,zl)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;for(let r=1;r<this._lodPlanes.length;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),s=Rd[(r-1)%Rd.length];this._blur(e,r-1,r,a,s)}t.autoClear=i}_blur(e,t,i,r,a){let s=this._pingPongRenderTarget;this._halfBlur(e,s,t,i,r,"latitudinal",a),this._halfBlur(s,e,i,i,r,"longitudinal",a)}_halfBlur(e,t,i,r,a,s,o){let l=this._renderer,c=this._blurMaterial;s!=="latitudinal"&&s!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=new st(this._lodPlanes[r],c),p=c.uniforms,u=this._sizeLods[i]-1,m=isFinite(a)?Math.PI/(2*u):2*Math.PI/39,g=a/m,M=isFinite(a)?1+Math.floor(3*g):Va;M>Va&&console.warn(`sigmaRadians, ${a}, is too large and will clip, as it requested ${M} samples when the maximum is set to 20`);let f=[],b=0;for(let R=0;R<Va;++R){let w=R/g,C=Math.exp(-w*w/2);f.push(C),R===0?b+=C:R<M&&(b+=2*C)}for(let R=0;R<f.length;R++)f[R]=f[R]/b;p.envMap.value=e.texture,p.samples.value=M,p.weights.value=f,p.latitudinal.value=s==="latitudinal",o&&(p.poleAxis.value=o);let{_lodMax:v}=this;p.dTheta.value=m,p.mipInt.value=v-i;let _=this._sizeLods[r];Zs(t,3*_*(r>v-4?r-v+4:0),4*(this._cubeSize-_),3*_,2*_),l.setRenderTarget(t),l.render(h,zl)}};function Cd(n,e,t){let i=new Rn(n,e,t);return i.texture.mapping=Vo,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Zs(n,e,t,i,r){n.viewport.set(e,t,i,r),n.scissor.set(e,t,i,r)}function Pd(){return new tn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:sh(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}function Ld(){return new tn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:sh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function sh(){return`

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
	`}function Fp(n){let e=new WeakMap,t=null;function i(r){let a=r.target;a.removeEventListener("dispose",i);let s=e.get(a);s!==void 0&&(e.delete(a),s.dispose())}return{get:function(r){if(r&&r.isTexture){let a=r.mapping,s=a===tc||a===nc,o=a===oa||a===la;if(s||o){if(r.isRenderTargetTexture&&r.needsPMREMUpdate===!0){r.needsPMREMUpdate=!1;let l=e.get(r);return t===null&&(t=new va(n)),l=s?t.fromEquirectangular(r,l):t.fromCubemap(r,l),e.set(r,l),l.texture}if(e.has(r))return e.get(r).texture;{let l=r.image;if(s&&l&&l.height>0||o&&l&&(function(c){let h=0,p=6;for(let u=0;u<p;u++)c[u]!==void 0&&h++;return h===p})(l)){t===null&&(t=new va(n));let c=s?t.fromEquirectangular(r):t.fromCubemap(r);return e.set(r,c),r.addEventListener("dispose",i),c.texture}return null}}}return r},dispose:function(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}}}function zp(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let r;switch(i){case"WEBGL_depth_texture":r=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=n.getExtension(i)}return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(i){i.isWebGL2?(t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance")):(t("WEBGL_depth_texture"),t("OES_texture_float"),t("OES_texture_half_float"),t("OES_texture_half_float_linear"),t("OES_standard_derivatives"),t("OES_element_index_uint"),t("OES_vertex_array_object"),t("ANGLE_instanced_arrays")),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture")},get:function(i){let r=t(i);return r===null&&console.warn("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function Hp(n,e,t,i){let r={},a=new WeakMap;function s(l){let c=l.target;c.index!==null&&e.remove(c.index);for(let p in c.attributes)e.remove(c.attributes[p]);for(let p in c.morphAttributes){let u=c.morphAttributes[p];for(let m=0,g=u.length;m<g;m++)e.remove(u[m])}c.removeEventListener("dispose",s),delete r[c.id];let h=a.get(c);h&&(e.remove(h),a.delete(c)),i.releaseStatesOfGeometry(c),c.isInstancedBufferGeometry===!0&&delete c._maxInstanceCount,t.memory.geometries--}function o(l){let c=[],h=l.index,p=l.attributes.position,u=0;if(h!==null){let M=h.array;u=h.version;for(let f=0,b=M.length;f<b;f+=3){let v=M[f+0],_=M[f+1],R=M[f+2];c.push(v,_,_,R,R,v)}}else{if(p===void 0)return;{let M=p.array;u=p.version;for(let f=0,b=M.length/3-1;f<b;f+=3){let v=f+0,_=f+1,R=f+2;c.push(v,_,_,R,R,v)}}}let m=new(wu(c)?To:Eo)(c,1);m.version=u;let g=a.get(l);g&&e.remove(g),a.set(l,m)}return{get:function(l,c){return r[c.id]===!0||(c.addEventListener("dispose",s),r[c.id]=!0,t.memory.geometries++),c},update:function(l){let c=l.attributes;for(let p in c)e.update(c[p],n.ARRAY_BUFFER);let h=l.morphAttributes;for(let p in h){let u=h[p];for(let m=0,g=u.length;m<g;m++)e.update(u[m],n.ARRAY_BUFFER)}},getWireframeAttribute:function(l){let c=a.get(l);if(c){let h=l.index;h!==null&&c.version<h.version&&o(l)}else o(l);return a.get(l)}}}function kp(n,e,t,i){let r=i.isWebGL2,a,s,o;this.setMode=function(l){a=l},this.setIndex=function(l){s=l.type,o=l.bytesPerElement},this.render=function(l,c){n.drawElements(a,c,s,l*o),t.update(c,a,1)},this.renderInstances=function(l,c,h){if(h===0)return;let p,u;if(r)p=n,u="drawElementsInstanced";else if(p=e.get("ANGLE_instanced_arrays"),u="drawElementsInstancedANGLE",p===null)return void console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");p[u](a,c,s,l*o,h),t.update(c,a,h)},this.renderMultiDraw=function(l,c,h){if(h===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let u=0;u<h;u++)this.render(l[u]/o,c[u]);else{p.multiDrawElementsWEBGL(a,c,0,s,l,0,h);let u=0;for(let m=0;m<h;m++)u+=c[m];t.update(u,a,1)}}}function Gp(n){let e={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:{geometries:0,textures:0},render:e,programs:null,autoReset:!0,reset:function(){e.calls=0,e.triangles=0,e.points=0,e.lines=0},update:function(t,i,r){switch(e.calls++,i){case n.TRIANGLES:e.triangles+=r*(t/3);break;case n.LINES:e.lines+=r*(t/2);break;case n.LINE_STRIP:e.lines+=r*(t-1);break;case n.LINE_LOOP:e.lines+=r*t;break;case n.POINTS:e.points+=r*t;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",i)}}}}function Vp(n,e){return n[0]-e[0]}function Wp(n,e){return Math.abs(e[1])-Math.abs(n[1])}function Xp(n,e,t){let i={},r=new Float32Array(8),a=new WeakMap,s=new Ot,o=[];for(let l=0;l<8;l++)o[l]=[l,0];return{update:function(l,c,h){let p=l.morphTargetInfluences;if(e.isWebGL2===!0){let u=c.morphAttributes.position||c.morphAttributes.normal||c.morphAttributes.color,m=u!==void 0?u.length:0,g=a.get(c);if(g===void 0||g.count!==m){let te=function(){se.dispose(),a.delete(c),c.removeEventListener("dispose",te)};g!==void 0&&g.texture.dispose();let b=c.morphAttributes.position!==void 0,v=c.morphAttributes.normal!==void 0,_=c.morphAttributes.color!==void 0,R=c.morphAttributes.position||[],w=c.morphAttributes.normal||[],C=c.morphAttributes.color||[],N=0;b===!0&&(N=1),v===!0&&(N=2),_===!0&&(N=3);let V=c.attributes.position.count*N,H=1;V>e.maxTextureSize&&(H=Math.ceil(V/e.maxTextureSize),V=e.maxTextureSize);let j=new Float32Array(V*H*4*m),se=new xo(j,V,H,m);se.type=Ji,se.needsUpdate=!0;let k=4*N;for(let re=0;re<m;re++){let _e=R[re],Pe=w[re],ce=C[re],he=V*H*4*re;for(let me=0;me<_e.count;me++){let J=me*k;b===!0&&(s.fromBufferAttribute(_e,me),j[he+J+0]=s.x,j[he+J+1]=s.y,j[he+J+2]=s.z,j[he+J+3]=0),v===!0&&(s.fromBufferAttribute(Pe,me),j[he+J+4]=s.x,j[he+J+5]=s.y,j[he+J+6]=s.z,j[he+J+7]=0),_===!0&&(s.fromBufferAttribute(ce,me),j[he+J+8]=s.x,j[he+J+9]=s.y,j[he+J+10]=s.z,j[he+J+11]=ce.itemSize===4?s.w:1)}}g={count:m,texture:se,size:new Ee(V,H)},a.set(c,g),c.addEventListener("dispose",te)}let M=0;for(let b=0;b<p.length;b++)M+=p[b];let f=c.morphTargetsRelative?1:1-M;h.getUniforms().setValue(n,"morphTargetBaseInfluence",f),h.getUniforms().setValue(n,"morphTargetInfluences",p),h.getUniforms().setValue(n,"morphTargetsTexture",g.texture,t),h.getUniforms().setValue(n,"morphTargetsTextureSize",g.size)}else{let u=p===void 0?0:p.length,m=i[c.id];if(m===void 0||m.length!==u){m=[];for(let v=0;v<u;v++)m[v]=[v,0];i[c.id]=m}for(let v=0;v<u;v++){let _=m[v];_[0]=v,_[1]=p[v]}m.sort(Wp);for(let v=0;v<8;v++)v<u&&m[v][1]?(o[v][0]=m[v][0],o[v][1]=m[v][1]):(o[v][0]=Number.MAX_SAFE_INTEGER,o[v][1]=0);o.sort(Vp);let g=c.morphAttributes.position,M=c.morphAttributes.normal,f=0;for(let v=0;v<8;v++){let _=o[v],R=_[0],w=_[1];R!==Number.MAX_SAFE_INTEGER&&w?(g&&c.getAttribute("morphTarget"+v)!==g[R]&&c.setAttribute("morphTarget"+v,g[R]),M&&c.getAttribute("morphNormal"+v)!==M[R]&&c.setAttribute("morphNormal"+v,M[R]),r[v]=w,f+=w):(g&&c.hasAttribute("morphTarget"+v)===!0&&c.deleteAttribute("morphTarget"+v),M&&c.hasAttribute("morphNormal"+v)===!0&&c.deleteAttribute("morphNormal"+v),r[v]=0)}let b=c.morphTargetsRelative?1:1-f;h.getUniforms().setValue(n,"morphTargetBaseInfluence",b),h.getUniforms().setValue(n,"morphTargetInfluences",r)}}}}function jp(n,e,t,i){let r=new WeakMap;function a(s){let o=s.target;o.removeEventListener("dispose",a),t.remove(o.instanceMatrix),o.instanceColor!==null&&t.remove(o.instanceColor)}return{update:function(s){let o=i.render.frame,l=s.geometry,c=e.get(s,l);if(r.get(c)!==o&&(e.update(c),r.set(c,o)),s.isInstancedMesh&&(s.hasEventListener("dispose",a)===!1&&s.addEventListener("dispose",a),r.get(s)!==o&&(t.update(s.instanceMatrix,n.ARRAY_BUFFER),s.instanceColor!==null&&t.update(s.instanceColor,n.ARRAY_BUFFER),r.set(s,o))),s.isSkinnedMesh){let h=s.skeleton;r.get(h)!==o&&(h.update(),r.set(h,o))}return c},dispose:function(){r=new WeakMap}}}var Ao=class extends In{constructor(e,t,i,r,a,s,o,l,c,h){if((h=h!==void 0?h:_r)!==_r&&h!==ha)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===_r&&(i=Zi),i===void 0&&h===ha&&(i=yr),super(null,r,a,s,o,l,h,i,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:An,this.minFilter=l!==void 0?l:An,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Pu=new In,Lu=new Ao(1,1);Lu.compareFunction=515;var Iu=new xo,Uu=new cc,Du=new wo,Id=[],Ud=[],Dd=new Float32Array(16),Nd=new Float32Array(9),Od=new Float32Array(4);function Aa(n,e,t){let i=n[0];if(i<=0||i>0)return n;let r=e*t,a=Id[r];if(a===void 0&&(a=new Float32Array(r),Id[r]=a),e!==0){i.toArray(a,0);for(let s=1,o=0;s!==e;++s)o+=t,n[s].toArray(a,o)}return a}function an(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function sn(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Xo(n,e){let t=Ud[e];t===void 0&&(t=new Int32Array(e),Ud[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function Yp(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function qp(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(an(t,e))return;n.uniform2fv(this.addr,e),sn(t,e)}}function Zp(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)t[0]===e.r&&t[1]===e.g&&t[2]===e.b||(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(an(t,e))return;n.uniform3fv(this.addr,e),sn(t,e)}}function Jp(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(an(t,e))return;n.uniform4fv(this.addr,e),sn(t,e)}}function Kp(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(an(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),sn(t,e)}else{if(an(t,i))return;Od.set(i),n.uniformMatrix2fv(this.addr,!1,Od),sn(t,i)}}function Qp(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(an(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),sn(t,e)}else{if(an(t,i))return;Nd.set(i),n.uniformMatrix3fv(this.addr,!1,Nd),sn(t,i)}}function $p(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(an(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),sn(t,e)}else{if(an(t,i))return;Dd.set(i),n.uniformMatrix4fv(this.addr,!1,Dd),sn(t,i)}}function ef(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function tf(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(an(t,e))return;n.uniform2iv(this.addr,e),sn(t,e)}}function nf(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(an(t,e))return;n.uniform3iv(this.addr,e),sn(t,e)}}function rf(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(an(t,e))return;n.uniform4iv(this.addr,e),sn(t,e)}}function af(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function sf(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(an(t,e))return;n.uniform2uiv(this.addr,e),sn(t,e)}}function of(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(an(t,e))return;n.uniform3uiv(this.addr,e),sn(t,e)}}function lf(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(an(t,e))return;n.uniform4uiv(this.addr,e),sn(t,e)}}function cf(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let a=this.type===n.SAMPLER_2D_SHADOW?Lu:Pu;t.setTexture2D(e||a,r)}function hf(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||Uu,r)}function df(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTextureCube(e||Du,r)}function uf(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||Iu,r)}function pf(n,e){n.uniform1fv(this.addr,e)}function ff(n,e){let t=Aa(e,this.size,2);n.uniform2fv(this.addr,t)}function mf(n,e){let t=Aa(e,this.size,3);n.uniform3fv(this.addr,t)}function gf(n,e){let t=Aa(e,this.size,4);n.uniform4fv(this.addr,t)}function vf(n,e){let t=Aa(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function yf(n,e){let t=Aa(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function _f(n,e){let t=Aa(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function Mf(n,e){n.uniform1iv(this.addr,e)}function xf(n,e){n.uniform2iv(this.addr,e)}function bf(n,e){n.uniform3iv(this.addr,e)}function Sf(n,e){n.uniform4iv(this.addr,e)}function Ef(n,e){n.uniform1uiv(this.addr,e)}function Tf(n,e){n.uniform2uiv(this.addr,e)}function wf(n,e){n.uniform3uiv(this.addr,e)}function Af(n,e){n.uniform4uiv(this.addr,e)}function Rf(n,e,t){let i=this.cache,r=e.length,a=Xo(t,r);an(i,a)||(n.uniform1iv(this.addr,a),sn(i,a));for(let s=0;s!==r;++s)t.setTexture2D(e[s]||Pu,a[s])}function Cf(n,e,t){let i=this.cache,r=e.length,a=Xo(t,r);an(i,a)||(n.uniform1iv(this.addr,a),sn(i,a));for(let s=0;s!==r;++s)t.setTexture3D(e[s]||Uu,a[s])}function Pf(n,e,t){let i=this.cache,r=e.length,a=Xo(t,r);an(i,a)||(n.uniform1iv(this.addr,a),sn(i,a));for(let s=0;s!==r;++s)t.setTextureCube(e[s]||Du,a[s])}function Lf(n,e,t){let i=this.cache,r=e.length,a=Xo(t,r);an(i,a)||(n.uniform1iv(this.addr,a),sn(i,a));for(let s=0;s!==r;++s)t.setTexture2DArray(e[s]||Iu,a[s])}var uc=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=(function(r){switch(r){case 5126:return Yp;case 35664:return qp;case 35665:return Zp;case 35666:return Jp;case 35674:return Kp;case 35675:return Qp;case 35676:return $p;case 5124:case 35670:return ef;case 35667:case 35671:return tf;case 35668:case 35672:return nf;case 35669:case 35673:return rf;case 5125:return af;case 36294:return sf;case 36295:return of;case 36296:return lf;case 35678:case 36198:case 36298:case 36306:case 35682:return cf;case 35679:case 36299:case 36307:return hf;case 35680:case 36300:case 36308:case 36293:return df;case 36289:case 36303:case 36311:case 36292:return uf}})(t.type)}},pc=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=(function(r){switch(r){case 5126:return pf;case 35664:return ff;case 35665:return mf;case 35666:return gf;case 35674:return vf;case 35675:return yf;case 35676:return _f;case 5124:case 35670:return Mf;case 35667:case 35671:return xf;case 35668:case 35672:return bf;case 35669:case 35673:return Sf;case 5125:return Ef;case 36294:return Tf;case 36295:return wf;case 36296:return Af;case 35678:case 36198:case 36298:case 36306:case 35682:return Rf;case 35679:case 36299:case 36307:return Cf;case 35680:case 36300:case 36308:case 36293:return Pf;case 36289:case 36303:case 36311:case 36292:return Lf}})(t.type)}},fc=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let r=this.seq;for(let a=0,s=r.length;a!==s;++a){let o=r[a];o.setValue(e,t[o.id],i)}}},Vl=/(\w+)(\])?(\[|\.)?/g;function Bd(n,e){n.seq.push(e),n.map[e.id]=e}function If(n,e,t){let i=n.name,r=i.length;for(Vl.lastIndex=0;;){let a=Vl.exec(i),s=Vl.lastIndex,o=a[1],l=a[2]==="]",c=a[3];if(l&&(o|=0),c===void 0||c==="["&&s+2===r){Bd(t,c===void 0?new uc(o,n,e):new pc(o,n,e));break}{let h=t.map[o];h===void 0&&(h=new fc(o),Bd(t,h)),t=h}}}var sa=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){let a=e.getActiveUniform(t,r);If(a,e.getUniformLocation(t,a.name),this)}}setValue(e,t,i,r){let a=this.map[t];a!==void 0&&a.setValue(e,i,r)}setOptional(e,t,i){let r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let a=0,s=t.length;a!==s;++a){let o=t[a],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,r)}}static seqWithValue(e,t){let i=[];for(let r=0,a=e.length;r!==a;++r){let s=e[r];s.id in t&&i.push(s)}return i}};function Fd(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var Uf=37297,Df=0;function zd(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=n.getShaderInfoLog(e).trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let s=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+(function(o,l){let c=o.split(`
`),h=[],p=Math.max(l-6,0),u=Math.min(l+6,c.length);for(let m=p;m<u;m++){let g=m+1;h.push(`${g===l?">":" "} ${g}: ${c[m]}`)}return h.join(`
`)})(n.getShaderSource(e),s)}return r}function Nf(n,e){let t=(function(i){let r=Ft.getPrimaries(Ft.workingColorSpace),a=Ft.getPrimaries(i),s;switch(r===a?s="":r===mo&&a===fo?s="LinearDisplayP3ToLinearSRGB":r===fo&&a===mo&&(s="LinearSRGBToLinearDisplayP3"),i){case Bi:case Wo:return[s,"LinearTransferOETF"];case Vt:case ah:return[s,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",i),[s,"LinearTransferOETF"]}})(e);return`vec4 ${n}( vec4 value ) { return ${t[0]}( ${t[1]}( value ) ); }`}function Of(n,e){let t;switch(e){case lp:t="Linear";break;case ih:t="Reinhard";break;case cp:t="OptimizedCineon";break;case hp:t="ACESFilmic";break;case up:t="AgX";break;case dp:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function Kr(n){return n!==""}function Hd(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function kd(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Bf=/^[ \t]*#include +<([\w\d./]+)>/gm;function mc(n){return n.replace(Bf,zf)}var Ff=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function zf(n,e){let t=pt[e];if(t===void 0){let i=Ff.get(e);if(i===void 0)throw new Error("Can not resolve #include <"+e+">");t=pt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i)}return mc(t)}var Hf=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Gd(n){return n.replace(Hf,kf)}function kf(n,e,t,i){let r="";for(let a=parseInt(e);a<parseInt(t);a++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return r}function Vd(n){let e="precision "+n.precision+` float;
precision `+n.precision+" int;";return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function Gf(n,e,t,i){let r=n.getContext(),a=t.defines,s=t.vertexShader,o=t.fragmentShader,l=(function(k){let te="SHADOWMAP_TYPE_BASIC";return k.shadowMapType===fu?te="SHADOWMAP_TYPE_PCF":k.shadowMapType===ap?te="SHADOWMAP_TYPE_PCF_SOFT":k.shadowMapType===Di&&(te="SHADOWMAP_TYPE_VSM"),te})(t),c=(function(k){let te="ENVMAP_TYPE_CUBE";if(k.envMap)switch(k.envMapMode){case oa:case la:te="ENVMAP_TYPE_CUBE";break;case Vo:te="ENVMAP_TYPE_CUBE_UV"}return te})(t),h=(function(k){let te="ENVMAP_MODE_REFLECTION";return k.envMap&&k.envMapMode===la&&(te="ENVMAP_MODE_REFRACTION"),te})(t),p=(function(k){let te="ENVMAP_BLENDING_NONE";if(k.envMap)switch(k.combine){case gu:te="ENVMAP_BLENDING_MULTIPLY";break;case sp:te="ENVMAP_BLENDING_MIX";break;case op:te="ENVMAP_BLENDING_ADD"}return te})(t),u=(function(k){let te=k.envMapCubeUVHeight;if(te===null)return null;let re=Math.log2(te)-2,_e=1/te;return{texelWidth:1/(3*Math.max(Math.pow(2,re),112)),texelHeight:_e,maxMip:re}})(t),m=t.isWebGL2?"":(function(k){return[k.extensionDerivatives||k.envMapCubeUVHeight||k.bumpMap||k.normalMapTangentSpace||k.clearcoatNormalMap||k.flatShading||k.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(k.extensionFragDepth||k.logarithmicDepthBuffer)&&k.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",k.extensionDrawBuffers&&k.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(k.extensionShaderTextureLOD||k.envMap||k.transmission)&&k.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(Kr).join(`
`)})(t),g=(function(k){return[k.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":""].filter(Kr).join(`
`)})(t),M=(function(k){let te=[];for(let re in k){let _e=k[re];_e!==!1&&te.push("#define "+re+" "+_e)}return te.join(`
`)})(a),f=r.createProgram(),b,v,_=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(b=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,M].filter(Kr).join(`
`),b.length>0&&(b+=`
`),v=[m,"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,M].filter(Kr).join(`
`),v.length>0&&(v+=`
`)):(b=[Vd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,M,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors&&t.isWebGL2?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Kr).join(`
`),v=[m,Vd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,M,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+p:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Qi?"#define TONE_MAPPING":"",t.toneMapping!==Qi?pt.tonemapping_pars_fragment:"",t.toneMapping!==Qi?Of("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",pt.colorspace_pars_fragment,Nf("linearToOutputTexel",t.outputColorSpace),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Kr).join(`
`)),s=mc(s),s=Hd(s,t),s=kd(s,t),o=mc(o),o=Hd(o,t),o=kd(o,t),s=Gd(s),o=Gd(o),t.isWebGL2&&t.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,b=[g,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+b,v=["precision mediump sampler2DArray;","#define varying in",t.glslVersion===ld?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===ld?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+v);let R=_+b+s,w=_+v+o,C=Fd(r,r.VERTEX_SHADER,R),N=Fd(r,r.FRAGMENT_SHADER,w);function V(k){if(n.debug.checkShaderErrors){let te=r.getProgramInfoLog(f).trim(),re=r.getShaderInfoLog(C).trim(),_e=r.getShaderInfoLog(N).trim(),Pe=!0,ce=!0;if(r.getProgramParameter(f,r.LINK_STATUS)===!1)if(Pe=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,f,C,N);else{let he=zd(r,C,"vertex"),me=zd(r,N,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(f,r.VALIDATE_STATUS)+`

Program Info Log: `+te+`
`+he+`
`+me)}else te!==""?console.warn("THREE.WebGLProgram: Program Info Log:",te):re!==""&&_e!==""||(ce=!1);ce&&(k.diagnostics={runnable:Pe,programLog:te,vertexShader:{log:re,prefix:b},fragmentShader:{log:_e,prefix:v}})}r.deleteShader(C),r.deleteShader(N),H=new sa(r,f),j=(function(te,re){let _e={},Pe=te.getProgramParameter(re,te.ACTIVE_ATTRIBUTES);for(let ce=0;ce<Pe;ce++){let he=te.getActiveAttrib(re,ce),me=he.name,J=1;he.type===te.FLOAT_MAT2&&(J=2),he.type===te.FLOAT_MAT3&&(J=3),he.type===te.FLOAT_MAT4&&(J=4),_e[me]={type:he.type,location:te.getAttribLocation(re,me),locationSize:J}}return _e})(r,f)}let H,j;r.attachShader(f,C),r.attachShader(f,N),t.index0AttributeName!==void 0?r.bindAttribLocation(f,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(f,0,"position"),r.linkProgram(f),this.getUniforms=function(){return H===void 0&&V(this),H},this.getAttributes=function(){return j===void 0&&V(this),j};let se=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return se===!1&&(se=r.getProgramParameter(f,Uf)),se},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(f),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Df++,this.cacheKey=e,this.usedTimes=1,this.program=f,this.vertexShader=C,this.fragmentShader=N,this}var Vf=0,gc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,r=this._getShaderStage(t),a=this._getShaderStage(i),s=this._getShaderCacheForMaterial(e);return s.has(r)===!1&&(s.add(r),r.usedTimes++),s.has(a)===!1&&(s.add(a),a.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new vc(e),t.set(e,i)),i}},vc=class{constructor(e){this.id=Vf++,this.code=e,this.usedTimes=0}};function Wf(n,e,t,i,r,a,s){let o=new So,l=new gc,c=[],h=r.isWebGL2,p=r.logarithmicDepthBuffer,u=r.vertexTextures,m=r.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function M(f){return f===0?"uv":`uv${f}`}return{getParameters:function(f,b,v,_,R){let w=_.fog,C=R.geometry,N=f.isMeshStandardMaterial?_.environment:null,V=(f.isMeshStandardMaterial?t:e).get(f.envMap||N),H=V&&V.mapping===Vo?V.image.height:null,j=g[f.type];f.precision!==null&&(m=r.getMaxPrecision(f.precision),m!==f.precision&&console.warn("THREE.WebGLProgram.getParameters:",f.precision,"not supported, using",m,"instead."));let se=C.morphAttributes.position||C.morphAttributes.normal||C.morphAttributes.color,k=se!==void 0?se.length:0,te,re,_e,Pe,ce=0;if(C.morphAttributes.position!==void 0&&(ce=1),C.morphAttributes.normal!==void 0&&(ce=2),C.morphAttributes.color!==void 0&&(ce=3),j){let on=mi[j];te=on.vertexShader,re=on.fragmentShader}else te=f.vertexShader,re=f.fragmentShader,l.update(f),_e=l.getVertexShaderID(f),Pe=l.getFragmentShaderID(f);let he=n.getRenderTarget(),me=R.isInstancedMesh===!0,J=R.isBatchedMesh===!0,K=!!f.map,Se=!!f.matcap,L=!!V,P=!!f.aoMap,$=!!f.lightMap,de=!!f.bumpMap,W=!!f.normalMap,ie=!!f.displacementMap,X=!!f.emissiveMap,q=!!f.metalnessMap,ne=!!f.roughnessMap,ge=f.anisotropy>0,ve=f.clearcoat>0,A=f.iridescence>0,oe=f.sheen>0,Q=f.transmission>0,Z=ge&&!!f.anisotropyMap,fe=ve&&!!f.clearcoatMap,Re=ve&&!!f.clearcoatNormalMap,Ue=ve&&!!f.clearcoatRoughnessMap,Ge=A&&!!f.iridescenceMap,Je=A&&!!f.iridescenceThicknessMap,Ve=oe&&!!f.sheenColorMap,We=oe&&!!f.sheenRoughnessMap,ct=!!f.specularMap,qt=!!f.specularColorMap,Ke=!!f.specularIntensityMap,At=Q&&!!f.transmissionMap,mt=Q&&!!f.thicknessMap,wr=!!f.gradientMap,di=!!f.alphaMap,xi=f.alphaTest>0,Cn=!!f.alphaHash,gn=!!f.extensions,He=!!C.attributes.uv1,pe=!!C.attributes.uv2,ir=!!C.attributes.uv3,Dn=Qi;return f.toneMapped&&(he!==null&&he.isXRRenderTarget!==!0||(Dn=n.toneMapping)),{isWebGL2:h,shaderID:j,shaderType:f.type,shaderName:f.name,vertexShader:te,fragmentShader:re,defines:f.defines,customVertexShaderID:_e,customFragmentShaderID:Pe,isRawShaderMaterial:f.isRawShaderMaterial===!0,glslVersion:f.glslVersion,precision:m,batching:J,instancing:me,instancingColor:me&&R.instanceColor!==null,supportsVertexTextures:u,outputColorSpace:he===null?n.outputColorSpace:he.isXRRenderTarget===!0?he.texture.colorSpace:Bi,map:K,matcap:Se,envMap:L,envMapMode:L&&V.mapping,envMapCubeUVHeight:H,aoMap:P,lightMap:$,bumpMap:de,normalMap:W,displacementMap:u&&ie,emissiveMap:X,normalMapObjectSpace:W&&f.normalMapType===1,normalMapTangentSpace:W&&f.normalMapType===0,metalnessMap:q,roughnessMap:ne,anisotropy:ge,anisotropyMap:Z,clearcoat:ve,clearcoatMap:fe,clearcoatNormalMap:Re,clearcoatRoughnessMap:Ue,iridescence:A,iridescenceMap:Ge,iridescenceThicknessMap:Je,sheen:oe,sheenColorMap:Ve,sheenRoughnessMap:We,specularMap:ct,specularColorMap:qt,specularIntensityMap:Ke,transmission:Q,transmissionMap:At,thicknessMap:mt,gradientMap:wr,opaque:f.transparent===!1&&f.blending===1,alphaMap:di,alphaTest:xi,alphaHash:Cn,combine:f.combine,mapUv:K&&M(f.map.channel),aoMapUv:P&&M(f.aoMap.channel),lightMapUv:$&&M(f.lightMap.channel),bumpMapUv:de&&M(f.bumpMap.channel),normalMapUv:W&&M(f.normalMap.channel),displacementMapUv:ie&&M(f.displacementMap.channel),emissiveMapUv:X&&M(f.emissiveMap.channel),metalnessMapUv:q&&M(f.metalnessMap.channel),roughnessMapUv:ne&&M(f.roughnessMap.channel),anisotropyMapUv:Z&&M(f.anisotropyMap.channel),clearcoatMapUv:fe&&M(f.clearcoatMap.channel),clearcoatNormalMapUv:Re&&M(f.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ue&&M(f.clearcoatRoughnessMap.channel),iridescenceMapUv:Ge&&M(f.iridescenceMap.channel),iridescenceThicknessMapUv:Je&&M(f.iridescenceThicknessMap.channel),sheenColorMapUv:Ve&&M(f.sheenColorMap.channel),sheenRoughnessMapUv:We&&M(f.sheenRoughnessMap.channel),specularMapUv:ct&&M(f.specularMap.channel),specularColorMapUv:qt&&M(f.specularColorMap.channel),specularIntensityMapUv:Ke&&M(f.specularIntensityMap.channel),transmissionMapUv:At&&M(f.transmissionMap.channel),thicknessMapUv:mt&&M(f.thicknessMap.channel),alphaMapUv:di&&M(f.alphaMap.channel),vertexTangents:!!C.attributes.tangent&&(W||ge),vertexColors:f.vertexColors,vertexAlphas:f.vertexColors===!0&&!!C.attributes.color&&C.attributes.color.itemSize===4,vertexUv1s:He,vertexUv2s:pe,vertexUv3s:ir,pointsUvs:R.isPoints===!0&&!!C.attributes.uv&&(K||di),fog:!!w,useFog:f.fog===!0,fogExp2:w&&w.isFogExp2,flatShading:f.flatShading===!0,sizeAttenuation:f.sizeAttenuation===!0,logarithmicDepthBuffer:p,skinning:R.isSkinnedMesh===!0,morphTargets:C.morphAttributes.position!==void 0,morphNormals:C.morphAttributes.normal!==void 0,morphColors:C.morphAttributes.color!==void 0,morphTargetsCount:k,morphTextureStride:ce,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:f.dithering,shadowMapEnabled:n.shadowMap.enabled&&v.length>0,shadowMapType:n.shadowMap.type,toneMapping:Dn,useLegacyLights:n._useLegacyLights,decodeVideoTexture:K&&f.map.isVideoTexture===!0&&Ft.getTransfer(f.map.colorSpace)===kt,premultipliedAlpha:f.premultipliedAlpha,doubleSided:f.side===2,flipSided:f.side===Mn,useDepthPacking:f.depthPacking>=0,depthPacking:f.depthPacking||0,index0AttributeName:f.index0AttributeName,extensionDerivatives:gn&&f.extensions.derivatives===!0,extensionFragDepth:gn&&f.extensions.fragDepth===!0,extensionDrawBuffers:gn&&f.extensions.drawBuffers===!0,extensionShaderTextureLOD:gn&&f.extensions.shaderTextureLOD===!0,extensionClipCullDistance:gn&&f.extensions.clipCullDistance&&i.has("WEBGL_clip_cull_distance"),rendererExtensionFragDepth:h||i.has("EXT_frag_depth"),rendererExtensionDrawBuffers:h||i.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:h||i.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:f.customProgramCacheKey()}},getProgramCacheKey:function(f){let b=[];if(f.shaderID?b.push(f.shaderID):(b.push(f.customVertexShaderID),b.push(f.customFragmentShaderID)),f.defines!==void 0)for(let v in f.defines)b.push(v),b.push(f.defines[v]);return f.isRawShaderMaterial===!1&&((function(v,_){v.push(_.precision),v.push(_.outputColorSpace),v.push(_.envMapMode),v.push(_.envMapCubeUVHeight),v.push(_.mapUv),v.push(_.alphaMapUv),v.push(_.lightMapUv),v.push(_.aoMapUv),v.push(_.bumpMapUv),v.push(_.normalMapUv),v.push(_.displacementMapUv),v.push(_.emissiveMapUv),v.push(_.metalnessMapUv),v.push(_.roughnessMapUv),v.push(_.anisotropyMapUv),v.push(_.clearcoatMapUv),v.push(_.clearcoatNormalMapUv),v.push(_.clearcoatRoughnessMapUv),v.push(_.iridescenceMapUv),v.push(_.iridescenceThicknessMapUv),v.push(_.sheenColorMapUv),v.push(_.sheenRoughnessMapUv),v.push(_.specularMapUv),v.push(_.specularColorMapUv),v.push(_.specularIntensityMapUv),v.push(_.transmissionMapUv),v.push(_.thicknessMapUv),v.push(_.combine),v.push(_.fogExp2),v.push(_.sizeAttenuation),v.push(_.morphTargetsCount),v.push(_.morphAttributeCount),v.push(_.numDirLights),v.push(_.numPointLights),v.push(_.numSpotLights),v.push(_.numSpotLightMaps),v.push(_.numHemiLights),v.push(_.numRectAreaLights),v.push(_.numDirLightShadows),v.push(_.numPointLightShadows),v.push(_.numSpotLightShadows),v.push(_.numSpotLightShadowsWithMaps),v.push(_.numLightProbes),v.push(_.shadowMapType),v.push(_.toneMapping),v.push(_.numClippingPlanes),v.push(_.numClipIntersection),v.push(_.depthPacking)})(b,f),(function(v,_){o.disableAll(),_.isWebGL2&&o.enable(0),_.supportsVertexTextures&&o.enable(1),_.instancing&&o.enable(2),_.instancingColor&&o.enable(3),_.matcap&&o.enable(4),_.envMap&&o.enable(5),_.normalMapObjectSpace&&o.enable(6),_.normalMapTangentSpace&&o.enable(7),_.clearcoat&&o.enable(8),_.iridescence&&o.enable(9),_.alphaTest&&o.enable(10),_.vertexColors&&o.enable(11),_.vertexAlphas&&o.enable(12),_.vertexUv1s&&o.enable(13),_.vertexUv2s&&o.enable(14),_.vertexUv3s&&o.enable(15),_.vertexTangents&&o.enable(16),_.anisotropy&&o.enable(17),_.alphaHash&&o.enable(18),_.batching&&o.enable(19),v.push(o.mask),o.disableAll(),_.fog&&o.enable(0),_.useFog&&o.enable(1),_.flatShading&&o.enable(2),_.logarithmicDepthBuffer&&o.enable(3),_.skinning&&o.enable(4),_.morphTargets&&o.enable(5),_.morphNormals&&o.enable(6),_.morphColors&&o.enable(7),_.premultipliedAlpha&&o.enable(8),_.shadowMapEnabled&&o.enable(9),_.useLegacyLights&&o.enable(10),_.doubleSided&&o.enable(11),_.flipSided&&o.enable(12),_.useDepthPacking&&o.enable(13),_.dithering&&o.enable(14),_.transmission&&o.enable(15),_.sheen&&o.enable(16),_.opaque&&o.enable(17),_.pointsUvs&&o.enable(18),_.decodeVideoTexture&&o.enable(19),v.push(o.mask)})(b,f),b.push(n.outputColorSpace)),b.push(f.customProgramCacheKey),b.join()},getUniforms:function(f){let b=g[f.type],v;if(b){let _=mi[b];v=wa.clone(_.uniforms)}else v=f.uniforms;return v},acquireProgram:function(f,b){let v;for(let _=0,R=c.length;_<R;_++){let w=c[_];if(w.cacheKey===b){v=w,++v.usedTimes;break}}return v===void 0&&(v=new Gf(n,b,f,a),c.push(v)),v},releaseProgram:function(f){if(--f.usedTimes==0){let b=c.indexOf(f);c[b]=c[c.length-1],c.pop(),f.destroy()}},releaseShaderCache:function(f){l.remove(f)},programs:c,dispose:function(){l.dispose()}}}function Xf(){let n=new WeakMap;return{get:function(e){let t=n.get(e);return t===void 0&&(t={},n.set(e,t)),t},remove:function(e){n.delete(e)},update:function(e,t,i){n.get(e)[t]=i},dispose:function(){n=new WeakMap}}}function jf(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function Wd(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Xd(){let n=[],e=0,t=[],i=[],r=[];function a(s,o,l,c,h,p){let u=n[e];return u===void 0?(u={id:s.id,object:s,geometry:o,material:l,groupOrder:c,renderOrder:s.renderOrder,z:h,group:p},n[e]=u):(u.id=s.id,u.object=s,u.geometry=o,u.material=l,u.groupOrder=c,u.renderOrder=s.renderOrder,u.z=h,u.group=p),e++,u}return{opaque:t,transmissive:i,transparent:r,init:function(){e=0,t.length=0,i.length=0,r.length=0},push:function(s,o,l,c,h,p){let u=a(s,o,l,c,h,p);l.transmission>0?i.push(u):l.transparent===!0?r.push(u):t.push(u)},unshift:function(s,o,l,c,h,p){let u=a(s,o,l,c,h,p);l.transmission>0?i.unshift(u):l.transparent===!0?r.unshift(u):t.unshift(u)},finish:function(){for(let s=e,o=n.length;s<o;s++){let l=n[s];if(l.id===null)break;l.id=null,l.object=null,l.geometry=null,l.material=null,l.group=null}},sort:function(s,o){t.length>1&&t.sort(s||jf),i.length>1&&i.sort(o||Wd),r.length>1&&r.sort(o||Wd)}}}function Yf(){let n=new WeakMap;return{get:function(e,t){let i=n.get(e),r;return i===void 0?(r=new Xd,n.set(e,[r])):t>=i.length?(r=new Xd,i.push(r)):r=i[t],r},dispose:function(){n=new WeakMap}}}function qf(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new D,color:new qe};break;case"SpotLight":t={position:new D,direction:new D,color:new qe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new D,color:new qe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new D,skyColor:new qe,groundColor:new qe};break;case"RectAreaLight":t={color:new qe,position:new D,halfWidth:new D,halfHeight:new D}}return n[e.id]=t,t}}}var Zf=0;function Jf(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function Kf(n,e){let t=new qf,i=(function(){let l={};return{get:function(c){if(l[c.id]!==void 0)return l[c.id];let h;switch(c.type){case"DirectionalLight":case"SpotLight":h={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ee};break;case"PointLight":h={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ee,shadowCameraNear:1,shadowCameraFar:1e3}}return l[c.id]=h,h}}})(),r={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)r.probe.push(new D);let a=new D,s=new xt,o=new xt;return{setup:function(l,c){let h=0,p=0,u=0;for(let j=0;j<9;j++)r.probe[j].set(0,0,0);let m=0,g=0,M=0,f=0,b=0,v=0,_=0,R=0,w=0,C=0,N=0;l.sort(Jf);let V=c===!0?Math.PI:1;for(let j=0,se=l.length;j<se;j++){let k=l[j],te=k.color,re=k.intensity,_e=k.distance,Pe=k.shadow&&k.shadow.map?k.shadow.map.texture:null;if(k.isAmbientLight)h+=te.r*re*V,p+=te.g*re*V,u+=te.b*re*V;else if(k.isLightProbe){for(let ce=0;ce<9;ce++)r.probe[ce].addScaledVector(k.sh.coefficients[ce],re);N++}else if(k.isDirectionalLight){let ce=t.get(k);if(ce.color.copy(k.color).multiplyScalar(k.intensity*V),k.castShadow){let he=k.shadow,me=i.get(k);me.shadowBias=he.bias,me.shadowNormalBias=he.normalBias,me.shadowRadius=he.radius,me.shadowMapSize=he.mapSize,r.directionalShadow[m]=me,r.directionalShadowMap[m]=Pe,r.directionalShadowMatrix[m]=k.shadow.matrix,v++}r.directional[m]=ce,m++}else if(k.isSpotLight){let ce=t.get(k);ce.position.setFromMatrixPosition(k.matrixWorld),ce.color.copy(te).multiplyScalar(re*V),ce.distance=_e,ce.coneCos=Math.cos(k.angle),ce.penumbraCos=Math.cos(k.angle*(1-k.penumbra)),ce.decay=k.decay,r.spot[M]=ce;let he=k.shadow;if(k.map&&(r.spotLightMap[w]=k.map,w++,he.updateMatrices(k),k.castShadow&&C++),r.spotLightMatrix[M]=he.matrix,k.castShadow){let me=i.get(k);me.shadowBias=he.bias,me.shadowNormalBias=he.normalBias,me.shadowRadius=he.radius,me.shadowMapSize=he.mapSize,r.spotShadow[M]=me,r.spotShadowMap[M]=Pe,R++}M++}else if(k.isRectAreaLight){let ce=t.get(k);ce.color.copy(te).multiplyScalar(re),ce.halfWidth.set(.5*k.width,0,0),ce.halfHeight.set(0,.5*k.height,0),r.rectArea[f]=ce,f++}else if(k.isPointLight){let ce=t.get(k);if(ce.color.copy(k.color).multiplyScalar(k.intensity*V),ce.distance=k.distance,ce.decay=k.decay,k.castShadow){let he=k.shadow,me=i.get(k);me.shadowBias=he.bias,me.shadowNormalBias=he.normalBias,me.shadowRadius=he.radius,me.shadowMapSize=he.mapSize,me.shadowCameraNear=he.camera.near,me.shadowCameraFar=he.camera.far,r.pointShadow[g]=me,r.pointShadowMap[g]=Pe,r.pointShadowMatrix[g]=k.shadow.matrix,_++}r.point[g]=ce,g++}else if(k.isHemisphereLight){let ce=t.get(k);ce.skyColor.copy(k.color).multiplyScalar(re*V),ce.groundColor.copy(k.groundColor).multiplyScalar(re*V),r.hemi[b]=ce,b++}}f>0&&(e.isWebGL2?n.has("OES_texture_float_linear")===!0?(r.rectAreaLTC1=Oe.LTC_FLOAT_1,r.rectAreaLTC2=Oe.LTC_FLOAT_2):(r.rectAreaLTC1=Oe.LTC_HALF_1,r.rectAreaLTC2=Oe.LTC_HALF_2):n.has("OES_texture_float_linear")===!0?(r.rectAreaLTC1=Oe.LTC_FLOAT_1,r.rectAreaLTC2=Oe.LTC_FLOAT_2):n.has("OES_texture_half_float_linear")===!0?(r.rectAreaLTC1=Oe.LTC_HALF_1,r.rectAreaLTC2=Oe.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),r.ambient[0]=h,r.ambient[1]=p,r.ambient[2]=u;let H=r.hash;H.directionalLength===m&&H.pointLength===g&&H.spotLength===M&&H.rectAreaLength===f&&H.hemiLength===b&&H.numDirectionalShadows===v&&H.numPointShadows===_&&H.numSpotShadows===R&&H.numSpotMaps===w&&H.numLightProbes===N||(r.directional.length=m,r.spot.length=M,r.rectArea.length=f,r.point.length=g,r.hemi.length=b,r.directionalShadow.length=v,r.directionalShadowMap.length=v,r.pointShadow.length=_,r.pointShadowMap.length=_,r.spotShadow.length=R,r.spotShadowMap.length=R,r.directionalShadowMatrix.length=v,r.pointShadowMatrix.length=_,r.spotLightMatrix.length=R+w-C,r.spotLightMap.length=w,r.numSpotLightShadowsWithMaps=C,r.numLightProbes=N,H.directionalLength=m,H.pointLength=g,H.spotLength=M,H.rectAreaLength=f,H.hemiLength=b,H.numDirectionalShadows=v,H.numPointShadows=_,H.numSpotShadows=R,H.numSpotMaps=w,H.numLightProbes=N,r.version=Zf++)},setupView:function(l,c){let h=0,p=0,u=0,m=0,g=0,M=c.matrixWorldInverse;for(let f=0,b=l.length;f<b;f++){let v=l[f];if(v.isDirectionalLight){let _=r.directional[h];_.direction.setFromMatrixPosition(v.matrixWorld),a.setFromMatrixPosition(v.target.matrixWorld),_.direction.sub(a),_.direction.transformDirection(M),h++}else if(v.isSpotLight){let _=r.spot[u];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(M),_.direction.setFromMatrixPosition(v.matrixWorld),a.setFromMatrixPosition(v.target.matrixWorld),_.direction.sub(a),_.direction.transformDirection(M),u++}else if(v.isRectAreaLight){let _=r.rectArea[m];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(M),o.identity(),s.copy(v.matrixWorld),s.premultiply(M),o.extractRotation(s),_.halfWidth.set(.5*v.width,0,0),_.halfHeight.set(0,.5*v.height,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),m++}else if(v.isPointLight){let _=r.point[p];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(M),p++}else if(v.isHemisphereLight){let _=r.hemi[g];_.direction.setFromMatrixPosition(v.matrixWorld),_.direction.transformDirection(M),g++}}},state:r}}function jd(n,e){let t=new Kf(n,e),i=[],r=[];return{init:function(){i.length=0,r.length=0},state:{lightsArray:i,shadowsArray:r,lights:t},setupLights:function(a){t.setup(i,a)},setupLightsView:function(a){t.setupView(i,a)},pushLight:function(a){i.push(a)},pushShadow:function(a){r.push(a)}}}function Qf(n,e){let t=new WeakMap;return{get:function(i,r=0){let a=t.get(i),s;return a===void 0?(s=new jd(n,e),t.set(i,[s])):r>=a.length?(s=new jd(n,e),a.push(s)):s=a[r],s},dispose:function(){t=new WeakMap}}}var yc=class extends Mi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},_c=class extends Mi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function $f(n,e,t){let i=new ma,r=new Ee,a=new Ee,s=new Ot,o=new yc({depthPacking:3201}),l=new _c,c={},h=t.maxTextureSize,p={[er]:Mn,[Mn]:er,2:2},u=new tn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ee},radius:{value:4}},vertexShader:`void main() {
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
}`}),m=u.clone();m.defines.HORIZONTAL_PASS=1;let g=new St;g.setAttribute("position",new bt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let M=new st(g,u),f=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=fu;let b=this.type;function v(C,N){let V=e.update(M);u.defines.VSM_SAMPLES!==C.blurSamples&&(u.defines.VSM_SAMPLES=C.blurSamples,m.defines.VSM_SAMPLES=C.blurSamples,u.needsUpdate=!0,m.needsUpdate=!0),C.mapPass===null&&(C.mapPass=new Rn(r.x,r.y)),u.uniforms.shadow_pass.value=C.map.texture,u.uniforms.resolution.value=C.mapSize,u.uniforms.radius.value=C.radius,n.setRenderTarget(C.mapPass),n.clear(),n.renderBufferDirect(N,null,V,u,M,null),m.uniforms.shadow_pass.value=C.mapPass.texture,m.uniforms.resolution.value=C.mapSize,m.uniforms.radius.value=C.radius,n.setRenderTarget(C.map),n.clear(),n.renderBufferDirect(N,null,V,m,M,null)}function _(C,N,V,H){let j=null,se=V.isPointLight===!0?C.customDistanceMaterial:C.customDepthMaterial;if(se!==void 0)j=se;else if(j=V.isPointLight===!0?l:o,n.localClippingEnabled&&N.clipShadows===!0&&Array.isArray(N.clippingPlanes)&&N.clippingPlanes.length!==0||N.displacementMap&&N.displacementScale!==0||N.alphaMap&&N.alphaTest>0||N.map&&N.alphaTest>0){let k=j.uuid,te=N.uuid,re=c[k];re===void 0&&(re={},c[k]=re);let _e=re[te];_e===void 0&&(_e=j.clone(),re[te]=_e,N.addEventListener("dispose",w)),j=_e}return j.visible=N.visible,j.wireframe=N.wireframe,j.side=H===Di?N.shadowSide!==null?N.shadowSide:N.side:N.shadowSide!==null?N.shadowSide:p[N.side],j.alphaMap=N.alphaMap,j.alphaTest=N.alphaTest,j.map=N.map,j.clipShadows=N.clipShadows,j.clippingPlanes=N.clippingPlanes,j.clipIntersection=N.clipIntersection,j.displacementMap=N.displacementMap,j.displacementScale=N.displacementScale,j.displacementBias=N.displacementBias,j.wireframeLinewidth=N.wireframeLinewidth,j.linewidth=N.linewidth,V.isPointLight===!0&&j.isMeshDistanceMaterial===!0&&(n.properties.get(j).light=V),j}function R(C,N,V,H,j){if(C.visible===!1)return;if(C.layers.test(N.layers)&&(C.isMesh||C.isLine||C.isPoints)&&(C.castShadow||C.receiveShadow&&j===Di)&&(!C.frustumCulled||i.intersectsObject(C))){C.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,C.matrixWorld);let k=e.update(C),te=C.material;if(Array.isArray(te)){let re=k.groups;for(let _e=0,Pe=re.length;_e<Pe;_e++){let ce=re[_e],he=te[ce.materialIndex];if(he&&he.visible){let me=_(C,he,H,j);C.onBeforeShadow(n,C,N,V,k,me,ce),n.renderBufferDirect(V,null,k,me,C,ce),C.onAfterShadow(n,C,N,V,k,me,ce)}}}else if(te.visible){let re=_(C,te,H,j);C.onBeforeShadow(n,C,N,V,k,re,null),n.renderBufferDirect(V,null,k,re,C,null),C.onAfterShadow(n,C,N,V,k,re,null)}}let se=C.children;for(let k=0,te=se.length;k<te;k++)R(se[k],N,V,H,j)}function w(C){C.target.removeEventListener("dispose",w);for(let N in c){let V=c[N],H=C.target.uuid;H in V&&(V[H].dispose(),delete V[H])}}this.render=function(C,N,V){if(f.enabled===!1||f.autoUpdate===!1&&f.needsUpdate===!1||C.length===0)return;let H=n.getRenderTarget(),j=n.getActiveCubeFace(),se=n.getActiveMipmapLevel(),k=n.state;k.setBlending(0),k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);let te=b!==Di&&this.type===Di,re=b===Di&&this.type!==Di;for(let _e=0,Pe=C.length;_e<Pe;_e++){let ce=C[_e],he=ce.shadow;if(he===void 0){console.warn("THREE.WebGLShadowMap:",ce,"has no shadow.");continue}if(he.autoUpdate===!1&&he.needsUpdate===!1)continue;r.copy(he.mapSize);let me=he.getFrameExtents();if(r.multiply(me),a.copy(he.mapSize),(r.x>h||r.y>h)&&(r.x>h&&(a.x=Math.floor(h/me.x),r.x=a.x*me.x,he.mapSize.x=a.x),r.y>h&&(a.y=Math.floor(h/me.y),r.y=a.y*me.y,he.mapSize.y=a.y)),he.map===null||te===!0||re===!0){let K=this.type!==Di?{minFilter:An,magFilter:An}:{};he.map!==null&&he.map.dispose(),he.map=new Rn(r.x,r.y,K),he.map.texture.name=ce.name+".shadowMap",he.camera.updateProjectionMatrix()}n.setRenderTarget(he.map),n.clear();let J=he.getViewportCount();for(let K=0;K<J;K++){let Se=he.getViewport(K);s.set(a.x*Se.x,a.y*Se.y,a.x*Se.z,a.y*Se.w),k.viewport(s),he.updateMatrices(ce,K),i=he.getFrustum(),R(N,V,he.camera,ce,this.type)}he.isPointLightShadow!==!0&&this.type===Di&&v(he,V),he.needsUpdate=!1}b=this.type,f.needsUpdate=!1,n.setRenderTarget(H,j,se)}}function em(n,e,t){let i=t.isWebGL2,r=new function(){let A=!1,oe=new Ot,Q=null,Z=new Ot(0,0,0,0);return{setMask:function(fe){Q===fe||A||(n.colorMask(fe,fe,fe,fe),Q=fe)},setLocked:function(fe){A=fe},setClear:function(fe,Re,Ue,Ge,Je){Je===!0&&(fe*=Ge,Re*=Ge,Ue*=Ge),oe.set(fe,Re,Ue,Ge),Z.equals(oe)===!1&&(n.clearColor(fe,Re,Ue,Ge),Z.copy(oe))},reset:function(){A=!1,Q=null,Z.set(-1,0,0,0)}}},a=new function(){let A=!1,oe=null,Q=null,Z=null;return{setTest:function(fe){fe?de(n.DEPTH_TEST):W(n.DEPTH_TEST)},setMask:function(fe){oe===fe||A||(n.depthMask(fe),oe=fe)},setFunc:function(fe){if(Q!==fe){switch(fe){case 0:n.depthFunc(n.NEVER);break;case 1:n.depthFunc(n.ALWAYS);break;case 2:n.depthFunc(n.LESS);break;case 3:default:n.depthFunc(n.LEQUAL);break;case 4:n.depthFunc(n.EQUAL);break;case 5:n.depthFunc(n.GEQUAL);break;case 6:n.depthFunc(n.GREATER);break;case 7:n.depthFunc(n.NOTEQUAL)}Q=fe}},setLocked:function(fe){A=fe},setClear:function(fe){Z!==fe&&(n.clearDepth(fe),Z=fe)},reset:function(){A=!1,oe=null,Q=null,Z=null}}},s=new function(){let A=!1,oe=null,Q=null,Z=null,fe=null,Re=null,Ue=null,Ge=null,Je=null;return{setTest:function(Ve){A||(Ve?de(n.STENCIL_TEST):W(n.STENCIL_TEST))},setMask:function(Ve){oe===Ve||A||(n.stencilMask(Ve),oe=Ve)},setFunc:function(Ve,We,ct){Q===Ve&&Z===We&&fe===ct||(n.stencilFunc(Ve,We,ct),Q=Ve,Z=We,fe=ct)},setOp:function(Ve,We,ct){Re===Ve&&Ue===We&&Ge===ct||(n.stencilOp(Ve,We,ct),Re=Ve,Ue=We,Ge=ct)},setLocked:function(Ve){A=Ve},setClear:function(Ve){Je!==Ve&&(n.clearStencil(Ve),Je=Ve)},reset:function(){A=!1,oe=null,Q=null,Z=null,fe=null,Re=null,Ue=null,Ge=null,Je=null}}},o=new WeakMap,l=new WeakMap,c={},h={},p=new WeakMap,u=[],m=null,g=!1,M=null,f=null,b=null,v=null,_=null,R=null,w=null,C=new qe(0,0,0),N=0,V=!1,H=null,j=null,se=null,k=null,te=null,re=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),_e=!1,Pe=0,ce=n.getParameter(n.VERSION);ce.indexOf("WebGL")!==-1?(Pe=parseFloat(/^WebGL (\d)/.exec(ce)[1]),_e=Pe>=1):ce.indexOf("OpenGL ES")!==-1&&(Pe=parseFloat(/^OpenGL ES (\d)/.exec(ce)[1]),_e=Pe>=2);let he=null,me={},J=n.getParameter(n.SCISSOR_BOX),K=n.getParameter(n.VIEWPORT),Se=new Ot().fromArray(J),L=new Ot().fromArray(K);function P(A,oe,Q,Z){let fe=new Uint8Array(4),Re=n.createTexture();n.bindTexture(A,Re),n.texParameteri(A,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(A,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ue=0;Ue<Q;Ue++)!i||A!==n.TEXTURE_3D&&A!==n.TEXTURE_2D_ARRAY?n.texImage2D(oe+Ue,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,fe):n.texImage3D(oe,0,n.RGBA,1,1,Z,0,n.RGBA,n.UNSIGNED_BYTE,fe);return Re}let $={};function de(A){c[A]!==!0&&(n.enable(A),c[A]=!0)}function W(A){c[A]!==!1&&(n.disable(A),c[A]=!1)}$[n.TEXTURE_2D]=P(n.TEXTURE_2D,n.TEXTURE_2D,1),$[n.TEXTURE_CUBE_MAP]=P(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),i&&($[n.TEXTURE_2D_ARRAY]=P(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),$[n.TEXTURE_3D]=P(n.TEXTURE_3D,n.TEXTURE_3D,1,1)),r.setClear(0,0,0,1),a.setClear(1),s.setClear(0),de(n.DEPTH_TEST),a.setFunc(3),ne(!1),ge(1),de(n.CULL_FACE),q(0);let ie={[fr]:n.FUNC_ADD,101:n.FUNC_SUBTRACT,102:n.FUNC_REVERSE_SUBTRACT};if(i)ie[103]=n.MIN,ie[104]=n.MAX;else{let A=e.get("EXT_blend_minmax");A!==null&&(ie[103]=A.MIN_EXT,ie[104]=A.MAX_EXT)}let X={200:n.ZERO,201:n.ONE,202:n.SRC_COLOR,[$l]:n.SRC_ALPHA,210:n.SRC_ALPHA_SATURATE,208:n.DST_COLOR,206:n.DST_ALPHA,203:n.ONE_MINUS_SRC_COLOR,[ec]:n.ONE_MINUS_SRC_ALPHA,209:n.ONE_MINUS_DST_COLOR,207:n.ONE_MINUS_DST_ALPHA,211:n.CONSTANT_COLOR,212:n.ONE_MINUS_CONSTANT_COLOR,213:n.CONSTANT_ALPHA,214:n.ONE_MINUS_CONSTANT_ALPHA};function q(A,oe,Q,Z,fe,Re,Ue,Ge,Je,Ve){if(A!==0){if(g===!1&&(de(n.BLEND),g=!0),A===5)fe=fe||oe,Re=Re||Q,Ue=Ue||Z,oe===f&&fe===_||(n.blendEquationSeparate(ie[oe],ie[fe]),f=oe,_=fe),Q===b&&Z===v&&Re===R&&Ue===w||(n.blendFuncSeparate(X[Q],X[Z],X[Re],X[Ue]),b=Q,v=Z,R=Re,w=Ue),Ge.equals(C)!==!1&&Je===N||(n.blendColor(Ge.r,Ge.g,Ge.b,Je),C.copy(Ge),N=Je),M=A,V=!1;else if(A!==M||Ve!==V){if(f===fr&&_===fr||(n.blendEquation(n.FUNC_ADD),f=fr,_=fr),Ve)switch(A){case 1:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case 2:n.blendFunc(n.ONE,n.ONE);break;case 3:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case 4:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",A)}else switch(A){case 1:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case 2:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case 3:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case 4:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",A)}b=null,v=null,R=null,w=null,C.set(0,0,0),N=0,M=A,V=Ve}}else g===!0&&(W(n.BLEND),g=!1)}function ne(A){H!==A&&(A?n.frontFace(n.CW):n.frontFace(n.CCW),H=A)}function ge(A){A!==0?(de(n.CULL_FACE),A!==j&&(A===1?n.cullFace(n.BACK):A===2?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):W(n.CULL_FACE),j=A}function ve(A,oe,Q){A?(de(n.POLYGON_OFFSET_FILL),k===oe&&te===Q||(n.polygonOffset(oe,Q),k=oe,te=Q)):W(n.POLYGON_OFFSET_FILL)}return{buffers:{color:r,depth:a,stencil:s},enable:de,disable:W,bindFramebuffer:function(A,oe){return h[A]!==oe&&(n.bindFramebuffer(A,oe),h[A]=oe,i&&(A===n.DRAW_FRAMEBUFFER&&(h[n.FRAMEBUFFER]=oe),A===n.FRAMEBUFFER&&(h[n.DRAW_FRAMEBUFFER]=oe)),!0)},drawBuffers:function(A,oe){let Q=u,Z=!1;if(A)if(Q=p.get(oe),Q===void 0&&(Q=[],p.set(oe,Q)),A.isWebGLMultipleRenderTargets){let fe=A.texture;if(Q.length!==fe.length||Q[0]!==n.COLOR_ATTACHMENT0){for(let Re=0,Ue=fe.length;Re<Ue;Re++)Q[Re]=n.COLOR_ATTACHMENT0+Re;Q.length=fe.length,Z=!0}}else Q[0]!==n.COLOR_ATTACHMENT0&&(Q[0]=n.COLOR_ATTACHMENT0,Z=!0);else Q[0]!==n.BACK&&(Q[0]=n.BACK,Z=!0);Z&&(t.isWebGL2?n.drawBuffers(Q):e.get("WEBGL_draw_buffers").drawBuffersWEBGL(Q))},useProgram:function(A){return m!==A&&(n.useProgram(A),m=A,!0)},setBlending:q,setMaterial:function(A,oe){A.side===2?W(n.CULL_FACE):de(n.CULL_FACE);let Q=A.side===Mn;oe&&(Q=!Q),ne(Q),A.blending===1&&A.transparent===!1?q(0):q(A.blending,A.blendEquation,A.blendSrc,A.blendDst,A.blendEquationAlpha,A.blendSrcAlpha,A.blendDstAlpha,A.blendColor,A.blendAlpha,A.premultipliedAlpha),a.setFunc(A.depthFunc),a.setTest(A.depthTest),a.setMask(A.depthWrite),r.setMask(A.colorWrite);let Z=A.stencilWrite;s.setTest(Z),Z&&(s.setMask(A.stencilWriteMask),s.setFunc(A.stencilFunc,A.stencilRef,A.stencilFuncMask),s.setOp(A.stencilFail,A.stencilZFail,A.stencilZPass)),ve(A.polygonOffset,A.polygonOffsetFactor,A.polygonOffsetUnits),A.alphaToCoverage===!0?de(n.SAMPLE_ALPHA_TO_COVERAGE):W(n.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:ne,setCullFace:ge,setLineWidth:function(A){A!==se&&(_e&&n.lineWidth(A),se=A)},setPolygonOffset:ve,setScissorTest:function(A){A?de(n.SCISSOR_TEST):W(n.SCISSOR_TEST)},activeTexture:function(A){A===void 0&&(A=n.TEXTURE0+re-1),he!==A&&(n.activeTexture(A),he=A)},bindTexture:function(A,oe,Q){Q===void 0&&(Q=he===null?n.TEXTURE0+re-1:he);let Z=me[Q];Z===void 0&&(Z={type:void 0,texture:void 0},me[Q]=Z),Z.type===A&&Z.texture===oe||(he!==Q&&(n.activeTexture(Q),he=Q),n.bindTexture(A,oe||$[A]),Z.type=A,Z.texture=oe)},unbindTexture:function(){let A=me[he];A!==void 0&&A.type!==void 0&&(n.bindTexture(A.type,null),A.type=void 0,A.texture=void 0)},compressedTexImage2D:function(){try{n.compressedTexImage2D.apply(n,arguments)}catch(A){console.error("THREE.WebGLState:",A)}},compressedTexImage3D:function(){try{n.compressedTexImage3D.apply(n,arguments)}catch(A){console.error("THREE.WebGLState:",A)}},texImage2D:function(){try{n.texImage2D.apply(n,arguments)}catch(A){console.error("THREE.WebGLState:",A)}},texImage3D:function(){try{n.texImage3D.apply(n,arguments)}catch(A){console.error("THREE.WebGLState:",A)}},updateUBOMapping:function(A,oe){let Q=l.get(oe);Q===void 0&&(Q=new WeakMap,l.set(oe,Q));let Z=Q.get(A);Z===void 0&&(Z=n.getUniformBlockIndex(oe,A.name),Q.set(A,Z))},uniformBlockBinding:function(A,oe){let Q=l.get(oe).get(A);o.get(oe)!==Q&&(n.uniformBlockBinding(oe,Q,A.__bindingPointIndex),o.set(oe,Q))},texStorage2D:function(){try{n.texStorage2D.apply(n,arguments)}catch(A){console.error("THREE.WebGLState:",A)}},texStorage3D:function(){try{n.texStorage3D.apply(n,arguments)}catch(A){console.error("THREE.WebGLState:",A)}},texSubImage2D:function(){try{n.texSubImage2D.apply(n,arguments)}catch(A){console.error("THREE.WebGLState:",A)}},texSubImage3D:function(){try{n.texSubImage3D.apply(n,arguments)}catch(A){console.error("THREE.WebGLState:",A)}},compressedTexSubImage2D:function(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(A){console.error("THREE.WebGLState:",A)}},compressedTexSubImage3D:function(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(A){console.error("THREE.WebGLState:",A)}},scissor:function(A){Se.equals(A)===!1&&(n.scissor(A.x,A.y,A.z,A.w),Se.copy(A))},viewport:function(A){L.equals(A)===!1&&(n.viewport(A.x,A.y,A.z,A.w),L.copy(A))},reset:function(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),i===!0&&(n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null)),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),c={},he=null,me={},h={},p=new WeakMap,u=[],m=null,g=!1,M=null,f=null,b=null,v=null,_=null,R=null,w=null,C=new qe(0,0,0),N=0,V=!1,H=null,j=null,se=null,k=null,te=null,Se.set(0,0,n.canvas.width,n.canvas.height),L.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),s.reset()}}}function tm(n,e,t,i,r,a,s){let o=r.isWebGL2,l=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator<"u"&&/OculusBrowser/g.test(navigator.userAgent),h=new WeakMap,p,u=new WeakMap,m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(L,P){return m?new OffscreenCanvas(L,P):yo("canvas")}function M(L,P,$,de){let W=1;if((L.width>de||L.height>de)&&(W=de/Math.max(L.width,L.height)),W<1||P===!0){if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap){let ie=P?vo:Math.floor,X=ie(W*L.width),q=ie(W*L.height);p===void 0&&(p=g(X,q));let ne=$?g(X,q):p;return ne.width=X,ne.height=q,ne.getContext("2d").drawImage(L,0,0,X,q),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+L.width+"x"+L.height+") to ("+X+"x"+q+")."),ne}return"data"in L&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+L.width+"x"+L.height+")."),L}return L}function f(L){return oc(L.width)&&oc(L.height)}function b(L,P){return L.generateMipmaps&&P&&L.minFilter!==An&&L.minFilter!==Hn}function v(L){n.generateMipmap(L)}function _(L,P,$,de,W=!1){if(o===!1)return P;if(L!==null){if(n[L]!==void 0)return n[L];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let ie=P;if(P===n.RED&&($===n.FLOAT&&(ie=n.R32F),$===n.HALF_FLOAT&&(ie=n.R16F),$===n.UNSIGNED_BYTE&&(ie=n.R8)),P===n.RED_INTEGER&&($===n.UNSIGNED_BYTE&&(ie=n.R8UI),$===n.UNSIGNED_SHORT&&(ie=n.R16UI),$===n.UNSIGNED_INT&&(ie=n.R32UI),$===n.BYTE&&(ie=n.R8I),$===n.SHORT&&(ie=n.R16I),$===n.INT&&(ie=n.R32I)),P===n.RG&&($===n.FLOAT&&(ie=n.RG32F),$===n.HALF_FLOAT&&(ie=n.RG16F),$===n.UNSIGNED_BYTE&&(ie=n.RG8)),P===n.RGBA){let X=W?po:Ft.getTransfer(de);$===n.FLOAT&&(ie=n.RGBA32F),$===n.HALF_FLOAT&&(ie=n.RGBA16F),$===n.UNSIGNED_BYTE&&(ie=X===kt?n.SRGB8_ALPHA8:n.RGBA8),$===n.UNSIGNED_SHORT_4_4_4_4&&(ie=n.RGBA4),$===n.UNSIGNED_SHORT_5_5_5_1&&(ie=n.RGB5_A1)}return ie!==n.R16F&&ie!==n.R32F&&ie!==n.RG16F&&ie!==n.RG32F&&ie!==n.RGBA16F&&ie!==n.RGBA32F||e.get("EXT_color_buffer_float"),ie}function R(L,P,$){return b(L,$)===!0||L.isFramebufferTexture&&L.minFilter!==An&&L.minFilter!==Hn?Math.log2(Math.max(P.width,P.height))+1:L.mipmaps!==void 0&&L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?P.mipmaps.length:1}function w(L){return L===An||L===Uh||L===ml?n.NEAREST:n.LINEAR}function C(L){let P=L.target;P.removeEventListener("dispose",C),(function($){let de=i.get($);if(de.__webglInit===void 0)return;let W=$.source,ie=u.get(W);if(ie){let X=ie[de.__cacheKey];X.usedTimes--,X.usedTimes===0&&V($),Object.keys(ie).length===0&&u.delete(W)}i.remove($)})(P),P.isVideoTexture&&h.delete(P)}function N(L){let P=L.target;P.removeEventListener("dispose",N),(function($){let de=$.texture,W=i.get($),ie=i.get(de);if(ie.__webglTexture!==void 0&&(n.deleteTexture(ie.__webglTexture),s.memory.textures--),$.depthTexture&&$.depthTexture.dispose(),$.isWebGLCubeRenderTarget)for(let X=0;X<6;X++){if(Array.isArray(W.__webglFramebuffer[X]))for(let q=0;q<W.__webglFramebuffer[X].length;q++)n.deleteFramebuffer(W.__webglFramebuffer[X][q]);else n.deleteFramebuffer(W.__webglFramebuffer[X]);W.__webglDepthbuffer&&n.deleteRenderbuffer(W.__webglDepthbuffer[X])}else{if(Array.isArray(W.__webglFramebuffer))for(let X=0;X<W.__webglFramebuffer.length;X++)n.deleteFramebuffer(W.__webglFramebuffer[X]);else n.deleteFramebuffer(W.__webglFramebuffer);if(W.__webglDepthbuffer&&n.deleteRenderbuffer(W.__webglDepthbuffer),W.__webglMultisampledFramebuffer&&n.deleteFramebuffer(W.__webglMultisampledFramebuffer),W.__webglColorRenderbuffer)for(let X=0;X<W.__webglColorRenderbuffer.length;X++)W.__webglColorRenderbuffer[X]&&n.deleteRenderbuffer(W.__webglColorRenderbuffer[X]);W.__webglDepthRenderbuffer&&n.deleteRenderbuffer(W.__webglDepthRenderbuffer)}if($.isWebGLMultipleRenderTargets)for(let X=0,q=de.length;X<q;X++){let ne=i.get(de[X]);ne.__webglTexture&&(n.deleteTexture(ne.__webglTexture),s.memory.textures--),i.remove(de[X])}i.remove(de),i.remove($)})(P)}function V(L){let P=i.get(L);n.deleteTexture(P.__webglTexture);let $=L.source;delete u.get($)[P.__cacheKey],s.memory.textures--}let H=0;function j(L,P){let $=i.get(L);if(L.isVideoTexture&&(function(de){let W=s.render.frame;h.get(de)!==W&&(h.set(de,W),de.update())})(L),L.isRenderTargetTexture===!1&&L.version>0&&$.__version!==L.version){let de=L.image;if(de===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else{if(de.complete!==!1)return void Pe($,L,P);console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete")}}t.bindTexture(n.TEXTURE_2D,$.__webglTexture,n.TEXTURE0+P)}let se={[ns]:n.REPEAT,[Oi]:n.CLAMP_TO_EDGE,[ic]:n.MIRRORED_REPEAT},k={[An]:n.NEAREST,[Uh]:n.NEAREST_MIPMAP_NEAREST,[ml]:n.NEAREST_MIPMAP_LINEAR,[Hn]:n.LINEAR,[pp]:n.LINEAR_MIPMAP_NEAREST,[ca]:n.LINEAR_MIPMAP_LINEAR},te={512:n.NEVER,519:n.ALWAYS,513:n.LESS,515:n.LEQUAL,514:n.EQUAL,518:n.GEQUAL,516:n.GREATER,517:n.NOTEQUAL};function re(L,P,$){if($?(n.texParameteri(L,n.TEXTURE_WRAP_S,se[P.wrapS]),n.texParameteri(L,n.TEXTURE_WRAP_T,se[P.wrapT]),L!==n.TEXTURE_3D&&L!==n.TEXTURE_2D_ARRAY||n.texParameteri(L,n.TEXTURE_WRAP_R,se[P.wrapR]),n.texParameteri(L,n.TEXTURE_MAG_FILTER,k[P.magFilter]),n.texParameteri(L,n.TEXTURE_MIN_FILTER,k[P.minFilter])):(n.texParameteri(L,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(L,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE),L!==n.TEXTURE_3D&&L!==n.TEXTURE_2D_ARRAY||n.texParameteri(L,n.TEXTURE_WRAP_R,n.CLAMP_TO_EDGE),P.wrapS===Oi&&P.wrapT===Oi||console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),n.texParameteri(L,n.TEXTURE_MAG_FILTER,w(P.magFilter)),n.texParameteri(L,n.TEXTURE_MIN_FILTER,w(P.minFilter)),P.minFilter!==An&&P.minFilter!==Hn&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),P.compareFunction&&(n.texParameteri(L,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(L,n.TEXTURE_COMPARE_FUNC,te[P.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){let de=e.get("EXT_texture_filter_anisotropic");if(P.magFilter===An||P.minFilter!==ml&&P.minFilter!==ca||P.type===Ji&&e.has("OES_texture_float_linear")===!1||o===!1&&P.type===ai&&e.has("OES_texture_half_float_linear")===!1)return;(P.anisotropy>1||i.get(P).__currentAnisotropy)&&(n.texParameterf(L,de.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(P.anisotropy,r.getMaxAnisotropy())),i.get(P).__currentAnisotropy=P.anisotropy)}}function _e(L,P){let $=!1;L.__webglInit===void 0&&(L.__webglInit=!0,P.addEventListener("dispose",C));let de=P.source,W=u.get(de);W===void 0&&(W={},u.set(de,W));let ie=(function(X){let q=[];return q.push(X.wrapS),q.push(X.wrapT),q.push(X.wrapR||0),q.push(X.magFilter),q.push(X.minFilter),q.push(X.anisotropy),q.push(X.internalFormat),q.push(X.format),q.push(X.type),q.push(X.generateMipmaps),q.push(X.premultiplyAlpha),q.push(X.flipY),q.push(X.unpackAlignment),q.push(X.colorSpace),q.join()})(P);if(ie!==L.__cacheKey){W[ie]===void 0&&(W[ie]={texture:n.createTexture(),usedTimes:0},s.memory.textures++,$=!0),W[ie].usedTimes++;let X=W[L.__cacheKey];X!==void 0&&(W[L.__cacheKey].usedTimes--,X.usedTimes===0&&V(P)),L.__cacheKey=ie,L.__webglTexture=W[ie].texture}return $}function Pe(L,P,$){let de=n.TEXTURE_2D;(P.isDataArrayTexture||P.isCompressedArrayTexture)&&(de=n.TEXTURE_2D_ARRAY),P.isData3DTexture&&(de=n.TEXTURE_3D);let W=_e(L,P),ie=P.source;t.bindTexture(de,L.__webglTexture,n.TEXTURE0+$);let X=i.get(ie);if(ie.version!==X.__version||W===!0){t.activeTexture(n.TEXTURE0+$);let q=Ft.getPrimaries(Ft.workingColorSpace),ne=P.colorSpace===vi?null:Ft.getPrimaries(P.colorSpace),ge=P.colorSpace===vi||q===ne?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,P.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,P.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ge);let ve=(function(We){return!o&&(We.wrapS!==Oi||We.wrapT!==Oi||We.minFilter!==An&&We.minFilter!==Hn)})(P)&&f(P.image)===!1,A=M(P.image,ve,!1,r.maxTextureSize);A=Se(P,A);let oe=f(A)||o,Q=a.convert(P.format,P.colorSpace),Z,fe=a.convert(P.type),Re=_(P.internalFormat,Q,fe,P.colorSpace,P.isVideoTexture);re(de,P,oe);let Ue=P.mipmaps,Ge=o&&P.isVideoTexture!==!0&&Re!==Eu,Je=X.__version===void 0||W===!0,Ve=R(P,A,oe);if(P.isDepthTexture)Re=n.DEPTH_COMPONENT,o?Re=P.type===Ji?n.DEPTH_COMPONENT32F:P.type===Zi?n.DEPTH_COMPONENT24:P.type===yr?n.DEPTH24_STENCIL8:n.DEPTH_COMPONENT16:P.type===Ji&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),P.format===_r&&Re===n.DEPTH_COMPONENT&&P.type!==rh&&P.type!==Zi&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),P.type=Zi,fe=a.convert(P.type)),P.format===ha&&Re===n.DEPTH_COMPONENT&&(Re=n.DEPTH_STENCIL,P.type!==yr&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),P.type=yr,fe=a.convert(P.type))),Je&&(Ge?t.texStorage2D(n.TEXTURE_2D,1,Re,A.width,A.height):t.texImage2D(n.TEXTURE_2D,0,Re,A.width,A.height,0,Q,fe,null));else if(P.isDataTexture)if(Ue.length>0&&oe){Ge&&Je&&t.texStorage2D(n.TEXTURE_2D,Ve,Re,Ue[0].width,Ue[0].height);for(let We=0,ct=Ue.length;We<ct;We++)Z=Ue[We],Ge?t.texSubImage2D(n.TEXTURE_2D,We,0,0,Z.width,Z.height,Q,fe,Z.data):t.texImage2D(n.TEXTURE_2D,We,Re,Z.width,Z.height,0,Q,fe,Z.data);P.generateMipmaps=!1}else Ge?(Je&&t.texStorage2D(n.TEXTURE_2D,Ve,Re,A.width,A.height),t.texSubImage2D(n.TEXTURE_2D,0,0,0,A.width,A.height,Q,fe,A.data)):t.texImage2D(n.TEXTURE_2D,0,Re,A.width,A.height,0,Q,fe,A.data);else if(P.isCompressedTexture)if(P.isCompressedArrayTexture){Ge&&Je&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ve,Re,Ue[0].width,Ue[0].height,A.depth);for(let We=0,ct=Ue.length;We<ct;We++)Z=Ue[We],P.format!==gi?Q!==null?Ge?t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,We,0,0,0,Z.width,Z.height,A.depth,Q,Z.data,0,0):t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,We,Re,Z.width,Z.height,A.depth,0,Z.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ge?t.texSubImage3D(n.TEXTURE_2D_ARRAY,We,0,0,0,Z.width,Z.height,A.depth,Q,fe,Z.data):t.texImage3D(n.TEXTURE_2D_ARRAY,We,Re,Z.width,Z.height,A.depth,0,Q,fe,Z.data)}else{Ge&&Je&&t.texStorage2D(n.TEXTURE_2D,Ve,Re,Ue[0].width,Ue[0].height);for(let We=0,ct=Ue.length;We<ct;We++)Z=Ue[We],P.format!==gi?Q!==null?Ge?t.compressedTexSubImage2D(n.TEXTURE_2D,We,0,0,Z.width,Z.height,Q,Z.data):t.compressedTexImage2D(n.TEXTURE_2D,We,Re,Z.width,Z.height,0,Z.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ge?t.texSubImage2D(n.TEXTURE_2D,We,0,0,Z.width,Z.height,Q,fe,Z.data):t.texImage2D(n.TEXTURE_2D,We,Re,Z.width,Z.height,0,Q,fe,Z.data)}else if(P.isDataArrayTexture)Ge?(Je&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ve,Re,A.width,A.height,A.depth),t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,A.width,A.height,A.depth,Q,fe,A.data)):t.texImage3D(n.TEXTURE_2D_ARRAY,0,Re,A.width,A.height,A.depth,0,Q,fe,A.data);else if(P.isData3DTexture)Ge?(Je&&t.texStorage3D(n.TEXTURE_3D,Ve,Re,A.width,A.height,A.depth),t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,A.width,A.height,A.depth,Q,fe,A.data)):t.texImage3D(n.TEXTURE_3D,0,Re,A.width,A.height,A.depth,0,Q,fe,A.data);else if(P.isFramebufferTexture){if(Je)if(Ge)t.texStorage2D(n.TEXTURE_2D,Ve,Re,A.width,A.height);else{let We=A.width,ct=A.height;for(let qt=0;qt<Ve;qt++)t.texImage2D(n.TEXTURE_2D,qt,Re,We,ct,0,Q,fe,null),We>>=1,ct>>=1}}else if(Ue.length>0&&oe){Ge&&Je&&t.texStorage2D(n.TEXTURE_2D,Ve,Re,Ue[0].width,Ue[0].height);for(let We=0,ct=Ue.length;We<ct;We++)Z=Ue[We],Ge?t.texSubImage2D(n.TEXTURE_2D,We,0,0,Q,fe,Z):t.texImage2D(n.TEXTURE_2D,We,Re,Q,fe,Z);P.generateMipmaps=!1}else Ge?(Je&&t.texStorage2D(n.TEXTURE_2D,Ve,Re,A.width,A.height),t.texSubImage2D(n.TEXTURE_2D,0,0,0,Q,fe,A)):t.texImage2D(n.TEXTURE_2D,0,Re,Q,fe,A);b(P,oe)&&v(de),X.__version=ie.version,P.onUpdate&&P.onUpdate(P)}L.__version=P.version}function ce(L,P,$,de,W,ie){let X=a.convert($.format,$.colorSpace),q=a.convert($.type),ne=_($.internalFormat,X,q,$.colorSpace);if(!i.get(P).__hasExternalTextures){let ge=Math.max(1,P.width>>ie),ve=Math.max(1,P.height>>ie);W===n.TEXTURE_3D||W===n.TEXTURE_2D_ARRAY?t.texImage3D(W,ie,ne,ge,ve,P.depth,0,X,q,null):t.texImage2D(W,ie,ne,ge,ve,0,X,q,null)}t.bindFramebuffer(n.FRAMEBUFFER,L),K(P)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,de,W,i.get($).__webglTexture,0,J(P)):(W===n.TEXTURE_2D||W>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&W<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,de,W,i.get($).__webglTexture,ie),t.bindFramebuffer(n.FRAMEBUFFER,null)}function he(L,P,$){if(n.bindRenderbuffer(n.RENDERBUFFER,L),P.depthBuffer&&!P.stencilBuffer){let de=o===!0?n.DEPTH_COMPONENT24:n.DEPTH_COMPONENT16;if($||K(P)){let W=P.depthTexture;W&&W.isDepthTexture&&(W.type===Ji?de=n.DEPTH_COMPONENT32F:W.type===Zi&&(de=n.DEPTH_COMPONENT24));let ie=J(P);K(P)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ie,de,P.width,P.height):n.renderbufferStorageMultisample(n.RENDERBUFFER,ie,de,P.width,P.height)}else n.renderbufferStorage(n.RENDERBUFFER,de,P.width,P.height);n.framebufferRenderbuffer(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.RENDERBUFFER,L)}else if(P.depthBuffer&&P.stencilBuffer){let de=J(P);$&&K(P)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,de,n.DEPTH24_STENCIL8,P.width,P.height):K(P)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,de,n.DEPTH24_STENCIL8,P.width,P.height):n.renderbufferStorage(n.RENDERBUFFER,n.DEPTH_STENCIL,P.width,P.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.RENDERBUFFER,L)}else{let de=P.isWebGLMultipleRenderTargets===!0?P.texture:[P.texture];for(let W=0;W<de.length;W++){let ie=de[W],X=a.convert(ie.format,ie.colorSpace),q=a.convert(ie.type),ne=_(ie.internalFormat,X,q,ie.colorSpace),ge=J(P);$&&K(P)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,ge,ne,P.width,P.height):K(P)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ge,ne,P.width,P.height):n.renderbufferStorage(n.RENDERBUFFER,ne,P.width,P.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function me(L){let P=i.get(L),$=L.isWebGLCubeRenderTarget===!0;if(L.depthTexture&&!P.__autoAllocateDepthBuffer){if($)throw new Error("target.depthTexture not supported in Cube render targets");(function(de,W){if(W&&W.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,de),!W.depthTexture||!W.depthTexture.isDepthTexture)throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");i.get(W.depthTexture).__webglTexture&&W.depthTexture.image.width===W.width&&W.depthTexture.image.height===W.height||(W.depthTexture.image.width=W.width,W.depthTexture.image.height=W.height,W.depthTexture.needsUpdate=!0),j(W.depthTexture,0);let ie=i.get(W.depthTexture).__webglTexture,X=J(W);if(W.depthTexture.format===_r)K(W)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ie,0,X):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ie,0);else{if(W.depthTexture.format!==ha)throw new Error("Unknown depthTexture format");K(W)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ie,0,X):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ie,0)}})(P.__webglFramebuffer,L)}else if($){P.__webglDepthbuffer=[];for(let de=0;de<6;de++)t.bindFramebuffer(n.FRAMEBUFFER,P.__webglFramebuffer[de]),P.__webglDepthbuffer[de]=n.createRenderbuffer(),he(P.__webglDepthbuffer[de],L,!1)}else t.bindFramebuffer(n.FRAMEBUFFER,P.__webglFramebuffer),P.__webglDepthbuffer=n.createRenderbuffer(),he(P.__webglDepthbuffer,L,!1);t.bindFramebuffer(n.FRAMEBUFFER,null)}function J(L){return Math.min(r.maxSamples,L.samples)}function K(L){let P=i.get(L);return o&&L.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&P.__useRenderToTexture!==!1}function Se(L,P){let $=L.colorSpace,de=L.format,W=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||L.format===ac||$!==Bi&&$!==vi&&(Ft.getTransfer($)===kt?o===!1?e.has("EXT_sRGB")===!0&&de===gi?(L.format=ac,L.minFilter=Hn,L.generateMipmaps=!1):P=_o.sRGBToLinear(P):de===gi&&W===vr||console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",$)),P}this.allocateTextureUnit=function(){let L=H;return L>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+L+" texture units while this GPU supports only "+r.maxTextures),H+=1,L},this.resetTextureUnits=function(){H=0},this.setTexture2D=j,this.setTexture2DArray=function(L,P){let $=i.get(L);L.version>0&&$.__version!==L.version?Pe($,L,P):t.bindTexture(n.TEXTURE_2D_ARRAY,$.__webglTexture,n.TEXTURE0+P)},this.setTexture3D=function(L,P){let $=i.get(L);L.version>0&&$.__version!==L.version?Pe($,L,P):t.bindTexture(n.TEXTURE_3D,$.__webglTexture,n.TEXTURE0+P)},this.setTextureCube=function(L,P){let $=i.get(L);L.version>0&&$.__version!==L.version?(function(de,W,ie){if(W.image.length!==6)return;let X=_e(de,W),q=W.source;t.bindTexture(n.TEXTURE_CUBE_MAP,de.__webglTexture,n.TEXTURE0+ie);let ne=i.get(q);if(q.version!==ne.__version||X===!0){t.activeTexture(n.TEXTURE0+ie);let ge=Ft.getPrimaries(Ft.workingColorSpace),ve=W.colorSpace===vi?null:Ft.getPrimaries(W.colorSpace),A=W.colorSpace===vi||ge===ve?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,W.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,W.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,W.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,A);let oe=W.isCompressedTexture||W.image[0].isCompressedTexture,Q=W.image[0]&&W.image[0].isDataTexture,Z=[];for(let Ke=0;Ke<6;Ke++)Z[Ke]=oe||Q?Q?W.image[Ke].image:W.image[Ke]:M(W.image[Ke],!1,!0,r.maxCubemapSize),Z[Ke]=Se(W,Z[Ke]);let fe=Z[0],Re=f(fe)||o,Ue=a.convert(W.format,W.colorSpace),Ge=a.convert(W.type),Je=_(W.internalFormat,Ue,Ge,W.colorSpace),Ve=o&&W.isVideoTexture!==!0,We=ne.__version===void 0||X===!0,ct,qt=R(W,fe,Re);if(re(n.TEXTURE_CUBE_MAP,W,Re),oe){Ve&&We&&t.texStorage2D(n.TEXTURE_CUBE_MAP,qt,Je,fe.width,fe.height);for(let Ke=0;Ke<6;Ke++){ct=Z[Ke].mipmaps;for(let At=0;At<ct.length;At++){let mt=ct[At];W.format!==gi?Ue!==null?Ve?t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ke,At,0,0,mt.width,mt.height,Ue,mt.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ke,At,Je,mt.width,mt.height,0,mt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ve?t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ke,At,0,0,mt.width,mt.height,Ue,Ge,mt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ke,At,Je,mt.width,mt.height,0,Ue,Ge,mt.data)}}}else{ct=W.mipmaps,Ve&&We&&(ct.length>0&&qt++,t.texStorage2D(n.TEXTURE_CUBE_MAP,qt,Je,Z[0].width,Z[0].height));for(let Ke=0;Ke<6;Ke++)if(Q){Ve?t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ke,0,0,0,Z[Ke].width,Z[Ke].height,Ue,Ge,Z[Ke].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ke,0,Je,Z[Ke].width,Z[Ke].height,0,Ue,Ge,Z[Ke].data);for(let At=0;At<ct.length;At++){let mt=ct[At].image[Ke].image;Ve?t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ke,At+1,0,0,mt.width,mt.height,Ue,Ge,mt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ke,At+1,Je,mt.width,mt.height,0,Ue,Ge,mt.data)}}else{Ve?t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ke,0,0,0,Ue,Ge,Z[Ke]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ke,0,Je,Ue,Ge,Z[Ke]);for(let At=0;At<ct.length;At++){let mt=ct[At];Ve?t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ke,At+1,0,0,Ue,Ge,mt.image[Ke]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ke,At+1,Je,Ue,Ge,mt.image[Ke])}}}b(W,Re)&&v(n.TEXTURE_CUBE_MAP),ne.__version=q.version,W.onUpdate&&W.onUpdate(W)}de.__version=W.version})($,L,P):t.bindTexture(n.TEXTURE_CUBE_MAP,$.__webglTexture,n.TEXTURE0+P)},this.rebindTextures=function(L,P,$){let de=i.get(L);P!==void 0&&ce(de.__webglFramebuffer,L,L.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),$!==void 0&&me(L)},this.setupRenderTarget=function(L){let P=L.texture,$=i.get(L),de=i.get(P);L.addEventListener("dispose",N),L.isWebGLMultipleRenderTargets!==!0&&(de.__webglTexture===void 0&&(de.__webglTexture=n.createTexture()),de.__version=P.version,s.memory.textures++);let W=L.isWebGLCubeRenderTarget===!0,ie=L.isWebGLMultipleRenderTargets===!0,X=f(L)||o;if(W){$.__webglFramebuffer=[];for(let q=0;q<6;q++)if(o&&P.mipmaps&&P.mipmaps.length>0){$.__webglFramebuffer[q]=[];for(let ne=0;ne<P.mipmaps.length;ne++)$.__webglFramebuffer[q][ne]=n.createFramebuffer()}else $.__webglFramebuffer[q]=n.createFramebuffer()}else{if(o&&P.mipmaps&&P.mipmaps.length>0){$.__webglFramebuffer=[];for(let q=0;q<P.mipmaps.length;q++)$.__webglFramebuffer[q]=n.createFramebuffer()}else $.__webglFramebuffer=n.createFramebuffer();if(ie)if(r.drawBuffers){let q=L.texture;for(let ne=0,ge=q.length;ne<ge;ne++){let ve=i.get(q[ne]);ve.__webglTexture===void 0&&(ve.__webglTexture=n.createTexture(),s.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(o&&L.samples>0&&K(L)===!1){let q=ie?P:[P];$.__webglMultisampledFramebuffer=n.createFramebuffer(),$.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,$.__webglMultisampledFramebuffer);for(let ne=0;ne<q.length;ne++){let ge=q[ne];$.__webglColorRenderbuffer[ne]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,$.__webglColorRenderbuffer[ne]);let ve=a.convert(ge.format,ge.colorSpace),A=a.convert(ge.type),oe=_(ge.internalFormat,ve,A,ge.colorSpace,L.isXRRenderTarget===!0),Q=J(L);n.renderbufferStorageMultisample(n.RENDERBUFFER,Q,oe,L.width,L.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ne,n.RENDERBUFFER,$.__webglColorRenderbuffer[ne])}n.bindRenderbuffer(n.RENDERBUFFER,null),L.depthBuffer&&($.__webglDepthRenderbuffer=n.createRenderbuffer(),he($.__webglDepthRenderbuffer,L,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(W){t.bindTexture(n.TEXTURE_CUBE_MAP,de.__webglTexture),re(n.TEXTURE_CUBE_MAP,P,X);for(let q=0;q<6;q++)if(o&&P.mipmaps&&P.mipmaps.length>0)for(let ne=0;ne<P.mipmaps.length;ne++)ce($.__webglFramebuffer[q][ne],L,P,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+q,ne);else ce($.__webglFramebuffer[q],L,P,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+q,0);b(P,X)&&v(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(ie){let q=L.texture;for(let ne=0,ge=q.length;ne<ge;ne++){let ve=q[ne],A=i.get(ve);t.bindTexture(n.TEXTURE_2D,A.__webglTexture),re(n.TEXTURE_2D,ve,X),ce($.__webglFramebuffer,L,ve,n.COLOR_ATTACHMENT0+ne,n.TEXTURE_2D,0),b(ve,X)&&v(n.TEXTURE_2D)}t.unbindTexture()}else{let q=n.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(o?q=L.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),t.bindTexture(q,de.__webglTexture),re(q,P,X),o&&P.mipmaps&&P.mipmaps.length>0)for(let ne=0;ne<P.mipmaps.length;ne++)ce($.__webglFramebuffer[ne],L,P,n.COLOR_ATTACHMENT0,q,ne);else ce($.__webglFramebuffer,L,P,n.COLOR_ATTACHMENT0,q,0);b(P,X)&&v(q),t.unbindTexture()}L.depthBuffer&&me(L)},this.updateRenderTargetMipmap=function(L){let P=f(L)||o,$=L.isWebGLMultipleRenderTargets===!0?L.texture:[L.texture];for(let de=0,W=$.length;de<W;de++){let ie=$[de];if(b(ie,P)){let X=L.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:n.TEXTURE_2D,q=i.get(ie).__webglTexture;t.bindTexture(X,q),v(X),t.unbindTexture()}}},this.updateMultisampleRenderTarget=function(L){if(o&&L.samples>0&&K(L)===!1){let P=L.isWebGLMultipleRenderTargets?L.texture:[L.texture],$=L.width,de=L.height,W=n.COLOR_BUFFER_BIT,ie=[],X=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,q=i.get(L),ne=L.isWebGLMultipleRenderTargets===!0;if(ne)for(let ge=0;ge<P.length;ge++)t.bindFramebuffer(n.FRAMEBUFFER,q.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ge,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,q.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ge,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,q.__webglMultisampledFramebuffer),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,q.__webglFramebuffer);for(let ge=0;ge<P.length;ge++){ie.push(n.COLOR_ATTACHMENT0+ge),L.depthBuffer&&ie.push(X);let ve=q.__ignoreDepthValues!==void 0&&q.__ignoreDepthValues;if(ve===!1&&(L.depthBuffer&&(W|=n.DEPTH_BUFFER_BIT),L.stencilBuffer&&(W|=n.STENCIL_BUFFER_BIT)),ne&&n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,q.__webglColorRenderbuffer[ge]),ve===!0&&(n.invalidateFramebuffer(n.READ_FRAMEBUFFER,[X]),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[X])),ne){let A=i.get(P[ge]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,A,0)}n.blitFramebuffer(0,0,$,de,0,0,$,de,W,n.NEAREST),c&&n.invalidateFramebuffer(n.READ_FRAMEBUFFER,ie)}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ne)for(let ge=0;ge<P.length;ge++){t.bindFramebuffer(n.FRAMEBUFFER,q.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ge,n.RENDERBUFFER,q.__webglColorRenderbuffer[ge]);let ve=i.get(P[ge]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,q.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ge,n.TEXTURE_2D,ve,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,q.__webglMultisampledFramebuffer)}},this.setupDepthRenderbuffer=me,this.setupFrameBufferTexture=ce,this.useMultisampledRTT=K}function nm(n,e,t){let i=t.isWebGL2;return{convert:function(r,a=""){let s,o=Ft.getTransfer(a);if(r===vr)return n.UNSIGNED_BYTE;if(r===_u)return n.UNSIGNED_SHORT_4_4_4_4;if(r===Mu)return n.UNSIGNED_SHORT_5_5_5_1;if(r===1010)return n.BYTE;if(r===1011)return n.SHORT;if(r===rh)return n.UNSIGNED_SHORT;if(r===yu)return n.INT;if(r===Zi)return n.UNSIGNED_INT;if(r===Ji)return n.FLOAT;if(r===ai)return i?n.HALF_FLOAT:(s=e.get("OES_texture_half_float"),s!==null?s.HALF_FLOAT_OES:null);if(r===1021)return n.ALPHA;if(r===gi)return n.RGBA;if(r===1024)return n.LUMINANCE;if(r===1025)return n.LUMINANCE_ALPHA;if(r===_r)return n.DEPTH_COMPONENT;if(r===ha)return n.DEPTH_STENCIL;if(r===ac)return s=e.get("EXT_sRGB"),s!==null?s.SRGB_ALPHA_EXT:null;if(r===1028)return n.RED;if(r===xu)return n.RED_INTEGER;if(r===1030)return n.RG;if(r===bu)return n.RG_INTEGER;if(r===Su)return n.RGBA_INTEGER;if(r===gl||r===vl||r===yl||r===_l)if(o===kt){if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s===null)return null;if(r===gl)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===vl)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===yl)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===_l)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else{if(s=e.get("WEBGL_compressed_texture_s3tc"),s===null)return null;if(r===gl)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===vl)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===yl)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===_l)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}if(r===Dh||r===Nh||r===Oh||r===Bh){if(s=e.get("WEBGL_compressed_texture_pvrtc"),s===null)return null;if(r===Dh)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===Nh)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===Oh)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===Bh)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}if(r===Eu)return s=e.get("WEBGL_compressed_texture_etc1"),s!==null?s.COMPRESSED_RGB_ETC1_WEBGL:null;if(r===Fh||r===zh){if(s=e.get("WEBGL_compressed_texture_etc"),s===null)return null;if(r===Fh)return o===kt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(r===zh)return o===kt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}if(r===Hh||r===kh||r===Gh||r===Vh||r===Wh||r===Xh||r===jh||r===Yh||r===qh||r===Zh||r===Jh||r===Kh||r===Qh||r===$h){if(s=e.get("WEBGL_compressed_texture_astc"),s===null)return null;if(r===Hh)return o===kt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===kh)return o===kt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===Gh)return o===kt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===Vh)return o===kt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===Wh)return o===kt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===Xh)return o===kt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===jh)return o===kt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===Yh)return o===kt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===qh)return o===kt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===Zh)return o===kt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===Jh)return o===kt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===Kh)return o===kt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===Qh)return o===kt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===$h)return o===kt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}if(r===Ml||r===ed||r===td){if(s=e.get("EXT_texture_compression_bptc"),s===null)return null;if(r===Ml)return o===kt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===ed)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===td)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}if(r===36283||r===nd||r===id||r===rd){if(s=e.get("EXT_texture_compression_rgtc"),s===null)return null;if(r===Ml)return s.COMPRESSED_RED_RGTC1_EXT;if(r===nd)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===id)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===rd)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}return r===yr?i?n.UNSIGNED_INT_24_8:(s=e.get("WEBGL_depth_texture"),s!==null?s.UNSIGNED_INT_24_8_WEBGL:null):n[r]!==void 0?n[r]:null}}}var Mc=class extends mn{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},Kt=class extends jt{constructor(){super(),this.isGroup=!0,this.type="Group"}},im={type:"move"},Qa=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Kt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Kt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Kt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,a=null,s=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){s=!0;for(let M of e.hand.values()){let f=t.getJointPose(M,i),b=this._getHandJoint(c,M);f!==null&&(b.matrix.fromArray(f.transform.matrix),b.matrix.decompose(b.position,b.rotation,b.scale),b.matrixWorldNeedsUpdate=!0,b.jointRadius=f.radius),b.visible=f!==null}let h=c.joints["index-finger-tip"],p=c.joints["thumb-tip"],u=h.position.distanceTo(p.position),m=.02,g=.005;c.inputState.pinching&&u>m+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=m-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(a=t.getPose(e.gripSpace,i),a!==null&&(l.matrix.fromArray(a.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,a.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(a.linearVelocity)):l.hasLinearVelocity=!1,a.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(a.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&a!==null&&(r=a),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(im)))}return o!==null&&(o.visible=r!==null),l!==null&&(l.visible=a!==null),c!==null&&(c.visible=s!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Kt;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},xc=class extends tr{constructor(e,t){super();let i=this,r=null,a=1,s=null,o="local-floor",l=1,c=null,h=null,p=null,u=null,m=null,g=null,M=t.getContextAttributes(),f=null,b=null,v=[],_=[],R=new Ee,w=null,C=new mn;C.layers.enable(1),C.viewport=new Ot;let N=new mn;N.layers.enable(2),N.viewport=new Ot;let V=[C,N],H=new Mc;H.layers.enable(1),H.layers.enable(2);let j=null,se=null;function k(J){let K=_.indexOf(J.inputSource);if(K===-1)return;let Se=v[K];Se!==void 0&&(Se.update(J.inputSource,J.frame,c||s),Se.dispatchEvent({type:J.type,data:J.inputSource}))}function te(){r.removeEventListener("select",k),r.removeEventListener("selectstart",k),r.removeEventListener("selectend",k),r.removeEventListener("squeeze",k),r.removeEventListener("squeezestart",k),r.removeEventListener("squeezeend",k),r.removeEventListener("end",te),r.removeEventListener("inputsourceschange",re);for(let J=0;J<v.length;J++){let K=_[J];K!==null&&(_[J]=null,v[J].disconnect(K))}j=null,se=null,e.setRenderTarget(f),m=null,u=null,p=null,r=null,b=null,me.stop(),i.isPresenting=!1,e.setPixelRatio(w),e.setSize(R.width,R.height,!1),i.dispatchEvent({type:"sessionend"})}function re(J){for(let K=0;K<J.removed.length;K++){let Se=J.removed[K],L=_.indexOf(Se);L>=0&&(_[L]=null,v[L].disconnect(Se))}for(let K=0;K<J.added.length;K++){let Se=J.added[K],L=_.indexOf(Se);if(L===-1){for(let $=0;$<v.length;$++){if($>=_.length){_.push(Se),L=$;break}if(_[$]===null){_[$]=Se,L=$;break}}if(L===-1)break}let P=v[L];P&&P.connect(Se)}}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let K=v[J];return K===void 0&&(K=new Qa,v[J]=K),K.getTargetRaySpace()},this.getControllerGrip=function(J){let K=v[J];return K===void 0&&(K=new Qa,v[J]=K),K.getGripSpace()},this.getHand=function(J){let K=v[J];return K===void 0&&(K=new Qa,v[J]=K),K.getHandSpace()},this.setFramebufferScaleFactor=function(J){a=J,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){o=J,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||s},this.setReferenceSpace=function(J){c=J},this.getBaseLayer=function(){return u!==null?u:m},this.getBinding=function(){return p},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(J){if(r=J,r!==null){if(f=e.getRenderTarget(),r.addEventListener("select",k),r.addEventListener("selectstart",k),r.addEventListener("selectend",k),r.addEventListener("squeeze",k),r.addEventListener("squeezestart",k),r.addEventListener("squeezeend",k),r.addEventListener("end",te),r.addEventListener("inputsourceschange",re),M.xrCompatible!==!0&&await t.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(R),r.renderState.layers===void 0||e.capabilities.isWebGL2===!1){let K={antialias:r.renderState.layers!==void 0||M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:a};m=new XRWebGLLayer(r,t,K),r.updateRenderState({baseLayer:m}),e.setPixelRatio(1),e.setSize(m.framebufferWidth,m.framebufferHeight,!1),b=new Rn(m.framebufferWidth,m.framebufferHeight,{format:gi,type:vr,colorSpace:e.outputColorSpace,stencilBuffer:M.stencil})}else{let K=null,Se=null,L=null;M.depth&&(L=M.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,K=M.stencil?ha:_r,Se=M.stencil?yr:Zi);let P={colorFormat:t.RGBA8,depthFormat:L,scaleFactor:a};p=new XRWebGLBinding(r,t),u=p.createProjectionLayer(P),r.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),b=new Rn(u.textureWidth,u.textureHeight,{format:gi,type:vr,depthTexture:new Ao(u.textureWidth,u.textureHeight,Se,void 0,void 0,void 0,void 0,void 0,void 0,K),stencilBuffer:M.stencil,colorSpace:e.outputColorSpace,samples:M.antialias?4:0}),e.properties.get(b).__ignoreDepthValues=u.ignoreDepthValues}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,s=await r.requestReferenceSpace(o),me.setContext(r),me.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode};let _e=new D,Pe=new D;function ce(J,K){K===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(K.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(r===null)return;H.near=N.near=C.near=J.near,H.far=N.far=C.far=J.far,j===H.near&&se===H.far||(r.updateRenderState({depthNear:H.near,depthFar:H.far}),j=H.near,se=H.far);let K=J.parent,Se=H.cameras;ce(H,K);for(let L=0;L<Se.length;L++)ce(Se[L],K);Se.length===2?(function(L,P,$){_e.setFromMatrixPosition(P.matrixWorld),Pe.setFromMatrixPosition($.matrixWorld);let de=_e.distanceTo(Pe),W=P.projectionMatrix.elements,ie=$.projectionMatrix.elements,X=W[14]/(W[10]-1),q=W[14]/(W[10]+1),ne=(W[9]+1)/W[5],ge=(W[9]-1)/W[5],ve=(W[8]-1)/W[0],A=(ie[8]+1)/ie[0],oe=X*ve,Q=X*A,Z=de/(-ve+A),fe=Z*-ve;P.matrixWorld.decompose(L.position,L.quaternion,L.scale),L.translateX(fe),L.translateZ(Z),L.matrixWorld.compose(L.position,L.quaternion,L.scale),L.matrixWorldInverse.copy(L.matrixWorld).invert();let Re=X+Z,Ue=q+Z,Ge=oe-fe,Je=Q+(de-fe),Ve=ne*q/Ue*Re,We=ge*q/Ue*Re;L.projectionMatrix.makePerspective(Ge,Je,Ve,We,Re,Ue),L.projectionMatrixInverse.copy(L.projectionMatrix).invert()})(H,C,N):H.projectionMatrix.copy(C.projectionMatrix),(function(L,P,$){$===null?L.matrix.copy(P.matrixWorld):(L.matrix.copy($.matrixWorld),L.matrix.invert(),L.matrix.multiply(P.matrixWorld)),L.matrix.decompose(L.position,L.quaternion,L.scale),L.updateMatrixWorld(!0),L.projectionMatrix.copy(P.projectionMatrix),L.projectionMatrixInverse.copy(P.projectionMatrixInverse),L.isPerspectiveCamera&&(L.fov=2*ua*Math.atan(1/L.projectionMatrix.elements[5]),L.zoom=1)})(J,H,K)},this.getCamera=function(){return H},this.getFoveation=function(){if(u!==null||m!==null)return l},this.setFoveation=function(J){l=J,u!==null&&(u.fixedFoveation=J),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=J)};let he=null,me=new Cu;me.setAnimationLoop((function(J,K){if(h=K.getViewerPose(c||s),g=K,h!==null){let Se=h.views;m!==null&&(e.setRenderTargetFramebuffer(b,m.framebuffer),e.setRenderTarget(b));let L=!1;Se.length!==H.cameras.length&&(H.cameras.length=0,L=!0);for(let P=0;P<Se.length;P++){let $=Se[P],de=null;if(m!==null)de=m.getViewport($);else{let ie=p.getViewSubImage(u,$);de=ie.viewport,P===0&&(e.setRenderTargetTextures(b,ie.colorTexture,u.ignoreDepthValues?void 0:ie.depthStencilTexture),e.setRenderTarget(b))}let W=V[P];W===void 0&&(W=new mn,W.layers.enable(P),W.viewport=new Ot,V[P]=W),W.matrix.fromArray($.transform.matrix),W.matrix.decompose(W.position,W.quaternion,W.scale),W.projectionMatrix.fromArray($.projectionMatrix),W.projectionMatrixInverse.copy(W.projectionMatrix).invert(),W.viewport.set(de.x,de.y,de.width,de.height),P===0&&(H.matrix.copy(W.matrix),H.matrix.decompose(H.position,H.quaternion,H.scale)),L===!0&&H.cameras.push(W)}}for(let Se=0;Se<v.length;Se++){let L=_[Se],P=v[Se];L!==null&&P!==void 0&&P.update(L,K,c||s)}he&&he(J,K),K.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:K}),g=null})),this.setAnimationLoop=function(J){he=J},this.dispose=function(){}}};function rm(n,e){function t(r,a){r.matrixAutoUpdate===!0&&r.updateMatrix(),a.value.copy(r.matrix)}function i(r,a){r.opacity.value=a.opacity,a.color&&r.diffuse.value.copy(a.color),a.emissive&&r.emissive.value.copy(a.emissive).multiplyScalar(a.emissiveIntensity),a.map&&(r.map.value=a.map,t(a.map,r.mapTransform)),a.alphaMap&&(r.alphaMap.value=a.alphaMap,t(a.alphaMap,r.alphaMapTransform)),a.bumpMap&&(r.bumpMap.value=a.bumpMap,t(a.bumpMap,r.bumpMapTransform),r.bumpScale.value=a.bumpScale,a.side===Mn&&(r.bumpScale.value*=-1)),a.normalMap&&(r.normalMap.value=a.normalMap,t(a.normalMap,r.normalMapTransform),r.normalScale.value.copy(a.normalScale),a.side===Mn&&r.normalScale.value.negate()),a.displacementMap&&(r.displacementMap.value=a.displacementMap,t(a.displacementMap,r.displacementMapTransform),r.displacementScale.value=a.displacementScale,r.displacementBias.value=a.displacementBias),a.emissiveMap&&(r.emissiveMap.value=a.emissiveMap,t(a.emissiveMap,r.emissiveMapTransform)),a.specularMap&&(r.specularMap.value=a.specularMap,t(a.specularMap,r.specularMapTransform)),a.alphaTest>0&&(r.alphaTest.value=a.alphaTest);let s=e.get(a).envMap;if(s&&(r.envMap.value=s,r.flipEnvMap.value=s.isCubeTexture&&s.isRenderTargetTexture===!1?-1:1,r.reflectivity.value=a.reflectivity,r.ior.value=a.ior,r.refractionRatio.value=a.refractionRatio),a.lightMap){r.lightMap.value=a.lightMap;let o=n._useLegacyLights===!0?Math.PI:1;r.lightMapIntensity.value=a.lightMapIntensity*o,t(a.lightMap,r.lightMapTransform)}a.aoMap&&(r.aoMap.value=a.aoMap,r.aoMapIntensity.value=a.aoMapIntensity,t(a.aoMap,r.aoMapTransform))}return{refreshFogUniforms:function(r,a){a.color.getRGB(r.fogColor.value,Ru(n)),a.isFog?(r.fogNear.value=a.near,r.fogFar.value=a.far):a.isFogExp2&&(r.fogDensity.value=a.density)},refreshMaterialUniforms:function(r,a,s,o,l){a.isMeshBasicMaterial||a.isMeshLambertMaterial?i(r,a):a.isMeshToonMaterial?(i(r,a),(function(c,h){h.gradientMap&&(c.gradientMap.value=h.gradientMap)})(r,a)):a.isMeshPhongMaterial?(i(r,a),(function(c,h){c.specular.value.copy(h.specular),c.shininess.value=Math.max(h.shininess,1e-4)})(r,a)):a.isMeshStandardMaterial?(i(r,a),(function(c,h){c.metalness.value=h.metalness,h.metalnessMap&&(c.metalnessMap.value=h.metalnessMap,t(h.metalnessMap,c.metalnessMapTransform)),c.roughness.value=h.roughness,h.roughnessMap&&(c.roughnessMap.value=h.roughnessMap,t(h.roughnessMap,c.roughnessMapTransform)),e.get(h).envMap&&(c.envMapIntensity.value=h.envMapIntensity)})(r,a),a.isMeshPhysicalMaterial&&(function(c,h,p){c.ior.value=h.ior,h.sheen>0&&(c.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),c.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(c.sheenColorMap.value=h.sheenColorMap,t(h.sheenColorMap,c.sheenColorMapTransform)),h.sheenRoughnessMap&&(c.sheenRoughnessMap.value=h.sheenRoughnessMap,t(h.sheenRoughnessMap,c.sheenRoughnessMapTransform))),h.clearcoat>0&&(c.clearcoat.value=h.clearcoat,c.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(c.clearcoatMap.value=h.clearcoatMap,t(h.clearcoatMap,c.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(c.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,t(h.clearcoatRoughnessMap,c.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(c.clearcoatNormalMap.value=h.clearcoatNormalMap,t(h.clearcoatNormalMap,c.clearcoatNormalMapTransform),c.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===Mn&&c.clearcoatNormalScale.value.negate())),h.iridescence>0&&(c.iridescence.value=h.iridescence,c.iridescenceIOR.value=h.iridescenceIOR,c.iridescenceThicknessMinimum.value=h.iridescenceThicknessRange[0],c.iridescenceThicknessMaximum.value=h.iridescenceThicknessRange[1],h.iridescenceMap&&(c.iridescenceMap.value=h.iridescenceMap,t(h.iridescenceMap,c.iridescenceMapTransform)),h.iridescenceThicknessMap&&(c.iridescenceThicknessMap.value=h.iridescenceThicknessMap,t(h.iridescenceThicknessMap,c.iridescenceThicknessMapTransform))),h.transmission>0&&(c.transmission.value=h.transmission,c.transmissionSamplerMap.value=p.texture,c.transmissionSamplerSize.value.set(p.width,p.height),h.transmissionMap&&(c.transmissionMap.value=h.transmissionMap,t(h.transmissionMap,c.transmissionMapTransform)),c.thickness.value=h.thickness,h.thicknessMap&&(c.thicknessMap.value=h.thicknessMap,t(h.thicknessMap,c.thicknessMapTransform)),c.attenuationDistance.value=h.attenuationDistance,c.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(c.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(c.anisotropyMap.value=h.anisotropyMap,t(h.anisotropyMap,c.anisotropyMapTransform))),c.specularIntensity.value=h.specularIntensity,c.specularColor.value.copy(h.specularColor),h.specularColorMap&&(c.specularColorMap.value=h.specularColorMap,t(h.specularColorMap,c.specularColorMapTransform)),h.specularIntensityMap&&(c.specularIntensityMap.value=h.specularIntensityMap,t(h.specularIntensityMap,c.specularIntensityMapTransform))})(r,a,l)):a.isMeshMatcapMaterial?(i(r,a),(function(c,h){h.matcap&&(c.matcap.value=h.matcap)})(r,a)):a.isMeshDepthMaterial?i(r,a):a.isMeshDistanceMaterial?(i(r,a),(function(c,h){let p=e.get(h).light;c.referencePosition.value.setFromMatrixPosition(p.matrixWorld),c.nearDistance.value=p.shadow.camera.near,c.farDistance.value=p.shadow.camera.far})(r,a)):a.isMeshNormalMaterial?i(r,a):a.isLineBasicMaterial?((function(c,h){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,h.map&&(c.map.value=h.map,t(h.map,c.mapTransform))})(r,a),a.isLineDashedMaterial&&(function(c,h){c.dashSize.value=h.dashSize,c.totalSize.value=h.dashSize+h.gapSize,c.scale.value=h.scale})(r,a)):a.isPointsMaterial?(function(c,h,p,u){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,c.size.value=h.size*p,c.scale.value=.5*u,h.map&&(c.map.value=h.map,t(h.map,c.uvTransform)),h.alphaMap&&(c.alphaMap.value=h.alphaMap,t(h.alphaMap,c.alphaMapTransform)),h.alphaTest>0&&(c.alphaTest.value=h.alphaTest)})(r,a,s,o):a.isSpriteMaterial?(function(c,h){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,c.rotation.value=h.rotation,h.map&&(c.map.value=h.map,t(h.map,c.mapTransform)),h.alphaMap&&(c.alphaMap.value=h.alphaMap,t(h.alphaMap,c.alphaMapTransform)),h.alphaTest>0&&(c.alphaTest.value=h.alphaTest)})(r,a):a.isShadowMaterial?(r.color.value.copy(a.color),r.opacity.value=a.opacity):a.isShaderMaterial&&(a.uniformsNeedUpdate=!1)}}}function am(n,e,t,i){let r={},a={},s=[],o=t.isWebGL2?n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS):0;function l(p,u,m,g){let M=p.value,f=u+"_"+m;if(g[f]===void 0)return g[f]=typeof M=="number"||typeof M=="boolean"?M:M.clone(),!0;{let b=g[f];if(typeof M=="number"||typeof M=="boolean"){if(b!==M)return g[f]=M,!0}else if(b.equals(M)===!1)return b.copy(M),!0}return!1}function c(p){let u={boundary:0,storage:0};return typeof p=="number"||typeof p=="boolean"?(u.boundary=4,u.storage=4):p.isVector2?(u.boundary=8,u.storage=8):p.isVector3||p.isColor?(u.boundary=16,u.storage=12):p.isVector4?(u.boundary=16,u.storage=16):p.isMatrix3?(u.boundary=48,u.storage=48):p.isMatrix4?(u.boundary=64,u.storage=64):p.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",p),u}function h(p){let u=p.target;u.removeEventListener("dispose",h);let m=s.indexOf(u.__bindingPointIndex);s.splice(m,1),n.deleteBuffer(r[u.id]),delete r[u.id],delete a[u.id]}return{bind:function(p,u){let m=u.program;i.uniformBlockBinding(p,m)},update:function(p,u){let m=r[p.id];m===void 0&&((function(f){let b=f.uniforms,v=0,_=16;for(let w=0,C=b.length;w<C;w++){let N=Array.isArray(b[w])?b[w]:[b[w]];for(let V=0,H=N.length;V<H;V++){let j=N[V],se=Array.isArray(j.value)?j.value:[j.value];for(let k=0,te=se.length;k<te;k++){let re=c(se[k]),_e=v%_;_e!==0&&_-_e<re.boundary&&(v+=_-_e),j.__data=new Float32Array(re.storage/Float32Array.BYTES_PER_ELEMENT),j.__offset=v,v+=re.storage}}}let R=v%_;R>0&&(v+=_-R),f.__size=v,f.__cache={}})(p),m=(function(f){let b=(function(){for(let w=0;w<o;w++)if(s.indexOf(w)===-1)return s.push(w),w;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0})();f.__bindingPointIndex=b;let v=n.createBuffer(),_=f.__size,R=f.usage;return n.bindBuffer(n.UNIFORM_BUFFER,v),n.bufferData(n.UNIFORM_BUFFER,_,R),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,b,v),v})(p),r[p.id]=m,p.addEventListener("dispose",h));let g=u.program;i.updateUBOMapping(p,g);let M=e.render.frame;a[p.id]!==M&&((function(f){let b=r[f.id],v=f.uniforms,_=f.__cache;n.bindBuffer(n.UNIFORM_BUFFER,b);for(let R=0,w=v.length;R<w;R++){let C=Array.isArray(v[R])?v[R]:[v[R]];for(let N=0,V=C.length;N<V;N++){let H=C[N];if(l(H,R,N,_)===!0){let j=H.__offset,se=Array.isArray(H.value)?H.value:[H.value],k=0;for(let te=0;te<se.length;te++){let re=se[te],_e=c(re);typeof re=="number"||typeof re=="boolean"?(H.__data[0]=re,n.bufferSubData(n.UNIFORM_BUFFER,j+k,H.__data)):re.isMatrix3?(H.__data[0]=re.elements[0],H.__data[1]=re.elements[1],H.__data[2]=re.elements[2],H.__data[3]=0,H.__data[4]=re.elements[3],H.__data[5]=re.elements[4],H.__data[6]=re.elements[5],H.__data[7]=0,H.__data[8]=re.elements[6],H.__data[9]=re.elements[7],H.__data[10]=re.elements[8],H.__data[11]=0):(re.toArray(H.__data,k),k+=_e.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,j,H.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)})(p),a[p.id]=M)},dispose:function(){for(let p in r)n.deleteBuffer(r[p]);s=[],r={},a={}}}}var rs=class{constructor(e={}){let{canvas:t=fp(),context:i=null,depth:r=!0,stencil:a=!0,alpha:s=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:p=!1}=e,u;this.isWebGLRenderer=!0,u=i!==null?i.getContextAttributes().alpha:s;let m=new Uint32Array(4),g=new Int32Array(4),M=null,f=null,b=[],v=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Vt,this._useLegacyLights=!1,this.toneMapping=Qi,this.toneMappingExposure=1;let _=this,R=!1,w=0,C=0,N=null,V=-1,H=null,j=new Ot,se=new Ot,k=null,te=new qe(0),re=0,_e=t.width,Pe=t.height,ce=1,he=null,me=null,J=new Ot(0,0,_e,Pe),K=new Ot(0,0,_e,Pe),Se=!1,L=new ma,P=!1,$=!1,de=null,W=new xt,ie=new Ee,X=new D,q={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function ne(){return N===null?ce:1}let ge,ve,A,oe,Q,Z,fe,Re,Ue,Ge,Je,Ve,We,ct,qt,Ke,At,mt,wr,di,xi,Cn,gn,He,pe=i;function ir(F,ue){for(let ye=0;ye<F.length;ye++){let xe=F[ye],Me=t.getContext(xe,ue);if(Me!==null)return Me}return null}try{let F={alpha:!0,depth:r,stencil:a,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:p};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r160"),t.addEventListener("webglcontextlost",gs,!1),t.addEventListener("webglcontextrestored",La,!1),t.addEventListener("webglcontextcreationerror",un,!1),pe===null){let ue=["webgl2","webgl","experimental-webgl"];if(_.isWebGL1Renderer===!0&&ue.shift(),pe=ir(ue,F),pe===null)throw ir(ue)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext<"u"&&pe instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),pe.getShaderPrecisionFormat===void 0&&(pe.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(F){throw console.error("THREE.WebGLRenderer: "+F.message),F}function Dn(){ge=new zp(pe),ve=new Np(pe,ge,e),ge.init(ve),Cn=new nm(pe,ge,ve),A=new em(pe,ge,ve),oe=new Gp(pe),Q=new Xf,Z=new tm(pe,ge,A,Q,ve,Cn,oe),fe=new Bp(_),Re=new Fp(_),Ue=new Lp(pe,ve),gn=new Up(pe,ge,Ue,ve),Ge=new Hp(pe,Ue,oe,gn),Je=new jp(pe,Ge,Ue,oe),wr=new Xp(pe,ve,Z),Ke=new Op(Q),Ve=new Wf(_,fe,Re,ge,ve,gn,Ke),We=new rm(_,Q),ct=new Yf,qt=new Qf(ge,ve),mt=new Ip(_,fe,Re,A,Je,u,l),At=new $f(_,Je,ve),He=new am(pe,oe,ve,A),di=new Dp(pe,ge,oe,ve),xi=new kp(pe,ge,oe,ve),oe.programs=Ve.programs,_.capabilities=ve,_.extensions=ge,_.properties=Q,_.renderLists=ct,_.shadowMap=At,_.state=A,_.info=oe}Dn();let on=new xc(_,pe);function gs(F){F.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),R=!0}function La(){console.log("THREE.WebGLRenderer: Context Restored."),R=!1;let F=oe.autoReset,ue=At.enabled,ye=At.autoUpdate,xe=At.needsUpdate,Me=At.type;Dn(),oe.autoReset=F,At.enabled=ue,At.autoUpdate=ye,At.needsUpdate=xe,At.type=Me}function un(F){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",F.statusMessage)}function Ar(F){let ue=F.target;ue.removeEventListener("dispose",Ar),(function(ye){(function(xe){let Me=Q.get(xe).programs;Me!==void 0&&(Me.forEach((function(Fe){Ve.releaseProgram(Fe)})),xe.isShaderMaterial&&Ve.releaseShaderCache(xe))})(ye),Q.remove(ye)})(ue)}function vs(F,ue,ye){F.transparent===!0&&F.side===2&&F.forceSinglePass===!1?(F.side=Mn,F.needsUpdate=!0,ln(F,ue,ye),F.side=er,F.needsUpdate=!0,ln(F,ue,ye),F.side=2):ln(F,ue,ye)}this.xr=on,this.getContext=function(){return pe},this.getContextAttributes=function(){return pe.getContextAttributes()},this.forceContextLoss=function(){let F=ge.get("WEBGL_lose_context");F&&F.loseContext()},this.forceContextRestore=function(){let F=ge.get("WEBGL_lose_context");F&&F.restoreContext()},this.getPixelRatio=function(){return ce},this.setPixelRatio=function(F){F!==void 0&&(ce=F,this.setSize(_e,Pe,!1))},this.getSize=function(F){return F.set(_e,Pe)},this.setSize=function(F,ue,ye=!0){on.isPresenting?console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting."):(_e=F,Pe=ue,t.width=Math.floor(F*ce),t.height=Math.floor(ue*ce),ye===!0&&(t.style.width=F+"px",t.style.height=ue+"px"),this.setViewport(0,0,F,ue))},this.getDrawingBufferSize=function(F){return F.set(_e*ce,Pe*ce).floor()},this.setDrawingBufferSize=function(F,ue,ye){_e=F,Pe=ue,ce=ye,t.width=Math.floor(F*ye),t.height=Math.floor(ue*ye),this.setViewport(0,0,F,ue)},this.getCurrentViewport=function(F){return F.copy(j)},this.getViewport=function(F){return F.copy(J)},this.setViewport=function(F,ue,ye,xe){F.isVector4?J.set(F.x,F.y,F.z,F.w):J.set(F,ue,ye,xe),A.viewport(j.copy(J).multiplyScalar(ce).floor())},this.getScissor=function(F){return F.copy(K)},this.setScissor=function(F,ue,ye,xe){F.isVector4?K.set(F.x,F.y,F.z,F.w):K.set(F,ue,ye,xe),A.scissor(se.copy(K).multiplyScalar(ce).floor())},this.getScissorTest=function(){return Se},this.setScissorTest=function(F){A.setScissorTest(Se=F)},this.setOpaqueSort=function(F){he=F},this.setTransparentSort=function(F){me=F},this.getClearColor=function(F){return F.copy(mt.getClearColor())},this.setClearColor=function(){mt.setClearColor.apply(mt,arguments)},this.getClearAlpha=function(){return mt.getClearAlpha()},this.setClearAlpha=function(){mt.setClearAlpha.apply(mt,arguments)},this.clear=function(F=!0,ue=!0,ye=!0){let xe=0;if(F){let Me=!1;if(N!==null){let Fe=N.texture.format;Me=Fe===Su||Fe===bu||Fe===xu}if(Me){let Fe=N.texture.type,et=Fe===vr||Fe===Zi||Fe===rh||Fe===yr||Fe===_u||Fe===Mu,rt=mt.getClearColor(),gt=mt.getClearAlpha(),vt=rt.r,Et=rt.g,yt=rt.b;et?(m[0]=vt,m[1]=Et,m[2]=yt,m[3]=gt,pe.clearBufferuiv(pe.COLOR,0,m)):(g[0]=vt,g[1]=Et,g[2]=yt,g[3]=gt,pe.clearBufferiv(pe.COLOR,0,g))}else xe|=pe.COLOR_BUFFER_BIT}ue&&(xe|=pe.DEPTH_BUFFER_BIT),ye&&(xe|=pe.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),pe.clear(xe)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",gs,!1),t.removeEventListener("webglcontextrestored",La,!1),t.removeEventListener("webglcontextcreationerror",un,!1),ct.dispose(),qt.dispose(),Q.dispose(),fe.dispose(),Re.dispose(),Je.dispose(),gn.dispose(),He.dispose(),Ve.dispose(),on.dispose(),on.removeEventListener("sessionstart",ys),on.removeEventListener("sessionend",_s),de&&(de.dispose(),de=null),bi.stop()},this.renderBufferDirect=function(F,ue,ye,xe,Me,Fe){ue===null&&(ue=q);let et=Me.isMesh&&Me.matrixWorld.determinant()<0,rt=(function(Zt,xn,pn,Rt,_t){xn.isScene!==!0&&(xn=q),Z.resetTextureUnits();let Rr=xn.fog,Cr=Rt.isMeshStandardMaterial?xn.environment:null,tl=N===null?_.outputColorSpace:N.isXRRenderTarget===!0?N.texture.colorSpace:Bi,vn=(Rt.isMeshStandardMaterial?Re:fe).get(Rt.envMap||Cr),bn=Rt.vertexColors===!0&&!!pn.attributes.color&&pn.attributes.color.itemSize===4,Ss=!!pn.attributes.tangent&&(!!Rt.normalMap||Rt.anisotropy>0),ki=!!pn.morphAttributes.position,Ia=!!pn.morphAttributes.normal,Es=!!pn.morphAttributes.color,Nn=Qi;Rt.toneMapped&&(N!==null&&N.isXRRenderTarget!==!0||(Nn=_.toneMapping));let Pr=pn.morphAttributes.position||pn.morphAttributes.normal||pn.morphAttributes.color,Lr=Pr!==void 0?Pr.length:0,Lt=Q.get(Rt),nl=f.state.lights;if(P===!0&&($===!0||Zt!==H)){let Ln=Zt===H&&Rt.id===V;Ke.setState(Rt,Zt,Ln)}let On=!1;Rt.version===Lt.__version?Lt.needsLights&&Lt.lightsStateVersion!==nl.state.version||Lt.outputColorSpace!==tl||_t.isBatchedMesh&&Lt.batching===!1?On=!0:_t.isBatchedMesh||Lt.batching!==!0?_t.isInstancedMesh&&Lt.instancing===!1?On=!0:_t.isInstancedMesh||Lt.instancing!==!0?_t.isSkinnedMesh&&Lt.skinning===!1?On=!0:_t.isSkinnedMesh||Lt.skinning!==!0?_t.isInstancedMesh&&Lt.instancingColor===!0&&_t.instanceColor===null||_t.isInstancedMesh&&Lt.instancingColor===!1&&_t.instanceColor!==null||Lt.envMap!==vn||Rt.fog===!0&&Lt.fog!==Rr?On=!0:Lt.numClippingPlanes===void 0||Lt.numClippingPlanes===Ke.numPlanes&&Lt.numIntersection===Ke.numIntersection?(Lt.vertexAlphas!==bn||Lt.vertexTangents!==Ss||Lt.morphTargets!==ki||Lt.morphNormals!==Ia||Lt.morphColors!==Es||Lt.toneMapping!==Nn||ve.isWebGL2===!0&&Lt.morphTargetsCount!==Lr)&&(On=!0):On=!0:On=!0:On=!0:On=!0:(On=!0,Lt.__version=Rt.version);let pi=Lt.currentProgram;On===!0&&(pi=ln(Rt,xn,_t));let ar=!1,Kn=!1,Ti=!1,cn=pi.getUniforms(),Qn=Lt.uniforms;if(A.useProgram(pi.program)&&(ar=!0,Kn=!0,Ti=!0),Rt.id!==V&&(V=Rt.id,Kn=!0),ar||H!==Zt){cn.setValue(pe,"projectionMatrix",Zt.projectionMatrix),cn.setValue(pe,"viewMatrix",Zt.matrixWorldInverse);let Ln=cn.map.cameraPosition;Ln!==void 0&&Ln.setValue(pe,X.setFromMatrixPosition(Zt.matrixWorld)),ve.logarithmicDepthBuffer&&cn.setValue(pe,"logDepthBufFC",2/(Math.log(Zt.far+1)/Math.LN2)),(Rt.isMeshPhongMaterial||Rt.isMeshToonMaterial||Rt.isMeshLambertMaterial||Rt.isMeshBasicMaterial||Rt.isMeshStandardMaterial||Rt.isShaderMaterial)&&cn.setValue(pe,"isOrthographic",Zt.isOrthographicCamera===!0),H!==Zt&&(H=Zt,Kn=!0,Ti=!0)}if(_t.isSkinnedMesh){cn.setOptional(pe,_t,"bindMatrix"),cn.setOptional(pe,_t,"bindMatrixInverse");let Ln=_t.skeleton;Ln&&(ve.floatVertexTextures?(Ln.boneTexture===null&&Ln.computeBoneTexture(),cn.setValue(pe,"boneTexture",Ln.boneTexture,Z)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}_t.isBatchedMesh&&(cn.setOptional(pe,_t,"batchingTexture"),cn.setValue(pe,"batchingTexture",_t._matricesTexture,Z));let sr=pn.morphAttributes;(sr.position!==void 0||sr.normal!==void 0||sr.color!==void 0&&ve.isWebGL2===!0)&&wr.update(_t,pn,pi),(Kn||Lt.receiveShadow!==_t.receiveShadow)&&(Lt.receiveShadow=_t.receiveShadow,cn.setValue(pe,"receiveShadow",_t.receiveShadow)),Rt.isMeshGouraudMaterial&&Rt.envMap!==null&&(Qn.envMap.value=vn,Qn.flipEnvMap.value=vn.isCubeTexture&&vn.isRenderTargetTexture===!1?-1:1),Kn&&(cn.setValue(pe,"toneMappingExposure",_.toneMappingExposure),Lt.needsLights&&(En=Ti,(Sn=Qn).ambientLightColor.needsUpdate=En,Sn.lightProbe.needsUpdate=En,Sn.directionalLights.needsUpdate=En,Sn.directionalLightShadows.needsUpdate=En,Sn.pointLights.needsUpdate=En,Sn.pointLightShadows.needsUpdate=En,Sn.spotLights.needsUpdate=En,Sn.spotLightShadows.needsUpdate=En,Sn.rectAreaLights.needsUpdate=En,Sn.hemisphereLights.needsUpdate=En),Rr&&Rt.fog===!0&&We.refreshFogUniforms(Qn,Rr),We.refreshMaterialUniforms(Qn,Rt,ce,Pe,de),sa.upload(pe,xs(Lt),Qn,Z));var Sn,En;if(Rt.isShaderMaterial&&Rt.uniformsNeedUpdate===!0&&(sa.upload(pe,xs(Lt),Qn,Z),Rt.uniformsNeedUpdate=!1),Rt.isSpriteMaterial&&cn.setValue(pe,"center",_t.center),cn.setValue(pe,"modelViewMatrix",_t.modelViewMatrix),cn.setValue(pe,"normalMatrix",_t.normalMatrix),cn.setValue(pe,"modelMatrix",_t.matrixWorld),Rt.isShaderMaterial||Rt.isRawShaderMaterial){let Ln=Rt.uniformsGroups;for(let Ir=0,il=Ln.length;Ir<il;Ir++)if(ve.isWebGL2){let $n=Ln[Ir];He.update($n,pi),He.bind($n,pi)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return pi})(F,ue,ye,xe,Me);A.setMaterial(xe,et);let gt=ye.index,vt=1;if(xe.wireframe===!0){if(gt=Ge.getWireframeAttribute(ye),gt===void 0)return;vt=2}let Et=ye.drawRange,yt=ye.attributes.position,zt=Et.start*vt,Pn=(Et.start+Et.count)*vt;Fe!==null&&(zt=Math.max(zt,Fe.start*vt),Pn=Math.min(Pn,(Fe.start+Fe.count)*vt)),gt!==null?(zt=Math.max(zt,0),Pn=Math.min(Pn,gt.count)):yt!=null&&(zt=Math.max(zt,0),Pn=Math.min(Pn,yt.count));let ui=Pn-zt;if(ui<0||ui===1/0)return;let Hi;gn.setup(Me,xe,rt,ye,gt);let Ht=di;if(gt!==null&&(Hi=Ue.get(gt),Ht=xi,Ht.setIndex(Hi)),Me.isMesh)xe.wireframe===!0?(A.setLineWidth(xe.wireframeLinewidth*ne()),Ht.setMode(pe.LINES)):Ht.setMode(pe.TRIANGLES);else if(Me.isLine){let Zt=xe.linewidth;Zt===void 0&&(Zt=1),A.setLineWidth(Zt*ne()),Me.isLineSegments?Ht.setMode(pe.LINES):Me.isLineLoop?Ht.setMode(pe.LINE_LOOP):Ht.setMode(pe.LINE_STRIP)}else Me.isPoints?Ht.setMode(pe.POINTS):Me.isSprite&&Ht.setMode(pe.TRIANGLES);if(Me.isBatchedMesh)Ht.renderMultiDraw(Me._multiDrawStarts,Me._multiDrawCounts,Me._multiDrawCount);else if(Me.isInstancedMesh)Ht.renderInstances(zt,ui,Me.count);else if(ye.isInstancedBufferGeometry){let Zt=ye._maxInstanceCount!==void 0?ye._maxInstanceCount:1/0,xn=Math.min(ye.instanceCount,Zt);Ht.renderInstances(zt,ui,xn)}else Ht.render(zt,ui)},this.compile=function(F,ue,ye=null){ye===null&&(ye=F),f=qt.get(ye),f.init(),v.push(f),ye.traverseVisible((function(Me){Me.isLight&&Me.layers.test(ue.layers)&&(f.pushLight(Me),Me.castShadow&&f.pushShadow(Me))})),F!==ye&&F.traverseVisible((function(Me){Me.isLight&&Me.layers.test(ue.layers)&&(f.pushLight(Me),Me.castShadow&&f.pushShadow(Me))})),f.setupLights(_._useLegacyLights);let xe=new Set;return F.traverse((function(Me){let Fe=Me.material;if(Fe)if(Array.isArray(Fe))for(let et=0;et<Fe.length;et++){let rt=Fe[et];vs(rt,ye,Me),xe.add(rt)}else vs(Fe,ye,Me),xe.add(Fe)})),v.pop(),f=null,xe},this.compileAsync=function(F,ue,ye=null){let xe=this.compile(F,ue,ye);return new Promise((Me=>{function Fe(){xe.forEach((function(et){Q.get(et).currentProgram.isReady()&&xe.delete(et)})),xe.size!==0?setTimeout(Fe,10):Me(F)}ge.get("KHR_parallel_shader_compile")!==null?Fe():setTimeout(Fe,10)}))};let Jn=null;function ys(){bi.stop()}function _s(){bi.start()}let bi=new Cu;function rr(F,ue,ye,xe){if(F.visible===!1)return;if(F.layers.test(ue.layers)){if(F.isGroup)ye=F.renderOrder;else if(F.isLOD)F.autoUpdate===!0&&F.update(ue);else if(F.isLight)f.pushLight(F),F.castShadow&&f.pushShadow(F);else if(F.isSprite){if(!F.frustumCulled||L.intersectsSprite(F)){xe&&X.setFromMatrixPosition(F.matrixWorld).applyMatrix4(W);let Fe=Je.update(F),et=F.material;et.visible&&M.push(F,Fe,et,ye,X.z,null)}}else if((F.isMesh||F.isLine||F.isPoints)&&(!F.frustumCulled||L.intersectsObject(F))){let Fe=Je.update(F),et=F.material;if(xe&&(F.boundingSphere!==void 0?(F.boundingSphere===null&&F.computeBoundingSphere(),X.copy(F.boundingSphere.center)):(Fe.boundingSphere===null&&Fe.computeBoundingSphere(),X.copy(Fe.boundingSphere.center)),X.applyMatrix4(F.matrixWorld).applyMatrix4(W)),Array.isArray(et)){let rt=Fe.groups;for(let gt=0,vt=rt.length;gt<vt;gt++){let Et=rt[gt],yt=et[Et.materialIndex];yt&&yt.visible&&M.push(F,Fe,yt,ye,X.z,Et)}}else et.visible&&M.push(F,Fe,et,ye,X.z,null)}}let Me=F.children;for(let Fe=0,et=Me.length;Fe<et;Fe++)rr(Me[Fe],ue,ye,xe)}function Ms(F,ue,ye,xe){let Me=F.opaque,Fe=F.transmissive,et=F.transparent;f.setupLightsView(ye),P===!0&&Ke.setGlobalState(_.clippingPlanes,ye),Fe.length>0&&(function(rt,gt,vt,Et){if((vt.isScene===!0?vt.overrideMaterial:null)!==null)return;let zt=ve.isWebGL2;de===null&&(de=new Rn(1,1,{generateMipmaps:!0,type:ge.has("EXT_color_buffer_half_float")?ai:vr,minFilter:ca,samples:zt?4:0})),_.getDrawingBufferSize(ie),zt?de.setSize(ie.x,ie.y):de.setSize(vo(ie.x),vo(ie.y));let Pn=_.getRenderTarget();_.setRenderTarget(de),_.getClearColor(te),re=_.getClearAlpha(),re<1&&_.setClearColor(16777215,.5),_.clear();let ui=_.toneMapping;_.toneMapping=Qi,Si(rt,vt,Et),Z.updateMultisampleRenderTarget(de),Z.updateRenderTargetMipmap(de);let Hi=!1;for(let Ht=0,Zt=gt.length;Ht<Zt;Ht++){let xn=gt[Ht],pn=xn.object,Rt=xn.geometry,_t=xn.material,Rr=xn.group;if(_t.side===2&&pn.layers.test(Et.layers)){let Cr=_t.side;_t.side=Mn,_t.needsUpdate=!0,Ei(pn,vt,Et,Rt,_t,Rr),_t.side=Cr,_t.needsUpdate=!0,Hi=!0}}Hi===!0&&(Z.updateMultisampleRenderTarget(de),Z.updateRenderTargetMipmap(de)),_.setRenderTarget(Pn),_.setClearColor(te,re),_.toneMapping=ui})(Me,Fe,ue,ye),xe&&A.viewport(j.copy(xe)),Me.length>0&&Si(Me,ue,ye),Fe.length>0&&Si(Fe,ue,ye),et.length>0&&Si(et,ue,ye),A.buffers.depth.setTest(!0),A.buffers.depth.setMask(!0),A.buffers.color.setMask(!0),A.setPolygonOffset(!1)}function Si(F,ue,ye){let xe=ue.isScene===!0?ue.overrideMaterial:null;for(let Me=0,Fe=F.length;Me<Fe;Me++){let et=F[Me],rt=et.object,gt=et.geometry,vt=xe===null?et.material:xe,Et=et.group;rt.layers.test(ye.layers)&&Ei(rt,ue,ye,gt,vt,Et)}}function Ei(F,ue,ye,xe,Me,Fe){F.onBeforeRender(_,ue,ye,xe,Me,Fe),F.modelViewMatrix.multiplyMatrices(ye.matrixWorldInverse,F.matrixWorld),F.normalMatrix.getNormalMatrix(F.modelViewMatrix),Me.onBeforeRender(_,ue,ye,xe,F,Fe),Me.transparent===!0&&Me.side===2&&Me.forceSinglePass===!1?(Me.side=Mn,Me.needsUpdate=!0,_.renderBufferDirect(ye,ue,xe,Me,F,Fe),Me.side=er,Me.needsUpdate=!0,_.renderBufferDirect(ye,ue,xe,Me,F,Fe),Me.side=2):_.renderBufferDirect(ye,ue,xe,Me,F,Fe),F.onAfterRender(_,ue,ye,xe,Me,Fe)}function ln(F,ue,ye){ue.isScene!==!0&&(ue=q);let xe=Q.get(F),Me=f.state.lights,Fe=f.state.shadowsArray,et=Me.state.version,rt=Ve.getParameters(F,Me.state,Fe,ue,ye),gt=Ve.getProgramCacheKey(rt),vt=xe.programs;xe.environment=F.isMeshStandardMaterial?ue.environment:null,xe.fog=ue.fog,xe.envMap=(F.isMeshStandardMaterial?Re:fe).get(F.envMap||xe.environment),vt===void 0&&(F.addEventListener("dispose",Ar),vt=new Map,xe.programs=vt);let Et=vt.get(gt);if(Et!==void 0){if(xe.currentProgram===Et&&xe.lightsStateVersion===et)return bs(F,rt),Et}else rt.uniforms=Ve.getUniforms(F),F.onBuild(ye,rt,_),F.onBeforeCompile(rt,_),Et=Ve.acquireProgram(rt,gt),vt.set(gt,Et),xe.uniforms=rt.uniforms;let yt=xe.uniforms;return(F.isShaderMaterial||F.isRawShaderMaterial)&&F.clipping!==!0||(yt.clippingPlanes=Ke.uniform),bs(F,rt),xe.needsLights=(function(zt){return zt.isMeshLambertMaterial||zt.isMeshToonMaterial||zt.isMeshPhongMaterial||zt.isMeshStandardMaterial||zt.isShadowMaterial||zt.isShaderMaterial&&zt.lights===!0})(F),xe.lightsStateVersion=et,xe.needsLights&&(yt.ambientLightColor.value=Me.state.ambient,yt.lightProbe.value=Me.state.probe,yt.directionalLights.value=Me.state.directional,yt.directionalLightShadows.value=Me.state.directionalShadow,yt.spotLights.value=Me.state.spot,yt.spotLightShadows.value=Me.state.spotShadow,yt.rectAreaLights.value=Me.state.rectArea,yt.ltc_1.value=Me.state.rectAreaLTC1,yt.ltc_2.value=Me.state.rectAreaLTC2,yt.pointLights.value=Me.state.point,yt.pointLightShadows.value=Me.state.pointShadow,yt.hemisphereLights.value=Me.state.hemi,yt.directionalShadowMap.value=Me.state.directionalShadowMap,yt.directionalShadowMatrix.value=Me.state.directionalShadowMatrix,yt.spotShadowMap.value=Me.state.spotShadowMap,yt.spotLightMatrix.value=Me.state.spotLightMatrix,yt.spotLightMap.value=Me.state.spotLightMap,yt.pointShadowMap.value=Me.state.pointShadowMap,yt.pointShadowMatrix.value=Me.state.pointShadowMatrix),xe.currentProgram=Et,xe.uniformsList=null,Et}function xs(F){if(F.uniformsList===null){let ue=F.currentProgram.getUniforms();F.uniformsList=sa.seqWithValue(ue.seq,F.uniforms)}return F.uniformsList}function bs(F,ue){let ye=Q.get(F);ye.outputColorSpace=ue.outputColorSpace,ye.batching=ue.batching,ye.instancing=ue.instancing,ye.instancingColor=ue.instancingColor,ye.skinning=ue.skinning,ye.morphTargets=ue.morphTargets,ye.morphNormals=ue.morphNormals,ye.morphColors=ue.morphColors,ye.morphTargetsCount=ue.morphTargetsCount,ye.numClippingPlanes=ue.numClippingPlanes,ye.numIntersection=ue.numClipIntersection,ye.vertexAlphas=ue.vertexAlphas,ye.vertexTangents=ue.vertexTangents,ye.toneMapping=ue.toneMapping}bi.setAnimationLoop((function(F){Jn&&Jn(F)})),typeof self<"u"&&bi.setContext(self),this.setAnimationLoop=function(F){Jn=F,on.setAnimationLoop(F),F===null?bi.stop():bi.start()},on.addEventListener("sessionstart",ys),on.addEventListener("sessionend",_s),this.render=function(F,ue){if(ue!==void 0&&ue.isCamera!==!0)return void console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");if(R===!0)return;F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),ue.parent===null&&ue.matrixWorldAutoUpdate===!0&&ue.updateMatrixWorld(),on.enabled===!0&&on.isPresenting===!0&&(on.cameraAutoUpdate===!0&&on.updateCamera(ue),ue=on.getCamera()),F.isScene===!0&&F.onBeforeRender(_,F,ue,N),f=qt.get(F,v.length),f.init(),v.push(f),W.multiplyMatrices(ue.projectionMatrix,ue.matrixWorldInverse),L.setFromProjectionMatrix(W),$=this.localClippingEnabled,P=Ke.init(this.clippingPlanes,$),M=ct.get(F,b.length),M.init(),b.push(M),rr(F,ue,0,_.sortObjects),M.finish(),_.sortObjects===!0&&M.sort(he,me),this.info.render.frame++,P===!0&&Ke.beginShadows();let ye=f.state.shadowsArray;if(At.render(ye,F,ue),P===!0&&Ke.endShadows(),this.info.autoReset===!0&&this.info.reset(),mt.render(M,F),f.setupLights(_._useLegacyLights),ue.isArrayCamera){let xe=ue.cameras;for(let Me=0,Fe=xe.length;Me<Fe;Me++){let et=xe[Me];Ms(M,F,et,et.viewport)}}else Ms(M,F,ue);N!==null&&(Z.updateMultisampleRenderTarget(N),Z.updateRenderTargetMipmap(N)),F.isScene===!0&&F.onAfterRender(_,F,ue),gn.resetDefaultState(),V=-1,H=null,v.pop(),f=v.length>0?v[v.length-1]:null,b.pop(),M=b.length>0?b[b.length-1]:null},this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return N},this.setRenderTargetTextures=function(F,ue,ye){Q.get(F.texture).__webglTexture=ue,Q.get(F.depthTexture).__webglTexture=ye;let xe=Q.get(F);xe.__hasExternalTextures=!0,xe.__hasExternalTextures&&(xe.__autoAllocateDepthBuffer=ye===void 0,xe.__autoAllocateDepthBuffer||ge.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),xe.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(F,ue){let ye=Q.get(F);ye.__webglFramebuffer=ue,ye.__useDefaultFramebuffer=ue===void 0},this.setRenderTarget=function(F,ue=0,ye=0){N=F,w=ue,C=ye;let xe=!0,Me=null,Fe=!1,et=!1;if(F){let rt=Q.get(F);rt.__useDefaultFramebuffer!==void 0?(A.bindFramebuffer(pe.FRAMEBUFFER,null),xe=!1):rt.__webglFramebuffer===void 0?Z.setupRenderTarget(F):rt.__hasExternalTextures&&Z.rebindTextures(F,Q.get(F.texture).__webglTexture,Q.get(F.depthTexture).__webglTexture);let gt=F.texture;(gt.isData3DTexture||gt.isDataArrayTexture||gt.isCompressedArrayTexture)&&(et=!0);let vt=Q.get(F).__webglFramebuffer;F.isWebGLCubeRenderTarget?(Me=Array.isArray(vt[ue])?vt[ue][ye]:vt[ue],Fe=!0):Me=ve.isWebGL2&&F.samples>0&&Z.useMultisampledRTT(F)===!1?Q.get(F).__webglMultisampledFramebuffer:Array.isArray(vt)?vt[ye]:vt,j.copy(F.viewport),se.copy(F.scissor),k=F.scissorTest}else j.copy(J).multiplyScalar(ce).floor(),se.copy(K).multiplyScalar(ce).floor(),k=Se;if(A.bindFramebuffer(pe.FRAMEBUFFER,Me)&&ve.drawBuffers&&xe&&A.drawBuffers(F,Me),A.viewport(j),A.scissor(se),A.setScissorTest(k),Fe){let rt=Q.get(F.texture);pe.framebufferTexture2D(pe.FRAMEBUFFER,pe.COLOR_ATTACHMENT0,pe.TEXTURE_CUBE_MAP_POSITIVE_X+ue,rt.__webglTexture,ye)}else if(et){let rt=Q.get(F.texture),gt=ue||0;pe.framebufferTextureLayer(pe.FRAMEBUFFER,pe.COLOR_ATTACHMENT0,rt.__webglTexture,ye||0,gt)}V=-1},this.readRenderTargetPixels=function(F,ue,ye,xe,Me,Fe,et){if(!F||!F.isWebGLRenderTarget)return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let rt=Q.get(F).__webglFramebuffer;if(F.isWebGLCubeRenderTarget&&et!==void 0&&(rt=rt[et]),rt){A.bindFramebuffer(pe.FRAMEBUFFER,rt);try{let gt=F.texture,vt=gt.format,Et=gt.type;if(vt!==gi&&Cn.convert(vt)!==pe.getParameter(pe.IMPLEMENTATION_COLOR_READ_FORMAT))return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");let yt=Et===ai&&(ge.has("EXT_color_buffer_half_float")||ve.isWebGL2&&ge.has("EXT_color_buffer_float"));if(!(Et===vr||Cn.convert(Et)===pe.getParameter(pe.IMPLEMENTATION_COLOR_READ_TYPE)||Et===Ji&&(ve.isWebGL2||ge.has("OES_texture_float")||ge.has("WEBGL_color_buffer_float"))||yt))return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");ue>=0&&ue<=F.width-xe&&ye>=0&&ye<=F.height-Me&&pe.readPixels(ue,ye,xe,Me,Cn.convert(vt),Cn.convert(Et),Fe)}finally{let gt=N!==null?Q.get(N).__webglFramebuffer:null;A.bindFramebuffer(pe.FRAMEBUFFER,gt)}}},this.copyFramebufferToTexture=function(F,ue,ye=0){let xe=Math.pow(2,-ye),Me=Math.floor(ue.image.width*xe),Fe=Math.floor(ue.image.height*xe);Z.setTexture2D(ue,0),pe.copyTexSubImage2D(pe.TEXTURE_2D,ye,0,0,F.x,F.y,Me,Fe),A.unbindTexture()},this.copyTextureToTexture=function(F,ue,ye,xe=0){let Me=ue.image.width,Fe=ue.image.height,et=Cn.convert(ye.format),rt=Cn.convert(ye.type);Z.setTexture2D(ye,0),pe.pixelStorei(pe.UNPACK_FLIP_Y_WEBGL,ye.flipY),pe.pixelStorei(pe.UNPACK_PREMULTIPLY_ALPHA_WEBGL,ye.premultiplyAlpha),pe.pixelStorei(pe.UNPACK_ALIGNMENT,ye.unpackAlignment),ue.isDataTexture?pe.texSubImage2D(pe.TEXTURE_2D,xe,F.x,F.y,Me,Fe,et,rt,ue.image.data):ue.isCompressedTexture?pe.compressedTexSubImage2D(pe.TEXTURE_2D,xe,F.x,F.y,ue.mipmaps[0].width,ue.mipmaps[0].height,et,ue.mipmaps[0].data):pe.texSubImage2D(pe.TEXTURE_2D,xe,F.x,F.y,et,rt,ue.image),xe===0&&ye.generateMipmaps&&pe.generateMipmap(pe.TEXTURE_2D),A.unbindTexture()},this.copyTextureToTexture3D=function(F,ue,ye,xe,Me=0){if(_.isWebGL1Renderer)return void console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");let Fe=F.max.x-F.min.x+1,et=F.max.y-F.min.y+1,rt=F.max.z-F.min.z+1,gt=Cn.convert(xe.format),vt=Cn.convert(xe.type),Et;if(xe.isData3DTexture)Z.setTexture3D(xe,0),Et=pe.TEXTURE_3D;else{if(!xe.isDataArrayTexture&&!xe.isCompressedArrayTexture)return void console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");Z.setTexture2DArray(xe,0),Et=pe.TEXTURE_2D_ARRAY}pe.pixelStorei(pe.UNPACK_FLIP_Y_WEBGL,xe.flipY),pe.pixelStorei(pe.UNPACK_PREMULTIPLY_ALPHA_WEBGL,xe.premultiplyAlpha),pe.pixelStorei(pe.UNPACK_ALIGNMENT,xe.unpackAlignment);let yt=pe.getParameter(pe.UNPACK_ROW_LENGTH),zt=pe.getParameter(pe.UNPACK_IMAGE_HEIGHT),Pn=pe.getParameter(pe.UNPACK_SKIP_PIXELS),ui=pe.getParameter(pe.UNPACK_SKIP_ROWS),Hi=pe.getParameter(pe.UNPACK_SKIP_IMAGES),Ht=ye.isCompressedTexture?ye.mipmaps[Me]:ye.image;pe.pixelStorei(pe.UNPACK_ROW_LENGTH,Ht.width),pe.pixelStorei(pe.UNPACK_IMAGE_HEIGHT,Ht.height),pe.pixelStorei(pe.UNPACK_SKIP_PIXELS,F.min.x),pe.pixelStorei(pe.UNPACK_SKIP_ROWS,F.min.y),pe.pixelStorei(pe.UNPACK_SKIP_IMAGES,F.min.z),ye.isDataTexture||ye.isData3DTexture?pe.texSubImage3D(Et,Me,ue.x,ue.y,ue.z,Fe,et,rt,gt,vt,Ht.data):ye.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),pe.compressedTexSubImage3D(Et,Me,ue.x,ue.y,ue.z,Fe,et,rt,gt,Ht.data)):pe.texSubImage3D(Et,Me,ue.x,ue.y,ue.z,Fe,et,rt,gt,vt,Ht),pe.pixelStorei(pe.UNPACK_ROW_LENGTH,yt),pe.pixelStorei(pe.UNPACK_IMAGE_HEIGHT,zt),pe.pixelStorei(pe.UNPACK_SKIP_PIXELS,Pn),pe.pixelStorei(pe.UNPACK_SKIP_ROWS,ui),pe.pixelStorei(pe.UNPACK_SKIP_IMAGES,Hi),Me===0&&xe.generateMipmaps&&pe.generateMipmap(Et),A.unbindTexture()},this.initTexture=function(F){F.isCubeTexture?Z.setTextureCube(F,0):F.isData3DTexture?Z.setTexture3D(F,0):F.isDataArrayTexture||F.isCompressedArrayTexture?Z.setTexture2DArray(F,0):Z.setTexture2D(F,0),A.unbindTexture()},this.resetState=function(){w=0,C=0,N=null,A.reset(),gn.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return da}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=e===ah?"display-p3":"srgb",t.unpackColorSpace=Ft.workingColorSpace===Wo?"display-p3":"srgb"}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===Vt?Mr:Tu}set outputEncoding(e){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=e===Mr?Vt:Bi}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(e){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=e}},bc=class extends rs{};bc.prototype.isWebGL1Renderer=!0;var Ro=class n{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new qe(e),this.density=t}clone(){return new n(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var ya=class extends jt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t}},Sc=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=rc,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.version=0,this.uuid=_i()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return console.warn("THREE.InterleavedBuffer: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let r=0,a=this.stride;r<a;r++)this.array[e+r]=t.array[i+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=_i()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(t,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=_i()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Tn=new D,Co=class n{constructor(e,t,i,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=r}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)Tn.fromBufferAttribute(this,t),Tn.applyMatrix4(e),this.setXYZ(t,Tn.x,Tn.y,Tn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Tn.fromBufferAttribute(this,t),Tn.applyNormalMatrix(e),this.setXYZ(t,Tn.x,Tn.y,Tn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Tn.fromBufferAttribute(this,t),Tn.transformDirection(e),this.setXYZ(t,Tn.x,Tn.y,Tn.z);return this}setX(e,t){return this.normalized&&(t=Bt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Bt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Bt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Bt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=yi(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=yi(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=yi(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=yi(t,this.array)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=Bt(t,this.array),i=Bt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=Bt(t,this.array),i=Bt(i,this.array),r=Bt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=r,this}setXYZW(e,t,i,r,a){return e=e*this.data.stride+this.offset,this.normalized&&(t=Bt(t,this.array),i=Bt(i,this.array),r=Bt(r,this.array),a=Bt(a,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=r,this.data.array[e+3]=a,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let r=i*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)t.push(this.data.array[r+a])}return new bt(new this.array.constructor(t),this.itemSize,this.normalized)}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new n(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let r=i*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)t.push(this.data.array[r+a])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Xt=class extends Mi{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new qe(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Qr,Wa=new D,$r=new D,ea=new D,ta=new Ee,Xa=new Ee,Nu=new xt,Js=new D,ja=new D,Ks=new D,Yd=new Ee,Wl=new Ee,qd=new Ee,Yt=class extends jt{constructor(e=new Xt){if(super(),this.isSprite=!0,this.type="Sprite",Qr===void 0){Qr=new St;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Sc(t,5);Qr.setIndex([0,1,2,0,2,3]),Qr.setAttribute("position",new Co(i,3,0,!1)),Qr.setAttribute("uv",new Co(i,2,3,!1))}this.geometry=Qr,this.material=e,this.center=new Ee(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),$r.setFromMatrixScale(this.matrixWorld),Nu.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),ea.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&$r.multiplyScalar(-ea.z);let i=this.material.rotation,r,a;i!==0&&(a=Math.cos(i),r=Math.sin(i));let s=this.center;Qs(Js.set(-.5,-.5,0),ea,s,$r,r,a),Qs(ja.set(.5,-.5,0),ea,s,$r,r,a),Qs(Ks.set(.5,.5,0),ea,s,$r,r,a),Yd.set(0,0),Wl.set(1,0),qd.set(1,1);let o=e.ray.intersectTriangle(Js,ja,Ks,!1,Wa);if(o===null&&(Qs(ja.set(-.5,.5,0),ea,s,$r,r,a),Wl.set(0,1),o=e.ray.intersectTriangle(Js,Ks,ja,!1,Wa),o===null))return;let l=e.ray.origin.distanceTo(Wa);l<e.near||l>e.far||t.push({distance:l,point:Wa.clone(),uv:Ki.getInterpolation(Wa,Js,ja,Ks,Yd,Wl,qd,new Ee),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function Qs(n,e,t,i,r,a){ta.subVectors(n,t).addScalar(.5).multiply(i),r!==void 0?(Xa.x=a*ta.x-r*ta.y,Xa.y=r*ta.x+a*ta.y):Xa.copy(ta),n.copy(e),n.x+=Xa.x,n.y+=Xa.y,n.applyMatrix4(Nu)}var i0=new D,r0=new D;var a0=new D,s0=new Ot,o0=new Ot,l0=new D,c0=new xt,h0=new D,d0=new oi,u0=new xt,p0=new pa;var f0=new xt,m0=new xt;var Po=class extends bt{constructor(e,t,i,r=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},na=new xt,Zd=new xt,$s=[],Jd=new si,sm=new xt,Ya=new st,qa=new oi,as=class extends st{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Po(new Float32Array(16*i),16),this.instanceColor=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,sm)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new si),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,na),Jd.copy(e.boundingBox).applyMatrix4(na),this.boundingBox.union(Jd)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new oi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,na),qa.copy(e.boundingSphere).applyMatrix4(na),this.boundingSphere.union(qa)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,3*e)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,16*e)}raycast(e,t){let i=this.matrixWorld,r=this.count;if(Ya.geometry=this.geometry,Ya.material=this.material,Ya.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),qa.copy(this.boundingSphere),qa.applyMatrix4(i),e.ray.intersectsSphere(qa)!==!1))for(let a=0;a<r;a++){this.getMatrixAt(a,na),Zd.multiplyMatrices(i,na),Ya.matrixWorld=Zd,Ya.raycast(e,$s);for(let s=0,o=$s.length;s<o;s++){let l=$s[s];l.instanceId=a,l.object=this,t.push(l)}$s.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Po(new Float32Array(3*this.instanceMatrix.count),3)),t.toArray(this.instanceColor.array,3*e)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,16*e)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"})}};var Ec=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(e,t){let i=this.pool,r=this.list;this.index>=i.length&&i.push({start:-1,count:-1,z:-1});let a=i[this.index];r.push(a),this.index++,a.start=e.start,a.count=e.count,a.z=t}reset(){this.list.length=0,this.index=0}};var g0=new xt,v0=new xt,y0=new xt,_0=new xt,M0=new ma,x0=new si,b0=new oi,S0=new D,E0=new Ec,T0=new st;var _a=class extends Mi{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new qe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Kd=new D,Qd=new D,$d=new xt,Xl=new pa,eo=new oi,ss=class extends jt{constructor(e=new St,t=new _a){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let r=1,a=t.count;r<a;r++)Kd.fromBufferAttribute(t,r-1),Qd.fromBufferAttribute(t,r),i[r]=i[r-1],i[r]+=Kd.distanceTo(Qd);e.setAttribute("lineDistance",new $e(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let i=this.geometry,r=this.matrixWorld,a=e.params.Line.threshold,s=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),eo.copy(i.boundingSphere),eo.applyMatrix4(r),eo.radius+=a,e.ray.intersectsSphere(eo)===!1)return;$d.copy(r).invert(),Xl.copy(e.ray).applyMatrix4($d);let o=a/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=new D,h=new D,p=new D,u=new D,m=this.isLineSegments?2:1,g=i.index,M=i.attributes.position;if(g!==null)for(let f=Math.max(0,s.start),b=Math.min(g.count,s.start+s.count)-1;f<b;f+=m){let v=g.getX(f),_=g.getX(f+1);if(c.fromBufferAttribute(M,v),h.fromBufferAttribute(M,_),Xl.distanceSqToSegment(c,h,u,p)>l)continue;u.applyMatrix4(this.matrixWorld);let R=e.ray.origin.distanceTo(u);R<e.near||R>e.far||t.push({distance:R,point:p.clone().applyMatrix4(this.matrixWorld),index:f,face:null,faceIndex:null,object:this})}else for(let f=Math.max(0,s.start),b=Math.min(M.count,s.start+s.count)-1;f<b;f+=m){if(c.fromBufferAttribute(M,f),h.fromBufferAttribute(M,f+1),Xl.distanceSqToSegment(c,h,u,p)>l)continue;u.applyMatrix4(this.matrixWorld);let v=e.ray.origin.distanceTo(u);v<e.near||v>e.far||t.push({distance:v,point:p.clone().applyMatrix4(this.matrixWorld),index:f,face:null,faceIndex:null,object:this})}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let i=e[t[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let s=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[s]=r}}}}},eu=new D,tu=new D,Lo=class extends ss{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let r=0,a=t.count;r<a;r+=2)eu.fromBufferAttribute(t,r),tu.fromBufferAttribute(t,r+1),i[r]=r===0?0:i[r-1],i[r+1]=i[r]+eu.distanceTo(tu);e.setAttribute("lineDistance",new $e(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Un=class extends Mi{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new qe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},nu=new xt,Tc=new pa,to=new oi,no=new D,Vn=class extends jt{constructor(e=new St,t=new Un){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let i=this.geometry,r=this.matrixWorld,a=e.params.Points.threshold,s=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),to.copy(i.boundingSphere),to.applyMatrix4(r),to.radius+=a,e.ray.intersectsSphere(to)===!1)return;nu.copy(r).invert(),Tc.copy(e.ray).applyMatrix4(nu);let o=a/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=i.index,h=i.attributes.position;if(c!==null)for(let p=Math.max(0,s.start),u=Math.min(c.count,s.start+s.count);p<u;p++){let m=c.getX(p);no.fromBufferAttribute(h,m),iu(no,m,l,r,e,t,this)}else for(let p=Math.max(0,s.start),u=Math.min(h.count,s.start+s.count);p<u;p++)no.fromBufferAttribute(h,p),iu(no,p,l,r,e,t,this)}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let i=e[t[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let s=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[s]=r}}}}};function iu(n,e,t,i,r,a,s){let o=Tc.distanceSqToPoint(n);if(o<t){let l=new D;Tc.closestPointToPoint(n,l),l.applyMatrix4(i);let c=r.ray.origin.distanceTo(l);if(c<r.near||c>r.far)return;a.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,object:s})}}var xr=class extends In{constructor(e,t,i,r,a,s,o,l,c){super(e,t,i,r,a,s,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},qn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,r=this.getPoint(0),a=0;t.push(0);for(let s=1;s<=e;s++)i=this.getPoint(s/e),a+=i.distanceTo(r),t.push(a),r=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let i=this.getLengths(),r=0,a=i.length,s;s=t||e*i[a-1];let o,l=0,c=a-1;for(;l<=c;)if(r=Math.floor(l+(c-l)/2),o=i[r]-s,o<0)l=r+1;else{if(!(o>0)){c=r;break}c=r-1}if(r=c,i[r]===s)return r/(a-1);let h=i[r];return(r+(s-h)/(i[r+1]-h))/(a-1)}getTangent(e,t){let r=e-1e-4,a=e+1e-4;r<0&&(r=0),a>1&&(a=1);let s=this.getPoint(r),o=this.getPoint(a),l=t||(s.isVector2?new Ee:new D);return l.copy(o).sub(s).normalize(),l}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t){let i=new D,r=[],a=[],s=[],o=new D,l=new xt;for(let m=0;m<=e;m++){let g=m/e;r[m]=this.getTangentAt(g,new D)}a[0]=new D,s[0]=new D;let c=Number.MAX_VALUE,h=Math.abs(r[0].x),p=Math.abs(r[0].y),u=Math.abs(r[0].z);h<=c&&(c=h,i.set(1,0,0)),p<=c&&(c=p,i.set(0,1,0)),u<=c&&i.set(0,0,1),o.crossVectors(r[0],i).normalize(),a[0].crossVectors(r[0],o),s[0].crossVectors(r[0],a[0]);for(let m=1;m<=e;m++){if(a[m]=a[m-1].clone(),s[m]=s[m-1].clone(),o.crossVectors(r[m-1],r[m]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(dn(r[m-1].dot(r[m]),-1,1));a[m].applyMatrix4(l.makeRotationAxis(o,g))}s[m].crossVectors(r[m],a[m])}if(t===!0){let m=Math.acos(dn(a[0].dot(a[e]),-1,1));m/=e,r[0].dot(o.crossVectors(a[0],a[e]))>0&&(m=-m);for(let g=1;g<=e;g++)a[g].applyMatrix4(l.makeRotationAxis(r[g],m*g)),s[g].crossVectors(r[g],a[g])}return{tangents:r,normals:a,binormals:s}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},os=class extends qn{constructor(e=0,t=0,i=1,r=1,a=0,s=2*Math.PI,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=r,this.aStartAngle=a,this.aEndAngle=s,this.aClockwise=o,this.aRotation=l}getPoint(e,t){let i=t||new Ee,r=2*Math.PI,a=this.aEndAngle-this.aStartAngle,s=Math.abs(a)<Number.EPSILON;for(;a<0;)a+=r;for(;a>r;)a-=r;a<Number.EPSILON&&(a=s?0:r),this.aClockwise!==!0||s||(a===r?a=-r:a-=r);let o=this.aStartAngle+e*a,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),p=Math.sin(this.aRotation),u=l-this.aX,m=c-this.aY;l=u*h-m*p+this.aX,c=u*p+m*h+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},wc=class extends os{constructor(e,t,i,r,a,s){super(e,t,i,i,r,a,s),this.isArcCurve=!0,this.type="ArcCurve"}};function oh(){let n=0,e=0,t=0,i=0;function r(a,s,o,l){n=a,e=o,t=-3*a+3*s-2*o-l,i=2*a-2*s+o+l}return{initCatmullRom:function(a,s,o,l,c){r(s,o,c*(o-a),c*(l-s))},initNonuniformCatmullRom:function(a,s,o,l,c,h,p){let u=(s-a)/c-(o-a)/(c+h)+(o-s)/h,m=(o-s)/h-(l-s)/(h+p)+(l-o)/p;u*=h,m*=h,r(s,o,u,m)},calc:function(a){let s=a*a;return n+e*a+t*s+i*(s*a)}}}var io=new D,jl=new oh,Yl=new oh,ql=new oh,br=class extends qn{constructor(e=[],t=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=r}getPoint(e,t=new D){let i=t,r=this.points,a=r.length,s=(a-(this.closed?0:1))*e,o,l,c=Math.floor(s),h=s-c;this.closed?c+=c>0?0:(Math.floor(Math.abs(c)/a)+1)*a:h===0&&c===a-1&&(c=a-2,h=1),this.closed||c>0?o=r[(c-1)%a]:(io.subVectors(r[0],r[1]).add(r[0]),o=io);let p=r[c%a],u=r[(c+1)%a];if(this.closed||c+2<a?l=r[(c+2)%a]:(io.subVectors(r[a-1],r[a-2]).add(r[a-1]),l=io),this.curveType==="centripetal"||this.curveType==="chordal"){let m=this.curveType==="chordal"?.5:.25,g=Math.pow(o.distanceToSquared(p),m),M=Math.pow(p.distanceToSquared(u),m),f=Math.pow(u.distanceToSquared(l),m);M<1e-4&&(M=1),g<1e-4&&(g=M),f<1e-4&&(f=M),jl.initNonuniformCatmullRom(o.x,p.x,u.x,l.x,g,M,f),Yl.initNonuniformCatmullRom(o.y,p.y,u.y,l.y,g,M,f),ql.initNonuniformCatmullRom(o.z,p.z,u.z,l.z,g,M,f)}else this.curveType==="catmullrom"&&(jl.initCatmullRom(o.x,p.x,u.x,l.x,this.tension),Yl.initCatmullRom(o.y,p.y,u.y,l.y,this.tension),ql.initCatmullRom(o.z,p.z,u.z,l.z,this.tension));return i.set(jl.calc(h),Yl.calc(h),ql.calc(h)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(new D().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function ru(n,e,t,i,r){let a=.5*(i-e),s=.5*(r-t),o=n*n;return(2*t-2*i+a+s)*(n*o)+(-3*t+3*i-2*a-s)*o+a*n+t}function $a(n,e,t,i){return(function(r,a){let s=1-r;return s*s*a})(n,e)+(function(r,a){return 2*(1-r)*r*a})(n,t)+(function(r,a){return r*r*a})(n,i)}function es(n,e,t,i,r){return(function(a,s){let o=1-a;return o*o*o*s})(n,e)+(function(a,s){let o=1-a;return 3*o*o*a*s})(n,t)+(function(a,s){return 3*(1-a)*a*a*s})(n,i)+(function(a,s){return a*a*a*s})(n,r)}var Io=class extends qn{constructor(e=new Ee,t=new Ee,i=new Ee,r=new Ee){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new Ee){let i=t,r=this.v0,a=this.v1,s=this.v2,o=this.v3;return i.set(es(e,r.x,a.x,s.x,o.x),es(e,r.y,a.y,s.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ac=class extends qn{constructor(e=new D,t=new D,i=new D,r=new D){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new D){let i=t,r=this.v0,a=this.v1,s=this.v2,o=this.v3;return i.set(es(e,r.x,a.x,s.x,o.x),es(e,r.y,a.y,s.y,o.y),es(e,r.z,a.z,s.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Uo=class extends qn{constructor(e=new Ee,t=new Ee){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Ee){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Ee){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Rc=class extends qn{constructor(e=new D,t=new D){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new D){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new D){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Do=class extends qn{constructor(e=new Ee,t=new Ee,i=new Ee){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new Ee){let i=t,r=this.v0,a=this.v1,s=this.v2;return i.set($a(e,r.x,a.x,s.x),$a(e,r.y,a.y,s.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},No=class extends qn{constructor(e=new D,t=new D,i=new D){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new D){let i=t,r=this.v0,a=this.v1,s=this.v2;return i.set($a(e,r.x,a.x,s.x),$a(e,r.y,a.y,s.y),$a(e,r.z,a.z,s.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Oo=class extends qn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Ee){let i=t,r=this.points,a=(r.length-1)*e,s=Math.floor(a),o=a-s,l=r[s===0?s:s-1],c=r[s],h=r[s>r.length-2?r.length-1:s+1],p=r[s>r.length-3?r.length-1:s+2];return i.set(ru(o,l.x,c.x,h.x,p.x),ru(o,l.y,c.y,h.y,p.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(new Ee().fromArray(r))}return this}},Bo=Object.freeze({__proto__:null,ArcCurve:wc,CatmullRomCurve3:br,CubicBezierCurve:Io,CubicBezierCurve3:Ac,EllipseCurve:os,LineCurve:Uo,LineCurve3:Rc,QuadraticBezierCurve:Do,QuadraticBezierCurve3:No,SplineCurve:Oo}),Cc=class extends qn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Bo[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),r=this.getCurveLengths(),a=0;for(;a<r.length;){if(r[a]>=i){let s=r[a]-i,o=this.curves[a],l=o.getLength(),c=l===0?0:1-s/l;return o.getPointAt(c,t)}a++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,r=this.curves.length;i<r;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let r=0,a=this.curves;r<a.length;r++){let s=a[r],o=s.isEllipseCurve?2*e:s.isLineCurve||s.isLineCurve3?1:s.isSplineCurve?e*s.points.length:e,l=s.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(t.push(h),i=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let r=e.curves[t];this.curves.push(new Bo[r.type]().fromJSON(r))}return this}},ls=class extends Cc{constructor(e){super(),this.type="Path",this.currentPoint=new Ee,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new Uo(this.currentPoint.clone(),new Ee(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,r){let a=new Do(this.currentPoint.clone(),new Ee(e,t),new Ee(i,r));return this.curves.push(a),this.currentPoint.set(i,r),this}bezierCurveTo(e,t,i,r,a,s){let o=new Io(this.currentPoint.clone(),new Ee(e,t),new Ee(i,r),new Ee(a,s));return this.curves.push(o),this.currentPoint.set(a,s),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new Oo(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,r,a,s){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,i,r,a,s),this}absarc(e,t,i,r,a,s){return this.absellipse(e,t,i,i,r,a,s),this}ellipse(e,t,i,r,a,s,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,i,r,a,s,o,l),this}absellipse(e,t,i,r,a,s,o,l){let c=new os(e,t,i,r,a,s,o,l);if(this.curves.length>0){let p=c.getPoint(0);p.equals(this.currentPoint)||this.lineTo(p.x,p.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Fo=class n extends St{constructor(e=[new Ee(0,-.5),new Ee(.5,0),new Ee(0,.5)],t=12,i=0,r=2*Math.PI){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:r},t=Math.floor(t),r=dn(r,0,2*Math.PI);let a=[],s=[],o=[],l=[],c=[],h=1/t,p=new D,u=new Ee,m=new D,g=new D,M=new D,f=0,b=0;for(let v=0;v<=e.length-1;v++)switch(v){case 0:f=e[v+1].x-e[v].x,b=e[v+1].y-e[v].y,m.x=1*b,m.y=-f,m.z=0*b,M.copy(m),m.normalize(),l.push(m.x,m.y,m.z);break;case e.length-1:l.push(M.x,M.y,M.z);break;default:f=e[v+1].x-e[v].x,b=e[v+1].y-e[v].y,m.x=1*b,m.y=-f,m.z=0*b,g.copy(m),m.x+=M.x,m.y+=M.y,m.z+=M.z,m.normalize(),l.push(m.x,m.y,m.z),M.copy(g)}for(let v=0;v<=t;v++){let _=i+v*h*r,R=Math.sin(_),w=Math.cos(_);for(let C=0;C<=e.length-1;C++){p.x=e[C].x*R,p.y=e[C].y,p.z=e[C].x*w,s.push(p.x,p.y,p.z),u.x=v/t,u.y=C/(e.length-1),o.push(u.x,u.y);let N=l[3*C+0]*R,V=l[3*C+1],H=l[3*C+0]*w;c.push(N,V,H)}}for(let v=0;v<t;v++)for(let _=0;_<e.length-1;_++){let R=_+v*e.length,w=R,C=R+e.length,N=R+e.length+1,V=R+1;a.push(w,C,V),a.push(N,V,C)}this.setIndex(a),this.setAttribute("position",new $e(s,3)),this.setAttribute("uv",new $e(o,2)),this.setAttribute("normal",new $e(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.points,e.segments,e.phiStart,e.phiLength)}},Pc=class n extends Fo{constructor(e=1,t=1,i=4,r=8){let a=new ls;a.absarc(0,-t/2,e,1.5*Math.PI,0),a.absarc(0,t/2,e,0,.5*Math.PI),super(a.getPoints(i),r),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:i,radialSegments:r}}static fromJSON(e){return new n(e.radius,e.length,e.capSegments,e.radialSegments)}},Lc=class n extends St{constructor(e=1,t=32,i=0,r=2*Math.PI){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:r},t=Math.max(3,t);let a=[],s=[],o=[],l=[],c=new D,h=new Ee;s.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let p=0,u=3;p<=t;p++,u+=3){let m=i+p/t*r;c.x=e*Math.cos(m),c.y=e*Math.sin(m),s.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(s[u]/e+1)/2,h.y=(s[u+1]/e+1)/2,l.push(h.x,h.y)}for(let p=1;p<=t;p++)a.push(p,p+1,0);this.setIndex(a),this.setAttribute("position",new $e(s,3)),this.setAttribute("normal",new $e(o,3)),this.setAttribute("uv",new $e(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}},zo=class n extends St{constructor(e=1,t=1,i=1,r=32,a=1,s=!1,o=0,l=2*Math.PI){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:r,heightSegments:a,openEnded:s,thetaStart:o,thetaLength:l};let c=this;r=Math.floor(r),a=Math.floor(a);let h=[],p=[],u=[],m=[],g=0,M=[],f=i/2,b=0;function v(_){let R=g,w=new Ee,C=new D,N=0,V=_===!0?e:t,H=_===!0?1:-1;for(let se=1;se<=r;se++)p.push(0,f*H,0),u.push(0,H,0),m.push(.5,.5),g++;let j=g;for(let se=0;se<=r;se++){let k=se/r*l+o,te=Math.cos(k),re=Math.sin(k);C.x=V*re,C.y=f*H,C.z=V*te,p.push(C.x,C.y,C.z),u.push(0,H,0),w.x=.5*te+.5,w.y=.5*re*H+.5,m.push(w.x,w.y),g++}for(let se=0;se<r;se++){let k=R+se,te=j+se;_===!0?h.push(te,te+1,k):h.push(te+1,te,k),N+=3}c.addGroup(b,N,_===!0?1:2),b+=N}(function(){let _=new D,R=new D,w=0,C=(t-e)/i;for(let N=0;N<=a;N++){let V=[],H=N/a,j=H*(t-e)+e;for(let se=0;se<=r;se++){let k=se/r,te=k*l+o,re=Math.sin(te),_e=Math.cos(te);R.x=j*re,R.y=-H*i+f,R.z=j*_e,p.push(R.x,R.y,R.z),_.set(re,C,_e).normalize(),u.push(_.x,_.y,_.z),m.push(k,1-H),V.push(g++)}M.push(V)}for(let N=0;N<r;N++)for(let V=0;V<a;V++){let H=M[V][N],j=M[V+1][N],se=M[V+1][N+1],k=M[V][N+1];h.push(H,j,k),h.push(j,se,k),w+=6}c.addGroup(b,w,0),b+=w})(),s===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(h),this.setAttribute("position",new $e(p,3)),this.setAttribute("normal",new $e(u,3)),this.setAttribute("uv",new $e(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Ic=class n extends zo{constructor(e=1,t=1,i=32,r=1,a=!1,s=0,o=2*Math.PI){super(0,e,t,i,r,a,s,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:r,openEnded:a,thetaStart:s,thetaLength:o}}static fromJSON(e){return new n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Sr=class n extends St{constructor(e=[],t=[],i=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:r};let a=[],s=[];function o(u,m,g,M){let f=M+1,b=[];for(let v=0;v<=f;v++){b[v]=[];let _=u.clone().lerp(g,v/f),R=m.clone().lerp(g,v/f),w=f-v;for(let C=0;C<=w;C++)b[v][C]=C===0&&v===f?_:_.clone().lerp(R,C/w)}for(let v=0;v<f;v++)for(let _=0;_<2*(f-v)-1;_++){let R=Math.floor(_/2);_%2==0?(l(b[v][R+1]),l(b[v+1][R]),l(b[v][R])):(l(b[v][R+1]),l(b[v+1][R+1]),l(b[v+1][R]))}}function l(u){a.push(u.x,u.y,u.z)}function c(u,m){let g=3*u;m.x=e[g+0],m.y=e[g+1],m.z=e[g+2]}function h(u,m,g,M){M<0&&u.x===1&&(s[m]=u.x-1),g.x===0&&g.z===0&&(s[m]=M/2/Math.PI+.5)}function p(u){return Math.atan2(u.z,-u.x)}(function(u){let m=new D,g=new D,M=new D;for(let f=0;f<t.length;f+=3)c(t[f+0],m),c(t[f+1],g),c(t[f+2],M),o(m,g,M,u)})(r),(function(u){let m=new D;for(let g=0;g<a.length;g+=3)m.x=a[g+0],m.y=a[g+1],m.z=a[g+2],m.normalize().multiplyScalar(u),a[g+0]=m.x,a[g+1]=m.y,a[g+2]=m.z})(i),(function(){let u=new D;for(let g=0;g<a.length;g+=3){u.x=a[g+0],u.y=a[g+1],u.z=a[g+2];let M=p(u)/2/Math.PI+.5,f=(m=u,Math.atan2(-m.y,Math.sqrt(m.x*m.x+m.z*m.z))/Math.PI+.5);s.push(M,1-f)}var m;(function(){let g=new D,M=new D,f=new D,b=new D,v=new Ee,_=new Ee,R=new Ee;for(let w=0,C=0;w<a.length;w+=9,C+=6){g.set(a[w+0],a[w+1],a[w+2]),M.set(a[w+3],a[w+4],a[w+5]),f.set(a[w+6],a[w+7],a[w+8]),v.set(s[C+0],s[C+1]),_.set(s[C+2],s[C+3]),R.set(s[C+4],s[C+5]),b.copy(g).add(M).add(f).divideScalar(3);let N=p(b);h(v,C+0,g,N),h(_,C+2,M,N),h(R,C+4,f,N)}})(),(function(){for(let g=0;g<s.length;g+=6){let M=s[g+0],f=s[g+2],b=s[g+4],v=Math.max(M,f,b),_=Math.min(M,f,b);v>.9&&_<.1&&(M<.2&&(s[g+0]+=1),f<.2&&(s[g+2]+=1),b<.2&&(s[g+4]+=1))}})()})(),this.setAttribute("position",new $e(a,3)),this.setAttribute("normal",new $e(a.slice(),3)),this.setAttribute("uv",new $e(s,2)),r===0?this.computeVertexNormals():this.normalizeNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.details)}},Uc=class n extends Sr{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,r=1/i;super([-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-r,-i,0,-r,i,0,r,-i,0,r,i,-r,-i,0,-r,i,0,r,-i,0,r,i,0,-i,0,-r,i,0,-r,-i,0,r,i,0,r],[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9],e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},ro=new D,ao=new D,Zl=new D,so=new Ki,Dc=class extends St{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let r=Math.pow(10,4),a=Math.cos(ra*t),s=e.getIndex(),o=e.getAttribute("position"),l=s?s.count:o.count,c=[0,0,0],h=["a","b","c"],p=new Array(3),u={},m=[];for(let g=0;g<l;g+=3){s?(c[0]=s.getX(g),c[1]=s.getX(g+1),c[2]=s.getX(g+2)):(c[0]=g,c[1]=g+1,c[2]=g+2);let{a:M,b:f,c:b}=so;if(M.fromBufferAttribute(o,c[0]),f.fromBufferAttribute(o,c[1]),b.fromBufferAttribute(o,c[2]),so.getNormal(Zl),p[0]=`${Math.round(M.x*r)},${Math.round(M.y*r)},${Math.round(M.z*r)}`,p[1]=`${Math.round(f.x*r)},${Math.round(f.y*r)},${Math.round(f.z*r)}`,p[2]=`${Math.round(b.x*r)},${Math.round(b.y*r)},${Math.round(b.z*r)}`,p[0]!==p[1]&&p[1]!==p[2]&&p[2]!==p[0])for(let v=0;v<3;v++){let _=(v+1)%3,R=p[v],w=p[_],C=so[h[v]],N=so[h[_]],V=`${R}_${w}`,H=`${w}_${R}`;H in u&&u[H]?(Zl.dot(u[H].normal)<=a&&(m.push(C.x,C.y,C.z),m.push(N.x,N.y,N.z)),u[H]=null):V in u||(u[V]={index0:c[v],index1:c[_],normal:Zl.clone()})}}for(let g in u)if(u[g]){let{index0:M,index1:f}=u[g];ro.fromBufferAttribute(o,M),ao.fromBufferAttribute(o,f),m.push(ro.x,ro.y,ro.z),m.push(ao.x,ao.y,ao.z)}this.setAttribute("position",new $e(m,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},Ho=class extends ls{constructor(e){super(e),this.uuid=_i(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,r=this.holes.length;i<r;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let r=e.holes[t];this.holes.push(new ls().fromJSON(r))}return this}},om=function(n,e,t=2){let i=e&&e.length,r=i?e[0]*t:n.length,a=au(n,0,r,t,!0),s=[];if(!a||a.next===a.prev)return s;let o,l,c,h,p,u,m;if(i&&(a=(function(g,M,f,b){let v=[],_,R,w,C,N;for(_=0,R=M.length;_<R;_++)w=M[_]*b,C=_<R-1?M[_+1]*b:g.length,N=au(g,w,C,b,!1),N===N.next&&(N.steiner=!0),v.push(mm(N));for(v.sort(um),_=0;_<v.length;_++)f=pm(v[_],f);return f})(n,e,a,t)),n.length>80*t){o=c=n[0],l=h=n[1];for(let g=t;g<r;g+=t)p=n[g],u=n[g+1],p<o&&(o=p),u<l&&(l=u),p>c&&(c=p),u>h&&(h=u);m=Math.max(c-o,h-l),m=m!==0?32767/m:0}return cs(a,s,t,o,l,m,0),s};function au(n,e,t,i,r){let a,s;if(r===(function(o,l,c,h){let p=0;for(let u=l,m=c-h;u<c;u+=h)p+=(o[m]-o[u])*(o[u+1]+o[m+1]),m=u;return p})(n,e,t,i)>0)for(a=e;a<t;a+=i)s=su(a,n[a],n[a+1],s);else for(a=t-i;a>=e;a-=i)s=su(a,n[a],n[a+1],s);return s&&jo(s,s.next)&&(ds(s),s=s.next),s}function Er(n,e){if(!n)return n;e||(e=n);let t,i=n;do if(t=!1,i.steiner||!jo(i,i.next)&&Wt(i.prev,i,i.next)!==0)i=i.next;else{if(ds(i),i=e=i.prev,i===i.next)break;t=!0}while(t||i!==e);return e}function cs(n,e,t,i,r,a,s){if(!n)return;!s&&a&&(function(h,p,u,m){let g=h;do g.z===0&&(g.z=Nc(g.x,g.y,p,u,m)),g.prevZ=g.prev,g.nextZ=g.next,g=g.next;while(g!==h);g.prevZ.nextZ=null,g.prevZ=null,(function(M){let f,b,v,_,R,w,C,N,V=1;do{for(b=M,M=null,R=null,w=0;b;){for(w++,v=b,C=0,f=0;f<V&&(C++,v=v.nextZ,v);f++);for(N=V;C>0||N>0&&v;)C!==0&&(N===0||!v||b.z<=v.z)?(_=b,b=b.nextZ,C--):(_=v,v=v.nextZ,N--),R?R.nextZ=_:M=_,_.prevZ=R,R=_;b=v}R.nextZ=null,V*=2}while(w>1)})(g)})(n,i,r,a);let o,l,c=n;for(;n.prev!==n.next;)if(o=n.prev,l=n.next,a?cm(n,i,r,a):lm(n))e.push(o.i/t|0),e.push(n.i/t|0),e.push(l.i/t|0),ds(n),n=l.next,c=l.next;else if((n=l)===c){s?s===1?cs(n=hm(Er(n),e,t),e,t,i,r,a,2):s===2&&dm(n,e,t,i,r,a):cs(Er(n),e,t,i,r,a,1);break}}function lm(n){let e=n.prev,t=n,i=n.next;if(Wt(e,t,i)>=0)return!1;let r=e.x,a=t.x,s=i.x,o=e.y,l=t.y,c=i.y,h=r<a?r<s?r:s:a<s?a:s,p=o<l?o<c?o:c:l<c?l:c,u=r>a?r>s?r:s:a>s?a:s,m=o>l?o>c?o:c:l>c?l:c,g=i.next;for(;g!==e;){if(g.x>=h&&g.x<=u&&g.y>=p&&g.y<=m&&ia(r,o,a,l,s,c,g.x,g.y)&&Wt(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function cm(n,e,t,i){let r=n.prev,a=n,s=n.next;if(Wt(r,a,s)>=0)return!1;let o=r.x,l=a.x,c=s.x,h=r.y,p=a.y,u=s.y,m=o<l?o<c?o:c:l<c?l:c,g=h<p?h<u?h:u:p<u?p:u,M=o>l?o>c?o:c:l>c?l:c,f=h>p?h>u?h:u:p>u?p:u,b=Nc(m,g,e,t,i),v=Nc(M,f,e,t,i),_=n.prevZ,R=n.nextZ;for(;_&&_.z>=b&&R&&R.z<=v;){if(_.x>=m&&_.x<=M&&_.y>=g&&_.y<=f&&_!==r&&_!==s&&ia(o,h,l,p,c,u,_.x,_.y)&&Wt(_.prev,_,_.next)>=0||(_=_.prevZ,R.x>=m&&R.x<=M&&R.y>=g&&R.y<=f&&R!==r&&R!==s&&ia(o,h,l,p,c,u,R.x,R.y)&&Wt(R.prev,R,R.next)>=0))return!1;R=R.nextZ}for(;_&&_.z>=b;){if(_.x>=m&&_.x<=M&&_.y>=g&&_.y<=f&&_!==r&&_!==s&&ia(o,h,l,p,c,u,_.x,_.y)&&Wt(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;R&&R.z<=v;){if(R.x>=m&&R.x<=M&&R.y>=g&&R.y<=f&&R!==r&&R!==s&&ia(o,h,l,p,c,u,R.x,R.y)&&Wt(R.prev,R,R.next)>=0)return!1;R=R.nextZ}return!0}function hm(n,e,t){let i=n;do{let r=i.prev,a=i.next.next;!jo(r,a)&&Ou(r,i,i.next,a)&&hs(r,a)&&hs(a,r)&&(e.push(r.i/t|0),e.push(i.i/t|0),e.push(a.i/t|0),ds(i),ds(i.next),i=n=a),i=i.next}while(i!==n);return Er(i)}function dm(n,e,t,i,r,a){let s=n;do{let o=s.next.next;for(;o!==s.prev;){if(s.i!==o.i&&gm(s,o)){let l=Bu(s,o);return s=Er(s,s.next),l=Er(l,l.next),cs(s,e,t,i,r,a,0),void cs(l,e,t,i,r,a,0)}o=o.next}s=s.next}while(s!==n)}function um(n,e){return n.x-e.x}function pm(n,e){let t=(function(r,a){let s,o=a,l=-1/0,c=r.x,h=r.y;do{if(h<=o.y&&h>=o.next.y&&o.next.y!==o.y){let f=o.x+(h-o.y)*(o.next.x-o.x)/(o.next.y-o.y);if(f<=c&&f>l&&(l=f,s=o.x<o.next.x?o:o.next,f===c))return s}o=o.next}while(o!==a);if(!s)return null;let p=s,u=s.x,m=s.y,g,M=1/0;o=s;do c>=o.x&&o.x>=u&&c!==o.x&&ia(h<m?c:l,h,u,m,h<m?l:c,h,o.x,o.y)&&(g=Math.abs(h-o.y)/(c-o.x),hs(o,r)&&(g<M||g===M&&(o.x>s.x||o.x===s.x&&fm(s,o)))&&(s=o,M=g)),o=o.next;while(o!==p);return s})(n,e);if(!t)return e;let i=Bu(t,n);return Er(i,i.next),Er(t,t.next)}function fm(n,e){return Wt(n.prev,n,e.prev)<0&&Wt(e.next,n,n.next)<0}function Nc(n,e,t,i,r){return(n=1431655765&((n=858993459&((n=252645135&((n=16711935&((n=(n-t)*r|0)|n<<8))|n<<4))|n<<2))|n<<1))|(e=1431655765&((e=858993459&((e=252645135&((e=16711935&((e=(e-i)*r|0)|e<<8))|e<<4))|e<<2))|e<<1))<<1}function mm(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function ia(n,e,t,i,r,a,s,o){return(r-s)*(e-o)>=(n-s)*(a-o)&&(n-s)*(i-o)>=(t-s)*(e-o)&&(t-s)*(a-o)>=(r-s)*(i-o)}function gm(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!(function(t,i){let r=t;do{if(r.i!==t.i&&r.next.i!==t.i&&r.i!==i.i&&r.next.i!==i.i&&Ou(r,r.next,t,i))return!0;r=r.next}while(r!==t);return!1})(n,e)&&(hs(n,e)&&hs(e,n)&&(function(t,i){let r=t,a=!1,s=(t.x+i.x)/2,o=(t.y+i.y)/2;do r.y>o!=r.next.y>o&&r.next.y!==r.y&&s<(r.next.x-r.x)*(o-r.y)/(r.next.y-r.y)+r.x&&(a=!a),r=r.next;while(r!==t);return a})(n,e)&&(Wt(n.prev,n,e.prev)||Wt(n,e.prev,e))||jo(n,e)&&Wt(n.prev,n,n.next)>0&&Wt(e.prev,e,e.next)>0)}function Wt(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function jo(n,e){return n.x===e.x&&n.y===e.y}function Ou(n,e,t,i){let r=lo(Wt(n,e,t)),a=lo(Wt(n,e,i)),s=lo(Wt(t,i,n)),o=lo(Wt(t,i,e));return r!==a&&s!==o||!(r!==0||!oo(n,t,e))||!(a!==0||!oo(n,i,e))||!(s!==0||!oo(t,n,i))||!(o!==0||!oo(t,e,i))}function oo(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function lo(n){return n>0?1:n<0?-1:0}function hs(n,e){return Wt(n.prev,n,n.next)<0?Wt(n,e,n.next)>=0&&Wt(n,n.prev,e)>=0:Wt(n,e,n.prev)<0||Wt(n,n.next,e)<0}function Bu(n,e){let t=new Oc(n.i,n.x,n.y),i=new Oc(e.i,e.x,e.y),r=n.next,a=e.prev;return n.next=e,e.prev=n,t.next=r,r.prev=t,i.next=t,t.prev=i,a.next=i,i.prev=a,i}function su(n,e,t,i){let r=new Oc(n,e,t);return i?(r.next=i.next,r.prev=i,i.next.prev=r,i.next=r):(r.prev=r,r.next=r),r}function ds(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Oc(n,e,t){this.i=n,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}var $i=class n{static area(e){let t=e.length,i=0;for(let r=t-1,a=0;a<t;r=a++)i+=e[r].x*e[a].y-e[a].x*e[r].y;return .5*i}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],r=[],a=[];ou(e),lu(i,e);let s=e.length;t.forEach(ou);for(let l=0;l<t.length;l++)r.push(s),s+=t[l].length,lu(i,t[l]);let o=om(i,r);for(let l=0;l<o.length;l+=3)a.push(o.slice(l,l+3));return a}};function ou(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function lu(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}var Bc=class n extends St{constructor(e=new Ho([new Ee(.5,.5),new Ee(-.5,.5),new Ee(-.5,-.5),new Ee(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,r=[],a=[];for(let o=0,l=e.length;o<l;o++)s(e[o]);function s(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,p=t.depth!==void 0?t.depth:1,u=t.bevelEnabled===void 0||t.bevelEnabled,m=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:m-.1,M=t.bevelOffset!==void 0?t.bevelOffset:0,f=t.bevelSegments!==void 0?t.bevelSegments:3,b=t.extrudePath,v=t.UVGenerator!==void 0?t.UVGenerator:vm,_,R,w,C,N,V=!1;b&&(_=b.getSpacedPoints(h),V=!0,u=!1,R=b.computeFrenetFrames(h,!1),w=new D,C=new D,N=new D),u||(f=0,m=0,g=0,M=0);let H=o.extractPoints(c),j=H.shape,se=H.holes;if(!$i.isClockWise(j)){j=j.reverse();for(let X=0,q=se.length;X<q;X++){let ne=se[X];$i.isClockWise(ne)&&(se[X]=ne.reverse())}}let k=$i.triangulateShape(j,se),te=j;for(let X=0,q=se.length;X<q;X++){let ne=se[X];j=j.concat(ne)}function re(X,q,ne){return q||console.error("THREE.ExtrudeGeometry: vec does not exist"),X.clone().addScaledVector(q,ne)}let _e=j.length,Pe=k.length;function ce(X,q,ne){let ge,ve,A,oe=X.x-q.x,Q=X.y-q.y,Z=ne.x-X.x,fe=ne.y-X.y,Re=oe*oe+Q*Q,Ue=oe*fe-Q*Z;if(Math.abs(Ue)>Number.EPSILON){let Ge=Math.sqrt(Re),Je=Math.sqrt(Z*Z+fe*fe),Ve=q.x-Q/Ge,We=q.y+oe/Ge,ct=((ne.x-fe/Je-Ve)*fe-(ne.y+Z/Je-We)*Z)/(oe*fe-Q*Z);ge=Ve+oe*ct-X.x,ve=We+Q*ct-X.y;let qt=ge*ge+ve*ve;if(qt<=2)return new Ee(ge,ve);A=Math.sqrt(qt/2)}else{let Ge=!1;oe>Number.EPSILON?Z>Number.EPSILON&&(Ge=!0):oe<-Number.EPSILON?Z<-Number.EPSILON&&(Ge=!0):Math.sign(Q)===Math.sign(fe)&&(Ge=!0),Ge?(ge=-Q,ve=oe,A=Math.sqrt(Re)):(ge=oe,ve=Q,A=Math.sqrt(Re/2))}return new Ee(ge/A,ve/A)}let he=[];for(let X=0,q=te.length,ne=q-1,ge=X+1;X<q;X++,ne++,ge++)ne===q&&(ne=0),ge===q&&(ge=0),he[X]=ce(te[X],te[ne],te[ge]);let me=[],J,K=he.concat();for(let X=0,q=se.length;X<q;X++){let ne=se[X];J=[];for(let ge=0,ve=ne.length,A=ve-1,oe=ge+1;ge<ve;ge++,A++,oe++)A===ve&&(A=0),oe===ve&&(oe=0),J[ge]=ce(ne[ge],ne[A],ne[oe]);me.push(J),K=K.concat(J)}for(let X=0;X<f;X++){let q=X/f,ne=m*Math.cos(q*Math.PI/2),ge=g*Math.sin(q*Math.PI/2)+M;for(let ve=0,A=te.length;ve<A;ve++){let oe=re(te[ve],he[ve],ge);P(oe.x,oe.y,-ne)}for(let ve=0,A=se.length;ve<A;ve++){let oe=se[ve];J=me[ve];for(let Q=0,Z=oe.length;Q<Z;Q++){let fe=re(oe[Q],J[Q],ge);P(fe.x,fe.y,-ne)}}}let Se=g+M;for(let X=0;X<_e;X++){let q=u?re(j[X],K[X],Se):j[X];V?(C.copy(R.normals[0]).multiplyScalar(q.x),w.copy(R.binormals[0]).multiplyScalar(q.y),N.copy(_[0]).add(C).add(w),P(N.x,N.y,N.z)):P(q.x,q.y,0)}for(let X=1;X<=h;X++)for(let q=0;q<_e;q++){let ne=u?re(j[q],K[q],Se):j[q];V?(C.copy(R.normals[X]).multiplyScalar(ne.x),w.copy(R.binormals[X]).multiplyScalar(ne.y),N.copy(_[X]).add(C).add(w),P(N.x,N.y,N.z)):P(ne.x,ne.y,p/h*X)}for(let X=f-1;X>=0;X--){let q=X/f,ne=m*Math.cos(q*Math.PI/2),ge=g*Math.sin(q*Math.PI/2)+M;for(let ve=0,A=te.length;ve<A;ve++){let oe=re(te[ve],he[ve],ge);P(oe.x,oe.y,p+ne)}for(let ve=0,A=se.length;ve<A;ve++){let oe=se[ve];J=me[ve];for(let Q=0,Z=oe.length;Q<Z;Q++){let fe=re(oe[Q],J[Q],ge);V?P(fe.x,fe.y+_[h-1].y,_[h-1].x+ne):P(fe.x,fe.y,p+ne)}}}function L(X,q){let ne=X.length;for(;--ne>=0;){let ge=ne,ve=ne-1;ve<0&&(ve=X.length-1);for(let A=0,oe=h+2*f;A<oe;A++){let Q=_e*A,Z=_e*(A+1);de(q+ge+Q,q+ve+Q,q+ve+Z,q+ge+Z)}}}function P(X,q,ne){l.push(X),l.push(q),l.push(ne)}function $(X,q,ne){W(X),W(q),W(ne);let ge=r.length/3,ve=v.generateTopUV(i,r,ge-3,ge-2,ge-1);ie(ve[0]),ie(ve[1]),ie(ve[2])}function de(X,q,ne,ge){W(X),W(q),W(ge),W(q),W(ne),W(ge);let ve=r.length/3,A=v.generateSideWallUV(i,r,ve-6,ve-3,ve-2,ve-1);ie(A[0]),ie(A[1]),ie(A[3]),ie(A[1]),ie(A[2]),ie(A[3])}function W(X){r.push(l[3*X+0]),r.push(l[3*X+1]),r.push(l[3*X+2])}function ie(X){a.push(X.x),a.push(X.y)}(function(){let X=r.length/3;if(u){let q=0,ne=_e*q;for(let ge=0;ge<Pe;ge++){let ve=k[ge];$(ve[2]+ne,ve[1]+ne,ve[0]+ne)}q=h+2*f,ne=_e*q;for(let ge=0;ge<Pe;ge++){let ve=k[ge];$(ve[0]+ne,ve[1]+ne,ve[2]+ne)}}else{for(let q=0;q<Pe;q++){let ne=k[q];$(ne[2],ne[1],ne[0])}for(let q=0;q<Pe;q++){let ne=k[q];$(ne[0]+_e*h,ne[1]+_e*h,ne[2]+_e*h)}}i.addGroup(X,r.length/3-X,0)})(),(function(){let X=r.length/3,q=0;L(te,q),q+=te.length;for(let ne=0,ge=se.length;ne<ge;ne++){let ve=se[ne];L(ve,q),q+=ve.length}i.addGroup(X,r.length/3-X,1)})()}this.setAttribute("position",new $e(r,3)),this.setAttribute("uv",new $e(a,2)),this.computeVertexNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return(function(t,i,r){if(r.shapes=[],Array.isArray(t))for(let a=0,s=t.length;a<s;a++){let o=t[a];r.shapes.push(o.uuid)}else r.shapes.push(t.uuid);return r.options=Object.assign({},i),i.extrudePath!==void 0&&(r.options.extrudePath=i.extrudePath.toJSON()),r})(this.parameters.shapes,this.parameters.options,e)}static fromJSON(e,t){let i=[];for(let a=0,s=e.shapes.length;a<s;a++){let o=t[e.shapes[a]];i.push(o)}let r=e.options.extrudePath;return r!==void 0&&(e.options.extrudePath=new Bo[r.type]().fromJSON(r)),new n(i,e.options)}},vm={generateTopUV:function(n,e,t,i,r){let a=e[3*t],s=e[3*t+1],o=e[3*i],l=e[3*i+1],c=e[3*r],h=e[3*r+1];return[new Ee(a,s),new Ee(o,l),new Ee(c,h)]},generateSideWallUV:function(n,e,t,i,r,a){let s=e[3*t],o=e[3*t+1],l=e[3*t+2],c=e[3*i],h=e[3*i+1],p=e[3*i+2],u=e[3*r],m=e[3*r+1],g=e[3*r+2],M=e[3*a],f=e[3*a+1],b=e[3*a+2];return Math.abs(o-h)<Math.abs(s-c)?[new Ee(s,1-l),new Ee(c,1-p),new Ee(u,1-g),new Ee(M,1-b)]:[new Ee(o,1-l),new Ee(h,1-p),new Ee(m,1-g),new Ee(f,1-b)]}},us=class n extends Sr{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2;super([-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},Fc=class n extends Sr{constructor(e=1,t=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},Ma=class n extends St{constructor(e=.5,t=1,i=32,r=1,a=0,s=2*Math.PI){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:r,thetaStart:a,thetaLength:s},i=Math.max(3,i);let o=[],l=[],c=[],h=[],p=e,u=(t-e)/(r=Math.max(1,r)),m=new D,g=new Ee;for(let M=0;M<=r;M++){for(let f=0;f<=i;f++){let b=a+f/i*s;m.x=p*Math.cos(b),m.y=p*Math.sin(b),l.push(m.x,m.y,m.z),c.push(0,0,1),g.x=(m.x/t+1)/2,g.y=(m.y/t+1)/2,h.push(g.x,g.y)}p+=u}for(let M=0;M<r;M++){let f=M*(i+1);for(let b=0;b<i;b++){let v=b+f,_=v,R=v+i+1,w=v+i+2,C=v+1;o.push(_,R,C),o.push(R,w,C)}}this.setIndex(o),this.setAttribute("position",new $e(l,3)),this.setAttribute("normal",new $e(c,3)),this.setAttribute("uv",new $e(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},zc=class n extends St{constructor(e=new Ho([new Ee(0,.5),new Ee(-.5,-.5),new Ee(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let i=[],r=[],a=[],s=[],o=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(o,l,h),o+=l,l=0;function c(h){let p=r.length/3,u=h.extractPoints(t),m=u.shape,g=u.holes;$i.isClockWise(m)===!1&&(m=m.reverse());for(let f=0,b=g.length;f<b;f++){let v=g[f];$i.isClockWise(v)===!0&&(g[f]=v.reverse())}let M=$i.triangulateShape(m,g);for(let f=0,b=g.length;f<b;f++){let v=g[f];m=m.concat(v)}for(let f=0,b=m.length;f<b;f++){let v=m[f];r.push(v.x,v.y,0),a.push(0,0,1),s.push(v.x,v.y)}for(let f=0,b=M.length;f<b;f++){let v=M[f],_=v[0]+p,R=v[1]+p,w=v[2]+p;i.push(_,R,w),l+=3}}this.setIndex(i),this.setAttribute("position",new $e(r,3)),this.setAttribute("normal",new $e(a,3)),this.setAttribute("uv",new $e(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return(function(t,i){if(i.shapes=[],Array.isArray(t))for(let r=0,a=t.length;r<a;r++){let s=t[r];i.shapes.push(s.uuid)}else i.shapes.push(t.uuid);return i})(this.parameters.shapes,e)}static fromJSON(e,t){let i=[];for(let r=0,a=e.shapes.length;r<a;r++){let s=t[e.shapes[r]];i.push(s)}return new n(i,e.curveSegments)}},Hc=class n extends St{constructor(e=1,t=32,i=16,r=0,a=2*Math.PI,s=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:r,phiLength:a,thetaStart:s,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(s+o,Math.PI),c=0,h=[],p=new D,u=new D,m=[],g=[],M=[],f=[];for(let b=0;b<=i;b++){let v=[],_=b/i,R=0;b===0&&s===0?R=.5/t:b===i&&l===Math.PI&&(R=-.5/t);for(let w=0;w<=t;w++){let C=w/t;p.x=-e*Math.cos(r+C*a)*Math.sin(s+_*o),p.y=e*Math.cos(s+_*o),p.z=e*Math.sin(r+C*a)*Math.sin(s+_*o),g.push(p.x,p.y,p.z),u.copy(p).normalize(),M.push(u.x,u.y,u.z),f.push(C+R,1-_),v.push(c++)}h.push(v)}for(let b=0;b<i;b++)for(let v=0;v<t;v++){let _=h[b][v+1],R=h[b][v],w=h[b+1][v],C=h[b+1][v+1];(b!==0||s>0)&&m.push(_,R,C),(b!==i-1||l<Math.PI)&&m.push(R,w,C)}this.setIndex(m),this.setAttribute("position",new $e(g,3)),this.setAttribute("normal",new $e(M,3)),this.setAttribute("uv",new $e(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},kc=class n extends Sr{constructor(e=1,t=0){super([1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],[2,1,0,0,3,2,1,3,0,2,3,1],e,t),this.type="TetrahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},Gc=class n extends St{constructor(e=1,t=.4,i=12,r=48,a=2*Math.PI){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:r,arc:a},i=Math.floor(i),r=Math.floor(r);let s=[],o=[],l=[],c=[],h=new D,p=new D,u=new D;for(let m=0;m<=i;m++)for(let g=0;g<=r;g++){let M=g/r*a,f=m/i*Math.PI*2;p.x=(e+t*Math.cos(f))*Math.cos(M),p.y=(e+t*Math.cos(f))*Math.sin(M),p.z=t*Math.sin(f),o.push(p.x,p.y,p.z),h.x=e*Math.cos(M),h.y=e*Math.sin(M),u.subVectors(p,h).normalize(),l.push(u.x,u.y,u.z),c.push(g/r),c.push(m/i)}for(let m=1;m<=i;m++)for(let g=1;g<=r;g++){let M=(r+1)*m+g-1,f=(r+1)*(m-1)+g-1,b=(r+1)*(m-1)+g,v=(r+1)*m+g;s.push(M,f,v),s.push(f,b,v)}this.setIndex(s),this.setAttribute("position",new $e(o,3)),this.setAttribute("normal",new $e(l,3)),this.setAttribute("uv",new $e(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}},Vc=class n extends St{constructor(e=1,t=.4,i=64,r=8,a=2,s=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:e,tube:t,tubularSegments:i,radialSegments:r,p:a,q:s},i=Math.floor(i),r=Math.floor(r);let o=[],l=[],c=[],h=[],p=new D,u=new D,m=new D,g=new D,M=new D,f=new D,b=new D;for(let _=0;_<=i;++_){let R=_/i*a*Math.PI*2;v(R,a,s,e,m),v(R+.01,a,s,e,g),f.subVectors(g,m),b.addVectors(g,m),M.crossVectors(f,b),b.crossVectors(M,f),M.normalize(),b.normalize();for(let w=0;w<=r;++w){let C=w/r*Math.PI*2,N=-t*Math.cos(C),V=t*Math.sin(C);p.x=m.x+(N*b.x+V*M.x),p.y=m.y+(N*b.y+V*M.y),p.z=m.z+(N*b.z+V*M.z),l.push(p.x,p.y,p.z),u.subVectors(p,m).normalize(),c.push(u.x,u.y,u.z),h.push(_/i),h.push(w/r)}}for(let _=1;_<=i;_++)for(let R=1;R<=r;R++){let w=(r+1)*(_-1)+(R-1),C=(r+1)*_+(R-1),N=(r+1)*_+R,V=(r+1)*(_-1)+R;o.push(w,C,V),o.push(C,N,V)}function v(_,R,w,C,N){let V=Math.cos(_),H=Math.sin(_),j=w/R*_,se=Math.cos(j);N.x=C*(2+se)*.5*V,N.y=C*(2+se)*H*.5,N.z=C*Math.sin(j)*.5}this.setIndex(o),this.setAttribute("position",new $e(l,3)),this.setAttribute("normal",new $e(c,3)),this.setAttribute("uv",new $e(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.tubularSegments,e.radialSegments,e.p,e.q)}},xa=class n extends St{constructor(e=new No(new D(-1,-1,0),new D(-1,1,0),new D(1,1,0)),t=64,i=1,r=8,a=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:r,closed:a};let s=e.computeFrenetFrames(t,a);this.tangents=s.tangents,this.normals=s.normals,this.binormals=s.binormals;let o=new D,l=new D,c=new Ee,h=new D,p=[],u=[],m=[],g=[];function M(f){h=e.getPointAt(f/t,h);let b=s.normals[f],v=s.binormals[f];for(let _=0;_<=r;_++){let R=_/r*Math.PI*2,w=Math.sin(R),C=-Math.cos(R);l.x=C*b.x+w*v.x,l.y=C*b.y+w*v.y,l.z=C*b.z+w*v.z,l.normalize(),u.push(l.x,l.y,l.z),o.x=h.x+i*l.x,o.y=h.y+i*l.y,o.z=h.z+i*l.z,p.push(o.x,o.y,o.z)}}(function(){for(let f=0;f<t;f++)M(f);M(a===!1?t:0),(function(){for(let f=0;f<=t;f++)for(let b=0;b<=r;b++)c.x=f/t,c.y=b/r,m.push(c.x,c.y)})(),(function(){for(let f=1;f<=t;f++)for(let b=1;b<=r;b++){let v=(r+1)*(f-1)+(b-1),_=(r+1)*f+(b-1),R=(r+1)*f+b,w=(r+1)*(f-1)+b;g.push(v,_,w),g.push(_,R,w)}})()})(),this.setIndex(g),this.setAttribute("position",new $e(p,3)),this.setAttribute("normal",new $e(u,3)),this.setAttribute("uv",new $e(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new n(new Bo[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}},Wc=class extends St{constructor(e=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:e},e!==null){let t=[],i=new Set,r=new D,a=new D;if(e.index!==null){let s=e.attributes.position,o=e.index,l=e.groups;l.length===0&&(l=[{start:0,count:o.count,materialIndex:0}]);for(let c=0,h=l.length;c<h;++c){let p=l[c],u=p.start;for(let m=u,g=u+p.count;m<g;m+=3)for(let M=0;M<3;M++){let f=o.getX(m+M),b=o.getX(m+(M+1)%3);r.fromBufferAttribute(s,f),a.fromBufferAttribute(s,b),cu(r,a,i)===!0&&(t.push(r.x,r.y,r.z),t.push(a.x,a.y,a.z))}}}else{let s=e.attributes.position;for(let o=0,l=s.count/3;o<l;o++)for(let c=0;c<3;c++){let h=3*o+c,p=3*o+(c+1)%3;r.fromBufferAttribute(s,h),a.fromBufferAttribute(s,p),cu(r,a,i)===!0&&(t.push(r.x,r.y,r.z),t.push(a.x,a.y,a.z))}}this.setAttribute("position",new $e(t,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};function cu(n,e,t){let i=`${n.x},${n.y},${n.z}-${e.x},${e.y},${e.z}`,r=`${e.x},${e.y},${e.z}-${n.x},${n.y},${n.z}`;return t.has(i)!==!0&&t.has(r)!==!0&&(t.add(i),t.add(r),!0)}var w0=Object.freeze({__proto__:null,BoxGeometry:Gn,CapsuleGeometry:Pc,CircleGeometry:Lc,ConeGeometry:Ic,CylinderGeometry:zo,DodecahedronGeometry:Uc,EdgesGeometry:Dc,ExtrudeGeometry:Bc,IcosahedronGeometry:us,LatheGeometry:Fo,OctahedronGeometry:Fc,PlaneGeometry:Yn,PolyhedronGeometry:Sr,RingGeometry:Ma,ShapeGeometry:zc,SphereGeometry:Hc,TetrahedronGeometry:kc,TorusGeometry:Gc,TorusKnotGeometry:Vc,TubeGeometry:xa,WireframeGeometry:Wc});var Fi=class extends Mi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new qe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new qe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new Ee(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};function co(n,e,t){return!n||!t&&n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function ym(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var ba=class{constructor(e,t,i,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,r=t[i],a=t[i-1];t:{e:{let s;n:{i:if(!(e<r)){for(let o=i+2;;){if(r===void 0){if(e<a)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(a=r,r=t[++i],e<r)break e}s=t.length;break n}if(e>=a)break t;{let o=t[1];e<o&&(i=2,a=o);for(let l=i-2;;){if(a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(r=a,a=t[--i-1],e>=a)break e}s=i,i=0}}for(;i<s;){let o=i+s>>>1;e<t[o]?s=o:i=o+1}if(r=t[i],a=t[i-1],a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,a,r)}return this.interpolate_(i,a,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,r=this.valueSize,a=e*r;for(let s=0;s!==r;++s)t[s]=i[a+s];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Xc=class extends ba{constructor(e,t,i,r){super(e,t,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ad,endingEnd:ad}}intervalChanged_(e,t,i){let r=this.parameterPositions,a=e-2,s=e+1,o=r[a],l=r[s];if(o===void 0)switch(this.getSettings_().endingStart){case sd:a=e,o=2*t-i;break;case od:a=r.length-2,o=t+r[a]-r[a+1];break;default:a=e,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case sd:s=e,l=2*i-t;break;case od:s=1,l=i+r[1]-r[0];break;default:s=e-1,l=t}let c=.5*(i-t),h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-i),this._offsetPrev=a*h,this._offsetNext=s*h}interpolate_(e,t,i,r){let a=this.resultBuffer,s=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,p=this._offsetNext,u=this._weightPrev,m=this._weightNext,g=(i-t)/(r-t),M=g*g,f=M*g,b=-u*f+2*u*M-u*g,v=(1+u)*f+(-1.5-2*u)*M+(-.5+u)*g+1,_=(-1-m)*f+(1.5+m)*M+.5*g,R=m*f-m*M;for(let w=0;w!==o;++w)a[w]=b*s[h+w]+v*s[c+w]+_*s[l+w]+R*s[p+w];return a}},jc=class extends ba{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let a=this.resultBuffer,s=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(i-t)/(r-t),p=1-h;for(let u=0;u!==o;++u)a[u]=s[c+u]*p+s[l+u]*h;return a}},Yc=class extends ba{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e){return this.copySampleValue_(e-1)}},ri=class{constructor(e,t,i,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=co(t,this.TimeBufferType),this.values=co(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:co(e.times,Array),values:co(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(i.interpolation=r)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Yc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new jc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Xc(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case ho:t=this.InterpolantFactoryMethodDiscrete;break;case uo:t=this.InterpolantFactoryMethodLinear;break;case xl:t=this.InterpolantFactoryMethodSmooth}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0){if(e===this.DefaultInterpolation)throw new Error(i);this.setInterpolation(this.DefaultInterpolation)}return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ho;case this.InterpolantFactoryMethodLinear:return uo;case this.InterpolantFactoryMethodSmooth:return xl}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]*=e}return this}trim(e,t){let i=this.times,r=i.length,a=0,s=r-1;for(;a!==r&&i[a]<e;)++a;for(;s!==-1&&i[s]>t;)--s;if(++s,a!==0||s!==r){a>=s&&(s=Math.max(s,1),a=s-1);let o=this.getValueSize();this.times=i.slice(a,s),this.values=this.values.slice(a*o,s*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!=0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,r=this.values,a=i.length;a===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let s=null;for(let o=0;o!==a;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(s!==null&&s>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,s),e=!1;break}s=l}if(r!==void 0&&ym(r))for(let o=0,l=r.length;o!==l;++o){let c=r[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===xl,a=e.length-1,s=1;for(let o=1;o<a;++o){let l=!1,c=e[o];if(c!==e[o+1]&&(o!==1||c!==e[0]))if(r)l=!0;else{let h=o*i,p=h-i,u=h+i;for(let m=0;m!==i;++m){let g=t[h+m];if(g!==t[p+m]||g!==t[u+m]){l=!0;break}}}if(l){if(o!==s){e[s]=e[o];let h=o*i,p=s*i;for(let u=0;u!==i;++u)t[p+u]=t[h+u]}++s}}if(a>0){e[s]=e[a];for(let o=a*i,l=s*i,c=0;c!==i;++c)t[l+c]=t[o+c];++s}return s!==e.length?(this.times=e.slice(0,s),this.values=t.slice(0,s*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=new this.constructor(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}};ri.prototype.TimeBufferType=Float32Array,ri.prototype.ValueBufferType=Float32Array,ri.prototype.DefaultInterpolation=uo;var mr=class extends ri{};mr.prototype.ValueTypeName="bool",mr.prototype.ValueBufferType=Array,mr.prototype.DefaultInterpolation=ho,mr.prototype.InterpolantFactoryMethodLinear=void 0,mr.prototype.InterpolantFactoryMethodSmooth=void 0;var qc=class extends ri{};qc.prototype.ValueTypeName="color";var Zc=class extends ri{};Zc.prototype.ValueTypeName="number";var Jc=class extends ba{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let a=this.resultBuffer,s=this.sampleValues,o=this.valueSize,l=(i-t)/(r-t),c=e*o;for(let h=c+o;c!==h;c+=4)kn.slerpFlat(a,0,s,c-o,s,c,l);return a}},ts=class extends ri{InterpolantFactoryMethodLinear(e){return new Jc(this.times,this.values,this.getValueSize(),e)}};ts.prototype.ValueTypeName="quaternion",ts.prototype.DefaultInterpolation=uo,ts.prototype.InterpolantFactoryMethodSmooth=void 0;var gr=class extends ri{};gr.prototype.ValueTypeName="string",gr.prototype.ValueBufferType=Array,gr.prototype.DefaultInterpolation=ho,gr.prototype.InterpolantFactoryMethodLinear=void 0,gr.prototype.InterpolantFactoryMethodSmooth=void 0;var Kc=class extends ri{};Kc.prototype.ValueTypeName="vector";var Qc=class{constructor(e,t,i){let r=this,a,s=!1,o=0,l=0,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.itemStart=function(h){l++,s===!1&&r.onStart!==void 0&&r.onStart(h,o,l),s=!0},this.itemEnd=function(h){o++,r.onProgress!==void 0&&r.onProgress(h,o,l),o===l&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(h){r.onError!==void 0&&r.onError(h)},this.resolveURL=function(h){return a?a(h):h},this.setURLModifier=function(h){return a=h,this},this.addHandler=function(h,p){return c.push(h,p),this},this.removeHandler=function(h){let p=c.indexOf(h);return p!==-1&&c.splice(p,2),this},this.getHandler=function(h){for(let p=0,u=c.length;p<u;p+=2){let m=c[p],g=c[p+1];if(m.global&&(m.lastIndex=0),m.test(h))return g}return null}}},_m=new Qc,$c=class{constructor(e){this.manager=e!==void 0?e:_m,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise((function(r,a){i.load(e,r,t,a)}))}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};$c.DEFAULT_MATERIAL_NAME="__DEFAULT";var Sa=class extends jt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new qe(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),t}};var Jl=new xt,hu=new D,du=new D,ps=class{constructor(e){this.camera=e,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ee(512,512),this.map=null,this.mapPass=null,this.matrix=new xt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ma,this._frameExtents=new Ee(1,1),this._viewportCount=1,this._viewports=[new Ot(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;hu.setFromMatrixPosition(e.matrixWorld),t.position.copy(hu),du.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(du),t.updateMatrixWorld(),Jl.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Jl),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Jl)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),this.mapSize.x===512&&this.mapSize.y===512||(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},eh=class extends ps{constructor(){super(new mn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){let t=this.camera,i=2*ua*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height,a=e.distance||t.far;i===t.fov&&r===t.aspect&&a===t.far||(t.fov=i,t.aspect=r,t.far=a,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},fs=class extends Sa{constructor(e,t,i=0,r=Math.PI/3,a=0,s=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(jt.DEFAULT_UP),this.updateMatrix(),this.target=new jt,this.distance=i,this.angle=r,this.penumbra=a,this.decay=s,this.map=null,this.shadow=new eh}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},uu=new xt,Za=new D,Kl=new D,th=class extends ps{constructor(){super(new mn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Ee(4,2),this._viewportCount=6,this._viewports=[new Ot(2,1,1,1),new Ot(0,1,1,1),new Ot(3,1,1,1),new Ot(1,1,1,1),new Ot(3,0,1,1),new Ot(1,0,1,1)],this._cubeDirections=[new D(1,0,0),new D(-1,0,0),new D(0,0,1),new D(0,0,-1),new D(0,1,0),new D(0,-1,0)],this._cubeUps=[new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,0,1),new D(0,0,-1)]}updateMatrices(e,t=0){let i=this.camera,r=this.matrix,a=e.distance||i.far;a!==i.far&&(i.far=a,i.updateProjectionMatrix()),Za.setFromMatrixPosition(e.matrixWorld),i.position.copy(Za),Kl.copy(i.position),Kl.add(this._cubeDirections[t]),i.up.copy(this._cubeUps[t]),i.lookAt(Kl),i.updateMatrixWorld(),r.makeTranslation(-Za.x,-Za.y,-Za.z),uu.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(uu)}},nr=class extends Sa{constructor(e,t,i=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=r,this.shadow=new th}get power(){return 4*this.intensity*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},nh=class extends ps{constructor(){super(new ga(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ko=class extends Sa{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(jt.DEFAULT_UP),this.updateMatrix(),this.target=new jt,this.shadow=new nh}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},Go=class extends Sa{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}};var A0=new xt,R0=new xt,C0=new xt;var Ea=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=pu(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=pu();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}};function pu(){return(typeof performance>"u"?Date:performance).now()}var P0=new D,L0=new kn,I0=new D,U0=new D;var D0=new D,N0=new kn,O0=new D,B0=new D;var lh="\\[\\]\\.:\\/",Mm=new RegExp("["+lh+"]","g"),Ql="[^"+lh+"]",xm="[^"+lh.replace("\\.","")+"]",bm=new RegExp("^"+/((?:WC+[\/:])*)/.source.replace("WC",Ql)+/(WCOD+)?/.source.replace("WCOD",xm)+/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ql)+/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ql)+"$"),Sm=["material","materials","bones","map"],Gt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Mm,"")}static parseTrackName(e){let t=bm.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=i.nodeName&&i.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let a=i.nodeName.substring(r+1);Sm.indexOf(a)!==-1&&(i.nodeName=i.nodeName.substring(0,r),i.objectName=a)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(a){for(let s=0;s<a.length;s++){let o=a[s];if(o.name===t||o.uuid===t)return o;let l=i(o.children);if(l)return l}return null},r=i(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let r=0,a=i.length;r!==a;++r)e[t++]=i[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let r=0,a=i.length;r!==a;++r)i[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,a=i.length;r!==a;++r)i[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,a=i.length;r!==a;++r)i[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,r=t.propertyName,a=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e)return void console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material)return void console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.materials)return void console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);e=e.material.materials;break;case"bones":if(!e.skeleton)return void console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material)return void console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.map)return void console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);e=e.material.map;break;default:if(e[i]===void 0)return void console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);e=e[i]}if(c!==void 0){if(e[c]===void 0)return void console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);e=e[c]}}let s=e[r];if(s===void 0){let c=t.nodeName;return void console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+r+" but it wasn't found.",e)}let o=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(a!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry)return void console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);if(!e.geometry.morphAttributes)return void console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);e.morphTargetDictionary[a]!==void 0&&(a=e.morphTargetDictionary[a])}l=this.BindingType.ArrayElement,this.resolvedProperty=s,this.propertyIndex=a}else s.fromArray!==void 0&&s.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=s):Array.isArray(s)?(l=this.BindingType.EntireArray,this.resolvedProperty=s):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Gt.Composite=class{constructor(n,e,t){let i=t||Gt.parseTrackName(e);this._targetGroup=n,this._bindings=n.subscribe_(e,i)}getValue(n,e){this.bind();let t=this._targetGroup.nCachedObjects_,i=this._bindings[t];i!==void 0&&i.getValue(n,e)}setValue(n,e){let t=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=t.length;i!==r;++i)t[i].setValue(n,e)}bind(){let n=this._bindings;for(let e=this._targetGroup.nCachedObjects_,t=n.length;e!==t;++e)n[e].bind()}unbind(){let n=this._bindings;for(let e=this._targetGroup.nCachedObjects_,t=n.length;e!==t;++e)n[e].unbind()}},Gt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},Gt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},Gt.prototype.GetterByBindingType=[Gt.prototype._getValue_direct,Gt.prototype._getValue_array,Gt.prototype._getValue_arrayElement,Gt.prototype._getValue_toArray],Gt.prototype.SetterByBindingTypeAndVersioning=[[Gt.prototype._setValue_direct,Gt.prototype._setValue_direct_setNeedsUpdate,Gt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Gt.prototype._setValue_array,Gt.prototype._setValue_array_setNeedsUpdate,Gt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Gt.prototype._setValue_arrayElement,Gt.prototype._setValue_arrayElement_setNeedsUpdate,Gt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Gt.prototype._setValue_fromArray,Gt.prototype._setValue_fromArray_setNeedsUpdate,Gt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var F0=new Float32Array(1);var z0=new Ee;var H0=new D,k0=new D;var G0=new D;var V0=new D,W0=new xt,X0=new xt;var j0=new D,Y0=new qe,q0=new qe;var Z0=new D,J0=new D,K0=new D;var Q0=new D,$0=new is;var eg=new si;var tg=new D;typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"160"}})),typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="160");var ee=null,Yo=["// noel.js - a rose for you","const tree = new Pine();","","const gift = Box.open();","const light = gift.spiral(4.25);","","const rose = light.bloom();","await rose.petals();","","const dust = rose.scatter();","await tree.fill(dust);"],je={codeEnd:4.35,lidStart:.55,lidEnd:.95,flash:.72,flashEnd:1.1,climbStart:.98,climbEnd:4.55,bloomStart:3.72,bloomEnd:5.34,roseOut:6.04,cloudFull:6.88,skelStart:6.24,skelEnd:7.04,fillStart:6.88,fillEnd:9.22,ribbonFillStart:7.08,ribbonFillEnd:9.12,revealStart:9.72,revealEnd:11.48,total:11.56},it=Math.PI*2,Hu=4.25,$t=(n,e,t)=>n<e?e:n>t?t:n,ut=(n,e,t)=>{let i=$t((t-n)/(e-n),0,1);return i*i*(3-2*i)},Tm=n=>1-Math.pow(1-n,3),wm=n=>n<.5?4*n*n*n:1-Math.pow(-2*n+2,3)/2,Ct=(n,e)=>n+Math.random()*(e-n),zi=(n,e,t)=>n+(e-n)*t,Zn=n=>"rgb("+(n[0]|0)+","+(n[1]|0)+","+(n[2]|0)+")";function qo(n,e,t,i,r,a){a=Math.min(a,i/2,r/2),n.beginPath(),n.moveTo(e+a,t),n.arcTo(e+i,t,e+i,t+r,a),n.arcTo(e+i,t+r,e,t+r,a),n.arcTo(e,t+r,e,t,a),n.arcTo(e,t,e+i,t,a),n.closePath()}function Am(){let n=document.createElement("canvas");n.width=n.height=64;let e=n.getContext("2d"),t=e.createRadialGradient(32,32,0,32,32,32);return t.addColorStop(0,"rgba(255,255,255,1)"),t.addColorStop(.18,"rgba(255,240,214,0.92)"),t.addColorStop(.48,"rgba(255,204,138,0.30)"),t.addColorStop(1,"rgba(255,190,112,0)"),e.fillStyle=t,e.fillRect(0,0,64,64),n}function Fu(n,e,t){let i=document.createElement("canvas");i.width=i.height=64;let r=i.getContext("2d"),a=r.createRadialGradient(23,20,1,32,34,31);return a.addColorStop(0,t),a.addColorStop(.22,n),a.addColorStop(.72,e),a.addColorStop(1,"rgba(28,2,8,0.95)"),r.fillStyle=a,r.beginPath(),r.arc(32,32,29,0,it),r.fill(),r.fillStyle="rgba(255,246,224,0.78)",r.beginPath(),r.ellipse(23,19,6.5,4.2,-.55,0,it),r.fill(),r.strokeStyle="rgba(255,218,152,0.82)",r.lineWidth=3.2,r.beginPath(),r.moveTo(26,7),r.lineTo(38,7),r.stroke(),i}function Rm(){let n=document.createElement("canvas");n.width=n.height=64;let e=n.getContext("2d");e.translate(32,32),e.strokeStyle="rgba(255,250,246,0.96)",e.lineCap="round",e.lineWidth=2.5;let t=e.createRadialGradient(0,0,0,0,0,26);t.addColorStop(0,"rgba(255,244,232,0.55)"),t.addColorStop(1,"rgba(255,226,214,0)"),e.fillStyle=t,e.beginPath(),e.arc(0,0,26,0,it),e.fill();for(let i=0;i<6;i++)e.save(),e.rotate(i*Math.PI/3),e.beginPath(),e.moveTo(0,0),e.lineTo(0,-24),e.moveTo(0,-14),e.lineTo(-6,-19),e.moveTo(0,-14),e.lineTo(6,-19),e.stroke(),e.restore();return e.fillStyle="#fffaf2",e.beginPath(),e.arc(0,0,3.4,0,it),e.fill(),n}function Cm(){let r=document.createElement("canvas");r.width=r.height=1024;let a=r.getContext("2d");a.translate(512,512),a.globalCompositeOperation="lighter";let s=["rgba(255,150,200,","rgba(214,170,255,","rgba(170,206,255,","rgba(255,206,170,"];for(let l=0;l<4;l++)for(let c=0;c<3;c++){a.beginPath();let h=1.55,p=l*it/4+c*.06,u=501.76*(.08+c*.05);for(let m=0;m<=90;m++){let g=m/90,M=p+g*it*h,f=u+(501.76*(.8+c*.05)-u)*Math.pow(g,.82),b=Math.cos(M)*f,v=Math.sin(M)*f;m===0?a.moveTo(b,v):a.lineTo(b,v)}a.strokeStyle=s[l]+(.05-c*.01)+")",a.lineWidth=501.76*(.2-c*.04),a.lineCap="round",a.stroke()}for(let l=0;l<5200;l++){let c=Math.floor(Math.random()*4),h=Math.pow(Math.random(),.72),p=c*it/4+h*it*1.55+(Math.random()-.5)*(.3+.5*h),u=501.76*(.06+.92*Math.pow(h,.84))*(.86+.22*Math.random()),m=Math.cos(p)*u,g=Math.sin(p)*u,M=.7+Math.random()*(1.4+h*1.5),f=Math.random();a.fillStyle=f<.5?"rgba(255,196,224,"+(.3+Math.random()*.55)+")":f<.76?"rgba(255,244,226,"+(.26+Math.random()*.5)+")":f<.9?"rgba(224,196,255,"+(.24+Math.random()*.45)+")":"rgba(255,220,170,"+(.26+Math.random()*.5)+")",a.beginPath(),a.arc(m,g,M,0,it),a.fill()}a.globalCompositeOperation="destination-in";let o=a.createRadialGradient(0,0,501.76*.18,0,0,501.76);return o.addColorStop(0,"rgba(0,0,0,1)"),o.addColorStop(.62,"rgba(0,0,0,0.9)"),o.addColorStop(.86,"rgba(0,0,0,0.32)"),o.addColorStop(1,"rgba(0,0,0,0)"),a.fillStyle=o,a.beginPath(),a.arc(0,0,501.76,0,it),a.fill(),r}function Pm(n){let a=document.createElement("canvas");a.width=a.height=1024;let s=a.getContext("2d");s.translate(512,512),s.globalCompositeOperation="lighter",s.filter="blur(18px)";let o=n?28:44;for(let p=0;p<o;p++){let u=Math.random()*it,m=Math.sqrt(Math.random())*501.76*.68,g=Math.cos(u)*m,M=Math.sin(u)*m*.74,f=501.76*Ct(.15,.31),b=s.createRadialGradient(g,M,0,g,M,f),v=Math.random(),_=v<.4?"255,174,214":v<.7?"255,208,232":v<.88?"240,164,226":"255,232,226";b.addColorStop(0,"rgba("+_+","+Ct(.12,.25).toFixed(3)+")"),b.addColorStop(.42,"rgba("+_+","+Ct(.06,.13).toFixed(3)+")"),b.addColorStop(1,"rgba("+_+",0)"),s.fillStyle=b,s.beginPath(),s.arc(g,M,f,0,it),s.fill()}s.filter="blur(10px)";for(let p=0;p<(n?12:20);p++){let u=-.2+Math.random()*(Math.PI+.4),m=501.76*Ct(.18,.6),g=Math.cos(u)*m,M=Math.sin(u)*m*.68,f=501.76*Ct(.055,.13),b=s.createRadialGradient(g,M,0,g,M,f);b.addColorStop(0,"rgba(255,235,246,"+Ct(.18,.32).toFixed(3)+")"),b.addColorStop(.52,"rgba(255,198,228,0.09)"),b.addColorStop(1,"rgba(255,178,216,0)"),s.fillStyle=b,s.beginPath(),s.arc(g,M,f,0,it),s.fill()}s.filter="none";let l=n?11e3:24e3;for(let p=0;p<l;p++){let u=Math.pow(Math.random(),.62),m=Math.random()*it,g=501.76*u,M=Math.cos(m)*g,f=Math.sin(m)*g,b=.55+.45*Math.pow(.5+.5*Math.sin(m*3+u*10),2),v=$t(1.05-u*.88,.12,1)*b,_=Math.random(),R=_<.56?"255,186,218":_<.8?"255,228,240":_<.93?"226,168,226":"255,236,206";s.fillStyle="rgba("+R+","+(Ct(.06,.28)*v).toFixed(3)+")";let w=Ct(.55,1.55);s.beginPath(),s.arc(M,f,w,0,it),s.fill()}for(let p=0;p<(n?180:320);p++){let u=Math.pow(Math.random(),.72)*.88,m=Math.random()*it,g=Math.cos(m)*501.76*u,M=Math.sin(m)*501.76*u,f=Ct(.8,2),b=s.createRadialGradient(g,M,0,g,M,f*3.2);b.addColorStop(0,"rgba(255,244,250,"+Ct(.55,.9).toFixed(2)+")"),b.addColorStop(.35,"rgba(255,206,234,"+Ct(.18,.32).toFixed(2)+")"),b.addColorStop(1,"rgba(255,170,214,0)"),s.fillStyle=b,s.beginPath(),s.arc(g,M,f*3.2,0,it),s.fill()}let c=s.createRadialGradient(0,0,501.76*.08,0,0,501.76*.82);c.addColorStop(0,"rgba(255,196,226,0.08)"),c.addColorStop(.54,"rgba(255,182,220,0.12)"),c.addColorStop(.82,"rgba(250,162,214,0.06)"),c.addColorStop(1,"rgba(255,150,200,0)"),s.fillStyle=c,s.beginPath(),s.arc(0,0,501.76,0,it),s.fill(),s.globalCompositeOperation="destination-in";let h=s.createRadialGradient(0,0,501.76*.24,0,0,501.76);return h.addColorStop(0,"rgba(0,0,0,1)"),h.addColorStop(.64,"rgba(0,0,0,0.96)"),h.addColorStop(.84,"rgba(0,0,0,0.48)"),h.addColorStop(1,"rgba(0,0,0,0)"),s.fillStyle=h,s.beginPath(),s.arc(0,0,501.76,0,it),s.fill(),a}function Lm(n,e,t,i){let r=ut(je.lidStart,je.lidEnd,e),a=.9+.1*ut(0,.36,e)+.012*Math.sin(e*2.4),s=t.w,o=t.h,l=t.x,c=t.y,h=ee.minD,p=.35+.65*ut(.2,.7,e),u=n.createRadialGradient(l,c-o*.1,0,l,c-o*.1,s*1.95);u.addColorStop(0,"rgba(255,168,204,"+(.16+.18*r)*p+")"),u.addColorStop(.42,"rgba(255,120,176,"+(.07+.1*r)*p+")"),u.addColorStop(1,"rgba(255,110,170,0)"),n.fillStyle=u,n.beginPath(),n.arc(l,c-o*.1,s*1.95,0,it),n.fill();let m=(.1+.84*ut(je.lidStart-.12,je.lidStart+.22,e))*(1-ut(je.flashEnd,je.flashEnd+.5,e));if(m>.01){let Z=c-o*.52-r*o*.22,fe=n.createLinearGradient(l-s*2.6,0,l+s*2.6,0);fe.addColorStop(0,"rgba(255,150,200,0)"),fe.addColorStop(.5,"rgba(255,222,238,"+.62*m+")"),fe.addColorStop(1,"rgba(255,150,200,0)"),n.fillStyle=fe,n.fillRect(l-s*2.6,Z-Math.max(.8,o*.012),s*5.2,Math.max(1.6,o*.024))}n.save(),n.translate(l,c),n.scale(a,a);let g=s*.78,M=s*.2,f=s*.085,b=-s*.49,v=o*.48,_=o*.5,R=_-v,w=b+g;n.beginPath(),n.moveTo(b,R),n.lineTo(w,R),n.lineTo(w+M,R-f),n.lineTo(b+M,R-f),n.closePath();let C=n.createLinearGradient(0,R-f,0,R);if(C.addColorStop(0,"#5a2338"),C.addColorStop(1,"#8e3f5c"),n.fillStyle=C,n.fill(),r>.01){let Z=b+g*.46,fe=R-f*.5;n.save(),n.translate(Z,fe),n.scale(1,.66);let Re=n.createRadialGradient(0,0,0,0,0,s*1.05);Re.addColorStop(0,"rgba(255,247,251,"+.76*r+")"),Re.addColorStop(.3,"rgba(255,212,232,"+.48*r+")"),Re.addColorStop(.66,"rgba(255,150,200,"+.18*r+")"),Re.addColorStop(1,"rgba(255,130,190,0)"),n.fillStyle=Re,n.globalCompositeOperation="lighter",n.beginPath(),n.arc(0,0,s*1.05,0,it),n.fill(),n.restore()}let N=n.createLinearGradient(b,R,b+g,_);N.addColorStop(0,"#fbd2df"),N.addColorStop(.35,"#f6b7cc"),N.addColorStop(.72,"#ea9cb7"),N.addColorStop(1,"#d57f9d"),n.fillStyle=N,qo(n,b,R,g,v,s*.018),n.fill(),n.save(),qo(n,b,R,g,v,s*.018),n.clip();let V=n.createLinearGradient(b,_,b+g*.86,R);V.addColorStop(0,"rgba(255,255,255,0)"),V.addColorStop(.4,"rgba(255,248,252,0.03)"),V.addColorStop(.56,"rgba(255,252,254,0.30)"),V.addColorStop(.66,"rgba(255,240,247,0.07)"),V.addColorStop(1,"rgba(255,255,255,0)"),n.fillStyle=V,n.fillRect(b,R,g,v);let H=n.createLinearGradient(0,R+v*.62,0,_);H.addColorStop(0,"rgba(120,36,68,0)"),H.addColorStop(1,"rgba(110,32,62,0.26)"),n.fillStyle=H,n.fillRect(b,R,g,v),n.restore(),n.strokeStyle="rgba(255,240,246,0.55)",n.lineWidth=Math.max(1,s*.006),n.beginPath(),n.moveTo(b+s*.015,R+s*.008),n.lineTo(w-s*.015,R+s*.008),n.stroke(),n.strokeStyle="rgba(140,56,86,0.35)",n.beginPath(),n.moveTo(b+s*.015,_-s*.008),n.lineTo(w-s*.015,_-s*.008),n.stroke();let j=n.createLinearGradient(w,R-f,w+M,_);j.addColorStop(0,"#e999b5"),j.addColorStop(.5,"#cf7695"),j.addColorStop(1,"#b25f7d"),n.fillStyle=j,n.beginPath(),n.moveTo(w,R),n.lineTo(w+M,R-f),n.lineTo(w+M,_-f),n.lineTo(w,_),n.closePath(),n.fill();let se=g*.14,k=b+g*.45,te=n.createLinearGradient(k,0,k+se,0);te.addColorStop(0,"#f6c9da"),te.addColorStop(.32,"#fff6fa"),te.addColorStop(.62,"#ffe4ee"),te.addColorStop(1,"#edb0c6"),n.fillStyle=te,n.fillRect(k,R,se,v),n.strokeStyle="rgba(222,148,176,0.55)",n.lineWidth=Math.max(.8,s*.004),n.strokeRect(k,R,se,v);let re=w+M*.08,_e=g*.115,Pe=n.createLinearGradient(re,0,re+_e,0);Pe.addColorStop(0,"#edb3c8"),Pe.addColorStop(.5,"#ffe4ee"),Pe.addColorStop(1,"#d891ac"),n.fillStyle=Pe,n.beginPath(),n.moveTo(re,R-f*.08),n.lineTo(re+_e,R-f*.1),n.lineTo(re+_e,_-f*.9),n.lineTo(re,_-f*.88),n.closePath(),n.fill();let ce=R+v*.4,he=v*.13,me=n.createLinearGradient(0,ce,0,ce+he);me.addColorStop(0,"#ffe7f0"),me.addColorStop(.5,"#fff6fa"),me.addColorStop(1,"#f2bcd1"),n.fillStyle=me,n.fillRect(b,ce,g,he),n.beginPath(),n.moveTo(w,ce),n.lineTo(w+M,ce-f),n.lineTo(w+M,ce+he-f),n.lineTo(w,ce+he),n.closePath(),n.fillStyle="rgba(236,168,194,0.9)",n.fill(),n.strokeStyle="rgba(214,140,168,0.5)",n.lineWidth=Math.max(.8,s*.004),n.beginPath(),n.moveTo(b,ce),n.lineTo(b+g,ce),n.moveTo(b,ce+he),n.lineTo(b+g,ce+he),n.stroke();let J=r*o*.33,K=s*.83,Se=s*.2,L=s*.088,P=o*.16,$=-K*.5,de=$+K,W=$+K*.48+Se*.3,ie=K*.135,X=W-ie*.5,q=n.createLinearGradient(X,0,X+ie,0);q.addColorStop(0,"#f6c9da"),q.addColorStop(.32,"#fff6fa"),q.addColorStop(.62,"#ffe4ee"),q.addColorStop(1,"#edb0c6"),n.save(),n.translate(0,R-f*.35-J),n.rotate(-r*.17),n.translate(0,(1-r)*P);let ne=n.createLinearGradient($,-P-L,de+Se,-P);ne.addColorStop(0,"#ffe1ec"),ne.addColorStop(.55,"#fbc4d8"),ne.addColorStop(1,"#f0a4c0"),n.fillStyle=ne,n.beginPath(),n.moveTo($,-P),n.lineTo(de,-P),n.lineTo(de+Se,-P-L),n.lineTo($+Se,-P-L),n.closePath(),n.fill(),n.fillStyle=q,n.beginPath(),n.moveTo(X,-P),n.lineTo(X+ie,-P),n.lineTo(X+ie+Se,-P-L),n.lineTo(X+Se,-P-L),n.closePath(),n.fill();let ge=n.createLinearGradient(de,-P,de+Se,0);ge.addColorStop(0,"#e294b0"),ge.addColorStop(1,"#b96481"),n.fillStyle=ge,n.beginPath(),n.moveTo(de,-P),n.lineTo(de+Se,-P-L),n.lineTo(de+Se,-L),n.lineTo(de,0),n.closePath(),n.fill();let ve=n.createLinearGradient($,-P,de,0);ve.addColorStop(0,"#ffe3ee"),ve.addColorStop(.38,"#fac0d5"),ve.addColorStop(1,"#e999b6"),n.fillStyle=ve,qo(n,$,-P,K,P,s*.016),n.fill(),n.fillStyle=q,n.fillRect(X,-P,ie,P),n.strokeStyle="rgba(228,156,184,0.55)",n.lineWidth=Math.max(.8,s*.004),n.strokeRect(X,-P,ie,P),n.strokeStyle="rgba(255,244,249,0.6)",n.beginPath(),n.moveTo($+s*.02,-P+s*.007),n.lineTo(de-s*.02,-P+s*.007),n.stroke(),n.save(),n.translate(W,-P-L*.62);let A=s*.2,oe=o*.115;for(let Z of[-1,1]){let fe=n.createLinearGradient(0,0,Z*A*.6,oe*1.9);fe.addColorStop(0,"#ffeaf2"),fe.addColorStop(.6,"#f9c2d6"),fe.addColorStop(1,"#eb9fbb"),n.fillStyle=fe,n.beginPath(),n.moveTo(Z*A*.12,oe*.1),n.bezierCurveTo(Z*A*.42,oe*.55,Z*A*.58,oe*1.15,Z*A*.72,oe*1.72),n.lineTo(Z*A*.5,oe*1.52),n.lineTo(Z*A*.38,oe*1.86),n.bezierCurveTo(Z*A*.3,oe*1.22,Z*A*.12,oe*.62,-Z*A*.04,oe*.16),n.closePath(),n.fill(),n.strokeStyle="rgba(224,150,178,0.55)",n.lineWidth=Math.max(.8,s*.004),n.stroke()}for(let Z of[-1,1]){n.save(),n.translate(Z*A*.46,-oe*.62),n.rotate(Z*.3);let fe=n.createRadialGradient(-Z*A*.24,-oe*.18,0,0,0,A*.72);fe.addColorStop(0,"#fff8fb"),fe.addColorStop(.45,"#ffe1ec"),fe.addColorStop(.85,"#f7bdd3"),fe.addColorStop(1,"#e89bb8"),n.fillStyle=fe,n.beginPath(),n.ellipse(0,0,A*.6,oe*.78,0,0,it),n.fill(),n.strokeStyle="rgba(222,148,176,0.60)",n.lineWidth=Math.max(1,s*.005),n.stroke(),n.beginPath(),n.ellipse(Z*A*.03,oe*.03,A*.3,oe*.43,Z*-.12,0,it);let Re=n.createLinearGradient(0,-oe*.45,0,oe*.45);Re.addColorStop(0,"rgba(98,16,44,0.42)"),Re.addColorStop(.55,"rgba(132,34,66,0.25)"),Re.addColorStop(1,"rgba(255,226,238,0.22)"),n.fillStyle=Re,n.fill(),n.beginPath(),n.ellipse(Z*A*.06,oe*.06,A*.27,oe*.34,0,.2,it*.86),n.strokeStyle="rgba(210,130,160,0.45)",n.lineWidth=Math.max(.8,s*.004),n.stroke(),n.beginPath(),n.ellipse(-Z*A*.12,-oe*.2,A*.22,oe*.25,0,Math.PI*1.02,Math.PI*1.88),n.strokeStyle="rgba(255,255,255,0.62)",n.lineWidth=Math.max(.9,s*.005),n.stroke(),n.restore()}let Q=n.createRadialGradient(-A*.06,-oe*.1,0,0,0,A*.24);if(Q.addColorStop(0,"#ffffff"),Q.addColorStop(.55,"#ffe8f1"),Q.addColorStop(1,"#eaa5bf"),n.fillStyle=Q,n.beginPath(),n.ellipse(0,0,A*.22,oe*.42,0,0,it),n.fill(),n.strokeStyle="rgba(214,138,166,0.66)",n.lineWidth=Math.max(.9,s*.0045),n.stroke(),n.restore(),n.restore(),e>je.lidStart-.18&&e<je.flashEnd+.55){let Z=ut(je.lidStart-.18,je.lidStart+.2,e)*(1-ut(je.flashEnd,je.flashEnd+.55,e));for(let fe=0;fe<16;fe++){let Re=fe*2.399,Ue=s*(.42+.55*(fe*37%10)/10),Ge=Math.cos(Re)*Ue,Je=-o*.45+Math.sin(Re)*Ue*.62,Ve=.4+.6*Math.sin(e*9+fe*1.7),We=Math.max(1,s*.012*(.6+.5*Ve));n.globalAlpha=Z*(.35+.45*Ve),n.fillStyle=fe%3===0?"#ffe0ee":"#fff4fa",n.fillRect(Ge-We/2,Je-We/2,We,We)}n.globalAlpha=1}n.restore()}var zu=[{n:3,rot:-.45,span:2.12,ro:1.04,ri:.36,delay:0,c0:[36,2,13],c1:[106,9,36],c2:[204,40,82],rim:[255,190,108]},{n:3,rot:.18,span:1.88,ro:.84,ri:.27,delay:.05,c0:[42,2,15],c1:[122,13,42],c2:[222,56,98],rim:[255,198,120]},{n:3,rot:.92,span:1.74,ro:.67,ri:.2,delay:.1,c0:[48,3,17],c1:[136,16,47],c2:[236,74,114],rim:[255,206,132]},{n:2,rot:.08,span:3,ro:.52,ri:.14,delay:.16,c0:[50,3,18],c1:[142,19,52],c2:[240,84,122],rim:[255,210,140]},{n:2,rot:.75,span:2.82,ro:.4,ri:.095,delay:.22,c0:[50,3,18],c1:[146,21,54],c2:[244,92,128],rim:[255,214,146]},{n:2,rot:1.48,span:2.55,ro:.3,ri:.062,delay:.28,c0:[48,2,17],c1:[140,18,50],c2:[242,90,126],rim:[255,212,142]},{n:2,rot:.35,span:2.32,ro:.215,ri:.04,delay:.34,c0:[44,2,15],c1:[134,17,48],c2:[240,90,126],rim:[255,208,136]},{n:1,rot:.55,span:3.15,ro:.145,ri:.028,delay:.4,c0:[34,1,12],c1:[118,14,42],c2:[232,80,116],rim:[255,200,124]}];function Im(n,e){return"rgba("+(n[0]|0)+","+(n[1]|0)+","+(n[2]|0)+","+e.toFixed(3)+")"}function Um(n,e,t,i,r,a,s,o,l,c,h){let u=o-l*.5,m=t.ro*s,g=t.ri,M=[],f=[],b=[];for(let w=0;w<=32;w++){let C=w/32,N=u+l*C,V=Math.max(0,Math.sin(Math.PI*C)),H=1+.028*Math.sin(a*1.7+C*5.2)*V,j=e*m*(.72+.28*Math.pow(V,.52))*H,se=e*m*(g+(.72-g)*Math.pow(Math.abs(2*C-1),1.35));M.push([Math.cos(N)*j,Math.sin(N)*j]),b.push(j),f.push([Math.cos(N)*se,Math.sin(N)*se])}let v=()=>{n.beginPath(),n.moveTo(M[0][0],M[0][1]);for(let w=1;w<=32;w++)n.lineTo(M[w][0],M[w][1]);for(let w=32;w>=0;w--)n.lineTo(f[w][0],f[w][1]);n.closePath()};n.save(),n.shadowColor="rgba(22,0,9,"+(.62*i*r).toFixed(3)+")",n.shadowBlur=e*.048*(.35+.65*i),n.shadowOffsetY=e*.022;let _=n.createRadialGradient(0,0,e*m*g,0,0,e*m*1.02);_.addColorStop(0,Zn(t.c0)),_.addColorStop(.42,Zn(t.c1)),_.addColorStop(.79,Zn(t.c2)),_.addColorStop(1,"rgb(255,184,156)"),v(),n.fillStyle=_,n.fill(),n.save(),v(),n.clip();let R=n.createRadialGradient(0,0,e*m*.74,0,0,e*m*1.02);R.addColorStop(0,"rgba(255,170,166,0)"),R.addColorStop(.58,"rgba(255,186,174,"+(.06+.11*i).toFixed(3)+")"),R.addColorStop(.88,"rgba(255,224,186,"+(.16+.22*i).toFixed(3)+")"),R.addColorStop(1,"rgba(255,240,214,"+(.3*i).toFixed(3)+")"),n.fillStyle=R,n.fillRect(-e*1.1,-e*1.1,e*2.2,e*2.2);for(let w of[.42,.62]){n.beginPath();for(let C=2;C<=30;C++){let N=C/32,V=u+l*N,H=zi(e*m*g,b[C],w),j=Math.cos(V)*H,se=Math.sin(V)*H;C===2?n.moveTo(j,se):n.lineTo(j,se)}n.strokeStyle="rgba(255,224,204,"+((w>.5?.11:.055)*i).toFixed(3)+")",n.lineWidth=Math.max(.8,e*.008),n.stroke()}n.restore(),n.beginPath(),n.moveTo(f[0][0],f[0][1]);for(let w=1;w<=32;w++)n.lineTo(f[w][0],f[w][1]);n.strokeStyle="rgba(34,0,13,"+(.46*i).toFixed(3)+")",n.lineWidth=Math.max(1,e*.012),n.lineJoin="round",n.stroke(),n.setLineDash([]),n.beginPath(),n.moveTo(M[0][0],M[0][1]);for(let w=1;w<=32;w++)n.lineTo(M[w][0],M[w][1]);n.shadowColor="rgba(255,154,78,"+(.58*i).toFixed(3)+")",n.shadowBlur=e*.032,n.shadowOffsetY=0,n.strokeStyle=Im(t.rim,.26+.62*i),n.lineWidth=Math.max(1.1,e*.0175*(.44+.56*i)),n.lineCap="round",n.lineJoin="round",n.stroke(),n.shadowColor="transparent",n.shadowBlur=0,n.beginPath();for(let w=2;w<=30;w++){let N=M[w][0]*.955,V=M[w][1]*.955;w===2?n.moveTo(N,V):n.lineTo(N,V)}n.strokeStyle="rgba(255,240,212,"+(.42*i).toFixed(3)+")",n.lineWidth=Math.max(.75,e*.0072),n.stroke(),n.restore()}function Dm(n,e,t,i,r,a){for(let l=0;l<zu.length;l++){let c=zu[l],h=ut(c.delay,c.delay+.58,i),p=.58+.42*h;for(let u=0;u<c.n;u++){let m=l*19.7+u*7.3+.8,g=1+.045*Math.sin(m*2.3),M=r+c.rot+u*it/c.n+(1-h)*.18*(l%2?1:-1),f=1+.035*Math.cos(m*1.7),b=c.span*(.72+.28*h)*f;Um(n,e,c,h,a,m,t*p*g,M,b,f,t)}}let s=e*t*(.088-.02*$t(i,0,1)),o=n.createRadialGradient(-s*.25,-s*.28,0,0,0,s*1.25);o.addColorStop(0,"rgb(196,44,78)"),o.addColorStop(.42,"rgb(92,8,34)"),o.addColorStop(1,"rgb(38,1,14)"),n.fillStyle=o,n.beginPath(),n.arc(0,0,s*1.15,0,it),n.fill(),n.save(),n.shadowColor="rgba(255,162,86,0.72)",n.shadowBlur=e*.028;for(let l of[{r0:.1,r1:.82,turns:1.36,w:.018,a:.95},{r0:.18,r1:.66,turns:1.1,w:.01,a:.72}]){n.beginPath();for(let c=0;c<=54;c++){let h=c/54,p=h*it*l.turns+r*1.4+.55,u=s*(l.r0+(l.r1-l.r0)*h),m=Math.cos(p)*u,g=Math.sin(p)*u;c===0?n.moveTo(m,g):n.lineTo(m,g)}n.strokeStyle="rgba(255,208,142,"+(l.a*a).toFixed(3)+")",n.lineWidth=Math.max(1,e*l.w),n.lineCap="round",n.stroke()}n.restore()}function Nm(n,e,t,i,r){let a=e*(.34+.58*t);n.save(),n.rotate(Math.sin(i*.8)*.07);for(let o of[-1,1]){n.save(),n.rotate(o*.54),n.beginPath(),n.moveTo(0,0),n.bezierCurveTo(o*a*.02,-a*.18,o*a*.06,-a*.44,o*a*.12,-a*.6),n.bezierCurveTo(-o*a*.09,-a*.42,-o*a*.1,-a*.17,0,0),n.closePath();let l=n.createLinearGradient(0,0,0,-a*.62);l.addColorStop(0,"rgb(72,28,54)"),l.addColorStop(.55,"rgb(148,32,74)"),l.addColorStop(1,"rgb(236,112,132)"),n.fillStyle=l,n.fill(),n.strokeStyle="rgba(255,200,130,0.62)",n.lineWidth=Math.max(.8,e*.007),n.stroke(),n.restore()}let s=[{a:-.15,lean:-.13,w:.34,h:.95,c0:[70,5,24],c1:[158,24,58],c2:[238,86,120]},{a:.22,lean:.12,w:.33,h:.94,c0:[80,6,28],c1:[178,28,64],c2:[250,108,140]},{a:.02,lean:.02,w:.31,h:.89,c0:[92,8,32],c1:[196,34,72],c2:[255,126,156]},{a:.3,lean:.05,w:.23,h:.78,c0:[74,5,25],c1:[170,26,62],c2:[250,112,142]}];for(let o=0;o<s.length;o++){let l=s[o];n.save(),n.rotate(l.a);let c=a*l.w,h=a*l.h,p=a*l.lean;n.beginPath(),n.moveTo(p*.18,a*.06),n.bezierCurveTo(-c,-h*.18,-c*.92,-h*.72,p,-h),n.bezierCurveTo(c*.72,-h*.7,c*.86,-h*.08,p*.18,a*.06),n.closePath();let u=n.createLinearGradient(0,a*.06,p,-h);u.addColorStop(0,Zn(l.c0)),u.addColorStop(.48,Zn(l.c1)),u.addColorStop(.86,Zn(l.c2)),u.addColorStop(1,"rgb(255,206,174)"),n.shadowColor="rgba(28,0,10,0.55)",n.shadowBlur=e*.04,n.shadowOffsetX=-e*.006,n.fillStyle=u,n.fill(),n.shadowColor="transparent",n.shadowBlur=0,n.shadowOffsetX=0,n.beginPath(),n.moveTo(-c*.64,-h*.54),n.bezierCurveTo(-c*.34,-h*.74,c*.04,-h*.86,p+c*.18,-h*.94),n.strokeStyle="rgba(255,226,194,0.58)",n.lineWidth=Math.max(.85,e*.011),n.lineCap="round",n.stroke(),n.beginPath(),n.moveTo(p*.18,a*.06),n.bezierCurveTo(-c,-h*.18,-c*.92,-h*.72,p,-h),n.bezierCurveTo(c*.72,-h*.7,c*.86,-h*.08,p*.18,a*.06),n.closePath(),n.shadowColor="rgba(255,176,104,0.60)",n.shadowBlur=e*.022,n.strokeStyle="rgba(255,206,140,0.82)",n.lineWidth=Math.max(.8,e*.0085),n.stroke(),n.restore()}n.shadowColor="transparent",n.shadowBlur=0,n.beginPath(),n.moveTo(a*.04,-a*.88),n.bezierCurveTo(a*.16,-a*.79,a*.18,-a*.69,a*.1,-a*.61),n.strokeStyle="rgba(255,232,202,0.86)",n.lineWidth=Math.max(1.1,e*.015),n.lineCap="round",n.stroke(),n.restore()}function Om(n,e,t,i,r,a,s,o){if(o<=.01)return;let l=.26+.74*$t(r,0,1);n.save(),n.translate(e,t);let c=n.createRadialGradient(0,0,0,0,0,i*2.15);c.addColorStop(0,"rgba(255,90,130,"+.27*o+")"),c.addColorStop(.4,"rgba(226,42,86,"+.15*o+")"),c.addColorStop(.72,"rgba(188,24,76,"+.06*o+")"),c.addColorStop(1,"rgba(160,14,62,0)"),n.fillStyle=c,n.beginPath(),n.arc(0,0,i*2.15,0,it),n.fill();let h=1-ut(.06,.54,a),p=ut(.24,.86,a);h>.01&&(n.globalAlpha=o*h,Nm(n,i,l,s,o)),p>.01&&(n.globalAlpha=o*p,Dm(n,i*(.9+.1*p),l,a,s,o)),n.globalAlpha=1;let u=n.createRadialGradient(-i*.24,-i*.3,0,0,0,i*1.05);u.addColorStop(0,"rgba(255,232,210,"+.14*o*p+")"),u.addColorStop(.48,"rgba(255,164,182,"+.05*o*p+")"),u.addColorStop(1,"rgba(255,150,190,0)"),n.fillStyle=u,n.beginPath(),n.arc(0,0,i*1.05,0,it),n.fill(),n.restore()}function Bm(n,e,t,i,r){let a=r?11:12.5,s=r?15:18,o=13,l=11,c=20,h=1-ut(5.35,5.95,e);if(h<=.01)return;let p=Math.min(318,t*.42),u=c+Yo.length*s+l*2;n.save(),n.globalAlpha=h*.92,n.fillStyle="rgba(6,10,18,0.70)",qo(n,22,22,p,u,9),n.fill(),n.strokeStyle="rgba(150,190,235,0.16)",n.lineWidth=1,n.stroke(),n.textAlign="left",n.textBaseline="top",n.font="700 "+(a+1)+"px Consolas,Menlo,monospace",n.fillStyle="#e7c98e",n.fillText("noel.js",22+o,22+l),n.font=a+"px Consolas,Menlo,monospace";let m=Yo.reduce((b,v)=>b+v.length,0),M=Math.floor(ut(.25,je.codeEnd,e)*m),f=null;for(let b=0;b<Yo.length;b++){let v=Yo[b],_=v.slice(0,Math.max(0,Math.min(v.length,M)));M-=v.length,_&&(n.fillStyle=v.trim().indexOf("//")===0?"#6d87a5":"#cfe5fb",n.fillText(_,22+o,22+l+c+b*s)),M<0&&!f&&(f={x:22+o+(_?n.measureText(_).width:0),y:22+l+c+b*s}),M===0&&!f&&(f={x:22+o+(_?n.measureText(_).width:0),y:22+l+c+b*s})}f&&Math.floor(e*2.2)%2===0&&(n.fillStyle="#e8f4ff",n.fillText("|",f.x,f.y)),n.restore()}function Fm(n,e){let t=n*.5,i=e*.095,r=e*.83,a=n*.215,s=[];for(let o=0;o<9;o++){let l=o/8,c=r-(r-e*.29)*Math.pow(l,1.05),h=e*(.105*(1-l*.55));s.push({cy:c,top:c-h,hw:a*(1-l*.86)*(o===8?.5:1),t:l})}return{cx:t,topY:i,bottomY:r,tiers:s,w:n,h:e}}function zm(n,e,t,i,r){let a=e.bottomY+i*.028,s=e.topY+i*.03,o=Math.max(e.baseHW*1.045,r*.16),l=a-(a-s)*Math.pow($t(n,0,1),.9),c=o*Math.pow(1-$t(n,0,1),.86)+r*.005,h=-Math.PI/2+n*it*Hu;return[e.cx+Math.cos(h)*c,l+Math.sin(h)*c*.215,c]}function ch(n,e,t){let i=ee.skel,r=ee.minD,[a,s]=zm(n,i,e,t,r),o=ee.gift,l=o.x,c=o.y-o.h*.5,h=ut(0,.075,n);return[l+(a-l)*h,c+(s-c)*h]}function ku(n,e){let t=n.tiers.slice().sort((i,r)=>r.cy-i.cy);if(e>=t[0].cy)return t[0].hw;if(e<=t[t.length-1].cy)return Math.max(2,t[t.length-1].hw);for(let i=0;i<t.length-1;i++){let r=t[i],a=t[i+1];if(e<=r.cy&&e>=a.cy){let s=(r.cy-e)/Math.max(1,r.cy-a.cy),o=s*s*(3-2*s);return Math.max(2,zi(r.hw,a.hw,o))}}return Math.max(2,t[t.length-1].hw)}function Hm(n){let e=[],t=ee.isMobile?300:460,i=n.bottomY+(n.topY-n.bottomY)*.015,r=n.topY+(n.bottomY-n.topY)*.075,a=3.35;for(let s=0;s<=t;s++){let o=s/t,l=zi(i,r,Math.pow(o,.94)),c=ku(n,l)*.925,h=-Math.PI*.62+o*it*a;e.push([n.cx+Math.cos(h)*c,l+Math.sin(h)*c*.165])}return e}function Gu(){let n=Math.random();return n<.42?[255,154,200]:n<.68?[255,196,222]:n<.84?[240,110,162]:n<.94?[255,232,242]:[255,214,170]}function km(n){let e=Math.random();return n===0?e<.4?[48,96,70]:e<.75?[66,118,88]:e<.92?[36,78,58]:[96,142,108]:n===1?e<.45?[255,216,132]:e<.78?[255,192,92]:[255,238,184]:n===2?e<.5?[214,46,52]:e<.8?[186,28,40]:[238,72,62]:n===3?e<.6?[244,226,192]:e<.85?[255,240,216]:[200,44,50]:n===5?e<.5?[236,184,76]:e<.82?[255,214,112]:[202,142,46]:n===6?[255,248,238]:e<.4?[255,238,214]:e<.7?[255,210,230]:[255,242,186]}function Gm(n,e,t){let i=ee.skel,r=ut(je.skelStart,je.skelEnd,e);if(r<=.01||t<=.01)return;let a=ee.sc,s=i.tiers.slice().sort((o,l)=>l.cy-o.cy);n.save(),n.lineCap="round",n.lineJoin="round";for(let o=0;o<s.length;o++){let l=s[o],c=ut(0,.56,r*1.52-o*.055);if(c<=.01)continue;let h=c*t,p=Math.max(2,l.hw),u=Math.max(1.5,l.hw*.155);n.strokeStyle="rgba(255,152,198,"+.11*h+")",n.lineWidth=5*a,n.beginPath(),n.ellipse(i.cx,l.cy,p,u,0,0,Math.PI),n.stroke(),n.strokeStyle="rgba(255,226,224,"+.72*h+")",n.lineWidth=1.15*a,n.beginPath(),n.ellipse(i.cx,l.cy,p,u,0,0,Math.PI),n.stroke(),n.strokeStyle="rgba(255,192,216,"+.28*h+")",n.lineWidth=.85*a,n.beginPath(),n.ellipse(i.cx,l.cy,p,u,0,Math.PI,it),n.stroke(),n.strokeStyle="rgba(255,204,222,"+.2*h*c+")",n.lineWidth=.8*a;for(let g of[-.72,-.38,.38,.72]){let M=i.cx+p*g,f=l.cy+u*Math.sqrt(Math.max(0,1-g*g));n.beginPath(),n.moveTo(i.cx+p*g*.08,l.cy-u*.8),n.lineTo(M,f),n.stroke()}let m=s[o+1];if(m){let g=Math.max(2,m.hw),M=Math.max(1.5,m.hw*.155),f=.64+.36*ut(.28,.82,r);for(let b of[-1,1]){let v=i.cx+b*p,_=l.cy,R=i.cx+b*g,w=m.cy,C=i.cx+b*(p*.88+g*.12),N=zi(_,w,.56);n.strokeStyle="rgba(255,146,194,"+.13*h*f+")",n.lineWidth=5.2*a,n.beginPath(),n.moveTo(v,_),n.quadraticCurveTo(C,N,R,w),n.stroke(),n.strokeStyle="rgba(255,224,226,"+.76*h*f+")",n.lineWidth=1.25*a,n.beginPath(),n.moveTo(v,_),n.quadraticCurveTo(C,N,R,w),n.stroke(),b>0&&(n.beginPath(),n.moveTo(R,w-M*.55),n.lineTo(R,w+M*.55))}}}if(r>.34){let o=ut(.34,.92,r)*t,l=n.createLinearGradient(0,i.topY+10,0,i.bottomY);l.addColorStop(0,"rgba(255,224,174,"+.42*o+")"),l.addColorStop(.55,"rgba(255,190,214,"+.2*o+")"),l.addColorStop(1,"rgba(255,190,214,0.03)"),n.strokeStyle=l,n.lineWidth=1.15*a,n.beginPath(),n.moveTo(i.cx,i.topY+16),n.lineTo(i.cx,i.bottomY),n.stroke()}n.restore()}function Vm(n,e,t){let i=ut(je.ribbonFillStart,je.ribbonFillEnd,e);if(i<=.002||t<=.01)return;let r=ee.treeRibbonPts;if(!r||r.length<2)return;let a=Math.max(2,Math.floor((r.length-1)*i)+1),s=ee.sc*.92,o=()=>{n.beginPath(),n.moveTo(r[0][0],r[0][1]);for(let c=1;c<a;c++)n.lineTo(r[c][0],r[c][1])};n.save(),n.lineCap="round",n.lineJoin="round";let l=n.globalAlpha;o(),n.strokeStyle="rgba(255,140,190,"+.11*t*l+")",n.lineWidth=14*s,n.stroke(),o(),n.strokeStyle="rgba(198,42,50,"+.96*t*l+")",n.lineWidth=8.6*s,n.stroke(),o(),n.strokeStyle="rgba(247,232,204,"+.98*t*l+")",n.lineWidth=5.7*s,n.stroke(),o(),n.strokeStyle="rgba(255,252,240,"+.55*t*l+")",n.lineWidth=1.05*s,n.stroke(),n.restore()}function Wm(n,e,t){let i=Math.max(24,Math.floor(460*t)),r=[];for(let a=0;a<=i;a++)r.push(ch(t*a/i,n,e));return r}function Xm(n,e,t,i,r,a){if(t<=5e-4||a<=.01)return;let s=Wm(i,r,t),o=ee.sc;n.save(),n.lineCap="round",n.lineJoin="round";let l=(h,p)=>{n.lineWidth=h*o,n.strokeStyle=p,n.beginPath(),n.moveTo(s[0][0],s[0][1]);for(let u=1;u<s.length-1;u++){let m=(s[u][0]+s[u+1][0])*.5,g=(s[u][1]+s[u+1][1])*.5;n.quadraticCurveTo(s[u][0],s[u][1],m,g)}n.lineTo(s[s.length-1][0],s[s.length-1][1]),n.stroke()};l(17.5,"rgba(255,126,186,"+.06*a+")"),l(9.5,"rgba(255,180,216,"+.105*a+")"),l(7.3,"rgba(186,30,46,"+.96*a+")"),l(4.55,"rgba(249,235,210,"+.99*a+")"),l(.95,"rgba(255,253,242,"+.72*a+")");let c=Math.floor((ee.isMobile?54:104)*Math.min(1,t*1.25));n.globalCompositeOperation="lighter";for(let h=0;h<c;h++){let p=(h+.5)/c,u=Math.max(0,t-.34)+p*.34,m=Math.min(s.length-1,Math.floor($t(u/Math.max(t,1e-4),0,1)*(s.length-1))),g=s[m],M=h*2.17,f=.35+.65*Math.sin(e*4.1+M);if(f<=.02)continue;let b=Math.sin(M*2.9)*10*o,v=(.8+1.9*(.5+.5*Math.sin(M*1.3)))*o;n.globalAlpha=$t(a*f,0,1)*.85,n.fillStyle=h%4===0?"#ffc3df":h%4===1?"#fff1f8":h%4===2?"#ff8fc4":"#ffe6c8",n.fillRect(g[0]+b,g[1]+Math.cos(M*1.7)*7,v,v)}n.restore()}function jm(n,e,t,i,r,a){if(r<=.01)return;let s=25*a,o=n.createRadialGradient(e,t,0,e,t,s);o.addColorStop(0,"rgba(255,255,255,"+.98*r+")"),o.addColorStop(.2,"rgba(255,232,244,"+.92*r+")"),o.addColorStop(.5,"rgba(255,160,206,"+.42*r+")"),o.addColorStop(1,"rgba(255,130,190,0)"),n.fillStyle=o,n.beginPath(),n.arc(e,t,s,0,it),n.fill();let l=r*(.62+.18*Math.sin(i*9)),c=n.createLinearGradient(e-s*3.4,0,e+s*3.4,0);c.addColorStop(0,"rgba(255,160,210,0)"),c.addColorStop(.5,"rgba(255,232,244,"+l+")"),c.addColorStop(1,"rgba(255,160,210,0)"),n.fillStyle=c,n.fillRect(e-s*3.4,t-1.1*a,s*6.8,2.2*a),n.globalAlpha=l,n.fillStyle="#fff0f6",n.fillRect(e-.9*a,t-s*1.3,1.8*a,s*2.6),n.globalAlpha=1}function Ym(n,e,t){let i=ut(je.roseOut+.02,je.cloudFull,e)*t;if(i<=.01)return;let r=ee.cloud,a=ee.w,s=ee.h,o=.042*e;n.save(),n.translate(r.x,r.y),n.scale(1,r.sq);let l=n.createRadialGradient(0,0,r.R*.1,0,0,r.R*1.16);l.addColorStop(0,"rgba(255,192,224,"+.17*i+")"),l.addColorStop(.5,"rgba(255,164,212,"+.1*i+")"),l.addColorStop(.82,"rgba(240,136,200,"+.035*i+")"),l.addColorStop(1,"rgba(240,136,200,0)"),n.fillStyle=l,n.beginPath(),n.arc(0,0,r.R*1.16,0,it),n.fill(),n.rotate(o),n.globalCompositeOperation="lighter",n.globalAlpha=i*.8;let c=r.R*2;n.drawImage(ee.cloudTex,-r.R,-r.R,c,c),n.rotate(.8-o*1.5),n.globalAlpha=i*.3,n.drawImage(ee.cloudTex,-r.R*.88,-r.R*.88,c*.88,c*.88),n.rotate(-2.1+o*.8),n.globalAlpha=i*.13;let h=c*1.08;n.drawImage(ee.cloudTex,-h/2,-h/2,h,h),n.restore()}function Tr(n,e){return 1}function qm(n,e,t,i,r){if(i<=.001)return;let a=30*r*(.55+.45*i),s=.94+.06*Math.sin(performance.now()*.0022),o=n.createRadialGradient(e,t,0,e,t,a*3.3);o.addColorStop(0,"rgba(255,247,214,"+.68*i+")"),o.addColorStop(.26,"rgba(255,218,146,"+.34*i+")"),o.addColorStop(.62,"rgba(255,192,108,"+.11*i+")"),o.addColorStop(1,"rgba(255,178,90,0)"),n.fillStyle=o,n.beginPath(),n.arc(e,t,a*3.3,0,it),n.fill();let l=(u,m,g,M)=>{n.beginPath();for(let f=0;f<u*2;f++){let b=-Math.PI/2+M+f*Math.PI/u,v=f%2===0?m:g,_=e+Math.cos(b)*v,R=t+Math.sin(b)*v;f===0?n.moveTo(_,R):n.lineTo(_,R)}n.closePath()};n.save(),n.globalCompositeOperation="lighter",(u=>{let m=n.createLinearGradient(e-u,0,e+u,0);m.addColorStop(0,"rgba(255,214,140,0)"),m.addColorStop(.5,"rgba(255,246,214,"+.66*i+")"),m.addColorStop(1,"rgba(255,214,140,0)"),n.fillStyle=m,n.fillRect(e-u,t-.9*r,u*2,1.8*r),n.save(),n.translate(e,t),n.rotate(Math.PI/2),n.fillStyle=m,n.fillRect(-u*1.15,-.8*r,u*2.3,1.6*r),n.restore()})(a*2.6),n.restore(),n.save(),n.shadowColor="rgba(255,188,84,0.88)",n.shadowBlur=a*.62;let h=n.createLinearGradient(e,t-a,e,t+a);h.addColorStop(0,"rgba(255,242,178,"+.96*i+")"),h.addColorStop(.48,"rgba(255,205,98,"+.96*i+")"),h.addColorStop(1,"rgba(224,146,48,"+.92*i+")"),n.fillStyle=h,l(5,a*s,a*.43*s,0),n.fill(),n.restore();let p=n.createRadialGradient(e,t,0,e,t,a);p.addColorStop(0,"rgba(255,255,250,"+i+")"),p.addColorStop(.42,"rgba(255,246,204,"+i+")"),p.addColorStop(1,"rgba(255,216,130,"+.94*i+")"),n.fillStyle=p,l(5,a*.72*s,a*.3*s,0),n.fill(),n.fillStyle="rgba(255,255,248,"+.96*i+")",n.beginPath(),n.arc(e,t,a*.13,0,it),n.fill()}function Zm(){let e=ee.isMobile?3600:9e3,t=[];for(let i=0;i<e;i++){let r=Math.random(),a=r<.54?0:r<.79?1:r<.83?2:r<.91?3:r<.965?4:r<.985?5:6,s=a===2?Ct(3.2,5.4):a===5?Ct(3,5.1):a===6?Ct(2.3,4.3):a===1?Ct(1.35,2.45):a===4?Ct(1.05,2.5):a===0?Ct(2,4.8):Ct(1.05,2.1);t.push({idx:i,kind:a,size:s,color:km(a),pink:Gu(),delay:Math.random(),cloudAngle:Math.random()*it,cloudR:Math.sqrt(Math.random())*.98,cloudSpin:Ct(-.8,.8),burstAngle:Math.random()*it,burstDist:.14+.86*Math.random(),burstSpin:Ct(-1.4,1.4),swirl:Ct(-1,1),lift:Ct(.5,1),tw:Math.random()*it,twSpeed:Ct(1.8,4.2),order:.5,tx:0,ty:0,tnx:0,tny:0,sprite:0})}return t}function Jm(){let n=ee.skel,e=ee.treeRibbonPts,t=ee.minD,i=n.bottomY+(n.topY-n.bottomY)*.012,r=n.topY+(n.bottomY-n.topY)*.072;for(let a of ee.parts){if((a.kind===1||a.kind===4||a.kind===6)&&a.idx%23===0){let p=Math.random()*it,u=ee.roseR*(.1+.42*Math.sqrt(Math.random()));a.tx=n.cx+Math.cos(p)*u,a.ty=n.topY+Math.sin(p)*u*.48,a.tnx=0,a.tny=1,a.order=.86+.1*Math.random(),a.sprite=1;continue}let s=Math.pow(Math.random(),.94),o=zi(i,r,s),l=ku(n,o)*(.91+.075*Math.random()),c=Math.random()*2-1;(a.kind===2||a.kind===3||a.kind===5||a.kind===6)&&Math.random()<.62&&(c=(c<0?-1:1)*(.52+.45*Math.random()));let h=n.cx+c*l;if(a.tx=h,a.ty=o,a.tnx=c,a.tny=s,a.sprite=a.kind===2||a.kind===5?.92+.36*Math.random():a.kind===6?.85+.35*Math.random():1,a.order=$t(.43*s+.33*(1-Math.abs(c))+.24*Math.random(),0,1),(a.kind===1||a.kind===3)&&e&&e.length&&Math.random()<.34){let p=Math.floor(Math.random()*e.length),u=e[p];a.tx=u[0]+Ct(-2.2,2.2),a.ty=u[1]+Ct(-2.2,2.2),a.tnx=(u[0]-n.cx)/Math.max(1,n.baseHW||t*.2),a.tny=.6,a.order=$t(.1+.66*(p/e.length)+.12*Math.random(),0,1),a.sprite=3}}}function Km(n,e){if(e<je.bloomStart)return;let t=ee.skel,i=ee.w,r=ee.h,a=ee.minD,s=ee.cloud,o=ee.sc,l=s.x,c=s.y,h=s.R,p=s.R*s.sq,u=ee.roseHoldX,m=ee.roseHoldY,g=Math.max(1,t.bottomY-t.topY);n.save(),n.globalCompositeOperation="lighter";for(let M=0;M<ee.parts.length;M++){let f=ee.parts[M],b=f.cloudAngle+f.cloudSpin*e,v=f.cloudR,_=l+Math.cos(b)*h*v,R=c+Math.sin(b)*p*v,w=Tm($t((e-je.bloomStart-f.delay*.25)/1.1,0,1)),C=f.burstAngle+e*(.22+.34*(1-f.burstDist))*(f.burstSpin>0?1:-1),N=(.045+.245*f.burstDist)*a*w*(.9+.1*Math.sin(e*1.4+f.tw)),V=u+Math.cos(C)*N*1.05,H=m+Math.sin(C)*N*.56-w*.015*a,j=ut(je.bloomStart,je.bloomStart+.4,e)*(.44+.34*w)*(.58+.42*Math.sin(e*f.twSpeed+f.tw));j<0&&(j=0);let se=f.pink[0],k=f.pink[1],te=f.pink[2],re=se,_e=k,Pe=te,ce=ut(je.roseOut+f.delay*.22,je.cloudFull+f.delay*.16,e);if(ce>0){let K=Math.sin(ce*Math.PI)*a*.022*f.swirl;V+=(_-V)*ce+K,H+=(R-H)*ce+Math.sin(ce*Math.PI)*a*.03,j=Math.max(j*(1-ce),ce*(.4+.45*Math.sin(f.twSpeed?e*f.twSpeed+f.tw:e+f.tw)))}let he=0;if(e>=je.fillStart){let K=je.fillStart+f.order*1.38,Se=ut(K,K+.95,e);if(he=Se,Se>0){let L=1-Se,P=(f.tx-t.cx)/Math.max(1,t.baseHW),$=a*.042*f.lift,de=l+$t(P,-1.5,1.5)*h*(.22+.3*f.cloudR)+f.swirl*a*.012,W=c+(f.cloudR-.46)*p*.85,ie=f.tx,X=f.ty,q=zi(de,ie,.32)+f.swirl*a*.05,ne=zi(W,X,.3)-$,ge=ie+(P>=0?1:-1)*a*.03*(.3+.7*(1-f.tny)),ve=X+a*.02,A=L*L*L*de+3*L*L*Se*q+3*L*Se*Se*ge+Se*Se*Se*ie,oe=L*L*L*W+3*L*L*Se*ne+3*L*Se*Se*ve+Se*Se*Se*X;V=A,H=oe;let Q=ut(.16,.82,Se);re=se+(f.color[0]-se)*Q,_e=k+(f.color[1]-k)*Q,Pe=te+(f.color[2]-te)*Q,Se>=1?(V=f.tx+Math.sin(e*.8+f.tw)*1.1,H=f.ty+Math.sin(e*1.15+f.tw)*.9,j=.78+.22*Math.sin(e*f.twSpeed+f.tw)):j=(.6+.4*Math.sin(e*f.twSpeed+f.tw))*ut(0,.14,Se)}}if(j<=.015)continue;let me=Tr(V,H);if(me<=.015)continue;j*=me,j>1&&(j=1);let J=he>=.9;if(n.globalCompositeOperation=J&&(f.kind===0||f.kind===2||f.kind===3||f.kind===5||f.kind===6)?"source-over":"lighter",n.globalAlpha=j*(J?1:.82),J&&f.kind===1){let K=f.size*3.7*o;n.globalAlpha=j*.86,n.drawImage(ee.lightSprite,V-K/2,H-K/2,K,K),n.globalAlpha=j,n.fillStyle=Zn([Math.min(255,re+18),Math.min(255,_e+18),Math.min(255,Pe+18)]);let Se=f.size*1.05*o;n.fillRect(V-Se/2,H-Se/2,Se,Se)}else if(J&&(f.kind===2||f.kind===5)){let K=f.size*1.14*o*f.sprite;n.drawImage(f.kind===2?ee.redBauble:ee.goldBauble,V-K,H-K,K*2,K*2)}else if(J&&f.kind===6){let K=f.size*1.35*o*f.sprite;n.globalAlpha=j*.92,n.drawImage(ee.snowSprite,V-K,H-K,K*2,K*2)}else if(J&&f.kind===4){let K=f.size*1.05*o;n.fillStyle=Zn([re,_e,Pe]),n.fillRect(V-K*.16,H-K*1.35,K*.32,K*2.7),n.fillRect(V-K*1.35,H-K*.16,K*2.7,K*.32)}else if(J&&f.kind===0){let K=f.size*o;n.fillStyle=Zn([re,_e,Pe]),n.fillRect(V-K*.62,H-K*.32,K*1.24,K*.64),n.fillStyle="rgba(106,154,116,"+.55*j+")",n.fillRect(V-K*.2,H-K*.58,K*.4,K*1.16)}else{let K=f.size*o*(J?1:.66);n.fillStyle=Zn([re,_e,Pe]),n.fillRect(V-K/2,H-K/2,K,K)}}n.restore()}function Qm(n,e,t,i){let r=ee.fallers,a=ee.isMobile?300:640;if(e>=je.climbStart&&e<=je.climbEnd+.05&&n>0){ee.emitAcc+=n*(ee.isMobile?170:330);let o=ee.sNow;for(;ee.emitAcc>=1;){if(ee.emitAcc-=1,o<=.01)continue;let l=Math.max(0,o-Math.pow(Math.random(),1.6)*.07),c=ch(l,t,i),h=Math.sin(l*it*Hu-Math.PI/2),p={x:c[0]+Ct(-13,13),y:c[1]+Ct(-11,11),vx:Ct(-24,28)-h*10,vy:Ct(10,38),g:Ct(10,24),life:0,max:Ct(2.8,5),size:Ct(1.75,3.45),ph:Ct(0,it),col:Gu(),swirl:Ct(-1,1)};r.length>=a?r[ee.emitIdx++%a]=p:r.push(p)}}$m(n,e)}function $m(n,e){let t=ee.fallers;if(t.length){ee.ctx.save(),ee.ctx.globalCompositeOperation="lighter";for(let i=t.length-1;i>=0;i--){let r=t[i];if(r.life+=n,r.life>=r.max||r.y>ee.h+20){t.splice(i,1);continue}r.vy+=r.g*n,r.x+=(r.vx+Math.sin(e*2.2+r.ph)*16*r.swirl)*n,r.y+=r.vy*n;let a=r.life/r.max,s=Math.pow(1-a,1.05)*(.68+.32*Math.sin(e*5+r.ph));if(s<=.02)continue;let o=Tr(r.x,r.y);if(o<=.01)continue;s*=o*ut(0,.12,a);let l=r.size*ee.sc;if(ee.ctx.globalAlpha=s,r.size>2.35){let c=l*5.6;ee.ctx.globalAlpha=s*.55,ee.ctx.drawImage(ee.lightSprite,r.x-c/2,r.y-c/2,c,c),ee.ctx.globalAlpha=s}ee.ctx.fillStyle=Zn(r.col),ee.ctx.beginPath(),ee.ctx.arc(r.x,r.y,l*.62,0,it),ee.ctx.fill(),r.size>2&&(ee.ctx.globalAlpha=s*.5,ee.ctx.fillRect(r.x-l*1.5,r.y-l*.16,l*3,l*.32),ee.ctx.fillRect(r.x-l*.16,r.y-l*1.5,l*.32,l*3))}ee.ctx.restore()}}function Vu(){let n=window.innerWidth,e=window.innerHeight,t=Math.min(n,e),i=null;try{i=ee.getSkeleton&&ee.getSkeleton()}catch{}(!i||!i.tiers||!i.tiers.length)&&(i=Fm(n,e)),i.baseHW=i.tiers[0].hw,ee.w=n,ee.h=e,ee.minD=t,ee.skel=i,ee.sc=$t(t/900,.72,1.22);let r=$t(t*.225,142,238)*(ee.isMobile?.88:1),a=r*.88;ee.gift={w:r,h:a,x:i.cx,y:Math.min(e-a*.95,i.bottomY-a*.44)},ee.roseR=$t(t*.15,82,162),ee.roseHoldX=i.cx,ee.roseHoldY=Math.max(i.topY+ee.roseR*.96,ee.roseR*.86+e*.03),ee.cloud={x:n*.5,y:Math.min(e*.93,i.bottomY+e*.095),R:n*.575,sq:ee.isMobile?.265:.205},ee.revealCx=i.cx,ee.revealCy=i.topY+(i.bottomY-i.topY)*.52,ee.feather=Math.max(150,t*.34),ee.maxR=Math.hypot(Math.max(ee.revealCx,n-ee.revealCx),Math.max(ee.revealCy,e-ee.revealCy))+ee.feather*.72,ee.treeRibbonPts=Hm(i),Jm()}function Wu(n){if(ee||window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches)return;let e=!!(n&&n.isMobile),t=document.createElement("div");t.id="noel-intro",t.setAttribute("aria-hidden","true"),Object.assign(t.style,{position:"fixed",inset:"0",zIndex:"9999",cursor:"pointer",overflow:"hidden",background:"transparent"});let i=document.createElement("div");Object.assign(i.style,{position:"absolute",inset:"0",willChange:"mask-image, -webkit-mask-image"});let r=document.createElement("div");Object.assign(r.style,{position:"absolute",inset:"0",background:"radial-gradient(125% 95% at 50% 60%, #090812 0%, #04050d 54%, #02030a 100%)"});let a=document.createElement("canvas");Object.assign(a.style,{position:"absolute",inset:"0",width:"100%",height:"100%"}),i.appendChild(r),i.appendChild(a),t.appendChild(i),document.body.appendChild(t);let s=a.getContext("2d"),o=Math.min(window.devicePixelRatio||1,2),l=()=>{a.width=Math.max(1,Math.floor(window.innerWidth*o)),a.height=Math.max(1,Math.floor(window.innerHeight*o)),ee&&Vu()};ee={active:!0,start:performance.now(),stage:t,veil:i,dark:r,canvas:a,ctx:s,dpr:o,isMobile:e,getSkeleton:n&&n.getSkeleton||null,onFinish:n&&n.onFinish||null,onReveal:n&&n.onReveal||null,revealed:!1,revealK:0,holeR:0,feather:160,lastT:null,emitAcc:0,emitIdx:0,sNow:0,fallers:[],resize:l},ee.cloudTex=Pm(e),ee.galaxyTex=Cm(),ee.lightSprite=Am(),ee.redBauble=Fu("#ff6b5d","#a41622","#ffd4b2"),ee.goldBauble=Fu("#ffe28a","#b7781e","#fff9dd"),ee.snowSprite=Rm();let c=[],h=e?90:170;for(let p=0;p<h;p++){let u=Math.random()*it,m=.86+Math.random()*.34;c.push({a:u,r:m,sz:Ct(.75,1.7),ph:Ct(0,it),sp:Ct(1.6,4.2),col:Math.random()<.55?[255,224,236]:Math.random()<.55?[255,244,228]:[255,212,170]})}ee.roseSparkles=c,ee.parts=Zm(),window.__NOEL_DEBUG__&&(window.__noelDebug=()=>({sk:ee.skel,roseHoldY:ee.roseHoldY,roseHoldX:ee.roseHoldX,roseR:ee.roseR,cloud:ee.cloud,gift:ee.gift,parts:ee.parts.length})),ee.bgStars=[];for(let p=0;p<90;p++)ee.bgStars.push({x:Math.random(),y:Math.random()*.86,r:Math.random()*1.2+.3,a:Math.random()*.34+.05,ph:Math.random()*it});l(),window.addEventListener("resize",l),t.addEventListener("pointerdown",()=>Xu(),{once:!0}),hh()}function hh(){if(!ee||!ee.active)return;let n=Math.max(0,(performance.now()-ee.start)/1e3),e=ee.lastT==null?0:$t(n-ee.lastT,0,.05);ee.lastT=n;let{ctx:t,dpr:i,isMobile:r}=ee,a=window.innerWidth,s=window.innerHeight;(a!==ee.w||s!==ee.h)&&Vu();let o=ee.minD,l=ee.sc,c=ee.skel;if(t.setTransform(i,0,0,i,0,0),t.clearRect(0,0,a,s),n>=je.revealStart){if(!ee.revealed){ee.revealed=!0;try{ee.onReveal&&ee.onReveal()}catch{}}ee.revealK=ut(je.revealStart,je.revealEnd,n),ee.holeR=(ee.maxR+ee.feather*.45)*Math.pow(ee.revealK,1.12);let N=Math.max(0,ee.holeR-ee.feather*.32),V=ee.holeR+ee.feather,H="radial-gradient(circle at "+ee.revealCx.toFixed(1)+"px "+ee.revealCy.toFixed(1)+"px, rgba(0,0,0,0) "+N.toFixed(1)+"px, rgba(0,0,0,1) "+V.toFixed(1)+"px)";ee.veil.style.webkitMaskImage=H,ee.veil.style.maskImage=H}if(ee.revealK<1){t.save(),t.globalCompositeOperation="lighter";for(let N=0;N<ee.bgStars.length;N++){let V=ee.bgStars[N],H=V.x*a,j=V.y*s,se=Tr(H,j);se<=.01||(t.globalAlpha=V.a*se*(.65+.35*Math.sin(n*1.7+V.ph)),t.fillStyle="#a9c0dd",t.fillRect(H,j,V.r,V.r))}t.restore()}let h=Tr(Math.max(0,c.cx-a*.5),s*.5)*1;Bm(t,n,a,s,r);let p=$t((n-je.climbStart)/(je.climbEnd-je.climbStart),0,1),u=n<je.climbStart?0:n>=je.climbEnd?1:wm(p);ee.sNow=u;let m=ut(je.bloomStart,je.bloomEnd,n),g=ut(.34,1,u),M=Math.max(g,ut(je.climbEnd-.1,je.bloomStart+.28,n)),f=ut(.3,.42,u)*(1-ut(je.roseOut,je.roseOut+.32,n)),b=ch(u,a,s),v=ut(je.climbEnd-.16,je.climbEnd+.24,n),_=zi(b[0],ee.roseHoldX,v),R=zi(b[1],ee.roseHoldY,v),w=1,C=1-ut(1.6,2.42,n);if(C>.01&&(t.save(),t.globalCompositeOperation="lighter",t.globalAlpha=C,t.globalCompositeOperation="source-over",Lm(t,n,ee.gift,l),t.restore()),n>je.roseOut&&Ym(t,n,1),f>.01){let N=(ut(.52,.86,u)*.52+m*.22)*(1-ut(je.roseOut,je.roseOut+.42,n)),V=Tr(_,R);if(N>.01&&V>.01){let H=ee.roseR*(1.55+.95*m+.35*M);t.save(),t.globalCompositeOperation="lighter",t.translate(_,R),t.rotate(n*.14+.6),t.globalAlpha=N*V,t.drawImage(ee.galaxyTex,-H,-H,H*2,H*2),t.restore()}}if(n>=je.climbStart){let N=1-.86*ut(je.bloomStart,je.bloomStart+.32,n)*(1-ut(je.skelStart-.25,je.skelStart+.25,n)),V=1-ut(je.ribbonFillStart+.1,je.ribbonFillStart+.75,n),H=N*V*Tr(c.cx,s*.5);Xm(t,n,u,a,s,H);let j=(1-ut(.4,.64,u))*ut(je.flash-.08,je.flash+.12,n);if(j>.01&&(t.save(),t.globalCompositeOperation="lighter",jm(t,b[0],b[1],n,j,l),t.restore()),n>=je.flash-.08&&n<=je.flashEnd){let se=Math.sin($t((n-je.flash)/.36,0,1)*Math.PI),k=ee.gift.y-ee.gift.h*.5;t.save(),t.globalCompositeOperation="lighter";let te=t.createRadialGradient(ee.gift.x,k,0,ee.gift.x,k,ee.gift.w*1.45);te.addColorStop(0,"rgba(255,255,255,"+.94*se+")"),te.addColorStop(.34,"rgba(255,206,232,"+.56*se+")"),te.addColorStop(1,"rgba(255,150,200,0)"),t.fillStyle=te,t.beginPath(),t.arc(ee.gift.x,k,ee.gift.w*1.45,0,it),t.fill(),t.restore()}}if(Qm(e,n,a,s),f>.01){let N=Tr(_,R),V=f*N;if(V>.01){let H=(n-je.climbStart)*.17+.35*(1-m);Om(t,_,R,ee.roseR,M,m,H,V),t.save(),t.globalCompositeOperation="lighter";let j=.3+.7*$t(M,0,1),se=ee.roseR*j*(.36+.64*m)*.94,k=ee.roseSparkles.length;for(let te=0;te<k;te++){let re=ee.roseSparkles[te],_e=re.a+H*.9,Pe=re.r*se,ce=_+Math.cos(_e)*Pe,he=R+Math.sin(_e)*Pe,me=.35+.65*Math.sin(n*re.sp+re.ph);if(me<=.05)continue;t.globalAlpha=$t(V*me*.68,0,1);let J=re.sz*l*(.7+.5*me);t.fillStyle=Zn(re.col),t.fillRect(ce-J/2,he-J/2,J,J),re.sz>1.7&&me>.72&&(t.globalAlpha=$t(V*me*.42,0,1),t.fillRect(ce-J*1.5,he-J*.16,J*3,J*.32),t.fillRect(ce-J*.16,he-J*1.5,J*.32,J*3))}t.restore()}}Gm(t,n,w),Vm(t,n,w),Km(t,n),qm(t,c.cx,c.topY,ut(je.fillEnd-.1,je.fillEnd+.54,n)*w,l),n>=je.total&&Xu()}function Xu(){if(!ee||!ee.active)return;ee.active=!1;try{ee.resize&&window.removeEventListener("resize",ee.resize)}catch{}let n=ee.stage;if(n){n.style.pointerEvents="none";try{n.remove()}catch{}}let e=ee.onFinish;if(ee.onFinish=null,ee.onReveal=null,e)try{e()}catch{}}var Zo={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var hi=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},e0=new ga(-1,1,1,-1,0,1),dh=class extends St{constructor(){super(),this.setAttribute("position",new $e([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new $e([0,2,0,0,2,0],2))}},t0=new dh,Ra=class{constructor(e){this._mesh=new st(t0,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,e0)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var Jo=class extends hi{constructor(e,t){super(),this.textureID=t!==void 0?t:"tDiffuse",e instanceof tn?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=wa.clone(e.uniforms),this.material=new tn({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this.fsQuad=new Ra(this.material)}render(e,t,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this.fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var ms=class extends hi{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,i){let r=e.getContext(),a=e.state;a.buffers.color.setMask(!1),a.buffers.depth.setMask(!1),a.buffers.color.setLocked(!0),a.buffers.depth.setLocked(!0);let s,o;this.inverse?(s=0,o=1):(s=1,o=0),a.buffers.stencil.setTest(!0),a.buffers.stencil.setOp(r.REPLACE,r.REPLACE,r.REPLACE),a.buffers.stencil.setFunc(r.ALWAYS,s,4294967295),a.buffers.stencil.setClear(o),a.buffers.stencil.setLocked(!0),e.setRenderTarget(i),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),a.buffers.color.setLocked(!1),a.buffers.depth.setLocked(!1),a.buffers.color.setMask(!0),a.buffers.depth.setMask(!0),a.buffers.stencil.setLocked(!1),a.buffers.stencil.setFunc(r.EQUAL,1,4294967295),a.buffers.stencil.setOp(r.KEEP,r.KEEP,r.KEEP),a.buffers.stencil.setLocked(!0)}},Ko=class extends hi{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var Qo=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let i=e.getSize(new Ee);this._width=i.width,this._height=i.height,t=new Rn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:ai}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Jo(Zo),this.copyPass.material.blending=mu,this.clock=new Ea}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());let t=this.renderer.getRenderTarget(),i=!1;for(let r=0,a=this.passes.length;r<a;r++){let s=this.passes[r];if(s.enabled!==!1){if(s.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(r),s.render(this.renderer,this.writeBuffer,this.readBuffer,e,i),s.needsSwap){if(i){let o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}ms!==void 0&&(s instanceof ms?i=!0:s instanceof Ko&&(i=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new Ee);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let i=this._width*this._pixelRatio,r=this._height*this._pixelRatio;this.renderTarget1.setSize(i,r),this.renderTarget2.setSize(i,r);for(let a=0;a<this.passes.length;a++)this.passes[a].setSize(i,r)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var $o=class extends hi{constructor(e,t,i=null,r=null,a=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=i,this.clearColor=r,this.clearAlpha=a,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new qe}render(e,t,i){let r=e.autoClear;e.autoClear=!1;let a,s;this.overrideMaterial!==null&&(s=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor)),this.clearAlpha!==null&&(a=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(a),this.overrideMaterial!==null&&(this.scene.overrideMaterial=s),e.autoClear=r}};var ju={name:"LuminosityHighPassShader",shaderID:"luminosityHighPass",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new qe(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var Ca=class n extends hi{constructor(e,t,i,r){super(),this.strength=t!==void 0?t:1,this.radius=i,this.threshold=r,this.resolution=e!==void 0?new Ee(e.x,e.y):new Ee(256,256),this.clearColor=new qe(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let a=Math.round(this.resolution.x/2),s=Math.round(this.resolution.y/2);this.renderTargetBright=new Rn(a,s,{type:ai}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let p=0;p<this.nMips;p++){let u=new Rn(a,s,{type:ai});u.texture.name="UnrealBloomPass.h"+p,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);let m=new Rn(a,s,{type:ai});m.texture.name="UnrealBloomPass.v"+p,m.texture.generateMipmaps=!1,this.renderTargetsVertical.push(m),a=Math.round(a/2),s=Math.round(s/2)}let o=ju;this.highPassUniforms=wa.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=r,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new tn({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let l=[3,5,7,9,11];a=Math.round(this.resolution.x/2),s=Math.round(this.resolution.y/2);for(let p=0;p<this.nMips;p++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(l[p])),this.separableBlurMaterials[p].uniforms.invSize.value=new Ee(1/a,1/s),a=Math.round(a/2),s=Math.round(s/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new D(1,1,1),new D(1,1,1),new D(1,1,1),new D(1,1,1),new D(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;let h=Zo;this.copyUniforms=wa.clone(h.uniforms),this.blendMaterial=new tn({uniforms:this.copyUniforms,vertexShader:h.vertexShader,fragmentShader:h.fragmentShader,blending:ft,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new qe,this.oldClearAlpha=1,this.basic=new Qt,this.fsQuad=new Ra(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(e,t){let i=Math.round(e/2),r=Math.round(t/2);this.renderTargetBright.setSize(i,r);for(let a=0;a<this.nMips;a++)this.renderTargetsHorizontal[a].setSize(i,r),this.renderTargetsVertical[a].setSize(i,r),this.separableBlurMaterials[a].uniforms.invSize.value=new Ee(1/i,1/r),i=Math.round(i/2),r=Math.round(r/2)}render(e,t,i,r,a){e.getClearColor(this._oldClearColor),this.oldClearAlpha=e.getClearAlpha();let s=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),a&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=i.texture,e.setRenderTarget(null),e.clear(),this.fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this.fsQuad.render(e);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=n.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this.fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=n.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this.fsQuad.render(e),o=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this.fsQuad.render(e),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,a&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(i),this.fsQuad.render(e)),e.setClearColor(this._oldClearColor,this.oldClearAlpha),e.autoClear=s}getSeperableBlurMaterial(e){let t=[];for(let i=0;i<e;i++)t.push(.39894*Math.exp(-.5*i*i/(e*e))/e);return new tn({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new Ee(.5,.5)},direction:{value:new Ee(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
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
				}`})}};Ca.BlurDirectionX=new Ee(1,0);Ca.BlurDirectionY=new Ee(0,1);var el=class extends ya{constructor(e=null){super();let t=new Gn;t.deleteAttribute("uv");let i=new Fi({side:Mn}),r=new Fi,a=5;e!==null&&e._useLegacyLights===!1&&(a=900);let s=new nr(16777215,a,28,2);s.position.set(.418,16.199,.3),this.add(s);let o=new st(t,i);o.position.set(-.757,13.219,.717),o.scale.set(31.713,28.305,28.591),this.add(o);let l=new st(t,r);l.position.set(-10.906,2.009,1.846),l.rotation.set(0,-.195,0),l.scale.set(2.328,7.905,4.651),this.add(l);let c=new st(t,r);c.position.set(-5.607,-.754,-.758),c.rotation.set(0,.994,0),c.scale.set(1.97,1.534,3.955),this.add(c);let h=new st(t,r);h.position.set(6.167,.857,7.803),h.rotation.set(0,.561,0),h.scale.set(3.927,6.285,3.687),this.add(h);let p=new st(t,r);p.position.set(-2.017,.018,6.124),p.rotation.set(0,.333,0),p.scale.set(2.002,4.566,2.064),this.add(p);let u=new st(t,r);u.position.set(2.291,-.756,-2.621),u.rotation.set(0,-.286,0),u.scale.set(1.546,1.552,1.496),this.add(u);let m=new st(t,r);m.position.set(-2.193,-.369,-5.547),m.rotation.set(0,.516,0),m.scale.set(3.875,3.487,2.986),this.add(m);let g=new st(t,Pa(50));g.position.set(-16.116,14.37,8.208),g.scale.set(.1,2.428,2.739),this.add(g);let M=new st(t,Pa(50));M.position.set(-16.109,18.021,-8.207),M.scale.set(.1,2.425,2.751),this.add(M);let f=new st(t,Pa(17));f.position.set(14.904,12.198,-1.832),f.scale.set(.15,4.265,6.331),this.add(f);let b=new st(t,Pa(43));b.position.set(-.462,8.89,14.52),b.scale.set(4.38,5.441,.088),this.add(b);let v=new st(t,Pa(20));v.position.set(3.235,11.486,-12.541),v.scale.set(2.5,2,.1),this.add(v);let _=new st(t,Pa(100));_.position.set(0,20,0),_.scale.set(1,.1,1),this.add(_)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function Pa(n){let e=new Qt;return e.color.setScalar(n),e}if(!window.__TREE_APP_BOOTED__){let c=function(){return i?Promise.resolve(null):new Promise(d=>{let x=indexedDB.open(t,1);x.onupgradeneeded=S=>{let E=S.target.result;E.objectStoreNames.contains("photos")||E.createObjectStore("photos",{keyPath:"id"}),E.objectStoreNames.contains("music")||E.createObjectStore("music",{keyPath:"id"})},x.onsuccess=S=>{l=S.target.result,d(l)},x.onerror=()=>d(null)})},h=function(d){if(!l)return null;let x=l.transaction("photos","readwrite"),S=Date.now()+Math.random().toString();return x.objectStore("photos").add({id:S,data:d}),S},p=function(){return i?Promise.resolve(i.photos||[]):l?new Promise(d=>{l.transaction("photos","readonly").objectStore("photos").getAll().onsuccess=x=>d(x.target.result)}):Promise.resolve([])},u=function(d){l&&l.transaction("photos","readwrite").objectStore("photos").delete(d)},m=function(){l&&l.transaction("photos","readwrite").objectStore("photos").clear()},g=function(d){if(!l)return;l.transaction("music","readwrite").objectStore("music").put({id:"bgm",data:d})},M=function(){return i&&i.music?Promise.resolve(f(i.music)):l?new Promise(d=>{l.transaction("music","readonly").objectStore("music").get("bgm").onsuccess=x=>d(x.target.result?x.target.result.data:null)}):Promise.resolve(null)},f=function(d){for(var x=d.split(","),S=x[0].match(/:(.*?);/)[1],E=atob(x[1]),I=E.length,y=new Uint8Array(I);I--;)y[I]=E.charCodeAt(I);return new Blob([y],{type:S})},pe=function(){document.body.classList.add("cyber-theme"),document.getElementById("slider-tree").max=nt?14e3:6e4,document.getElementById("slider-tree").value=r.particles.count,document.getElementById("slider-dust").value=r.particles.dustCount,document.getElementById("slider-snow-count").value=r.snow.count,document.getElementById("slider-snow-size").value=r.snow.sizeBase;let d=document.getElementById("input-line2");if(d.tagName==="INPUT"){let y=document.createElement("textarea");y.id="input-line2",y.className="input-glass",y.placeholder="第二行文字，可输入多行",y.setAttribute("oninput","updateTextConfig()"),d.replaceWith(y)}let x=document.getElementById("font-select");if(!x.querySelector('option[value="cyber"]')){let y=document.createElement("option");y.value="cyber",y.textContent="赛博浪漫",x.appendChild(y)}if(!document.getElementById("cyber-code")){let y=document.createElement("div");y.id="cyber-code",y.setAttribute("aria-hidden","true"),y.innerHTML='<div class="winter-brand">冬夜拾光</div><div class="winter-brand-sub">WINTER MEMORIES</div><div class="winter-brand-rule"></div><div class="winter-brand-caption">把回忆，藏进一树星光。</div>',document.getElementById("canvas-container").after(y)}let S=La();localStorage.getItem("v16_text_config")||(document.getElementById("display-line1").innerText=S.line1,document.getElementById("display-line2").innerText=S.line2),document.getElementById("toggle-ui-btn").textContent="⚙ 设置";let E=document.querySelector('button[onclick="triggerPhotoGrab()"]');E&&(E.textContent="放大照片 (X)");let I=document.querySelector("#mb-grab span");I&&(I.textContent="照片"),document.getElementById("dock-tree").addEventListener("click",()=>setMode("TREE")),document.getElementById("dock-scatter").addEventListener("click",()=>setMode("SCATTER")),document.getElementById("dock-heart").addEventListener("click",()=>setMode("HEART")),document.getElementById("dock-galaxy").addEventListener("click",()=>setMode("GALAXY")),document.getElementById("dock-photo").addEventListener("click",()=>focusNextPhoto()),document.getElementById("dock-settings").addEventListener("click",()=>toggleUI()),document.getElementById("photo-panel-manage").addEventListener("click",()=>openDeleteManager()),document.getElementById("photo-panel-input").addEventListener("change",y=>{ir(y.target.files),y.target.value=""}),nt||(a.uiVisible=!1,document.getElementById("left-sidebar").classList.add("panel-hidden"),document.querySelector(".bottom-left-panel").classList.add("panel-hidden"))},ir=function(d){Array.from(d||[]).forEach(x=>{if(!x.type.startsWith("image/"))return;let S=new FileReader;S.onload=E=>{let I=h(E.target.result);_t(E.target.result,I)},S.readAsDataURL(x)})},Dn=function(){let d=document.getElementById("photo-panel-list");if(!d)return;let x=C.filter(S=>S.type==="PHOTO");document.getElementById("photo-panel-count").textContent=x.length+" 张",d.innerHTML="",x.forEach((S,E)=>{let I=document.createElement("button");I.className="photo-list-button"+(a.focusTarget===S.mesh?" active":"");let y=document.createElement("img");y.alt="",y.src=S.source||S.roundTexture?.image?.toDataURL()||"";let U=document.createElement("span");U.textContent="回忆 "+String(E+1).padStart(2,"0"),I.append(y,U),I.addEventListener("click",()=>focusPhotoById(S.photoId)),d.appendChild(I)})},gs=function(){let d=document.getElementById("title-container"),x=!1,S=0,E=0,I=U=>{let T=d.getBoundingClientRect();x=!0,S=U.clientX-T.left,E=U.clientY-T.top,d.style.transform="none",d.style.right="auto",d.style.left=T.left+"px",d.style.top=T.top+"px"},y=U=>{if(!x)return;let T=window.innerWidth,O=window.innerHeight;d.style.left=Math.max(-30,Math.min(T-60,Math.round(U.clientX-S)))+"px",d.style.top=Math.max(0,Math.min(O-70,Math.round(U.clientY-E)))+"px"};d.addEventListener("pointerdown",U=>{try{d.setPointerCapture(U.pointerId)}catch{}I(U)}),d.addEventListener("pointermove",y),["pointerup","pointercancel","pointerleave"].forEach(U=>d.addEventListener(U,()=>{x=!1}))},La=function(){return{line1:"Merry Christmas",line2:nt?`TO: 特别的你
这个冬天希望你吃饱穿暖，
平平安安。
Merry Christmas。`:`TO: 特别的你

这个冬天希望你吃饱穿暖，
平平安安，
把回忆藏进这一树星光里。
Merry Christmas，冬夜快乐。`}},un=function(d,x,S){let E=nn.clamp((S-d)/(x-d),0,1);return E*E*(3-2*E)},Ar=function(d){ne.forEach(x=>{let S=x.userData.introKind==="core"?x.geometry.index?.count||x.geometry.attributes.position.count:x.userData.count;if(!S)return;let E=Math.floor(S*d);x.geometry.setDrawRange(0,x.userData.introKind==="core"?Math.floor(E/3)*3:E)})},vs=function(){window.matchMedia?.("(prefers-reduced-motion: reduce)").matches||(He.active=!0,He.start=performance.now(),He.tree=0,He.ribbon=0,He.heart=0,He.ground=0,He.dust=0,He.photos=0,He.codeTyped=-1,He.codeLines=Array.from(document.querySelectorAll("#cyber-code li")).map(d=>({element:d,html:d.innerHTML,text:d.textContent})),He.codeTotal=He.codeLines.reduce((d,x)=>d+x.text.length,0),He.line1=document.getElementById("display-line1").innerText,He.line2=document.getElementById("display-line2").innerText,He.line2Opacity=parseFloat(document.getElementById("display-line2").style.opacity)||1,document.getElementById("display-line1").textContent="",document.getElementById("display-line2").textContent="",Ar(0))},Jn=function(){He.active&&(He.active=!1,He.tree=1,He.ribbon=1,He.heart=1,He.ground=1,He.dust=1,He.photos=1,He.codeLines.forEach(d=>{d.element.innerHTML=d.html}),document.getElementById("display-line1").innerText=He.line1,document.getElementById("display-line2").innerText=He.line2,document.getElementById("display-line2").style.opacity=He.line2Opacity,Q?.userData.lidGroup&&(Q.userData.lidGroup.position.y=0),Q?.userData.light&&(Q.userData.light.intensity=.6),Ar(1))},ys=function(){if(!He.active)return;let d=(performance.now()-He.start)/1e3;if(d>=10){Jn();return}He.tree=un(2.2,7,d),He.ribbon=un(.6,3.8,d),He.heart=un(6.7,7.7,d),He.ground=un(2.6,4.4,d),He.dust=un(3.8,7.8,d),He.photos=un(4.8,6.5,d);let x=Math.floor(un(0,6.4,d)*He.codeTotal);if(x!==He.codeTyped){He.codeTyped=x;let S=x,E=-1;He.codeLines.forEach((y,U)=>{let T=Math.max(0,Math.min(y.text.length,S));y.element.textContent=y.text.slice(0,T),S-=T,T<y.text.length&&E<0&&(E=U)}),E<0&&(E=He.codeLines.length-1);let I=He.codeLines[E];if(I){let y=document.createElement("span");y.className="code-cursor",y.textContent=I.element.textContent,I.element.replaceChildren(y)}}document.getElementById("display-line1").textContent=He.line1.slice(0,Math.floor(un(7,8.7,d)*He.line1.length)),document.getElementById("display-line2").textContent=He.line2.slice(0,Math.floor(un(8.1,9.8,d)*He.line2.length)),Q?.userData.lidGroup&&(Q.userData.lidGroup.position.y=.65*un(.2,1.1,d)*(1-un(3.8,5.4,d))),Q?.userData.light&&(Q.userData.light.intensity=.6+4*un(.4,1.4,d)*(1-un(4.5,7,d))),Ar(He.ribbon)},_s=function(){let d=window.innerWidth,x=window.innerHeight;if(!w||!v||!r||!r.particles)return null;w.updateMatrixWorld(!0),v.updateMatrixWorld(!0);let S=r.particles.treeHeight,E=r.particles.treeRadius,I=(O,G,z=0)=>{let B=new D(O,G,z).applyMatrix4(w.matrixWorld).project(v);return[(B.x*.5+.5)*d,(1-(B.y*.5+.5))*x]},y=[];for(let O=0;O<=8;O++){let G=O/8,z=-S/2+3.8+G*(S-4.5),B=4-G*1.1,ae=E*Math.pow(1-G,.86)+.18,Y=z-B*.52,le=I(0,Y),we=I(ae*1.02,Y),Te=I(0,z);y.push({cy:le[1],top:Te[1],hw:Math.abs(we[0]-le[0]),t:G})}y.sort((O,G)=>G.cy-O.cy);let U=I(0,S/2+1.45,0),T=I(0,-S/2+3.8-4*.52,0);return{cx:I(0,0,0)[0],topY:U[1],bottomY:T[1],tiers:y,w:d,h:x}},bi=function(){let d=JSON.parse(localStorage.getItem("v16_text_config")),x=La(),S=d&&d.line1==="把回忆，"&&d.line2==="藏进一树星光。"&&(d.fontKey||"style1")==="style1"||d&&d.line1==="Merry Christmas"&&typeof d.line2=="string"&&(d.line2.includes("折成一棵粉色的树")||d.line2.includes("极光与星海")||d.line2.includes("发光的树"));d&&!S?(document.getElementById("input-line1").value=d.line1||"",document.getElementById("input-line2").value=d.line2||"",document.getElementById("font-select").value=d.fontKey||"cyber",document.getElementById("slider-fontsize").value=d.size||100,document.getElementById("color-picker").value=d.color||"#ffd5ea",rr(d.fontKey,d.line1,d.line2,d.size,d.color)):(S&&localStorage.removeItem("v16_text_config"),document.getElementById("input-line1").value=x.line1,document.getElementById("input-line2").value=x.line2,document.getElementById("font-select").value="cyber",document.getElementById("color-picker").value="#e8f3ff",rr("cyber",x.line1,x.line2,100,"#e8f3ff"))},rr=function(d,x,S,E,I){let y=o[d]||o.style1,U=document.getElementById("display-line1"),T=document.getElementById("display-line2"),O=document.getElementById("title-container"),G=Number(E)||100;if(O.classList.toggle("cyber-copy",d==="cyber"),U.innerText=x,T.innerText=S,U.style.color=I,T.style.color=I,U.style.textTransform=y.transform,T.style.textTransform=y.transform,d==="cyber"){O.style.fontFamily="'Great Vibes','Snell Roundhand',cursive",U.style.fontFamily="'Great Vibes','Snell Roundhand',cursive",T.style.fontFamily="'Ma Shan Zheng','STKaiti','KaiTi',cursive",U.style.fontSize=(nt?.37:.52)*G+"px",T.style.fontSize=(nt?.17:.185)*G+"px",U.style.letterSpacing="1px",T.style.letterSpacing=nt?"2px":"3px",U.style.lineHeight="1.15",T.style.lineHeight=nt?"1.55":"1.75",U.style.whiteSpace="nowrap",T.style.whiteSpace="pre-line",T.style.marginTop=nt?"8px":"20px",T.style.opacity=".88",U.style.textShadow="0 0 20px rgba(124,190,255,.34), 0 0 42px rgba(255,221,157,.12)",T.style.textShadow="0 0 12px rgba(138,199,255,.24), 0 1px 2px rgba(1,6,18,.85)";return}O.style.fontFamily=y.font,U.style.fontFamily="inherit",T.style.fontFamily="inherit",U.style.letterSpacing=y.spacing,T.style.letterSpacing=y.spacing,U.style.textShadow=y.shadow,T.style.textShadow=y.shadow,U.style.lineHeight="1.45",T.style.lineHeight="1.45",U.style.whiteSpace="nowrap",T.style.whiteSpace="pre-line",T.style.marginTop="2px",T.style.opacity="1";let z=nt?.34:.48;U.style.fontSize=z*G+"px",T.style.fontSize=z*G+"px"},Ms=function(){if(!(Ue||!ie.src))try{Re||(Re=new(window.AudioContext||window.webkitAudioContext));let d=Re.createMediaElementSource(ie);Ue=Re.createAnalyser(),Ue.fftSize=256,Ue.smoothingTimeConstant=.78,d.connect(Ue),Ue.connect(Re.destination),Ge=new Uint8Array(Ue.frequencyBinCount)}catch(d){console.warn("audio analyser unavailable",d),Ue=null}},Si=function(){Ms(),Re&&Re.state==="suspended"&&Re.resume()},Ei=function(d){document.getElementById("play-btn").innerText=d?"⏸":"⏯"},ln=function(){let d=document.getElementById("gesture-hint");if(!d)return;let S={TREE:"聚合 (圣诞树)",SCATTER:"散开 (星云)",HEART:"心愿 (爱心)",GALAXY:"星河 (漫游)",FOCUS:"放大照片"}[a.mode]||a.mode,E=typeof nt<"u"&&nt,I=window.__treeDebug&&window.__treeDebug.gestureState,y={TREE:"握拳",SCATTER:"张手",HEART:"比心🫰",GALAXY:"双手张开"},U={TREE:"圣诞树",SCATTER:"星云",HEART:"爱心",GALAXY:"星河"},T;if(a.gestureNotice&&performance.now()<a.gestureNoticeUntil)T=" · "+a.gestureNotice;else if(a.gestureLock){let z=I&&I.holdCandidate&&I.holdCandidate!==I.lockedMode&&I.holdMs>60?I.holdCandidate:null;if(z){let B=Math.min(99,Math.round(I.holdMs/Pt.switchHoldMs*100)),ae=Math.max(0,(Pt.switchHoldMs-I.holdMs)/1e3);T=E?" · 🔒 保持"+y[z]+" "+B+"% → "+U[z]:" · 🔒 保持「"+y[z]+"」"+B+"%（再保持 "+ae.toFixed(1)+" 秒 → "+U[z]+"）"}else{let B=a.mode==="GALAXY"?"，单手掌心✋朝向镜头，上下左右移动画面 · 双手左右开合缩放 · 单手捏合抓照片 · ☝ 食指左右滑换照片":a.mode==="SCATTER"?"，五指捏合缩小 / 五指张开放大":a.mode==="HEART"?"，移动手可移动爱心，五指捏合缩小 / 五指张开放大 / 滚轮或双手捏合缩放":"";T=E?a.mode==="GALAXY"?" · 🔒 星河 · 上下左右移动画面 / 捏合抓照片 / ☝ 换照片":a.mode==="SCATTER"?" · 🔒 星云 · 五指捏合缩小 / 张开放大":a.mode==="HEART"?" · 🔒 爱心 · 五指捏合缩小 / 张开放大":" · 🔒 已锁定 · 保持下一个手势约 1 秒可切换":" · 🔒 已锁定："+S+B+" / 保持另一个手势约 1 秒直接切换"}}else a.mode==="FOCUS"?T=E?" · ☝ 食指左右滑换照片":" · ☝ 食指左右滑：左滑下一张 / 右滑上一张 · 握拳或张手可离开相框":a.mode==="GALAXY"?T=E?" · 上下左右移动画面 / 捏合抓照片 / ☝ 换照片":" · 单手掌心✋朝镜头，上下左右移画面 / 单手捏合抓照片 / ☝ 食指左右滑换照片 / 双手左右开合缩放":a.mode==="SCATTER"?T=E?" · 五指捏合缩小 / 张开放大":" · 五指捏合缩小 / 五指张开放大":a.mode==="HEART"?T=E?" · 五指捏合缩小 / 张开放大 / 移动手移爱心":" · 五指捏合缩小 / 五指张开放大 / 移动手可移动爱心":T=E?" · 可做手势选择":" · 未锁定，可做手势选择";let O=typeof Es=="function"?Es():"",G="状态: "+S+T+O;d.innerText!==G&&(d.innerText=G)},xs=function(){let d=document.getElementById("canvas-container");b=new ya;let x=document.createElement("canvas");x.width=768,x.height=768;let S=x.getContext("2d"),E=S.createRadialGradient(414,300,22,384,384,590);E.addColorStop(0,"#3d695e"),E.addColorStop(.28,"#335f55"),E.addColorStop(.55,"#2b5149"),E.addColorStop(.8,"#22413b"),E.addColorStop(1,"#17322e"),S.fillStyle=E,S.fillRect(0,0,768,768);let I=xe(17170);for(let U=0;U<8200;U++){let T=I()*768,O=I()*768,G=.012+I()*.024;S.fillStyle=I()<.54?`rgba(214,238,226,${G})`:`rgba(8,30,27,${G})`,S.fillRect(T,O,1+I()*1.6,1+I()*1.6)}let y=new xr(x);y.colorSpace=Vt,b.background=y,b.fog=new Ro(1982779,.00125),v=new mn(42,window.innerWidth/window.innerHeight,.1,1e3),v.position.set(0,nt?1:2,nt?68:48),_=new rs({antialias:!nt,alpha:!1,powerPreference:"high-performance"}),_.setSize(window.innerWidth,window.innerHeight),_.setPixelRatio(Math.min(window.devicePixelRatio,nt?1.25:1.5)),_.toneMapping=ih,_.toneMappingExposure=1.06,d.appendChild(_.domElement),w=new Kt,w.position.set(0,nt?-2.2:2.35,0),b.add(w)},bs=function(){let d=new va(_);b.environment=d.fromScene(new el,.04).texture},F=function(){b.add(new Go(16773338,.88));let d=new nr(16763257,2.2,26);d.position.set(0,4,7),w.add(d);let x=new fs(16770227,720);x.position.set(26,36,42),x.angle=.52,x.penumbra=.55,b.add(x);let S=new fs(10999237,380);S.position.set(-28,16,22),b.add(S);let E=new ko(16773595,.82);E.position.set(0,0,50),b.add(E)},ue=function(){let d=new $o(b,v),x=new Ca(new Ee(window.innerWidth,window.innerHeight),1.5,.4,.85);x.threshold=.66,x.strength=nt?.46:.6,x.radius=.58,R=new Qo(_),R.addPass(d),R.addPass(x)},ye=function(){let d=(dt,fn=!1)=>{let rn=new xr(dt);return rn.colorSpace=Vt,rn.needsUpdate=!0,fn&&(rn.wrapS=rn.wrapT=ns),rn},x=document.createElement("canvas");x.width=128,x.height=128;let S=x.getContext("2d");S.fillStyle="#ffffff",S.fillRect(0,0,128,128),S.fillStyle="#880000",S.beginPath();for(let dt=-128;dt<256;dt+=32)S.moveTo(dt,0),S.lineTo(dt+32,128),S.lineTo(dt+16,128),S.lineTo(dt-16,0);S.fill(),re=d(x,!0),re.repeat.set(3,3);let E=document.createElement("canvas");E.width=256,E.height=256;let I=E.getContext("2d"),y=I.createRadialGradient(128,128,0,128,128,128);y.addColorStop(0,"rgba(255,255,255,1)"),y.addColorStop(.15,"rgba(255,246,220,.68)"),y.addColorStop(.42,"rgba(255,205,125,.18)"),y.addColorStop(1,"rgba(255,177,82,0)"),I.fillStyle=y,I.fillRect(0,0,256,256),_e=d(E);let U=document.createElement("canvas");U.width=128,U.height=128;let T=U.getContext("2d"),O=T.createRadialGradient(64,64,0,64,64,64);O.addColorStop(0,"rgba(255,255,255,1)"),O.addColorStop(.12,"rgba(255,247,226,.95)"),O.addColorStop(.34,"rgba(255,216,140,.30)"),O.addColorStop(1,"rgba(255,188,94,0)"),T.fillStyle=O,T.fillRect(0,0,128,128),Pe=d(U);let G=(dt,fn,rn,Bn,Ai,Ri,Oa)=>{dt.beginPath();for(let Vi=0;Vi<10;Vi++){let Dr=-Math.PI/2+Vi*Math.PI/5,Nr=Vi%2===0?Bn:Ai,Ba=fn+Math.cos(Dr)*Nr,Fa=rn+Math.sin(Dr)*Nr;Vi===0?dt.moveTo(Ba,Fa):dt.lineTo(Ba,Fa)}dt.closePath(),dt.fillStyle=Ri,Oa&&(dt.strokeStyle=Oa,dt.lineWidth=Math.max(2,Bn*.045),dt.stroke()),dt.fill()},z=document.createElement("canvas");z.width=256,z.height=256;let B=z.getContext("2d");B.drawImage(E,32,32,192,192),B.save(),B.shadowColor="#ffd47c",B.shadowBlur=26,G(B,128,128,78,32,"#fff1bd","#ffd37a"),B.restore(),G(B,128,128,43,18,"#ffffff",null),ce=d(z);let ae=document.createElement("canvas");ae.width=512,ae.height=512;let Y=ae.getContext("2d"),le=Y.createRadialGradient(256,256,0,256,256,256);le.addColorStop(0,"rgba(255,249,224,.96)"),le.addColorStop(.17,"rgba(255,214,120,.52)"),le.addColorStop(.48,"rgba(255,170,60,.13)"),le.addColorStop(1,"rgba(255,150,40,0)"),Y.fillStyle=le,Y.fillRect(0,0,512,512),Y.save(),Y.shadowColor="#ffce5a",Y.shadowBlur=42;let we=Y.createRadialGradient(256,248,6,256,256,175);we.addColorStop(0,"#fffbe8"),we.addColorStop(.42,"#ffedaa"),we.addColorStop(.74,"#f4c348"),we.addColorStop(1,"#d3931d"),G(Y,256,256,176,61,we,"#ffe9a0"),Y.restore(),Y.save(),Y.shadowColor="#fff6d0",Y.shadowBlur=16,G(Y,256,256,92,34,"rgba(255,250,226,.92)",null),Y.restore(),me=d(ae);let Te=document.createElement("canvas");Te.width=512,Te.height=128;let Ae=Te.getContext("2d"),Ie=Ae.createLinearGradient(0,0,512,0);Ie.addColorStop(0,"rgba(255,196,96,0)"),Ie.addColorStop(.28,"rgba(255,211,126,.14)"),Ie.addColorStop(.465,"rgba(255,239,197,.86)"),Ie.addColorStop(.5,"rgba(255,255,255,1)"),Ie.addColorStop(.535,"rgba(255,239,197,.86)"),Ie.addColorStop(.72,"rgba(255,211,126,.14)"),Ie.addColorStop(1,"rgba(255,196,96,0)"),Ae.fillStyle=Ie,Ae.fillRect(0,58,512,12);let ze=Ae.createLinearGradient(0,0,0,128);ze.addColorStop(0,"rgba(0,0,0,0)"),ze.addColorStop(.43,"rgba(0,0,0,.16)"),ze.addColorStop(.5,"rgba(0,0,0,1)"),ze.addColorStop(.57,"rgba(0,0,0,.16)"),ze.addColorStop(1,"rgba(0,0,0,0)"),Ae.globalCompositeOperation="destination-in",Ae.fillStyle=ze,Ae.fillRect(0,0,512,128),J=d(Te);let Qe=document.createElement("canvas");Qe.width=256,Qe.height=256;let Ne=Qe.getContext("2d"),Xe=(dt,fn,rn)=>{Ne.save(),Ne.translate(128,128),Ne.strokeStyle=dt,Ne.lineWidth=fn,Ne.lineCap="round",Ne.shadowColor="#cfe9df",Ne.shadowBlur=rn;for(let Bn=0;Bn<6;Bn++)Ne.save(),Ne.rotate(Bn*Math.PI/3),Ne.beginPath(),Ne.moveTo(0,-106),Ne.lineTo(0,106),Ne.moveTo(0,-68),Ne.lineTo(-22,-88),Ne.moveTo(0,-68),Ne.lineTo(22,-88),Ne.moveTo(0,-40),Ne.lineTo(-17,-56),Ne.moveTo(0,-40),Ne.lineTo(17,-56),Ne.stroke(),Ne.restore();Ne.restore()};Xe("#b9dfd1",12,16),Xe("#ffffff",6,8),Ne.fillStyle="#ffffff",Ne.beginPath(),Ne.arc(128,128,11,0,Math.PI*2),Ne.fill(),K=d(Qe);let be=document.createElement("canvas");be.width=256,be.height=256;let Le=be.getContext("2d");Le.save(),Le.shadowColor="#ffd77d",Le.shadowBlur=20;let ke=Le.createLinearGradient(66,75,190,210);ke.addColorStop(0,"#fff3bd"),ke.addColorStop(.38,"#e9b954"),ke.addColorStop(.72,"#c7892d"),ke.addColorStop(1,"#ffe29a"),Le.strokeStyle="#ffe4a0",Le.lineWidth=13,Le.beginPath(),Le.arc(128,66,21,Math.PI*1.02,Math.PI*1.98),Le.stroke(),Le.fillStyle=ke,Le.beginPath(),Le.moveTo(102,92),Le.bezierCurveTo(89,110,90,143,74,173),Le.quadraticCurveTo(60,185,52,185),Le.quadraticCurveTo(128,203,204,185),Le.quadraticCurveTo(196,185,182,173),Le.bezierCurveTo(166,143,167,110,154,92),Le.quadraticCurveTo(128,75,102,92),Le.closePath(),Le.fill(),Le.strokeStyle="rgba(255,244,197,.72)",Le.lineWidth=5,Le.beginPath(),Le.moveTo(88,170),Le.quadraticCurveTo(128,184,168,170),Le.stroke(),Le.restore(),Le.fillStyle="#f3bf5b",Le.beginPath(),Le.arc(128,199,13,0,Math.PI*2),Le.fill(),Se=d(be);let ht=document.createElement("canvas");ht.width=256,ht.height=256;let Be=ht.getContext("2d");Be.save(),Be.shadowColor="rgba(255,228,176,.82)",Be.shadowBlur=20;let lt=Be.createLinearGradient(70,45,190,225);lt.addColorStop(0,"#fffdf5"),lt.addColorStop(.38,"#fff2d6"),lt.addColorStop(.72,"#e2c285"),lt.addColorStop(1,"#a9864e"),Be.fillStyle=lt,Be.beginPath(),Be.moveTo(128,26),Be.bezierCurveTo(154,70,198,112,193,164),Be.bezierCurveTo(188,214,159,232,128,232),Be.bezierCurveTo(97,232,68,214,63,164),Be.bezierCurveTo(58,112,102,70,128,26),Be.closePath(),Be.fill(),Be.restore(),Be.fillStyle="rgba(255,255,255,.48)",Be.beginPath(),Be.moveTo(128,43),Be.lineTo(151,112),Be.lineTo(128,194),Be.lineTo(108,112),Be.closePath(),Be.fill(),Be.fillStyle="rgba(255,255,255,.22)",Be.beginPath(),Be.moveTo(75,151),Be.lineTo(108,112),Be.lineTo(128,194),Be.lineTo(83,197),Be.closePath(),Be.fill(),Be.fillStyle="rgba(86,61,28,.16)",Be.beginPath(),Be.moveTo(181,151),Be.lineTo(151,112),Be.lineTo(128,194),Be.lineTo(173,197),Be.closePath(),Be.fill(),Be.strokeStyle="rgba(255,255,255,.78)",Be.lineWidth=5,Be.beginPath(),Be.moveTo(128,31),Be.bezierCurveTo(154,72,194,114,190,164),Be.stroke(),L=d(ht);let It=document.createElement("canvas");It.width=256,It.height=256;let Ye=It.getContext("2d");Ye.save(),Ye.shadowColor="rgba(255,255,255,.65)",Ye.shadowBlur=14;let Nt=Ye.createRadialGradient(102,92,10,128,132,102);Nt.addColorStop(0,"#ffffff"),Nt.addColorStop(.28,"#f2f2f2"),Nt.addColorStop(.62,"#b9b9b9"),Nt.addColorStop(1,"#6e6e6e"),Ye.fillStyle=Nt,Ye.beginPath(),Ye.arc(128,136,94,0,Math.PI*2),Ye.fill(),Ye.restore(),Ye.fillStyle="rgba(255,255,255,.85)",Ye.beginPath(),Ye.ellipse(98,98,26,16,-.6,0,Math.PI*2),Ye.fill(),Ye.fillStyle="rgba(255,255,255,.3)",Ye.beginPath(),Ye.ellipse(158,178,20,11,-.5,0,Math.PI*2),Ye.fill(),Ye.fillStyle="#d8d8d8",Ye.fillRect(116,30,24,16),Ye.strokeStyle="#a8a8a8",Ye.lineWidth=3,Ye.strokeRect(116,30,24,16),Ye.strokeStyle="#e8e8e8",Ye.lineWidth=5,Ye.beginPath(),Ye.arc(128,26,10,Math.PI,Math.PI*2),Ye.stroke(),P=d(It);let Ut=document.createElement("canvas");Ut.width=256,Ut.height=256;let Tt=Ut.getContext("2d");Tt.save(),Tt.translate(148,128),Tt.shadowColor="rgba(255,220,220,.55)",Tt.shadowBlur=10,Tt.strokeStyle="#fdfdfd",Tt.lineWidth=32,Tt.lineCap="round",Tt.beginPath(),Tt.moveTo(0,96),Tt.lineTo(0,-52),Tt.arc(-44,-52,44,0,Math.PI,!0),Tt.stroke(),Tt.strokeStyle="#d92b1f",Tt.lineWidth=32,Tt.setLineDash([24,20]),Tt.beginPath(),Tt.moveTo(0,96),Tt.lineTo(0,-52),Tt.arc(-44,-52,44,0,Math.PI,!0),Tt.stroke(),Tt.restore(),$=d(Ut);let tt=document.createElement("canvas");tt.width=128,tt.height=128;let Ce=tt.getContext("2d");Ce.fillStyle="#ffffff",Ce.strokeStyle="#b8b8b8",Ce.lineWidth=3,Ce.beginPath(),Ce.moveTo(64,58),Ce.bezierCurveTo(30,26,10,40,18,64),Ce.bezierCurveTo(22,82,44,84,64,62),Ce.closePath(),Ce.fill(),Ce.stroke(),Ce.beginPath(),Ce.moveTo(64,58),Ce.bezierCurveTo(98,26,118,40,110,64),Ce.bezierCurveTo(106,82,84,84,64,62),Ce.closePath(),Ce.fill(),Ce.stroke(),Ce.beginPath(),Ce.moveTo(58,66),Ce.lineTo(44,104),Ce.lineTo(56,100),Ce.lineTo(62,74),Ce.closePath(),Ce.fill(),Ce.stroke(),Ce.beginPath(),Ce.moveTo(70,66),Ce.lineTo(84,104),Ce.lineTo(72,100),Ce.lineTo(66,74),Ce.closePath(),Ce.fill(),Ce.stroke(),Ce.beginPath(),Ce.arc(64,60,10,0,Math.PI*2),Ce.fillStyle="#f4f4f4",Ce.fill(),Ce.stroke(),he=d(tt);let ot=document.createElement("canvas");ot.width=512,ot.height=256;let De=ot.getContext("2d");De.clearRect(0,0,512,256);let Ze=xe(17171);De.lineCap="round",De.lineJoin="round",De.strokeStyle="#263b2b",De.lineWidth=7,De.beginPath(),De.moveTo(7,130),De.bezierCurveTo(150,116,340,142,503,127),De.stroke(),De.strokeStyle="#61734a",De.lineWidth=2,De.beginPath(),De.moveTo(10,126),De.bezierCurveTo(154,112,340,137,500,123),De.stroke();let Dt=["#143b2d","#1c4c37","#255d42","#326f4d","#477f59","#628e63"];for(let dt=.03;dt<1;dt+=.032){let fn=20+dt*455,rn=130+Math.sin(dt*4.1)*12,Bn=(22+Math.pow(Math.sin(Math.PI*Math.min(1,dt*1.02)),.68)*88)*(.76+Ze()*.28);for(let Ai of[-1,1]){if(Ze()<.14)continue;let Ri=Bn*(.62+Ze()*.38),Oa=fn+Ri*(.36+Ze()*.24),Vi=rn+Ai*Ri*(.68+Ze()*.2);De.strokeStyle=Ze()<.5?"#314a31":"#4a5d39",De.lineWidth=2.1+Ze()*1.3,De.beginPath(),De.moveTo(fn,rn),De.quadraticCurveTo(fn+Ri*.24,rn+Ai*Ri*.35,Oa,Vi),De.stroke();for(let Dr=0;Dr<11;Dr++){let Nr=Dr/10,Ba=fn+(Oa-fn)*Nr,Fa=rn+(Vi-rn)*Nr+Ai*Math.sin(Nr*Math.PI)*5;for(let fl=0;fl<2;fl++){let Lh=(fl?.5:-.5)+(Ze()-.5)*.36,Ih=7+Ze()*15;De.strokeStyle=Dt[Math.min(Dt.length-1,Math.floor(Ze()*Dt.length))],De.globalAlpha=.72+Ze()*.25,De.lineWidth=1.1+Ze()*1.85,De.beginPath(),De.moveTo(Ba,Fa),De.lineTo(Ba+Math.cos(Lh)*Ih+(Ze()-.5)*3,Fa+Math.sin(Lh)*Ih+Ai*2.5),De.stroke()}}De.globalAlpha=1}}for(let dt=0;dt<720;dt++){let fn=10+Ze()*496,rn=Math.sin(Math.PI*Math.min(1,fn/512))*.68+.28,Bn=130+(Ze()-.5)*170*rn,Ai=-Math.PI*.5+(Ze()-.5)*2.75,Ri=10+Ze()*20;De.strokeStyle=Dt[Math.floor(Ze()*Dt.length)],De.globalAlpha=.42+Ze()*.42,De.lineWidth=1.2+Ze()*2.1,De.beginPath(),De.moveTo(fn,Bn),De.lineTo(fn+Math.cos(Ai)*Ri,Bn+Math.sin(Ai)*Ri),De.stroke()}De.globalAlpha=1,de=d(ot);let at=document.createElement("canvas");at.width=512,at.height=96;let Mt=at.getContext("2d"),Jt=Mt.createLinearGradient(0,0,0,96);Jt.addColorStop(0,"#d9ccb0"),Jt.addColorStop(.14,"#f7efdc"),Jt.addColorStop(.5,"#f3ead5"),Jt.addColorStop(.86,"#f7efdc"),Jt.addColorStop(1,"#d2c3a6"),Mt.fillStyle=Jt,Mt.fillRect(0,0,512,96);for(let dt=16;dt<82;dt+=5)Mt.fillStyle=dt%10===1?"rgba(255,255,255,.20)":"rgba(159,132,91,.10)",Mt.fillRect(0,dt,512,1);Mt.fillStyle="#b82e28",Mt.fillRect(0,0,512,13),Mt.fillRect(0,83,512,13),Mt.fillStyle="#8d1f1d",Mt.fillRect(0,0,512,3),Mt.fillRect(0,93,512,3),Mt.fillStyle="#d7aa58",Mt.fillRect(0,15,512,3),Mt.fillRect(0,78,512,3),Mt.fillStyle="rgba(255,255,255,.28)",Mt.fillRect(0,22,512,2);for(let dt=32;dt<512;dt+=64)Mt.fillStyle="rgba(115,89,56,.15)",Mt.fillRect(dt,20,1,56),Mt.fillStyle="rgba(255,255,255,.2)",Mt.fillRect(dt+2,20,1,56);W=d(at,!0)},xe=function(d){let x=d>>>0;return()=>(x=Math.imul(x,1664525)+1013904223>>>0,x/4294967296)},Me=function(){return new tn({transparent:!0,depthWrite:!1,blending:ft,side:li,toneMapped:!1,uniforms:{uTime:{value:0}},vertexShader:"varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}",fragmentShader:`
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
                    }`})},Fe=function({z:d,baseY:x,width:S,maxPeak:E,seed:I,bottomColor:y,midColor:U,topColor:T,opacity:O}){let G=xe(I),z=nt?88:148,B=S/(z-1),ae=-S/2,Y=[];for(let tt of[-1,1])for(let Ce=0;Ce<6;Ce++){let ot=tt*S*(.075+G()*.39),De=Ce===0?1:Ce===1?.82:.36+G()*.34;Y.push({x:ot,h:E*De*(.76+G()*.25),w:E*(Ce<2?1.55+G()*.55:.88+G()*.5)})}Y.push({x:-S*.035,h:E*.23,w:E*1.25},{x:S*.07,h:E*.19,w:E*1.05});let le=[];for(let tt=0;tt<z;tt++){let Ce=ae+tt*B,ot=Math.abs(Ce)/(S*.5),De=E*(.065+.045*Math.min(1,ot));for(let Ze of Y){let Dt=Ze.h*Math.max(0,1-Math.abs(Ce-Ze.x)/Ze.w);Dt>De&&(De=Dt)}De*=.93+.055*Math.sin(Ce*1.17+I*.13)+.035*Math.sin(Ce*2.83+I*.07),De+=Math.abs(Math.sin(Ce*1.62+I))*E*.032*(.22+ot),tt%3===0&&(De*=1.04+G()*.055),le.push(Math.max(E*.025,De))}let we=[0,.3,.62,.86,1],Te=[],Ae=[],Ie=[],ze=new qe,Qe=new qe(y),Ne=new qe(U),Xe=new qe(T);for(let tt=0;tt<z;tt++){let Ce=ae+tt*B,ot=le[tt],De=nn.clamp((ot/E-.18)/.58,0,1);for(let Ze=0;Ze<we.length;Ze++){let Dt=we[Ze],at=Ze===3?Math.sin(Ce*2.1+I)*.22:Math.sin(Ce*1.13+I*.7+Ze)*.1;Te.push(Ce+Math.sin(Ce*1.7+Ze)*.18,x+ot*Dt+at,d),Ze===0?ze.copy(Qe):Ze===1?ze.copy(Qe).lerp(Ne,.5):Ze===2?ze.copy(Ne).lerp(Xe,.18):ze.copy(Ne).lerp(Xe,.5+De*.38),ze.offsetHSL(0,0,(G()-.5)*.035),Ae.push(ze.r,ze.g,ze.b)}}for(let tt=0;tt<z-1;tt++)for(let Ce=0;Ce<we.length-1;Ce++){let ot=tt*5+Ce,De=(tt+1)*5+Ce,Ze=tt*5+Ce+1,Dt=(tt+1)*5+Ce+1;(tt+Ce)%2===0?Ie.push(ot,De,Ze,De,Dt,Ze):Ie.push(ot,De,Dt,ot,Dt,Ze)}let be=new St;be.setAttribute("position",new $e(Te,3)),be.setAttribute("color",new $e(Ae,3)),be.setIndex(Ie);let Le=be.toNonIndexed();be.dispose();let ke=Le.attributes.color;for(let tt=0;tt<ke.count;tt+=3){let Ce=.85+G()*.22;for(let ot=0;ot<3;ot++){let De=(tt+ot)*3;ke.array[De]*=Ce,ke.array[De+1]*=Ce,ke.array[De+2]*=Math.min(1.25,Ce*1.04)}}ke.needsUpdate=!0;let ht=new st(Le,new Qt({vertexColors:!0,transparent:O<1,opacity:O,depthWrite:!0,toneMapped:!1,fog:!1,side:li})),Be=new Kt;Be.add(ht);let lt=nt?90:210,It=new Float32Array(lt*3),Ye=new Float32Array(lt*3),Nt=new qe;for(let tt=0;tt<lt;tt++){let Ce=Math.floor(G()*(z-1)),ot=.28+G()*.72,De=le[Ce]*ot,Ze=ae+Ce*B+(G()-.5)*B;It[tt*3]=Ze,It[tt*3+1]=x+De+.25,It[tt*3+2]=d+.55+G()*.3,Nt.set(G()<.34?15398143:10274047).multiplyScalar(.58+G()*.34),Ye[tt*3]=Nt.r,Ye[tt*3+1]=Nt.g,Ye[tt*3+2]=Nt.b}let Ut=new St;Ut.setAttribute("position",new bt(It,3)),Ut.setAttribute("color",new bt(Ye,3));let Tt=new Vn(Ut,new Un({map:Pe,size:.6,vertexColors:!0,transparent:!0,opacity:.34,blending:ft,depthWrite:!1,sizeAttenuation:!0,toneMapped:!1,fog:!1}));return Be.add(Tt),Be},et=function(){return new tn({depthWrite:!0,toneMapped:!1,side:li,uniforms:{uTime:{value:0},uRippleA:{value:new Ot(0,0,9,0)},uRippleB:{value:new Ot(0,0,9,0)}},vertexShader:"varying vec3 vWorld;void main(){vec4 world=modelMatrix*vec4(position,1.0);vWorld=world.xyz;gl_Position=projectionMatrix*viewMatrix*world;}",fragmentShader:`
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
                    }`})},rt=function(){let d=new Kt;d.name="ReferenceWinterScene",b.add(d);let x=nt?-16:-13.65,S=Me(),E=new st(new Yn(nt?270:235,96),S);E.position.set(0,nt?26:25,-121),E.renderOrder=-8,d.add(E);let I=nt?720:1750,y=new Float32Array(I*3),U=new Float32Array(I*3),T=new qe,O=xe(771877);for(let Xe=0;Xe<I;Xe++){y[Xe*3]=(O()-.5)*240,y[Xe*3+1]=x+12+Math.pow(O(),.72)*78,y[Xe*3+2]=-112+O()*4;let be=O();T.set(be<.5?14477823:be<.78?16777215:be<.92?10469618:16770736),T.multiplyScalar(.42+O()*.55),U[Xe*3]=T.r,U[Xe*3+1]=T.g,U[Xe*3+2]=T.b}let G=new St;G.setAttribute("position",new bt(y,3)),G.setAttribute("color",new bt(U,3));let z=new Vn(G,new Un({map:Pe,size:nt?.95:1.18,vertexColors:!0,transparent:!0,opacity:.92,blending:ft,depthWrite:!1,sizeAttenuation:!0,toneMapped:!1,fog:!1}));z.renderOrder=-7,d.add(z);let B=Fe({z:-126,baseY:x,width:340,maxPeak:23,seed:337,bottomColor:661300,midColor:1255500,topColor:4022166,opacity:.46});d.add(B);let ae=Fe({z:-109,baseY:x,width:305,maxPeak:26,seed:4207,bottomColor:595248,midColor:1190484,topColor:6984396,opacity:.92});d.add(ae);let Y=Fe({z:-89,baseY:x,width:255,maxPeak:19.5,seed:9913,bottomColor:462886,midColor:926018,topColor:4878248,opacity:1});d.add(Y);let le=new Yt(new Xt({map:_e,color:3102096,transparent:!0,opacity:.22,blending:ft,depthWrite:!1,depthTest:!0,toneMapped:!1,fog:!1}));le.scale.set(300,7,1),le.position.set(0,x+3.2,-104),le.renderOrder=-5,d.add(le);let we=et(),Te=new st(new Yn(320,210),we);Te.rotation.x=-Math.PI/2,Te.position.set(0,x,-35),Te.renderOrder=-2,d.add(Te);let Ae=new Yt(new Xt({map:_e,color:4157365,transparent:!0,opacity:.34,blending:ft,depthWrite:!1,depthTest:!0,toneMapped:!1,fog:!1}));Ae.scale.set(190,8,1),Ae.position.set(0,x+2.2,-112),d.add(Ae);let Ie=new Kt;Ie.visible=!1,d.add(Ie);let ze=new Yt(new Xt({map:_e,color:7913471,transparent:!0,opacity:.6,blending:ft,depthWrite:!1,depthTest:!1,toneMapped:!1,fog:!1}));ze.scale.set(10,10,1),Ie.add(ze);let Qe=new Yt(new Xt({map:me,color:16777215,transparent:!0,opacity:1,blending:ft,depthWrite:!1,depthTest:!1,toneMapped:!1,fog:!1}));Qe.scale.set(4.2,4.2,1),Qe.renderOrder=4,Ie.add(Qe);let Ne=[];for(let Xe=0;Xe<8;Xe++){let be=new Yt(new Xt({map:Xe<2?ce:_e,color:Xe<2?16770222:8043007,transparent:!0,opacity:0,blending:ft,depthWrite:!1,depthTest:!1,toneMapped:!1,fog:!1}));be.renderOrder=3,Ie.add(be),Ne.push(be)}return{group:d,baseY:x,auroraMaterial:S,lakeMaterial:we,fallingStar:Ie,fallStarCore:Qe,fallStarGlow:ze,fallTrail:Ne,rippleA:we.uniforms.uRippleA.value,rippleB:we.uniforms.uRippleB.value,lastImpactCycle:-1}},gt=function(d,x){let S=fe;if(!S)return;S.auroraMaterial.uniforms.uTime.value=d,S.lakeMaterial.uniforms.uTime.value=d,S.rippleA.z<6.5&&(S.rippleA.z+=x),S.rippleB.z<6.5&&(S.rippleB.z+=x);let E=14,I=(d-.8)/E,y=Math.floor(I),U=I-y,T=.15,O=3.65,G=y>=0&&U>=T&&U<=O+.08;if(S.fallingStar.visible=G,G){let z=nn.clamp((U-T)/(O-T),0,1),B=Math.pow(z,1.55),ae=y%2===0?-1:1,Y=ae*2.8,le=S.baseY+43,we=-76,Te=ae*(nt?10.5:14),Ae=S.baseY+.25,Ie=-22,ze=(Xe,be,Le)=>{let ke=Math.pow(be,1.55);Xe.position.set(nn.lerp(Y,Te,ke),nn.lerp(le,Ae,ke*ke),nn.lerp(we,Ie,ke));let ht=Math.sin(Math.min(1,be*1.15)*Math.PI);Xe.visible=Xe===S.fallStarCore||Xe===S.fallStarGlow?Xe!==S.fallStarGlow||be<.99:be>.015},Qe=B;S.fallStarCore.position.set(nn.lerp(Y,Te,Qe),nn.lerp(le,Ae,Qe*Qe),nn.lerp(we,Ie,Qe)),S.fallStarGlow.position.copy(S.fallStarCore.position);let Ne=nn.smoothstep(z,.76,1);S.fallStarCore.scale.setScalar(4.2*(1-.34*z)),S.fallStarCore.material.opacity=1-Ne*.65,S.fallStarGlow.scale.setScalar(10-2.5*z),S.fallStarGlow.material.opacity=.6*(1-Ne*.5),S.fallTrail.forEach((Xe,be)=>{let Le=Math.max(0,B-be*.028);ze(Xe,Le,be);let ke=Math.pow(Le,1.55);Xe.position.set(nn.lerp(Y,Te,ke),nn.lerp(le,Ae,ke*ke),nn.lerp(we,Ie,ke)),Xe.scale.setScalar((be<2?2.2:4.2)-be*.38),Xe.material.opacity=Math.max(0,.55-be*.062)*(1-Ne*.55)})}if(y>=0&&U>=O&&S.lastImpactCycle!==y){S.lastImpactCycle=y;let z=y%2===0?-1:1,B=z*(nt?10.5:14),ae=-22;y%2===0?S.rippleA.set(B,ae,0,1):S.rippleB.set(B,ae,0,1)}},vt=function(){let d=new Kt;d.name="WinterMemoriesBackground",b.add(d);let x=xe(20261222),S=[],E=[],I=(Y,le,we,Te,Ae,Ie,ze)=>{let Qe=new Yt(new Xt({map:_e,color:Y,transparent:!0,opacity:Te,blending:ft,depthWrite:!1,depthTest:!0,toneMapped:!1,fog:!1}));Qe.scale.set(le,we,1),Qe.position.set(Ae,Ie,ze),Qe.renderOrder=-7,d.add(Qe)};I(16762485,34,9,.24,0,-10.8,-22),I(15266527,20,8,.12,0,2,-58),I(16767128,14,5,.16,-14,-7,-28),I(16767128,12,4.5,.14,15,-6.5,-27);let y=nt?34:82;for(let Y=0;Y<y;Y++){let le=x(),we=le<.62,Te=le>=.62&&le<.83,Ae=le>=.83&&le<.94,Ie=we?x()<.48?16758878:16765057:Te?16772294:Ae?13625565:16777215,ze=new Yt(new Xt({map:_e,color:Ie,transparent:!0,opacity:.05+x()*.12,blending:ft,depthWrite:!1,depthTest:!0,toneMapped:!1,fog:!1})),Qe=(x()-.5)*82,Ne=-16+x()*46,Xe=-68+x()*46,be=1.1+Math.pow(x(),2.25)*6.4;ze.position.set(Qe,Ne,Xe),ze.scale.set(be,be,1),ze.renderOrder=-6,d.add(ze),S.push({sprite:ze,baseX:Qe,baseY:Ne,baseOpacity:ze.material.opacity,phase:x()*Math.PI*2,speed:.11+x()*.22,drift:.3+x()*.9,rise:.05+x()*.12})}let U=nt?70:220,T=new Float32Array(U*3),O=new Float32Array(U*3),G=new qe;for(let Y=0;Y<U;Y++){T[Y*3]=(x()-.5)*118,T[Y*3+1]=-16+x()*48,T[Y*3+2]=-76+x()*55;let le=x();G.set(le<.38?16777215:le<.68?16772552:le<.86?13757151:16761975).multiplyScalar(.58+x()*.38),O[Y*3]=G.r,O[Y*3+1]=G.g,O[Y*3+2]=G.b}let z=new St;z.setAttribute("position",new bt(T,3)),z.setAttribute("color",new bt(O,3));let B=new Vn(z,new Un({map:Pe,size:.86,vertexColors:!0,transparent:!0,opacity:.6,blending:ft,depthWrite:!1,sizeAttenuation:!0,toneMapped:!1,fog:!1}));B.renderOrder=-6,d.add(B);let ae=nt?20:58;for(let Y=0;Y<ae;Y++){let le=x()<.18,we=le?.72+x()*.52:.26+x()*.56,Te=new Yt(new Xt({map:K,color:x()<.24?14216932:16777215,transparent:!0,opacity:le?.25+x()*.24:.18+x()*.3,blending:Ta,depthWrite:!1,depthTest:!0,toneMapped:!1,fog:!1})),Ae=(x()-.5)*92,Ie=-16+x()*44,ze=-56+x()*45;Te.position.set(Ae,Ie,ze),Te.scale.set(we,we,1),Te.material.rotation=(x()-.5)*.9,Te.renderOrder=-5,d.add(Te),E.push({sprite:Te,baseX:Ae,phase:x()*Math.PI*2,vy:.45+x()*1.05,sway:.22+x()*.65,rot:(x()-.5)*.25,baseOpacity:Te.material.opacity})}fe={group:d,bokeh:S,snowflakes:E,dots:B}},Et=function(d,x){let S=fe;!S||!S.bokeh||(S.bokeh.forEach((E,I)=>{E.sprite.position.x=E.baseX+Math.sin(d*E.speed+E.phase)*E.drift,E.sprite.position.y=E.baseY+Math.sin(d*E.speed*.63+E.phase*1.7)*.42+E.rise*((d*.12+I*.37)%1-.5),E.sprite.material.opacity=E.baseOpacity*(.72+.28*Math.sin(d*(.7+E.speed)+E.phase*2.1))}),S.snowflakes.forEach(E=>{E.sprite.position.y-=E.vy*x,E.sprite.position.x=E.baseX+Math.sin(d*.48+E.phase)*E.sway,E.sprite.material.rotation+=E.rot*x,E.sprite.material.opacity=E.baseOpacity*(.82+.18*Math.sin(d*.8+E.phase)),E.sprite.position.y<-18&&(E.sprite.position.y=29+E.phase*.08)}))},yt=function(){if(V&&(b.remove(V),V.geometry.dispose(),V.material.dispose(),V=null,j=[]),r.snow.count<=0)return;let d=new us(r.snow.sizeBase,0),x=new Qt({color:14216703,transparent:!0,opacity:.72,blending:ft,depthWrite:!1,toneMapped:!1});V=new as(d,x,r.snow.count),V.instanceMatrix.setUsage(ci);for(let S=0;S<r.snow.count;S++){H.position.set((Math.random()-.5)*r.snow.range,Math.random()*r.snow.range,(Math.random()-.5)*r.snow.range),H.rotation.set(Math.random()*Math.PI,Math.random()*Math.PI,Math.random()*Math.PI);let E=.5+Math.random()*r.snow.sizeVar;H.scale.set(E,E,E),H.updateMatrix(),V.setMatrixAt(S,H.matrix),j.push({vy:Math.random()*.5+.8,rx:(Math.random()-.5)*2,ry:(Math.random()-.5)*2,rz:(Math.random()-.5)*2})}b.add(V)},Pn=function(d,x){let S=new Yn(1,1),E=new Qt({map:Pe,transparent:!0,opacity:x?.58:.76,depthWrite:!1,blending:ft,side:li,toneMapped:!1}),I=new as(S,E,d);I.instanceMatrix.setUsage(ci),I.frustumCulled=!1;let y={mesh:I,particles:[],isDust:x,baseOpacity:E.opacity};q.push(y),w.add(I);let U=new qe;for(let T=0;T<d;T++){let O=new jt,G=new zt(O,x?"DUST":"SPARK",x);G.batch=y,G.instanceIndex=T;let z=x?.024+Math.random()*.065:G.isRim?.065+Math.random()*.095:Math.random()<.19?.2+Math.random()*.13:.1+Math.random()*.11;O.scale.setScalar(z),G.baseScale=z,O.position.copy(x?G.posScatter:G.posTree),O.quaternion.copy(v.quaternion),O.updateMatrix(),I.setMatrixAt(T,O.matrix);let B=Math.random();x?U.set(B<.36?16770489:B<.61?14151395:B<.85?16777215:16762746):G.isRim?U.set(B<.3?16765820:B<.52?16770989:B<.72?16759904:B<.89?16774358:16751697):U.set(B<.17?1523503:B<.35?2119228:B<.53?2844743:B<.69?3700561:B<.82?4950364:B<.9?6919787:B<.96?14728310:16767377),U.multiplyScalar(x?.78:G.isRim?1.08:1),I.setColorAt(T,U),y.particles.push(G),C.push(G)}I.instanceMatrix.needsUpdate=!0,I.instanceColor&&(I.instanceColor.needsUpdate=!0)},ui=function(){let d=r.particles.treeHeight,x=r.particles.treeRadius;[{phase:.45,turns:8.7,scale:.92,width:.055,core:14084351,coreOpacity:.55,dust:3400,size:.44,wave:.025,colors:[16777215,14084607,16774360]},{phase:2.5,turns:7.25,scale:.82,width:.04,core:16769704,coreOpacity:.48,dust:2200,size:.4,wave:.085,colors:[16773839,16777215,16766352]},{phase:4.38,turns:6.05,scale:.72,width:.03,core:10470655,coreOpacity:.42,dust:1900,size:.4,wave:.13,colors:[14281727,16777215,12178687]}].forEach((B,ae)=>{let Y=[];for(let ke=0;ke<=280;ke++){let ht=ke/280,Be=ht*Math.PI*2*B.turns+B.phase,lt=Math.max(.1,x*Math.pow(1-ht,.87)*B.scale);Y.push(new D(Math.cos(Be)*lt,-d/2+.62+ht*(d-1.08)+Math.sin(Be*1.9+B.phase)*B.wave,Math.sin(Be)*lt))}let le=new br(Y),we=new Qt({color:B.core,transparent:!0,opacity:B.coreOpacity,blending:ft,depthWrite:!1,toneMapped:!1,fog:!1}),Te=new st(new xa(le,380,B.width,6,!1),we);Te.userData.baseOpacity=B.coreOpacity,Te.userData.introKind="core",w.add(Te),ne.push(Te);let Ae=nt?Math.floor(B.dust*.42):B.dust,Ie=new Float32Array(Ae*3),ze=new Float32Array(Ae*3),Qe=new qe,Ne=new D;for(let ke=0;ke<Ae;ke++){let ht=ke/(Ae-1);le.getPoint(nn.clamp(ht+(Math.random()-.5)*.002,0,1),Ne);let Be=ae===0?.13:.1;Ne.x+=(Math.random()-.5)*Be,Ne.y+=(Math.random()-.5)*Be*.8,Ne.z+=(Math.random()-.5)*Be,Ie.set([Ne.x,Ne.y,Ne.z],ke*3);let lt=Math.random();Qe.set(B.colors[lt<.52?0:lt<.84?1:2]).multiplyScalar(lt<.84?1.08:1.2),ze.set([Qe.r,Qe.g,Qe.b],ke*3)}let Xe=new St;Xe.setAttribute("position",new bt(Ie,3)),Xe.setAttribute("color",new bt(ze,3));let be=new Un({map:Pe,size:B.size,vertexColors:!0,transparent:!0,opacity:.7,blending:ft,depthWrite:!1,sizeAttenuation:!0,toneMapped:!1,fog:!1}),Le=new Vn(Xe,be);Le.userData.baseOpacity=.7,Le.userData.introKind="dust",Le.userData.count=Ae,w.add(Le),ne.push(Le)}),oe=new Kt,oe.position.set(0,d/2+1.45,0);let E=(B,ae,Y,le,we,Te=0,Ae=0)=>{let Ie=new Yt(new Xt({map:B,color:ae,transparent:!0,opacity:we,blending:ft,depthWrite:!1,depthTest:!1,toneMapped:!1,fog:!1,rotation:Te}));return Ie.scale.set(Y,le,1),Ie.position.z=Ae,Ie.renderOrder=9,oe.add(Ie),Ie},I=E(_e,10471679,11.5,11.5,.66,0,-.15),y=E(me,16777215,5.3,5.3,1,0,.12),U=E(J,15004415,34,6.8,.98,0,.18);E(J,13033727,21,4.6,.88,Math.PI/2,.16),E(J,11128063,13,3.4,.46,.72,.1),E(J,11128063,12,3.2,.4,-.72,.1),oe.userData={halo:I,star:y,flareH:U};let T=new nr(13624319,3.1,12);oe.add(T),w.add(oe);let O=xe(17120),G=[8378111,16747716,10466559,16765578];for(let B=1;B<=8;B++){let ae=B/8,Y=-d/2+3.8+ae*(d-4.5),le=4-ae*1.1,we=x*Math.pow(1-ae,.86)+.18,Te=B>=7?6:B>=4?8:9,Ae=B*.73;for(let Ie=0;Ie<Te;Ie++){let ze=Ie/Te*Math.PI*2+Ae+(O()-.5)*.32,Qe=.88+.11*Math.sin(ze*6+B*1.7)+.065*Math.sin(ze*11-ae),Ne=we*Qe*.95+.2,Xe=Y-le*(.55+.11*Math.sin(ze*3+B)),be=O(),Le,ke=16777215,ht,Be=.97,lt=!1;be<.3?(Le=Se,ht=1.42):be<.56?(Le=K,ke=15923455,ht=1.78,Be=.96):be<.78?(Le=ce,ke=16769696,ht=1.26,Be=.98,lt=!0):be<.94?(Le=L,ke=G[Math.floor(O()*G.length)],ht=1.2,Be=.96):(Le=ce,ke=16777215,ht=.72,Be=.9,lt=!0),ht*=.9+O()*.24;let It=new Xt({map:Le,color:ke,transparent:!0,opacity:Be,blending:lt?ft:Ta,depthWrite:!1,depthTest:!0,toneMapped:!1,fog:!1,rotation:(O()-.5)*.22}),Ye=new Yt(It);Ye.position.set(Math.cos(ze)*Ne,Xe,Math.sin(ze)*Ne),Ye.scale.set(ht,ht,1),Ye.renderOrder=3,Ye.userData={baseOpacity:Be,baseY:Xe,phase:O()*Math.PI*2,baseRotation:It.rotation,spin:(O()-.5)*.08},w.add(Ye),ve.push(Ye)}}let z=nt?7:11;for(let B=0;B<z;B++){let ae=[16777215,12574975,16770216][B%3],Y=new Yt(new Xt({map:ce,color:ae,transparent:!0,opacity:.9,blending:ft,depthWrite:!1,toneMapped:!1,fog:!1})),le=(B+.5)/z;Y.userData={radius:(x*Math.pow(1-le,.86)+.18)*(1.14+Math.random()*.3),height:-d/2+3.4+le*(d-4.2),speed:(.3+Math.random()*.32)*(B%2?1:-1),phase:Math.random()*Math.PI*2,baseScale:.55+Math.random()*.4,tw:Math.random()*Math.PI*2},Y.renderOrder=4,w.add(Y),A.push(Y)}createGiftAndGround(d)},Hi=function(d){let x=-d/2-1.3;for(let[G,z,B,ae]of[[3.6,.045,.34,12574975],[5.5,.055,.24,16769704],[7.8,.055,.16,9419007],[10.6,.05,.09,7312345]]){let Y=new Qt({color:ae,transparent:!0,opacity:B,blending:ft,depthWrite:!1,side:li,toneMapped:!1,fog:!1}),le=new st(new Ma(G,G+z,128),Y);le.rotation.x=-Math.PI/2,le.position.y=x,le.userData.baseOpacity=B,w.add(le),ge.push(le)}let S=(G,z,B,ae,Y,le,we)=>{let Te=new Yt(new Xt({map:_e,color:G,transparent:!0,opacity:ae,blending:ft,depthWrite:!1,toneMapped:!1,fog:!1}));Te.scale.set(z,B,1),Te.position.set(Y,le,we),Te.userData.baseOpacity=ae,w.add(Te),ge.push(Te)};S(9419007,21,3.2,.32,0,x+.12,-.5),S(16769704,9,1.35,.26,.4,x+.18,.4);let E=nt?560:1650,I=new Float32Array(E*3),y=new Float32Array(E*3),U=new qe;for(let G=0;G<E;G++){let z=G%5,B=1.6+Math.pow(Math.random(),.72)*14.5,ae=z/5*Math.PI*2+B*.57+(Math.random()-.5)*.62;I[G*3]=Math.cos(ae)*B,I[G*3+1]=x+(Math.random()-.5)*.34+Math.sin(B*1.4)*.12,I[G*3+2]=Math.sin(ae)*B;let Y=Math.random();U.set(Y<.48?11128063:Y<.74?16777215:Y<.9?16770216:16764805).multiplyScalar(.82+Math.random()*.36),y[G*3]=U.r,y[G*3+1]=U.g,y[G*3+2]=U.b}let T=new St;T.setAttribute("position",new bt(I,3)),T.setAttribute("color",new bt(y,3));let O=new Vn(T,new Un({map:Pe,size:.46,vertexColors:!0,transparent:!0,opacity:.8,blending:ft,depthWrite:!1,sizeAttenuation:!0,toneMapped:!1,fog:!1}));O.userData.baseOpacity=.8,O.userData.spin=.15,w.add(O),ge.push(O),Q=null},Ht=function(){let d=r.particles.treeHeight,x=r.particles.treeRadius,S=new Qt({map:de,color:9739917,transparent:!0,alphaTest:.12,side:li,depthWrite:!0,toneMapped:!1,fog:!1}),E=xe(17177);for(let be=0;be<=8;be++){let Le=be/8,ke=-d/2+3.8+Le*(d-4.5),ht=4-Le*1.1,Be=x*Math.pow(1-Le,.86)+.18,lt=be===8?10:be<2?18:16;for(let It=0;It<lt;It++){let Ye=It/lt*Math.PI*2+be*.57+(E()-.5)*.22,Nt=.86+.12*Math.sin(Ye*6+be*1.7)+.06*Math.sin(Ye*11-Le),Ut=Be*Nt*(.92+E()*.12)+.34,Tt=Math.max(2.15,Ut*(.48+E()*.07)),tt=new Yn(Ut,Tt);tt.translate(Ut/2,0,0);let Ce=new st(tt,S);Ce.rotation.order="YXZ",Ce.rotation.y=-Ye;let ot=-.075-E()*.075-(1-Le)*.03;Ce.rotation.z=ot,Ce.position.set(0,ke-ht*(.3+E()*.07),0),Ce.renderOrder=-2,Ce.userData={bough:!0,baseOpacity:.95,baseTilt:ot,phase:E()*Math.PI*2},w.add(Ce),ne.push(Ce)}}let I=[],y=4.6,U=.66;for(let be=0;be<=420;be++){let Le=be/420,ke=Le*Math.PI*2*y+U,ht=Math.max(.42,x*Math.pow(1-Le,.87)*.82+.34);I.push(new D(Math.cos(ke)*ht,-d/2+1.25+Le*(d-3.42)+Math.sin(ke*1.85+U)*.16,Math.sin(ke)*ht))}let T=new br(I),O=460,G=new Float32Array((O+1)*6),z=new Float32Array((O+1)*4),B=[],ae=.64;for(let be=0;be<=O;be++){let Le=be/O,ke=T.getPoint(Le),ht=T.getTangent(Le).normalize(),Be=new D(ke.x,0,ke.z).normalize(),lt=new D().crossVectors(ht,Be);lt.lengthSq()<1e-5?lt.set(0,1,0):lt.normalize(),lt.y<0&&lt.negate();let It=ke.clone().addScaledVector(Be,.27),Ye=It.clone().addScaledVector(lt,ae*.5),Nt=It.clone().addScaledVector(lt,-ae*.5);if(G.set([Ye.x,Ye.y,Ye.z,Nt.x,Nt.y,Nt.z],be*6),z.set([Le*6.2,0,Le*6.2,1],be*4),be<O){let Ut=be*2;B.push(Ut,Ut+1,Ut+2,Ut+1,Ut+3,Ut+2)}}let Y=new St;Y.setAttribute("position",new bt(G,3)),Y.setAttribute("uv",new bt(z,2)),Y.setIndex(B),Y.computeVertexNormals();let le=new st(Y,new Qt({map:W,color:12103320,transparent:!0,opacity:.99,side:li,depthWrite:!0,alphaTest:.04,toneMapped:!1,fog:!1,blending:Ta}));le.renderOrder=1,le.userData={baseOpacity:.99,introKind:"core"},w.add(le),ne.push(le),[{phase:1.12,turns:7.1,scale:.91,width:.018,core:16762478,coreOpacity:.1,dust:2800,size:.52,wave:.1,colors:[16765562,16772538,16759904,16775134]},{phase:3.46,turns:5.55,scale:.75,width:.016,core:16767114,coreOpacity:.08,dust:1900,size:.46,wave:.18,colors:[16769952,16774359,16761966,16777215]}].forEach((be,Le)=>{let ke=[];for(let De=0;De<=280;De++){let Ze=De/280,Dt=Ze*Math.PI*2*be.turns+be.phase,at=Math.max(.12,x*Math.pow(1-Ze,.87)*be.scale+.25);ke.push(new D(Math.cos(Dt)*at,-d/2+.62+Ze*(d-1.08)+Math.sin(Dt*1.9+be.phase)*be.wave,Math.sin(Dt)*at))}let ht=new br(ke),Be=new Qt({color:be.core,transparent:!0,opacity:be.coreOpacity,blending:ft,depthWrite:!1,toneMapped:!1,fog:!1}),lt=new st(new xa(ht,380,be.width,6,!1),Be);lt.userData.baseOpacity=be.coreOpacity,lt.userData.introKind="core",w.add(lt),ne.push(lt);let It=nt?Math.floor(be.dust*.42):be.dust,Ye=new Float32Array(It*3),Nt=new Float32Array(It*3),Ut=new qe,Tt=new D;for(let De=0;De<It;De++){let Ze=De/(It-1);ht.getPoint(nn.clamp(Ze+(Math.random()-.5)*.002,0,1),Tt);let Dt=Le===0?.095:.08;Tt.x+=(Math.random()-.5)*Dt,Tt.y+=(Math.random()-.5)*Dt*.8,Tt.z+=(Math.random()-.5)*Dt,Ye.set([Tt.x,Tt.y,Tt.z],De*3);let at=Math.random();Ut.set(be.colors[Math.floor(at*be.colors.length)]).multiplyScalar(.92+Math.random()*.24),Nt.set([Ut.r,Ut.g,Ut.b],De*3)}let tt=new St;tt.setAttribute("position",new bt(Ye,3)),tt.setAttribute("color",new bt(Nt,3));let Ce=new Un({map:Pe,size:be.size,vertexColors:!0,transparent:!0,opacity:.64,blending:ft,depthWrite:!1,sizeAttenuation:!0,toneMapped:!1,fog:!1}),ot=new Vn(tt,Ce);ot.userData.baseOpacity=.64,ot.userData.introKind="dust",ot.userData.count=It,w.add(ot),ne.push(ot)}),oe=new Kt,oe.position.set(0,d/2+1.45,0);let Te=(be,Le,ke,ht,Be,lt=0,It=0)=>{let Ye=new Yt(new Xt({map:be,color:Le,transparent:!0,opacity:Be,blending:ft,depthWrite:!1,depthTest:!1,toneMapped:!1,fog:!1,rotation:lt}));return Ye.scale.set(ke,ht,1),Ye.position.z=It,Ye.renderOrder=9,oe.add(Ye),Ye},Ae=Te(_e,16762484,7.2,7.2,.25,0,-.15),Ie=Te(me,13021563,4.5,4.5,1,0,.12),ze=Te(J,16767377,11.2,2.5,.28,0,.18);Te(J,16762997,7.6,2,.2,Math.PI/2,.16),Te(J,16766086,5.4,1.55,.12,.72,.1),Te(J,16766086,5,1.45,.1,-.72,.1),oe.userData={halo:Ae,star:Ie,flareH:ze};let Qe=new nr(16761966,2.2,13);oe.add(Qe),w.add(oe);let Ne=xe(17120);for(let be=1;be<=8;be++){let Le=be/8,ke=-d/2+3.8+Le*(d-4.5),ht=4-Le*1.1,Be=x*Math.pow(1-Le,.86)+.18,lt=be>=7?8:be>=4?9:10,It=be*.73;for(let Ye=0;Ye<lt;Ye++){let Nt=Ye/lt*Math.PI*2+It+(Ne()-.5)*.32,Ut=.88+.11*Math.sin(Nt*6+be*1.7)+.065*Math.sin(Nt*11-Le),Tt=Be*Ut+.4,tt=ke-ht*(.49+.11*Math.sin(Nt*3+be)),Ce=Ne(),ot,De=16777215,Ze,Dt=.97,at=!1;Ce<.25?(ot=P,De=13185577,Ze=1.34):Ce<.47?(ot=P,De=15053895,Ze=1.26):Ce<.55?(ot=P,De=15783316,Ze=1.22):Ce<.6?(ot=P,De=2058312,Ze=1.2):Ce<.74?(ot=$,Ze=1.48):Ce<.83?(ot=Se,Ze=1.58):Ce<.92?(ot=ce,De=16765562,Ze=1.42,Dt=.98,at=!0):Ce<.98?(ot=L,De=16770738,Ze=1.54,Dt=.97):(ot=K,De=16774365,Ze=1.75,Dt=.92),Ze*=1.02+Ne()*.24;let Mt=new Xt({map:ot,color:De,transparent:!0,opacity:Dt,blending:at?ft:Ta,depthWrite:!1,depthTest:!0,toneMapped:!1,fog:!1,rotation:(Ne()-.5)*.22}),Jt=new Yt(Mt);Jt.position.set(Math.cos(Nt)*Tt,tt,Math.sin(Nt)*Tt),Jt.scale.set(Ze,Ze,1),Jt.renderOrder=3,Jt.userData={baseOpacity:Dt,baseY:tt,phase:Ne()*Math.PI*2,baseRotation:Mt.rotation,spin:(Ne()-.5)*.08},w.add(Jt),ve.push(Jt)}}let Xe=nt?8:13;for(let be=0;be<Xe;be++){let Le=[16768928,16773063,16777215][be%3],ke=new Yt(new Xt({map:ce,color:Le,transparent:!0,opacity:.9,blending:ft,depthWrite:!1,toneMapped:!1,fog:!1})),ht=(be+.5)/Xe;ke.userData={radius:(x*Math.pow(1-ht,.86)+.18)*(1.04+Math.random()*.24),height:-d/2+3.4+ht*(d-4.2),speed:(.26+Math.random()*.28)*(be%2?1:-1),phase:Math.random()*Math.PI*2,baseScale:.38+Math.random()*.3,tw:Math.random()*Math.PI*2},ke.renderOrder=4,w.add(ke),A.push(ke)}Zt(d)},Zt=function(d){let x=-d/2-.55;for(let[z,B,ae,Y]of[[3.1,.035,.09,16769187],[5.4,.04,.065,16764808],[8.2,.045,.04,16771005]]){let le=new Qt({color:Y,transparent:!0,opacity:ae,blending:ft,depthWrite:!1,side:li,toneMapped:!1,fog:!1}),we=new st(new Ma(z,z+B,128),le);we.rotation.x=-Math.PI/2,we.position.y=x,we.userData.baseOpacity=ae,w.add(we),ge.push(we)}let S=(z,B,ae,Y,le,we,Te)=>{let Ae=new Yt(new Xt({map:_e,color:z,transparent:!0,opacity:Y,blending:ft,depthWrite:!1,toneMapped:!1,fog:!1}));Ae.scale.set(B,ae,1),Ae.position.set(le,we,Te),Ae.userData.baseOpacity=Y,w.add(Ae),ge.push(Ae)};S(16762228,25,4.6,.32,0,x+.15,-.8),S(16772559,11,2,.2,.2,x+.2,.3);let E=nt?480:1350,I=new Float32Array(E*3),y=new Float32Array(E*3),U=new qe;for(let z=0;z<E;z++){let B=z%5,ae=1.6+Math.pow(Math.random(),.72)*13.5,Y=B/5*Math.PI*2+ae*.57+(Math.random()-.5)*.62;I[z*3]=Math.cos(Y)*ae,I[z*3+1]=x+(Math.random()-.5)*.34+Math.sin(ae*1.4)*.12,I[z*3+2]=Math.sin(Y)*ae;let le=Math.random();U.set(le<.52?16769704:le<.76?16774364:le<.91?16761709:16776693).multiplyScalar(.78+Math.random()*.34),y[z*3]=U.r,y[z*3+1]=U.g,y[z*3+2]=U.b}let T=new St;T.setAttribute("position",new bt(I,3)),T.setAttribute("color",new bt(y,3));let O=new Vn(T,new Un({map:Pe,size:.38,vertexColors:!0,transparent:!0,opacity:.58,blending:ft,depthWrite:!1,sizeAttenuation:!0,toneMapped:!1,fog:!1}));O.userData.baseOpacity=.58,O.userData.spin=.11,w.add(O),ge.push(O),[{x:-8.15,z:7.65,s:1.98,c:10431524,rib:14267241,r:.14},{x:-6.35,z:8.72,s:1.62,c:14005100,rib:12136232,r:-.12},{x:-4.55,z:8.05,s:2.02,c:1858115,rib:13186089,r:.08},{x:-2.65,z:8.76,s:1.6,c:10234659,rib:14267241,r:-.16},{x:-.78,z:8.12,s:1.94,c:13580845,rib:14797470,r:.1},{x:1.05,z:8.76,s:1.62,c:13082715,rib:12137002,r:-.12},{x:2.92,z:8.05,s:1.98,c:1924421,rib:14267241,r:.08},{x:4.78,z:8.68,s:1.62,c:11679275,rib:14797470,r:-.15},{x:6.55,z:7.88,s:1.94,c:14004330,rib:11808552,r:.1},{x:8.12,z:7.2,s:1.72,c:1791297,rib:14267241,r:-.13},{x:.08,z:6.85,s:1.58,c:8332576,rib:14267241,r:.04}].forEach(z=>{let B=new Kt,ae=x+z.s/2-.05,Y=new Fi({color:z.c,roughness:.58,metalness:.05,envMapIntensity:.45,toneMapped:!1,fog:!1}),le=new st(new Gn(z.s,z.s,z.s),Y);B.add(le);let we=new Fi({color:new qe(z.rib).multiplyScalar(.86),roughness:.38,metalness:.14,envMapIntensity:.55,toneMapped:!1,fog:!1}),Te=z.s*.155;B.add(new st(new Gn(Te,z.s+.025,z.s+.025),we)),B.add(new st(new Gn(z.s+.025,z.s+.025,Te),we));let Ae=new st(new Gn(z.s+.03,z.s*.12,z.s+.03),new Fi({color:new qe(z.rib).multiplyScalar(.86),roughness:.42,metalness:.12,toneMapped:!1,fog:!1}));Ae.position.y=z.s*.44,B.add(Ae);let Ie=new Yt(new Xt({map:he,color:new qe(z.rib).multiplyScalar(.78),transparent:!0,toneMapped:!1,depthWrite:!1,fog:!1}));Ie.scale.set(z.s*.72,z.s*.72,1),Ie.position.y=z.s/2+z.s*.18,B.add(Ie),B.position.set(z.x,ae,z.z),B.rotation.y=z.r,B.userData.baseOpacity=1,w.add(B),ge.push(B)}),Q=null},xn=function(){Pn(r.particles.count,!1),Ht(),N.parent!==w&&w.add(N)},pn=function(){Pn(r.particles.dustCount,!0)},Rt=function(){let d=(y,U,T,O,G,z)=>{let B=xe(z);for(let ae=0;ae<O;ae++){let Y=B()*U,le=B()*T,we=3+Math.pow(B(),1.8)*Math.min(U,T)*.085,Te=y.createRadialGradient(Y,le,0,Y,le,we);Te.addColorStop(0,G[Math.floor(B()*G.length)]),Te.addColorStop(.34,G[Math.floor(B()*G.length)]),Te.addColorStop(1,"rgba(255,255,255,0)"),y.globalAlpha=.17+B()*.48,y.fillStyle=Te,y.beginPath(),y.arc(Y,le,we,0,Math.PI*2),y.fill()}y.globalAlpha=1},x=(y,U,T,O,G)=>{let z=xe(G);for(let B=0;B<O;B++){let ae=z()*U,Y=z()*T,le=.8+z()*3.4;y.fillStyle=`rgba(255,255,255,${.28+z()*.6})`,y.beginPath(),y.arc(ae,Y,le,0,Math.PI*2),y.fill()}},S=(y,U,T,O,G)=>{y.fillStyle=G;for(let z=0;z<4;z++){let B=T-O*(z/4),ae=O*(.46-z*.065);y.beginPath(),y.moveTo(U,B-O*.32),y.lineTo(U-ae*.46,B+ae*.23),y.lineTo(U+ae*.46,B+ae*.23),y.closePath(),y.fill()}y.fillStyle="#3a3028",y.fillRect(U-3,T-2,6,O*.15)},E=(y,U,T,O,G,z)=>{let B=116*O,ae=62*O;y.fillStyle=G,y.fillRect(U-B/2,T-ae,B,ae),y.fillStyle="#4d2d24",y.beginPath(),y.moveTo(U-B*.58,T-ae),y.lineTo(U,T-ae-48*O),y.lineTo(U+B*.58,T-ae),y.closePath(),y.fill(),y.fillStyle="rgba(250,252,251,.94)",y.beginPath(),y.moveTo(U-B*.59,T-ae+3),y.lineTo(U,T-ae-50*O),y.lineTo(U+B*.59,T-ae+3),y.lineTo(U+B*.44,T-ae-4),y.lineTo(U,T-ae-34*O),y.lineTo(U-B*.44,T-ae-4),y.closePath(),y.fill(),y.fillStyle=z,y.fillRect(U-9*O,T-ae+8*O,18*O,ae-8*O),y.fillRect(U-B*.42,T-ae*.56,B*.84,8*O)},I=(y,U)=>{let T=document.createElement("canvas");T.width=512,T.height=384;let O=T.getContext("2d");U(O,512,384);let G=O.createRadialGradient(256,180,70,256,192,350);G.addColorStop(.5,"rgba(0,0,0,0)"),G.addColorStop(1,"rgba(8,18,16,.42)"),O.fillStyle=G,O.fillRect(0,0,512,384);let z=xe(Number(y.slice(-2))||1);for(let B=0;B<1300;B++)O.fillStyle=z()<.5?`rgba(255,255,255,${.018+z()*.035})`:`rgba(0,0,0,${.018+z()*.03})`,O.fillRect(z()*512,z()*384,1+z()*1.3,1+z()*1.3);_t(T.toDataURL("image/jpeg",.92),y)};I("memory-01",(y,U,T)=>{let O=y.createLinearGradient(0,0,0,T);O.addColorStop(0,"#29395f"),O.addColorStop(.46,"#805c65"),O.addColorStop(.65,"#e3aa7d"),O.addColorStop(1,"#e9e7df"),y.fillStyle=O,y.fillRect(0,0,U,T),y.fillStyle="#3a4055",y.beginPath(),y.moveTo(0,250),y.lineTo(85,168),y.lineTo(150,222),y.lineTo(242,146),y.lineTo(326,232),y.lineTo(414,174),y.lineTo(512,250),y.lineTo(512,310),y.lineTo(0,310),y.fill(),y.fillStyle="rgba(255,245,228,.76)",y.beginPath(),y.moveTo(242,146),y.lineTo(270,186),y.lineTo(244,199),y.lineTo(218,182),y.closePath(),y.fill(),y.beginPath(),y.moveTo(85,168),y.lineTo(112,199),y.lineTo(85,211),y.lineTo(60,194),y.closePath(),y.fill(),O=y.createLinearGradient(0,255,0,384),O.addColorStop(0,"#dce5e4"),O.addColorStop(1,"#f8f7f2"),y.fillStyle=O,y.beginPath(),y.moveTo(0,292),y.quadraticCurveTo(130,268,250,286),y.quadraticCurveTo(388,250,512,288),y.lineTo(512,384),y.lineTo(0,384),y.fill(),E(y,305,295,.68,"#6c3d2d","#d5a54d"),y.fillStyle="#ffd77f",y.fillRect(274,256,14,18),y.fillRect(324,256,14,18),S(y,64,308,126,"#263d34"),S(y,116,304,92,"#30483d"),S(y,446,305,116,"#273d35"),d(y,U,T,18,["rgba(255,215,142,.8)","rgba(255,246,218,.85)"],11),x(y,U,T,44,12)}),I("memory-02",(y,U,T)=>{let O=y.createLinearGradient(0,0,0,T);O.addColorStop(0,"#6f6045"),O.addColorStop(.5,"#c99a5e"),O.addColorStop(.72,"#e8c995"),O.addColorStop(1,"#f3e8d4"),y.fillStyle=O,y.fillRect(0,0,U,T),d(y,U,T,42,["rgba(255,229,154,.8)","rgba(255,248,212,.8)","rgba(255,188,94,.72)"],21);let G=xe(22);for(let z=0;z<11;z++){let B=20+z*46+G()*18,ae=6+G()*8;y.fillStyle="rgba(241,226,198,.88)",y.fillRect(B,86+G()*25,ae,238);for(let Y=0;Y<5;Y++)y.fillStyle="rgba(58,48,40,.46)",y.fillRect(B-2,110+G()*190,ae+4,5+G()*6)}O=y.createLinearGradient(0,285,0,384),O.addColorStop(0,"rgba(246,235,213,.85)"),O.addColorStop(1,"#fbf7ed"),y.fillStyle=O,y.fillRect(0,300,U,84),x(y,U,T,36,23)}),I("memory-03",(y,U,T)=>{let O=y.createRadialGradient(252,170,16,252,180,285);O.addColorStop(0,"#315d4a"),O.addColorStop(.52,"#17382f"),O.addColorStop(1,"#081b19"),y.fillStyle=O,y.fillRect(0,0,U,T),y.strokeStyle="#1f4d36",y.lineCap="round";for(let G=0;G<20;G++)y.lineWidth=3+G*7%8,y.beginPath(),y.moveTo(G<10?-10:522,G<10?30+G*28:360-G*24),y.quadraticCurveTo(G%2?420:90,90+G%5*32,140+G*29%260,160+G*17%150),y.stroke();d(y,U,T,22,["rgba(255,206,115,.75)","rgba(255,246,215,.8)"],31),O=y.createRadialGradient(226,152,10,262,184,110),O.addColorStop(0,"#ffab91"),O.addColorStop(.26,"#e24332"),O.addColorStop(.72,"#a91f20"),O.addColorStop(1,"#5e1118"),y.fillStyle=O,y.beginPath(),y.arc(256,188,92,0,Math.PI*2),y.fill(),y.fillStyle="rgba(255,255,255,.38)",y.beginPath(),y.ellipse(222,149,29,15,-.55,0,Math.PI*2),y.fill(),y.fillStyle="#d8a64d",y.fillRect(237,82,38,24),y.fillStyle="#f4d58c",y.fillRect(244,76,24,8),x(y,U,T,28,32)}),I("memory-04",(y,U,T)=>{let O=y.createLinearGradient(0,0,0,T);O.addColorStop(0,"#ab3d31"),O.addColorStop(.5,"#7e2023"),O.addColorStop(1,"#2c0b10"),y.fillStyle=O,y.fillRect(0,0,U,T),d(y,U,T,26,["rgba(255,219,146,.72)","rgba(255,245,214,.68)"],41),y.save(),y.translate(256,214),y.rotate(-.07),y.fillStyle="#c9342b",y.fillRect(-124,-86,248,172),y.fillStyle="#e54a35",y.fillRect(-124,-86,248,18),y.fillStyle="#f3e4c5",y.fillRect(-18,-88,36,176),y.fillRect(-126,-10,252,34),y.fillStyle="#d9ad58",y.fillRect(-8,-88,5,176),y.fillRect(-126,-3,252,5),y.strokeStyle="#f3e4c5",y.lineWidth=18,y.lineCap="round",y.beginPath(),y.ellipse(-38,-103,31,22,-.38,0,Math.PI*2),y.stroke(),y.beginPath(),y.ellipse(38,-103,31,22,.38,0,Math.PI*2),y.stroke(),y.restore(),x(y,U,T,18,42)}),I("memory-05",(y,U,T)=>{let O=y.createLinearGradient(0,0,0,T);O.addColorStop(0,"#6d8390"),O.addColorStop(.56,"#b8c8ca"),O.addColorStop(1,"#f2f3ef"),y.fillStyle=O,y.fillRect(0,0,U,T),y.fillStyle="#eef2ef",y.beginPath(),y.moveTo(0,256),y.quadraticCurveTo(130,232,260,254),y.quadraticCurveTo(384,224,512,252),y.lineTo(512,384),y.lineTo(0,384),y.fill(),S(y,58,278,138,"#2a443b"),S(y,112,280,102,"#355045"),S(y,462,278,134,"#2c443d"),S(y,410,282,92,"#3c554b"),E(y,260,278,1,"#744938","#a8362d"),y.fillStyle="#ffd982",y.fillRect(220,234,24,25),y.fillRect(284,234,24,25),y.fillStyle="#f5efe0",y.fillRect(246,252,28,26),x(y,U,T,92,51)}),I("memory-06",(y,U,T)=>{let O=y.createLinearGradient(0,0,0,T);O.addColorStop(0,"#334962"),O.addColorStop(.45,"#b98167"),O.addColorStop(.68,"#edc391"),O.addColorStop(1,"#f0e9da"),y.fillStyle=O,y.fillRect(0,0,U,T),y.fillStyle="#364255",y.beginPath(),y.moveTo(0,238),y.lineTo(112,170),y.lineTo(208,226),y.lineTo(318,154),y.lineTo(400,222),y.lineTo(512,180),y.lineTo(512,296),y.lineTo(0,296),y.fill(),y.fillStyle="rgba(248,245,236,.84)",y.beginPath(),y.moveTo(0,292),y.quadraticCurveTo(120,260,260,286),y.quadraticCurveTo(400,260,512,290),y.lineTo(512,384),y.lineTo(0,384),y.fill(),E(y,142,306,1.08,"#a53c2d","#f1dec0"),y.fillStyle="#ffd884",y.fillRect(98,266,25,23),y.fillRect(164,266,25,23);for(let G=292;G<500;G+=38)y.fillStyle="#6f5543",y.fillRect(G,280,5,60),y.fillRect(G,290,38,5);S(y,458,312,120,"#293e37"),d(y,U,T,12,["rgba(255,221,153,.7)"],61),x(y,U,T,30,62)}),I("memory-07",(y,U,T)=>{let O=y.createRadialGradient(256,180,20,256,190,290);O.addColorStop(0,"#2d5b45"),O.addColorStop(.65,"#14372e"),O.addColorStop(1,"#061715"),y.fillStyle=O,y.fillRect(0,0,U,T),d(y,U,T,24,["rgba(255,216,135,.68)","rgba(246,249,232,.64)"],71);let G=xe(72);for(let z=0;z<22;z++)y.save(),y.translate(40+G()*432,50+G()*280),y.rotate(G()*Math.PI*2),y.fillStyle=z%3?"#235b3d":"#37744d",y.beginPath(),y.ellipse(0,0,34+G()*16,11+G()*7,0,0,Math.PI*2),y.fill(),y.strokeStyle="rgba(170,203,156,.34)",y.lineWidth=2,y.beginPath(),y.moveTo(-24,0),y.lineTo(24,0),y.stroke(),y.restore();for(let z=0;z<36;z++){let B=48+G()*416,ae=55+G()*270,Y=7+G()*9,le=y.createRadialGradient(B-3,ae-4,1,B,ae,Y);le.addColorStop(0,"#ff9c82"),le.addColorStop(.35,"#d93932"),le.addColorStop(1,"#76171d"),y.fillStyle=le,y.beginPath(),y.arc(B,ae,Y,0,Math.PI*2),y.fill()}x(y,U,T,42,73)}),I("memory-08",(y,U,T)=>{let O=y.createLinearGradient(0,0,0,T);O.addColorStop(0,"#1f4840"),O.addColorStop(.55,"#163a35"),O.addColorStop(1,"#0c2524"),y.fillStyle=O,y.fillRect(0,0,U,T),d(y,U,T,58,["rgba(255,211,121,.82)","rgba(255,245,207,.84)","rgba(255,180,86,.72)"],81),y.fillStyle="rgba(13,41,34,.8)";for(let z=0;z<6;z++){let B=250+z*21;y.beginPath(),y.moveTo(256,B-225),y.lineTo(256-(38+z*27),B),y.lineTo(256+(38+z*27),B),y.closePath(),y.fill()}let G=xe(82);for(let z=0;z<48;z++){let B=256+(G()-.5)*(90+G()*90),ae=100+G()*210,Y=2+G()*7,le=y.createRadialGradient(B,ae,0,B,ae,Y);le.addColorStop(0,"rgba(255,250,220,.95)"),le.addColorStop(.35,"rgba(255,211,115,.62)"),le.addColorStop(1,"rgba(255,180,80,0)"),y.fillStyle=le,y.beginPath(),y.arc(B,ae,Y,0,Math.PI*2),y.fill()}x(y,U,T,34,83)})},_t=function(d,x){let S=new Image;S.decoding="async",S.onload=()=>{try{let I=S.naturalWidth||S.width||1,y=S.naturalHeight||S.height||1,U=Math.min(1,1024/Math.max(I,y)),T=Math.max(2,Math.round(I*U)),O=Math.max(2,Math.round(y*U)),G=document.createElement("canvas");G.width=T,G.height=O;let z=G.getContext("2d",{colorSpace:"srgb",alpha:!1,imageSmoothingQuality:"high"});z.imageSmoothingEnabled=!0,z.imageSmoothingQuality="high",z.fillStyle="#000",z.fillRect(0,0,T,O),z.drawImage(S,0,0,T,O);let B=new xr(G);B.colorSpace=Vt,B.magFilter=Hn,B.minFilter=ca,B.generateMipmaps=!0,B.anisotropy=Math.min(8,_&&_.capabilities?_.capabilities.getMaxAnisotropy():1),B.needsUpdate=!0,Cr(B,x,{width:T,height:O},d)}catch(E){console.warn("photo bake failed, fallback to raw texture",E);let I=new In(S);I.colorSpace=Vt,I.needsUpdate=!0,Cr(I,x,S,d)}},S.onerror=()=>console.warn("photo decode failed",x),S.src=d},Rr=function(d){let x=document.createElement("canvas");x.width=384,x.height=384;let S=x.getContext("2d"),E=d.naturalWidth||d.width,I=d.naturalHeight||d.height,y=Math.min(E,I),U=(E-y)/2,T=(I-y)/2;S.beginPath(),S.arc(192,192,190,0,Math.PI*2),S.clip(),S.drawImage(d,U,T,y,y,0,0,384,384);let O=new xr(x);return O.colorSpace=Vt,O.anisotropy=Math.min(8,_.capabilities.getMaxAnisotropy()),O},Cr=function(d,x,S,E){let I=S.width/S.height,y=4.9,U=4.9;I>1?U=y/I:y=U*I;let T=new Kt,O=new Kt,G=new Kt,z=(ae,Y,le,we,Te,Ae)=>{let Ie=new Kt,ze=ae+le*2,Qe=Y+le+we,Ne=new st(new Yn(ze,Qe),new Qt({color:397839,transparent:!0,opacity:.34,depthWrite:!1,toneMapped:!1}));Ne.position.set(.055,-.06,-.03),Ie.add(Ne);let Xe=new st(new Yn(ze,Qe),new Qt({color:12827819,toneMapped:!1,side:li}));Ie.add(Xe);let be=new st(new Yn(ae,Y),new Qt({map:d,color:14209733,toneMapped:!1,side:li}));be.position.set(0,(we-le)/2,.02),Ie.add(be);let Le=new Yt(new Xt({map:_e,color:Te,transparent:!0,opacity:Ae,blending:ft,depthWrite:!1}));return Le.scale.set(ze*2.3,Qe*2.3,1),Le.position.z=-.12,Ie.add(Le),Ie};O.add(z(y*.78,U*.78,y*.045,U*.2,16770749,.05)),G.add(z(y,U,y*.075,U*.22,16769966,.07)),G.visible=!1,T.add(O,G),T.userData={circle:O,focus:G,tilt:(Math.random()-.5)*.17},T.scale.setScalar(.9),N.add(T);let B=new zt(T,"PHOTO",!1);B.photoId=x,B.texture=d,B.source=E,T.position.copy(B.posTree),C.push(B),Dn()},tl=function(){q.forEach(d=>{w.remove(d.mesh),d.mesh.geometry.dispose(),d.mesh.material.dispose()}),q=[],ne.forEach(d=>{w.remove(d),d.geometry.dispose(),d.material.dispose()}),ne=[],ge.forEach(d=>{w.remove(d),d.traverse?d.traverse(x=>{x.geometry?.dispose(),x.material?.dispose()}):(d.geometry?.dispose(),d.material?.dispose())}),ge=[],ve.forEach(d=>{w.remove(d),d.material?.dispose()}),ve=[],A.forEach(d=>{w.remove(d),d.material?.dispose()}),A=[],oe&&(w.remove(oe),oe.traverse(d=>{d.material&&d.material.dispose()}),oe=null),Q&&(w.remove(Q),Q.traverse(d=>{d.geometry?.dispose(),d.material?.dispose()}),Q=null),C=C.filter(d=>d.type==="PHOTO")},Es=function(){if(vn==="live"){if(bn==="loading")return" · "+(Ti||"手势模型加载中…");if(bn==="error")return" · 手势模型加载失败：点『重试』"}switch(vn){case"live":return a.hand.detected?" · 手势识别中":" · 等待手势（20-30cm）";case"requesting":return" · 摄像头连接中…";case"denied":return" · 摄像头权限被拒：点『重试』";case"busy":return" · 摄像头被其他页面占用：关掉后用『重试』";case"no-device":return" · 没找到摄像头";case"ended":return" · 摄像头已断开：点『重试』";case"error":return" · 摄像头异常：点『重试』";default:return""}},Nn=function(d,x){vn=d,window.CAM_STATE=d;let S=document.getElementById("cam-status");if(S){S.classList.toggle("active",d==="live");let U=d==="live"?"#00ff00":d==="requesting"?"#ffcc00":"#ff3333";S.style.background=U,S.style.boxShadow="0 0 6px "+U}let E={idle:"摄像头未启动",requesting:"摄像头连接中…",live:"摄像头已连接",denied:"权限被拒",busy:"被其他页面占用","no-device":"未找到摄像头",ended:"摄像头已断开",error:"摄像头异常"},I=document.getElementById("cam-msg");if(I){let U=x?(E[d]||d)+" · "+x:E[d]||d;bn==="loading"?U+=" · "+(Ti||"模型加载中"):bn==="error"?U+=" · 手势模型失败":bn==="ready"&&d==="live"&&(U+=" · 手势就绪"),I.innerText=U}let y=document.getElementById("cam-retry");y&&y.classList.toggle("show",d!=="live"&&d!=="requesting"||bn==="error"),ln(),Pr()},Pr=function(){let d=document.getElementById("gesture-start");if(!d)return;let x=vn!=="live"||bn==="error"||bn==="idle";d.classList.toggle("show",x),vn!=="live"?d.innerText="✋ 开启手势识别":bn==="error"&&(d.innerText="⟳ 重试手势模型")},Qn=function(){try{return JSON.parse(localStorage.getItem(Lt)||"null")||{}}catch{return{}}},sr=function(d){try{localStorage.setItem(Lt,JSON.stringify(Object.assign(Qn(),d)))}catch{}},Sn=function(d,x,S){let E=S&&S[x],I=E?d.findIndex(y=>y.key===E):-1;return I<=0?d.slice():[d[I],...d.slice(0,I),...d.slice(I+1)]},En=function(d,x,S){let E=null,I=new Promise((y,U)=>{E=setTimeout(()=>U(new Error((S||"操作")+"超时")),x)});return Promise.race([d,I]).finally(()=>{E&&clearTimeout(E)})},$n=function(d){Ti=d||"",bn==="loading"&&(Nn(vn,""),ln())},Ts=function(d,x){bn=d,Ss=x||"",window.MODEL_STATE=d,Nn(vn,"")},Yu=function(){let d=document.getElementById("webcam-canvas"),x=d.getContext("2d",{willReadFrequently:!0});function S(){te.readyState>=2&&x.drawImage(te,0,0,d.width,d.height),requestAnimationFrame(S)}S()},fh=function(d,x,S){let E=d.x-x.x,I=d.y-x.y,y=(d.z||0)-(x.z||0),U=S.x-x.x,T=S.y-x.y,O=(S.z||0)-(x.z||0),G=Math.hypot(E,I,y)||1e-6,z=Math.hypot(U,T,O)||1e-6,B=(E*U+I*T+y*O)/(G*z);return Math.acos(Math.max(-1,Math.min(1,B)))*180/Math.PI},Zu=function(d){if(typeof d=="string")return d;let x=Array.isArray(d)?d[0]:d;return String(x&&(x.name||x.categoryName||x.label||x.displayName)||"")},cl=function(d,x,S){if(!d||d.length<21)return x!=null&&(ol[x]=null),null;let E=(at,Mt)=>Math.hypot(at.x-Mt.x,at.y-Mt.y,(at.z||0)-(Mt.z||0)),I=E(d[0],d[9]),y=E(d[5],d[17]),U=Math.max(I,y*.9,1e-4),T=qu.map(at=>{let Mt=fh(d[at.tip],d[at.pip],d[at.mcp]),Jt=E(d[at.tip],d[at.mcp])/U,dt=E(d[at.tip],d[0])/Math.max(E(d[at.pip],d[0]),1e-4),fn=ll((Mt-60)/105),rn=ll((Jt-.4)/.85),Bn=ll((dt-.95)/.55);return .5*fn+.3*rn+.2*Bn}),O=T;if(x!=null){let at=ol[x];at&&(O=T.map((Mt,Jt)=>at[Jt]*.4+Mt*.6)),ol[x]=O}let G=O.reduce((at,Mt)=>at+Mt,0)/O.length,z=O.filter(at=>at<Pt.foldedFinger).length,B=O.filter(at=>at>Pt.openFinger).length,ae=E(d[4],d[8])/U,Y=fh(d[4],d[3],d[2]),le=E(d[4],d[5])/U,we=Math.min(E(d[4],d[7]),E(d[8],d[3]),E(d[4],d[8]))/U,Te=[4,8,12,16,20],Ae=0,Ie=0,ze=0;for(let at of Te)Ae+=d[at].x,Ie+=d[at].y,ze+=d[at].z||0;Ae/=5,Ie/=5,ze/=5;let Qe=0,Ne=0,Xe=0;for(let at=0;at<5;at++){let Mt=d[Te[at]];Qe+=Math.hypot(Mt.x-Ae,Mt.y-Ie,(Mt.z||0)-ze),Ne+=E(Mt,d[0]);for(let Jt=at+1;Jt<5;Jt++)Xe=Math.max(Xe,E(Mt,d[Te[Jt]]))}let be=Qe/5/U,Le=Ne/5/U,ke=Xe/U,ht=be<=Pt.fivePinchMaxSpread&&ke<=Pt.fivePinchMaxPair&&Le>=Pt.fivePinchMinReach,Be=d[5].x-d[0].x,lt=d[5].y-d[0].y,It=d[17].x-d[0].x,Ye=d[17].y-d[0].y,Nt=(Be*Ye-lt*It)/Math.max(1e-6,Math.hypot(Be,lt)*Math.hypot(It,Ye)),Ut=Zu(S),Tt=Ut==="Right"&&Nt>Pt.palmFacingMin||Ut==="Left"&&Nt<-Pt.palmFacingMin,tt=!ht&&O[0]>.5&&O[1]<.68&&O[2]<.25&&O[3]<.3&&we<.72&&ae<.95,Ce=O.filter(at=>at>.78).length,ot=Y>Pt.thumbUpMinAngle&&le>Pt.thumbUpMinReach,De=z>=3&&Ce===0&&O[0]<Pt.fistIndexMax&&!tt&&!ht&&!ot&&Le<Pt.fistMaxReach,Ze=De&&z>=4&&G<.3,Dt=B>=3&&G>Pt.openAverage;return{fist:De,fistStrong:Ze,fivePinch:ht,thumbUp:ot,open:Dt,palmFacing:Tt,palmSin:Nt,handedness:Ut,tipSpread:be,tipReach:Le,tipMaxPair:ke,pinch:ae<Pt.pinchStartRatio,fingerHeart:tt,pinchRatio:ae,tipNear:we,thumbAngle:Y,thumbReach:le,extension:O,extensions:O,curls:O,average:G}},mh=function(){return{fistFrames:0,openFrames:0,pinchFrames:0,pinchReleaseFrames:0,pinchLatched:!1,heartFrames:0,galaxyFrames:0,lostFrames:0,lockedMode:null,holdCandidate:null,holdMs:0,lastT:0}},Da=function(d){d.fistFrames=0,d.openFrames=0,d.pinchFrames=0,d.pinchReleaseFrames=0,d.pinchLatched=!1,d.heartFrames=0,d.galaxyFrames=0,d.lostFrames=0,d.holdCandidate=null,d.holdMs=0,d.lastT=0},gh=function(d){if(!d||!d.extension)return!1;let x=d.extension;return x[0]>Pt.fistIndexMax&&x[1]<ei.otherFolded&&x[2]<ei.otherFolded&&x[3]<ei.otherFolded&&d.pinchRatio>ei.notPinching},vh=function(d,x){return a.mode!=="GALAXY"||a.dragging?!1:[d,x].filter(E=>E&&!E.fivePinch&&typeof E.pinchRatio=="number"&&E.pinchRatio<Pt.pinchEndRatio).length===1},hl=function(){let d=()=>({active:!1,anchorX:0,anchorY:0,anchorT:0,lastSeen:0,moved:!1,triggered:!1,missed:0,lastDx:0});return{slots:[d(),d()],lastTrigger:-1e9,lastDirection:null,movingSlot:-1,poseActive:!1}},Ju=function(d){let x=hl();d.slots=x.slots,d.lastTrigger=-1e9,d.lastDirection=null,d.movingSlot=-1,d.poseActive=!1},Ku=function(d){return(d[0].x+d[5].x+d[9].x+d[13].x+d[17].x)/5},Qu=function(d){return(d[0].y+d[5].y+d[9].y+d[13].y+d[17].y)/5},dl=function(d,x){return!!d&&!!x&&x.length>=21&&!!d.open&&!!d.palmFacing&&!d.fivePinch&&!(typeof d.pinchRatio=="number"&&d.pinchRatio<Pt.pinchEndRatio)},yh=function(){return{active:!1,lastX:[null,null],lastY:[null,null],driver:-1,cands:[],moved:!1,lastMoveAt:-1e9}},_h=function(d){d.active=!1,d.lastX=[null,null],d.lastY=[null,null],d.driver=-1,d.cands=[],d.moved=!1,d.lastMoveAt=-1e9},Mh=function(d,x,S,E,I,y){let U=!!x!=!!S,T=[];if(a.mode==="GALAXY"&&!a.dragging&&U&&(dl(x,E)&&T.push(0),dl(S,I)&&T.push(1)),!T.length)return _h(d),!1;let O=[null,null],G=[null,null];for(let Ie of T){let ze=Ie===0?E:I;O[Ie]=Ku(ze),G[Ie]=Qu(ze)}if(!(d.active&&d.cands.length===T.length&&d.cands.every((Ie,ze)=>Ie===T[ze])))return d.active=!0,d.cands=T.slice(),d.lastX=O.slice(),d.lastY=G.slice(),d.driver=T.length===1?T[0]:-1,d.moved=!1,!1;let B=T[0],ae=O[B]-d.lastX[B],Y=G[B]-d.lastY[B];if(d.moved=!1,Math.hypot(ae,Y)<fi.startDelta)return!1;if(Math.abs(ae)>fi.maxStep||Math.abs(Y)>fi.maxStep)return d.lastX=O.slice(),d.lastY=G.slice(),d.driver=-1,!1;d.lastX=O.slice(),d.lastY=G.slice(),d.driver=B;let le=Number.isFinite(a.camX)?a.camX:0,we=Number.isFinite(a.camY)?a.camY:0,Te=Math.max(-fi.maxOffset,Math.min(fi.maxOffset,le+ae*fi.gain)),Ae=Math.max(-fi.maxOffset,Math.min(fi.maxOffset,we+Y*fi.gain));return a.camX=Te,a.camY=Ae,d.moved=Te!==le||Ae!==we,d.moved&&(d.lastMoveAt=typeof y=="number"?y:performance.now()),d.moved},xh=function(){return{active:!1,spread:null,zone:"",moved:!1,lastMoveAt:-1e9}},ul=function(d){d.active=!1,d.spread=null,d.zone="",d.moved=!1,d.lastMoveAt=-1e9},bh=function(d,x,S,E,I,y,U){let T=!!x!=!!S,O=T?x||S:null,G=T?x?E:I:null;if(!((a.mode==="SCATTER"||a.mode==="HEART")&&!a.dragging&&T&&!!O&&!!G&&G.length>=21))return ul(d),!1;if(O.fist||O.fingerHeart)return d.active=!1,d.spread=null,d.zone="",d.moved=!1,!1;let B=typeof O.tipSpread=="number"&&Number.isFinite(O.tipSpread)?O.tipSpread:null;if(B==null)return ul(d),!1;let ae=Gi.smooth;d.spread=d.spread==null?B:d.spread*(1-ae)+B*ae;let Y=Gi.openSpread-Gi.pinchSpread,le=(d.spread-Gi.pinchSpread)/Y;le=Math.max(0,Math.min(1,le)),le=le*le*(3-2*le);let we=Gi.maxZ+(Gi.minZ-Gi.maxZ)*le,Te=Number.isFinite(a.camZ)?a.camZ:Number.isFinite(y)?y:48;return d.zone=le<.35?"out":le>.65?"in":"mid",d.moved=Math.abs(we-Te)>.3,d.active=d.zone!=="in"||d.moved||Number.isFinite(y)&&Math.abs(we-y)>.8,a.camZ=we,d.moved&&(d.lastMoveAt=typeof U=="number"?U:performance.now()),d.moved},Sh=function(d,x,S,E,I,y){let U=typeof y=="number"?y:performance.now(),T=a.mode==="FOCUS"||a.mode==="GALAXY",O=!!x!=!!S,G=!(typeof C<"u"&&Array.isArray(C))||C.some(ae=>ae.type==="PHOTO"),z=T&&O&&!a.dragging&&G,B=null;d.movingSlot=-1,d.poseActive=!1;for(let ae=0;ae<2;ae++){let Y=d.slots[ae],le=ae===0?x:S,we=ae===0?E:I;if(!(z&&!!le&&!!we&&we.length>=21&&gh(le))){Y.missed++,Y.moved=!1,Y.missed>=2&&(Y.active=!1,Y.triggered=!1,Y.anchorT=0,Y.lastSeen=0,Y.lastDx=0);continue}Y.missed=0,d.poseActive=!0;let Ae=1-we[8].x,Ie=we[8].y;if(Y.triggered){Y.lastSeen=U;continue}if(!Y.active){Y.active=!0,Y.anchorX=Ae,Y.anchorY=Ie,Y.anchorT=U,Y.lastSeen=U,Y.moved=!1,Y.lastDx=0;continue}if(U-Y.lastSeen>ei.gapResetMs){Y.anchorX=Ae,Y.anchorY=Ie,Y.anchorT=U,Y.lastSeen=U,Y.moved=!1,Y.lastDx=0;continue}Y.lastSeen=U;let ze=Ae-Y.anchorX,Qe=Ie-Y.anchorY,Ne=U-Y.anchorT;if(Ne>ei.maxDurationMs||Math.abs(Y.lastDx)>.03&&Y.lastDx*ze<0){Y.anchorX=Ae,Y.anchorY=Ie,Y.anchorT=U,Y.moved=!1,Y.lastDx=0;continue}if(Y.lastDx=ze,Math.abs(ze)>=ei.startDistance&&Math.abs(ze)>=Math.abs(Qe)*1.25&&(Y.moved=!0),!!Y.moved&&(d.movingSlot=ae,Math.abs(ze)>=ei.triggerDistance&&Math.abs(ze)>=Math.abs(Qe)*ei.horizontalRatio)){Y.triggered=!0,Y.moved=!1,Y.lastDx=0;let Xe=ze<0?"NEXT":"PREV";U-d.lastTrigger>=ei.cooldownMs&&(d.lastTrigger=U,d.lastDirection=Xe,B={direction:Xe,slot:ae,dx:ze,dy:Qe,dt:Ne});break}}return B},pl=function(d,x,S,E){let I=typeof E=="number"?E:performance.now(),y=d.lastT?Math.min(90,Math.max(0,I-d.lastT)):33;if(d.lastT=I,!x&&!S)return d.lostFrames++,d.lostFrames<Pt.lostFrames?(d.lockedMode&&d.holdMs>0&&(d.holdMs=Math.max(0,d.holdMs-y*.3),d.holdMs===0&&(d.holdCandidate=null)),null):(Da(d),d.lockedMode=a.gestureLock||d.lockedMode,"HANDS_LOST");d.lostFrames=0;let U=!!(x&&x.fivePinch||S&&S.fivePinch),T=!!(x&&x.fist&&!x.fivePinch&&x.average<.4||S&&S.fist&&!S.fivePinch&&S.average<.4),O=!T&&!!(x&&x.fingerHeart||S&&S.fingerHeart),G=!!(x&&S&&x.open&&S.open),z=!!(x&&x.open||S&&S.open),B=!!x!=!!S&&!!(x&&x.open&&x.palmFacing||S&&S.open&&S.palmFacing),ae=[x&&x.pinchRatio,S&&S.pinchRatio].filter(Ae=>typeof Ae=="number"),Y=ae.some(Ae=>Ae<Pt.pinchStartRatio),le=ae.some(Ae=>Ae<Pt.pinchEndRatio),we=(d.pinchLatched?le:Y)&&!T&&!O&&!U;if(d.pinchLatched){if(we)d.pinchReleaseFrames=0;else if(d.pinchReleaseFrames++,d.pinchReleaseFrames>=Pt.pinchReleaseFrames)return d.pinchLatched=!1,d.pinchFrames=0,d.pinchReleaseFrames=0,d.holdCandidate=null,d.holdMs=0,"PINCH_END"}if(we&&!d.pinchLatched){if(d.pinchFrames++,d.pinchFrames>=Pt.pinchFrames)return d.pinchLatched=!0,d.pinchFrames=0,d.pinchReleaseFrames=0,d.holdCandidate=null,d.holdMs=0,"PINCH_START"}else we||(d.pinchFrames=0);if(d.lockedMode){let Ae=null;if(T?Ae="TREE":G?Ae="GALAXY":O?Ae="HEART":z&&a.mode!=="HEART"&&!(a.mode==="GALAXY"&&B)&&(Ae="SCATTER"),we||d.pinchLatched||!T&&U||!Ae||Ae===d.lockedMode)return d.holdMs=Math.max(0,d.holdMs-y*1.8),d.holdMs===0&&(d.holdCandidate=null),null;if(d.holdCandidate!==Ae&&(d.holdCandidate=Ae,d.holdMs=0),d.holdMs=Math.min(Pt.switchHoldMs,d.holdMs+y),d.holdMs>=Pt.switchHoldMs){let Ie=Ae;return d.lockedMode=Ie,a.gestureLock=Ie,d.holdCandidate=null,d.holdMs=0,a.gestureNotice="已切换到“"+($u[Ie]||Ie)+"”",a.gestureNoticeUntil=performance.now()+1600,Ie}return null}if(we||d.pinchLatched)return null;if(U&&!T)return d.fistFrames=Math.max(0,d.fistFrames-1),d.openFrames=0,d.heartFrames=0,d.galaxyFrames=0,null;let Te=Ae=>(d.lockedMode=Ae,a.gestureLock=Ae,d.holdCandidate=null,d.holdMs=0,a.gestureNotice="",a.gestureNoticeUntil=0,Ae);if(T)return d.fistFrames=Math.min(Pt.fistFrames+1,d.fistFrames+1),d.openFrames=0,d.heartFrames=0,d.galaxyFrames=0,d.fistFrames>=Pt.fistFrames?Te("TREE"):null;if(d.fistFrames=Math.max(0,d.fistFrames-1),O)return d.heartFrames++,d.openFrames=0,d.galaxyFrames=0,d.heartFrames>=Pt.heartFrames?(d.pinchLatched=!1,Te("HEART")):null;if(d.heartFrames=0,G)return d.galaxyFrames++,d.openFrames=0,d.galaxyFrames>=Pt.galaxyFrames?Te("GALAXY"):null;if(d.galaxyFrames=0,z&&a.mode==="HEART")return d.openFrames=0,null;if(z&&!(a.mode==="GALAXY"&&B)){if(d.openFrames++,d.openFrames>=Pt.openFrames)return d.pinchLatched=!1,Te("SCATTER")}else d.openFrames=0;return null},Th=function(d,x){return Eh.set(1-2*d.x,1-2*d.y,.5).unproject(v).sub(v.position).normalize(),x.copy(v.position).addScaledVector(Eh,Xn.depth)},tp=function(d,x,S){let E,I,y;return d===2?(E=S?1:0,I=S?.86:0,y=S?.55:0):d===1?(E=S?1:.86,I=S?.72:.68,y=S?.3:.42):(E=S?.48:.42,I=S?.72:.66,y=S?1:.98),[E*x,I*x,y*x]},np=function(){if(Xn.group)return;let d=new Kt;for(let T of ep){let O=new St;O.setAttribute("position",new bt(new Float32Array(Xn.max*3),3).setUsage(ci)),O.setAttribute("color",new bt(new Float32Array(Xn.max*3),3).setUsage(ci)),O.setDrawRange(0,0);let G=new ss(O,new _a({vertexColors:!0,transparent:!0,opacity:.55,blending:ft,depthTest:!1,depthWrite:!1,toneMapped:!1})),z=new Vn(O,new Un({size:.3,map:_e,vertexColors:!0,transparent:!0,blending:ft,depthTest:!1,depthWrite:!1,sizeAttenuation:!0,toneMapped:!1}));G.frustumCulled=z.frustumCulled=!1,G.renderOrder=901,z.renderOrder=901;let B=new Yt(new Xt({map:_e,color:12181247,transparent:!0,opacity:.8,blending:ft,depthTest:!1,depthWrite:!1,toneMapped:!1}));B.renderOrder=902,B.visible=!1,d.add(G,z,B),Xn.traces.push({tip:T,geo:O,line:G,dots:z,halo:B,pts:[]})}let x=new St;x.setAttribute("position",new bt(new Float32Array(wi.length*6),3).setUsage(ci)),x.setAttribute("color",new bt(new Float32Array(wi.length*6),3).setUsage(ci));let S=new Lo(x,new _a({vertexColors:!0,transparent:!0,opacity:.3,blending:ft,depthTest:!1,depthWrite:!1,toneMapped:!1}));S.frustumCulled=!1,S.renderOrder=901,S.visible=!1,d.add(S);let E=new St;E.setAttribute("position",new bt(new Float32Array(wi.length*Na*3),3).setUsage(ci)),E.setAttribute("color",new bt(new Float32Array(wi.length*Na*3),3).setUsage(ci));let I=new Vn(E,new Un({size:.12,map:_e,vertexColors:!0,transparent:!0,blending:ft,depthTest:!1,depthWrite:!1,sizeAttenuation:!0,toneMapped:!1}));I.frustumCulled=!1,I.renderOrder=902,I.visible=!1,d.add(I);let y=new St;y.setAttribute("position",new bt(new Float32Array(63),3).setUsage(ci)),y.setAttribute("color",new bt(new Float32Array(63),3).setUsage(ci));let U=new Vn(y,new Un({size:.24,map:_e,vertexColors:!0,transparent:!0,blending:ft,depthTest:!1,depthWrite:!1,sizeAttenuation:!0,toneMapped:!1}));U.frustumCulled=!1,U.renderOrder=902,U.visible=!1,d.add(U),b.add(d),Xn.group=d,Xn.bones=S,Xn.beads=I,Xn.joints=U,window.LIGHT_PAINT=Xn},wh=function(d,x){let S=Xn;if(!S.group)return;if(!d){S.lastSeen=0;return}let E=performance.now();S.lastSeen=E,S.fingerHeart=!!(x&&x.fingerHeart),x&&x.extension&&(S.ext=x.extension);let I=Math.hypot((d[5].x-d[17].x)*2,(d[5].y-d[17].y)*2);S.palm=Math.max(.5,I*S.depth*Math.tan(v.fov*Math.PI/360));let y=S.joints.geometry.attributes.position.array;for(let U=0;U<21;U++)Th(d[U],or),y[U*3]=or.x,y[U*3+1]=or.y,y[U*3+2]=or.z;S.joints.geometry.attributes.position.needsUpdate=!0;for(let U of S.traces){Th(d[U.tip],or);let T=U.pts[U.pts.length-1];(!T||T.p.distanceToSquared(or)>.004)&&(U.pts.push({p:or.clone(),t:E}),U.pts.length>S.max&&U.pts.shift())}},ip=function(){let d=Xn;if(!d.group)return;let x=performance.now(),S=x-d.lastSeen<160,E=d.life*1e3;for(let z of d.traces){for(;z.pts.length&&x-z.pts[0].t>E;)z.pts.shift();let B=z.pts.length,ae=z.geo.attributes.position.array,Y=z.geo.attributes.color.array;for(let we=0;we<B;we++){let Te=z.pts[we],Ae=Math.pow(Math.max(0,1-(x-Te.t)/E),1.6);ae[we*3]=Te.p.x,ae[we*3+1]=Te.p.y,ae[we*3+2]=Te.p.z,Y[we*3]=.52*Ae,Y[we*3+1]=.76*Ae,Y[we*3+2]=Ae}z.geo.setDrawRange(0,B),z.geo.attributes.position.needsUpdate=!0,z.geo.attributes.color.needsUpdate=!0,z.dots.material.size=Math.max(.04,d.palm*.07);let le=z.pts[B-1];if(z.halo.visible=S&&!!le,le){z.halo.position.copy(le.p);let we=d.palm*.26;z.halo.scale.set(we,we,1)}}if(d.bones.visible=d.beads.visible=d.joints.visible=S,!S)return;let I=d.joints.geometry.attributes.position.array,y=d.bones.geometry.attributes.position.array,U=d.bones.geometry.attributes.color.array,T=d.beads.geometry.attributes.position.array,O=d.beads.geometry.attributes.color.array;for(let z=0;z<wi.length;z++){let B=wi[z][0],ae=wi[z][1],Y=wi[z][2],le=wi[z][3],we=I[B*3],Te=I[B*3+1],Ae=I[B*3+2],Ie=I[ae*3],ze=I[ae*3+1],Qe=I[ae*3+2],Ne=le>=0?.25+.75*Math.min(1,Math.max(0,d.ext[le]||0)):d.fingerHeart?1:.55,Xe=tp(Y,Ne,d.fingerHeart);y[z*6]=we,y[z*6+1]=Te,y[z*6+2]=Ae,y[z*6+3]=Ie,y[z*6+4]=ze,y[z*6+5]=Qe;for(let be=0;be<2;be++)U[z*6+be*3]=Xe[0],U[z*6+be*3+1]=Xe[1],U[z*6+be*3+2]=Xe[2];for(let be=1;be<=Na;be++){let Le=be/(Na+1),ke=(z*Na+(be-1))*3;T[ke]=we+(Ie-we)*Le,T[ke+1]=Te+(ze-Te)*Le,T[ke+2]=Ae+(Qe-Ae)*Le,O[ke]=Xe[0],O[ke+1]=Xe[1],O[ke+2]=Xe[2]}}d.bones.geometry.attributes.position.needsUpdate=!0,d.bones.geometry.attributes.color.needsUpdate=!0,d.beads.geometry.attributes.position.needsUpdate=!0,d.beads.geometry.attributes.color.needsUpdate=!0;let G=d.joints.geometry.attributes.color.array;for(let z=0;z<21;z++){let B=z===4||z===8||z===12||z===16||z===20?1:.7;G[z*3]=B,G[z*3+1]=(d.fingerHeart?.74:.5)*B,G[z*3+2]=(d.fingerHeart?.36:.66)*B}d.joints.geometry.attributes.color.needsUpdate=!0,d.joints.material.size=Math.max(.05,d.palm*(d.fingerHeart?.1:.09)),d.beads.material.size=Math.max(.03,d.palm*.055)},Ah=function(){let d=null,x=1/0,S=a.hand.detected?a.hand.sx:0,E=a.hand.detected?a.hand.sy:0;return C.filter(I=>I.type==="PHOTO").forEach(I=>{I.mesh.updateMatrixWorld();let y=new D;I.mesh.getWorldPosition(y);let U=y.project(v),T=Math.hypot(U.x-S,U.y+E);U.z>-1&&U.z<1&&T<x&&(x=T,d=I.mesh)}),d},rp=function(){if(a.dragging||a.mode!=="GALAXY")return!1;let d=Ah();return d?(a.focusTarget===d&&(a.focusTarget=null),a.dragging=!0,a.dragMesh=d,a.dragStart=performance.now(),a.dragStartX=a.hand.sx,a.dragStartY=a.hand.sy,a.dragMoved=0,!0):!1},lr=function(d){if(!a.dragging)return;a.dragging=!1;let x=a.dragMesh;a.dragMesh=null;let E=performance.now()-a.dragStart<450||a.dragMoved<.12;d&&x&&E?(setMode("FOCUS"),a.focusType=0,a.focusTarget=x,Dn(),ln()):x&&a.mode==="FOCUS"&&setMode("SCATTER")},Rh=function(d,x){let S=document.getElementById("gesture-badge");if(!S)return;let E="未检测到手",I=Ur.movingSlot>=0,y=Ur.poseActive,U=d&&d.fingerHeart||x&&x.fingerHeart,T=a.mode==="GALAXY"&&ws.active&&performance.now()-ws.lastMoveAt<260,O=a.mode==="GALAXY"&&!!d!=!!x&&!!(d&&d.open&&d.palmFacing||x&&x.open&&x.palmFacing),G=a.mode==="SCATTER"||a.mode==="HEART"?As.zone:"";if(I?E="☝ 左右滑动换照片":(a.mode==="FOCUS"||a.mode==="GALAXY")&&y&&(!U||a.mode==="FOCUS")?E="☝ 食指左右滑":T?E="✋ 手心上下左右移画面":O?E="✋ 掌心朝镜头 · 上下左右移画面":G==="out"?E="🤏 五指捏合 · 缩小":G==="in"?E="🖐 五指张开 · 放大":G==="mid"?E="🤏 五指开合缩放":d&&d.fist||x&&x.fist?E="握拳":d&&x&&d.open&&x.open?E="双手张开":U?E="比心 🫰":d&&d.pinchRatio<Pt.pinchStartRatio||x&&x.pinchRatio<Pt.pinchStartRatio?E="捏合":d&&d.open||x&&x.open?E="张手":(d||x)&&(E="手掌"),a.gestureLock&&E!=="未检测到手"){let z=Wn,B="";z&&z.holdCandidate&&z.holdCandidate!==z.lockedMode&&z.holdMs>60&&(B=" "+Math.min(99,Math.round(z.holdMs/Pt.switchHoldMs*100))+"%"),E="🔒 "+E+B}S.innerText!==E&&(S.innerText=E),S.classList.toggle("show",bn==="ready")},Ch=function(d){let x=d.landmarks&&d.landmarks[0],S=d.landmarks&&d.landmarks[1],E=cl(x,0,d.handednesses&&d.handednesses[0]),I=cl(S,1,d.handednesses&&d.handednesses[1]),y=performance.now();Mh(ws,E,I,x,S,y),bh(As,E,I,x,S,v.position.z,y);let U=Sh(Ur,E,I,x,S,y);if(Rh(E,I),U&&(U.direction==="NEXT"?focusNextPhoto():focusPrevPhoto())&&(a.gestureNotice=U.direction==="NEXT"?"☝ 已切换到下一张照片":"☝ 已切换到上一张照片",a.gestureNoticeUntil=performance.now()+1500,Da(Wn),ln()),!E&&!I){pl(Wn,null,null)==="HANDS_LOST"&&(a.hand.detected=!1,a.hand2.detected=!1,a.hand2.span=0,a.hand2.pinchSpan=0,a.hand.smoothInit=!1,lr(!1),wh(null));return}a.hand.detected=!0,a.hand2.detected=!!(E&&I);let T=a.dragging?Pt.pinchEndRatio:Pt.pinchStartRatio,O=E&&E.pinchRatio<T?x:I&&I.pinchRatio<T?S:null,G=O||x||S,z=O?O===x?E:I:E||I,B=O?{x:(G[4].x+G[8].x)/2,y:(G[4].y+G[8].y)/2}:G[9];if(a.hand.x=(B.x-.5)*2,a.hand.y=(B.y-.5)*2,a.hand.smoothInit||(a.hand.sx=a.hand.x,a.hand.sy=a.hand.y,a.hand.smoothInit=!0),a.hand.sx+=(a.hand.x-a.hand.sx)*.35,a.hand.sy+=(a.hand.y-a.hand.sy)*.35,a.mode==="HEART"&&!a.dragging&&xi.set(a.hand.sx*10,-a.hand.sy*6,0),a.dragging){let le=a.hand.sx-a.dragStartX,we=a.hand.sy-a.dragStartY;a.dragMoved=Math.max(a.dragMoved,Math.hypot(le,we))}let ae=a.mode==="FOCUS"&&Ur.poseActive||a.mode==="GALAXY"&&(Ur.movingSlot>=0||!!(U&&U.direction));if(ae){let le=Wn.lockedMode||a.gestureLock;Da(Wn),Wn.lockedMode=le}let Y=ae?null:pl(Wn,E,I);if(window.__GESTURE_TRACE&&((window.__GESTURE_TRACE_LOG||(window.__GESTURE_TRACE_LOG=[])).push([Math.round(performance.now()),Y||"-",E?[+E.average.toFixed(2),E.fist?1:0,E.open?1:0,E.fingerHeart?1:0]:null,I?[+I.average.toFixed(2),I.fist?1:0,I.open?1:0,I.fingerHeart?1:0]:null,Wn.fistFrames,Wn.openFrames,Math.round(Wn.holdMs),Wn.lostFrames,a.mode,a.gestureLock]),window.__GESTURE_TRACE_LOG.length>240&&window.__GESTURE_TRACE_LOG.shift()),Y==="HANDS_LOST"?lr(!1):Y==="TREE"?(lr(!1),a.mode!=="TREE"&&setMode("TREE",!0),a.lastSwitch=y,ln()):Y==="SCATTER"?(lr(!1),a.mode!=="SCATTER"&&setMode("SCATTER",!0),a.lastSwitch=y,ln()):Y==="HEART"?(lr(!1),a.mode!=="HEART"&&setMode("HEART",!0),a.lastSwitch=y,ln()):Y==="GALAXY"?(lr(!1),a.mode!=="GALAXY"&&setMode("GALAXY",!0),a.lastSwitch=y,ln()):Y==="PINCH_START"?vh(E,I)&&rp():Y==="PINCH_END"&&a.dragging&&lr(!0),E&&I&&(a.mode==="GALAXY"||a.mode==="HEART")){let le=Math.abs(x[0].x-S[0].x),we=E.pinchRatio<.58,Te=I.pinchRatio<.58,Ae=a.mode==="HEART"&&nt?20:16,Ie=a.mode==="HEART"?nt?88:90:nt?88:80;if(we&&Te){a.hand2.span=0;let ze={x:(x[4].x+x[8].x)/2,y:(x[4].y+x[8].y)/2},Qe={x:(S[4].x+S[8].x)/2,y:(S[4].y+S[8].y)/2},Ne=Math.hypot(ze.x-Qe.x,ze.y-Qe.y);a.hand2.pinchSpan>0&&(a.camZ=Math.max(Ae,Math.min(Ie,(a.camZ!=null?a.camZ:v.position.z)-(Ne-a.hand2.pinchSpan)*60))),a.hand2.pinchSpan=Ne}else if(a.mode==="GALAXY"&&E.open&&I.open){if(a.hand2.pinchSpan=0,a.hand2.span>0){let ze=le-a.hand2.span;a.camZ=Math.max(Ae,Math.min(Ie,(a.camZ!=null?a.camZ:v.position.z)-ze*52))}a.hand2.span=le}else a.hand2.pinchSpan=0,a.hand2.span=0}else a.hand2.span=0,a.hand2.pinchSpan=0;wh(G,z)},Ph=function(){requestAnimationFrame(Ph);let d=Math.min(se.getDelta(),.05),x=se.getElapsedTime();if(ys(),hh(),Et(x,d),Ue&&X){Ue.getByteFrequencyData(Ge);let T=0;for(let G=2;G<14;G++)T+=Ge[G];let O=Math.min(1,T/12/150);Je+=(O-Je)*Math.min(1,d*6)}else Je+=(0-Je)*Math.min(1,d*2.5);if(V&&a.mode==="TREE"){V.visible=!0;for(let T=0;T<r.snow.count;T++){V.getMatrixAt(T,H.matrix),H.matrix.decompose(H.position,H.quaternion,H.scale);let O=j[T];H.position.y-=O.vy*r.snow.speed*d,H.position.x+=Math.sin(x*.5+T)*2.5*d,H.position.z+=Math.cos(x*.3+T)*1.5*d,H.rotation.x+=O.rx*d,H.rotation.y+=O.ry*d,H.rotation.z+=O.rz*d,H.position.y<-25&&(H.position.y=40,H.position.x=(Math.random()-.5)*r.snow.range,H.position.z=(Math.random()-.5)*r.snow.range),H.updateMatrix(),V.setMatrixAt(T,H.matrix)}V.instanceMatrix.needsUpdate=!0}else V&&(V.visible=!1);if(s.x!==0||s.y!==0){let T=r.interaction.rotationSpeed*2;a.rotation.x+=s.x*T*d,a.rotation.y+=s.y*T*d}else if(a.mode==="SCATTER"&&a.hand.detected&&!a.dragging&&!As.active){let O=r.interaction.rotationSpeed;a.hand.x>.3?a.rotation.y-=O*d*(a.hand.x-.3):a.hand.x<-.3&&(a.rotation.y-=O*d*(a.hand.x+.3)),a.hand.y<-.3?a.rotation.x+=O*d*(-a.hand.y-.3):a.hand.y>.3&&(a.rotation.x-=O*d*(a.hand.y-.3))}else a.mode==="TREE"?(a.rotation.y+=.3*d,a.rotation.x+=(0-a.rotation.x)*2*d):a.mode==="GALAXY"?a.rotation.y+=.06*d:a.rotation.y+=.1*d;a.mode==="HEART"&&di.lerp(xi,1-Math.exp(-4*d));let S=a.mode==="TREE"?"tree":a.mode==="HEART"?"heart":"glow";window.__particleBlendMode!==S&&(window.__particleBlendMode=S,q.forEach(T=>{if(T.isDust)return;let O=T.mesh.material,G=S!=="glow";O.blending=G?Ta:ft,O.opacity=G?T.baseOpacity*(S==="heart"?.9:.96):T.baseOpacity,O.needsUpdate=!0}));let E=nt?68:48,I=E;a.mode==="GALAXY"&&(I=E*.62),a.camZ!=null&&(I=a.camZ),v.position.z+=(I-v.position.z)*(1-Math.exp(-2.4*d));let y=Number.isFinite(a.camX)?a.camX:0;v.position.x+=(y-v.position.x)*(1-Math.exp(-3.2*d));let U=(nt?1:2)+(Number.isFinite(a.camY)?a.camY:0);v.position.y+=(U-v.position.y)*(1-Math.exp(-3.2*d)),w.rotation.y=a.rotation.y,w.rotation.x=a.rotation.x,w.updateMatrixWorld(!0),v.updateMatrixWorld(),w.getWorldQuaternion(We).invert(),Ve.copy(We).multiply(v.quaternion),Z=nn.lerp(Z,a.mode==="TREE"?1:0,1-Math.exp(-5*d)),ne.forEach(T=>{T.visible=Z>.01,T.material.opacity=T.userData.baseOpacity*Z*(1+Je*.25),T.userData.bough&&(T.rotation.z=T.userData.baseTilt+Math.sin(x*1.45+T.userData.phase)*.01+Je*(.022*Math.sin(x*3.1+T.userData.phase)+.01))}),ge.forEach(T=>{T.visible=Z>.01&&He.ground>.01,T.material&&(T.material.opacity=T.userData.baseOpacity*Z*He.ground),T.userData.spin&&(T.rotation.y=x*T.userData.spin)}),oe&&(oe.visible=Z>.01&&He.heart>.01,oe.scale.setScalar(Z*He.heart*(1+.05*Math.sin(x*2.2)))),ve.forEach(T=>{let O=T.userData,G=Z>.01&&He.heart>.01;T.visible=G,G&&(T.material.opacity=O.baseOpacity*Z*He.heart*(.92+.08*Math.sin(x*1.8+O.phase)),T.position.y=O.baseY+Math.sin(x*1.15+O.phase)*.07,T.material.rotation=O.baseRotation+Math.sin(x*.75+O.phase)*.045)}),A.forEach(T=>{let O=T.userData,G=Z>.01&&He.heart>.01;if(T.visible=G,!G)return;let z=x*O.speed+O.phase;T.position.set(Math.cos(z)*O.radius,O.height+Math.sin(x*.9+O.tw)*.32,Math.sin(z)*O.radius);let B=.78+.22*Math.sin(x*2.6+O.tw)+Je*.3;T.scale.set(O.baseScale*B,O.baseScale*B,1),T.material.opacity=.9*Z*He.heart*(.72+.28*Math.sin(x*3.1+O.tw*2))}),Q&&(Q.visible=Z>.01,Q.scale.setScalar(1.05*Z)),C.forEach(T=>T.update(d,a.mode,a.focusTarget)),q.forEach(T=>{T.mesh.instanceMatrix.needsUpdate=!0,T.mesh.material.opacity=T.baseOpacity*(T.isDust?He.dust:1)*(a.mode==="TREE"&&!T.isDust?1.06:a.mode==="HEART"&&!T.isDust?.9:1)}),ip(),R.render()};window.__TREE_APP_BOOTED__=!0;let n=null,e=null,t="GrandTreeDB_v17_Clean",i=null,r={colors:{bg:1917756,champagneGold:16767114,deepGreen:2315582,accentRed:13189941},particles:{count:52e3,dustCount:2200,treeHeight:25.5,treeRadius:13},snow:{count:420,range:68,speed:2.6,sizeBase:.05,sizeVar:.11},camera:{z:46},interaction:{rotationSpeed:1.4,grabRadius:.25}},a={mode:"TREE",focusTarget:null,focusType:0,hand:{detected:!1,x:0,y:0,sx:0,sy:0,smoothInit:!1},hand2:{detected:!1,span:0,pinchSpan:0},rotation:{x:0,y:0},uiVisible:!0,cameraVisible:!0,dragging:!1,dragMesh:null,dragStart:0,dragStartX:0,dragStartY:0,dragMoved:0,camX:0,camY:0,camZ:null,lastSwitch:0,gestureLock:null,gestureNotice:"",gestureNoticeUntil:0},s={x:0,y:0},o={style1:{font:"'Ma Shan Zheng', 'STKaiti', 'KaiTi', cursive",spacing:"4px",shadow:"2px 2px 8px rgba(180,50,50,0.8)",transform:"none"},style2:{font:"'Cinzel', 'Times New Roman', serif",spacing:"6px",shadow:"0 0 20px rgba(255,215,0,0.5)",transform:"none"},style3:{font:"'Great Vibes', 'Snell Roundhand', cursive",spacing:"1px",shadow:"0 0 15px rgba(255,200,255,0.7)",transform:"none"},style4:{font:"'Monoton', 'Impact', cursive",spacing:"1px",shadow:"0 0 10px #fff",transform:"none"},style5:{font:"'Abril Fatface', 'Georgia', serif",spacing:"0px",shadow:"0 5px 15px rgba(0,0,0,0.8)",transform:"none"}},l,b,v,_,R,w,C=[],N=new Kt,V,H=new jt,j=[],se=new Ea,k,te,re,_e,Pe,ce,he,me,J,K,Se,L,P,$,de,W,ie=new Audio;ie.loop=!0;let X=!1,q=[],ne=[],ge=[],ve=[],A=[],oe,Q,Z=1,fe=null,Re=null,Ue=null,Ge=null,Je=0,Ve=new kn,We=new kn,ct=new D,qt=new D,Ke=new D,At=new D,mt=new D,wr=new D,di=new D,xi=new D,Cn=new D,gn=new D,He={active:!1,start:0,tree:1,ribbon:1,heart:1,ground:1,dust:1,photos:1,codeLines:[],codeTyped:-1,line1:"",line2:"",line2Opacity:.88};window.focusPhotoById=d=>{let x=C.find(S=>S.type==="PHOTO"&&String(S.photoId)===String(d));return x?(setMode("FOCUS"),a.focusType=0,a.focusTarget=x.mesh,Dn(),ln(),!0):!1},window.focusNextPhoto=()=>{let d=C.filter(S=>S.type==="PHOTO");if(!d.length)return!1;let x=d.findIndex(S=>S.mesh===a.focusTarget);return focusPhotoById(d[(x+1)%d.length].photoId)},window.focusPrevPhoto=()=>{let d=C.filter(E=>E.type==="PHOTO");if(!d.length)return!1;let x=d.findIndex(E=>E.mesh===a.focusTarget),S=x<0?d.length-1:(x-1+d.length)%d.length;return focusPhotoById(d[S].photoId)};async function on(){i&&(document.body.classList.add("exported-mode"),r=i.config,setTimeout(()=>rr(i.text.fontKey,i.text.line1,i.text.line2,i.text.size,i.text.color),100)),pe(),xs(),bs(),F(),ye(),vt(),np(),xn(),pn(),yt(),Rt(),ue(),setupEvents(),Ph(),Wu({isMobile:nt,onFinish:Jn,onReveal:Jn,getSkeleton:_s});let d=document.getElementById("loader");d&&(d.style.opacity=0,setTimeout(()=>d.remove(),500));try{await c(),i||bi();let x=await p();x?.length>0&&(N.clear(),C=C.filter(E=>E.type!=="PHOTO"),x.forEach(E=>_t(E.data,E.id)));let S=await M();S&&(ie.src=URL.createObjectURL(S),i&&document.body.addEventListener("click",()=>{X||toggleMusicPlay()},{once:!0}),Ei(!1))}catch(x){console.warn(x)}nt?Pr():setTimeout(()=>{vn==="idle"&&al()},700),gs(),setMode("TREE"),vs()}window.toggleUI=()=>{a.uiVisible=!a.uiVisible,document.getElementById("left-sidebar").classList.toggle("panel-hidden",!a.uiVisible),document.querySelector(".bottom-left-panel").classList.toggle("panel-hidden",!a.uiVisible),document.getElementById("toggle-ui-btn").textContent=a.uiVisible?"⚙ 收起设置":"⚙ 设置",document.getElementById("dock-settings").classList.toggle("active",a.uiVisible)},window.toggleCameraDisplay=()=>{a.cameraVisible=!a.cameraVisible,document.getElementById("webcam-wrapper").classList.toggle("camera-hidden",!a.cameraVisible)},window.toggleFullScreen=()=>{document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen()},window.finishCyberIntro=Jn,window.updateTextConfig=()=>{let d=document.getElementById("font-select").value,x=document.getElementById("input-line1").value,S=document.getElementById("input-line2").value,E=document.getElementById("slider-fontsize").value,I=document.getElementById("color-picker").value;localStorage.setItem("v16_text_config",JSON.stringify({fontKey:d,line1:x,line2:S,size:E,color:I})),rr(d,x,S,E,I)},window.toggleMusicPlay=()=>{if(!ie.src)return alert("请先上传音乐");X?(ie.pause(),X=!1):(Si(),ie.play(),X=!0),Ei(X)},window.replayMusic=()=>{ie.src&&(Si(),ie.currentTime=0,ie.play(),X=!0,Ei(!0))},window.updateVolume=d=>{ie.volume=d/100},window.updateRotationSpeed=d=>{r.interaction.rotationSpeed=parseFloat(d)},window.setMode=function(d,x=!1){if(He.active&&Jn(),!x){a.gestureLock=null,a.gestureNotice="",a.gestureNoticeUntil=0;let E=window.__treeDebug&&window.__treeDebug.gestureState;E&&(E.lockedMode=null,Da(E))}let S=a.mode;a.mode=d,a.focusTarget=null,a.camX=0,a.camY=0,a.camZ=null,a.hand2.span=0,a.hand2.pinchSpan=0,a.dragging=!1,a.dragMesh=null,d==="HEART"&&(di.set(0,0,0),xi.set(0,0,0),S!=="HEART"&&(a.rotation.x=0,a.rotation.y=0)),document.getElementById("dock-tree")?.classList.toggle("active",d==="TREE"),document.getElementById("dock-scatter")?.classList.toggle("active",d==="SCATTER"),document.getElementById("dock-heart")?.classList.toggle("active",d==="HEART"),document.getElementById("dock-galaxy")?.classList.toggle("active",d==="GALAXY"),document.getElementById("dock-photo")?.classList.toggle("active",d==="FOCUS"),Dn(),ln()},window.triggerPhotoGrab=()=>{He.active&&Jn(),a.focusType=Math.floor(Math.random()*4);let d=Ah();return d?(setMode("FOCUS"),a.focusTarget=d,Dn(),!0):!1},window.startRotate=d=>{d==="up"&&(s.x=-1),d==="down"&&(s.x=1),d==="left"&&(s.y=-1),d==="right"&&(s.y=1)},window.stopRotate=()=>{s={x:0,y:0}},window.resetRotation=()=>{a.rotation={x:0,y:0},a.mode!=="TREE"&&setMode("TREE")},window.setupEvents=function(){window.addEventListener("resize",()=>{v.aspect=window.innerWidth/window.innerHeight,v.updateProjectionMatrix(),_.setSize(window.innerWidth,window.innerHeight),R.setSize(window.innerWidth,window.innerHeight)}),document.getElementById("file-input").addEventListener("change",d=>{let x=d.target.files;x.length&&Array.from(x).forEach(S=>{let E=new FileReader;E.onload=I=>{let y=I.target.result,U=h(y);_t(y,U)},E.readAsDataURL(S)})}),document.getElementById("music-input").addEventListener("change",d=>{let x=d.target.files[0];x&&(g(x),ie.src=URL.createObjectURL(x),Si(),ie.play().then(()=>{X=!0,Ei(!0)}).catch(console.error))}),window.addEventListener("keydown",d=>{if(d.target.tagName==="INPUT"||d.target.tagName==="TEXTAREA"||d.target.tagName==="SELECT")return;let x=d.key.toLowerCase(),S=d.code;x==="h"&&window.toggleUI(),S==="Space"&&(d.preventDefault(),setMode("TREE")),x==="z"&&setMode("SCATTER"),x==="x"&&triggerPhotoGrab(),x==="c"&&setMode("HEART"),x==="v"&&setMode("GALAXY"),S==="ArrowUp"&&(s.x=-1),S==="ArrowDown"&&(s.x=1),S==="ArrowLeft"&&(s.y=-1),S==="ArrowRight"&&(s.y=1)}),window.addEventListener("keyup",d=>{let x=d.code;["ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(x)&&(s={x:0,y:0})})},window.updateSnowSettings=()=>{r.snow.sizeBase=parseFloat(document.getElementById("slider-snow-size").value),r.snow.count=parseInt(document.getElementById("slider-snow-count").value),yt()},window.updateSnowSpeed=d=>{r.snow.speed=parseFloat(d)};class zt{constructor(x,S,E=!1){this.mesh=x,this.type=S,this.isDust=E,this.posTree=new D,this.posScatter=new D,this.posHeart=new D,this.posGalaxy=new D,this.baseScale=x.scale.x,this.photoId=null,this.batch=null,this.instanceIndex=-1,this.seed=Math.random(),this.twinkle=Math.random()*Math.PI*2;let I=S==="PHOTO"?.3:2;this.spinSpeed=new D((Math.random()-.5)*I,(Math.random()-.5)*I,(Math.random()-.5)*I),this.calcPos()}calcPos(){let x=r.particles.treeHeight;if(this.type==="PHOTO"){let E=C.filter(T=>T.type==="PHOTO").length,I=.12+E%8*.108,y=E*2.399+.58,U=r.particles.treeRadius*Math.pow(1-I,.82)+.95;this.posTree.set(Math.cos(y)*U,(I-.5)*x,Math.sin(y)*U)}else{let I=Array.from({length:9},(Ne,Xe)=>Math.pow(.12+.88*(1-Xe/8),1.3)),y=I.reduce((Ne,Xe)=>Ne+Xe,0),U=this.seed*y,T=0;for(;T<8&&(U-=I[T])>0;)T++;let O=T/8,G=-x/2+3.8+O*(x-4.5),z=4-O*1.1,B=Math.random()<.36;this.isRim=B;let ae=Math.random()*Math.PI*2,Y=r.particles.treeRadius*Math.pow(1-O,.86)+.18,le=.86+.13*Math.sin(ae*6+T*1.7)+.075*Math.sin(ae*11-T),we=Math.random()<.62,Te=B?.88+Math.random()*.16:we?.7+Math.random()*.28:Math.sqrt(Math.random())*.74,Ae=Y*Te*le,Ie=(Math.sin(ae*6+T*1.7)*.3+Math.sin(ae*11-T)*.13)*Te,ze=B?Math.abs(Math.sin(ae*6+T*1.7))*z*.14:0,Qe=B?G-z*(.94+Math.random()*.13)+Ie-ze:G-z*Te*(.82+Math.random()*.18)+Ie+(Math.random()-.5)*.1;if(this.posTree.set(Math.cos(ae)*Ae,Qe,Math.sin(ae)*Ae),!B&&Math.random()<.24){let Ne=Math.pow(Math.random(),1.35),Xe=Math.random()*Math.PI*2,be=r.particles.treeRadius*Math.pow(1-Ne,.86)*Math.sqrt(Math.random())*.82;this.posTree.set(Math.cos(Xe)*be,-x/2+Ne*x,Math.sin(Xe)*be)}}let S=Math.random()*Math.PI*2;if(this.isDust){let E=24+Math.random()*38;this.posScatter.set(Math.cos(S)*E,Math.sin(S)*E*.68,-12-Math.random()*48)}else{let E=9+Math.random()*13,I=Math.acos(2*Math.random()-1);this.posScatter.set(E*Math.sin(I)*Math.cos(S),E*Math.sin(I)*Math.sin(S),E*Math.cos(I))}if(this.type==="PHOTO"){let I=C.filter(U=>U.type==="PHOTO").length*2.4+.6,y=r.particles.treeRadius*1.55+2.2;this.posHeart.set(Math.cos(I)*y,Math.sin(I*1.3)*3.2+1.6,Math.sin(I)*y)}else{let E=r.particles.treeHeight/3.35,I=(Y,le,we)=>{let Te=Y*Y+2.25*we*we+le*le-1;return Te*Te*Te-Y*Y*le*le*le-.1125*we*we*le*le*le},y=0,U=0,T=0,O=0;do y=Math.random()*2-1,U=Math.random()*2-1,T=Math.random()*2-1,O=y*y+U*U+T*T;while(O>1||O<1e-6);let G=1/Math.sqrt(O);y*=G,U*=G,T*=G;let z=.02,B=2;for(let Y=0;Y<16;Y++){let le=(z+B)*.5;I(y*le,U*le,T*le)<=0?z=le:B=le}let ae=z*(.86+.14*Math.pow(Math.random(),.6));this.posHeart.set(y*ae*E,U*ae*E+2.2,T*ae*E)}{let E=Math.random()*Math.PI*2;if(this.isDust){let I=30+Math.random()*46;this.posGalaxy.set(Math.cos(E)*I,(Math.random()-.5)*24,Math.sin(E)*I*.6-8)}else if(this.type==="PHOTO"){let I=19+Math.random()*22;this.posGalaxy.set(Math.cos(E)*I,(Math.random()-.5)*15,Math.sin(E)*I*.72-4)}else{let I=15+Math.pow(Math.random(),.72)*42;this.posGalaxy.set(Math.cos(E)*I,(Math.random()-.5)*11+Math.sin(E*3)*1.8,Math.sin(E)*I*.8-6)}}}update(x,S,E){let I=a.dragMesh===this.mesh,y=!I&&S==="FOCUS"&&this.mesh===E,U=1,T=this.posTree;if(this.isDust?T=S==="GALAXY"?this.posGalaxy:this.posScatter:I?(Ke.set(a.hand.sx,-a.hand.sy,.5).unproject(v).sub(v.position).normalize(),At.copy(v.position).addScaledVector(Ke,nt?16:21),T=w.worldToLocal(At)):S==="HEART"?T=Cn.copy(this.posHeart).add(di):S==="GALAXY"?T=this.posGalaxy:(S==="SCATTER"||S==="FOCUS"&&!y)&&(T=this.posScatter),y&&(ct.set(0,.4,-13.5),v.localToWorld(ct),T=w.worldToLocal(ct)),S==="TREE"&&!He.active&&!this.isDust&&this.type!=="PHOTO"&&!I){let z=r.particles.treeHeight,B=nn.clamp((this.posTree.y+z/2)/z,0,1),ae=se.elapsedTime,Y=(.05+Je*.5)*(.25+B*.75);gn.set(this.posTree.x+Math.sin(ae*2.1+this.twinkle*4+B*3)*Y,this.posTree.y+Math.sin(ae*1.6+this.twinkle*2.6)*Y*.35,this.posTree.z+Math.cos(ae*1.7+this.twinkle*3+B*2.2)*Y*.7),T=gn}if(He.active&&S==="TREE"&&!this.isDust&&this.type!=="PHOTO"){let z=r.particles.treeHeight,B=nn.clamp((this.posTree.y+z/2)/z,0,1),ae=-z/2-.95;U=un(B,B+.12,He.tree*1.12),qt.set(this.posTree.x*U,ae+(this.posTree.y-ae)*U,this.posTree.z*U),T=qt}if(this.type==="PHOTO"&&!I&&!y&&(S==="SCATTER"||S==="GALAXY"||S==="HEART")){let z=se.elapsedTime,B=S==="GALAXY"?1.6:1;mt.set(Math.sin(z*.4*B+this.twinkle*3)*.95*B,Math.cos(z*.33*B+this.twinkle*2)*.75*B,Math.sin(z*.29*B+this.twinkle)*.6*B),T=wr.copy(T).add(mt)}let O=1-Math.exp(-(y?8:I?11:4.2)*x);this.mesh.position.lerp(T,O);let G=this.baseScale;this.isDust?G=this.baseScale*(.78+.3*Math.sin(se.elapsedTime*2.4+this.twinkle)):this.type==="PHOTO"?(this.mesh.userData.circle.visible=!y,this.mesh.userData.focus.visible=y,this.mesh.lookAt(v.position),this.mesh.rotateZ((this.mesh.userData.tilt||0)*(y?.3:1)),y?(G=nt?1.42:1.95,this.mesh.rotateZ(Math.sin(se.elapsedTime*.7)*.012)):I?(G=this.baseScale*1.28,this.mesh.rotateZ(Math.sin(se.elapsedTime*1.6)*.05)):S==="SCATTER"?G=this.baseScale*1.28:S==="GALAXY"?G=this.baseScale*1.18:S==="HEART"?G=this.baseScale*1.06:S==="FOCUS"?G=this.baseScale*.62:G=this.baseScale*(1+.035*Math.sin(se.elapsedTime*1.4+this.twinkle))):(this.mesh.quaternion.copy(Ve),G=this.baseScale*(.86+.22*Math.sin(se.elapsedTime*3+this.twinkle)),S==="TREE"&&(G*=1+Je*.22*Math.sin(se.elapsedTime*3.2+this.twinkle*2)),S==="FOCUS"?G*=.6:S==="GALAXY"&&(G*=1.15)),He.active&&S==="TREE"&&(this.type==="PHOTO"?G*=He.photos:this.isDust||(G*=U)),this.mesh.scale.setScalar(nn.lerp(this.mesh.scale.x,G,1-Math.exp(-7*x))),this.batch&&(this.mesh.updateMatrix(),this.batch.mesh.setMatrixAt(this.instanceIndex,this.mesh.matrix))}}window.applyParticleSettings=()=>{tl(),r.particles.count=parseInt(document.getElementById("slider-tree").value),r.particles.dustCount=parseInt(document.getElementById("slider-dust").value),xn(),pn(),yt()};let vn="idle",bn="idle",Ss="",ki=null,Ia=!1;async function Lr(){if(Ia)return!1;if(!navigator.mediaDevices||!navigator.mediaDevices.getUserMedia)return Nn("no-device"),!1;Ia=!0;try{ki&&(ki.getTracks().forEach(S=>{try{S.stop()}catch{}}),ki=null),Nn("requesting");let d=await navigator.mediaDevices.getUserMedia({video:{facingMode:"user",width:{ideal:640},height:{ideal:480},frameRate:{ideal:30}},audio:!1});ki=d,te=document.getElementById("webcam-video"),te.srcObject=d,await te.play().catch(()=>{}),Yu();let x=d.getVideoTracks()[0];return x&&x.addEventListener("ended",()=>Nn("ended")),Nn("live"),!0}catch(d){let x=d&&d.name||"";return x==="NotAllowedError"||x==="SecurityError"||x==="PermissionDeniedError"?Nn("denied","在地址栏摄像头图标里允许"):x==="NotReadableError"||x==="TrackStartError"||x==="AbortError"?(Nn("busy","关掉其他占用摄像头的标签页"),setTimeout(()=>{vn==="busy"&&Lr()},4e3)):x==="NotFoundError"||x==="DevicesNotFoundError"||x==="OverconstrainedError"?Nn("no-device"):Nn("error",x||String(d)),console.warn("camera unavailable",d),!1}finally{Ia=!1}}let Lt="grand_tree_gesture_loader_v177",nl=[{key:"jsdelivr",label:"jsDelivr",url:"https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.3/vision_bundle.mjs"},{key:"gcore",label:"Gcore",url:"https://gcore.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.3/vision_bundle.mjs"},{key:"local",label:"本站",url:"./vendor/tasks-vision/vision_bundle.mjs"},{key:"unpkg",label:"unpkg",url:"https://unpkg.com/@mediapipe/tasks-vision@0.10.3/vision_bundle.mjs"}],On=[{key:"jsdelivr",label:"jsDelivr",url:"https://cdn.jsdelivr.net/gh/130-wei/christmas-tree-v17.6@main/vendor/hand_model.task"},{key:"gcore",label:"Gcore",url:"https://gcore.jsdelivr.net/gh/130-wei/christmas-tree-v17.6@main/vendor/hand_model.task"},{key:"local",label:"本站",url:"./vendor/hand_model.task"},{key:"storage",label:"Google",url:"https://storage.googleapis.com/mediapipe-models/hand_landmarker/hand_landmarker/float16/1/hand_landmarker.task"}],pi=[{key:"jsdelivr",label:"jsDelivr",base:"https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.3/wasm"},{key:"gcore",label:"Gcore",base:"https://gcore.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.3/wasm"},{key:"local",label:"本站",base:new URL("./vendor/tasks-vision/wasm",location.href).href},{key:"unpkg",label:"unpkg",base:"https://unpkg.com/@mediapipe/tasks-vision@0.10.3/wasm"},{key:"local_fresh",label:"本站刷新",base:new URL("./vendor/tasks-vision/wasm",location.href).href,bust:"1777"}],ar=null,Kn=null,Ti="",cn=0;async function Ln(d,x,S){let E=new AbortController,I=null,y=()=>{I&&clearTimeout(I),I=setTimeout(()=>E.abort(),x||8e3)};y();try{let U=await fetch(d,{cache:"force-cache",signal:E.signal});if(!U.ok)throw new Error("HTTP "+U.status);if(U.body&&U.body.getReader){let O=U.body.getReader(),G=[],z=0,B=Number(U.headers.get("content-length"))||7819105,ae=S?"（"+S+"）":"",Y=-1;for(;;){y();let Te=await O.read();if(Te.done)break;G.push(Te.value),z+=Te.value.length;let Ae=Math.min(99,Math.round(z/B*100));cn=Ae,(Ae===99||Ae-Y>=3)&&(Y=Ae,$n("下载手部模型"+ae+" "+Ae+"%"))}if(z<1e6)throw new Error("模型文件不完整");let le=new Uint8Array(z),we=0;for(let Te of G)le.set(Te,we),we+=Te.length;return le}let T=new Uint8Array(await U.arrayBuffer());if(T.length<1e6)throw new Error("模型文件不完整");return T}catch(U){throw U&&U.name==="AbortError"?new Error("下载超时"+(S?"（"+S+"）":"")):U}finally{I&&clearTimeout(I)}}async function Ir(d,x){let S=new AbortController,E=null,I=()=>{E&&clearTimeout(E),E=setTimeout(()=>S.abort(),7e3)};I();try{let y=await fetch(d,{cache:"force-cache",signal:S.signal});if(!y.ok)return!1;let U=y.body&&y.body.getReader?y.body.getReader():null;if(!U)return!0;let T=Number(y.headers.get("content-length"))||0,O=0,G=-1;for(;;){I();let z=await U.read();if(z.done)break;if(O+=z.value.length,x&&T>0){let B=Math.min(99,Math.round(O/T*100));(B-G>=2||B===99)&&(G=B,x(B))}}return!0}catch{return!1}finally{E&&clearTimeout(E)}}async function il(d,x){try{let E=await n.isSimdSupported()?"wasm_internal":"wasm_nosimd_internal";await Promise.all([Ir(d.base+"/vision_"+E+".js"),Ir(d.base+"/vision_"+E+".wasm",x)])}catch{}}async function rl(){if(k)return k;if(Kn)return Kn;Ts("loading"),Kn=(async()=>{let d=null,x=Qn();if(!e){let I=!1;for(let y of Sn(nl,"bundle",x))try{$n("加载识别组件（"+y.label+"）");let U=await En(import(y.url),15e3,"识别组件加载");if(!U.FilesetResolver||!U.HandLandmarker)throw new Error("识别组件内容异常");n=U.FilesetResolver,e=U.HandLandmarker,sr({bundle:y.key}),I=!0;break}catch(U){d=U,console.warn("vision bundle failed:",y.key,U)}if(!I)throw d||new Error("识别组件加载失败")}if(!ar){let I=Sn(On,"model",x),y=Sn(pi,"wasm",x),U=!1,T=!1,O=0,G=il(y[0],B=>{O=B,U&&B<99&&$n("预载识别引擎（"+y[0].label+"） "+B+"%")}).then(()=>{T=!0}),z=null;for(let B of I)try{if($n("下载手部模型（"+B.label+"）"),z=await Ln(B.url,8e3,B.label),z){sr({model:B.key});break}}catch(ae){d=ae,console.warn("hand model source failed:",B.key,ae)}if(!z)throw G.catch(()=>{}),d||new Error("手部模型下载失败");U=!0,!T&&O<99&&$n("预载识别引擎（"+y[0].label+"） "+O+"%"),await G,ar=z}$n("启动识别引擎");let S=I=>({baseOptions:{modelAssetBuffer:ar.slice(),delegate:I},runningMode:"VIDEO",numHands:2,minHandDetectionConfidence:.5,minHandPresenceConfidence:.5,minTrackingConfidence:.5}),E=Sn(pi,"wasm",Qn());for(let I of E)try{$n("启动 GPU 识别引擎（"+I.label+"）");let y=await n.forVisionTasks(I.base);if(I.bust){let T="?v="+I.bust;y.wasmLoaderPath+=T,y.wasmBinaryPath+=T}let U=null;try{U=await En(e.createFromOptions(y,S("GPU")),9e3,"GPU 识别引擎")}catch(T){console.warn("GPU delegate failed/timeout, retry CPU:",I.key,T),$n("切换 CPU 识别引擎（"+I.label+"）"),U=await En(e.createFromOptions(y,S("CPU")),12e3,"CPU 识别引擎")}return k=U,sr({wasm:I.key}),Ts("ready"),Ti="",k}catch(y){d=y,console.warn("hand model load failed on:",I.key,y)}throw Ts("error",String(d&&d.message||d||"unknown")),d||new Error("hand model failed")})();try{return await Kn}finally{Kn=null,Ti="",ln()}}async function al(){if(!(!await Lr()&&vn!=="live"))try{await rl(),Ua()}catch(x){console.warn("hand model failed",x)}}(function(){let x=document.getElementById("cam-retry");x&&x.addEventListener("click",async()=>{if(vn!=="live"&&await Lr(),!k)try{await rl(),Ua()}catch{}})})(),(function(){let x=document.getElementById("gesture-start");x&&x.addEventListener("click",async()=>{x.innerText="正在开启…";try{await al()}catch(S){console.warn(S)}Pr()})})(),window.addEventListener("pagehide",()=>{ki&&ki.getTracks().forEach(d=>{try{d.stop()}catch{}})});let uh=-1,ph=0,sl=0;async function Ua(){if(Ua.running)return;Ua.running=!0;function d(){if(te&&k&&te.readyState>=2&&te.currentTime!==uh){let x=performance.now();if(x-ph>=(nt?66:33)){ph=x,uh=te.currentTime;try{let S=k.detectForVideo(te,x);sl=0,Ch(S),ln(),document.getElementById("cam-status").classList.toggle("active",S.landmarks.length>0)}catch{++sl>=8&&(sl=0,k=null,Ts("error","detect"))}}}requestAnimationFrame(d)}d()}let Pt=Object.freeze({openFinger:.62,foldedFinger:.38,openAverage:.55,pinchStartRatio:.42,pinchEndRatio:.6,fistFrames:4,openFrames:4,pinchFrames:2,pinchReleaseFrames:3,heartFrames:4,galaxyFrames:4,lostFrames:8,switchHoldMs:900,fistIndexMax:.72,palmFacingMin:.22,fivePinchMaxSpread:.42,fivePinchMaxPair:1.05,fivePinchMinReach:1.08,fistMaxReach:1.05,thumbUpMinAngle:138,thumbUpMinReach:.72}),qu=[{tip:8,pip:6,mcp:5},{tip:12,pip:10,mcp:9},{tip:16,pip:14,mcp:13},{tip:20,pip:18,mcp:17}],ol=[null,null],ll=d=>d<0?0:d>1?1:d,ei=Object.freeze({otherFolded:.52,notPinching:.62,startDistance:.06,triggerDistance:.16,maxDurationMs:560,horizontalRatio:1.6,gapResetMs:220,cooldownMs:300}),Ur=hl(),fi=Object.freeze({startDelta:.008,maxStep:.22,gain:14,maxOffset:6.5}),ws=yh(),Gi=Object.freeze({pinchSpread:.3,openSpread:.52,minZ:24,maxZ:90,smooth:.5}),As=xh(),$u={TREE:"圣诞树",SCATTER:"星云",HEART:"爱心",GALAXY:"星河"},Wn=mh();window.__treeDebug={analyzeHand:cl,processGestures:Ch,advanceGesture:pl,createGestureState:mh,resetGestureState:Da,refreshHint:ln,updateGestureBadge:Rh,GESTURE_TUNING:Pt,PHOTO_SWIPE_TUNING:ei,GALAXY_PAN_TUNING:fi,SCATTER_PINCH_ZOOM_TUNING:Gi,STATE:a,getMusicBeat:()=>Je,gestureState:Wn,photoSwipeState:Ur,galaxyPanState:ws,scatterPinchZoomState:As,createPhotoSwipeState:hl,resetPhotoSwipeState:Ju,updatePhotoSwipe:Sh,createGalaxyPanState:yh,resetGalaxyPanState:_h,updateGalaxyPan:Mh,isGalaxyPanHand:dl,createScatterPinchZoomState:xh,resetScatterPinchZoomState:ul,updateScatterPinchZoom:bh,isIndexOnlySwipePose:gh,canPinchGrabPhoto:vh,focusNextPhoto,focusPrevPhoto,heartMoveTarget:xi,HandLandmarker:e,FilesetResolver:n,loadHandModel:rl,startCamera:Lr,initMediaPipe:al,predictWebcam:Ua,get modelState(){return bn},get modelError(){return Ss},get modelBytes(){return ar},get cameraX(){return v?v.position.x:null},get cameraY(){return v?v.position.y:null},get cameraZ(){return v?v.position.z:null}};let Xn={depth:11,life:1.25,max:48,group:null,traces:[],joints:null,bones:null,beads:null,lastSeen:0,palm:1.2,fingerHeart:!1,ext:[.8,.8,.8,.8]},wi=[[1,2,0,-1],[2,3,0,-1],[3,4,0,-1],[5,6,1,0],[6,7,1,0],[7,8,1,0],[9,10,1,1],[10,11,1,1],[11,12,1,1],[13,14,0,2],[14,15,0,2],[15,16,0,2],[17,18,0,3],[18,19,0,3],[19,20,0,3],[8,4,2,-1]],Na=4,ep=[4,8,12,16,20],Eh=new D,or=new D;window.setupEvents=()=>{window.addEventListener("resize",()=>{v.aspect=window.innerWidth/window.innerHeight,v.updateProjectionMatrix(),_.setSize(window.innerWidth,window.innerHeight),R.setSize(window.innerWidth,window.innerHeight)});let d=x=>{if(a.mode!=="GALAXY"&&a.mode!=="HEART")return!1;let S=a.camZ!=null?a.camZ:v.position.z,E=a.mode==="HEART"&&nt?20:16;return a.camZ=Math.max(E,Math.min(nt?88:90,S+x)),!0};window.addEventListener("wheel",x=>{a.mode!=="GALAXY"&&a.mode!=="HEART"||x.target&&x.target.closest&&x.target.closest("#left-sidebar, #photo-panel, #delete-manager")||(x.preventDefault(),d(x.deltaY*.03))},{passive:!1}),window.addEventListener("pointerdown",()=>{He.active&&Jn()},{capture:!0}),document.getElementById("file-input").addEventListener("change",x=>{ir(x.target.files),x.target.value=""}),document.getElementById("music-input").addEventListener("change",x=>{let S=x.target.files[0];S&&(g(S),ie.src=URL.createObjectURL(S),Si(),ie.play().then(()=>{X=!0,Ei(!0)}).catch(console.error))}),window.addEventListener("keydown",x=>{if(x.target.tagName==="INPUT"||x.target.tagName==="TEXTAREA"||x.target.tagName==="SELECT")return;let S=x.code,E=x.key.toLowerCase();E==="h"&&window.toggleUI(),S==="Space"&&(x.preventDefault(),setMode("TREE")),E==="z"&&setMode("SCATTER"),E==="x"&&triggerPhotoGrab(),E==="c"&&setMode("HEART"),E==="v"&&setMode("GALAXY"),(E==="+"||E==="=")&&d(-5),(E==="-"||E==="_")&&d(5),S==="ArrowUp"&&(s.x=-1),S==="ArrowDown"&&(s.x=1),S==="ArrowLeft"&&(s.y=-1),S==="ArrowRight"&&(s.y=1)}),window.addEventListener("keyup",x=>{let S=x.code;["ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(S)&&(s={x:0,y:0})})},window.openDeleteManager=async()=>{document.getElementById("delete-manager").classList.remove("hidden");let d=document.getElementById("photo-grid");d.innerHTML="";let x=await p();!x||x.length===0?d.innerHTML='<div style="color:#888;">暂无照片</div>':x.forEach(S=>{let E=document.createElement("div");E.className="photo-item";let I=document.createElement("img");I.className="photo-thumb",I.src=S.data;let y=document.createElement("div");y.className="delete-x",y.innerText="X",y.onclick=U=>{U.stopPropagation(),confirmDelete(S.id,E)},E.appendChild(I),E.appendChild(y),d.appendChild(E)})},window.confirmDelete=(d,x)=>{u(d),x.remove();let S=C.find(E=>E.photoId===d);S&&(a.focusTarget===S.mesh&&setMode("TREE"),N.remove(S.mesh),C.splice(C.indexOf(S),1),Dn())},window.clearAllPhotos=()=>{confirm("确定要清空所有照片吗？")&&(m(),C.filter(d=>d.type==="PHOTO").forEach(d=>N.remove(d.mesh)),C=C.filter(d=>d.type!=="PHOTO"),setMode("TREE"),Dn(),window.openDeleteManager())},window.closeDeleteManager=()=>{document.getElementById("delete-manager").classList.add("hidden")};let nt=window.matchMedia&&(window.matchMedia("(max-width: 760px)").matches||window.matchMedia("(hover: none) and (pointer: coarse)").matches)||/Android|iPhone|iPad|iPod|HarmonyOS|Mobile/i.test(navigator.userAgent);if(window.IS_MOBILE=nt,nt){r.particles.count=9e3,r.particles.dustCount=1e3,r.snow.count=0;let d=(E,I,y)=>{let U=document.getElementById(E);U&&(y&&(U.max=y),U.value=I)};d("slider-tree",9e3,14e3),d("slider-dust",1e3,3e3),d("slider-snow-count",0,1500);let x=document.getElementById("left-sidebar"),S=document.querySelector(".bottom-left-panel");x&&S&&(x.appendChild(S),x.classList.remove("panel-hidden"),S.classList.remove("panel-hidden")),window.__sheet=function(E){let I=document.getElementById("left-sidebar");if(!I)return;I.style.transition="transform .35s cubic-bezier(.4,0,.2,1)",I.style.transform=E?"none":"translateY(calc(100% + 130px))",I.style.opacity=E?"1":"0",I.style.pointerEvents=E?"auto":"none",window.__sheetOpen=!!E,a.uiVisible=!!E;let y=document.getElementById("mb-settings");y&&(y.style.borderColor=E?"rgba(212,175,55,.95)":"rgba(212,175,55,.35)"),document.getElementById("toggle-ui-btn").textContent=E?"⚙ 收起设置":"⚙ 设置"},window.__sheet(!1),window.toggleUI=function(){window.__sheet(!window.__sheetOpen)},document.querySelectorAll("button.elegant-btn").forEach(E=>{/\((SPACE|Z|X)\)/i.test(E.textContent||"")&&(E.textContent=E.textContent.replace(/\s*\((SPACE|Z|X)\)/gi,"").trim())}),document.addEventListener("dblclick",E=>E.preventDefault(),{passive:!1})}window.toggleFullScreen=function(){let d=document.documentElement,x=d.requestFullscreen||d.webkitRequestFullscreen,S=document.exitFullscreen||document.webkitExitFullscreen;if(document.fullscreenElement||document.webkitFullscreenElement){if(S)try{S.call(document)}catch{}}else{if(!x){window.toggleUI();return}try{let I=x.call(d);I&&I.catch&&I.catch(()=>window.toggleUI())}catch{window.toggleUI()}}},(function(){let x=document.getElementById("canvas-container");if(x){x.style.touchAction="none";let I=new Map,y=0;x.addEventListener("pointerdown",T=>{I.set(T.pointerId,{x:T.clientX,y:T.clientY});try{x.setPointerCapture(T.pointerId)}catch{}}),x.addEventListener("pointermove",T=>{let O=I.get(T.pointerId);if(!O)return;let G=T.clientX-O.x,z=T.clientY-O.y;if(O.x=T.clientX,O.y=T.clientY,I.size===1)a.rotation.y+=G*.006,a.rotation.x=Math.max(-1,Math.min(1,a.rotation.x+z*.004)),s={x:0,y:0};else if(I.size===2){let B=[...I.values()],ae=Math.hypot(B[0].x-B[1].x,B[0].y-B[1].y);if(y&&v){let Y=a.mode==="HEART"?20:26;v.position.z=Math.max(Y,Math.min(88,v.position.z-(ae-y)*.22)),a.camZ=v.position.z}y=ae}},{passive:!0});let U=T=>{I.delete(T.pointerId),I.size<2&&(y=0)};["pointerup","pointercancel","pointerleave"].forEach(T=>x.addEventListener(T,U))}document.querySelectorAll(".dir-btn[onmousedown]").forEach(I=>{let y=(I.getAttribute("onmousedown")||"").match(/startRotate\('(\w+)'\)/);if(!y)return;let U=y[1];I.onmousedown=null,I.onmouseup=null,I.onmouseleave=null,I.addEventListener("pointerdown",T=>{T.preventDefault(),window.startRotate(U)}),["pointerup","pointercancel","pointerleave"].forEach(T=>I.addEventListener(T,()=>window.stopRotate()))});let S=(I,y)=>{let U=document.getElementById(I);U&&U.addEventListener("click",y)};S("mb-tree",()=>window.setMode("TREE")),S("mb-scatter",()=>window.setMode("SCATTER")),S("mb-heart",()=>window.setMode("HEART")),S("mb-galaxy",()=>window.setMode("GALAXY")),S("mb-grab",()=>window.triggerPhotoGrab()),S("mb-cam",()=>window.toggleCameraDisplay()),S("mb-settings",()=>{window.__sheet&&window.__sheet(!window.__sheetOpen)});let E=()=>{ie&&ie.src&&ie.play().then(()=>{X=!0,Ei(!0)}).catch(()=>{}),document.removeEventListener("pointerdown",E)};document.addEventListener("pointerdown",E)})(),on()}})();
