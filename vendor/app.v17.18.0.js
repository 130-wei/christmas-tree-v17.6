/*! Grand Luxury Tree v17.18.0 bundle (includes three.js, MIT License) */
"use strict";(()=>{var _u=1,dp=2,Pi=3,Ki=0,Mn=1,ni=2;var Mu=0,ba=1,ft=2;var ur=100;var nc=204,ic=205;var xu=0,up=1,pp=2,Zi=0,fp=1,sh=2,mp=3,gp=4,vp=5,yp=6;var bu=300,ra=301,aa=302,rc=303,ac=304,qo=306,is=1e3,Ii=1001,sc=1002,Tn=1003,Fh=1004;var yl=1005;var Fn=1006,_p=1007;var sa=1008;var mr=1009;var oh=1012,Su=1013,ji=1014,Yi=1015,$n=1016,Eu=1017,Tu=1018,gr=1020;var ui=1023;var vr=1026,oa=1027;var wu=1029;var Au=1031,Ru=1033,_l=33776,Ml=33777,xl=33778,bl=33779,zh=35840,Hh=35841,kh=35842,Gh=35843,Cu=36196,Vh=37492,Wh=37496,Xh=37808,jh=37809,Yh=37810,qh=37811,Zh=37812,Jh=37813,Kh=37814,Qh=37815,$h=37816,ed=37817,td=37818,nd=37819,id=37820,rd=37821,Sl=36492,ad=36494,sd=36495;var od=36284,ld=36285,cd=36286;var go=2300,vo=2301,El=2302,hd=2400,dd=2401,ud=2402;var Pu=3e3,yr=3001;var pi="",Vt="srgb",Ui="srgb-linear",lh="display-p3",Zo="display-p3-linear",yo="linear",kt="srgb",_o="rec709",Mo="p3";var Ur=7680;var oc=35044,ii=35048;var pd="300 es",lc=1035,la=2e3,xo=2001,Qi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let n=this._listeners[e];if(n!==void 0){let r=n.indexOf(t);r!==-1&&n.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let t=this._listeners[e.type];if(t!==void 0){e.target=this;let n=t.slice(0);for(let r=0,a=n.length;r<a;r++)n[r].call(this,e);e.target=null}}},yn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],fd=1234567,ta=Math.PI/180,ca=180/Math.PI;function mi(){let i=4294967295*Math.random()|0,e=4294967295*Math.random()|0,t=4294967295*Math.random()|0,n=4294967295*Math.random()|0;return(yn[255&i]+yn[i>>8&255]+yn[i>>16&255]+yn[i>>24&255]+"-"+yn[255&e]+yn[e>>8&255]+"-"+yn[e>>16&15|64]+yn[e>>24&255]+"-"+yn[63&t|128]+yn[t>>8&255]+"-"+yn[t>>16&255]+yn[t>>24&255]+yn[255&n]+yn[n>>8&255]+yn[n>>16&255]+yn[n>>24&255]).toLowerCase()}function hn(i,e,t){return Math.max(e,Math.min(t,i))}function cc(i,e){return(i%e+e)%e}function Ka(i,e,t){return(1-t)*i+t*e}function hc(i){return(i&i-1)==0&&i!==0}function bo(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function fi(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Bt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(4294967295*i);case Uint16Array:return Math.round(65535*i);case Uint8Array:return Math.round(255*i);case Int32Array:return Math.round(2147483647*i);case Int16Array:return Math.round(32767*i);case Int8Array:return Math.round(127*i);default:throw new Error("Invalid component type.")}}var rn={DEG2RAD:ta,RAD2DEG:ca,generateUUID:mi,clamp:hn,euclideanModulo:cc,mapLinear:function(i,e,t,n,r){return n+(i-e)*(r-n)/(t-e)},inverseLerp:function(i,e,t){return i!==e?(t-i)/(e-i):0},lerp:Ka,damp:function(i,e,t,n){return Ka(i,e,1-Math.exp(-t*n))},pingpong:function(i,e=1){return e-Math.abs(cc(i,2*e)-e)},smoothstep:function(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e))*i*(3-2*i)},smootherstep:function(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e))*i*i*(i*(6*i-15)+10)},randInt:function(i,e){return i+Math.floor(Math.random()*(e-i+1))},randFloat:function(i,e){return i+Math.random()*(e-i)},randFloatSpread:function(i){return i*(.5-Math.random())},seededRandom:function(i){i!==void 0&&(fd=i);let e=fd+=1831565813;return e=Math.imul(e^e>>>15,1|e),e^=e+Math.imul(e^e>>>7,61|e),((e^e>>>14)>>>0)/4294967296},degToRad:function(i){return i*ta},radToDeg:function(i){return i*ca},isPowerOfTwo:hc,ceilPowerOfTwo:function(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))},floorPowerOfTwo:bo,setQuaternionFromProperEuler:function(i,e,t,n,r){let a=Math.cos,s=Math.sin,o=a(t/2),l=s(t/2),c=a((e+n)/2),h=s((e+n)/2),p=a((e-n)/2),u=s((e-n)/2),f=a((n-e)/2),y=s((n-e)/2);switch(r){case"XYX":i.set(o*h,l*p,l*u,o*c);break;case"YZY":i.set(l*u,o*h,l*p,o*c);break;case"ZXZ":i.set(l*p,l*u,o*h,o*c);break;case"XZX":i.set(o*h,l*y,l*f,o*c);break;case"YXY":i.set(l*f,o*h,l*y,o*c);break;case"ZYZ":i.set(l*y,l*f,o*h,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}},normalize:Bt,denormalize:fi},be=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(hn(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),a=this.x-e.x,s=this.y-e.y;return this.x=a*n-s*r+e.x,this.y=a*r+s*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},St=class i{constructor(e,t,n,r,a,s,o,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,a,s,o,l,c)}set(e,t,n,r,a,s,o,l,c){let h=this.elements;return h[0]=e,h[1]=r,h[2]=o,h[3]=t,h[4]=a,h[5]=l,h[6]=n,h[7]=s,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,a=this.elements,s=n[0],o=n[3],l=n[6],c=n[1],h=n[4],p=n[7],u=n[2],f=n[5],y=n[8],M=r[0],m=r[3],x=r[6],v=r[1],g=r[4],w=r[7],R=r[2],A=r[5],O=r[8];return a[0]=s*M+o*v+l*R,a[3]=s*m+o*g+l*A,a[6]=s*x+o*w+l*O,a[1]=c*M+h*v+p*R,a[4]=c*m+h*g+p*A,a[7]=c*x+h*w+p*O,a[2]=u*M+f*v+y*R,a[5]=u*m+f*g+y*A,a[8]=u*x+f*w+y*O,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],a=e[3],s=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*s*h-t*o*c-n*a*h+n*o*l+r*a*c-r*s*l}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],a=e[3],s=e[4],o=e[5],l=e[6],c=e[7],h=e[8],p=h*s-o*c,u=o*l-h*a,f=c*a-s*l,y=t*p+n*u+r*f;if(y===0)return this.set(0,0,0,0,0,0,0,0,0);let M=1/y;return e[0]=p*M,e[1]=(r*c-h*n)*M,e[2]=(o*n-r*s)*M,e[3]=u*M,e[4]=(h*t-r*l)*M,e[5]=(r*a-o*t)*M,e[6]=f*M,e[7]=(n*l-c*t)*M,e[8]=(s*t-n*a)*M,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,a,s,o){let l=Math.cos(a),c=Math.sin(a);return this.set(n*l,n*c,-n*(l*s+c*o)+s+e,-r*c,r*l,-r*(-c*s+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Tl.makeScale(e,t)),this}rotate(e){return this.premultiply(Tl.makeRotation(-e)),this}translate(e,t){return this.premultiply(Tl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<9;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Tl=new St;function Lu(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function So(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Mp(){let i=So("canvas");return i.style.display="block",i}var md={};function Qa(i){i in md||(md[i]=!0,console.warn(i))}var gd=new St().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),vd=new St().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),Us={[Ui]:{transfer:yo,primaries:_o,toReference:i=>i,fromReference:i=>i},[Vt]:{transfer:kt,primaries:_o,toReference:i=>i.convertSRGBToLinear(),fromReference:i=>i.convertLinearToSRGB()},[Zo]:{transfer:yo,primaries:Mo,toReference:i=>i.applyMatrix3(vd),fromReference:i=>i.applyMatrix3(gd)},[lh]:{transfer:kt,primaries:Mo,toReference:i=>i.convertSRGBToLinear().applyMatrix3(vd),fromReference:i=>i.applyMatrix3(gd).convertLinearToSRGB()}},xp=new Set([Ui,Zo]),Ft={enabled:!0,_workingColorSpace:Ui,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(i){if(!xp.has(i))throw new Error(`Unsupported working color space, "${i}".`);this._workingColorSpace=i},convert:function(i,e,t){if(this.enabled===!1||e===t||!e||!t)return i;let n=Us[e].toReference;return(0,Us[t].fromReference)(n(i))},fromWorkingColorSpace:function(i,e){return this.convert(i,this._workingColorSpace,e)},toWorkingColorSpace:function(i,e){return this.convert(i,e,this._workingColorSpace)},getPrimaries:function(i){return Us[i].primaries},getTransfer:function(i){return i===pi?yo:Us[i].transfer}};function na(i){return i<.04045?.0773993808*i:Math.pow(.9478672986*i+.0521327014,2.4)}function wl(i){return i<.0031308?12.92*i:1.055*Math.pow(i,.41666)-.055}var Dr,Eo=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Dr===void 0&&(Dr=So("canvas")),Dr.width=e.width,Dr.height=e.height;let n=Dr.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=Dr}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=So("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),a=r.data;for(let s=0;s<a.length;s++)a[s]=255*na(a[s]/255);return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(255*na(t[n]/255)):t[n]=na(t[n]);return{data:t,width:e.width,height:e.height}}return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},bp=0,To=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:bp++}),this.uuid=mi(),this.data=e,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let a;if(Array.isArray(r)){a=[];for(let s=0,o=r.length;s<o;s++)r[s].isDataTexture?a.push(Al(r[s].image)):a.push(Al(r[s]))}else a=Al(r);n.url=a}return t||(e.images[this.uuid]=n),n}};function Al(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Eo.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Sp=0,Cn=class i extends Qi{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=1001,r=1001,a=1006,s=1008,o=1023,l=1009,c=i.DEFAULT_ANISOTROPY,h=""){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Sp++}),this.uuid=mi(),this.name="",this.source=new To(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=a,this.minFilter=s,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new be(0,0),this.repeat=new be(1,1),this.center=new be(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new St,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof h=="string"?this.colorSpace=h:(Qa("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=h===yr?Vt:pi),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==bu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case is:e.x=e.x-Math.floor(e.x);break;case Ii:e.x=e.x<0?0:1;break;case sc:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case is:e.y=e.y-Math.floor(e.y);break;case Ii:e.y=e.y<0?0:1;break;case sc:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return Qa("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===Vt?yr:Pu}set encoding(e){Qa("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=e===yr?Vt:pi}};Cn.DEFAULT_IMAGE=null,Cn.DEFAULT_MAPPING=bu,Cn.DEFAULT_ANISOTROPY=1;var Ot=class i{constructor(e=0,t=0,n=0,r=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,a=this.w,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*r+s[12]*a,this.y=s[1]*t+s[5]*n+s[9]*r+s[13]*a,this.z=s[2]*t+s[6]*n+s[10]*r+s[14]*a,this.w=s[3]*t+s[7]*n+s[11]*r+s[15]*a,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,a,l=e.elements,c=l[0],h=l[4],p=l[8],u=l[1],f=l[5],y=l[9],M=l[2],m=l[6],x=l[10];if(Math.abs(h-u)<.01&&Math.abs(p-M)<.01&&Math.abs(y-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(p+M)<.1&&Math.abs(y+m)<.1&&Math.abs(c+f+x-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let g=(c+1)/2,w=(f+1)/2,R=(x+1)/2,A=(h+u)/4,O=(p+M)/4,X=(y+m)/4;return g>w&&g>R?g<.01?(n=0,r=.707106781,a=.707106781):(n=Math.sqrt(g),r=A/n,a=O/n):w>R?w<.01?(n=.707106781,r=0,a=.707106781):(r=Math.sqrt(w),n=A/r,a=X/r):R<.01?(n=.707106781,r=.707106781,a=0):(a=Math.sqrt(R),n=O/a,r=X/a),this.set(n,r,a,t),this}let v=Math.sqrt((m-y)*(m-y)+(p-M)*(p-M)+(u-h)*(u-h));return Math.abs(v)<.001&&(v=1),this.x=(m-y)/v,this.y=(p-M)/v,this.z=(u-h)/v,this.w=Math.acos((c+f+x-1)/2),this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},dc=class extends Qi{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Ot(0,0,e,t),this.scissorTest=!1,this.viewport=new Ot(0,0,e,t);let r={width:e,height:t,depth:1};n.encoding!==void 0&&(Qa("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),n.colorSpace=n.encoding===yr?Vt:pi),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Fn,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},n),this.texture=new Cn(r,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=n.generateMipmaps,this.texture.internalFormat=n.internalFormat,this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}setSize(e,t,n=1){this.width===e&&this.height===t&&this.depth===n||(this.width=e,this.height=t,this.depth=n,this.texture.image.width=e,this.texture.image.height=t,this.texture.image.depth=n,this.dispose()),this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.texture=e.texture.clone(),this.texture.isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new To(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},wn=class extends dc{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},wo=class extends Cn{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Tn,this.minFilter=Tn,this.wrapR=Ii,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var uc=class extends Cn{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Tn,this.minFilter=Tn,this.wrapR=Ii,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var zn=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,a,s,o){let l=n[r+0],c=n[r+1],h=n[r+2],p=n[r+3],u=a[s+0],f=a[s+1],y=a[s+2],M=a[s+3];if(o===0)return e[t+0]=l,e[t+1]=c,e[t+2]=h,void(e[t+3]=p);if(o===1)return e[t+0]=u,e[t+1]=f,e[t+2]=y,void(e[t+3]=M);if(p!==M||l!==u||c!==f||h!==y){let m=1-o,x=l*u+c*f+h*y+p*M,v=x>=0?1:-1,g=1-x*x;if(g>Number.EPSILON){let R=Math.sqrt(g),A=Math.atan2(R,x*v);m=Math.sin(m*A)/R,o=Math.sin(o*A)/R}let w=o*v;if(l=l*m+u*w,c=c*m+f*w,h=h*m+y*w,p=p*m+M*w,m===1-o){let R=1/Math.sqrt(l*l+c*c+h*h+p*p);l*=R,c*=R,h*=R,p*=R}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=p}static multiplyQuaternionsFlat(e,t,n,r,a,s){let o=n[r],l=n[r+1],c=n[r+2],h=n[r+3],p=a[s],u=a[s+1],f=a[s+2],y=a[s+3];return e[t]=o*y+h*p+l*f-c*u,e[t+1]=l*y+h*u+c*p-o*f,e[t+2]=c*y+h*f+o*u-l*p,e[t+3]=h*y-o*p-l*u-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,a=e._z,s=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(r/2),p=o(a/2),u=l(n/2),f=l(r/2),y=l(a/2);switch(s){case"XYZ":this._x=u*h*p+c*f*y,this._y=c*f*p-u*h*y,this._z=c*h*y+u*f*p,this._w=c*h*p-u*f*y;break;case"YXZ":this._x=u*h*p+c*f*y,this._y=c*f*p-u*h*y,this._z=c*h*y-u*f*p,this._w=c*h*p+u*f*y;break;case"ZXY":this._x=u*h*p-c*f*y,this._y=c*f*p+u*h*y,this._z=c*h*y+u*f*p,this._w=c*h*p-u*f*y;break;case"ZYX":this._x=u*h*p-c*f*y,this._y=c*f*p+u*h*y,this._z=c*h*y-u*f*p,this._w=c*h*p+u*f*y;break;case"YZX":this._x=u*h*p+c*f*y,this._y=c*f*p+u*h*y,this._z=c*h*y-u*f*p,this._w=c*h*p-u*f*y;break;case"XZY":this._x=u*h*p-c*f*y,this._y=c*f*p-u*h*y,this._z=c*h*y+u*f*p,this._w=c*h*p+u*f*y;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+s)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],a=t[8],s=t[1],o=t[5],l=t[9],c=t[2],h=t[6],p=t[10],u=n+o+p;if(u>0){let f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-l)*f,this._y=(a-c)*f,this._z=(s-r)*f}else if(n>o&&n>p){let f=2*Math.sqrt(1+n-o-p);this._w=(h-l)/f,this._x=.25*f,this._y=(r+s)/f,this._z=(a+c)/f}else if(o>p){let f=2*Math.sqrt(1+o-n-p);this._w=(a-c)/f,this._x=(r+s)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+p-n-o);this._w=(s-r)/f,this._x=(a+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(hn(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,a=e._z,s=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+s*o+r*c-a*l,this._y=r*h+s*l+a*o-n*c,this._z=a*h+s*c+n*l-r*o,this._w=s*h-n*o-r*l-a*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,r=this._y,a=this._z,s=this._w,o=s*e._w+n*e._x+r*e._y+a*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=s,this._x=n,this._y=r,this._z=a,this;let l=1-o*o;if(l<=Number.EPSILON){let f=1-t;return this._w=f*s+t*this._w,this._x=f*n+t*this._x,this._y=f*r+t*this._y,this._z=f*a+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,o),p=Math.sin((1-t)*h)/c,u=Math.sin(t*h)/c;return this._w=s*p+this._w*u,this._x=n*p+this._x*u,this._y=r*p+this._y*u,this._z=a*p+this._z*u,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=Math.random(),t=Math.sqrt(1-e),n=Math.sqrt(e),r=2*Math.PI*Math.random(),a=2*Math.PI*Math.random();return this.set(t*Math.cos(r),n*Math.sin(a),n*Math.cos(a),t*Math.sin(r))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},I=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(yd.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(yd.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,a=e.elements;return this.x=a[0]*t+a[3]*n+a[6]*r,this.y=a[1]*t+a[4]*n+a[7]*r,this.z=a[2]*t+a[5]*n+a[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,a=e.elements,s=1/(a[3]*t+a[7]*n+a[11]*r+a[15]);return this.x=(a[0]*t+a[4]*n+a[8]*r+a[12])*s,this.y=(a[1]*t+a[5]*n+a[9]*r+a[13])*s,this.z=(a[2]*t+a[6]*n+a[10]*r+a[14])*s,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,a=e.x,s=e.y,o=e.z,l=e.w,c=2*(s*r-o*n),h=2*(o*t-a*r),p=2*(a*n-s*t);return this.x=t+l*c+s*p-o*h,this.y=n+l*h+o*c-a*p,this.z=r+l*p+a*h-s*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r,this.y=a[1]*t+a[5]*n+a[9]*r,this.z=a[2]*t+a[6]*n+a[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,a=e.z,s=t.x,o=t.y,l=t.z;return this.x=r*l-a*o,this.y=a*s-n*l,this.z=n*o-r*s,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Rl.copy(this).projectOnVector(e),this.sub(Rl)}reflect(e){return this.sub(Rl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(hn(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,4*t)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,3*t)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=2*(Math.random()-.5),t=Math.random()*Math.PI*2,n=Math.sqrt(1-e**2);return this.x=n*Math.cos(t),this.y=n*Math.sin(t),this.z=e,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Rl=new I,yd=new zn,ei=class{constructor(e=new I(1/0,1/0,1/0),t=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Zn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Zn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Zn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let a=n.getAttribute("position");if(t===!0&&a!==void 0&&e.isInstancedMesh!==!0)for(let s=0,o=a.count;s<o;s++)e.isMesh===!0?e.getVertexPosition(s,Zn):Zn.fromBufferAttribute(a,s),Zn.applyMatrix4(e.matrixWorld),this.expandByPoint(Zn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ds.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ds.copy(n.boundingBox)),Ds.applyMatrix4(e.matrixWorld),this.union(Ds)}let r=e.children;for(let a=0,s=r.length;a<s;a++)this.expandByObject(r[a],t);return this}containsPoint(e){return!(e.x<this.min.x||e.x>this.max.x||e.y<this.min.y||e.y>this.max.y||e.z<this.min.z||e.z>this.max.z)}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return!(e.max.x<this.min.x||e.min.x>this.max.x||e.max.y<this.min.y||e.min.y>this.max.y||e.max.z<this.min.z||e.min.z>this.max.z)}intersectsSphere(e){return this.clampPoint(e.center,Zn),Zn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ha),Ns.subVectors(this.max,Ha),Nr.subVectors(e.a,Ha),Or.subVectors(e.b,Ha),Br.subVectors(e.c,Ha),ki.subVectors(Or,Nr),Gi.subVectors(Br,Or),or.subVectors(Nr,Br);let t=[0,-ki.z,ki.y,0,-Gi.z,Gi.y,0,-or.z,or.y,ki.z,0,-ki.x,Gi.z,0,-Gi.x,or.z,0,-or.x,-ki.y,ki.x,0,-Gi.y,Gi.x,0,-or.y,or.x,0];return!!Cl(t,Nr,Or,Br,Ns)&&(t=[1,0,0,0,1,0,0,0,1],!!Cl(t,Nr,Or,Br,Ns)&&(Os.crossVectors(ki,Gi),t=[Os.x,Os.y,Os.z],Cl(t,Nr,Or,Br,Ns)))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Zn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=.5*this.getSize(Zn).length()),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(Ti[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ti[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ti[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ti[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ti[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ti[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ti[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ti[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ti)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},Ti=[new I,new I,new I,new I,new I,new I,new I,new I],Zn=new I,Ds=new ei,Nr=new I,Or=new I,Br=new I,ki=new I,Gi=new I,or=new I,Ha=new I,Ns=new I,Os=new I,lr=new I;function Cl(i,e,t,n,r){for(let a=0,s=i.length-3;a<=s;a+=3){lr.fromArray(i,a);let o=r.x*Math.abs(lr.x)+r.y*Math.abs(lr.y)+r.z*Math.abs(lr.z),l=e.dot(lr),c=t.dot(lr),h=n.dot(lr);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Ep=new ei,ka=new I,Pl=new I,ti=class{constructor(e=new I,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Ep.setFromPoints(e).getCenter(n);let r=0;for(let a=0,s=e.length;a<s;a++)r=Math.max(r,n.distanceToSquared(e[a]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ka.subVectors(e,this.center);let t=ka.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),r=.5*(n-this.radius);this.center.addScaledVector(ka,r/n),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Pl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ka.copy(e.center).add(Pl)),this.expandByPoint(ka.copy(e.center).sub(Pl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},wi=new I,Ll=new I,Bs=new I,Vi=new I,Il=new I,Fs=new I,Ul=new I,ha=class{constructor(e=new I,t=new I(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,wi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=wi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(wi.copy(this.origin).addScaledVector(this.direction,t),wi.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){Ll.copy(e).add(t).multiplyScalar(.5),Bs.copy(t).sub(e).normalize(),Vi.copy(this.origin).sub(Ll);let a=.5*e.distanceTo(t),s=-this.direction.dot(Bs),o=Vi.dot(this.direction),l=-Vi.dot(Bs),c=Vi.lengthSq(),h=Math.abs(1-s*s),p,u,f,y;if(h>0)if(p=s*l-o,u=s*o-l,y=a*h,p>=0)if(u>=-y)if(u<=y){let M=1/h;p*=M,u*=M,f=p*(p+s*u+2*o)+u*(s*p+u+2*l)+c}else u=a,p=Math.max(0,-(s*u+o)),f=-p*p+u*(u+2*l)+c;else u=-a,p=Math.max(0,-(s*u+o)),f=-p*p+u*(u+2*l)+c;else u<=-y?(p=Math.max(0,-(-s*a+o)),u=p>0?-a:Math.min(Math.max(-a,-l),a),f=-p*p+u*(u+2*l)+c):u<=y?(p=0,u=Math.min(Math.max(-a,-l),a),f=u*(u+2*l)+c):(p=Math.max(0,-(s*a+o)),u=p>0?a:Math.min(Math.max(-a,-l),a),f=-p*p+u*(u+2*l)+c);else u=s>0?-a:a,p=Math.max(0,-(s*u+o)),f=-p*p+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,p),r&&r.copy(Ll).addScaledVector(Bs,u),f}intersectSphere(e,t){wi.subVectors(e.center,this.origin);let n=wi.dot(this.direction),r=wi.dot(wi)-n*n,a=e.radius*e.radius;if(r>a)return null;let s=Math.sqrt(a-r),o=n-s,l=n+s;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0?!0:e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,a,s,o,l,c=1/this.direction.x,h=1/this.direction.y,p=1/this.direction.z,u=this.origin;return c>=0?(n=(e.min.x-u.x)*c,r=(e.max.x-u.x)*c):(n=(e.max.x-u.x)*c,r=(e.min.x-u.x)*c),h>=0?(a=(e.min.y-u.y)*h,s=(e.max.y-u.y)*h):(a=(e.max.y-u.y)*h,s=(e.min.y-u.y)*h),n>s||a>r?null:((a>n||isNaN(n))&&(n=a),(s<r||isNaN(r))&&(r=s),p>=0?(o=(e.min.z-u.z)*p,l=(e.max.z-u.z)*p):(o=(e.max.z-u.z)*p,l=(e.min.z-u.z)*p),n>l||o>r?null:((o>n||n!=n)&&(n=o),(l<r||r!=r)&&(r=l),r<0?null:this.at(n>=0?n:r,t)))}intersectsBox(e){return this.intersectBox(e,wi)!==null}intersectTriangle(e,t,n,r,a){Il.subVectors(t,e),Fs.subVectors(n,e),Ul.crossVectors(Il,Fs);let s,o=this.direction.dot(Ul);if(o>0){if(r)return null;s=1}else{if(!(o<0))return null;s=-1,o=-o}Vi.subVectors(this.origin,e);let l=s*this.direction.dot(Fs.crossVectors(Vi,Fs));if(l<0)return null;let c=s*this.direction.dot(Il.cross(Vi));if(c<0||l+c>o)return null;let h=-s*Vi.dot(Ul);return h<0?null:this.at(h/o,a)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},yt=class i{constructor(e,t,n,r,a,s,o,l,c,h,p,u,f,y,M,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,a,s,o,l,c,h,p,u,f,y,M,m)}set(e,t,n,r,a,s,o,l,c,h,p,u,f,y,M,m){let x=this.elements;return x[0]=e,x[4]=t,x[8]=n,x[12]=r,x[1]=a,x[5]=s,x[9]=o,x[13]=l,x[2]=c,x[6]=h,x[10]=p,x[14]=u,x[3]=f,x[7]=y,x[11]=M,x[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,r=1/Fr.setFromMatrixColumn(e,0).length(),a=1/Fr.setFromMatrixColumn(e,1).length(),s=1/Fr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*a,t[5]=n[5]*a,t[6]=n[6]*a,t[7]=0,t[8]=n[8]*s,t[9]=n[9]*s,t[10]=n[10]*s,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,a=e.z,s=Math.cos(n),o=Math.sin(n),l=Math.cos(r),c=Math.sin(r),h=Math.cos(a),p=Math.sin(a);if(e.order==="XYZ"){let u=s*h,f=s*p,y=o*h,M=o*p;t[0]=l*h,t[4]=-l*p,t[8]=c,t[1]=f+y*c,t[5]=u-M*c,t[9]=-o*l,t[2]=M-u*c,t[6]=y+f*c,t[10]=s*l}else if(e.order==="YXZ"){let u=l*h,f=l*p,y=c*h,M=c*p;t[0]=u+M*o,t[4]=y*o-f,t[8]=s*c,t[1]=s*p,t[5]=s*h,t[9]=-o,t[2]=f*o-y,t[6]=M+u*o,t[10]=s*l}else if(e.order==="ZXY"){let u=l*h,f=l*p,y=c*h,M=c*p;t[0]=u-M*o,t[4]=-s*p,t[8]=y+f*o,t[1]=f+y*o,t[5]=s*h,t[9]=M-u*o,t[2]=-s*c,t[6]=o,t[10]=s*l}else if(e.order==="ZYX"){let u=s*h,f=s*p,y=o*h,M=o*p;t[0]=l*h,t[4]=y*c-f,t[8]=u*c+M,t[1]=l*p,t[5]=M*c+u,t[9]=f*c-y,t[2]=-c,t[6]=o*l,t[10]=s*l}else if(e.order==="YZX"){let u=s*l,f=s*c,y=o*l,M=o*c;t[0]=l*h,t[4]=M-u*p,t[8]=y*p+f,t[1]=p,t[5]=s*h,t[9]=-o*h,t[2]=-c*h,t[6]=f*p+y,t[10]=u-M*p}else if(e.order==="XZY"){let u=s*l,f=s*c,y=o*l,M=o*c;t[0]=l*h,t[4]=-p,t[8]=c*h,t[1]=u*p+M,t[5]=s*h,t[9]=f*p-y,t[2]=y*p-f,t[6]=o*h,t[10]=M*p+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Tp,e,wp)}lookAt(e,t,n){let r=this.elements;return On.subVectors(e,t),On.lengthSq()===0&&(On.z=1),On.normalize(),Wi.crossVectors(n,On),Wi.lengthSq()===0&&(Math.abs(n.z)===1?On.x+=1e-4:On.z+=1e-4,On.normalize(),Wi.crossVectors(n,On)),Wi.normalize(),zs.crossVectors(On,Wi),r[0]=Wi.x,r[4]=zs.x,r[8]=On.x,r[1]=Wi.y,r[5]=zs.y,r[9]=On.y,r[2]=Wi.z,r[6]=zs.z,r[10]=On.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,a=this.elements,s=n[0],o=n[4],l=n[8],c=n[12],h=n[1],p=n[5],u=n[9],f=n[13],y=n[2],M=n[6],m=n[10],x=n[14],v=n[3],g=n[7],w=n[11],R=n[15],A=r[0],O=r[4],X=r[8],G=r[12],J=r[1],ne=r[5],H=r[9],K=r[13],te=r[2],ye=r[6],Ce=r[10],ue=r[14],de=r[3],me=r[7],Q=r[11],le=r[15];return a[0]=s*A+o*J+l*te+c*de,a[4]=s*O+o*ne+l*ye+c*me,a[8]=s*X+o*H+l*Ce+c*Q,a[12]=s*G+o*K+l*ue+c*le,a[1]=h*A+p*J+u*te+f*de,a[5]=h*O+p*ne+u*ye+f*me,a[9]=h*X+p*H+u*Ce+f*Q,a[13]=h*G+p*K+u*ue+f*le,a[2]=y*A+M*J+m*te+x*de,a[6]=y*O+M*ne+m*ye+x*me,a[10]=y*X+M*H+m*Ce+x*Q,a[14]=y*G+M*K+m*ue+x*le,a[3]=v*A+g*J+w*te+R*de,a[7]=v*O+g*ne+w*ye+R*me,a[11]=v*X+g*H+w*Ce+R*Q,a[15]=v*G+g*K+w*ue+R*le,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],a=e[12],s=e[1],o=e[5],l=e[9],c=e[13],h=e[2],p=e[6],u=e[10],f=e[14];return e[3]*(+a*l*p-r*c*p-a*o*u+n*c*u+r*o*f-n*l*f)+e[7]*(+t*l*f-t*c*u+a*s*u-r*s*f+r*c*h-a*l*h)+e[11]*(+t*c*p-t*o*f-a*s*p+n*s*f+a*o*h-n*c*h)+e[15]*(-r*o*h-t*l*p+t*o*u+r*s*p-n*s*u+n*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],a=e[3],s=e[4],o=e[5],l=e[6],c=e[7],h=e[8],p=e[9],u=e[10],f=e[11],y=e[12],M=e[13],m=e[14],x=e[15],v=p*m*c-M*u*c+M*l*f-o*m*f-p*l*x+o*u*x,g=y*u*c-h*m*c-y*l*f+s*m*f+h*l*x-s*u*x,w=h*M*c-y*p*c+y*o*f-s*M*f-h*o*x+s*p*x,R=y*p*l-h*M*l-y*o*u+s*M*u+h*o*m-s*p*m,A=t*v+n*g+r*w+a*R;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let O=1/A;return e[0]=v*O,e[1]=(M*u*a-p*m*a-M*r*f+n*m*f+p*r*x-n*u*x)*O,e[2]=(o*m*a-M*l*a+M*r*c-n*m*c-o*r*x+n*l*x)*O,e[3]=(p*l*a-o*u*a-p*r*c+n*u*c+o*r*f-n*l*f)*O,e[4]=g*O,e[5]=(h*m*a-y*u*a+y*r*f-t*m*f-h*r*x+t*u*x)*O,e[6]=(y*l*a-s*m*a-y*r*c+t*m*c+s*r*x-t*l*x)*O,e[7]=(s*u*a-h*l*a+h*r*c-t*u*c-s*r*f+t*l*f)*O,e[8]=w*O,e[9]=(y*p*a-h*M*a-y*n*f+t*M*f+h*n*x-t*p*x)*O,e[10]=(s*M*a-y*o*a+y*n*c-t*M*c-s*n*x+t*o*x)*O,e[11]=(h*o*a-s*p*a-h*n*c+t*p*c+s*n*f-t*o*f)*O,e[12]=R*O,e[13]=(h*M*r-y*p*r+y*n*u-t*M*u-h*n*m+t*p*m)*O,e[14]=(y*o*r-s*M*r-y*n*l+t*M*l+s*n*m-t*o*m)*O,e[15]=(s*p*r-h*o*r+h*n*l-t*p*l-s*n*u+t*o*u)*O,this}scale(e){let t=this.elements,n=e.x,r=e.y,a=e.z;return t[0]*=n,t[4]*=r,t[8]*=a,t[1]*=n,t[5]*=r,t[9]*=a,t[2]*=n,t[6]*=r,t[10]*=a,t[3]*=n,t[7]*=r,t[11]*=a,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),a=1-n,s=e.x,o=e.y,l=e.z,c=a*s,h=a*o;return this.set(c*s+n,c*o-r*l,c*l+r*o,0,c*o+r*l,h*o+n,h*l-r*s,0,c*l-r*o,h*l+r*s,a*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,a,s){return this.set(1,n,a,0,e,1,s,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,a=t._x,s=t._y,o=t._z,l=t._w,c=a+a,h=s+s,p=o+o,u=a*c,f=a*h,y=a*p,M=s*h,m=s*p,x=o*p,v=l*c,g=l*h,w=l*p,R=n.x,A=n.y,O=n.z;return r[0]=(1-(M+x))*R,r[1]=(f+w)*R,r[2]=(y-g)*R,r[3]=0,r[4]=(f-w)*A,r[5]=(1-(u+x))*A,r[6]=(m+v)*A,r[7]=0,r[8]=(y+g)*O,r[9]=(m-v)*O,r[10]=(1-(u+M))*O,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements,a=Fr.set(r[0],r[1],r[2]).length(),s=Fr.set(r[4],r[5],r[6]).length(),o=Fr.set(r[8],r[9],r[10]).length();this.determinant()<0&&(a=-a),e.x=r[12],e.y=r[13],e.z=r[14],Jn.copy(this);let l=1/a,c=1/s,h=1/o;return Jn.elements[0]*=l,Jn.elements[1]*=l,Jn.elements[2]*=l,Jn.elements[4]*=c,Jn.elements[5]*=c,Jn.elements[6]*=c,Jn.elements[8]*=h,Jn.elements[9]*=h,Jn.elements[10]*=h,t.setFromRotationMatrix(Jn),n.x=a,n.y=s,n.z=o,this}makePerspective(e,t,n,r,a,s,o=2e3){let l=this.elements,c=2*a/(t-e),h=2*a/(n-r),p=(t+e)/(t-e),u=(n+r)/(n-r),f,y;if(o===la)f=-(s+a)/(s-a),y=-2*s*a/(s-a);else{if(o!==xo)throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);f=-s/(s-a),y=-s*a/(s-a)}return l[0]=c,l[4]=0,l[8]=p,l[12]=0,l[1]=0,l[5]=h,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=y,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,r,a,s,o=2e3){let l=this.elements,c=1/(t-e),h=1/(n-r),p=1/(s-a),u=(t+e)*c,f=(n+r)*h,y,M;if(o===la)y=(s+a)*p,M=-2*p;else{if(o!==xo)throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);y=a*p,M=-1*p}return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-u,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=M,l[14]=-y,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<16;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Fr=new I,Jn=new yt,Tp=new I(0,0,0),wp=new I(1,1,1),Wi=new I,zs=new I,On=new I,_d=new yt,Md=new zn,Ao=class i{constructor(e=0,t=0,n=0,r=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,a=r[0],s=r[4],o=r[8],l=r[1],c=r[5],h=r[9],p=r[2],u=r[6],f=r[10];switch(t){case"XYZ":this._y=Math.asin(hn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-s,a)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-hn(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-p,a),this._z=0);break;case"ZXY":this._x=Math.asin(hn(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-p,f),this._z=Math.atan2(-s,c)):(this._y=0,this._z=Math.atan2(l,a));break;case"ZYX":this._y=Math.asin(-hn(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,a)):(this._x=0,this._z=Math.atan2(-s,c));break;case"YZX":this._z=Math.asin(hn(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-p,a)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-hn(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,a)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return _d.makeRotationFromQuaternion(e),this.setFromRotationMatrix(_d,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Md.setFromEuler(this),this.setFromQuaternion(Md,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ao.DEFAULT_ORDER="XYZ";var Ro=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!=0}isEnabled(e){return(this.mask&(1<<e|0))!=0}},Ap=0,xd=new I,zr=new zn,Ai=new yt,Hs=new I,Ga=new I,Rp=new I,Cp=new zn,bd=new I(1,0,0),Sd=new I(0,1,0),Ed=new I(0,0,1),Pp={type:"added"},Lp={type:"removed"},Yt=class i extends Qi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ap++}),this.uuid=mi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new I,t=new Ao,n=new zn,r=new I(1,1,1);t._onChange((function(){n.setFromEuler(t,!1)})),n._onChange((function(){t.setFromQuaternion(n,void 0,!1)})),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new yt},normalMatrix:{value:new St}}),this.matrix=new yt,this.matrixWorld=new yt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ro,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return zr.setFromAxisAngle(e,t),this.quaternion.multiply(zr),this}rotateOnWorldAxis(e,t){return zr.setFromAxisAngle(e,t),this.quaternion.premultiply(zr),this}rotateX(e){return this.rotateOnAxis(bd,e)}rotateY(e){return this.rotateOnAxis(Sd,e)}rotateZ(e){return this.rotateOnAxis(Ed,e)}translateOnAxis(e,t){return xd.copy(e).applyQuaternion(this.quaternion),this.position.add(xd.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(bd,e)}translateY(e){return this.translateOnAxis(Sd,e)}translateZ(e){return this.translateOnAxis(Ed,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ai.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Hs.copy(e):Hs.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),Ga.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ai.lookAt(Ga,Hs,this.up):Ai.lookAt(Hs,Ga,this.up),this.quaternion.setFromRotationMatrix(Ai),r&&(Ai.extractRotation(r.matrixWorld),zr.setFromRotationMatrix(Ai),this.quaternion.premultiply(zr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.parent!==null&&e.parent.remove(e),e.parent=this,this.children.push(e),e.dispatchEvent(Pp)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Lp)),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ai.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ai.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ai),this.add(e),e.updateWorldMatrix(!1,!0),this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let a=0,s=r.length;a<s;a++)r[a].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ga,e,Rp),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ga,Cp,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++){let a=t[n];a.matrixWorldAutoUpdate!==!0&&e!==!0||a.updateMatrixWorld(e)}}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.matrixWorldAutoUpdate===!0&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),t===!0){let r=this.children;for(let a=0,s=r.length;a<s;a++){let o=r[a];o.matrixWorldAutoUpdate===!0&&o.updateWorldMatrix(!1,!0)}}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let r={};function a(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.visibility=this._visibility,r.active=this._active,r.bounds=this._bounds.map((o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()}))),r.maxGeometryCount=this._maxGeometryCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.geometryCount=this._geometryCount,r.matricesTexture=this._matricesTexture.toJSON(e),this.boundingSphere!==null&&(r.boundingSphere={center:r.boundingSphere.center.toArray(),radius:r.boundingSphere.radius}),this.boundingBox!==null&&(r.boundingBox={min:r.boundingBox.min.toArray(),max:r.boundingBox.max.toArray()})),this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=a(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let p=l[c];a(e.shapes,p)}else a(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(a(e.materials,this.material[l]));r.material=o}else r.material=a(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];r.animations.push(a(e.animations,l))}}if(t){let o=s(e.geometries),l=s(e.materials),c=s(e.textures),h=s(e.images),p=s(e.shapes),u=s(e.skeletons),f=s(e.animations),y=s(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),p.length>0&&(n.shapes=p),u.length>0&&(n.skeletons=u),f.length>0&&(n.animations=f),y.length>0&&(n.nodes=y)}return n.object=r,n;function s(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let r=e.children[n];this.add(r.clone())}return this}};Yt.DEFAULT_UP=new I(0,1,0),Yt.DEFAULT_MATRIX_AUTO_UPDATE=!0,Yt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Kn=new I,Ri=new I,Dl=new I,Ci=new I,Hr=new I,kr=new I,Td=new I,Nl=new I,Ol=new I,Bl=new I,ks=!1,qi=class i{constructor(e=new I,t=new I,n=new I){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),Kn.subVectors(e,t),r.cross(Kn);let a=r.lengthSq();return a>0?r.multiplyScalar(1/Math.sqrt(a)):r.set(0,0,0)}static getBarycoord(e,t,n,r,a){Kn.subVectors(r,t),Ri.subVectors(n,t),Dl.subVectors(e,t);let s=Kn.dot(Kn),o=Kn.dot(Ri),l=Kn.dot(Dl),c=Ri.dot(Ri),h=Ri.dot(Dl),p=s*c-o*o;if(p===0)return a.set(0,0,0),null;let u=1/p,f=(c*l-o*h)*u,y=(s*h-o*l)*u;return a.set(1-f-y,y,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,Ci)!==null&&Ci.x>=0&&Ci.y>=0&&Ci.x+Ci.y<=1}static getUV(e,t,n,r,a,s,o,l){return ks===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),ks=!0),this.getInterpolation(e,t,n,r,a,s,o,l)}static getInterpolation(e,t,n,r,a,s,o,l){return this.getBarycoord(e,t,n,r,Ci)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(a,Ci.x),l.addScaledVector(s,Ci.y),l.addScaledVector(o,Ci.z),l)}static isFrontFacing(e,t,n,r){return Kn.subVectors(n,t),Ri.subVectors(e,t),Kn.cross(Ri).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Kn.subVectors(this.c,this.b),Ri.subVectors(this.a,this.b),.5*Kn.cross(Ri).length()}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getUV(e,t,n,r,a){return ks===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),ks=!0),i.getInterpolation(e,this.a,this.b,this.c,t,n,r,a)}getInterpolation(e,t,n,r,a){return i.getInterpolation(e,this.a,this.b,this.c,t,n,r,a)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,a=this.c,s,o;Hr.subVectors(r,n),kr.subVectors(a,n),Nl.subVectors(e,n);let l=Hr.dot(Nl),c=kr.dot(Nl);if(l<=0&&c<=0)return t.copy(n);Ol.subVectors(e,r);let h=Hr.dot(Ol),p=kr.dot(Ol);if(h>=0&&p<=h)return t.copy(r);let u=l*p-h*c;if(u<=0&&l>=0&&h<=0)return s=l/(l-h),t.copy(n).addScaledVector(Hr,s);Bl.subVectors(e,a);let f=Hr.dot(Bl),y=kr.dot(Bl);if(y>=0&&f<=y)return t.copy(a);let M=f*c-l*y;if(M<=0&&c>=0&&y<=0)return o=c/(c-y),t.copy(n).addScaledVector(kr,o);let m=h*y-f*p;if(m<=0&&p-h>=0&&f-y>=0)return Td.subVectors(a,r),o=(p-h)/(p-h+(f-y)),t.copy(r).addScaledVector(Td,o);let x=1/(m+M+u);return s=M*x,o=u*x,t.copy(n).addScaledVector(Hr,s).addScaledVector(kr,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Iu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Xi={h:0,s:0,l:0},Gs={h:0,s:0,l:0};function Fl(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+6*(e-i)*t:t<.5?e:t<2/3?i+6*(e-i)*(2/3-t):i}var Ye=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Vt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(255&e)/255,Ft.toWorkingColorSpace(this,t),this}setRGB(e,t,n,r=Ft.workingColorSpace){return this.r=e,this.g=t,this.b=n,Ft.toWorkingColorSpace(this,r),this}setHSL(e,t,n,r=Ft.workingColorSpace){if(e=cc(e,1),t=hn(t,0,1),n=hn(n,0,1),t===0)this.r=this.g=this.b=n;else{let a=n<=.5?n*(1+t):n+t-n*t,s=2*n-a;this.r=Fl(s,a,e+1/3),this.g=Fl(s,a,e),this.b=Fl(s,a,e-1/3)}return Ft.toWorkingColorSpace(this,r),this}setStyle(e,t=Vt){function n(a){a!==void 0&&parseFloat(a)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let a,s=r[1],o=r[2];switch(s){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,t);if(a=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(a[4]),this.setRGB(Math.min(100,parseInt(a[1],10))/100,Math.min(100,parseInt(a[2],10))/100,Math.min(100,parseInt(a[3],10))/100,t);break;case"hsl":case"hsla":if(a=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let a=r[1],s=a.length;if(s===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,t);if(s===6)return this.setHex(parseInt(a,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Vt){let n=Iu[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=na(e.r),this.g=na(e.g),this.b=na(e.b),this}copyLinearToSRGB(e){return this.r=wl(e.r),this.g=wl(e.g),this.b=wl(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Vt){return Ft.fromWorkingColorSpace(_n.copy(this),e),65536*Math.round(hn(255*_n.r,0,255))+256*Math.round(hn(255*_n.g,0,255))+Math.round(hn(255*_n.b,0,255))}getHexString(e=Vt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ft.workingColorSpace){Ft.fromWorkingColorSpace(_n.copy(this),t);let n=_n.r,r=_n.g,a=_n.b,s=Math.max(n,r,a),o=Math.min(n,r,a),l,c,h=(o+s)/2;if(o===s)l=0,c=0;else{let p=s-o;switch(c=h<=.5?p/(s+o):p/(2-s-o),s){case n:l=(r-a)/p+(r<a?6:0);break;case r:l=(a-n)/p+2;break;case a:l=(n-r)/p+4}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=Ft.workingColorSpace){return Ft.fromWorkingColorSpace(_n.copy(this),t),e.r=_n.r,e.g=_n.g,e.b=_n.b,e}getStyle(e=Vt){Ft.fromWorkingColorSpace(_n.copy(this),e);let t=_n.r,n=_n.g,r=_n.b;return e!==Vt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(255*t)},${Math.round(255*n)},${Math.round(255*r)})`}offsetHSL(e,t,n){return this.getHSL(Xi),this.setHSL(Xi.h+e,Xi.s+t,Xi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Xi),e.getHSL(Gs);let n=Ka(Xi.h,Gs.h,t),r=Ka(Xi.s,Gs.s,t),a=Ka(Xi.l,Gs.l,t);return this.setHSL(n,r,a),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,a=e.elements;return this.r=a[0]*t+a[3]*n+a[6]*r,this.g=a[1]*t+a[4]*n+a[7]*r,this.b=a[2]*t+a[5]*n+a[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},_n=new Ye;Ye.NAMES=Iu;var Ip=0,gi=class extends Qi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ip++}),this.uuid=mi(),this.name="",this.type="Material",this.blending=1,this.side=Ki,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=nc,this.blendDst=ic,this.blendEquation=ur,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ye(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ur,this.stencilZFail=Ur,this.stencilZPass=Ur,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r!==void 0?r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n:console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`)}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};function r(a){let s=[];for(let o in a){let l=a[o];delete l.metadata,s.push(l)}return s}if(n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==1&&(n.blending=this.blending),this.side!==Ki&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==nc&&(n.blendSrc=this.blendSrc),this.blendDst!==ic&&(n.blendDst=this.blendDst),this.blendEquation!==ur&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==3&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==519&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ur&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ur&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ur&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData),t){let a=r(e.textures),s=r(e.images);a.length>0&&(n.textures=a),s.length>0&&(n.images=s)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let r=t.length;n=new Array(r);for(let a=0;a!==r;++a)n[a]=t[a].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},$t=class extends gi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ye(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=xu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},s0=Up();function Up(){let i=new ArrayBuffer(4),e=new Float32Array(i),t=new Uint32Array(i),n=new Uint32Array(512),r=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(n[l]=0,n[256|l]=32768,r[l]=24,r[256|l]=24):c<-14?(n[l]=1024>>-c-14,n[256|l]=1024>>-c-14|32768,r[l]=-c-1,r[256|l]=-c-1):c<=15?(n[l]=c+15<<10,n[256|l]=c+15<<10|32768,r[l]=13,r[256|l]=13):c<128?(n[l]=31744,n[256|l]=64512,r[l]=24,r[256|l]=24):(n[l]=31744,n[256|l]=64512,r[l]=13,r[256|l]=13)}let a=new Uint32Array(2048),s=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;(8388608&c)==0;)c<<=1,h-=8388608;c&=-8388609,h+=947912704,a[l]=c|h}for(let l=1024;l<2048;++l)a[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)s[l]=l<<23;s[31]=1199570944,s[32]=2147483648;for(let l=33;l<63;++l)s[l]=2147483648+(l-32<<23);s[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:r,mantissaTable:a,exponentTable:s,offsetTable:o}}var tn=new I,Vs=new be,_t=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=oc,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=Yi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return console.warn("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,a=this.itemSize;r<a;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Vs.fromBufferAttribute(this,t),Vs.applyMatrix3(e),this.setXY(t,Vs.x,Vs.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)tn.fromBufferAttribute(this,t),tn.applyMatrix3(e),this.setXYZ(t,tn.x,tn.y,tn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)tn.fromBufferAttribute(this,t),tn.applyMatrix4(e),this.setXYZ(t,tn.x,tn.y,tn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)tn.fromBufferAttribute(this,t),tn.applyNormalMatrix(e),this.setXYZ(t,tn.x,tn.y,tn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)tn.fromBufferAttribute(this,t),tn.transformDirection(e),this.setXYZ(t,tn.x,tn.y,tn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=fi(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Bt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=fi(t,this.array)),t}setX(e,t){return this.normalized&&(t=Bt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=fi(t,this.array)),t}setY(e,t){return this.normalized&&(t=Bt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=fi(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Bt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=fi(t,this.array)),t}setW(e,t){return this.normalized&&(t=Bt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Bt(t,this.array),n=Bt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=Bt(t,this.array),n=Bt(n,this.array),r=Bt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,a){return e*=this.itemSize,this.normalized&&(t=Bt(t,this.array),n=Bt(n,this.array),r=Bt(r,this.array),a=Bt(a,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=a,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==oc&&(e.usage=this.usage),e}};var Co=class extends _t{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Po=class extends _t{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var et=class extends _t{constructor(e,t,n){super(new Float32Array(e),t,n)}};var Dp=0,Xn=new yt,zl=new Yt,Gr=new I,Bn=new ei,Va=new ei,cn=new I,Mt=class i extends Qi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Dp++}),this.uuid=mi(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Lu(e)?Po:Co)(e,1):this.index=e,this}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let a=new St().getNormalMatrix(e);n.applyNormalMatrix(a),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Xn.makeRotationFromQuaternion(e),this.applyMatrix4(Xn),this}rotateX(e){return Xn.makeRotationX(e),this.applyMatrix4(Xn),this}rotateY(e){return Xn.makeRotationY(e),this.applyMatrix4(Xn),this}rotateZ(e){return Xn.makeRotationZ(e),this.applyMatrix4(Xn),this}translate(e,t,n){return Xn.makeTranslation(e,t,n),this.applyMatrix4(Xn),this}scale(e,t,n){return Xn.makeScale(e,t,n),this.applyMatrix4(Xn),this}lookAt(e){return zl.lookAt(e),zl.updateMatrix(),this.applyMatrix4(zl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Gr).negate(),this.translate(Gr.x,Gr.y,Gr.z),this}setFromPoints(e){let t=[];for(let n=0,r=e.length;n<r;n++){let a=e[n];t.push(a.x,a.y,a.z||0)}return this.setAttribute("position",new et(t,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ei);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),void this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,r=t.length;n<r;n++){let a=t[n];Bn.setFromBufferAttribute(a),this.morphTargetsRelative?(cn.addVectors(this.boundingBox.min,Bn.min),this.boundingBox.expandByPoint(cn),cn.addVectors(this.boundingBox.max,Bn.max),this.boundingBox.expandByPoint(cn)):(this.boundingBox.expandByPoint(Bn.min),this.boundingBox.expandByPoint(Bn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ti);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),void this.boundingSphere.set(new I,1/0);if(e){let n=this.boundingSphere.center;if(Bn.setFromBufferAttribute(e),t)for(let a=0,s=t.length;a<s;a++){let o=t[a];Va.setFromBufferAttribute(o),this.morphTargetsRelative?(cn.addVectors(Bn.min,Va.min),Bn.expandByPoint(cn),cn.addVectors(Bn.max,Va.max),Bn.expandByPoint(cn)):(Bn.expandByPoint(Va.min),Bn.expandByPoint(Va.max))}Bn.getCenter(n);let r=0;for(let a=0,s=e.count;a<s;a++)cn.fromBufferAttribute(e,a),r=Math.max(r,n.distanceToSquared(cn));if(t)for(let a=0,s=t.length;a<s;a++){let o=t[a],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)cn.fromBufferAttribute(o,c),l&&(Gr.fromBufferAttribute(e,c),cn.add(Gr)),r=Math.max(r,n.distanceToSquared(cn))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0)return void console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");let n=e.array,r=t.position.array,a=t.normal.array,s=t.uv.array,o=r.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new _t(new Float32Array(4*o),4));let l=this.getAttribute("tangent").array,c=[],h=[];for(let J=0;J<o;J++)c[J]=new I,h[J]=new I;let p=new I,u=new I,f=new I,y=new be,M=new be,m=new be,x=new I,v=new I;function g(J,ne,H){p.fromArray(r,3*J),u.fromArray(r,3*ne),f.fromArray(r,3*H),y.fromArray(s,2*J),M.fromArray(s,2*ne),m.fromArray(s,2*H),u.sub(p),f.sub(p),M.sub(y),m.sub(y);let K=1/(M.x*m.y-m.x*M.y);isFinite(K)&&(x.copy(u).multiplyScalar(m.y).addScaledVector(f,-M.y).multiplyScalar(K),v.copy(f).multiplyScalar(M.x).addScaledVector(u,-m.x).multiplyScalar(K),c[J].add(x),c[ne].add(x),c[H].add(x),h[J].add(v),h[ne].add(v),h[H].add(v))}let w=this.groups;w.length===0&&(w=[{start:0,count:n.length}]);for(let J=0,ne=w.length;J<ne;++J){let H=w[J],K=H.start;for(let te=K,ye=K+H.count;te<ye;te+=3)g(n[te+0],n[te+1],n[te+2])}let R=new I,A=new I,O=new I,X=new I;function G(J){O.fromArray(a,3*J),X.copy(O);let ne=c[J];R.copy(ne),R.sub(O.multiplyScalar(O.dot(ne))).normalize(),A.crossVectors(X,ne);let H=A.dot(h[J])<0?-1:1;l[4*J]=R.x,l[4*J+1]=R.y,l[4*J+2]=R.z,l[4*J+3]=H}for(let J=0,ne=w.length;J<ne;++J){let H=w[J],K=H.start;for(let te=K,ye=K+H.count;te<ye;te+=3)G(n[te+0]),G(n[te+1]),G(n[te+2])}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new _t(new Float32Array(3*t.count),3),this.setAttribute("normal",n);else for(let u=0,f=n.count;u<f;u++)n.setXYZ(u,0,0,0);let r=new I,a=new I,s=new I,o=new I,l=new I,c=new I,h=new I,p=new I;if(e)for(let u=0,f=e.count;u<f;u+=3){let y=e.getX(u+0),M=e.getX(u+1),m=e.getX(u+2);r.fromBufferAttribute(t,y),a.fromBufferAttribute(t,M),s.fromBufferAttribute(t,m),h.subVectors(s,a),p.subVectors(r,a),h.cross(p),o.fromBufferAttribute(n,y),l.fromBufferAttribute(n,M),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(y,o.x,o.y,o.z),n.setXYZ(M,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,f=t.count;u<f;u+=3)r.fromBufferAttribute(t,u+0),a.fromBufferAttribute(t,u+1),s.fromBufferAttribute(t,u+2),h.subVectors(s,a),p.subVectors(r,a),h.cross(p),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)cn.fromBufferAttribute(e,t),cn.normalize(),e.setXYZ(t,cn.x,cn.y,cn.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,p=o.normalized,u=new c.constructor(l.length*h),f=0,y=0;for(let M=0,m=l.length;M<m;M++){f=o.isInterleavedBufferAttribute?l[M]*o.data.stride+o.offset:l[M]*h;for(let x=0;x<h;x++)u[y++]=c[f++]}return new _t(u,h,p)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,r=this.attributes;for(let o in r){let l=e(r[o],n);t.setAttribute(o,l)}let a=this.morphAttributes;for(let o in a){let l=[],c=a[o];for(let h=0,p=c.length;h<p;h++){let u=e(c[h],n);l.push(u)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let s=this.groups;for(let o=0,l=s.length;o<l;o++){let c=s[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let r={},a=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let p=0,u=c.length;p<u;p++){let f=c[p];h.push(f.toJSON(e.data))}h.length>0&&(r[l]=h,a=!0)}a&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let s=this.groups;s.length>0&&(e.data.groups=JSON.parse(JSON.stringify(s)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let r=e.attributes;for(let c in r){let h=r[c];this.setAttribute(c,h.clone(t))}let a=e.morphAttributes;for(let c in a){let h=[],p=a[c];for(let u=0,f=p.length;u<f;u++)h.push(p[u].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let s=e.groups;for(let c=0,h=s.length;c<h;c++){let p=s[c];this.addGroup(p.start,p.count,p.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},wd=new yt,cr=new ha,Ws=new ti,Ad=new I,Vr=new I,Wr=new I,Xr=new I,Hl=new I,Xs=new I,js=new be,Ys=new be,qs=new be,Rd=new I,Cd=new I,Pd=new I,Zs=new I,Js=new I,at=class extends Yt{constructor(e=new Mt,t=new $t){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=n.length;r<a;r++){let s=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[s]=r}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,a=n.morphAttributes.position,s=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(a&&o){Xs.set(0,0,0);for(let l=0,c=a.length;l<c;l++){let h=o[l],p=a[l];h!==0&&(Hl.fromBufferAttribute(p,e),s?Xs.addScaledVector(Hl,h):Xs.addScaledVector(Hl.sub(t),h))}t.add(Xs)}return t}raycast(e,t){let n=this.geometry,r=this.material,a=this.matrixWorld;if(r!==void 0){if(n.boundingSphere===null&&n.computeBoundingSphere(),Ws.copy(n.boundingSphere),Ws.applyMatrix4(a),cr.copy(e.ray).recast(e.near),Ws.containsPoint(cr.origin)===!1&&(cr.intersectSphere(Ws,Ad)===null||cr.origin.distanceToSquared(Ad)>(e.far-e.near)**2))return;wd.copy(a).invert(),cr.copy(e.ray).applyMatrix4(wd),n.boundingBox!==null&&cr.intersectsBox(n.boundingBox)===!1||this._computeIntersections(e,t,cr)}}_computeIntersections(e,t,n){let r,a=this.geometry,s=this.material,o=a.index,l=a.attributes.position,c=a.attributes.uv,h=a.attributes.uv1,p=a.attributes.normal,u=a.groups,f=a.drawRange;if(o!==null)if(Array.isArray(s))for(let y=0,M=u.length;y<M;y++){let m=u[y],x=s[m.materialIndex];for(let v=Math.max(m.start,f.start),g=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));v<g;v+=3)r=Ks(this,x,e,n,c,h,p,o.getX(v),o.getX(v+1),o.getX(v+2)),r&&(r.faceIndex=Math.floor(v/3),r.face.materialIndex=m.materialIndex,t.push(r))}else for(let y=Math.max(0,f.start),M=Math.min(o.count,f.start+f.count);y<M;y+=3)r=Ks(this,s,e,n,c,h,p,o.getX(y),o.getX(y+1),o.getX(y+2)),r&&(r.faceIndex=Math.floor(y/3),t.push(r));else if(l!==void 0)if(Array.isArray(s))for(let y=0,M=u.length;y<M;y++){let m=u[y],x=s[m.materialIndex];for(let v=Math.max(m.start,f.start),g=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));v<g;v+=3)r=Ks(this,x,e,n,c,h,p,v,v+1,v+2),r&&(r.faceIndex=Math.floor(v/3),r.face.materialIndex=m.materialIndex,t.push(r))}else for(let y=Math.max(0,f.start),M=Math.min(l.count,f.start+f.count);y<M;y+=3)r=Ks(this,s,e,n,c,h,p,y,y+1,y+2),r&&(r.faceIndex=Math.floor(y/3),t.push(r))}};function Ks(i,e,t,n,r,a,s,o,l,c){i.getVertexPosition(o,Vr),i.getVertexPosition(l,Wr),i.getVertexPosition(c,Xr);let h=(function(p,u,f,y,M,m,x,v){let g;if(g=u.side===Mn?y.intersectTriangle(x,m,M,!0,v):y.intersectTriangle(M,m,x,u.side===Ki,v),g===null)return null;Js.copy(v),Js.applyMatrix4(p.matrixWorld);let w=f.ray.origin.distanceTo(Js);return w<f.near||w>f.far?null:{distance:w,point:Js.clone(),object:p}})(i,e,t,n,Vr,Wr,Xr,Zs);if(h){r&&(js.fromBufferAttribute(r,o),Ys.fromBufferAttribute(r,l),qs.fromBufferAttribute(r,c),h.uv=qi.getInterpolation(Zs,Vr,Wr,Xr,js,Ys,qs,new be)),a&&(js.fromBufferAttribute(a,o),Ys.fromBufferAttribute(a,l),qs.fromBufferAttribute(a,c),h.uv1=qi.getInterpolation(Zs,Vr,Wr,Xr,js,Ys,qs,new be),h.uv2=h.uv1),s&&(Rd.fromBufferAttribute(s,o),Cd.fromBufferAttribute(s,l),Pd.fromBufferAttribute(s,c),h.normal=qi.getInterpolation(Zs,Vr,Wr,Xr,Rd,Cd,Pd,new I),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let p={a:o,b:l,c,normal:new I,materialIndex:0};qi.getNormal(Vr,Wr,Xr,p.normal),h.face=p}return h}var Hn=class i extends Mt{constructor(e=1,t=1,n=1,r=1,a=1,s=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:a,depthSegments:s};let o=this;r=Math.floor(r),a=Math.floor(a),s=Math.floor(s);let l=[],c=[],h=[],p=[],u=0,f=0;function y(M,m,x,v,g,w,R,A,O,X,G){let J=w/O,ne=R/X,H=w/2,K=R/2,te=A/2,ye=O+1,Ce=X+1,ue=0,de=0,me=new I;for(let Q=0;Q<Ce;Q++){let le=Q*ne-K;for(let Pe=0;Pe<ye;Pe++){let N=Pe*J-H;me[M]=N*v,me[m]=le*g,me[x]=te,c.push(me.x,me.y,me.z),me[M]=0,me[m]=0,me[x]=A>0?1:-1,h.push(me.x,me.y,me.z),p.push(Pe/O),p.push(1-Q/X),ue+=1}}for(let Q=0;Q<X;Q++)for(let le=0;le<O;le++){let Pe=u+le+ye*Q,N=u+le+ye*(Q+1),U=u+(le+1)+ye*(Q+1),W=u+(le+1)+ye*Q;l.push(Pe,N,W),l.push(N,U,W),de+=6}o.addGroup(f,de,G),f+=de,u+=ue}y("z","y","x",-1,-1,n,t,e,s,a,0),y("z","y","x",1,-1,n,t,-e,s,a,1),y("x","z","y",1,1,e,n,t,r,s,2),y("x","z","y",1,-1,e,n,-t,r,s,3),y("x","y","z",1,-1,e,t,n,r,a,4),y("x","y","z",-1,-1,e,t,-n,r,a,5),this.setIndex(l),this.setAttribute("position",new et(c,3)),this.setAttribute("normal",new et(h,3)),this.setAttribute("uv",new et(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function da(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let r=i[t][n];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=r.clone():Array.isArray(r)?e[t][n]=r.slice():e[t][n]=r}}return e}function En(i){let e={};for(let t=0;t<i.length;t++){let n=da(i[t]);for(let r in n)e[r]=n[r]}return e}function Uu(i){return i.getRenderTarget()===null?i.outputColorSpace:Ft.workingColorSpace}var Sa={clone:da,merge:En},nn=class extends gi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,this.fragmentShader=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=da(e.uniforms),this.uniformsGroups=(function(t){let n=[];for(let r=0;r<t.length;r++)n.push(t[r].clone());return n})(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let a=this.uniforms[r].value;a&&a.isTexture?t.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[r]={type:"m4",value:a.toArray()}:t.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},rs=class extends Yt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new yt,this.projectionMatrix=new yt,this.projectionMatrixInverse=new yt,this.coordinateSystem=la}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},pn=class extends rs{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=2*ca*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(.5*ta*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return 2*ca*Math.atan(Math.tan(.5*ta*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(e,t,n,r,a,s){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=a,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(.5*ta*this.fov)/this.zoom,n=2*t,r=this.aspect*n,a=-.5*r,s=this.view;if(this.view!==null&&this.view.enabled){let l=s.fullWidth,c=s.fullHeight;a+=s.offsetX*r/l,t-=s.offsetY*n/c,r*=s.width/l,n*=s.height/c}let o=this.filmOffset;o!==0&&(a+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+r,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},jr=-90,pc=class extends Yt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new pn(jr,1,e,t);r.layers=this.layers,this.add(r);let a=new pn(jr,1,e,t);a.layers=this.layers,this.add(a);let s=new pn(jr,1,e,t);s.layers=this.layers,this.add(s);let o=new pn(jr,1,e,t);o.layers=this.layers,this.add(o);let l=new pn(jr,1,e,t);l.layers=this.layers,this.add(l);let c=new pn(jr,1,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,a,s,o,l]=t;for(let c of t)this.remove(c);if(e===la)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),s.up.set(0,0,1),s.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else{if(e!==xo)throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),s.up.set(0,0,-1),s.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1)}for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[a,s,o,l,c,h]=this.children,p=e.getRenderTarget(),u=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),y=e.xr.enabled;e.xr.enabled=!1;let M=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,r),e.render(t,a),e.setRenderTarget(n,1,r),e.render(t,s),e.setRenderTarget(n,2,r),e.render(t,o),e.setRenderTarget(n,3,r),e.render(t,l),e.setRenderTarget(n,4,r),e.render(t,c),n.texture.generateMipmaps=M,e.setRenderTarget(n,5,r),e.render(t,h),e.setRenderTarget(p,u,f),e.xr.enabled=y,n.texture.needsPMREMUpdate=!0}},Lo=class extends Cn{constructor(e,t,n,r,a,s,o,l,c,h){super(e=e!==void 0?e:[],t=t!==void 0?t:ra,n,r,a,s,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},fc=class extends wn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];t.encoding!==void 0&&(Qa("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),t.colorSpace=t.encoding===yr?Vt:pi),this.texture=new Lo(r,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0&&t.generateMipmaps,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Fn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Hn(5,5,5),a=new nn({name:"CubemapFromEquirect",uniforms:da(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Mn,blending:0});a.uniforms.tEquirect.value=t;let s=new at(r,a),o=t.minFilter;return t.minFilter===sa&&(t.minFilter=Fn),new pc(1,10,this).update(e,s),t.minFilter=o,s.geometry.dispose(),s.material.dispose(),this}clear(e,t,n,r){let a=e.getRenderTarget();for(let s=0;s<6;s++)e.setRenderTarget(this,s),e.clear(t,n,r);e.setRenderTarget(a)}},kl=new I,Np=new I,Op=new St,Li=class{constructor(e=new I(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=kl.subVectors(n,t).cross(Np.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(kl),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return a<0||a>1?null:t.copy(e.start).addScaledVector(n,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Op.getNormalMatrix(e),r=this.coplanarPoint(kl).applyMatrix4(e),a=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(a),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},hr=new ti,Qs=new I,ua=class{constructor(e=new Li,t=new Li,n=new Li,r=new Li,a=new Li,s=new Li){this.planes=[e,t,n,r,a,s]}set(e,t,n,r,a,s){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(a),o[5].copy(s),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=2e3){let n=this.planes,r=e.elements,a=r[0],s=r[1],o=r[2],l=r[3],c=r[4],h=r[5],p=r[6],u=r[7],f=r[8],y=r[9],M=r[10],m=r[11],x=r[12],v=r[13],g=r[14],w=r[15];if(n[0].setComponents(l-a,u-c,m-f,w-x).normalize(),n[1].setComponents(l+a,u+c,m+f,w+x).normalize(),n[2].setComponents(l+s,u+h,m+y,w+v).normalize(),n[3].setComponents(l-s,u-h,m-y,w-v).normalize(),n[4].setComponents(l-o,u-p,m-M,w-g).normalize(),t===la)n[5].setComponents(l+o,u+p,m+M,w+g).normalize();else{if(t!==xo)throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);n[5].setComponents(o,p,M,g).normalize()}return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),hr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),hr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(hr)}intersectsSprite(e){return hr.center.set(0,0,0),hr.radius=.7071067811865476,hr.applyMatrix4(e.matrixWorld),this.intersectsSphere(hr)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let a=0;a<6;a++)if(t[a].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(Qs.x=r.normal.x>0?e.max.x:e.min.x,Qs.y=r.normal.y>0?e.max.y:e.min.y,Qs.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Qs)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Du(){let i=null,e=!1,t=null,n=null;function r(a,s){t(a,s),n=i.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(r),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(a){t=a},setContext:function(a){i=a}}}function Bp(i,e){let t=e.isWebGL2,n=new WeakMap;return{get:function(r){return r.isInterleavedBufferAttribute&&(r=r.data),n.get(r)},remove:function(r){r.isInterleavedBufferAttribute&&(r=r.data);let a=n.get(r);a&&(i.deleteBuffer(a.buffer),n.delete(r))},update:function(r,a){if(r.isGLBufferAttribute){let o=n.get(r);return void((!o||o.version<r.version)&&n.set(r,{buffer:r.buffer,type:r.type,bytesPerElement:r.elementSize,version:r.version}))}r.isInterleavedBufferAttribute&&(r=r.data);let s=n.get(r);if(s===void 0)n.set(r,(function(o,l){let c=o.array,h=o.usage,p=c.byteLength,u=i.createBuffer(),f;if(i.bindBuffer(l,u),i.bufferData(l,c,h),o.onUploadCallback(),c instanceof Float32Array)f=i.FLOAT;else if(c instanceof Uint16Array)if(o.isFloat16BufferAttribute){if(!t)throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");f=i.HALF_FLOAT}else f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else{if(!(c instanceof Uint8ClampedArray))throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);f=i.UNSIGNED_BYTE}return{buffer:u,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:p}})(r,a));else if(s.version<r.version){if(s.size!==r.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");(function(o,l,c){let h=l.array,p=l._updateRange,u=l.updateRanges;if(i.bindBuffer(c,o),p.count===-1&&u.length===0&&i.bufferSubData(c,0,h),u.length!==0){for(let f=0,y=u.length;f<y;f++){let M=u[f];t?i.bufferSubData(c,M.start*h.BYTES_PER_ELEMENT,h,M.start,M.count):i.bufferSubData(c,M.start*h.BYTES_PER_ELEMENT,h.subarray(M.start,M.start+M.count))}l.clearUpdateRanges()}p.count!==-1&&(t?i.bufferSubData(c,p.offset*h.BYTES_PER_ELEMENT,h,p.offset,p.count):i.bufferSubData(c,p.offset*h.BYTES_PER_ELEMENT,h.subarray(p.offset,p.offset+p.count)),p.count=-1),l.onUploadCallback()})(s.buffer,r,a),s.version=r.version}}}}var jn=class i extends Mt{constructor(e=1,t=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let a=e/2,s=t/2,o=Math.floor(n),l=Math.floor(r),c=o+1,h=l+1,p=e/o,u=t/l,f=[],y=[],M=[],m=[];for(let x=0;x<h;x++){let v=x*u-s;for(let g=0;g<c;g++){let w=g*p-a;y.push(w,-v,0),M.push(0,0,1),m.push(g/o),m.push(1-x/l)}}for(let x=0;x<l;x++)for(let v=0;v<o;v++){let g=v+c*x,w=v+c*(x+1),R=v+1+c*(x+1),A=v+1+c*x;f.push(g,w,A),f.push(w,R,A)}this.setIndex(f),this.setAttribute("position",new et(y,3)),this.setAttribute("normal",new et(M,3)),this.setAttribute("uv",new et(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},pt={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
}`},Oe={common:{diffuse:{value:new Ye(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new St},alphaMap:{value:null},alphaMapTransform:{value:new St},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new St}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new St}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new St}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new St},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new St},normalScale:{value:new be(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new St},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new St}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new St}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new St}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ye(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ye(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new St},alphaTest:{value:0},uvTransform:{value:new St}},sprite:{diffuse:{value:new Ye(16777215)},opacity:{value:1},center:{value:new be(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new St},alphaMap:{value:null},alphaMapTransform:{value:new St},alphaTest:{value:0}}},di={basic:{uniforms:En([Oe.common,Oe.specularmap,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.fog]),vertexShader:pt.meshbasic_vert,fragmentShader:pt.meshbasic_frag},lambert:{uniforms:En([Oe.common,Oe.specularmap,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.fog,Oe.lights,{emissive:{value:new Ye(0)}}]),vertexShader:pt.meshlambert_vert,fragmentShader:pt.meshlambert_frag},phong:{uniforms:En([Oe.common,Oe.specularmap,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.fog,Oe.lights,{emissive:{value:new Ye(0)},specular:{value:new Ye(1118481)},shininess:{value:30}}]),vertexShader:pt.meshphong_vert,fragmentShader:pt.meshphong_frag},standard:{uniforms:En([Oe.common,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.roughnessmap,Oe.metalnessmap,Oe.fog,Oe.lights,{emissive:{value:new Ye(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:pt.meshphysical_vert,fragmentShader:pt.meshphysical_frag},toon:{uniforms:En([Oe.common,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.gradientmap,Oe.fog,Oe.lights,{emissive:{value:new Ye(0)}}]),vertexShader:pt.meshtoon_vert,fragmentShader:pt.meshtoon_frag},matcap:{uniforms:En([Oe.common,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.fog,{matcap:{value:null}}]),vertexShader:pt.meshmatcap_vert,fragmentShader:pt.meshmatcap_frag},points:{uniforms:En([Oe.points,Oe.fog]),vertexShader:pt.points_vert,fragmentShader:pt.points_frag},dashed:{uniforms:En([Oe.common,Oe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:pt.linedashed_vert,fragmentShader:pt.linedashed_frag},depth:{uniforms:En([Oe.common,Oe.displacementmap]),vertexShader:pt.depth_vert,fragmentShader:pt.depth_frag},normal:{uniforms:En([Oe.common,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,{opacity:{value:1}}]),vertexShader:pt.meshnormal_vert,fragmentShader:pt.meshnormal_frag},sprite:{uniforms:En([Oe.sprite,Oe.fog]),vertexShader:pt.sprite_vert,fragmentShader:pt.sprite_frag},background:{uniforms:{uvTransform:{value:new St},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:pt.background_vert,fragmentShader:pt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:pt.backgroundCube_vert,fragmentShader:pt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:pt.cube_vert,fragmentShader:pt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:pt.equirect_vert,fragmentShader:pt.equirect_frag},distanceRGBA:{uniforms:En([Oe.common,Oe.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:pt.distanceRGBA_vert,fragmentShader:pt.distanceRGBA_frag},shadow:{uniforms:En([Oe.lights,Oe.fog,{color:{value:new Ye(0)},opacity:{value:1}}]),vertexShader:pt.shadow_vert,fragmentShader:pt.shadow_frag}};di.physical={uniforms:En([di.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new St},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new St},clearcoatNormalScale:{value:new be(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new St},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new St},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new St},sheen:{value:0},sheenColor:{value:new Ye(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new St},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new St},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new St},transmissionSamplerSize:{value:new be},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new St},attenuationDistance:{value:0},attenuationColor:{value:new Ye(0)},specularColor:{value:new Ye(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new St},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new St},anisotropyVector:{value:new be},anisotropyMap:{value:null},anisotropyMapTransform:{value:new St}}]),vertexShader:pt.meshphysical_vert,fragmentShader:pt.meshphysical_frag};var $s={r:0,b:0,g:0};function Fp(i,e,t,n,r,a,s){let o=new Ye(0),l,c,h=a===!0?0:1,p=null,u=0,f=null;function y(M,m){M.getRGB($s,Uu(i)),n.buffers.color.setClear($s.r,$s.g,$s.b,m,s)}return{getClearColor:function(){return o},setClearColor:function(M,m=1){o.set(M),h=m,y(o,h)},getClearAlpha:function(){return h},setClearAlpha:function(M){h=M,y(o,h)},render:function(M,m){let x=!1,v=m.isScene===!0?m.background:null;v&&v.isTexture&&(v=(m.backgroundBlurriness>0?t:e).get(v)),v===null?y(o,h):v&&v.isColor&&(y(v,1),x=!0);let g=i.xr.getEnvironmentBlendMode();g==="additive"?n.buffers.color.setClear(0,0,0,1,s):g==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,s),(i.autoClear||x)&&i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil),v&&(v.isCubeTexture||v.mapping===qo)?(c===void 0&&(c=new at(new Hn(1,1,1),new nn({name:"BackgroundCubeMaterial",uniforms:da(di.backgroundCube.uniforms),vertexShader:di.backgroundCube.vertexShader,fragmentShader:di.backgroundCube.fragmentShader,side:Mn,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(w,R,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(c)),c.material.uniforms.envMap.value=v,c.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,c.material.uniforms.backgroundBlurriness.value=m.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=m.backgroundIntensity,c.material.toneMapped=Ft.getTransfer(v.colorSpace)!==kt,p===v&&u===v.version&&f===i.toneMapping||(c.material.needsUpdate=!0,p=v,u=v.version,f=i.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new at(new jn(2,2),new nn({name:"BackgroundMaterial",uniforms:da(di.background.uniforms),vertexShader:di.background.vertexShader,fragmentShader:di.background.fragmentShader,side:Ki,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=m.backgroundIntensity,l.material.toneMapped=Ft.getTransfer(v.colorSpace)!==kt,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),p===v&&u===v.version&&f===i.toneMapping||(l.material.needsUpdate=!0,p=v,u=v.version,f=i.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null))}}}function zp(i,e,t,n){let r=i.getParameter(i.MAX_VERTEX_ATTRIBS),a=n.isWebGL2?null:e.get("OES_vertex_array_object"),s=n.isWebGL2||a!==null,o={},l=f(null),c=l,h=!1;function p(R){return n.isWebGL2?i.bindVertexArray(R):a.bindVertexArrayOES(R)}function u(R){return n.isWebGL2?i.deleteVertexArray(R):a.deleteVertexArrayOES(R)}function f(R){let A=[],O=[],X=[];for(let G=0;G<r;G++)A[G]=0,O[G]=0,X[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:A,enabledAttributes:O,attributeDivisors:X,object:R,attributes:{},index:null}}function y(){let R=c.newAttributes;for(let A=0,O=R.length;A<O;A++)R[A]=0}function M(R){m(R,0)}function m(R,A){let O=c.newAttributes,X=c.enabledAttributes,G=c.attributeDivisors;O[R]=1,X[R]===0&&(i.enableVertexAttribArray(R),X[R]=1),G[R]!==A&&((n.isWebGL2?i:e.get("ANGLE_instanced_arrays"))[n.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](R,A),G[R]=A)}function x(){let R=c.newAttributes,A=c.enabledAttributes;for(let O=0,X=A.length;O<X;O++)A[O]!==R[O]&&(i.disableVertexAttribArray(O),A[O]=0)}function v(R,A,O,X,G,J,ne){ne===!0?i.vertexAttribIPointer(R,A,O,G,J):i.vertexAttribPointer(R,A,O,X,G,J)}function g(){w(),h=!0,c!==l&&(c=l,p(c.object))}function w(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:function(R,A,O,X,G){let J=!1;if(s){let ne=(function(H,K,te){let ye=te.wireframe===!0,Ce=o[H.id];Ce===void 0&&(Ce={},o[H.id]=Ce);let ue=Ce[K.id];ue===void 0&&(ue={},Ce[K.id]=ue);let de=ue[ye];return de===void 0&&(de=f(n.isWebGL2?i.createVertexArray():a.createVertexArrayOES()),ue[ye]=de),de})(X,O,A);c!==ne&&(c=ne,p(c.object)),J=(function(H,K,te,ye){let Ce=c.attributes,ue=K.attributes,de=0,me=te.getAttributes();for(let Q in me)if(me[Q].location>=0){let le=Ce[Q],Pe=ue[Q];if(Pe===void 0&&(Q==="instanceMatrix"&&H.instanceMatrix&&(Pe=H.instanceMatrix),Q==="instanceColor"&&H.instanceColor&&(Pe=H.instanceColor)),le===void 0||le.attribute!==Pe||Pe&&le.data!==Pe.data)return!0;de++}return c.attributesNum!==de||c.index!==ye})(R,X,O,G),J&&(function(H,K,te,ye){let Ce={},ue=K.attributes,de=0,me=te.getAttributes();for(let Q in me)if(me[Q].location>=0){let le=ue[Q];le===void 0&&(Q==="instanceMatrix"&&H.instanceMatrix&&(le=H.instanceMatrix),Q==="instanceColor"&&H.instanceColor&&(le=H.instanceColor));let Pe={};Pe.attribute=le,le&&le.data&&(Pe.data=le.data),Ce[Q]=Pe,de++}c.attributes=Ce,c.attributesNum=de,c.index=ye})(R,X,O,G)}else{let ne=A.wireframe===!0;c.geometry===X.id&&c.program===O.id&&c.wireframe===ne||(c.geometry=X.id,c.program=O.id,c.wireframe=ne,J=!0)}G!==null&&t.update(G,i.ELEMENT_ARRAY_BUFFER),(J||h)&&(h=!1,(function(ne,H,K,te){if(n.isWebGL2===!1&&(ne.isInstancedMesh||te.isInstancedBufferGeometry)&&e.get("ANGLE_instanced_arrays")===null)return;y();let ye=te.attributes,Ce=K.getAttributes(),ue=H.defaultAttributeValues;for(let de in Ce){let me=Ce[de];if(me.location>=0){let Q=ye[de];if(Q===void 0&&(de==="instanceMatrix"&&ne.instanceMatrix&&(Q=ne.instanceMatrix),de==="instanceColor"&&ne.instanceColor&&(Q=ne.instanceColor)),Q!==void 0){let le=Q.normalized,Pe=Q.itemSize,N=t.get(Q);if(N===void 0)continue;let U=N.buffer,W=N.type,ae=N.bytesPerElement,V=n.isWebGL2===!0&&(W===i.INT||W===i.UNSIGNED_INT||Q.gpuType===Su);if(Q.isInterleavedBufferAttribute){let se=Q.data,j=se.stride,Z=Q.offset;if(se.isInstancedInterleavedBuffer){for(let ee=0;ee<me.locationSize;ee++)m(me.location+ee,se.meshPerAttribute);ne.isInstancedMesh!==!0&&te._maxInstanceCount===void 0&&(te._maxInstanceCount=se.meshPerAttribute*se.count)}else for(let ee=0;ee<me.locationSize;ee++)M(me.location+ee);i.bindBuffer(i.ARRAY_BUFFER,U);for(let ee=0;ee<me.locationSize;ee++)v(me.location+ee,Pe/me.locationSize,W,le,j*ae,(Z+Pe/me.locationSize*ee)*ae,V)}else{if(Q.isInstancedBufferAttribute){for(let se=0;se<me.locationSize;se++)m(me.location+se,Q.meshPerAttribute);ne.isInstancedMesh!==!0&&te._maxInstanceCount===void 0&&(te._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let se=0;se<me.locationSize;se++)M(me.location+se);i.bindBuffer(i.ARRAY_BUFFER,U);for(let se=0;se<me.locationSize;se++)v(me.location+se,Pe/me.locationSize,W,le,Pe*ae,Pe/me.locationSize*se*ae,V)}}else if(ue!==void 0){let le=ue[de];if(le!==void 0)switch(le.length){case 2:i.vertexAttrib2fv(me.location,le);break;case 3:i.vertexAttrib3fv(me.location,le);break;case 4:i.vertexAttrib4fv(me.location,le);break;default:i.vertexAttrib1fv(me.location,le)}}}}x()})(R,A,O,X),G!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(G).buffer))},reset:g,resetDefaultState:w,dispose:function(){g();for(let R in o){let A=o[R];for(let O in A){let X=A[O];for(let G in X)u(X[G].object),delete X[G];delete A[O]}delete o[R]}},releaseStatesOfGeometry:function(R){if(o[R.id]===void 0)return;let A=o[R.id];for(let O in A){let X=A[O];for(let G in X)u(X[G].object),delete X[G];delete A[O]}delete o[R.id]},releaseStatesOfProgram:function(R){for(let A in o){let O=o[A];if(O[R.id]===void 0)continue;let X=O[R.id];for(let G in X)u(X[G].object),delete X[G];delete O[R.id]}},initAttributes:y,enableAttribute:M,disableUnusedAttributes:x}}function Hp(i,e,t,n){let r=n.isWebGL2,a;this.setMode=function(s){a=s},this.render=function(s,o){i.drawArrays(a,s,o),t.update(o,a,1)},this.renderInstances=function(s,o,l){if(l===0)return;let c,h;if(r)c=i,h="drawArraysInstanced";else if(c=e.get("ANGLE_instanced_arrays"),h="drawArraysInstancedANGLE",c===null)return void console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");c[h](a,s,o,l),t.update(o,a,l)},this.renderMultiDraw=function(s,o,l){if(l===0)return;let c=e.get("WEBGL_multi_draw");if(c===null)for(let h=0;h<l;h++)this.render(s[h],o[h]);else{c.multiDrawArraysWEBGL(a,s,0,o,0,l);let h=0;for(let p=0;p<l;p++)h+=o[p];t.update(h,a,1)}}}function kp(i,e,t){let n;function r(w){if(w==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";w="mediump"}return w==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let a=typeof WebGL2RenderingContext<"u"&&i.constructor.name==="WebGL2RenderingContext",s=t.precision!==void 0?t.precision:"highp",o=r(s);o!==s&&(console.warn("THREE.WebGLRenderer:",s,"not supported, using",o,"instead."),s=o);let l=a||e.has("WEBGL_draw_buffers"),c=t.logarithmicDepthBuffer===!0,h=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),u=i.getParameter(i.MAX_TEXTURE_SIZE),f=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),y=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),m=i.getParameter(i.MAX_VARYING_VECTORS),x=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),v=p>0,g=a||e.has("OES_texture_float");return{isWebGL2:a,drawBuffers:l,getMaxAnisotropy:function(){if(n!==void 0)return n;if(e.has("EXT_texture_filter_anisotropic")===!0){let w=e.get("EXT_texture_filter_anisotropic");n=i.getParameter(w.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n},getMaxPrecision:r,precision:s,logarithmicDepthBuffer:c,maxTextures:h,maxVertexTextures:p,maxTextureSize:u,maxCubemapSize:f,maxAttributes:y,maxVertexUniforms:M,maxVaryings:m,maxFragmentUniforms:x,vertexTextures:v,floatFragmentTextures:g,floatVertexTextures:v&&g,maxSamples:a?i.getParameter(i.MAX_SAMPLES):0}}function Gp(i){let e=this,t=null,n=0,r=!1,a=!1,s=new Li,o=new St,l={value:null,needsUpdate:!1};function c(h,p,u,f){let y=h!==null?h.length:0,M=null;if(y!==0){if(M=l.value,f!==!0||M===null){let m=u+4*y,x=p.matrixWorldInverse;o.getNormalMatrix(x),(M===null||M.length<m)&&(M=new Float32Array(m));for(let v=0,g=u;v!==y;++v,g+=4)s.copy(h[v]).applyMatrix4(x,o),s.normal.toArray(M,g),M[g+3]=s.constant}l.value=M,l.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,M}this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,p){let u=h.length!==0||p||n!==0||r;return r=p,n=h.length,u},this.beginShadows=function(){a=!0,c(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(h,p){t=c(h,p,0)},this.setState=function(h,p,u){let f=h.clippingPlanes,y=h.clipIntersection,M=h.clipShadows,m=i.get(h);if(!r||f===null||f.length===0||a&&!M)a?c(null):(function(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0})();else{let x=a?0:n,v=4*x,g=m.clippingState||null;l.value=g,g=c(f,p,v,u);for(let w=0;w!==v;++w)g[w]=t[w];m.clippingState=g,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=x}}}function Vp(i){let e=new WeakMap;function t(r,a){return a===rc?r.mapping=ra:a===ac&&(r.mapping=aa),r}function n(r){let a=r.target;a.removeEventListener("dispose",n);let s=e.get(a);s!==void 0&&(e.delete(a),s.dispose())}return{get:function(r){if(r&&r.isTexture){let a=r.mapping;if(a===rc||a===ac){if(e.has(r))return t(e.get(r).texture,r.mapping);{let s=r.image;if(s&&s.height>0){let o=new fc(s.height/2);return o.fromEquirectangularTexture(i,r),e.set(r,o),r.addEventListener("dispose",n),t(o.texture,r.mapping)}return null}}}return r},dispose:function(){e=new WeakMap}}}var pa=class extends rs{constructor(e=-1,t=1,n=1,r=-1,a=.1,s=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=a,this.far=s,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,a,s){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=a,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,a=n-e,s=n+e,o=r+t,l=r-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=c*this.view.offsetX,s=a+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(a,s,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Ld=[.125,.215,.35,.446,.526,.582],Wa=20,Gl=new pa,Id=new Ye,Vl=null,Wl=0,Xl=0,dr=(1+Math.sqrt(5))/2,Yr=1/dr,Ud=[new I(1,1,1),new I(-1,1,1),new I(1,1,-1),new I(-1,1,-1),new I(0,dr,Yr),new I(0,dr,-Yr),new I(Yr,0,dr),new I(-Yr,0,dr),new I(dr,Yr,0),new I(-dr,Yr,0)],fa=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,r=100){Vl=this._renderer.getRenderTarget(),Wl=this._renderer.getActiveCubeFace(),Xl=this._renderer.getActiveMipmapLevel(),this._setSize(256);let a=this._allocateTargets();return a.depthBuffer=!0,this._sceneToCubeUV(e,n,r,a),t>0&&this._blur(a,0,0,t),this._applyPMREM(a),this._cleanup(a),a}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Od(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Nd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Vl,Wl,Xl),e.scissorTest=!1,eo(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===ra||e.mapping===aa?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Vl=this._renderer.getRenderTarget(),Wl=this._renderer.getActiveCubeFace(),Xl=this._renderer.getActiveMipmapLevel();let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Fn,minFilter:Fn,generateMipmaps:!1,type:$n,format:ui,colorSpace:Ui,depthBuffer:!1},r=Dd(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Dd(e,t,n);let{_lodMax:a}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=(function(s){let o=[],l=[],c=[],h=s,p=s-4+1+Ld.length;for(let u=0;u<p;u++){let f=Math.pow(2,h);l.push(f);let y=1/f;u>s-4?y=Ld[u-s+4-1]:u===0&&(y=0),c.push(y);let M=1/(f-2),m=-M,x=1+M,v=[m,m,x,m,x,x,m,m,x,x,m,x],g=6,w=6,R=3,A=2,O=1,X=new Float32Array(R*w*g),G=new Float32Array(A*w*g),J=new Float32Array(O*w*g);for(let H=0;H<g;H++){let K=H%3*2/3-1,te=H>2?0:-1,ye=[K,te,0,K+2/3,te,0,K+2/3,te+1,0,K,te,0,K+2/3,te+1,0,K,te+1,0];X.set(ye,R*w*H),G.set(v,A*w*H);let Ce=[H,H,H,H,H,H];J.set(Ce,O*w*H)}let ne=new Mt;ne.setAttribute("position",new _t(X,R)),ne.setAttribute("uv",new _t(G,A)),ne.setAttribute("faceIndex",new _t(J,O)),o.push(ne),h>4&&h--}return{lodPlanes:o,sizeLods:l,sigmas:c}})(a)),this._blurMaterial=(function(s,o,l){let c=new Float32Array(Wa),h=new I(0,1,0);return new nn({name:"SphericalGaussianBlur",defines:{n:Wa,CUBEUV_TEXEL_WIDTH:1/o,CUBEUV_TEXEL_HEIGHT:1/l,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:c},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:h}},vertexShader:ch(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})})(a,e,t)}return r}_compileMaterial(e){let t=new at(this._lodPlanes[0],e);this._renderer.compile(t,Gl)}_sceneToCubeUV(e,t,n,r){let a=new pn(90,1,t,n),s=[1,-1,1,1,1,1],o=[1,1,1,-1,-1,-1],l=this._renderer,c=l.autoClear,h=l.toneMapping;l.getClearColor(Id),l.toneMapping=Zi,l.autoClear=!1;let p=new $t({name:"PMREM.Background",side:Mn,depthWrite:!1,depthTest:!1}),u=new at(new Hn,p),f=!1,y=e.background;y?y.isColor&&(p.color.copy(y),e.background=null,f=!0):(p.color.copy(Id),f=!0);for(let M=0;M<6;M++){let m=M%3;m===0?(a.up.set(0,s[M],0),a.lookAt(o[M],0,0)):m===1?(a.up.set(0,0,s[M]),a.lookAt(0,o[M],0)):(a.up.set(0,s[M],0),a.lookAt(0,0,o[M]));let x=this._cubeSize;eo(r,m*x,M>2?x:0,x,x),l.setRenderTarget(r),f&&l.render(u,a),l.render(e,a)}u.geometry.dispose(),u.material.dispose(),l.toneMapping=h,l.autoClear=c,e.background=y}_textureToCubeUV(e,t){let n=this._renderer,r=e.mapping===ra||e.mapping===aa;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Od()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Nd());let a=r?this._cubemapMaterial:this._equirectMaterial,s=new at(this._lodPlanes[0],a);a.uniforms.envMap.value=e;let o=this._cubeSize;eo(t,0,0,3*o,2*o),n.setRenderTarget(t),n.render(s,Gl)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;for(let r=1;r<this._lodPlanes.length;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),s=Ud[(r-1)%Ud.length];this._blur(e,r-1,r,a,s)}t.autoClear=n}_blur(e,t,n,r,a){let s=this._pingPongRenderTarget;this._halfBlur(e,s,t,n,r,"latitudinal",a),this._halfBlur(s,e,n,n,r,"longitudinal",a)}_halfBlur(e,t,n,r,a,s,o){let l=this._renderer,c=this._blurMaterial;s!=="latitudinal"&&s!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=new at(this._lodPlanes[r],c),p=c.uniforms,u=this._sizeLods[n]-1,f=isFinite(a)?Math.PI/(2*u):2*Math.PI/39,y=a/f,M=isFinite(a)?1+Math.floor(3*y):Wa;M>Wa&&console.warn(`sigmaRadians, ${a}, is too large and will clip, as it requested ${M} samples when the maximum is set to 20`);let m=[],x=0;for(let w=0;w<Wa;++w){let R=w/y,A=Math.exp(-R*R/2);m.push(A),w===0?x+=A:w<M&&(x+=2*A)}for(let w=0;w<m.length;w++)m[w]=m[w]/x;p.envMap.value=e.texture,p.samples.value=M,p.weights.value=m,p.latitudinal.value=s==="latitudinal",o&&(p.poleAxis.value=o);let{_lodMax:v}=this;p.dTheta.value=f,p.mipInt.value=v-n;let g=this._sizeLods[r];eo(t,3*g*(r>v-4?r-v+4:0),4*(this._cubeSize-g),3*g,2*g),l.setRenderTarget(t),l.render(h,Gl)}};function Dd(i,e,t){let n=new wn(i,e,t);return n.texture.mapping=qo,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function eo(i,e,t,n,r){i.viewport.set(e,t,n,r),i.scissor.set(e,t,n,r)}function Nd(){return new nn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:ch(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}function Od(){return new nn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:ch(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function ch(){return`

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
	`}function Wp(i){let e=new WeakMap,t=null;function n(r){let a=r.target;a.removeEventListener("dispose",n);let s=e.get(a);s!==void 0&&(e.delete(a),s.dispose())}return{get:function(r){if(r&&r.isTexture){let a=r.mapping,s=a===rc||a===ac,o=a===ra||a===aa;if(s||o){if(r.isRenderTargetTexture&&r.needsPMREMUpdate===!0){r.needsPMREMUpdate=!1;let l=e.get(r);return t===null&&(t=new fa(i)),l=s?t.fromEquirectangular(r,l):t.fromCubemap(r,l),e.set(r,l),l.texture}if(e.has(r))return e.get(r).texture;{let l=r.image;if(s&&l&&l.height>0||o&&l&&(function(c){let h=0,p=6;for(let u=0;u<p;u++)c[u]!==void 0&&h++;return h===p})(l)){t===null&&(t=new fa(i));let c=s?t.fromEquirectangular(r):t.fromCubemap(r);return e.set(r,c),r.addEventListener("dispose",n),c.texture}return null}}}return r},dispose:function(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}}}function Xp(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let r;switch(n){case"WEBGL_depth_texture":r=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=i.getExtension(n)}return e[n]=r,r}return{has:function(n){return t(n)!==null},init:function(n){n.isWebGL2?(t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance")):(t("WEBGL_depth_texture"),t("OES_texture_float"),t("OES_texture_half_float"),t("OES_texture_half_float_linear"),t("OES_standard_derivatives"),t("OES_element_index_uint"),t("OES_vertex_array_object"),t("ANGLE_instanced_arrays")),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture")},get:function(n){let r=t(n);return r===null&&console.warn("THREE.WebGLRenderer: "+n+" extension not supported."),r}}}function jp(i,e,t,n){let r={},a=new WeakMap;function s(l){let c=l.target;c.index!==null&&e.remove(c.index);for(let p in c.attributes)e.remove(c.attributes[p]);for(let p in c.morphAttributes){let u=c.morphAttributes[p];for(let f=0,y=u.length;f<y;f++)e.remove(u[f])}c.removeEventListener("dispose",s),delete r[c.id];let h=a.get(c);h&&(e.remove(h),a.delete(c)),n.releaseStatesOfGeometry(c),c.isInstancedBufferGeometry===!0&&delete c._maxInstanceCount,t.memory.geometries--}function o(l){let c=[],h=l.index,p=l.attributes.position,u=0;if(h!==null){let M=h.array;u=h.version;for(let m=0,x=M.length;m<x;m+=3){let v=M[m+0],g=M[m+1],w=M[m+2];c.push(v,g,g,w,w,v)}}else{if(p===void 0)return;{let M=p.array;u=p.version;for(let m=0,x=M.length/3-1;m<x;m+=3){let v=m+0,g=m+1,w=m+2;c.push(v,g,g,w,w,v)}}}let f=new(Lu(c)?Po:Co)(c,1);f.version=u;let y=a.get(l);y&&e.remove(y),a.set(l,f)}return{get:function(l,c){return r[c.id]===!0||(c.addEventListener("dispose",s),r[c.id]=!0,t.memory.geometries++),c},update:function(l){let c=l.attributes;for(let p in c)e.update(c[p],i.ARRAY_BUFFER);let h=l.morphAttributes;for(let p in h){let u=h[p];for(let f=0,y=u.length;f<y;f++)e.update(u[f],i.ARRAY_BUFFER)}},getWireframeAttribute:function(l){let c=a.get(l);if(c){let h=l.index;h!==null&&c.version<h.version&&o(l)}else o(l);return a.get(l)}}}function Yp(i,e,t,n){let r=n.isWebGL2,a,s,o;this.setMode=function(l){a=l},this.setIndex=function(l){s=l.type,o=l.bytesPerElement},this.render=function(l,c){i.drawElements(a,c,s,l*o),t.update(c,a,1)},this.renderInstances=function(l,c,h){if(h===0)return;let p,u;if(r)p=i,u="drawElementsInstanced";else if(p=e.get("ANGLE_instanced_arrays"),u="drawElementsInstancedANGLE",p===null)return void console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");p[u](a,c,s,l*o,h),t.update(c,a,h)},this.renderMultiDraw=function(l,c,h){if(h===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let u=0;u<h;u++)this.render(l[u]/o,c[u]);else{p.multiDrawElementsWEBGL(a,c,0,s,l,0,h);let u=0;for(let f=0;f<h;f++)u+=c[f];t.update(u,a,1)}}}function qp(i){let e={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:{geometries:0,textures:0},render:e,programs:null,autoReset:!0,reset:function(){e.calls=0,e.triangles=0,e.points=0,e.lines=0},update:function(t,n,r){switch(e.calls++,n){case i.TRIANGLES:e.triangles+=r*(t/3);break;case i.LINES:e.lines+=r*(t/2);break;case i.LINE_STRIP:e.lines+=r*(t-1);break;case i.LINE_LOOP:e.lines+=r*t;break;case i.POINTS:e.points+=r*t;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",n)}}}}function Zp(i,e){return i[0]-e[0]}function Jp(i,e){return Math.abs(e[1])-Math.abs(i[1])}function Kp(i,e,t){let n={},r=new Float32Array(8),a=new WeakMap,s=new Ot,o=[];for(let l=0;l<8;l++)o[l]=[l,0];return{update:function(l,c,h){let p=l.morphTargetInfluences;if(e.isWebGL2===!0){let u=c.morphAttributes.position||c.morphAttributes.normal||c.morphAttributes.color,f=u!==void 0?u.length:0,y=a.get(c);if(y===void 0||y.count!==f){let K=function(){ne.dispose(),a.delete(c),c.removeEventListener("dispose",K)};y!==void 0&&y.texture.dispose();let x=c.morphAttributes.position!==void 0,v=c.morphAttributes.normal!==void 0,g=c.morphAttributes.color!==void 0,w=c.morphAttributes.position||[],R=c.morphAttributes.normal||[],A=c.morphAttributes.color||[],O=0;x===!0&&(O=1),v===!0&&(O=2),g===!0&&(O=3);let X=c.attributes.position.count*O,G=1;X>e.maxTextureSize&&(G=Math.ceil(X/e.maxTextureSize),X=e.maxTextureSize);let J=new Float32Array(X*G*4*f),ne=new wo(J,X,G,f);ne.type=Yi,ne.needsUpdate=!0;let H=4*O;for(let te=0;te<f;te++){let ye=w[te],Ce=R[te],ue=A[te],de=X*G*4*te;for(let me=0;me<ye.count;me++){let Q=me*H;x===!0&&(s.fromBufferAttribute(ye,me),J[de+Q+0]=s.x,J[de+Q+1]=s.y,J[de+Q+2]=s.z,J[de+Q+3]=0),v===!0&&(s.fromBufferAttribute(Ce,me),J[de+Q+4]=s.x,J[de+Q+5]=s.y,J[de+Q+6]=s.z,J[de+Q+7]=0),g===!0&&(s.fromBufferAttribute(ue,me),J[de+Q+8]=s.x,J[de+Q+9]=s.y,J[de+Q+10]=s.z,J[de+Q+11]=ue.itemSize===4?s.w:1)}}y={count:f,texture:ne,size:new be(X,G)},a.set(c,y),c.addEventListener("dispose",K)}let M=0;for(let x=0;x<p.length;x++)M+=p[x];let m=c.morphTargetsRelative?1:1-M;h.getUniforms().setValue(i,"morphTargetBaseInfluence",m),h.getUniforms().setValue(i,"morphTargetInfluences",p),h.getUniforms().setValue(i,"morphTargetsTexture",y.texture,t),h.getUniforms().setValue(i,"morphTargetsTextureSize",y.size)}else{let u=p===void 0?0:p.length,f=n[c.id];if(f===void 0||f.length!==u){f=[];for(let v=0;v<u;v++)f[v]=[v,0];n[c.id]=f}for(let v=0;v<u;v++){let g=f[v];g[0]=v,g[1]=p[v]}f.sort(Jp);for(let v=0;v<8;v++)v<u&&f[v][1]?(o[v][0]=f[v][0],o[v][1]=f[v][1]):(o[v][0]=Number.MAX_SAFE_INTEGER,o[v][1]=0);o.sort(Zp);let y=c.morphAttributes.position,M=c.morphAttributes.normal,m=0;for(let v=0;v<8;v++){let g=o[v],w=g[0],R=g[1];w!==Number.MAX_SAFE_INTEGER&&R?(y&&c.getAttribute("morphTarget"+v)!==y[w]&&c.setAttribute("morphTarget"+v,y[w]),M&&c.getAttribute("morphNormal"+v)!==M[w]&&c.setAttribute("morphNormal"+v,M[w]),r[v]=R,m+=R):(y&&c.hasAttribute("morphTarget"+v)===!0&&c.deleteAttribute("morphTarget"+v),M&&c.hasAttribute("morphNormal"+v)===!0&&c.deleteAttribute("morphNormal"+v),r[v]=0)}let x=c.morphTargetsRelative?1:1-m;h.getUniforms().setValue(i,"morphTargetBaseInfluence",x),h.getUniforms().setValue(i,"morphTargetInfluences",r)}}}}function Qp(i,e,t,n){let r=new WeakMap;function a(s){let o=s.target;o.removeEventListener("dispose",a),t.remove(o.instanceMatrix),o.instanceColor!==null&&t.remove(o.instanceColor)}return{update:function(s){let o=n.render.frame,l=s.geometry,c=e.get(s,l);if(r.get(c)!==o&&(e.update(c),r.set(c,o)),s.isInstancedMesh&&(s.hasEventListener("dispose",a)===!1&&s.addEventListener("dispose",a),r.get(s)!==o&&(t.update(s.instanceMatrix,i.ARRAY_BUFFER),s.instanceColor!==null&&t.update(s.instanceColor,i.ARRAY_BUFFER),r.set(s,o))),s.isSkinnedMesh){let h=s.skeleton;r.get(h)!==o&&(h.update(),r.set(h,o))}return c},dispose:function(){r=new WeakMap}}}var Io=class extends Cn{constructor(e,t,n,r,a,s,o,l,c,h){if((h=h!==void 0?h:vr)!==vr&&h!==oa)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===vr&&(n=ji),n===void 0&&h===oa&&(n=gr),super(null,r,a,s,o,l,h,n,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:Tn,this.minFilter=l!==void 0?l:Tn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Nu=new Cn,Ou=new Io(1,1);Ou.compareFunction=515;var Bu=new wo,Fu=new uc,zu=new Lo,Bd=[],Fd=[],zd=new Float32Array(16),Hd=new Float32Array(9),kd=new Float32Array(4);function Ea(i,e,t){let n=i[0];if(n<=0||n>0)return i;let r=e*t,a=Bd[r];if(a===void 0&&(a=new Float32Array(r),Bd[r]=a),e!==0){n.toArray(a,0);for(let s=1,o=0;s!==e;++s)o+=t,i[s].toArray(a,o)}return a}function on(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function ln(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Jo(i,e){let t=Fd[e];t===void 0&&(t=new Int32Array(e),Fd[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function $p(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function ef(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(on(t,e))return;i.uniform2fv(this.addr,e),ln(t,e)}}function tf(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)t[0]===e.r&&t[1]===e.g&&t[2]===e.b||(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(on(t,e))return;i.uniform3fv(this.addr,e),ln(t,e)}}function nf(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(on(t,e))return;i.uniform4fv(this.addr,e),ln(t,e)}}function rf(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(on(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),ln(t,e)}else{if(on(t,n))return;kd.set(n),i.uniformMatrix2fv(this.addr,!1,kd),ln(t,n)}}function af(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(on(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),ln(t,e)}else{if(on(t,n))return;Hd.set(n),i.uniformMatrix3fv(this.addr,!1,Hd),ln(t,n)}}function sf(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(on(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),ln(t,e)}else{if(on(t,n))return;zd.set(n),i.uniformMatrix4fv(this.addr,!1,zd),ln(t,n)}}function of(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function lf(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(on(t,e))return;i.uniform2iv(this.addr,e),ln(t,e)}}function cf(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(on(t,e))return;i.uniform3iv(this.addr,e),ln(t,e)}}function hf(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(on(t,e))return;i.uniform4iv(this.addr,e),ln(t,e)}}function df(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function uf(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(on(t,e))return;i.uniform2uiv(this.addr,e),ln(t,e)}}function pf(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(on(t,e))return;i.uniform3uiv(this.addr,e),ln(t,e)}}function ff(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(on(t,e))return;i.uniform4uiv(this.addr,e),ln(t,e)}}function mf(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let a=this.type===i.SAMPLER_2D_SHADOW?Ou:Nu;t.setTexture2D(e||a,r)}function gf(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture3D(e||Fu,r)}function vf(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTextureCube(e||zu,r)}function yf(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture2DArray(e||Bu,r)}function _f(i,e){i.uniform1fv(this.addr,e)}function Mf(i,e){let t=Ea(e,this.size,2);i.uniform2fv(this.addr,t)}function xf(i,e){let t=Ea(e,this.size,3);i.uniform3fv(this.addr,t)}function bf(i,e){let t=Ea(e,this.size,4);i.uniform4fv(this.addr,t)}function Sf(i,e){let t=Ea(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Ef(i,e){let t=Ea(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Tf(i,e){let t=Ea(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function wf(i,e){i.uniform1iv(this.addr,e)}function Af(i,e){i.uniform2iv(this.addr,e)}function Rf(i,e){i.uniform3iv(this.addr,e)}function Cf(i,e){i.uniform4iv(this.addr,e)}function Pf(i,e){i.uniform1uiv(this.addr,e)}function Lf(i,e){i.uniform2uiv(this.addr,e)}function If(i,e){i.uniform3uiv(this.addr,e)}function Uf(i,e){i.uniform4uiv(this.addr,e)}function Df(i,e,t){let n=this.cache,r=e.length,a=Jo(t,r);on(n,a)||(i.uniform1iv(this.addr,a),ln(n,a));for(let s=0;s!==r;++s)t.setTexture2D(e[s]||Nu,a[s])}function Nf(i,e,t){let n=this.cache,r=e.length,a=Jo(t,r);on(n,a)||(i.uniform1iv(this.addr,a),ln(n,a));for(let s=0;s!==r;++s)t.setTexture3D(e[s]||Fu,a[s])}function Of(i,e,t){let n=this.cache,r=e.length,a=Jo(t,r);on(n,a)||(i.uniform1iv(this.addr,a),ln(n,a));for(let s=0;s!==r;++s)t.setTextureCube(e[s]||zu,a[s])}function Bf(i,e,t){let n=this.cache,r=e.length,a=Jo(t,r);on(n,a)||(i.uniform1iv(this.addr,a),ln(n,a));for(let s=0;s!==r;++s)t.setTexture2DArray(e[s]||Bu,a[s])}var mc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=(function(r){switch(r){case 5126:return $p;case 35664:return ef;case 35665:return tf;case 35666:return nf;case 35674:return rf;case 35675:return af;case 35676:return sf;case 5124:case 35670:return of;case 35667:case 35671:return lf;case 35668:case 35672:return cf;case 35669:case 35673:return hf;case 5125:return df;case 36294:return uf;case 36295:return pf;case 36296:return ff;case 35678:case 36198:case 36298:case 36306:case 35682:return mf;case 35679:case 36299:case 36307:return gf;case 35680:case 36300:case 36308:case 36293:return vf;case 36289:case 36303:case 36311:case 36292:return yf}})(t.type)}},gc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=(function(r){switch(r){case 5126:return _f;case 35664:return Mf;case 35665:return xf;case 35666:return bf;case 35674:return Sf;case 35675:return Ef;case 35676:return Tf;case 5124:case 35670:return wf;case 35667:case 35671:return Af;case 35668:case 35672:return Rf;case 35669:case 35673:return Cf;case 5125:return Pf;case 36294:return Lf;case 36295:return If;case 36296:return Uf;case 35678:case 36198:case 36298:case 36306:case 35682:return Df;case 35679:case 36299:case 36307:return Nf;case 35680:case 36300:case 36308:case 36293:return Of;case 36289:case 36303:case 36311:case 36292:return Bf}})(t.type)}},vc=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let a=0,s=r.length;a!==s;++a){let o=r[a];o.setValue(e,t[o.id],n)}}},jl=/(\w+)(\])?(\[|\.)?/g;function Gd(i,e){i.seq.push(e),i.map[e.id]=e}function Ff(i,e,t){let n=i.name,r=n.length;for(jl.lastIndex=0;;){let a=jl.exec(n),s=jl.lastIndex,o=a[1],l=a[2]==="]",c=a[3];if(l&&(o|=0),c===void 0||c==="["&&s+2===r){Gd(t,c===void 0?new mc(o,i,e):new gc(o,i,e));break}{let h=t.map[o];h===void 0&&(h=new vc(o),Gd(t,h)),t=h}}}var ia=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let a=e.getActiveUniform(t,r);Ff(a,e.getUniformLocation(t,a.name),this)}}setValue(e,t,n,r){let a=this.map[t];a!==void 0&&a.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let a=0,s=t.length;a!==s;++a){let o=t[a],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,a=e.length;r!==a;++r){let s=e[r];s.id in t&&n.push(s)}return n}};function Vd(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var zf=37297,Hf=0;function Wd(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=i.getShaderInfoLog(e).trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let s=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+(function(o,l){let c=o.split(`
`),h=[],p=Math.max(l-6,0),u=Math.min(l+6,c.length);for(let f=p;f<u;f++){let y=f+1;h.push(`${y===l?">":" "} ${y}: ${c[f]}`)}return h.join(`
`)})(i.getShaderSource(e),s)}return r}function kf(i,e){let t=(function(n){let r=Ft.getPrimaries(Ft.workingColorSpace),a=Ft.getPrimaries(n),s;switch(r===a?s="":r===Mo&&a===_o?s="LinearDisplayP3ToLinearSRGB":r===_o&&a===Mo&&(s="LinearSRGBToLinearDisplayP3"),n){case Ui:case Zo:return[s,"LinearTransferOETF"];case Vt:case lh:return[s,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",n),[s,"LinearTransferOETF"]}})(e);return`vec4 ${i}( vec4 value ) { return ${t[0]}( ${t[1]}( value ) ); }`}function Gf(i,e){let t;switch(e){case fp:t="Linear";break;case sh:t="Reinhard";break;case mp:t="OptimizedCineon";break;case gp:t="ACESFilmic";break;case yp:t="AgX";break;case vp:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function qr(i){return i!==""}function Xd(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function jd(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Vf=/^[ \t]*#include +<([\w\d./]+)>/gm;function yc(i){return i.replace(Vf,Xf)}var Wf=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function Xf(i,e){let t=pt[e];if(t===void 0){let n=Wf.get(e);if(n===void 0)throw new Error("Can not resolve #include <"+e+">");t=pt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n)}return yc(t)}var jf=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Yd(i){return i.replace(jf,Yf)}function Yf(i,e,t,n){let r="";for(let a=parseInt(e);a<parseInt(t);a++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return r}function qd(i){let e="precision "+i.precision+` float;
precision `+i.precision+" int;";return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function qf(i,e,t,n){let r=i.getContext(),a=t.defines,s=t.vertexShader,o=t.fragmentShader,l=(function(H){let K="SHADOWMAP_TYPE_BASIC";return H.shadowMapType===_u?K="SHADOWMAP_TYPE_PCF":H.shadowMapType===dp?K="SHADOWMAP_TYPE_PCF_SOFT":H.shadowMapType===Pi&&(K="SHADOWMAP_TYPE_VSM"),K})(t),c=(function(H){let K="ENVMAP_TYPE_CUBE";if(H.envMap)switch(H.envMapMode){case ra:case aa:K="ENVMAP_TYPE_CUBE";break;case qo:K="ENVMAP_TYPE_CUBE_UV"}return K})(t),h=(function(H){let K="ENVMAP_MODE_REFLECTION";return H.envMap&&H.envMapMode===aa&&(K="ENVMAP_MODE_REFRACTION"),K})(t),p=(function(H){let K="ENVMAP_BLENDING_NONE";if(H.envMap)switch(H.combine){case xu:K="ENVMAP_BLENDING_MULTIPLY";break;case up:K="ENVMAP_BLENDING_MIX";break;case pp:K="ENVMAP_BLENDING_ADD"}return K})(t),u=(function(H){let K=H.envMapCubeUVHeight;if(K===null)return null;let te=Math.log2(K)-2,ye=1/K;return{texelWidth:1/(3*Math.max(Math.pow(2,te),112)),texelHeight:ye,maxMip:te}})(t),f=t.isWebGL2?"":(function(H){return[H.extensionDerivatives||H.envMapCubeUVHeight||H.bumpMap||H.normalMapTangentSpace||H.clearcoatNormalMap||H.flatShading||H.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(H.extensionFragDepth||H.logarithmicDepthBuffer)&&H.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",H.extensionDrawBuffers&&H.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(H.extensionShaderTextureLOD||H.envMap||H.transmission)&&H.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(qr).join(`
`)})(t),y=(function(H){return[H.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":""].filter(qr).join(`
`)})(t),M=(function(H){let K=[];for(let te in H){let ye=H[te];ye!==!1&&K.push("#define "+te+" "+ye)}return K.join(`
`)})(a),m=r.createProgram(),x,v,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,M].filter(qr).join(`
`),x.length>0&&(x+=`
`),v=[f,"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,M].filter(qr).join(`
`),v.length>0&&(v+=`
`)):(x=[qd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,M,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors&&t.isWebGL2?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(qr).join(`
`),v=[f,qd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,M,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+p:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Zi?"#define TONE_MAPPING":"",t.toneMapping!==Zi?pt.tonemapping_pars_fragment:"",t.toneMapping!==Zi?Gf("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",pt.colorspace_pars_fragment,kf("linearToOutputTexel",t.outputColorSpace),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(qr).join(`
`)),s=yc(s),s=Xd(s,t),s=jd(s,t),o=yc(o),o=Xd(o,t),o=jd(o,t),s=Yd(s),o=Yd(o),t.isWebGL2&&t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,x=[y,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,v=["precision mediump sampler2DArray;","#define varying in",t.glslVersion===pd?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===pd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+v);let w=g+x+s,R=g+v+o,A=Vd(r,r.VERTEX_SHADER,w),O=Vd(r,r.FRAGMENT_SHADER,R);function X(H){if(i.debug.checkShaderErrors){let K=r.getProgramInfoLog(m).trim(),te=r.getShaderInfoLog(A).trim(),ye=r.getShaderInfoLog(O).trim(),Ce=!0,ue=!0;if(r.getProgramParameter(m,r.LINK_STATUS)===!1)if(Ce=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,m,A,O);else{let de=Wd(r,A,"vertex"),me=Wd(r,O,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(m,r.VALIDATE_STATUS)+`

Program Info Log: `+K+`
`+de+`
`+me)}else K!==""?console.warn("THREE.WebGLProgram: Program Info Log:",K):te!==""&&ye!==""||(ue=!1);ue&&(H.diagnostics={runnable:Ce,programLog:K,vertexShader:{log:te,prefix:x},fragmentShader:{log:ye,prefix:v}})}r.deleteShader(A),r.deleteShader(O),G=new ia(r,m),J=(function(K,te){let ye={},Ce=K.getProgramParameter(te,K.ACTIVE_ATTRIBUTES);for(let ue=0;ue<Ce;ue++){let de=K.getActiveAttrib(te,ue),me=de.name,Q=1;de.type===K.FLOAT_MAT2&&(Q=2),de.type===K.FLOAT_MAT3&&(Q=3),de.type===K.FLOAT_MAT4&&(Q=4),ye[me]={type:de.type,location:K.getAttribLocation(te,me),locationSize:Q}}return ye})(r,m)}let G,J;r.attachShader(m,A),r.attachShader(m,O),t.index0AttributeName!==void 0?r.bindAttribLocation(m,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(m,0,"position"),r.linkProgram(m),this.getUniforms=function(){return G===void 0&&X(this),G},this.getAttributes=function(){return J===void 0&&X(this),J};let ne=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return ne===!1&&(ne=r.getProgramParameter(m,zf)),ne},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Hf++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=A,this.fragmentShader=O,this}var Zf=0,_c=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,r=this._getShaderStage(t),a=this._getShaderStage(n),s=this._getShaderCacheForMaterial(e);return s.has(r)===!1&&(s.add(r),r.usedTimes++),s.has(a)===!1&&(s.add(a),a.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Mc(e),t.set(e,n)),n}},Mc=class{constructor(e){this.id=Zf++,this.code=e,this.usedTimes=0}};function Jf(i,e,t,n,r,a,s){let o=new Ro,l=new _c,c=[],h=r.isWebGL2,p=r.logarithmicDepthBuffer,u=r.vertexTextures,f=r.precision,y={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function M(m){return m===0?"uv":`uv${m}`}return{getParameters:function(m,x,v,g,w){let R=g.fog,A=w.geometry,O=m.isMeshStandardMaterial?g.environment:null,X=(m.isMeshStandardMaterial?t:e).get(m.envMap||O),G=X&&X.mapping===qo?X.image.height:null,J=y[m.type];m.precision!==null&&(f=r.getMaxPrecision(m.precision),f!==m.precision&&console.warn("THREE.WebGLProgram.getParameters:",m.precision,"not supported, using",f,"instead."));let ne=A.morphAttributes.position||A.morphAttributes.normal||A.morphAttributes.color,H=ne!==void 0?ne.length:0,K,te,ye,Ce,ue=0;if(A.morphAttributes.position!==void 0&&(ue=1),A.morphAttributes.normal!==void 0&&(ue=2),A.morphAttributes.color!==void 0&&(ue=3),J){let an=di[J];K=an.vertexShader,te=an.fragmentShader}else K=m.vertexShader,te=m.fragmentShader,l.update(m),ye=l.getVertexShaderID(m),Ce=l.getFragmentShaderID(m);let de=i.getRenderTarget(),me=w.isInstancedMesh===!0,Q=w.isBatchedMesh===!0,le=!!m.map,Pe=!!m.matcap,N=!!X,U=!!m.aoMap,W=!!m.lightMap,ae=!!m.bumpMap,V=!!m.normalMap,se=!!m.displacementMap,j=!!m.emissiveMap,Z=!!m.metalnessMap,ee=!!m.roughnessMap,pe=m.anisotropy>0,ge=m.clearcoat>0,C=m.iridescence>0,fe=m.sheen>0,$=m.transmission>0,ie=pe&&!!m.anisotropyMap,xe=ge&&!!m.clearcoatMap,Ie=ge&&!!m.clearcoatNormalMap,Ue=ge&&!!m.clearcoatRoughnessMap,Ge=C&&!!m.iridescenceMap,Ke=C&&!!m.iridescenceThicknessMap,We=fe&&!!m.sheenColorMap,qe=fe&&!!m.sheenRoughnessMap,lt=!!m.specularMap,Zt=!!m.specularColorMap,Qe=!!m.specularIntensityMap,Et=$&&!!m.transmissionMap,mt=$&&!!m.thicknessMap,Er=!!m.gradientMap,ai=!!m.alphaMap,vi=m.alphaTest>0,An=!!m.alphaHash,fn=!!m.extensions,He=!!A.attributes.uv1,he=!!A.attributes.uv2,Ni=!!A.attributes.uv3,er=Zi;return m.toneMapped&&(de!==null&&de.isXRRenderTarget!==!0||(er=i.toneMapping)),{isWebGL2:h,shaderID:J,shaderType:m.type,shaderName:m.name,vertexShader:K,fragmentShader:te,defines:m.defines,customVertexShaderID:ye,customFragmentShaderID:Ce,isRawShaderMaterial:m.isRawShaderMaterial===!0,glslVersion:m.glslVersion,precision:f,batching:Q,instancing:me,instancingColor:me&&w.instanceColor!==null,supportsVertexTextures:u,outputColorSpace:de===null?i.outputColorSpace:de.isXRRenderTarget===!0?de.texture.colorSpace:Ui,map:le,matcap:Pe,envMap:N,envMapMode:N&&X.mapping,envMapCubeUVHeight:G,aoMap:U,lightMap:W,bumpMap:ae,normalMap:V,displacementMap:u&&se,emissiveMap:j,normalMapObjectSpace:V&&m.normalMapType===1,normalMapTangentSpace:V&&m.normalMapType===0,metalnessMap:Z,roughnessMap:ee,anisotropy:pe,anisotropyMap:ie,clearcoat:ge,clearcoatMap:xe,clearcoatNormalMap:Ie,clearcoatRoughnessMap:Ue,iridescence:C,iridescenceMap:Ge,iridescenceThicknessMap:Ke,sheen:fe,sheenColorMap:We,sheenRoughnessMap:qe,specularMap:lt,specularColorMap:Zt,specularIntensityMap:Qe,transmission:$,transmissionMap:Et,thicknessMap:mt,gradientMap:Er,opaque:m.transparent===!1&&m.blending===1,alphaMap:ai,alphaTest:vi,alphaHash:An,combine:m.combine,mapUv:le&&M(m.map.channel),aoMapUv:U&&M(m.aoMap.channel),lightMapUv:W&&M(m.lightMap.channel),bumpMapUv:ae&&M(m.bumpMap.channel),normalMapUv:V&&M(m.normalMap.channel),displacementMapUv:se&&M(m.displacementMap.channel),emissiveMapUv:j&&M(m.emissiveMap.channel),metalnessMapUv:Z&&M(m.metalnessMap.channel),roughnessMapUv:ee&&M(m.roughnessMap.channel),anisotropyMapUv:ie&&M(m.anisotropyMap.channel),clearcoatMapUv:xe&&M(m.clearcoatMap.channel),clearcoatNormalMapUv:Ie&&M(m.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ue&&M(m.clearcoatRoughnessMap.channel),iridescenceMapUv:Ge&&M(m.iridescenceMap.channel),iridescenceThicknessMapUv:Ke&&M(m.iridescenceThicknessMap.channel),sheenColorMapUv:We&&M(m.sheenColorMap.channel),sheenRoughnessMapUv:qe&&M(m.sheenRoughnessMap.channel),specularMapUv:lt&&M(m.specularMap.channel),specularColorMapUv:Zt&&M(m.specularColorMap.channel),specularIntensityMapUv:Qe&&M(m.specularIntensityMap.channel),transmissionMapUv:Et&&M(m.transmissionMap.channel),thicknessMapUv:mt&&M(m.thicknessMap.channel),alphaMapUv:ai&&M(m.alphaMap.channel),vertexTangents:!!A.attributes.tangent&&(V||pe),vertexColors:m.vertexColors,vertexAlphas:m.vertexColors===!0&&!!A.attributes.color&&A.attributes.color.itemSize===4,vertexUv1s:He,vertexUv2s:he,vertexUv3s:Ni,pointsUvs:w.isPoints===!0&&!!A.attributes.uv&&(le||ai),fog:!!R,useFog:m.fog===!0,fogExp2:R&&R.isFogExp2,flatShading:m.flatShading===!0,sizeAttenuation:m.sizeAttenuation===!0,logarithmicDepthBuffer:p,skinning:w.isSkinnedMesh===!0,morphTargets:A.morphAttributes.position!==void 0,morphNormals:A.morphAttributes.normal!==void 0,morphColors:A.morphAttributes.color!==void 0,morphTargetsCount:H,morphTextureStride:ue,numDirLights:x.directional.length,numPointLights:x.point.length,numSpotLights:x.spot.length,numSpotLightMaps:x.spotLightMap.length,numRectAreaLights:x.rectArea.length,numHemiLights:x.hemi.length,numDirLightShadows:x.directionalShadowMap.length,numPointLightShadows:x.pointShadowMap.length,numSpotLightShadows:x.spotShadowMap.length,numSpotLightShadowsWithMaps:x.numSpotLightShadowsWithMaps,numLightProbes:x.numLightProbes,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:m.dithering,shadowMapEnabled:i.shadowMap.enabled&&v.length>0,shadowMapType:i.shadowMap.type,toneMapping:er,useLegacyLights:i._useLegacyLights,decodeVideoTexture:le&&m.map.isVideoTexture===!0&&Ft.getTransfer(m.map.colorSpace)===kt,premultipliedAlpha:m.premultipliedAlpha,doubleSided:m.side===2,flipSided:m.side===Mn,useDepthPacking:m.depthPacking>=0,depthPacking:m.depthPacking||0,index0AttributeName:m.index0AttributeName,extensionDerivatives:fn&&m.extensions.derivatives===!0,extensionFragDepth:fn&&m.extensions.fragDepth===!0,extensionDrawBuffers:fn&&m.extensions.drawBuffers===!0,extensionShaderTextureLOD:fn&&m.extensions.shaderTextureLOD===!0,extensionClipCullDistance:fn&&m.extensions.clipCullDistance&&n.has("WEBGL_clip_cull_distance"),rendererExtensionFragDepth:h||n.has("EXT_frag_depth"),rendererExtensionDrawBuffers:h||n.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:h||n.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:m.customProgramCacheKey()}},getProgramCacheKey:function(m){let x=[];if(m.shaderID?x.push(m.shaderID):(x.push(m.customVertexShaderID),x.push(m.customFragmentShaderID)),m.defines!==void 0)for(let v in m.defines)x.push(v),x.push(m.defines[v]);return m.isRawShaderMaterial===!1&&((function(v,g){v.push(g.precision),v.push(g.outputColorSpace),v.push(g.envMapMode),v.push(g.envMapCubeUVHeight),v.push(g.mapUv),v.push(g.alphaMapUv),v.push(g.lightMapUv),v.push(g.aoMapUv),v.push(g.bumpMapUv),v.push(g.normalMapUv),v.push(g.displacementMapUv),v.push(g.emissiveMapUv),v.push(g.metalnessMapUv),v.push(g.roughnessMapUv),v.push(g.anisotropyMapUv),v.push(g.clearcoatMapUv),v.push(g.clearcoatNormalMapUv),v.push(g.clearcoatRoughnessMapUv),v.push(g.iridescenceMapUv),v.push(g.iridescenceThicknessMapUv),v.push(g.sheenColorMapUv),v.push(g.sheenRoughnessMapUv),v.push(g.specularMapUv),v.push(g.specularColorMapUv),v.push(g.specularIntensityMapUv),v.push(g.transmissionMapUv),v.push(g.thicknessMapUv),v.push(g.combine),v.push(g.fogExp2),v.push(g.sizeAttenuation),v.push(g.morphTargetsCount),v.push(g.morphAttributeCount),v.push(g.numDirLights),v.push(g.numPointLights),v.push(g.numSpotLights),v.push(g.numSpotLightMaps),v.push(g.numHemiLights),v.push(g.numRectAreaLights),v.push(g.numDirLightShadows),v.push(g.numPointLightShadows),v.push(g.numSpotLightShadows),v.push(g.numSpotLightShadowsWithMaps),v.push(g.numLightProbes),v.push(g.shadowMapType),v.push(g.toneMapping),v.push(g.numClippingPlanes),v.push(g.numClipIntersection),v.push(g.depthPacking)})(x,m),(function(v,g){o.disableAll(),g.isWebGL2&&o.enable(0),g.supportsVertexTextures&&o.enable(1),g.instancing&&o.enable(2),g.instancingColor&&o.enable(3),g.matcap&&o.enable(4),g.envMap&&o.enable(5),g.normalMapObjectSpace&&o.enable(6),g.normalMapTangentSpace&&o.enable(7),g.clearcoat&&o.enable(8),g.iridescence&&o.enable(9),g.alphaTest&&o.enable(10),g.vertexColors&&o.enable(11),g.vertexAlphas&&o.enable(12),g.vertexUv1s&&o.enable(13),g.vertexUv2s&&o.enable(14),g.vertexUv3s&&o.enable(15),g.vertexTangents&&o.enable(16),g.anisotropy&&o.enable(17),g.alphaHash&&o.enable(18),g.batching&&o.enable(19),v.push(o.mask),o.disableAll(),g.fog&&o.enable(0),g.useFog&&o.enable(1),g.flatShading&&o.enable(2),g.logarithmicDepthBuffer&&o.enable(3),g.skinning&&o.enable(4),g.morphTargets&&o.enable(5),g.morphNormals&&o.enable(6),g.morphColors&&o.enable(7),g.premultipliedAlpha&&o.enable(8),g.shadowMapEnabled&&o.enable(9),g.useLegacyLights&&o.enable(10),g.doubleSided&&o.enable(11),g.flipSided&&o.enable(12),g.useDepthPacking&&o.enable(13),g.dithering&&o.enable(14),g.transmission&&o.enable(15),g.sheen&&o.enable(16),g.opaque&&o.enable(17),g.pointsUvs&&o.enable(18),g.decodeVideoTexture&&o.enable(19),v.push(o.mask)})(x,m),x.push(i.outputColorSpace)),x.push(m.customProgramCacheKey),x.join()},getUniforms:function(m){let x=y[m.type],v;if(x){let g=di[x];v=Sa.clone(g.uniforms)}else v=m.uniforms;return v},acquireProgram:function(m,x){let v;for(let g=0,w=c.length;g<w;g++){let R=c[g];if(R.cacheKey===x){v=R,++v.usedTimes;break}}return v===void 0&&(v=new qf(i,x,m,a),c.push(v)),v},releaseProgram:function(m){if(--m.usedTimes==0){let x=c.indexOf(m);c[x]=c[c.length-1],c.pop(),m.destroy()}},releaseShaderCache:function(m){l.remove(m)},programs:c,dispose:function(){l.dispose()}}}function Kf(){let i=new WeakMap;return{get:function(e){let t=i.get(e);return t===void 0&&(t={},i.set(e,t)),t},remove:function(e){i.delete(e)},update:function(e,t,n){i.get(e)[t]=n},dispose:function(){i=new WeakMap}}}function Qf(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function Zd(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Jd(){let i=[],e=0,t=[],n=[],r=[];function a(s,o,l,c,h,p){let u=i[e];return u===void 0?(u={id:s.id,object:s,geometry:o,material:l,groupOrder:c,renderOrder:s.renderOrder,z:h,group:p},i[e]=u):(u.id=s.id,u.object=s,u.geometry=o,u.material=l,u.groupOrder=c,u.renderOrder=s.renderOrder,u.z=h,u.group=p),e++,u}return{opaque:t,transmissive:n,transparent:r,init:function(){e=0,t.length=0,n.length=0,r.length=0},push:function(s,o,l,c,h,p){let u=a(s,o,l,c,h,p);l.transmission>0?n.push(u):l.transparent===!0?r.push(u):t.push(u)},unshift:function(s,o,l,c,h,p){let u=a(s,o,l,c,h,p);l.transmission>0?n.unshift(u):l.transparent===!0?r.unshift(u):t.unshift(u)},finish:function(){for(let s=e,o=i.length;s<o;s++){let l=i[s];if(l.id===null)break;l.id=null,l.object=null,l.geometry=null,l.material=null,l.group=null}},sort:function(s,o){t.length>1&&t.sort(s||Qf),n.length>1&&n.sort(o||Zd),r.length>1&&r.sort(o||Zd)}}}function $f(){let i=new WeakMap;return{get:function(e,t){let n=i.get(e),r;return n===void 0?(r=new Jd,i.set(e,[r])):t>=n.length?(r=new Jd,n.push(r)):r=n[t],r},dispose:function(){i=new WeakMap}}}function em(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new I,color:new Ye};break;case"SpotLight":t={position:new I,direction:new I,color:new Ye,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new I,color:new Ye,distance:0,decay:0};break;case"HemisphereLight":t={direction:new I,skyColor:new Ye,groundColor:new Ye};break;case"RectAreaLight":t={color:new Ye,position:new I,halfWidth:new I,halfHeight:new I}}return i[e.id]=t,t}}}var tm=0;function nm(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function im(i,e){let t=new em,n=(function(){let l={};return{get:function(c){if(l[c.id]!==void 0)return l[c.id];let h;switch(c.type){case"DirectionalLight":case"SpotLight":h={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new be};break;case"PointLight":h={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new be,shadowCameraNear:1,shadowCameraFar:1e3}}return l[c.id]=h,h}}})(),r={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)r.probe.push(new I);let a=new I,s=new yt,o=new yt;return{setup:function(l,c){let h=0,p=0,u=0;for(let J=0;J<9;J++)r.probe[J].set(0,0,0);let f=0,y=0,M=0,m=0,x=0,v=0,g=0,w=0,R=0,A=0,O=0;l.sort(nm);let X=c===!0?Math.PI:1;for(let J=0,ne=l.length;J<ne;J++){let H=l[J],K=H.color,te=H.intensity,ye=H.distance,Ce=H.shadow&&H.shadow.map?H.shadow.map.texture:null;if(H.isAmbientLight)h+=K.r*te*X,p+=K.g*te*X,u+=K.b*te*X;else if(H.isLightProbe){for(let ue=0;ue<9;ue++)r.probe[ue].addScaledVector(H.sh.coefficients[ue],te);O++}else if(H.isDirectionalLight){let ue=t.get(H);if(ue.color.copy(H.color).multiplyScalar(H.intensity*X),H.castShadow){let de=H.shadow,me=n.get(H);me.shadowBias=de.bias,me.shadowNormalBias=de.normalBias,me.shadowRadius=de.radius,me.shadowMapSize=de.mapSize,r.directionalShadow[f]=me,r.directionalShadowMap[f]=Ce,r.directionalShadowMatrix[f]=H.shadow.matrix,v++}r.directional[f]=ue,f++}else if(H.isSpotLight){let ue=t.get(H);ue.position.setFromMatrixPosition(H.matrixWorld),ue.color.copy(K).multiplyScalar(te*X),ue.distance=ye,ue.coneCos=Math.cos(H.angle),ue.penumbraCos=Math.cos(H.angle*(1-H.penumbra)),ue.decay=H.decay,r.spot[M]=ue;let de=H.shadow;if(H.map&&(r.spotLightMap[R]=H.map,R++,de.updateMatrices(H),H.castShadow&&A++),r.spotLightMatrix[M]=de.matrix,H.castShadow){let me=n.get(H);me.shadowBias=de.bias,me.shadowNormalBias=de.normalBias,me.shadowRadius=de.radius,me.shadowMapSize=de.mapSize,r.spotShadow[M]=me,r.spotShadowMap[M]=Ce,w++}M++}else if(H.isRectAreaLight){let ue=t.get(H);ue.color.copy(K).multiplyScalar(te),ue.halfWidth.set(.5*H.width,0,0),ue.halfHeight.set(0,.5*H.height,0),r.rectArea[m]=ue,m++}else if(H.isPointLight){let ue=t.get(H);if(ue.color.copy(H.color).multiplyScalar(H.intensity*X),ue.distance=H.distance,ue.decay=H.decay,H.castShadow){let de=H.shadow,me=n.get(H);me.shadowBias=de.bias,me.shadowNormalBias=de.normalBias,me.shadowRadius=de.radius,me.shadowMapSize=de.mapSize,me.shadowCameraNear=de.camera.near,me.shadowCameraFar=de.camera.far,r.pointShadow[y]=me,r.pointShadowMap[y]=Ce,r.pointShadowMatrix[y]=H.shadow.matrix,g++}r.point[y]=ue,y++}else if(H.isHemisphereLight){let ue=t.get(H);ue.skyColor.copy(H.color).multiplyScalar(te*X),ue.groundColor.copy(H.groundColor).multiplyScalar(te*X),r.hemi[x]=ue,x++}}m>0&&(e.isWebGL2?i.has("OES_texture_float_linear")===!0?(r.rectAreaLTC1=Oe.LTC_FLOAT_1,r.rectAreaLTC2=Oe.LTC_FLOAT_2):(r.rectAreaLTC1=Oe.LTC_HALF_1,r.rectAreaLTC2=Oe.LTC_HALF_2):i.has("OES_texture_float_linear")===!0?(r.rectAreaLTC1=Oe.LTC_FLOAT_1,r.rectAreaLTC2=Oe.LTC_FLOAT_2):i.has("OES_texture_half_float_linear")===!0?(r.rectAreaLTC1=Oe.LTC_HALF_1,r.rectAreaLTC2=Oe.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),r.ambient[0]=h,r.ambient[1]=p,r.ambient[2]=u;let G=r.hash;G.directionalLength===f&&G.pointLength===y&&G.spotLength===M&&G.rectAreaLength===m&&G.hemiLength===x&&G.numDirectionalShadows===v&&G.numPointShadows===g&&G.numSpotShadows===w&&G.numSpotMaps===R&&G.numLightProbes===O||(r.directional.length=f,r.spot.length=M,r.rectArea.length=m,r.point.length=y,r.hemi.length=x,r.directionalShadow.length=v,r.directionalShadowMap.length=v,r.pointShadow.length=g,r.pointShadowMap.length=g,r.spotShadow.length=w,r.spotShadowMap.length=w,r.directionalShadowMatrix.length=v,r.pointShadowMatrix.length=g,r.spotLightMatrix.length=w+R-A,r.spotLightMap.length=R,r.numSpotLightShadowsWithMaps=A,r.numLightProbes=O,G.directionalLength=f,G.pointLength=y,G.spotLength=M,G.rectAreaLength=m,G.hemiLength=x,G.numDirectionalShadows=v,G.numPointShadows=g,G.numSpotShadows=w,G.numSpotMaps=R,G.numLightProbes=O,r.version=tm++)},setupView:function(l,c){let h=0,p=0,u=0,f=0,y=0,M=c.matrixWorldInverse;for(let m=0,x=l.length;m<x;m++){let v=l[m];if(v.isDirectionalLight){let g=r.directional[h];g.direction.setFromMatrixPosition(v.matrixWorld),a.setFromMatrixPosition(v.target.matrixWorld),g.direction.sub(a),g.direction.transformDirection(M),h++}else if(v.isSpotLight){let g=r.spot[u];g.position.setFromMatrixPosition(v.matrixWorld),g.position.applyMatrix4(M),g.direction.setFromMatrixPosition(v.matrixWorld),a.setFromMatrixPosition(v.target.matrixWorld),g.direction.sub(a),g.direction.transformDirection(M),u++}else if(v.isRectAreaLight){let g=r.rectArea[f];g.position.setFromMatrixPosition(v.matrixWorld),g.position.applyMatrix4(M),o.identity(),s.copy(v.matrixWorld),s.premultiply(M),o.extractRotation(s),g.halfWidth.set(.5*v.width,0,0),g.halfHeight.set(0,.5*v.height,0),g.halfWidth.applyMatrix4(o),g.halfHeight.applyMatrix4(o),f++}else if(v.isPointLight){let g=r.point[p];g.position.setFromMatrixPosition(v.matrixWorld),g.position.applyMatrix4(M),p++}else if(v.isHemisphereLight){let g=r.hemi[y];g.direction.setFromMatrixPosition(v.matrixWorld),g.direction.transformDirection(M),y++}}},state:r}}function Kd(i,e){let t=new im(i,e),n=[],r=[];return{init:function(){n.length=0,r.length=0},state:{lightsArray:n,shadowsArray:r,lights:t},setupLights:function(a){t.setup(n,a)},setupLightsView:function(a){t.setupView(n,a)},pushLight:function(a){n.push(a)},pushShadow:function(a){r.push(a)}}}function rm(i,e){let t=new WeakMap;return{get:function(n,r=0){let a=t.get(n),s;return a===void 0?(s=new Kd(i,e),t.set(n,[s])):r>=a.length?(s=new Kd(i,e),a.push(s)):s=a[r],s},dispose:function(){t=new WeakMap}}}var xc=class extends gi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},bc=class extends gi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function am(i,e,t){let n=new ua,r=new be,a=new be,s=new Ot,o=new xc({depthPacking:3201}),l=new bc,c={},h=t.maxTextureSize,p={[Ki]:Mn,[Mn]:Ki,2:2},u=new nn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new be},radius:{value:4}},vertexShader:`void main() {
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
}`}),f=u.clone();f.defines.HORIZONTAL_PASS=1;let y=new Mt;y.setAttribute("position",new _t(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let M=new at(y,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=_u;let x=this.type;function v(A,O){let X=e.update(M);u.defines.VSM_SAMPLES!==A.blurSamples&&(u.defines.VSM_SAMPLES=A.blurSamples,f.defines.VSM_SAMPLES=A.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new wn(r.x,r.y)),u.uniforms.shadow_pass.value=A.map.texture,u.uniforms.resolution.value=A.mapSize,u.uniforms.radius.value=A.radius,i.setRenderTarget(A.mapPass),i.clear(),i.renderBufferDirect(O,null,X,u,M,null),f.uniforms.shadow_pass.value=A.mapPass.texture,f.uniforms.resolution.value=A.mapSize,f.uniforms.radius.value=A.radius,i.setRenderTarget(A.map),i.clear(),i.renderBufferDirect(O,null,X,f,M,null)}function g(A,O,X,G){let J=null,ne=X.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(ne!==void 0)J=ne;else if(J=X.isPointLight===!0?l:o,i.localClippingEnabled&&O.clipShadows===!0&&Array.isArray(O.clippingPlanes)&&O.clippingPlanes.length!==0||O.displacementMap&&O.displacementScale!==0||O.alphaMap&&O.alphaTest>0||O.map&&O.alphaTest>0){let H=J.uuid,K=O.uuid,te=c[H];te===void 0&&(te={},c[H]=te);let ye=te[K];ye===void 0&&(ye=J.clone(),te[K]=ye,O.addEventListener("dispose",R)),J=ye}return J.visible=O.visible,J.wireframe=O.wireframe,J.side=G===Pi?O.shadowSide!==null?O.shadowSide:O.side:O.shadowSide!==null?O.shadowSide:p[O.side],J.alphaMap=O.alphaMap,J.alphaTest=O.alphaTest,J.map=O.map,J.clipShadows=O.clipShadows,J.clippingPlanes=O.clippingPlanes,J.clipIntersection=O.clipIntersection,J.displacementMap=O.displacementMap,J.displacementScale=O.displacementScale,J.displacementBias=O.displacementBias,J.wireframeLinewidth=O.wireframeLinewidth,J.linewidth=O.linewidth,X.isPointLight===!0&&J.isMeshDistanceMaterial===!0&&(i.properties.get(J).light=X),J}function w(A,O,X,G,J){if(A.visible===!1)return;if(A.layers.test(O.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&J===Pi)&&(!A.frustumCulled||n.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,A.matrixWorld);let H=e.update(A),K=A.material;if(Array.isArray(K)){let te=H.groups;for(let ye=0,Ce=te.length;ye<Ce;ye++){let ue=te[ye],de=K[ue.materialIndex];if(de&&de.visible){let me=g(A,de,G,J);A.onBeforeShadow(i,A,O,X,H,me,ue),i.renderBufferDirect(X,null,H,me,A,ue),A.onAfterShadow(i,A,O,X,H,me,ue)}}}else if(K.visible){let te=g(A,K,G,J);A.onBeforeShadow(i,A,O,X,H,te,null),i.renderBufferDirect(X,null,H,te,A,null),A.onAfterShadow(i,A,O,X,H,te,null)}}let ne=A.children;for(let H=0,K=ne.length;H<K;H++)w(ne[H],O,X,G,J)}function R(A){A.target.removeEventListener("dispose",R);for(let O in c){let X=c[O],G=A.target.uuid;G in X&&(X[G].dispose(),delete X[G])}}this.render=function(A,O,X){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||A.length===0)return;let G=i.getRenderTarget(),J=i.getActiveCubeFace(),ne=i.getActiveMipmapLevel(),H=i.state;H.setBlending(0),H.buffers.color.setClear(1,1,1,1),H.buffers.depth.setTest(!0),H.setScissorTest(!1);let K=x!==Pi&&this.type===Pi,te=x===Pi&&this.type!==Pi;for(let ye=0,Ce=A.length;ye<Ce;ye++){let ue=A[ye],de=ue.shadow;if(de===void 0){console.warn("THREE.WebGLShadowMap:",ue,"has no shadow.");continue}if(de.autoUpdate===!1&&de.needsUpdate===!1)continue;r.copy(de.mapSize);let me=de.getFrameExtents();if(r.multiply(me),a.copy(de.mapSize),(r.x>h||r.y>h)&&(r.x>h&&(a.x=Math.floor(h/me.x),r.x=a.x*me.x,de.mapSize.x=a.x),r.y>h&&(a.y=Math.floor(h/me.y),r.y=a.y*me.y,de.mapSize.y=a.y)),de.map===null||K===!0||te===!0){let le=this.type!==Pi?{minFilter:Tn,magFilter:Tn}:{};de.map!==null&&de.map.dispose(),de.map=new wn(r.x,r.y,le),de.map.texture.name=ue.name+".shadowMap",de.camera.updateProjectionMatrix()}i.setRenderTarget(de.map),i.clear();let Q=de.getViewportCount();for(let le=0;le<Q;le++){let Pe=de.getViewport(le);s.set(a.x*Pe.x,a.y*Pe.y,a.x*Pe.z,a.y*Pe.w),H.viewport(s),de.updateMatrices(ue,le),n=de.getFrustum(),w(O,X,de.camera,ue,this.type)}de.isPointLightShadow!==!0&&this.type===Pi&&v(de,X),de.needsUpdate=!1}x=this.type,m.needsUpdate=!1,i.setRenderTarget(G,J,ne)}}function sm(i,e,t){let n=t.isWebGL2,r=new function(){let C=!1,fe=new Ot,$=null,ie=new Ot(0,0,0,0);return{setMask:function(xe){$===xe||C||(i.colorMask(xe,xe,xe,xe),$=xe)},setLocked:function(xe){C=xe},setClear:function(xe,Ie,Ue,Ge,Ke){Ke===!0&&(xe*=Ge,Ie*=Ge,Ue*=Ge),fe.set(xe,Ie,Ue,Ge),ie.equals(fe)===!1&&(i.clearColor(xe,Ie,Ue,Ge),ie.copy(fe))},reset:function(){C=!1,$=null,ie.set(-1,0,0,0)}}},a=new function(){let C=!1,fe=null,$=null,ie=null;return{setTest:function(xe){xe?ae(i.DEPTH_TEST):V(i.DEPTH_TEST)},setMask:function(xe){fe===xe||C||(i.depthMask(xe),fe=xe)},setFunc:function(xe){if($!==xe){switch(xe){case 0:i.depthFunc(i.NEVER);break;case 1:i.depthFunc(i.ALWAYS);break;case 2:i.depthFunc(i.LESS);break;case 3:default:i.depthFunc(i.LEQUAL);break;case 4:i.depthFunc(i.EQUAL);break;case 5:i.depthFunc(i.GEQUAL);break;case 6:i.depthFunc(i.GREATER);break;case 7:i.depthFunc(i.NOTEQUAL)}$=xe}},setLocked:function(xe){C=xe},setClear:function(xe){ie!==xe&&(i.clearDepth(xe),ie=xe)},reset:function(){C=!1,fe=null,$=null,ie=null}}},s=new function(){let C=!1,fe=null,$=null,ie=null,xe=null,Ie=null,Ue=null,Ge=null,Ke=null;return{setTest:function(We){C||(We?ae(i.STENCIL_TEST):V(i.STENCIL_TEST))},setMask:function(We){fe===We||C||(i.stencilMask(We),fe=We)},setFunc:function(We,qe,lt){$===We&&ie===qe&&xe===lt||(i.stencilFunc(We,qe,lt),$=We,ie=qe,xe=lt)},setOp:function(We,qe,lt){Ie===We&&Ue===qe&&Ge===lt||(i.stencilOp(We,qe,lt),Ie=We,Ue=qe,Ge=lt)},setLocked:function(We){C=We},setClear:function(We){Ke!==We&&(i.clearStencil(We),Ke=We)},reset:function(){C=!1,fe=null,$=null,ie=null,xe=null,Ie=null,Ue=null,Ge=null,Ke=null}}},o=new WeakMap,l=new WeakMap,c={},h={},p=new WeakMap,u=[],f=null,y=!1,M=null,m=null,x=null,v=null,g=null,w=null,R=null,A=new Ye(0,0,0),O=0,X=!1,G=null,J=null,ne=null,H=null,K=null,te=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),ye=!1,Ce=0,ue=i.getParameter(i.VERSION);ue.indexOf("WebGL")!==-1?(Ce=parseFloat(/^WebGL (\d)/.exec(ue)[1]),ye=Ce>=1):ue.indexOf("OpenGL ES")!==-1&&(Ce=parseFloat(/^OpenGL ES (\d)/.exec(ue)[1]),ye=Ce>=2);let de=null,me={},Q=i.getParameter(i.SCISSOR_BOX),le=i.getParameter(i.VIEWPORT),Pe=new Ot().fromArray(Q),N=new Ot().fromArray(le);function U(C,fe,$,ie){let xe=new Uint8Array(4),Ie=i.createTexture();i.bindTexture(C,Ie),i.texParameteri(C,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(C,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ue=0;Ue<$;Ue++)!n||C!==i.TEXTURE_3D&&C!==i.TEXTURE_2D_ARRAY?i.texImage2D(fe+Ue,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,xe):i.texImage3D(fe,0,i.RGBA,1,1,ie,0,i.RGBA,i.UNSIGNED_BYTE,xe);return Ie}let W={};function ae(C){c[C]!==!0&&(i.enable(C),c[C]=!0)}function V(C){c[C]!==!1&&(i.disable(C),c[C]=!1)}W[i.TEXTURE_2D]=U(i.TEXTURE_2D,i.TEXTURE_2D,1),W[i.TEXTURE_CUBE_MAP]=U(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),n&&(W[i.TEXTURE_2D_ARRAY]=U(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),W[i.TEXTURE_3D]=U(i.TEXTURE_3D,i.TEXTURE_3D,1,1)),r.setClear(0,0,0,1),a.setClear(1),s.setClear(0),ae(i.DEPTH_TEST),a.setFunc(3),ee(!1),pe(1),ae(i.CULL_FACE),Z(0);let se={[ur]:i.FUNC_ADD,101:i.FUNC_SUBTRACT,102:i.FUNC_REVERSE_SUBTRACT};if(n)se[103]=i.MIN,se[104]=i.MAX;else{let C=e.get("EXT_blend_minmax");C!==null&&(se[103]=C.MIN_EXT,se[104]=C.MAX_EXT)}let j={200:i.ZERO,201:i.ONE,202:i.SRC_COLOR,[nc]:i.SRC_ALPHA,210:i.SRC_ALPHA_SATURATE,208:i.DST_COLOR,206:i.DST_ALPHA,203:i.ONE_MINUS_SRC_COLOR,[ic]:i.ONE_MINUS_SRC_ALPHA,209:i.ONE_MINUS_DST_COLOR,207:i.ONE_MINUS_DST_ALPHA,211:i.CONSTANT_COLOR,212:i.ONE_MINUS_CONSTANT_COLOR,213:i.CONSTANT_ALPHA,214:i.ONE_MINUS_CONSTANT_ALPHA};function Z(C,fe,$,ie,xe,Ie,Ue,Ge,Ke,We){if(C!==0){if(y===!1&&(ae(i.BLEND),y=!0),C===5)xe=xe||fe,Ie=Ie||$,Ue=Ue||ie,fe===m&&xe===g||(i.blendEquationSeparate(se[fe],se[xe]),m=fe,g=xe),$===x&&ie===v&&Ie===w&&Ue===R||(i.blendFuncSeparate(j[$],j[ie],j[Ie],j[Ue]),x=$,v=ie,w=Ie,R=Ue),Ge.equals(A)!==!1&&Ke===O||(i.blendColor(Ge.r,Ge.g,Ge.b,Ke),A.copy(Ge),O=Ke),M=C,X=!1;else if(C!==M||We!==X){if(m===ur&&g===ur||(i.blendEquation(i.FUNC_ADD),m=ur,g=ur),We)switch(C){case 1:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case 2:i.blendFunc(i.ONE,i.ONE);break;case 3:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case 4:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",C)}else switch(C){case 1:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case 2:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case 3:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case 4:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",C)}x=null,v=null,w=null,R=null,A.set(0,0,0),O=0,M=C,X=We}}else y===!0&&(V(i.BLEND),y=!1)}function ee(C){G!==C&&(C?i.frontFace(i.CW):i.frontFace(i.CCW),G=C)}function pe(C){C!==0?(ae(i.CULL_FACE),C!==J&&(C===1?i.cullFace(i.BACK):C===2?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):V(i.CULL_FACE),J=C}function ge(C,fe,$){C?(ae(i.POLYGON_OFFSET_FILL),H===fe&&K===$||(i.polygonOffset(fe,$),H=fe,K=$)):V(i.POLYGON_OFFSET_FILL)}return{buffers:{color:r,depth:a,stencil:s},enable:ae,disable:V,bindFramebuffer:function(C,fe){return h[C]!==fe&&(i.bindFramebuffer(C,fe),h[C]=fe,n&&(C===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=fe),C===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=fe)),!0)},drawBuffers:function(C,fe){let $=u,ie=!1;if(C)if($=p.get(fe),$===void 0&&($=[],p.set(fe,$)),C.isWebGLMultipleRenderTargets){let xe=C.texture;if($.length!==xe.length||$[0]!==i.COLOR_ATTACHMENT0){for(let Ie=0,Ue=xe.length;Ie<Ue;Ie++)$[Ie]=i.COLOR_ATTACHMENT0+Ie;$.length=xe.length,ie=!0}}else $[0]!==i.COLOR_ATTACHMENT0&&($[0]=i.COLOR_ATTACHMENT0,ie=!0);else $[0]!==i.BACK&&($[0]=i.BACK,ie=!0);ie&&(t.isWebGL2?i.drawBuffers($):e.get("WEBGL_draw_buffers").drawBuffersWEBGL($))},useProgram:function(C){return f!==C&&(i.useProgram(C),f=C,!0)},setBlending:Z,setMaterial:function(C,fe){C.side===2?V(i.CULL_FACE):ae(i.CULL_FACE);let $=C.side===Mn;fe&&($=!$),ee($),C.blending===1&&C.transparent===!1?Z(0):Z(C.blending,C.blendEquation,C.blendSrc,C.blendDst,C.blendEquationAlpha,C.blendSrcAlpha,C.blendDstAlpha,C.blendColor,C.blendAlpha,C.premultipliedAlpha),a.setFunc(C.depthFunc),a.setTest(C.depthTest),a.setMask(C.depthWrite),r.setMask(C.colorWrite);let ie=C.stencilWrite;s.setTest(ie),ie&&(s.setMask(C.stencilWriteMask),s.setFunc(C.stencilFunc,C.stencilRef,C.stencilFuncMask),s.setOp(C.stencilFail,C.stencilZFail,C.stencilZPass)),ge(C.polygonOffset,C.polygonOffsetFactor,C.polygonOffsetUnits),C.alphaToCoverage===!0?ae(i.SAMPLE_ALPHA_TO_COVERAGE):V(i.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:ee,setCullFace:pe,setLineWidth:function(C){C!==ne&&(ye&&i.lineWidth(C),ne=C)},setPolygonOffset:ge,setScissorTest:function(C){C?ae(i.SCISSOR_TEST):V(i.SCISSOR_TEST)},activeTexture:function(C){C===void 0&&(C=i.TEXTURE0+te-1),de!==C&&(i.activeTexture(C),de=C)},bindTexture:function(C,fe,$){$===void 0&&($=de===null?i.TEXTURE0+te-1:de);let ie=me[$];ie===void 0&&(ie={type:void 0,texture:void 0},me[$]=ie),ie.type===C&&ie.texture===fe||(de!==$&&(i.activeTexture($),de=$),i.bindTexture(C,fe||W[C]),ie.type=C,ie.texture=fe)},unbindTexture:function(){let C=me[de];C!==void 0&&C.type!==void 0&&(i.bindTexture(C.type,null),C.type=void 0,C.texture=void 0)},compressedTexImage2D:function(){try{i.compressedTexImage2D.apply(i,arguments)}catch(C){console.error("THREE.WebGLState:",C)}},compressedTexImage3D:function(){try{i.compressedTexImage3D.apply(i,arguments)}catch(C){console.error("THREE.WebGLState:",C)}},texImage2D:function(){try{i.texImage2D.apply(i,arguments)}catch(C){console.error("THREE.WebGLState:",C)}},texImage3D:function(){try{i.texImage3D.apply(i,arguments)}catch(C){console.error("THREE.WebGLState:",C)}},updateUBOMapping:function(C,fe){let $=l.get(fe);$===void 0&&($=new WeakMap,l.set(fe,$));let ie=$.get(C);ie===void 0&&(ie=i.getUniformBlockIndex(fe,C.name),$.set(C,ie))},uniformBlockBinding:function(C,fe){let $=l.get(fe).get(C);o.get(fe)!==$&&(i.uniformBlockBinding(fe,$,C.__bindingPointIndex),o.set(fe,$))},texStorage2D:function(){try{i.texStorage2D.apply(i,arguments)}catch(C){console.error("THREE.WebGLState:",C)}},texStorage3D:function(){try{i.texStorage3D.apply(i,arguments)}catch(C){console.error("THREE.WebGLState:",C)}},texSubImage2D:function(){try{i.texSubImage2D.apply(i,arguments)}catch(C){console.error("THREE.WebGLState:",C)}},texSubImage3D:function(){try{i.texSubImage3D.apply(i,arguments)}catch(C){console.error("THREE.WebGLState:",C)}},compressedTexSubImage2D:function(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(C){console.error("THREE.WebGLState:",C)}},compressedTexSubImage3D:function(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(C){console.error("THREE.WebGLState:",C)}},scissor:function(C){Pe.equals(C)===!1&&(i.scissor(C.x,C.y,C.z,C.w),Pe.copy(C))},viewport:function(C){N.equals(C)===!1&&(i.viewport(C.x,C.y,C.z,C.w),N.copy(C))},reset:function(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),n===!0&&(i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null)),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),c={},de=null,me={},h={},p=new WeakMap,u=[],f=null,y=!1,M=null,m=null,x=null,v=null,g=null,w=null,R=null,A=new Ye(0,0,0),O=0,X=!1,G=null,J=null,ne=null,H=null,K=null,Pe.set(0,0,i.canvas.width,i.canvas.height),N.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),s.reset()}}}function om(i,e,t,n,r,a,s){let o=r.isWebGL2,l=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator<"u"&&/OculusBrowser/g.test(navigator.userAgent),h=new WeakMap,p,u=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function y(N,U){return f?new OffscreenCanvas(N,U):So("canvas")}function M(N,U,W,ae){let V=1;if((N.width>ae||N.height>ae)&&(V=ae/Math.max(N.width,N.height)),V<1||U===!0){if(typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&N instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&N instanceof ImageBitmap){let se=U?bo:Math.floor,j=se(V*N.width),Z=se(V*N.height);p===void 0&&(p=y(j,Z));let ee=W?y(j,Z):p;return ee.width=j,ee.height=Z,ee.getContext("2d").drawImage(N,0,0,j,Z),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+N.width+"x"+N.height+") to ("+j+"x"+Z+")."),ee}return"data"in N&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+N.width+"x"+N.height+")."),N}return N}function m(N){return hc(N.width)&&hc(N.height)}function x(N,U){return N.generateMipmaps&&U&&N.minFilter!==Tn&&N.minFilter!==Fn}function v(N){i.generateMipmap(N)}function g(N,U,W,ae,V=!1){if(o===!1)return U;if(N!==null){if(i[N]!==void 0)return i[N];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+N+"'")}let se=U;if(U===i.RED&&(W===i.FLOAT&&(se=i.R32F),W===i.HALF_FLOAT&&(se=i.R16F),W===i.UNSIGNED_BYTE&&(se=i.R8)),U===i.RED_INTEGER&&(W===i.UNSIGNED_BYTE&&(se=i.R8UI),W===i.UNSIGNED_SHORT&&(se=i.R16UI),W===i.UNSIGNED_INT&&(se=i.R32UI),W===i.BYTE&&(se=i.R8I),W===i.SHORT&&(se=i.R16I),W===i.INT&&(se=i.R32I)),U===i.RG&&(W===i.FLOAT&&(se=i.RG32F),W===i.HALF_FLOAT&&(se=i.RG16F),W===i.UNSIGNED_BYTE&&(se=i.RG8)),U===i.RGBA){let j=V?yo:Ft.getTransfer(ae);W===i.FLOAT&&(se=i.RGBA32F),W===i.HALF_FLOAT&&(se=i.RGBA16F),W===i.UNSIGNED_BYTE&&(se=j===kt?i.SRGB8_ALPHA8:i.RGBA8),W===i.UNSIGNED_SHORT_4_4_4_4&&(se=i.RGBA4),W===i.UNSIGNED_SHORT_5_5_5_1&&(se=i.RGB5_A1)}return se!==i.R16F&&se!==i.R32F&&se!==i.RG16F&&se!==i.RG32F&&se!==i.RGBA16F&&se!==i.RGBA32F||e.get("EXT_color_buffer_float"),se}function w(N,U,W){return x(N,W)===!0||N.isFramebufferTexture&&N.minFilter!==Tn&&N.minFilter!==Fn?Math.log2(Math.max(U.width,U.height))+1:N.mipmaps!==void 0&&N.mipmaps.length>0?N.mipmaps.length:N.isCompressedTexture&&Array.isArray(N.image)?U.mipmaps.length:1}function R(N){return N===Tn||N===Fh||N===yl?i.NEAREST:i.LINEAR}function A(N){let U=N.target;U.removeEventListener("dispose",A),(function(W){let ae=n.get(W);if(ae.__webglInit===void 0)return;let V=W.source,se=u.get(V);if(se){let j=se[ae.__cacheKey];j.usedTimes--,j.usedTimes===0&&X(W),Object.keys(se).length===0&&u.delete(V)}n.remove(W)})(U),U.isVideoTexture&&h.delete(U)}function O(N){let U=N.target;U.removeEventListener("dispose",O),(function(W){let ae=W.texture,V=n.get(W),se=n.get(ae);if(se.__webglTexture!==void 0&&(i.deleteTexture(se.__webglTexture),s.memory.textures--),W.depthTexture&&W.depthTexture.dispose(),W.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(V.__webglFramebuffer[j]))for(let Z=0;Z<V.__webglFramebuffer[j].length;Z++)i.deleteFramebuffer(V.__webglFramebuffer[j][Z]);else i.deleteFramebuffer(V.__webglFramebuffer[j]);V.__webglDepthbuffer&&i.deleteRenderbuffer(V.__webglDepthbuffer[j])}else{if(Array.isArray(V.__webglFramebuffer))for(let j=0;j<V.__webglFramebuffer.length;j++)i.deleteFramebuffer(V.__webglFramebuffer[j]);else i.deleteFramebuffer(V.__webglFramebuffer);if(V.__webglDepthbuffer&&i.deleteRenderbuffer(V.__webglDepthbuffer),V.__webglMultisampledFramebuffer&&i.deleteFramebuffer(V.__webglMultisampledFramebuffer),V.__webglColorRenderbuffer)for(let j=0;j<V.__webglColorRenderbuffer.length;j++)V.__webglColorRenderbuffer[j]&&i.deleteRenderbuffer(V.__webglColorRenderbuffer[j]);V.__webglDepthRenderbuffer&&i.deleteRenderbuffer(V.__webglDepthRenderbuffer)}if(W.isWebGLMultipleRenderTargets)for(let j=0,Z=ae.length;j<Z;j++){let ee=n.get(ae[j]);ee.__webglTexture&&(i.deleteTexture(ee.__webglTexture),s.memory.textures--),n.remove(ae[j])}n.remove(ae),n.remove(W)})(U)}function X(N){let U=n.get(N);i.deleteTexture(U.__webglTexture);let W=N.source;delete u.get(W)[U.__cacheKey],s.memory.textures--}let G=0;function J(N,U){let W=n.get(N);if(N.isVideoTexture&&(function(ae){let V=s.render.frame;h.get(ae)!==V&&(h.set(ae,V),ae.update())})(N),N.isRenderTargetTexture===!1&&N.version>0&&W.__version!==N.version){let ae=N.image;if(ae===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else{if(ae.complete!==!1)return void Ce(W,N,U);console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete")}}t.bindTexture(i.TEXTURE_2D,W.__webglTexture,i.TEXTURE0+U)}let ne={[is]:i.REPEAT,[Ii]:i.CLAMP_TO_EDGE,[sc]:i.MIRRORED_REPEAT},H={[Tn]:i.NEAREST,[Fh]:i.NEAREST_MIPMAP_NEAREST,[yl]:i.NEAREST_MIPMAP_LINEAR,[Fn]:i.LINEAR,[_p]:i.LINEAR_MIPMAP_NEAREST,[sa]:i.LINEAR_MIPMAP_LINEAR},K={512:i.NEVER,519:i.ALWAYS,513:i.LESS,515:i.LEQUAL,514:i.EQUAL,518:i.GEQUAL,516:i.GREATER,517:i.NOTEQUAL};function te(N,U,W){if(W?(i.texParameteri(N,i.TEXTURE_WRAP_S,ne[U.wrapS]),i.texParameteri(N,i.TEXTURE_WRAP_T,ne[U.wrapT]),N!==i.TEXTURE_3D&&N!==i.TEXTURE_2D_ARRAY||i.texParameteri(N,i.TEXTURE_WRAP_R,ne[U.wrapR]),i.texParameteri(N,i.TEXTURE_MAG_FILTER,H[U.magFilter]),i.texParameteri(N,i.TEXTURE_MIN_FILTER,H[U.minFilter])):(i.texParameteri(N,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(N,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE),N!==i.TEXTURE_3D&&N!==i.TEXTURE_2D_ARRAY||i.texParameteri(N,i.TEXTURE_WRAP_R,i.CLAMP_TO_EDGE),U.wrapS===Ii&&U.wrapT===Ii||console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),i.texParameteri(N,i.TEXTURE_MAG_FILTER,R(U.magFilter)),i.texParameteri(N,i.TEXTURE_MIN_FILTER,R(U.minFilter)),U.minFilter!==Tn&&U.minFilter!==Fn&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),U.compareFunction&&(i.texParameteri(N,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(N,i.TEXTURE_COMPARE_FUNC,K[U.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){let ae=e.get("EXT_texture_filter_anisotropic");if(U.magFilter===Tn||U.minFilter!==yl&&U.minFilter!==sa||U.type===Yi&&e.has("OES_texture_float_linear")===!1||o===!1&&U.type===$n&&e.has("OES_texture_half_float_linear")===!1)return;(U.anisotropy>1||n.get(U).__currentAnisotropy)&&(i.texParameterf(N,ae.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(U.anisotropy,r.getMaxAnisotropy())),n.get(U).__currentAnisotropy=U.anisotropy)}}function ye(N,U){let W=!1;N.__webglInit===void 0&&(N.__webglInit=!0,U.addEventListener("dispose",A));let ae=U.source,V=u.get(ae);V===void 0&&(V={},u.set(ae,V));let se=(function(j){let Z=[];return Z.push(j.wrapS),Z.push(j.wrapT),Z.push(j.wrapR||0),Z.push(j.magFilter),Z.push(j.minFilter),Z.push(j.anisotropy),Z.push(j.internalFormat),Z.push(j.format),Z.push(j.type),Z.push(j.generateMipmaps),Z.push(j.premultiplyAlpha),Z.push(j.flipY),Z.push(j.unpackAlignment),Z.push(j.colorSpace),Z.join()})(U);if(se!==N.__cacheKey){V[se]===void 0&&(V[se]={texture:i.createTexture(),usedTimes:0},s.memory.textures++,W=!0),V[se].usedTimes++;let j=V[N.__cacheKey];j!==void 0&&(V[N.__cacheKey].usedTimes--,j.usedTimes===0&&X(U)),N.__cacheKey=se,N.__webglTexture=V[se].texture}return W}function Ce(N,U,W){let ae=i.TEXTURE_2D;(U.isDataArrayTexture||U.isCompressedArrayTexture)&&(ae=i.TEXTURE_2D_ARRAY),U.isData3DTexture&&(ae=i.TEXTURE_3D);let V=ye(N,U),se=U.source;t.bindTexture(ae,N.__webglTexture,i.TEXTURE0+W);let j=n.get(se);if(se.version!==j.__version||V===!0){t.activeTexture(i.TEXTURE0+W);let Z=Ft.getPrimaries(Ft.workingColorSpace),ee=U.colorSpace===pi?null:Ft.getPrimaries(U.colorSpace),pe=U.colorSpace===pi||Z===ee?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,U.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,U.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,pe);let ge=(function(qe){return!o&&(qe.wrapS!==Ii||qe.wrapT!==Ii||qe.minFilter!==Tn&&qe.minFilter!==Fn)})(U)&&m(U.image)===!1,C=M(U.image,ge,!1,r.maxTextureSize);C=Pe(U,C);let fe=m(C)||o,$=a.convert(U.format,U.colorSpace),ie,xe=a.convert(U.type),Ie=g(U.internalFormat,$,xe,U.colorSpace,U.isVideoTexture);te(ae,U,fe);let Ue=U.mipmaps,Ge=o&&U.isVideoTexture!==!0&&Ie!==Cu,Ke=j.__version===void 0||V===!0,We=w(U,C,fe);if(U.isDepthTexture)Ie=i.DEPTH_COMPONENT,o?Ie=U.type===Yi?i.DEPTH_COMPONENT32F:U.type===ji?i.DEPTH_COMPONENT24:U.type===gr?i.DEPTH24_STENCIL8:i.DEPTH_COMPONENT16:U.type===Yi&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),U.format===vr&&Ie===i.DEPTH_COMPONENT&&U.type!==oh&&U.type!==ji&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),U.type=ji,xe=a.convert(U.type)),U.format===oa&&Ie===i.DEPTH_COMPONENT&&(Ie=i.DEPTH_STENCIL,U.type!==gr&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),U.type=gr,xe=a.convert(U.type))),Ke&&(Ge?t.texStorage2D(i.TEXTURE_2D,1,Ie,C.width,C.height):t.texImage2D(i.TEXTURE_2D,0,Ie,C.width,C.height,0,$,xe,null));else if(U.isDataTexture)if(Ue.length>0&&fe){Ge&&Ke&&t.texStorage2D(i.TEXTURE_2D,We,Ie,Ue[0].width,Ue[0].height);for(let qe=0,lt=Ue.length;qe<lt;qe++)ie=Ue[qe],Ge?t.texSubImage2D(i.TEXTURE_2D,qe,0,0,ie.width,ie.height,$,xe,ie.data):t.texImage2D(i.TEXTURE_2D,qe,Ie,ie.width,ie.height,0,$,xe,ie.data);U.generateMipmaps=!1}else Ge?(Ke&&t.texStorage2D(i.TEXTURE_2D,We,Ie,C.width,C.height),t.texSubImage2D(i.TEXTURE_2D,0,0,0,C.width,C.height,$,xe,C.data)):t.texImage2D(i.TEXTURE_2D,0,Ie,C.width,C.height,0,$,xe,C.data);else if(U.isCompressedTexture)if(U.isCompressedArrayTexture){Ge&&Ke&&t.texStorage3D(i.TEXTURE_2D_ARRAY,We,Ie,Ue[0].width,Ue[0].height,C.depth);for(let qe=0,lt=Ue.length;qe<lt;qe++)ie=Ue[qe],U.format!==ui?$!==null?Ge?t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,qe,0,0,0,ie.width,ie.height,C.depth,$,ie.data,0,0):t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,qe,Ie,ie.width,ie.height,C.depth,0,ie.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ge?t.texSubImage3D(i.TEXTURE_2D_ARRAY,qe,0,0,0,ie.width,ie.height,C.depth,$,xe,ie.data):t.texImage3D(i.TEXTURE_2D_ARRAY,qe,Ie,ie.width,ie.height,C.depth,0,$,xe,ie.data)}else{Ge&&Ke&&t.texStorage2D(i.TEXTURE_2D,We,Ie,Ue[0].width,Ue[0].height);for(let qe=0,lt=Ue.length;qe<lt;qe++)ie=Ue[qe],U.format!==ui?$!==null?Ge?t.compressedTexSubImage2D(i.TEXTURE_2D,qe,0,0,ie.width,ie.height,$,ie.data):t.compressedTexImage2D(i.TEXTURE_2D,qe,Ie,ie.width,ie.height,0,ie.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ge?t.texSubImage2D(i.TEXTURE_2D,qe,0,0,ie.width,ie.height,$,xe,ie.data):t.texImage2D(i.TEXTURE_2D,qe,Ie,ie.width,ie.height,0,$,xe,ie.data)}else if(U.isDataArrayTexture)Ge?(Ke&&t.texStorage3D(i.TEXTURE_2D_ARRAY,We,Ie,C.width,C.height,C.depth),t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,C.width,C.height,C.depth,$,xe,C.data)):t.texImage3D(i.TEXTURE_2D_ARRAY,0,Ie,C.width,C.height,C.depth,0,$,xe,C.data);else if(U.isData3DTexture)Ge?(Ke&&t.texStorage3D(i.TEXTURE_3D,We,Ie,C.width,C.height,C.depth),t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,C.width,C.height,C.depth,$,xe,C.data)):t.texImage3D(i.TEXTURE_3D,0,Ie,C.width,C.height,C.depth,0,$,xe,C.data);else if(U.isFramebufferTexture){if(Ke)if(Ge)t.texStorage2D(i.TEXTURE_2D,We,Ie,C.width,C.height);else{let qe=C.width,lt=C.height;for(let Zt=0;Zt<We;Zt++)t.texImage2D(i.TEXTURE_2D,Zt,Ie,qe,lt,0,$,xe,null),qe>>=1,lt>>=1}}else if(Ue.length>0&&fe){Ge&&Ke&&t.texStorage2D(i.TEXTURE_2D,We,Ie,Ue[0].width,Ue[0].height);for(let qe=0,lt=Ue.length;qe<lt;qe++)ie=Ue[qe],Ge?t.texSubImage2D(i.TEXTURE_2D,qe,0,0,$,xe,ie):t.texImage2D(i.TEXTURE_2D,qe,Ie,$,xe,ie);U.generateMipmaps=!1}else Ge?(Ke&&t.texStorage2D(i.TEXTURE_2D,We,Ie,C.width,C.height),t.texSubImage2D(i.TEXTURE_2D,0,0,0,$,xe,C)):t.texImage2D(i.TEXTURE_2D,0,Ie,$,xe,C);x(U,fe)&&v(ae),j.__version=se.version,U.onUpdate&&U.onUpdate(U)}N.__version=U.version}function ue(N,U,W,ae,V,se){let j=a.convert(W.format,W.colorSpace),Z=a.convert(W.type),ee=g(W.internalFormat,j,Z,W.colorSpace);if(!n.get(U).__hasExternalTextures){let pe=Math.max(1,U.width>>se),ge=Math.max(1,U.height>>se);V===i.TEXTURE_3D||V===i.TEXTURE_2D_ARRAY?t.texImage3D(V,se,ee,pe,ge,U.depth,0,j,Z,null):t.texImage2D(V,se,ee,pe,ge,0,j,Z,null)}t.bindFramebuffer(i.FRAMEBUFFER,N),le(U)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ae,V,n.get(W).__webglTexture,0,Q(U)):(V===i.TEXTURE_2D||V>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&V<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ae,V,n.get(W).__webglTexture,se),t.bindFramebuffer(i.FRAMEBUFFER,null)}function de(N,U,W){if(i.bindRenderbuffer(i.RENDERBUFFER,N),U.depthBuffer&&!U.stencilBuffer){let ae=o===!0?i.DEPTH_COMPONENT24:i.DEPTH_COMPONENT16;if(W||le(U)){let V=U.depthTexture;V&&V.isDepthTexture&&(V.type===Yi?ae=i.DEPTH_COMPONENT32F:V.type===ji&&(ae=i.DEPTH_COMPONENT24));let se=Q(U);le(U)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,se,ae,U.width,U.height):i.renderbufferStorageMultisample(i.RENDERBUFFER,se,ae,U.width,U.height)}else i.renderbufferStorage(i.RENDERBUFFER,ae,U.width,U.height);i.framebufferRenderbuffer(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.RENDERBUFFER,N)}else if(U.depthBuffer&&U.stencilBuffer){let ae=Q(U);W&&le(U)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,ae,i.DEPTH24_STENCIL8,U.width,U.height):le(U)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ae,i.DEPTH24_STENCIL8,U.width,U.height):i.renderbufferStorage(i.RENDERBUFFER,i.DEPTH_STENCIL,U.width,U.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.RENDERBUFFER,N)}else{let ae=U.isWebGLMultipleRenderTargets===!0?U.texture:[U.texture];for(let V=0;V<ae.length;V++){let se=ae[V],j=a.convert(se.format,se.colorSpace),Z=a.convert(se.type),ee=g(se.internalFormat,j,Z,se.colorSpace),pe=Q(U);W&&le(U)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,pe,ee,U.width,U.height):le(U)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,pe,ee,U.width,U.height):i.renderbufferStorage(i.RENDERBUFFER,ee,U.width,U.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function me(N){let U=n.get(N),W=N.isWebGLCubeRenderTarget===!0;if(N.depthTexture&&!U.__autoAllocateDepthBuffer){if(W)throw new Error("target.depthTexture not supported in Cube render targets");(function(ae,V){if(V&&V.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,ae),!V.depthTexture||!V.depthTexture.isDepthTexture)throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");n.get(V.depthTexture).__webglTexture&&V.depthTexture.image.width===V.width&&V.depthTexture.image.height===V.height||(V.depthTexture.image.width=V.width,V.depthTexture.image.height=V.height,V.depthTexture.needsUpdate=!0),J(V.depthTexture,0);let se=n.get(V.depthTexture).__webglTexture,j=Q(V);if(V.depthTexture.format===vr)le(V)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,se,0,j):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,se,0);else{if(V.depthTexture.format!==oa)throw new Error("Unknown depthTexture format");le(V)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,se,0,j):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,se,0)}})(U.__webglFramebuffer,N)}else if(W){U.__webglDepthbuffer=[];for(let ae=0;ae<6;ae++)t.bindFramebuffer(i.FRAMEBUFFER,U.__webglFramebuffer[ae]),U.__webglDepthbuffer[ae]=i.createRenderbuffer(),de(U.__webglDepthbuffer[ae],N,!1)}else t.bindFramebuffer(i.FRAMEBUFFER,U.__webglFramebuffer),U.__webglDepthbuffer=i.createRenderbuffer(),de(U.__webglDepthbuffer,N,!1);t.bindFramebuffer(i.FRAMEBUFFER,null)}function Q(N){return Math.min(r.maxSamples,N.samples)}function le(N){let U=n.get(N);return o&&N.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&U.__useRenderToTexture!==!1}function Pe(N,U){let W=N.colorSpace,ae=N.format,V=N.type;return N.isCompressedTexture===!0||N.isVideoTexture===!0||N.format===lc||W!==Ui&&W!==pi&&(Ft.getTransfer(W)===kt?o===!1?e.has("EXT_sRGB")===!0&&ae===ui?(N.format=lc,N.minFilter=Fn,N.generateMipmaps=!1):U=Eo.sRGBToLinear(U):ae===ui&&V===mr||console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",W)),U}this.allocateTextureUnit=function(){let N=G;return N>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+N+" texture units while this GPU supports only "+r.maxTextures),G+=1,N},this.resetTextureUnits=function(){G=0},this.setTexture2D=J,this.setTexture2DArray=function(N,U){let W=n.get(N);N.version>0&&W.__version!==N.version?Ce(W,N,U):t.bindTexture(i.TEXTURE_2D_ARRAY,W.__webglTexture,i.TEXTURE0+U)},this.setTexture3D=function(N,U){let W=n.get(N);N.version>0&&W.__version!==N.version?Ce(W,N,U):t.bindTexture(i.TEXTURE_3D,W.__webglTexture,i.TEXTURE0+U)},this.setTextureCube=function(N,U){let W=n.get(N);N.version>0&&W.__version!==N.version?(function(ae,V,se){if(V.image.length!==6)return;let j=ye(ae,V),Z=V.source;t.bindTexture(i.TEXTURE_CUBE_MAP,ae.__webglTexture,i.TEXTURE0+se);let ee=n.get(Z);if(Z.version!==ee.__version||j===!0){t.activeTexture(i.TEXTURE0+se);let pe=Ft.getPrimaries(Ft.workingColorSpace),ge=V.colorSpace===pi?null:Ft.getPrimaries(V.colorSpace),C=V.colorSpace===pi||pe===ge?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,V.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,V.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,C);let fe=V.isCompressedTexture||V.image[0].isCompressedTexture,$=V.image[0]&&V.image[0].isDataTexture,ie=[];for(let Qe=0;Qe<6;Qe++)ie[Qe]=fe||$?$?V.image[Qe].image:V.image[Qe]:M(V.image[Qe],!1,!0,r.maxCubemapSize),ie[Qe]=Pe(V,ie[Qe]);let xe=ie[0],Ie=m(xe)||o,Ue=a.convert(V.format,V.colorSpace),Ge=a.convert(V.type),Ke=g(V.internalFormat,Ue,Ge,V.colorSpace),We=o&&V.isVideoTexture!==!0,qe=ee.__version===void 0||j===!0,lt,Zt=w(V,xe,Ie);if(te(i.TEXTURE_CUBE_MAP,V,Ie),fe){We&&qe&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Zt,Ke,xe.width,xe.height);for(let Qe=0;Qe<6;Qe++){lt=ie[Qe].mipmaps;for(let Et=0;Et<lt.length;Et++){let mt=lt[Et];V.format!==ui?Ue!==null?We?t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Qe,Et,0,0,mt.width,mt.height,Ue,mt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Qe,Et,Ke,mt.width,mt.height,0,mt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):We?t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Qe,Et,0,0,mt.width,mt.height,Ue,Ge,mt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Qe,Et,Ke,mt.width,mt.height,0,Ue,Ge,mt.data)}}}else{lt=V.mipmaps,We&&qe&&(lt.length>0&&Zt++,t.texStorage2D(i.TEXTURE_CUBE_MAP,Zt,Ke,ie[0].width,ie[0].height));for(let Qe=0;Qe<6;Qe++)if($){We?t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Qe,0,0,0,ie[Qe].width,ie[Qe].height,Ue,Ge,ie[Qe].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Qe,0,Ke,ie[Qe].width,ie[Qe].height,0,Ue,Ge,ie[Qe].data);for(let Et=0;Et<lt.length;Et++){let mt=lt[Et].image[Qe].image;We?t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Qe,Et+1,0,0,mt.width,mt.height,Ue,Ge,mt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Qe,Et+1,Ke,mt.width,mt.height,0,Ue,Ge,mt.data)}}else{We?t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Qe,0,0,0,Ue,Ge,ie[Qe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Qe,0,Ke,Ue,Ge,ie[Qe]);for(let Et=0;Et<lt.length;Et++){let mt=lt[Et];We?t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Qe,Et+1,0,0,Ue,Ge,mt.image[Qe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Qe,Et+1,Ke,Ue,Ge,mt.image[Qe])}}}x(V,Ie)&&v(i.TEXTURE_CUBE_MAP),ee.__version=Z.version,V.onUpdate&&V.onUpdate(V)}ae.__version=V.version})(W,N,U):t.bindTexture(i.TEXTURE_CUBE_MAP,W.__webglTexture,i.TEXTURE0+U)},this.rebindTextures=function(N,U,W){let ae=n.get(N);U!==void 0&&ue(ae.__webglFramebuffer,N,N.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),W!==void 0&&me(N)},this.setupRenderTarget=function(N){let U=N.texture,W=n.get(N),ae=n.get(U);N.addEventListener("dispose",O),N.isWebGLMultipleRenderTargets!==!0&&(ae.__webglTexture===void 0&&(ae.__webglTexture=i.createTexture()),ae.__version=U.version,s.memory.textures++);let V=N.isWebGLCubeRenderTarget===!0,se=N.isWebGLMultipleRenderTargets===!0,j=m(N)||o;if(V){W.__webglFramebuffer=[];for(let Z=0;Z<6;Z++)if(o&&U.mipmaps&&U.mipmaps.length>0){W.__webglFramebuffer[Z]=[];for(let ee=0;ee<U.mipmaps.length;ee++)W.__webglFramebuffer[Z][ee]=i.createFramebuffer()}else W.__webglFramebuffer[Z]=i.createFramebuffer()}else{if(o&&U.mipmaps&&U.mipmaps.length>0){W.__webglFramebuffer=[];for(let Z=0;Z<U.mipmaps.length;Z++)W.__webglFramebuffer[Z]=i.createFramebuffer()}else W.__webglFramebuffer=i.createFramebuffer();if(se)if(r.drawBuffers){let Z=N.texture;for(let ee=0,pe=Z.length;ee<pe;ee++){let ge=n.get(Z[ee]);ge.__webglTexture===void 0&&(ge.__webglTexture=i.createTexture(),s.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(o&&N.samples>0&&le(N)===!1){let Z=se?U:[U];W.__webglMultisampledFramebuffer=i.createFramebuffer(),W.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let ee=0;ee<Z.length;ee++){let pe=Z[ee];W.__webglColorRenderbuffer[ee]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,W.__webglColorRenderbuffer[ee]);let ge=a.convert(pe.format,pe.colorSpace),C=a.convert(pe.type),fe=g(pe.internalFormat,ge,C,pe.colorSpace,N.isXRRenderTarget===!0),$=Q(N);i.renderbufferStorageMultisample(i.RENDERBUFFER,$,fe,N.width,N.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ee,i.RENDERBUFFER,W.__webglColorRenderbuffer[ee])}i.bindRenderbuffer(i.RENDERBUFFER,null),N.depthBuffer&&(W.__webglDepthRenderbuffer=i.createRenderbuffer(),de(W.__webglDepthRenderbuffer,N,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(V){t.bindTexture(i.TEXTURE_CUBE_MAP,ae.__webglTexture),te(i.TEXTURE_CUBE_MAP,U,j);for(let Z=0;Z<6;Z++)if(o&&U.mipmaps&&U.mipmaps.length>0)for(let ee=0;ee<U.mipmaps.length;ee++)ue(W.__webglFramebuffer[Z][ee],N,U,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,ee);else ue(W.__webglFramebuffer[Z],N,U,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0);x(U,j)&&v(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(se){let Z=N.texture;for(let ee=0,pe=Z.length;ee<pe;ee++){let ge=Z[ee],C=n.get(ge);t.bindTexture(i.TEXTURE_2D,C.__webglTexture),te(i.TEXTURE_2D,ge,j),ue(W.__webglFramebuffer,N,ge,i.COLOR_ATTACHMENT0+ee,i.TEXTURE_2D,0),x(ge,j)&&v(i.TEXTURE_2D)}t.unbindTexture()}else{let Z=i.TEXTURE_2D;if((N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(o?Z=N.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),t.bindTexture(Z,ae.__webglTexture),te(Z,U,j),o&&U.mipmaps&&U.mipmaps.length>0)for(let ee=0;ee<U.mipmaps.length;ee++)ue(W.__webglFramebuffer[ee],N,U,i.COLOR_ATTACHMENT0,Z,ee);else ue(W.__webglFramebuffer,N,U,i.COLOR_ATTACHMENT0,Z,0);x(U,j)&&v(Z),t.unbindTexture()}N.depthBuffer&&me(N)},this.updateRenderTargetMipmap=function(N){let U=m(N)||o,W=N.isWebGLMultipleRenderTargets===!0?N.texture:[N.texture];for(let ae=0,V=W.length;ae<V;ae++){let se=W[ae];if(x(se,U)){let j=N.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:i.TEXTURE_2D,Z=n.get(se).__webglTexture;t.bindTexture(j,Z),v(j),t.unbindTexture()}}},this.updateMultisampleRenderTarget=function(N){if(o&&N.samples>0&&le(N)===!1){let U=N.isWebGLMultipleRenderTargets?N.texture:[N.texture],W=N.width,ae=N.height,V=i.COLOR_BUFFER_BIT,se=[],j=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Z=n.get(N),ee=N.isWebGLMultipleRenderTargets===!0;if(ee)for(let pe=0;pe<U.length;pe++)t.bindFramebuffer(i.FRAMEBUFFER,Z.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+pe,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Z.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+pe,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Z.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Z.__webglFramebuffer);for(let pe=0;pe<U.length;pe++){se.push(i.COLOR_ATTACHMENT0+pe),N.depthBuffer&&se.push(j);let ge=Z.__ignoreDepthValues!==void 0&&Z.__ignoreDepthValues;if(ge===!1&&(N.depthBuffer&&(V|=i.DEPTH_BUFFER_BIT),N.stencilBuffer&&(V|=i.STENCIL_BUFFER_BIT)),ee&&i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Z.__webglColorRenderbuffer[pe]),ge===!0&&(i.invalidateFramebuffer(i.READ_FRAMEBUFFER,[j]),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[j])),ee){let C=n.get(U[pe]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,C,0)}i.blitFramebuffer(0,0,W,ae,0,0,W,ae,V,i.NEAREST),c&&i.invalidateFramebuffer(i.READ_FRAMEBUFFER,se)}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ee)for(let pe=0;pe<U.length;pe++){t.bindFramebuffer(i.FRAMEBUFFER,Z.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+pe,i.RENDERBUFFER,Z.__webglColorRenderbuffer[pe]);let ge=n.get(U[pe]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Z.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+pe,i.TEXTURE_2D,ge,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Z.__webglMultisampledFramebuffer)}},this.setupDepthRenderbuffer=me,this.setupFrameBufferTexture=ue,this.useMultisampledRTT=le}function lm(i,e,t){let n=t.isWebGL2;return{convert:function(r,a=""){let s,o=Ft.getTransfer(a);if(r===mr)return i.UNSIGNED_BYTE;if(r===Eu)return i.UNSIGNED_SHORT_4_4_4_4;if(r===Tu)return i.UNSIGNED_SHORT_5_5_5_1;if(r===1010)return i.BYTE;if(r===1011)return i.SHORT;if(r===oh)return i.UNSIGNED_SHORT;if(r===Su)return i.INT;if(r===ji)return i.UNSIGNED_INT;if(r===Yi)return i.FLOAT;if(r===$n)return n?i.HALF_FLOAT:(s=e.get("OES_texture_half_float"),s!==null?s.HALF_FLOAT_OES:null);if(r===1021)return i.ALPHA;if(r===ui)return i.RGBA;if(r===1024)return i.LUMINANCE;if(r===1025)return i.LUMINANCE_ALPHA;if(r===vr)return i.DEPTH_COMPONENT;if(r===oa)return i.DEPTH_STENCIL;if(r===lc)return s=e.get("EXT_sRGB"),s!==null?s.SRGB_ALPHA_EXT:null;if(r===1028)return i.RED;if(r===wu)return i.RED_INTEGER;if(r===1030)return i.RG;if(r===Au)return i.RG_INTEGER;if(r===Ru)return i.RGBA_INTEGER;if(r===_l||r===Ml||r===xl||r===bl)if(o===kt){if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s===null)return null;if(r===_l)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===Ml)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===xl)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===bl)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else{if(s=e.get("WEBGL_compressed_texture_s3tc"),s===null)return null;if(r===_l)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===Ml)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===xl)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===bl)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}if(r===zh||r===Hh||r===kh||r===Gh){if(s=e.get("WEBGL_compressed_texture_pvrtc"),s===null)return null;if(r===zh)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===Hh)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===kh)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===Gh)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}if(r===Cu)return s=e.get("WEBGL_compressed_texture_etc1"),s!==null?s.COMPRESSED_RGB_ETC1_WEBGL:null;if(r===Vh||r===Wh){if(s=e.get("WEBGL_compressed_texture_etc"),s===null)return null;if(r===Vh)return o===kt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(r===Wh)return o===kt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}if(r===Xh||r===jh||r===Yh||r===qh||r===Zh||r===Jh||r===Kh||r===Qh||r===$h||r===ed||r===td||r===nd||r===id||r===rd){if(s=e.get("WEBGL_compressed_texture_astc"),s===null)return null;if(r===Xh)return o===kt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===jh)return o===kt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===Yh)return o===kt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===qh)return o===kt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===Zh)return o===kt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===Jh)return o===kt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===Kh)return o===kt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===Qh)return o===kt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===$h)return o===kt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===ed)return o===kt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===td)return o===kt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===nd)return o===kt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===id)return o===kt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===rd)return o===kt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}if(r===Sl||r===ad||r===sd){if(s=e.get("EXT_texture_compression_bptc"),s===null)return null;if(r===Sl)return o===kt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===ad)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===sd)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}if(r===36283||r===od||r===ld||r===cd){if(s=e.get("EXT_texture_compression_rgtc"),s===null)return null;if(r===Sl)return s.COMPRESSED_RED_RGTC1_EXT;if(r===od)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===ld)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===cd)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}return r===gr?n?i.UNSIGNED_INT_24_8:(s=e.get("WEBGL_depth_texture"),s!==null?s.UNSIGNED_INT_24_8_WEBGL:null):i[r]!==void 0?i[r]:null}}}var Sc=class extends pn{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},Qt=class extends Yt{constructor(){super(),this.isGroup=!0,this.type="Group"}},cm={type:"move"},$a=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Qt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Qt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Qt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,a=null,s=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){s=!0;for(let M of e.hand.values()){let m=t.getJointPose(M,n),x=this._getHandJoint(c,M);m!==null&&(x.matrix.fromArray(m.transform.matrix),x.matrix.decompose(x.position,x.rotation,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=m.radius),x.visible=m!==null}let h=c.joints["index-finger-tip"],p=c.joints["thumb-tip"],u=h.position.distanceTo(p.position),f=.02,y=.005;c.inputState.pinching&&u>f+y?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=f-y&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(a=t.getPose(e.gripSpace,n),a!==null&&(l.matrix.fromArray(a.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,a.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(a.linearVelocity)):l.hasLinearVelocity=!1,a.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(a.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&a!==null&&(r=a),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(cm)))}return o!==null&&(o.visible=r!==null),l!==null&&(l.visible=a!==null),c!==null&&(c.visible=s!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Qt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Ec=class extends Qi{constructor(e,t){super();let n=this,r=null,a=1,s=null,o="local-floor",l=1,c=null,h=null,p=null,u=null,f=null,y=null,M=t.getContextAttributes(),m=null,x=null,v=[],g=[],w=new be,R=null,A=new pn;A.layers.enable(1),A.viewport=new Ot;let O=new pn;O.layers.enable(2),O.viewport=new Ot;let X=[A,O],G=new Sc;G.layers.enable(1),G.layers.enable(2);let J=null,ne=null;function H(Q){let le=g.indexOf(Q.inputSource);if(le===-1)return;let Pe=v[le];Pe!==void 0&&(Pe.update(Q.inputSource,Q.frame,c||s),Pe.dispatchEvent({type:Q.type,data:Q.inputSource}))}function K(){r.removeEventListener("select",H),r.removeEventListener("selectstart",H),r.removeEventListener("selectend",H),r.removeEventListener("squeeze",H),r.removeEventListener("squeezestart",H),r.removeEventListener("squeezeend",H),r.removeEventListener("end",K),r.removeEventListener("inputsourceschange",te);for(let Q=0;Q<v.length;Q++){let le=g[Q];le!==null&&(g[Q]=null,v[Q].disconnect(le))}J=null,ne=null,e.setRenderTarget(m),f=null,u=null,p=null,r=null,x=null,me.stop(),n.isPresenting=!1,e.setPixelRatio(R),e.setSize(w.width,w.height,!1),n.dispatchEvent({type:"sessionend"})}function te(Q){for(let le=0;le<Q.removed.length;le++){let Pe=Q.removed[le],N=g.indexOf(Pe);N>=0&&(g[N]=null,v[N].disconnect(Pe))}for(let le=0;le<Q.added.length;le++){let Pe=Q.added[le],N=g.indexOf(Pe);if(N===-1){for(let W=0;W<v.length;W++){if(W>=g.length){g.push(Pe),N=W;break}if(g[W]===null){g[W]=Pe,N=W;break}}if(N===-1)break}let U=v[N];U&&U.connect(Pe)}}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Q){let le=v[Q];return le===void 0&&(le=new $a,v[Q]=le),le.getTargetRaySpace()},this.getControllerGrip=function(Q){let le=v[Q];return le===void 0&&(le=new $a,v[Q]=le),le.getGripSpace()},this.getHand=function(Q){let le=v[Q];return le===void 0&&(le=new $a,v[Q]=le),le.getHandSpace()},this.setFramebufferScaleFactor=function(Q){a=Q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Q){o=Q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||s},this.setReferenceSpace=function(Q){c=Q},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return p},this.getFrame=function(){return y},this.getSession=function(){return r},this.setSession=async function(Q){if(r=Q,r!==null){if(m=e.getRenderTarget(),r.addEventListener("select",H),r.addEventListener("selectstart",H),r.addEventListener("selectend",H),r.addEventListener("squeeze",H),r.addEventListener("squeezestart",H),r.addEventListener("squeezeend",H),r.addEventListener("end",K),r.addEventListener("inputsourceschange",te),M.xrCompatible!==!0&&await t.makeXRCompatible(),R=e.getPixelRatio(),e.getSize(w),r.renderState.layers===void 0||e.capabilities.isWebGL2===!1){let le={antialias:r.renderState.layers!==void 0||M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:a};f=new XRWebGLLayer(r,t,le),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),x=new wn(f.framebufferWidth,f.framebufferHeight,{format:ui,type:mr,colorSpace:e.outputColorSpace,stencilBuffer:M.stencil})}else{let le=null,Pe=null,N=null;M.depth&&(N=M.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,le=M.stencil?oa:vr,Pe=M.stencil?gr:ji);let U={colorFormat:t.RGBA8,depthFormat:N,scaleFactor:a};p=new XRWebGLBinding(r,t),u=p.createProjectionLayer(U),r.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),x=new wn(u.textureWidth,u.textureHeight,{format:ui,type:mr,depthTexture:new Io(u.textureWidth,u.textureHeight,Pe,void 0,void 0,void 0,void 0,void 0,void 0,le),stencilBuffer:M.stencil,colorSpace:e.outputColorSpace,samples:M.antialias?4:0}),e.properties.get(x).__ignoreDepthValues=u.ignoreDepthValues}x.isXRRenderTarget=!0,this.setFoveation(l),c=null,s=await r.requestReferenceSpace(o),me.setContext(r),me.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode};let ye=new I,Ce=new I;function ue(Q,le){le===null?Q.matrixWorld.copy(Q.matrix):Q.matrixWorld.multiplyMatrices(le.matrixWorld,Q.matrix),Q.matrixWorldInverse.copy(Q.matrixWorld).invert()}this.updateCamera=function(Q){if(r===null)return;G.near=O.near=A.near=Q.near,G.far=O.far=A.far=Q.far,J===G.near&&ne===G.far||(r.updateRenderState({depthNear:G.near,depthFar:G.far}),J=G.near,ne=G.far);let le=Q.parent,Pe=G.cameras;ue(G,le);for(let N=0;N<Pe.length;N++)ue(Pe[N],le);Pe.length===2?(function(N,U,W){ye.setFromMatrixPosition(U.matrixWorld),Ce.setFromMatrixPosition(W.matrixWorld);let ae=ye.distanceTo(Ce),V=U.projectionMatrix.elements,se=W.projectionMatrix.elements,j=V[14]/(V[10]-1),Z=V[14]/(V[10]+1),ee=(V[9]+1)/V[5],pe=(V[9]-1)/V[5],ge=(V[8]-1)/V[0],C=(se[8]+1)/se[0],fe=j*ge,$=j*C,ie=ae/(-ge+C),xe=ie*-ge;U.matrixWorld.decompose(N.position,N.quaternion,N.scale),N.translateX(xe),N.translateZ(ie),N.matrixWorld.compose(N.position,N.quaternion,N.scale),N.matrixWorldInverse.copy(N.matrixWorld).invert();let Ie=j+ie,Ue=Z+ie,Ge=fe-xe,Ke=$+(ae-xe),We=ee*Z/Ue*Ie,qe=pe*Z/Ue*Ie;N.projectionMatrix.makePerspective(Ge,Ke,We,qe,Ie,Ue),N.projectionMatrixInverse.copy(N.projectionMatrix).invert()})(G,A,O):G.projectionMatrix.copy(A.projectionMatrix),(function(N,U,W){W===null?N.matrix.copy(U.matrixWorld):(N.matrix.copy(W.matrixWorld),N.matrix.invert(),N.matrix.multiply(U.matrixWorld)),N.matrix.decompose(N.position,N.quaternion,N.scale),N.updateMatrixWorld(!0),N.projectionMatrix.copy(U.projectionMatrix),N.projectionMatrixInverse.copy(U.projectionMatrixInverse),N.isPerspectiveCamera&&(N.fov=2*ca*Math.atan(1/N.projectionMatrix.elements[5]),N.zoom=1)})(Q,G,le)},this.getCamera=function(){return G},this.getFoveation=function(){if(u!==null||f!==null)return l},this.setFoveation=function(Q){l=Q,u!==null&&(u.fixedFoveation=Q),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Q)};let de=null,me=new Du;me.setAnimationLoop((function(Q,le){if(h=le.getViewerPose(c||s),y=le,h!==null){let Pe=h.views;f!==null&&(e.setRenderTargetFramebuffer(x,f.framebuffer),e.setRenderTarget(x));let N=!1;Pe.length!==G.cameras.length&&(G.cameras.length=0,N=!0);for(let U=0;U<Pe.length;U++){let W=Pe[U],ae=null;if(f!==null)ae=f.getViewport(W);else{let se=p.getViewSubImage(u,W);ae=se.viewport,U===0&&(e.setRenderTargetTextures(x,se.colorTexture,u.ignoreDepthValues?void 0:se.depthStencilTexture),e.setRenderTarget(x))}let V=X[U];V===void 0&&(V=new pn,V.layers.enable(U),V.viewport=new Ot,X[U]=V),V.matrix.fromArray(W.transform.matrix),V.matrix.decompose(V.position,V.quaternion,V.scale),V.projectionMatrix.fromArray(W.projectionMatrix),V.projectionMatrixInverse.copy(V.projectionMatrix).invert(),V.viewport.set(ae.x,ae.y,ae.width,ae.height),U===0&&(G.matrix.copy(V.matrix),G.matrix.decompose(G.position,G.quaternion,G.scale)),N===!0&&G.cameras.push(V)}}for(let Pe=0;Pe<v.length;Pe++){let N=g[Pe],U=v[Pe];N!==null&&U!==void 0&&U.update(N,le,c||s)}de&&de(Q,le),le.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:le}),y=null})),this.setAnimationLoop=function(Q){de=Q},this.dispose=function(){}}};function hm(i,e){function t(r,a){r.matrixAutoUpdate===!0&&r.updateMatrix(),a.value.copy(r.matrix)}function n(r,a){r.opacity.value=a.opacity,a.color&&r.diffuse.value.copy(a.color),a.emissive&&r.emissive.value.copy(a.emissive).multiplyScalar(a.emissiveIntensity),a.map&&(r.map.value=a.map,t(a.map,r.mapTransform)),a.alphaMap&&(r.alphaMap.value=a.alphaMap,t(a.alphaMap,r.alphaMapTransform)),a.bumpMap&&(r.bumpMap.value=a.bumpMap,t(a.bumpMap,r.bumpMapTransform),r.bumpScale.value=a.bumpScale,a.side===Mn&&(r.bumpScale.value*=-1)),a.normalMap&&(r.normalMap.value=a.normalMap,t(a.normalMap,r.normalMapTransform),r.normalScale.value.copy(a.normalScale),a.side===Mn&&r.normalScale.value.negate()),a.displacementMap&&(r.displacementMap.value=a.displacementMap,t(a.displacementMap,r.displacementMapTransform),r.displacementScale.value=a.displacementScale,r.displacementBias.value=a.displacementBias),a.emissiveMap&&(r.emissiveMap.value=a.emissiveMap,t(a.emissiveMap,r.emissiveMapTransform)),a.specularMap&&(r.specularMap.value=a.specularMap,t(a.specularMap,r.specularMapTransform)),a.alphaTest>0&&(r.alphaTest.value=a.alphaTest);let s=e.get(a).envMap;if(s&&(r.envMap.value=s,r.flipEnvMap.value=s.isCubeTexture&&s.isRenderTargetTexture===!1?-1:1,r.reflectivity.value=a.reflectivity,r.ior.value=a.ior,r.refractionRatio.value=a.refractionRatio),a.lightMap){r.lightMap.value=a.lightMap;let o=i._useLegacyLights===!0?Math.PI:1;r.lightMapIntensity.value=a.lightMapIntensity*o,t(a.lightMap,r.lightMapTransform)}a.aoMap&&(r.aoMap.value=a.aoMap,r.aoMapIntensity.value=a.aoMapIntensity,t(a.aoMap,r.aoMapTransform))}return{refreshFogUniforms:function(r,a){a.color.getRGB(r.fogColor.value,Uu(i)),a.isFog?(r.fogNear.value=a.near,r.fogFar.value=a.far):a.isFogExp2&&(r.fogDensity.value=a.density)},refreshMaterialUniforms:function(r,a,s,o,l){a.isMeshBasicMaterial||a.isMeshLambertMaterial?n(r,a):a.isMeshToonMaterial?(n(r,a),(function(c,h){h.gradientMap&&(c.gradientMap.value=h.gradientMap)})(r,a)):a.isMeshPhongMaterial?(n(r,a),(function(c,h){c.specular.value.copy(h.specular),c.shininess.value=Math.max(h.shininess,1e-4)})(r,a)):a.isMeshStandardMaterial?(n(r,a),(function(c,h){c.metalness.value=h.metalness,h.metalnessMap&&(c.metalnessMap.value=h.metalnessMap,t(h.metalnessMap,c.metalnessMapTransform)),c.roughness.value=h.roughness,h.roughnessMap&&(c.roughnessMap.value=h.roughnessMap,t(h.roughnessMap,c.roughnessMapTransform)),e.get(h).envMap&&(c.envMapIntensity.value=h.envMapIntensity)})(r,a),a.isMeshPhysicalMaterial&&(function(c,h,p){c.ior.value=h.ior,h.sheen>0&&(c.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),c.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(c.sheenColorMap.value=h.sheenColorMap,t(h.sheenColorMap,c.sheenColorMapTransform)),h.sheenRoughnessMap&&(c.sheenRoughnessMap.value=h.sheenRoughnessMap,t(h.sheenRoughnessMap,c.sheenRoughnessMapTransform))),h.clearcoat>0&&(c.clearcoat.value=h.clearcoat,c.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(c.clearcoatMap.value=h.clearcoatMap,t(h.clearcoatMap,c.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(c.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,t(h.clearcoatRoughnessMap,c.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(c.clearcoatNormalMap.value=h.clearcoatNormalMap,t(h.clearcoatNormalMap,c.clearcoatNormalMapTransform),c.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===Mn&&c.clearcoatNormalScale.value.negate())),h.iridescence>0&&(c.iridescence.value=h.iridescence,c.iridescenceIOR.value=h.iridescenceIOR,c.iridescenceThicknessMinimum.value=h.iridescenceThicknessRange[0],c.iridescenceThicknessMaximum.value=h.iridescenceThicknessRange[1],h.iridescenceMap&&(c.iridescenceMap.value=h.iridescenceMap,t(h.iridescenceMap,c.iridescenceMapTransform)),h.iridescenceThicknessMap&&(c.iridescenceThicknessMap.value=h.iridescenceThicknessMap,t(h.iridescenceThicknessMap,c.iridescenceThicknessMapTransform))),h.transmission>0&&(c.transmission.value=h.transmission,c.transmissionSamplerMap.value=p.texture,c.transmissionSamplerSize.value.set(p.width,p.height),h.transmissionMap&&(c.transmissionMap.value=h.transmissionMap,t(h.transmissionMap,c.transmissionMapTransform)),c.thickness.value=h.thickness,h.thicknessMap&&(c.thicknessMap.value=h.thicknessMap,t(h.thicknessMap,c.thicknessMapTransform)),c.attenuationDistance.value=h.attenuationDistance,c.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(c.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(c.anisotropyMap.value=h.anisotropyMap,t(h.anisotropyMap,c.anisotropyMapTransform))),c.specularIntensity.value=h.specularIntensity,c.specularColor.value.copy(h.specularColor),h.specularColorMap&&(c.specularColorMap.value=h.specularColorMap,t(h.specularColorMap,c.specularColorMapTransform)),h.specularIntensityMap&&(c.specularIntensityMap.value=h.specularIntensityMap,t(h.specularIntensityMap,c.specularIntensityMapTransform))})(r,a,l)):a.isMeshMatcapMaterial?(n(r,a),(function(c,h){h.matcap&&(c.matcap.value=h.matcap)})(r,a)):a.isMeshDepthMaterial?n(r,a):a.isMeshDistanceMaterial?(n(r,a),(function(c,h){let p=e.get(h).light;c.referencePosition.value.setFromMatrixPosition(p.matrixWorld),c.nearDistance.value=p.shadow.camera.near,c.farDistance.value=p.shadow.camera.far})(r,a)):a.isMeshNormalMaterial?n(r,a):a.isLineBasicMaterial?((function(c,h){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,h.map&&(c.map.value=h.map,t(h.map,c.mapTransform))})(r,a),a.isLineDashedMaterial&&(function(c,h){c.dashSize.value=h.dashSize,c.totalSize.value=h.dashSize+h.gapSize,c.scale.value=h.scale})(r,a)):a.isPointsMaterial?(function(c,h,p,u){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,c.size.value=h.size*p,c.scale.value=.5*u,h.map&&(c.map.value=h.map,t(h.map,c.uvTransform)),h.alphaMap&&(c.alphaMap.value=h.alphaMap,t(h.alphaMap,c.alphaMapTransform)),h.alphaTest>0&&(c.alphaTest.value=h.alphaTest)})(r,a,s,o):a.isSpriteMaterial?(function(c,h){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,c.rotation.value=h.rotation,h.map&&(c.map.value=h.map,t(h.map,c.mapTransform)),h.alphaMap&&(c.alphaMap.value=h.alphaMap,t(h.alphaMap,c.alphaMapTransform)),h.alphaTest>0&&(c.alphaTest.value=h.alphaTest)})(r,a):a.isShadowMaterial?(r.color.value.copy(a.color),r.opacity.value=a.opacity):a.isShaderMaterial&&(a.uniformsNeedUpdate=!1)}}}function dm(i,e,t,n){let r={},a={},s=[],o=t.isWebGL2?i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS):0;function l(p,u,f,y){let M=p.value,m=u+"_"+f;if(y[m]===void 0)return y[m]=typeof M=="number"||typeof M=="boolean"?M:M.clone(),!0;{let x=y[m];if(typeof M=="number"||typeof M=="boolean"){if(x!==M)return y[m]=M,!0}else if(x.equals(M)===!1)return x.copy(M),!0}return!1}function c(p){let u={boundary:0,storage:0};return typeof p=="number"||typeof p=="boolean"?(u.boundary=4,u.storage=4):p.isVector2?(u.boundary=8,u.storage=8):p.isVector3||p.isColor?(u.boundary=16,u.storage=12):p.isVector4?(u.boundary=16,u.storage=16):p.isMatrix3?(u.boundary=48,u.storage=48):p.isMatrix4?(u.boundary=64,u.storage=64):p.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",p),u}function h(p){let u=p.target;u.removeEventListener("dispose",h);let f=s.indexOf(u.__bindingPointIndex);s.splice(f,1),i.deleteBuffer(r[u.id]),delete r[u.id],delete a[u.id]}return{bind:function(p,u){let f=u.program;n.uniformBlockBinding(p,f)},update:function(p,u){let f=r[p.id];f===void 0&&((function(m){let x=m.uniforms,v=0,g=16;for(let R=0,A=x.length;R<A;R++){let O=Array.isArray(x[R])?x[R]:[x[R]];for(let X=0,G=O.length;X<G;X++){let J=O[X],ne=Array.isArray(J.value)?J.value:[J.value];for(let H=0,K=ne.length;H<K;H++){let te=c(ne[H]),ye=v%g;ye!==0&&g-ye<te.boundary&&(v+=g-ye),J.__data=new Float32Array(te.storage/Float32Array.BYTES_PER_ELEMENT),J.__offset=v,v+=te.storage}}}let w=v%g;w>0&&(v+=g-w),m.__size=v,m.__cache={}})(p),f=(function(m){let x=(function(){for(let R=0;R<o;R++)if(s.indexOf(R)===-1)return s.push(R),R;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0})();m.__bindingPointIndex=x;let v=i.createBuffer(),g=m.__size,w=m.usage;return i.bindBuffer(i.UNIFORM_BUFFER,v),i.bufferData(i.UNIFORM_BUFFER,g,w),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,x,v),v})(p),r[p.id]=f,p.addEventListener("dispose",h));let y=u.program;n.updateUBOMapping(p,y);let M=e.render.frame;a[p.id]!==M&&((function(m){let x=r[m.id],v=m.uniforms,g=m.__cache;i.bindBuffer(i.UNIFORM_BUFFER,x);for(let w=0,R=v.length;w<R;w++){let A=Array.isArray(v[w])?v[w]:[v[w]];for(let O=0,X=A.length;O<X;O++){let G=A[O];if(l(G,w,O,g)===!0){let J=G.__offset,ne=Array.isArray(G.value)?G.value:[G.value],H=0;for(let K=0;K<ne.length;K++){let te=ne[K],ye=c(te);typeof te=="number"||typeof te=="boolean"?(G.__data[0]=te,i.bufferSubData(i.UNIFORM_BUFFER,J+H,G.__data)):te.isMatrix3?(G.__data[0]=te.elements[0],G.__data[1]=te.elements[1],G.__data[2]=te.elements[2],G.__data[3]=0,G.__data[4]=te.elements[3],G.__data[5]=te.elements[4],G.__data[6]=te.elements[5],G.__data[7]=0,G.__data[8]=te.elements[6],G.__data[9]=te.elements[7],G.__data[10]=te.elements[8],G.__data[11]=0):(te.toArray(G.__data,H),H+=ye.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,J,G.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)})(p),a[p.id]=M)},dispose:function(){for(let p in r)i.deleteBuffer(r[p]);s=[],r={},a={}}}}var as=class{constructor(e={}){let{canvas:t=Mp(),context:n=null,depth:r=!0,stencil:a=!0,alpha:s=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:p=!1}=e,u;this.isWebGLRenderer=!0,u=n!==null?n.getContextAttributes().alpha:s;let f=new Uint32Array(4),y=new Int32Array(4),M=null,m=null,x=[],v=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Vt,this._useLegacyLights=!1,this.toneMapping=Zi,this.toneMappingExposure=1;let g=this,w=!1,R=0,A=0,O=null,X=-1,G=null,J=new Ot,ne=new Ot,H=null,K=new Ye(0),te=0,ye=t.width,Ce=t.height,ue=1,de=null,me=null,Q=new Ot(0,0,ye,Ce),le=new Ot(0,0,ye,Ce),Pe=!1,N=new ua,U=!1,W=!1,ae=null,V=new yt,se=new be,j=new I,Z={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function ee(){return O===null?ue:1}let pe,ge,C,fe,$,ie,xe,Ie,Ue,Ge,Ke,We,qe,lt,Zt,Qe,Et,mt,Er,ai,vi,An,fn,He,he=n;function Ni(B,ce){for(let ve=0;ve<B.length;ve++){let Te=B[ve],_e=t.getContext(Te,ce);if(_e!==null)return _e}return null}try{let B={alpha:!0,depth:r,stencil:a,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:p};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r160"),t.addEventListener("webglcontextlost",si,!1),t.addEventListener("webglcontextrestored",_s,!1),t.addEventListener("webglcontextcreationerror",Ms,!1),he===null){let ce=["webgl2","webgl","experimental-webgl"];if(g.isWebGL1Renderer===!0&&ce.shift(),he=Ni(ce,B),he===null)throw Ni(ce)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext<"u"&&he instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),he.getShaderPrecisionFormat===void 0&&(he.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(B){throw console.error("THREE.WebGLRenderer: "+B.message),B}function er(){pe=new Xp(he),ge=new kp(he,pe,e),pe.init(ge),An=new lm(he,pe,ge),C=new sm(he,pe,ge),fe=new qp(he),$=new Kf,ie=new om(he,pe,C,$,ge,An,fe),xe=new Vp(g),Ie=new Wp(g),Ue=new Bp(he,ge),fn=new zp(he,pe,Ue,ge),Ge=new jp(he,Ue,fe,fn),Ke=new Qp(he,Ge,Ue,fe),Er=new Kp(he,ge,ie),Qe=new Gp($),We=new Jf(g,xe,Ie,pe,ge,fn,Qe),qe=new hm(g,$),lt=new $f,Zt=new rm(pe,ge),mt=new Fp(g,xe,Ie,C,Ke,u,l),Et=new am(g,Ke,ge),He=new dm(he,fe,ge,C),ai=new Hp(he,pe,fe,ge),vi=new Yp(he,pe,fe,ge),fe.programs=We.programs,g.capabilities=ge,g.extensions=pe,g.properties=$,g.renderLists=lt,g.shadowMap=Et,g.state=C,g.info=fe}er();let an=new Ec(g,he);function si(B){B.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),w=!0}function _s(){console.log("THREE.WebGLRenderer: Context Restored."),w=!1;let B=fe.autoReset,ce=Et.enabled,ve=Et.autoUpdate,Te=Et.needsUpdate,_e=Et.type;er(),fe.autoReset=B,Et.enabled=ce,Et.autoUpdate=ve,Et.needsUpdate=Te,Et.type=_e}function Ms(B){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",B.statusMessage)}function Ca(B){let ce=B.target;ce.removeEventListener("dispose",Ca),(function(ve){(function(Te){let _e=$.get(Te).programs;_e!==void 0&&(_e.forEach((function(ze){We.releaseProgram(ze)})),Te.isShaderMaterial&&We.releaseShaderCache(Te))})(ve),$.remove(ve)})(ce)}function dn(B,ce,ve){B.transparent===!0&&B.side===2&&B.forceSinglePass===!1?(B.side=Mn,B.needsUpdate=!0,wr(B,ce,ve),B.side=Ki,B.needsUpdate=!0,wr(B,ce,ve),B.side=2):wr(B,ce,ve)}this.xr=an,this.getContext=function(){return he},this.getContextAttributes=function(){return he.getContextAttributes()},this.forceContextLoss=function(){let B=pe.get("WEBGL_lose_context");B&&B.loseContext()},this.forceContextRestore=function(){let B=pe.get("WEBGL_lose_context");B&&B.restoreContext()},this.getPixelRatio=function(){return ue},this.setPixelRatio=function(B){B!==void 0&&(ue=B,this.setSize(ye,Ce,!1))},this.getSize=function(B){return B.set(ye,Ce)},this.setSize=function(B,ce,ve=!0){an.isPresenting?console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting."):(ye=B,Ce=ce,t.width=Math.floor(B*ue),t.height=Math.floor(ce*ue),ve===!0&&(t.style.width=B+"px",t.style.height=ce+"px"),this.setViewport(0,0,B,ce))},this.getDrawingBufferSize=function(B){return B.set(ye*ue,Ce*ue).floor()},this.setDrawingBufferSize=function(B,ce,ve){ye=B,Ce=ce,ue=ve,t.width=Math.floor(B*ve),t.height=Math.floor(ce*ve),this.setViewport(0,0,B,ce)},this.getCurrentViewport=function(B){return B.copy(J)},this.getViewport=function(B){return B.copy(Q)},this.setViewport=function(B,ce,ve,Te){B.isVector4?Q.set(B.x,B.y,B.z,B.w):Q.set(B,ce,ve,Te),C.viewport(J.copy(Q).multiplyScalar(ue).floor())},this.getScissor=function(B){return B.copy(le)},this.setScissor=function(B,ce,ve,Te){B.isVector4?le.set(B.x,B.y,B.z,B.w):le.set(B,ce,ve,Te),C.scissor(ne.copy(le).multiplyScalar(ue).floor())},this.getScissorTest=function(){return Pe},this.setScissorTest=function(B){C.setScissorTest(Pe=B)},this.setOpaqueSort=function(B){de=B},this.setTransparentSort=function(B){me=B},this.getClearColor=function(B){return B.copy(mt.getClearColor())},this.setClearColor=function(){mt.setClearColor.apply(mt,arguments)},this.getClearAlpha=function(){return mt.getClearAlpha()},this.setClearAlpha=function(){mt.setClearAlpha.apply(mt,arguments)},this.clear=function(B=!0,ce=!0,ve=!0){let Te=0;if(B){let _e=!1;if(O!==null){let ze=O.texture.format;_e=ze===Ru||ze===Au||ze===wu}if(_e){let ze=O.texture.type,Xe=ze===mr||ze===ji||ze===oh||ze===gr||ze===Eu||ze===Tu,it=mt.getClearColor(),dt=mt.getClearAlpha(),gt=it.r,Tt=it.g,Rt=it.b;Xe?(f[0]=gt,f[1]=Tt,f[2]=Rt,f[3]=dt,he.clearBufferuiv(he.COLOR,0,f)):(y[0]=gt,y[1]=Tt,y[2]=Rt,y[3]=dt,he.clearBufferiv(he.COLOR,0,y))}else Te|=he.COLOR_BUFFER_BIT}ce&&(Te|=he.DEPTH_BUFFER_BIT),ve&&(Te|=he.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),he.clear(Te)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",si,!1),t.removeEventListener("webglcontextrestored",_s,!1),t.removeEventListener("webglcontextcreationerror",Ms,!1),lt.dispose(),Zt.dispose(),$.dispose(),xe.dispose(),Ie.dispose(),Ke.dispose(),fn.dispose(),He.dispose(),We.dispose(),an.dispose(),an.removeEventListener("sessionstart",xs),an.removeEventListener("sessionend",yi),ae&&(ae.dispose(),ae=null),oi.stop()},this.renderBufferDirect=function(B,ce,ve,Te,_e,ze){ce===null&&(ce=Z);let Xe=_e.isMesh&&_e.matrixWorld.determinant()<0,it=(function(en,Un,mn,wt,At){Un.isScene!==!0&&(Un=Z),ie.resetTextureUnits();let Oi=Un.fog,Pa=wt.isMeshStandardMaterial?Un.environment:null,Ar=O===null?g.outputColorSpace:O.isXRRenderTarget===!0?O.texture.colorSpace:Ui,La=(wt.isMeshStandardMaterial?Ie:xe).get(wt.envMap||Pa),Es=wt.vertexColors===!0&&!!mn.attributes.color&&mn.attributes.color.itemSize===4,ol=!!mn.attributes.tangent&&(!!wt.normalMap||wt.anisotropy>0),Rn=!!mn.morphAttributes.position,xn=!!mn.morphAttributes.normal,Ts=!!mn.morphAttributes.color,Mi=Zi;wt.toneMapped&&(O!==null&&O.isXRRenderTarget!==!0||(Mi=g.toneMapping));let Rr=mn.morphAttributes.position||mn.morphAttributes.normal||mn.morphAttributes.color,ws=Rr!==void 0?Rr.length:0,ct=$.get(wt),Ia=m.state.lights;if(U===!0&&(W===!0||en!==G)){let vn=en===G&&wt.id===X;Qe.setState(wt,en,vn)}let gn=!1;wt.version===ct.__version?ct.needsLights&&ct.lightsStateVersion!==Ia.state.version||ct.outputColorSpace!==Ar||At.isBatchedMesh&&ct.batching===!1?gn=!0:At.isBatchedMesh||ct.batching!==!0?At.isInstancedMesh&&ct.instancing===!1?gn=!0:At.isInstancedMesh||ct.instancing!==!0?At.isSkinnedMesh&&ct.skinning===!1?gn=!0:At.isSkinnedMesh||ct.skinning!==!0?At.isInstancedMesh&&ct.instancingColor===!0&&At.instanceColor===null||At.isInstancedMesh&&ct.instancingColor===!1&&At.instanceColor!==null||ct.envMap!==La||wt.fog===!0&&ct.fog!==Oi?gn=!0:ct.numClippingPlanes===void 0||ct.numClippingPlanes===Qe.numPlanes&&ct.numIntersection===Qe.numIntersection?(ct.vertexAlphas!==Es||ct.vertexTangents!==ol||ct.morphTargets!==Rn||ct.morphNormals!==xn||ct.morphColors!==Ts||ct.toneMapping!==Mi||ge.isWebGL2===!0&&ct.morphTargetsCount!==ws)&&(gn=!0):gn=!0:gn=!0:gn=!0:gn=!0:(gn=!0,ct.__version=wt.version);let ci=ct.currentProgram;gn===!0&&(ci=wr(wt,Un,At));let As=!1,rr=!1,Cr=!1,Jt=ci.getUniforms(),Dn=ct.uniforms;if(C.useProgram(ci.program)&&(As=!0,rr=!0,Cr=!0),wt.id!==X&&(X=wt.id,rr=!0),As||G!==en){Jt.setValue(he,"projectionMatrix",en.projectionMatrix),Jt.setValue(he,"viewMatrix",en.matrixWorldInverse);let vn=Jt.map.cameraPosition;vn!==void 0&&vn.setValue(he,j.setFromMatrixPosition(en.matrixWorld)),ge.logarithmicDepthBuffer&&Jt.setValue(he,"logDepthBufFC",2/(Math.log(en.far+1)/Math.LN2)),(wt.isMeshPhongMaterial||wt.isMeshToonMaterial||wt.isMeshLambertMaterial||wt.isMeshBasicMaterial||wt.isMeshStandardMaterial||wt.isShaderMaterial)&&Jt.setValue(he,"isOrthographic",en.isOrthographicCamera===!0),G!==en&&(G=en,rr=!0,Cr=!0)}if(At.isSkinnedMesh){Jt.setOptional(he,At,"bindMatrix"),Jt.setOptional(he,At,"bindMatrixInverse");let vn=At.skeleton;vn&&(ge.floatVertexTextures?(vn.boneTexture===null&&vn.computeBoneTexture(),Jt.setValue(he,"boneTexture",vn.boneTexture,ie)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}At.isBatchedMesh&&(Jt.setOptional(he,At,"batchingTexture"),Jt.setValue(he,"batchingTexture",At._matricesTexture,ie));let xi=mn.morphAttributes;(xi.position!==void 0||xi.normal!==void 0||xi.color!==void 0&&ge.isWebGL2===!0)&&Er.update(At,mn,ci),(rr||ct.receiveShadow!==At.receiveShadow)&&(ct.receiveShadow=At.receiveShadow,Jt.setValue(he,"receiveShadow",At.receiveShadow)),wt.isMeshGouraudMaterial&&wt.envMap!==null&&(Dn.envMap.value=La,Dn.flipEnvMap.value=La.isCubeTexture&&La.isRenderTargetTexture===!1?-1:1),rr&&(Jt.setValue(he,"toneMappingExposure",g.toneMappingExposure),ct.needsLights&&(bn=Cr,(Gn=Dn).ambientLightColor.needsUpdate=bn,Gn.lightProbe.needsUpdate=bn,Gn.directionalLights.needsUpdate=bn,Gn.directionalLightShadows.needsUpdate=bn,Gn.pointLights.needsUpdate=bn,Gn.pointLightShadows.needsUpdate=bn,Gn.spotLights.needsUpdate=bn,Gn.spotLightShadows.needsUpdate=bn,Gn.rectAreaLights.needsUpdate=bn,Gn.hemisphereLights.needsUpdate=bn),Oi&&wt.fog===!0&&qe.refreshFogUniforms(Dn,Oi),qe.refreshMaterialUniforms(Dn,wt,ue,Ce,ae),ia.upload(he,ir(ct),Dn,ie));var Gn,bn;if(wt.isShaderMaterial&&wt.uniformsNeedUpdate===!0&&(ia.upload(he,ir(ct),Dn,ie),wt.uniformsNeedUpdate=!1),wt.isSpriteMaterial&&Jt.setValue(he,"center",At.center),Jt.setValue(he,"modelViewMatrix",At.modelViewMatrix),Jt.setValue(he,"normalMatrix",At.normalMatrix),Jt.setValue(he,"modelMatrix",At.matrixWorld),wt.isShaderMaterial||wt.isRawShaderMaterial){let vn=wt.uniformsGroups;for(let Bi=0,Ua=vn.length;Bi<Ua;Bi++)if(ge.isWebGL2){let Rs=vn[Bi];He.update(Rs,ci),He.bind(Rs,ci)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return ci})(B,ce,ve,Te,_e);C.setMaterial(Te,Xe);let dt=ve.index,gt=1;if(Te.wireframe===!0){if(dt=Ge.getWireframeAttribute(ve),dt===void 0)return;gt=2}let Tt=ve.drawRange,Rt=ve.attributes.position,Ht=Tt.start*gt,Ln=(Tt.start+Tt.count)*gt;ze!==null&&(Ht=Math.max(Ht,ze.start*gt),Ln=Math.min(Ln,(ze.start+ze.count)*gt)),dt!==null?(Ht=Math.max(Ht,0),Ln=Math.min(Ln,dt.count)):Rt!=null&&(Ht=Math.max(Ht,0),Ln=Math.min(Ln,Rt.count));let In=Ln-Ht;if(In<0||In===1/0)return;let li;fn.setup(_e,Te,it,ve,dt);let zt=ai;if(dt!==null&&(li=Ue.get(dt),zt=vi,zt.setIndex(li)),_e.isMesh)Te.wireframe===!0?(C.setLineWidth(Te.wireframeLinewidth*ee()),zt.setMode(he.LINES)):zt.setMode(he.TRIANGLES);else if(_e.isLine){let en=Te.linewidth;en===void 0&&(en=1),C.setLineWidth(en*ee()),_e.isLineSegments?zt.setMode(he.LINES):_e.isLineLoop?zt.setMode(he.LINE_LOOP):zt.setMode(he.LINE_STRIP)}else _e.isPoints?zt.setMode(he.POINTS):_e.isSprite&&zt.setMode(he.TRIANGLES);if(_e.isBatchedMesh)zt.renderMultiDraw(_e._multiDrawStarts,_e._multiDrawCounts,_e._multiDrawCount);else if(_e.isInstancedMesh)zt.renderInstances(Ht,In,_e.count);else if(ve.isInstancedBufferGeometry){let en=ve._maxInstanceCount!==void 0?ve._maxInstanceCount:1/0,Un=Math.min(ve.instanceCount,en);zt.renderInstances(Ht,In,Un)}else zt.render(Ht,In)},this.compile=function(B,ce,ve=null){ve===null&&(ve=B),m=Zt.get(ve),m.init(),v.push(m),ve.traverseVisible((function(_e){_e.isLight&&_e.layers.test(ce.layers)&&(m.pushLight(_e),_e.castShadow&&m.pushShadow(_e))})),B!==ve&&B.traverseVisible((function(_e){_e.isLight&&_e.layers.test(ce.layers)&&(m.pushLight(_e),_e.castShadow&&m.pushShadow(_e))})),m.setupLights(g._useLegacyLights);let Te=new Set;return B.traverse((function(_e){let ze=_e.material;if(ze)if(Array.isArray(ze))for(let Xe=0;Xe<ze.length;Xe++){let it=ze[Xe];dn(it,ve,_e),Te.add(it)}else dn(ze,ve,_e),Te.add(ze)})),v.pop(),m=null,Te},this.compileAsync=function(B,ce,ve=null){let Te=this.compile(B,ce,ve);return new Promise((_e=>{function ze(){Te.forEach((function(Xe){$.get(Xe).currentProgram.isReady()&&Te.delete(Xe)})),Te.size!==0?setTimeout(ze,10):_e(B)}pe.get("KHR_parallel_shader_compile")!==null?ze():setTimeout(ze,10)}))};let tr=null;function xs(){oi.stop()}function yi(){oi.start()}let oi=new Du;function bs(B,ce,ve,Te){if(B.visible===!1)return;if(B.layers.test(ce.layers)){if(B.isGroup)ve=B.renderOrder;else if(B.isLOD)B.autoUpdate===!0&&B.update(ce);else if(B.isLight)m.pushLight(B),B.castShadow&&m.pushShadow(B);else if(B.isSprite){if(!B.frustumCulled||N.intersectsSprite(B)){Te&&j.setFromMatrixPosition(B.matrixWorld).applyMatrix4(V);let ze=Ke.update(B),Xe=B.material;Xe.visible&&M.push(B,ze,Xe,ve,j.z,null)}}else if((B.isMesh||B.isLine||B.isPoints)&&(!B.frustumCulled||N.intersectsObject(B))){let ze=Ke.update(B),Xe=B.material;if(Te&&(B.boundingSphere!==void 0?(B.boundingSphere===null&&B.computeBoundingSphere(),j.copy(B.boundingSphere.center)):(ze.boundingSphere===null&&ze.computeBoundingSphere(),j.copy(ze.boundingSphere.center)),j.applyMatrix4(B.matrixWorld).applyMatrix4(V)),Array.isArray(Xe)){let it=ze.groups;for(let dt=0,gt=it.length;dt<gt;dt++){let Tt=it[dt],Rt=Xe[Tt.materialIndex];Rt&&Rt.visible&&M.push(B,ze,Rt,ve,j.z,Tt)}}else Xe.visible&&M.push(B,ze,Xe,ve,j.z,null)}}let _e=B.children;for(let ze=0,Xe=_e.length;ze<Xe;ze++)bs(_e[ze],ce,ve,Te)}function Ss(B,ce,ve,Te){let _e=B.opaque,ze=B.transmissive,Xe=B.transparent;m.setupLightsView(ve),U===!0&&Qe.setGlobalState(g.clippingPlanes,ve),ze.length>0&&(function(it,dt,gt,Tt){if((gt.isScene===!0?gt.overrideMaterial:null)!==null)return;let Ht=ge.isWebGL2;ae===null&&(ae=new wn(1,1,{generateMipmaps:!0,type:pe.has("EXT_color_buffer_half_float")?$n:mr,minFilter:sa,samples:Ht?4:0})),g.getDrawingBufferSize(se),Ht?ae.setSize(se.x,se.y):ae.setSize(bo(se.x),bo(se.y));let Ln=g.getRenderTarget();g.setRenderTarget(ae),g.getClearColor(K),te=g.getClearAlpha(),te<1&&g.setClearColor(16777215,.5),g.clear();let In=g.toneMapping;g.toneMapping=Zi,Tr(it,gt,Tt),ie.updateMultisampleRenderTarget(ae),ie.updateRenderTargetMipmap(ae);let li=!1;for(let zt=0,en=dt.length;zt<en;zt++){let Un=dt[zt],mn=Un.object,wt=Un.geometry,At=Un.material,Oi=Un.group;if(At.side===2&&mn.layers.test(Tt.layers)){let Pa=At.side;At.side=Mn,At.needsUpdate=!0,nr(mn,gt,Tt,wt,At,Oi),At.side=Pa,At.needsUpdate=!0,li=!0}}li===!0&&(ie.updateMultisampleRenderTarget(ae),ie.updateRenderTargetMipmap(ae)),g.setRenderTarget(Ln),g.setClearColor(K,te),g.toneMapping=In})(_e,ze,ce,ve),Te&&C.viewport(J.copy(Te)),_e.length>0&&Tr(_e,ce,ve),ze.length>0&&Tr(ze,ce,ve),Xe.length>0&&Tr(Xe,ce,ve),C.buffers.depth.setTest(!0),C.buffers.depth.setMask(!0),C.buffers.color.setMask(!0),C.setPolygonOffset(!1)}function Tr(B,ce,ve){let Te=ce.isScene===!0?ce.overrideMaterial:null;for(let _e=0,ze=B.length;_e<ze;_e++){let Xe=B[_e],it=Xe.object,dt=Xe.geometry,gt=Te===null?Xe.material:Te,Tt=Xe.group;it.layers.test(ve.layers)&&nr(it,ce,ve,dt,gt,Tt)}}function nr(B,ce,ve,Te,_e,ze){B.onBeforeRender(g,ce,ve,Te,_e,ze),B.modelViewMatrix.multiplyMatrices(ve.matrixWorldInverse,B.matrixWorld),B.normalMatrix.getNormalMatrix(B.modelViewMatrix),_e.onBeforeRender(g,ce,ve,Te,B,ze),_e.transparent===!0&&_e.side===2&&_e.forceSinglePass===!1?(_e.side=Mn,_e.needsUpdate=!0,g.renderBufferDirect(ve,ce,Te,_e,B,ze),_e.side=Ki,_e.needsUpdate=!0,g.renderBufferDirect(ve,ce,Te,_e,B,ze),_e.side=2):g.renderBufferDirect(ve,ce,Te,_e,B,ze),B.onAfterRender(g,ce,ve,Te,_e,ze)}function wr(B,ce,ve){ce.isScene!==!0&&(ce=Z);let Te=$.get(B),_e=m.state.lights,ze=m.state.shadowsArray,Xe=_e.state.version,it=We.getParameters(B,_e.state,ze,ce,ve),dt=We.getProgramCacheKey(it),gt=Te.programs;Te.environment=B.isMeshStandardMaterial?ce.environment:null,Te.fog=ce.fog,Te.envMap=(B.isMeshStandardMaterial?Ie:xe).get(B.envMap||Te.environment),gt===void 0&&(B.addEventListener("dispose",Ca),gt=new Map,Te.programs=gt);let Tt=gt.get(dt);if(Tt!==void 0){if(Te.currentProgram===Tt&&Te.lightsStateVersion===Xe)return _i(B,it),Tt}else it.uniforms=We.getUniforms(B),B.onBuild(ve,it,g),B.onBeforeCompile(it,g),Tt=We.acquireProgram(it,dt),gt.set(dt,Tt),Te.uniforms=it.uniforms;let Rt=Te.uniforms;return(B.isShaderMaterial||B.isRawShaderMaterial)&&B.clipping!==!0||(Rt.clippingPlanes=Qe.uniform),_i(B,it),Te.needsLights=(function(Ht){return Ht.isMeshLambertMaterial||Ht.isMeshToonMaterial||Ht.isMeshPhongMaterial||Ht.isMeshStandardMaterial||Ht.isShadowMaterial||Ht.isShaderMaterial&&Ht.lights===!0})(B),Te.lightsStateVersion=Xe,Te.needsLights&&(Rt.ambientLightColor.value=_e.state.ambient,Rt.lightProbe.value=_e.state.probe,Rt.directionalLights.value=_e.state.directional,Rt.directionalLightShadows.value=_e.state.directionalShadow,Rt.spotLights.value=_e.state.spot,Rt.spotLightShadows.value=_e.state.spotShadow,Rt.rectAreaLights.value=_e.state.rectArea,Rt.ltc_1.value=_e.state.rectAreaLTC1,Rt.ltc_2.value=_e.state.rectAreaLTC2,Rt.pointLights.value=_e.state.point,Rt.pointLightShadows.value=_e.state.pointShadow,Rt.hemisphereLights.value=_e.state.hemi,Rt.directionalShadowMap.value=_e.state.directionalShadowMap,Rt.directionalShadowMatrix.value=_e.state.directionalShadowMatrix,Rt.spotShadowMap.value=_e.state.spotShadowMap,Rt.spotLightMatrix.value=_e.state.spotLightMatrix,Rt.spotLightMap.value=_e.state.spotLightMap,Rt.pointShadowMap.value=_e.state.pointShadowMap,Rt.pointShadowMatrix.value=_e.state.pointShadowMatrix),Te.currentProgram=Tt,Te.uniformsList=null,Tt}function ir(B){if(B.uniformsList===null){let ce=B.currentProgram.getUniforms();B.uniformsList=ia.seqWithValue(ce.seq,B.uniforms)}return B.uniformsList}function _i(B,ce){let ve=$.get(B);ve.outputColorSpace=ce.outputColorSpace,ve.batching=ce.batching,ve.instancing=ce.instancing,ve.instancingColor=ce.instancingColor,ve.skinning=ce.skinning,ve.morphTargets=ce.morphTargets,ve.morphNormals=ce.morphNormals,ve.morphColors=ce.morphColors,ve.morphTargetsCount=ce.morphTargetsCount,ve.numClippingPlanes=ce.numClippingPlanes,ve.numIntersection=ce.numClipIntersection,ve.vertexAlphas=ce.vertexAlphas,ve.vertexTangents=ce.vertexTangents,ve.toneMapping=ce.toneMapping}oi.setAnimationLoop((function(B){tr&&tr(B)})),typeof self<"u"&&oi.setContext(self),this.setAnimationLoop=function(B){tr=B,an.setAnimationLoop(B),B===null?oi.stop():oi.start()},an.addEventListener("sessionstart",xs),an.addEventListener("sessionend",yi),this.render=function(B,ce){if(ce!==void 0&&ce.isCamera!==!0)return void console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");if(w===!0)return;B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),ce.parent===null&&ce.matrixWorldAutoUpdate===!0&&ce.updateMatrixWorld(),an.enabled===!0&&an.isPresenting===!0&&(an.cameraAutoUpdate===!0&&an.updateCamera(ce),ce=an.getCamera()),B.isScene===!0&&B.onBeforeRender(g,B,ce,O),m=Zt.get(B,v.length),m.init(),v.push(m),V.multiplyMatrices(ce.projectionMatrix,ce.matrixWorldInverse),N.setFromProjectionMatrix(V),W=this.localClippingEnabled,U=Qe.init(this.clippingPlanes,W),M=lt.get(B,x.length),M.init(),x.push(M),bs(B,ce,0,g.sortObjects),M.finish(),g.sortObjects===!0&&M.sort(de,me),this.info.render.frame++,U===!0&&Qe.beginShadows();let ve=m.state.shadowsArray;if(Et.render(ve,B,ce),U===!0&&Qe.endShadows(),this.info.autoReset===!0&&this.info.reset(),mt.render(M,B),m.setupLights(g._useLegacyLights),ce.isArrayCamera){let Te=ce.cameras;for(let _e=0,ze=Te.length;_e<ze;_e++){let Xe=Te[_e];Ss(M,B,Xe,Xe.viewport)}}else Ss(M,B,ce);O!==null&&(ie.updateMultisampleRenderTarget(O),ie.updateRenderTargetMipmap(O)),B.isScene===!0&&B.onAfterRender(g,B,ce),fn.resetDefaultState(),X=-1,G=null,v.pop(),m=v.length>0?v[v.length-1]:null,x.pop(),M=x.length>0?x[x.length-1]:null},this.getActiveCubeFace=function(){return R},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return O},this.setRenderTargetTextures=function(B,ce,ve){$.get(B.texture).__webglTexture=ce,$.get(B.depthTexture).__webglTexture=ve;let Te=$.get(B);Te.__hasExternalTextures=!0,Te.__hasExternalTextures&&(Te.__autoAllocateDepthBuffer=ve===void 0,Te.__autoAllocateDepthBuffer||pe.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),Te.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(B,ce){let ve=$.get(B);ve.__webglFramebuffer=ce,ve.__useDefaultFramebuffer=ce===void 0},this.setRenderTarget=function(B,ce=0,ve=0){O=B,R=ce,A=ve;let Te=!0,_e=null,ze=!1,Xe=!1;if(B){let it=$.get(B);it.__useDefaultFramebuffer!==void 0?(C.bindFramebuffer(he.FRAMEBUFFER,null),Te=!1):it.__webglFramebuffer===void 0?ie.setupRenderTarget(B):it.__hasExternalTextures&&ie.rebindTextures(B,$.get(B.texture).__webglTexture,$.get(B.depthTexture).__webglTexture);let dt=B.texture;(dt.isData3DTexture||dt.isDataArrayTexture||dt.isCompressedArrayTexture)&&(Xe=!0);let gt=$.get(B).__webglFramebuffer;B.isWebGLCubeRenderTarget?(_e=Array.isArray(gt[ce])?gt[ce][ve]:gt[ce],ze=!0):_e=ge.isWebGL2&&B.samples>0&&ie.useMultisampledRTT(B)===!1?$.get(B).__webglMultisampledFramebuffer:Array.isArray(gt)?gt[ve]:gt,J.copy(B.viewport),ne.copy(B.scissor),H=B.scissorTest}else J.copy(Q).multiplyScalar(ue).floor(),ne.copy(le).multiplyScalar(ue).floor(),H=Pe;if(C.bindFramebuffer(he.FRAMEBUFFER,_e)&&ge.drawBuffers&&Te&&C.drawBuffers(B,_e),C.viewport(J),C.scissor(ne),C.setScissorTest(H),ze){let it=$.get(B.texture);he.framebufferTexture2D(he.FRAMEBUFFER,he.COLOR_ATTACHMENT0,he.TEXTURE_CUBE_MAP_POSITIVE_X+ce,it.__webglTexture,ve)}else if(Xe){let it=$.get(B.texture),dt=ce||0;he.framebufferTextureLayer(he.FRAMEBUFFER,he.COLOR_ATTACHMENT0,it.__webglTexture,ve||0,dt)}X=-1},this.readRenderTargetPixels=function(B,ce,ve,Te,_e,ze,Xe){if(!B||!B.isWebGLRenderTarget)return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let it=$.get(B).__webglFramebuffer;if(B.isWebGLCubeRenderTarget&&Xe!==void 0&&(it=it[Xe]),it){C.bindFramebuffer(he.FRAMEBUFFER,it);try{let dt=B.texture,gt=dt.format,Tt=dt.type;if(gt!==ui&&An.convert(gt)!==he.getParameter(he.IMPLEMENTATION_COLOR_READ_FORMAT))return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");let Rt=Tt===$n&&(pe.has("EXT_color_buffer_half_float")||ge.isWebGL2&&pe.has("EXT_color_buffer_float"));if(!(Tt===mr||An.convert(Tt)===he.getParameter(he.IMPLEMENTATION_COLOR_READ_TYPE)||Tt===Yi&&(ge.isWebGL2||pe.has("OES_texture_float")||pe.has("WEBGL_color_buffer_float"))||Rt))return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");ce>=0&&ce<=B.width-Te&&ve>=0&&ve<=B.height-_e&&he.readPixels(ce,ve,Te,_e,An.convert(gt),An.convert(Tt),ze)}finally{let dt=O!==null?$.get(O).__webglFramebuffer:null;C.bindFramebuffer(he.FRAMEBUFFER,dt)}}},this.copyFramebufferToTexture=function(B,ce,ve=0){let Te=Math.pow(2,-ve),_e=Math.floor(ce.image.width*Te),ze=Math.floor(ce.image.height*Te);ie.setTexture2D(ce,0),he.copyTexSubImage2D(he.TEXTURE_2D,ve,0,0,B.x,B.y,_e,ze),C.unbindTexture()},this.copyTextureToTexture=function(B,ce,ve,Te=0){let _e=ce.image.width,ze=ce.image.height,Xe=An.convert(ve.format),it=An.convert(ve.type);ie.setTexture2D(ve,0),he.pixelStorei(he.UNPACK_FLIP_Y_WEBGL,ve.flipY),he.pixelStorei(he.UNPACK_PREMULTIPLY_ALPHA_WEBGL,ve.premultiplyAlpha),he.pixelStorei(he.UNPACK_ALIGNMENT,ve.unpackAlignment),ce.isDataTexture?he.texSubImage2D(he.TEXTURE_2D,Te,B.x,B.y,_e,ze,Xe,it,ce.image.data):ce.isCompressedTexture?he.compressedTexSubImage2D(he.TEXTURE_2D,Te,B.x,B.y,ce.mipmaps[0].width,ce.mipmaps[0].height,Xe,ce.mipmaps[0].data):he.texSubImage2D(he.TEXTURE_2D,Te,B.x,B.y,Xe,it,ce.image),Te===0&&ve.generateMipmaps&&he.generateMipmap(he.TEXTURE_2D),C.unbindTexture()},this.copyTextureToTexture3D=function(B,ce,ve,Te,_e=0){if(g.isWebGL1Renderer)return void console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");let ze=B.max.x-B.min.x+1,Xe=B.max.y-B.min.y+1,it=B.max.z-B.min.z+1,dt=An.convert(Te.format),gt=An.convert(Te.type),Tt;if(Te.isData3DTexture)ie.setTexture3D(Te,0),Tt=he.TEXTURE_3D;else{if(!Te.isDataArrayTexture&&!Te.isCompressedArrayTexture)return void console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");ie.setTexture2DArray(Te,0),Tt=he.TEXTURE_2D_ARRAY}he.pixelStorei(he.UNPACK_FLIP_Y_WEBGL,Te.flipY),he.pixelStorei(he.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Te.premultiplyAlpha),he.pixelStorei(he.UNPACK_ALIGNMENT,Te.unpackAlignment);let Rt=he.getParameter(he.UNPACK_ROW_LENGTH),Ht=he.getParameter(he.UNPACK_IMAGE_HEIGHT),Ln=he.getParameter(he.UNPACK_SKIP_PIXELS),In=he.getParameter(he.UNPACK_SKIP_ROWS),li=he.getParameter(he.UNPACK_SKIP_IMAGES),zt=ve.isCompressedTexture?ve.mipmaps[_e]:ve.image;he.pixelStorei(he.UNPACK_ROW_LENGTH,zt.width),he.pixelStorei(he.UNPACK_IMAGE_HEIGHT,zt.height),he.pixelStorei(he.UNPACK_SKIP_PIXELS,B.min.x),he.pixelStorei(he.UNPACK_SKIP_ROWS,B.min.y),he.pixelStorei(he.UNPACK_SKIP_IMAGES,B.min.z),ve.isDataTexture||ve.isData3DTexture?he.texSubImage3D(Tt,_e,ce.x,ce.y,ce.z,ze,Xe,it,dt,gt,zt.data):ve.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),he.compressedTexSubImage3D(Tt,_e,ce.x,ce.y,ce.z,ze,Xe,it,dt,zt.data)):he.texSubImage3D(Tt,_e,ce.x,ce.y,ce.z,ze,Xe,it,dt,gt,zt),he.pixelStorei(he.UNPACK_ROW_LENGTH,Rt),he.pixelStorei(he.UNPACK_IMAGE_HEIGHT,Ht),he.pixelStorei(he.UNPACK_SKIP_PIXELS,Ln),he.pixelStorei(he.UNPACK_SKIP_ROWS,In),he.pixelStorei(he.UNPACK_SKIP_IMAGES,li),_e===0&&Te.generateMipmaps&&he.generateMipmap(Tt),C.unbindTexture()},this.initTexture=function(B){B.isCubeTexture?ie.setTextureCube(B,0):B.isData3DTexture?ie.setTexture3D(B,0):B.isDataArrayTexture||B.isCompressedArrayTexture?ie.setTexture2DArray(B,0):ie.setTexture2D(B,0),C.unbindTexture()},this.resetState=function(){R=0,A=0,O=null,C.reset(),fn.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return la}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=e===lh?"display-p3":"srgb",t.unpackColorSpace=Ft.workingColorSpace===Zo?"display-p3":"srgb"}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===Vt?yr:Pu}set outputEncoding(e){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=e===yr?Vt:Ui}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(e){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=e}},Tc=class extends as{};Tc.prototype.isWebGL1Renderer=!0;var Uo=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ye(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var ma=class extends Yt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t}},wc=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=oc,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.version=0,this.uuid=mi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return console.warn("THREE.InterleavedBuffer: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,a=this.stride;r<a;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=mi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=mi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Sn=new I,Do=class i{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=r}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Sn.fromBufferAttribute(this,t),Sn.applyMatrix4(e),this.setXYZ(t,Sn.x,Sn.y,Sn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Sn.fromBufferAttribute(this,t),Sn.applyNormalMatrix(e),this.setXYZ(t,Sn.x,Sn.y,Sn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Sn.fromBufferAttribute(this,t),Sn.transformDirection(e),this.setXYZ(t,Sn.x,Sn.y,Sn.z);return this}setX(e,t){return this.normalized&&(t=Bt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Bt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Bt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Bt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=fi(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=fi(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=fi(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=fi(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=Bt(t,this.array),n=Bt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=Bt(t,this.array),n=Bt(n,this.array),r=Bt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,a){return e=e*this.data.stride+this.offset,this.normalized&&(t=Bt(t,this.array),n=Bt(n,this.array),r=Bt(r,this.array),a=Bt(a,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=a,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let r=n*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)t.push(this.data.array[r+a])}return new _t(new this.array.constructor(t),this.itemSize,this.normalized)}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let r=n*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)t.push(this.data.array[r+a])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Xt=class extends gi{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ye(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Zr,Xa=new I,Jr=new I,Kr=new I,Qr=new be,ja=new be,Hu=new yt,to=new I,Ya=new I,no=new I,Qd=new be,Yl=new be,$d=new be,qt=class extends Yt{constructor(e=new Xt){if(super(),this.isSprite=!0,this.type="Sprite",Zr===void 0){Zr=new Mt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new wc(t,5);Zr.setIndex([0,1,2,0,2,3]),Zr.setAttribute("position",new Do(n,3,0,!1)),Zr.setAttribute("uv",new Do(n,2,3,!1))}this.geometry=Zr,this.material=e,this.center=new be(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Jr.setFromMatrixScale(this.matrixWorld),Hu.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Kr.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Jr.multiplyScalar(-Kr.z);let n=this.material.rotation,r,a;n!==0&&(a=Math.cos(n),r=Math.sin(n));let s=this.center;io(to.set(-.5,-.5,0),Kr,s,Jr,r,a),io(Ya.set(.5,-.5,0),Kr,s,Jr,r,a),io(no.set(.5,.5,0),Kr,s,Jr,r,a),Qd.set(0,0),Yl.set(1,0),$d.set(1,1);let o=e.ray.intersectTriangle(to,Ya,no,!1,Xa);if(o===null&&(io(Ya.set(-.5,.5,0),Kr,s,Jr,r,a),Yl.set(0,1),o=e.ray.intersectTriangle(to,no,Ya,!1,Xa),o===null))return;let l=e.ray.origin.distanceTo(Xa);l<e.near||l>e.far||t.push({distance:l,point:Xa.clone(),uv:qi.getInterpolation(Xa,to,Ya,no,Qd,Yl,$d,new be),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function io(i,e,t,n,r,a){Qr.subVectors(i,t).addScalar(.5).multiply(n),r!==void 0?(ja.x=a*Qr.x-r*Qr.y,ja.y=r*Qr.x+a*Qr.y):ja.copy(Qr),i.copy(e),i.x+=ja.x,i.y+=ja.y,i.applyMatrix4(Hu)}var o0=new I,l0=new I;var c0=new I,h0=new Ot,d0=new Ot,u0=new I,p0=new yt,f0=new I,m0=new ti,g0=new yt,v0=new ha;var y0=new yt,_0=new yt;var No=class extends _t{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},$r=new yt,eu=new yt,ro=[],tu=new ei,um=new yt,qa=new at,Za=new ti,ss=class extends at{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new No(new Float32Array(16*n),16),this.instanceColor=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<n;r++)this.setMatrixAt(r,um)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ei),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,$r),tu.copy(e.boundingBox).applyMatrix4($r),this.boundingBox.union(tu)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ti),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,$r),Za.copy(e.boundingSphere).applyMatrix4($r),this.boundingSphere.union(Za)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,3*e)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,16*e)}raycast(e,t){let n=this.matrixWorld,r=this.count;if(qa.geometry=this.geometry,qa.material=this.material,qa.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Za.copy(this.boundingSphere),Za.applyMatrix4(n),e.ray.intersectsSphere(Za)!==!1))for(let a=0;a<r;a++){this.getMatrixAt(a,$r),eu.multiplyMatrices(n,$r),qa.matrixWorld=eu,qa.raycast(e,ro);for(let s=0,o=ro.length;s<o;s++){let l=ro[s];l.instanceId=a,l.object=this,t.push(l)}ro.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new No(new Float32Array(3*this.instanceMatrix.count),3)),t.toArray(this.instanceColor.array,3*e)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,16*e)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"})}};var Ac=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(e,t){let n=this.pool,r=this.list;this.index>=n.length&&n.push({start:-1,count:-1,z:-1});let a=n[this.index];r.push(a),this.index++,a.start=e.start,a.count=e.count,a.z=t}reset(){this.list.length=0,this.index=0}};var M0=new yt,x0=new yt,b0=new yt,S0=new yt,E0=new ua,T0=new ei,w0=new ti,A0=new I,R0=new Ac,C0=new at;var ga=class extends gi{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ye(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},nu=new I,iu=new I,ru=new yt,ql=new ha,ao=new ti,os=class extends Yt{constructor(e=new Mt,t=new ga){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let r=1,a=t.count;r<a;r++)nu.fromBufferAttribute(t,r-1),iu.fromBufferAttribute(t,r),n[r]=n[r-1],n[r]+=nu.distanceTo(iu);e.setAttribute("lineDistance",new et(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,r=this.matrixWorld,a=e.params.Line.threshold,s=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ao.copy(n.boundingSphere),ao.applyMatrix4(r),ao.radius+=a,e.ray.intersectsSphere(ao)===!1)return;ru.copy(r).invert(),ql.copy(e.ray).applyMatrix4(ru);let o=a/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=new I,h=new I,p=new I,u=new I,f=this.isLineSegments?2:1,y=n.index,M=n.attributes.position;if(y!==null)for(let m=Math.max(0,s.start),x=Math.min(y.count,s.start+s.count)-1;m<x;m+=f){let v=y.getX(m),g=y.getX(m+1);if(c.fromBufferAttribute(M,v),h.fromBufferAttribute(M,g),ql.distanceSqToSegment(c,h,u,p)>l)continue;u.applyMatrix4(this.matrixWorld);let w=e.ray.origin.distanceTo(u);w<e.near||w>e.far||t.push({distance:w,point:p.clone().applyMatrix4(this.matrixWorld),index:m,face:null,faceIndex:null,object:this})}else for(let m=Math.max(0,s.start),x=Math.min(M.count,s.start+s.count)-1;m<x;m+=f){if(c.fromBufferAttribute(M,m),h.fromBufferAttribute(M,m+1),ql.distanceSqToSegment(c,h,u,p)>l)continue;u.applyMatrix4(this.matrixWorld);let v=e.ray.origin.distanceTo(u);v<e.near||v>e.far||t.push({distance:v,point:p.clone().applyMatrix4(this.matrixWorld),index:m,face:null,faceIndex:null,object:this})}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=n.length;r<a;r++){let s=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[s]=r}}}}},au=new I,su=new I,Oo=class extends os{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let r=0,a=t.count;r<a;r+=2)au.fromBufferAttribute(t,r),su.fromBufferAttribute(t,r+1),n[r]=r===0?0:n[r-1],n[r+1]=n[r]+au.distanceTo(su);e.setAttribute("lineDistance",new et(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Pn=class extends gi{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ye(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},ou=new yt,Rc=new ha,so=new ti,oo=new I,kn=class extends Yt{constructor(e=new Mt,t=new Pn){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,r=this.matrixWorld,a=e.params.Points.threshold,s=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),so.copy(n.boundingSphere),so.applyMatrix4(r),so.radius+=a,e.ray.intersectsSphere(so)===!1)return;ou.copy(r).invert(),Rc.copy(e.ray).applyMatrix4(ou);let o=a/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,h=n.attributes.position;if(c!==null)for(let p=Math.max(0,s.start),u=Math.min(c.count,s.start+s.count);p<u;p++){let f=c.getX(p);oo.fromBufferAttribute(h,f),lu(oo,f,l,r,e,t,this)}else for(let p=Math.max(0,s.start),u=Math.min(h.count,s.start+s.count);p<u;p++)oo.fromBufferAttribute(h,p),lu(oo,p,l,r,e,t,this)}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=n.length;r<a;r++){let s=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[s]=r}}}}};function lu(i,e,t,n,r,a,s){let o=Rc.distanceSqToPoint(i);if(o<t){let l=new I;Rc.closestPointToPoint(i,l),l.applyMatrix4(n);let c=r.ray.origin.distanceTo(l);if(c<r.near||c>r.far)return;a.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,object:s})}}var _r=class extends Cn{constructor(e,t,n,r,a,s,o,l,c){super(e,t,n,r,a,s,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Yn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),a=0;t.push(0);for(let s=1;s<=e;s++)n=this.getPoint(s/e),a+=n.distanceTo(r),t.push(a),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let n=this.getLengths(),r=0,a=n.length,s;s=t||e*n[a-1];let o,l=0,c=a-1;for(;l<=c;)if(r=Math.floor(l+(c-l)/2),o=n[r]-s,o<0)l=r+1;else{if(!(o>0)){c=r;break}c=r-1}if(r=c,n[r]===s)return r/(a-1);let h=n[r];return(r+(s-h)/(n[r+1]-h))/(a-1)}getTangent(e,t){let r=e-1e-4,a=e+1e-4;r<0&&(r=0),a>1&&(a=1);let s=this.getPoint(r),o=this.getPoint(a),l=t||(s.isVector2?new be:new I);return l.copy(o).sub(s).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){let n=new I,r=[],a=[],s=[],o=new I,l=new yt;for(let f=0;f<=e;f++){let y=f/e;r[f]=this.getTangentAt(y,new I)}a[0]=new I,s[0]=new I;let c=Number.MAX_VALUE,h=Math.abs(r[0].x),p=Math.abs(r[0].y),u=Math.abs(r[0].z);h<=c&&(c=h,n.set(1,0,0)),p<=c&&(c=p,n.set(0,1,0)),u<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),a[0].crossVectors(r[0],o),s[0].crossVectors(r[0],a[0]);for(let f=1;f<=e;f++){if(a[f]=a[f-1].clone(),s[f]=s[f-1].clone(),o.crossVectors(r[f-1],r[f]),o.length()>Number.EPSILON){o.normalize();let y=Math.acos(hn(r[f-1].dot(r[f]),-1,1));a[f].applyMatrix4(l.makeRotationAxis(o,y))}s[f].crossVectors(r[f],a[f])}if(t===!0){let f=Math.acos(hn(a[0].dot(a[e]),-1,1));f/=e,r[0].dot(o.crossVectors(a[0],a[e]))>0&&(f=-f);for(let y=1;y<=e;y++)a[y].applyMatrix4(l.makeRotationAxis(r[y],f*y)),s[y].crossVectors(r[y],a[y])}return{tangents:r,normals:a,binormals:s}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},ls=class extends Yn{constructor(e=0,t=0,n=1,r=1,a=0,s=2*Math.PI,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=a,this.aEndAngle=s,this.aClockwise=o,this.aRotation=l}getPoint(e,t){let n=t||new be,r=2*Math.PI,a=this.aEndAngle-this.aStartAngle,s=Math.abs(a)<Number.EPSILON;for(;a<0;)a+=r;for(;a>r;)a-=r;a<Number.EPSILON&&(a=s?0:r),this.aClockwise!==!0||s||(a===r?a=-r:a-=r);let o=this.aStartAngle+e*a,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),p=Math.sin(this.aRotation),u=l-this.aX,f=c-this.aY;l=u*h-f*p+this.aX,c=u*p+f*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Cc=class extends ls{constructor(e,t,n,r,a,s){super(e,t,n,n,r,a,s),this.isArcCurve=!0,this.type="ArcCurve"}};function hh(){let i=0,e=0,t=0,n=0;function r(a,s,o,l){i=a,e=o,t=-3*a+3*s-2*o-l,n=2*a-2*s+o+l}return{initCatmullRom:function(a,s,o,l,c){r(s,o,c*(o-a),c*(l-s))},initNonuniformCatmullRom:function(a,s,o,l,c,h,p){let u=(s-a)/c-(o-a)/(c+h)+(o-s)/h,f=(o-s)/h-(l-s)/(h+p)+(l-o)/p;u*=h,f*=h,r(s,o,u,f)},calc:function(a){let s=a*a;return i+e*a+t*s+n*(s*a)}}}var lo=new I,Zl=new hh,Jl=new hh,Kl=new hh,Mr=class extends Yn{constructor(e=[],t=!1,n="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new I){let n=t,r=this.points,a=r.length,s=(a-(this.closed?0:1))*e,o,l,c=Math.floor(s),h=s-c;this.closed?c+=c>0?0:(Math.floor(Math.abs(c)/a)+1)*a:h===0&&c===a-1&&(c=a-2,h=1),this.closed||c>0?o=r[(c-1)%a]:(lo.subVectors(r[0],r[1]).add(r[0]),o=lo);let p=r[c%a],u=r[(c+1)%a];if(this.closed||c+2<a?l=r[(c+2)%a]:(lo.subVectors(r[a-1],r[a-2]).add(r[a-1]),l=lo),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,y=Math.pow(o.distanceToSquared(p),f),M=Math.pow(p.distanceToSquared(u),f),m=Math.pow(u.distanceToSquared(l),f);M<1e-4&&(M=1),y<1e-4&&(y=M),m<1e-4&&(m=M),Zl.initNonuniformCatmullRom(o.x,p.x,u.x,l.x,y,M,m),Jl.initNonuniformCatmullRom(o.y,p.y,u.y,l.y,y,M,m),Kl.initNonuniformCatmullRom(o.z,p.z,u.z,l.z,y,M,m)}else this.curveType==="catmullrom"&&(Zl.initCatmullRom(o.x,p.x,u.x,l.x,this.tension),Jl.initCatmullRom(o.y,p.y,u.y,l.y,this.tension),Kl.initCatmullRom(o.z,p.z,u.z,l.z,this.tension));return n.set(Zl.calc(h),Jl.calc(h),Kl.calc(h)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(new I().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function cu(i,e,t,n,r){let a=.5*(n-e),s=.5*(r-t),o=i*i;return(2*t-2*n+a+s)*(i*o)+(-3*t+3*n-2*a-s)*o+a*i+t}function es(i,e,t,n){return(function(r,a){let s=1-r;return s*s*a})(i,e)+(function(r,a){return 2*(1-r)*r*a})(i,t)+(function(r,a){return r*r*a})(i,n)}function ts(i,e,t,n,r){return(function(a,s){let o=1-a;return o*o*o*s})(i,e)+(function(a,s){let o=1-a;return 3*o*o*a*s})(i,t)+(function(a,s){return 3*(1-a)*a*a*s})(i,n)+(function(a,s){return a*a*a*s})(i,r)}var Bo=class extends Yn{constructor(e=new be,t=new be,n=new be,r=new be){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new be){let n=t,r=this.v0,a=this.v1,s=this.v2,o=this.v3;return n.set(ts(e,r.x,a.x,s.x,o.x),ts(e,r.y,a.y,s.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Pc=class extends Yn{constructor(e=new I,t=new I,n=new I,r=new I){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new I){let n=t,r=this.v0,a=this.v1,s=this.v2,o=this.v3;return n.set(ts(e,r.x,a.x,s.x,o.x),ts(e,r.y,a.y,s.y,o.y),ts(e,r.z,a.z,s.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Fo=class extends Yn{constructor(e=new be,t=new be){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new be){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new be){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Lc=class extends Yn{constructor(e=new I,t=new I){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new I){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new I){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},zo=class extends Yn{constructor(e=new be,t=new be,n=new be){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new be){let n=t,r=this.v0,a=this.v1,s=this.v2;return n.set(es(e,r.x,a.x,s.x),es(e,r.y,a.y,s.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ho=class extends Yn{constructor(e=new I,t=new I,n=new I){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new I){let n=t,r=this.v0,a=this.v1,s=this.v2;return n.set(es(e,r.x,a.x,s.x),es(e,r.y,a.y,s.y),es(e,r.z,a.z,s.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ko=class extends Yn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new be){let n=t,r=this.points,a=(r.length-1)*e,s=Math.floor(a),o=a-s,l=r[s===0?s:s-1],c=r[s],h=r[s>r.length-2?r.length-1:s+1],p=r[s>r.length-3?r.length-1:s+2];return n.set(cu(o,l.x,c.x,h.x,p.x),cu(o,l.y,c.y,h.y,p.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(new be().fromArray(r))}return this}},Go=Object.freeze({__proto__:null,ArcCurve:Cc,CatmullRomCurve3:Mr,CubicBezierCurve:Bo,CubicBezierCurve3:Pc,EllipseCurve:ls,LineCurve:Fo,LineCurve3:Lc,QuadraticBezierCurve:zo,QuadraticBezierCurve3:Ho,SplineCurve:ko}),Ic=class extends Yn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Go[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),a=0;for(;a<r.length;){if(r[a]>=n){let s=r[a]-n,o=this.curves[a],l=o.getLength(),c=l===0?0:1-s/l;return o.getPointAt(c,t)}a++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,a=this.curves;r<a.length;r++){let s=a[r],o=s.isEllipseCurve?2*e:s.isLineCurve||s.isLineCurve3?1:s.isSplineCurve?e*s.points.length:e,l=s.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let r=e.curves[t];this.curves.push(new Go[r.type]().fromJSON(r))}return this}},cs=class extends Ic{constructor(e){super(),this.type="Path",this.currentPoint=new be,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Fo(this.currentPoint.clone(),new be(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let a=new zo(this.currentPoint.clone(),new be(e,t),new be(n,r));return this.curves.push(a),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,a,s){let o=new Bo(this.currentPoint.clone(),new be(e,t),new be(n,r),new be(a,s));return this.curves.push(o),this.currentPoint.set(a,s),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new ko(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,a,s){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,r,a,s),this}absarc(e,t,n,r,a,s){return this.absellipse(e,t,n,n,r,a,s),this}ellipse(e,t,n,r,a,s,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,r,a,s,o,l),this}absellipse(e,t,n,r,a,s,o,l){let c=new ls(e,t,n,r,a,s,o,l);if(this.curves.length>0){let p=c.getPoint(0);p.equals(this.currentPoint)||this.lineTo(p.x,p.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Vo=class i extends Mt{constructor(e=[new be(0,-.5),new be(.5,0),new be(0,.5)],t=12,n=0,r=2*Math.PI){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:r},t=Math.floor(t),r=hn(r,0,2*Math.PI);let a=[],s=[],o=[],l=[],c=[],h=1/t,p=new I,u=new be,f=new I,y=new I,M=new I,m=0,x=0;for(let v=0;v<=e.length-1;v++)switch(v){case 0:m=e[v+1].x-e[v].x,x=e[v+1].y-e[v].y,f.x=1*x,f.y=-m,f.z=0*x,M.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case e.length-1:l.push(M.x,M.y,M.z);break;default:m=e[v+1].x-e[v].x,x=e[v+1].y-e[v].y,f.x=1*x,f.y=-m,f.z=0*x,y.copy(f),f.x+=M.x,f.y+=M.y,f.z+=M.z,f.normalize(),l.push(f.x,f.y,f.z),M.copy(y)}for(let v=0;v<=t;v++){let g=n+v*h*r,w=Math.sin(g),R=Math.cos(g);for(let A=0;A<=e.length-1;A++){p.x=e[A].x*w,p.y=e[A].y,p.z=e[A].x*R,s.push(p.x,p.y,p.z),u.x=v/t,u.y=A/(e.length-1),o.push(u.x,u.y);let O=l[3*A+0]*w,X=l[3*A+1],G=l[3*A+0]*R;c.push(O,X,G)}}for(let v=0;v<t;v++)for(let g=0;g<e.length-1;g++){let w=g+v*e.length,R=w,A=w+e.length,O=w+e.length+1,X=w+1;a.push(R,A,X),a.push(O,X,A)}this.setIndex(a),this.setAttribute("position",new et(s,3)),this.setAttribute("uv",new et(o,2)),this.setAttribute("normal",new et(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}},Uc=class i extends Vo{constructor(e=1,t=1,n=4,r=8){let a=new cs;a.absarc(0,-t/2,e,1.5*Math.PI,0),a.absarc(0,t/2,e,0,.5*Math.PI),super(a.getPoints(n),r),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:n,radialSegments:r}}static fromJSON(e){return new i(e.radius,e.length,e.capSegments,e.radialSegments)}},Dc=class i extends Mt{constructor(e=1,t=32,n=0,r=2*Math.PI){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let a=[],s=[],o=[],l=[],c=new I,h=new be;s.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let p=0,u=3;p<=t;p++,u+=3){let f=n+p/t*r;c.x=e*Math.cos(f),c.y=e*Math.sin(f),s.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(s[u]/e+1)/2,h.y=(s[u+1]/e+1)/2,l.push(h.x,h.y)}for(let p=1;p<=t;p++)a.push(p,p+1,0);this.setIndex(a),this.setAttribute("position",new et(s,3)),this.setAttribute("normal",new et(o,3)),this.setAttribute("uv",new et(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Wo=class i extends Mt{constructor(e=1,t=1,n=1,r=32,a=1,s=!1,o=0,l=2*Math.PI){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:a,openEnded:s,thetaStart:o,thetaLength:l};let c=this;r=Math.floor(r),a=Math.floor(a);let h=[],p=[],u=[],f=[],y=0,M=[],m=n/2,x=0;function v(g){let w=y,R=new be,A=new I,O=0,X=g===!0?e:t,G=g===!0?1:-1;for(let ne=1;ne<=r;ne++)p.push(0,m*G,0),u.push(0,G,0),f.push(.5,.5),y++;let J=y;for(let ne=0;ne<=r;ne++){let H=ne/r*l+o,K=Math.cos(H),te=Math.sin(H);A.x=X*te,A.y=m*G,A.z=X*K,p.push(A.x,A.y,A.z),u.push(0,G,0),R.x=.5*K+.5,R.y=.5*te*G+.5,f.push(R.x,R.y),y++}for(let ne=0;ne<r;ne++){let H=w+ne,K=J+ne;g===!0?h.push(K,K+1,H):h.push(K+1,K,H),O+=3}c.addGroup(x,O,g===!0?1:2),x+=O}(function(){let g=new I,w=new I,R=0,A=(t-e)/n;for(let O=0;O<=a;O++){let X=[],G=O/a,J=G*(t-e)+e;for(let ne=0;ne<=r;ne++){let H=ne/r,K=H*l+o,te=Math.sin(K),ye=Math.cos(K);w.x=J*te,w.y=-G*n+m,w.z=J*ye,p.push(w.x,w.y,w.z),g.set(te,A,ye).normalize(),u.push(g.x,g.y,g.z),f.push(H,1-G),X.push(y++)}M.push(X)}for(let O=0;O<r;O++)for(let X=0;X<a;X++){let G=M[X][O],J=M[X+1][O],ne=M[X+1][O+1],H=M[X][O+1];h.push(G,J,H),h.push(J,ne,H),R+=6}c.addGroup(x,R,0),x+=R})(),s===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(h),this.setAttribute("position",new et(p,3)),this.setAttribute("normal",new et(u,3)),this.setAttribute("uv",new et(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Nc=class i extends Wo{constructor(e=1,t=1,n=32,r=1,a=!1,s=0,o=2*Math.PI){super(0,e,t,n,r,a,s,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:a,thetaStart:s,thetaLength:o}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},xr=class i extends Mt{constructor(e=[],t=[],n=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:r};let a=[],s=[];function o(u,f,y,M){let m=M+1,x=[];for(let v=0;v<=m;v++){x[v]=[];let g=u.clone().lerp(y,v/m),w=f.clone().lerp(y,v/m),R=m-v;for(let A=0;A<=R;A++)x[v][A]=A===0&&v===m?g:g.clone().lerp(w,A/R)}for(let v=0;v<m;v++)for(let g=0;g<2*(m-v)-1;g++){let w=Math.floor(g/2);g%2==0?(l(x[v][w+1]),l(x[v+1][w]),l(x[v][w])):(l(x[v][w+1]),l(x[v+1][w+1]),l(x[v+1][w]))}}function l(u){a.push(u.x,u.y,u.z)}function c(u,f){let y=3*u;f.x=e[y+0],f.y=e[y+1],f.z=e[y+2]}function h(u,f,y,M){M<0&&u.x===1&&(s[f]=u.x-1),y.x===0&&y.z===0&&(s[f]=M/2/Math.PI+.5)}function p(u){return Math.atan2(u.z,-u.x)}(function(u){let f=new I,y=new I,M=new I;for(let m=0;m<t.length;m+=3)c(t[m+0],f),c(t[m+1],y),c(t[m+2],M),o(f,y,M,u)})(r),(function(u){let f=new I;for(let y=0;y<a.length;y+=3)f.x=a[y+0],f.y=a[y+1],f.z=a[y+2],f.normalize().multiplyScalar(u),a[y+0]=f.x,a[y+1]=f.y,a[y+2]=f.z})(n),(function(){let u=new I;for(let y=0;y<a.length;y+=3){u.x=a[y+0],u.y=a[y+1],u.z=a[y+2];let M=p(u)/2/Math.PI+.5,m=(f=u,Math.atan2(-f.y,Math.sqrt(f.x*f.x+f.z*f.z))/Math.PI+.5);s.push(M,1-m)}var f;(function(){let y=new I,M=new I,m=new I,x=new I,v=new be,g=new be,w=new be;for(let R=0,A=0;R<a.length;R+=9,A+=6){y.set(a[R+0],a[R+1],a[R+2]),M.set(a[R+3],a[R+4],a[R+5]),m.set(a[R+6],a[R+7],a[R+8]),v.set(s[A+0],s[A+1]),g.set(s[A+2],s[A+3]),w.set(s[A+4],s[A+5]),x.copy(y).add(M).add(m).divideScalar(3);let O=p(x);h(v,A+0,y,O),h(g,A+2,M,O),h(w,A+4,m,O)}})(),(function(){for(let y=0;y<s.length;y+=6){let M=s[y+0],m=s[y+2],x=s[y+4],v=Math.max(M,m,x),g=Math.min(M,m,x);v>.9&&g<.1&&(M<.2&&(s[y+0]+=1),m<.2&&(s[y+2]+=1),x<.2&&(s[y+4]+=1))}})()})(),this.setAttribute("position",new et(a,3)),this.setAttribute("normal",new et(a.slice(),3)),this.setAttribute("uv",new et(s,2)),r===0?this.computeVertexNormals():this.normalizeNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.details)}},Oc=class i extends xr{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=1/n;super([-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-r,-n,0,-r,n,0,r,-n,0,r,n,-r,-n,0,-r,n,0,r,-n,0,r,n,0,-n,0,-r,n,0,-r,-n,0,r,n,0,r],[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9],e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},co=new I,ho=new I,Ql=new I,uo=new qi,Bc=class extends Mt{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let r=Math.pow(10,4),a=Math.cos(ta*t),s=e.getIndex(),o=e.getAttribute("position"),l=s?s.count:o.count,c=[0,0,0],h=["a","b","c"],p=new Array(3),u={},f=[];for(let y=0;y<l;y+=3){s?(c[0]=s.getX(y),c[1]=s.getX(y+1),c[2]=s.getX(y+2)):(c[0]=y,c[1]=y+1,c[2]=y+2);let{a:M,b:m,c:x}=uo;if(M.fromBufferAttribute(o,c[0]),m.fromBufferAttribute(o,c[1]),x.fromBufferAttribute(o,c[2]),uo.getNormal(Ql),p[0]=`${Math.round(M.x*r)},${Math.round(M.y*r)},${Math.round(M.z*r)}`,p[1]=`${Math.round(m.x*r)},${Math.round(m.y*r)},${Math.round(m.z*r)}`,p[2]=`${Math.round(x.x*r)},${Math.round(x.y*r)},${Math.round(x.z*r)}`,p[0]!==p[1]&&p[1]!==p[2]&&p[2]!==p[0])for(let v=0;v<3;v++){let g=(v+1)%3,w=p[v],R=p[g],A=uo[h[v]],O=uo[h[g]],X=`${w}_${R}`,G=`${R}_${w}`;G in u&&u[G]?(Ql.dot(u[G].normal)<=a&&(f.push(A.x,A.y,A.z),f.push(O.x,O.y,O.z)),u[G]=null):X in u||(u[X]={index0:c[v],index1:c[g],normal:Ql.clone()})}}for(let y in u)if(u[y]){let{index0:M,index1:m}=u[y];co.fromBufferAttribute(o,M),ho.fromBufferAttribute(o,m),f.push(co.x,co.y,co.z),f.push(ho.x,ho.y,ho.z)}this.setAttribute("position",new et(f,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},Xo=class extends cs{constructor(e){super(e),this.uuid=mi(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let r=e.holes[t];this.holes.push(new cs().fromJSON(r))}return this}},pm=function(i,e,t=2){let n=e&&e.length,r=n?e[0]*t:i.length,a=hu(i,0,r,t,!0),s=[];if(!a||a.next===a.prev)return s;let o,l,c,h,p,u,f;if(n&&(a=(function(y,M,m,x){let v=[],g,w,R,A,O;for(g=0,w=M.length;g<w;g++)R=M[g]*x,A=g<w-1?M[g+1]*x:y.length,O=hu(y,R,A,x,!1),O===O.next&&(O.steiner=!0),v.push(xm(O));for(v.sort(ym),g=0;g<v.length;g++)m=_m(v[g],m);return m})(i,e,a,t)),i.length>80*t){o=c=i[0],l=h=i[1];for(let y=t;y<r;y+=t)p=i[y],u=i[y+1],p<o&&(o=p),u<l&&(l=u),p>c&&(c=p),u>h&&(h=u);f=Math.max(c-o,h-l),f=f!==0?32767/f:0}return hs(a,s,t,o,l,f,0),s};function hu(i,e,t,n,r){let a,s;if(r===(function(o,l,c,h){let p=0;for(let u=l,f=c-h;u<c;u+=h)p+=(o[f]-o[u])*(o[u+1]+o[f+1]),f=u;return p})(i,e,t,n)>0)for(a=e;a<t;a+=n)s=du(a,i[a],i[a+1],s);else for(a=t-n;a>=e;a-=n)s=du(a,i[a],i[a+1],s);return s&&Ko(s,s.next)&&(us(s),s=s.next),s}function br(i,e){if(!i)return i;e||(e=i);let t,n=i;do if(t=!1,n.steiner||!Ko(n,n.next)&&Wt(n.prev,n,n.next)!==0)n=n.next;else{if(us(n),n=e=n.prev,n===n.next)break;t=!0}while(t||n!==e);return e}function hs(i,e,t,n,r,a,s){if(!i)return;!s&&a&&(function(h,p,u,f){let y=h;do y.z===0&&(y.z=Fc(y.x,y.y,p,u,f)),y.prevZ=y.prev,y.nextZ=y.next,y=y.next;while(y!==h);y.prevZ.nextZ=null,y.prevZ=null,(function(M){let m,x,v,g,w,R,A,O,X=1;do{for(x=M,M=null,w=null,R=0;x;){for(R++,v=x,A=0,m=0;m<X&&(A++,v=v.nextZ,v);m++);for(O=X;A>0||O>0&&v;)A!==0&&(O===0||!v||x.z<=v.z)?(g=x,x=x.nextZ,A--):(g=v,v=v.nextZ,O--),w?w.nextZ=g:M=g,g.prevZ=w,w=g;x=v}w.nextZ=null,X*=2}while(R>1)})(y)})(i,n,r,a);let o,l,c=i;for(;i.prev!==i.next;)if(o=i.prev,l=i.next,a?mm(i,n,r,a):fm(i))e.push(o.i/t|0),e.push(i.i/t|0),e.push(l.i/t|0),us(i),i=l.next,c=l.next;else if((i=l)===c){s?s===1?hs(i=gm(br(i),e,t),e,t,n,r,a,2):s===2&&vm(i,e,t,n,r,a):hs(br(i),e,t,n,r,a,1);break}}function fm(i){let e=i.prev,t=i,n=i.next;if(Wt(e,t,n)>=0)return!1;let r=e.x,a=t.x,s=n.x,o=e.y,l=t.y,c=n.y,h=r<a?r<s?r:s:a<s?a:s,p=o<l?o<c?o:c:l<c?l:c,u=r>a?r>s?r:s:a>s?a:s,f=o>l?o>c?o:c:l>c?l:c,y=n.next;for(;y!==e;){if(y.x>=h&&y.x<=u&&y.y>=p&&y.y<=f&&ea(r,o,a,l,s,c,y.x,y.y)&&Wt(y.prev,y,y.next)>=0)return!1;y=y.next}return!0}function mm(i,e,t,n){let r=i.prev,a=i,s=i.next;if(Wt(r,a,s)>=0)return!1;let o=r.x,l=a.x,c=s.x,h=r.y,p=a.y,u=s.y,f=o<l?o<c?o:c:l<c?l:c,y=h<p?h<u?h:u:p<u?p:u,M=o>l?o>c?o:c:l>c?l:c,m=h>p?h>u?h:u:p>u?p:u,x=Fc(f,y,e,t,n),v=Fc(M,m,e,t,n),g=i.prevZ,w=i.nextZ;for(;g&&g.z>=x&&w&&w.z<=v;){if(g.x>=f&&g.x<=M&&g.y>=y&&g.y<=m&&g!==r&&g!==s&&ea(o,h,l,p,c,u,g.x,g.y)&&Wt(g.prev,g,g.next)>=0||(g=g.prevZ,w.x>=f&&w.x<=M&&w.y>=y&&w.y<=m&&w!==r&&w!==s&&ea(o,h,l,p,c,u,w.x,w.y)&&Wt(w.prev,w,w.next)>=0))return!1;w=w.nextZ}for(;g&&g.z>=x;){if(g.x>=f&&g.x<=M&&g.y>=y&&g.y<=m&&g!==r&&g!==s&&ea(o,h,l,p,c,u,g.x,g.y)&&Wt(g.prev,g,g.next)>=0)return!1;g=g.prevZ}for(;w&&w.z<=v;){if(w.x>=f&&w.x<=M&&w.y>=y&&w.y<=m&&w!==r&&w!==s&&ea(o,h,l,p,c,u,w.x,w.y)&&Wt(w.prev,w,w.next)>=0)return!1;w=w.nextZ}return!0}function gm(i,e,t){let n=i;do{let r=n.prev,a=n.next.next;!Ko(r,a)&&ku(r,n,n.next,a)&&ds(r,a)&&ds(a,r)&&(e.push(r.i/t|0),e.push(n.i/t|0),e.push(a.i/t|0),us(n),us(n.next),n=i=a),n=n.next}while(n!==i);return br(n)}function vm(i,e,t,n,r,a){let s=i;do{let o=s.next.next;for(;o!==s.prev;){if(s.i!==o.i&&bm(s,o)){let l=Gu(s,o);return s=br(s,s.next),l=br(l,l.next),hs(s,e,t,n,r,a,0),void hs(l,e,t,n,r,a,0)}o=o.next}s=s.next}while(s!==i)}function ym(i,e){return i.x-e.x}function _m(i,e){let t=(function(r,a){let s,o=a,l=-1/0,c=r.x,h=r.y;do{if(h<=o.y&&h>=o.next.y&&o.next.y!==o.y){let m=o.x+(h-o.y)*(o.next.x-o.x)/(o.next.y-o.y);if(m<=c&&m>l&&(l=m,s=o.x<o.next.x?o:o.next,m===c))return s}o=o.next}while(o!==a);if(!s)return null;let p=s,u=s.x,f=s.y,y,M=1/0;o=s;do c>=o.x&&o.x>=u&&c!==o.x&&ea(h<f?c:l,h,u,f,h<f?l:c,h,o.x,o.y)&&(y=Math.abs(h-o.y)/(c-o.x),ds(o,r)&&(y<M||y===M&&(o.x>s.x||o.x===s.x&&Mm(s,o)))&&(s=o,M=y)),o=o.next;while(o!==p);return s})(i,e);if(!t)return e;let n=Gu(t,i);return br(n,n.next),br(t,t.next)}function Mm(i,e){return Wt(i.prev,i,e.prev)<0&&Wt(e.next,i,i.next)<0}function Fc(i,e,t,n,r){return(i=1431655765&((i=858993459&((i=252645135&((i=16711935&((i=(i-t)*r|0)|i<<8))|i<<4))|i<<2))|i<<1))|(e=1431655765&((e=858993459&((e=252645135&((e=16711935&((e=(e-n)*r|0)|e<<8))|e<<4))|e<<2))|e<<1))<<1}function xm(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function ea(i,e,t,n,r,a,s,o){return(r-s)*(e-o)>=(i-s)*(a-o)&&(i-s)*(n-o)>=(t-s)*(e-o)&&(t-s)*(a-o)>=(r-s)*(n-o)}function bm(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!(function(t,n){let r=t;do{if(r.i!==t.i&&r.next.i!==t.i&&r.i!==n.i&&r.next.i!==n.i&&ku(r,r.next,t,n))return!0;r=r.next}while(r!==t);return!1})(i,e)&&(ds(i,e)&&ds(e,i)&&(function(t,n){let r=t,a=!1,s=(t.x+n.x)/2,o=(t.y+n.y)/2;do r.y>o!=r.next.y>o&&r.next.y!==r.y&&s<(r.next.x-r.x)*(o-r.y)/(r.next.y-r.y)+r.x&&(a=!a),r=r.next;while(r!==t);return a})(i,e)&&(Wt(i.prev,i,e.prev)||Wt(i,e.prev,e))||Ko(i,e)&&Wt(i.prev,i,i.next)>0&&Wt(e.prev,e,e.next)>0)}function Wt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Ko(i,e){return i.x===e.x&&i.y===e.y}function ku(i,e,t,n){let r=fo(Wt(i,e,t)),a=fo(Wt(i,e,n)),s=fo(Wt(t,n,i)),o=fo(Wt(t,n,e));return r!==a&&s!==o||!(r!==0||!po(i,t,e))||!(a!==0||!po(i,n,e))||!(s!==0||!po(t,i,n))||!(o!==0||!po(t,e,n))}function po(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function fo(i){return i>0?1:i<0?-1:0}function ds(i,e){return Wt(i.prev,i,i.next)<0?Wt(i,e,i.next)>=0&&Wt(i,i.prev,e)>=0:Wt(i,e,i.prev)<0||Wt(i,i.next,e)<0}function Gu(i,e){let t=new zc(i.i,i.x,i.y),n=new zc(e.i,e.x,e.y),r=i.next,a=e.prev;return i.next=e,e.prev=i,t.next=r,r.prev=t,n.next=t,t.prev=n,a.next=n,n.prev=a,n}function du(i,e,t,n){let r=new zc(i,e,t);return n?(r.next=n.next,r.prev=n,n.next.prev=r,n.next=r):(r.prev=r,r.next=r),r}function us(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function zc(i,e,t){this.i=i,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}var Ji=class i{static area(e){let t=e.length,n=0;for(let r=t-1,a=0;a<t;r=a++)n+=e[r].x*e[a].y-e[a].x*e[r].y;return .5*n}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],r=[],a=[];uu(e),pu(n,e);let s=e.length;t.forEach(uu);for(let l=0;l<t.length;l++)r.push(s),s+=t[l].length,pu(n,t[l]);let o=pm(n,r);for(let l=0;l<o.length;l+=3)a.push(o.slice(l,l+3));return a}};function uu(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function pu(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var Hc=class i extends Mt{constructor(e=new Xo([new be(.5,.5),new be(-.5,.5),new be(-.5,-.5),new be(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,r=[],a=[];for(let o=0,l=e.length;o<l;o++)s(e[o]);function s(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,p=t.depth!==void 0?t.depth:1,u=t.bevelEnabled===void 0||t.bevelEnabled,f=t.bevelThickness!==void 0?t.bevelThickness:.2,y=t.bevelSize!==void 0?t.bevelSize:f-.1,M=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,x=t.extrudePath,v=t.UVGenerator!==void 0?t.UVGenerator:Sm,g,w,R,A,O,X=!1;x&&(g=x.getSpacedPoints(h),X=!0,u=!1,w=x.computeFrenetFrames(h,!1),R=new I,A=new I,O=new I),u||(m=0,f=0,y=0,M=0);let G=o.extractPoints(c),J=G.shape,ne=G.holes;if(!Ji.isClockWise(J)){J=J.reverse();for(let j=0,Z=ne.length;j<Z;j++){let ee=ne[j];Ji.isClockWise(ee)&&(ne[j]=ee.reverse())}}let H=Ji.triangulateShape(J,ne),K=J;for(let j=0,Z=ne.length;j<Z;j++){let ee=ne[j];J=J.concat(ee)}function te(j,Z,ee){return Z||console.error("THREE.ExtrudeGeometry: vec does not exist"),j.clone().addScaledVector(Z,ee)}let ye=J.length,Ce=H.length;function ue(j,Z,ee){let pe,ge,C,fe=j.x-Z.x,$=j.y-Z.y,ie=ee.x-j.x,xe=ee.y-j.y,Ie=fe*fe+$*$,Ue=fe*xe-$*ie;if(Math.abs(Ue)>Number.EPSILON){let Ge=Math.sqrt(Ie),Ke=Math.sqrt(ie*ie+xe*xe),We=Z.x-$/Ge,qe=Z.y+fe/Ge,lt=((ee.x-xe/Ke-We)*xe-(ee.y+ie/Ke-qe)*ie)/(fe*xe-$*ie);pe=We+fe*lt-j.x,ge=qe+$*lt-j.y;let Zt=pe*pe+ge*ge;if(Zt<=2)return new be(pe,ge);C=Math.sqrt(Zt/2)}else{let Ge=!1;fe>Number.EPSILON?ie>Number.EPSILON&&(Ge=!0):fe<-Number.EPSILON?ie<-Number.EPSILON&&(Ge=!0):Math.sign($)===Math.sign(xe)&&(Ge=!0),Ge?(pe=-$,ge=fe,C=Math.sqrt(Ie)):(pe=fe,ge=$,C=Math.sqrt(Ie/2))}return new be(pe/C,ge/C)}let de=[];for(let j=0,Z=K.length,ee=Z-1,pe=j+1;j<Z;j++,ee++,pe++)ee===Z&&(ee=0),pe===Z&&(pe=0),de[j]=ue(K[j],K[ee],K[pe]);let me=[],Q,le=de.concat();for(let j=0,Z=ne.length;j<Z;j++){let ee=ne[j];Q=[];for(let pe=0,ge=ee.length,C=ge-1,fe=pe+1;pe<ge;pe++,C++,fe++)C===ge&&(C=0),fe===ge&&(fe=0),Q[pe]=ue(ee[pe],ee[C],ee[fe]);me.push(Q),le=le.concat(Q)}for(let j=0;j<m;j++){let Z=j/m,ee=f*Math.cos(Z*Math.PI/2),pe=y*Math.sin(Z*Math.PI/2)+M;for(let ge=0,C=K.length;ge<C;ge++){let fe=te(K[ge],de[ge],pe);U(fe.x,fe.y,-ee)}for(let ge=0,C=ne.length;ge<C;ge++){let fe=ne[ge];Q=me[ge];for(let $=0,ie=fe.length;$<ie;$++){let xe=te(fe[$],Q[$],pe);U(xe.x,xe.y,-ee)}}}let Pe=y+M;for(let j=0;j<ye;j++){let Z=u?te(J[j],le[j],Pe):J[j];X?(A.copy(w.normals[0]).multiplyScalar(Z.x),R.copy(w.binormals[0]).multiplyScalar(Z.y),O.copy(g[0]).add(A).add(R),U(O.x,O.y,O.z)):U(Z.x,Z.y,0)}for(let j=1;j<=h;j++)for(let Z=0;Z<ye;Z++){let ee=u?te(J[Z],le[Z],Pe):J[Z];X?(A.copy(w.normals[j]).multiplyScalar(ee.x),R.copy(w.binormals[j]).multiplyScalar(ee.y),O.copy(g[j]).add(A).add(R),U(O.x,O.y,O.z)):U(ee.x,ee.y,p/h*j)}for(let j=m-1;j>=0;j--){let Z=j/m,ee=f*Math.cos(Z*Math.PI/2),pe=y*Math.sin(Z*Math.PI/2)+M;for(let ge=0,C=K.length;ge<C;ge++){let fe=te(K[ge],de[ge],pe);U(fe.x,fe.y,p+ee)}for(let ge=0,C=ne.length;ge<C;ge++){let fe=ne[ge];Q=me[ge];for(let $=0,ie=fe.length;$<ie;$++){let xe=te(fe[$],Q[$],pe);X?U(xe.x,xe.y+g[h-1].y,g[h-1].x+ee):U(xe.x,xe.y,p+ee)}}}function N(j,Z){let ee=j.length;for(;--ee>=0;){let pe=ee,ge=ee-1;ge<0&&(ge=j.length-1);for(let C=0,fe=h+2*m;C<fe;C++){let $=ye*C,ie=ye*(C+1);ae(Z+pe+$,Z+ge+$,Z+ge+ie,Z+pe+ie)}}}function U(j,Z,ee){l.push(j),l.push(Z),l.push(ee)}function W(j,Z,ee){V(j),V(Z),V(ee);let pe=r.length/3,ge=v.generateTopUV(n,r,pe-3,pe-2,pe-1);se(ge[0]),se(ge[1]),se(ge[2])}function ae(j,Z,ee,pe){V(j),V(Z),V(pe),V(Z),V(ee),V(pe);let ge=r.length/3,C=v.generateSideWallUV(n,r,ge-6,ge-3,ge-2,ge-1);se(C[0]),se(C[1]),se(C[3]),se(C[1]),se(C[2]),se(C[3])}function V(j){r.push(l[3*j+0]),r.push(l[3*j+1]),r.push(l[3*j+2])}function se(j){a.push(j.x),a.push(j.y)}(function(){let j=r.length/3;if(u){let Z=0,ee=ye*Z;for(let pe=0;pe<Ce;pe++){let ge=H[pe];W(ge[2]+ee,ge[1]+ee,ge[0]+ee)}Z=h+2*m,ee=ye*Z;for(let pe=0;pe<Ce;pe++){let ge=H[pe];W(ge[0]+ee,ge[1]+ee,ge[2]+ee)}}else{for(let Z=0;Z<Ce;Z++){let ee=H[Z];W(ee[2],ee[1],ee[0])}for(let Z=0;Z<Ce;Z++){let ee=H[Z];W(ee[0]+ye*h,ee[1]+ye*h,ee[2]+ye*h)}}n.addGroup(j,r.length/3-j,0)})(),(function(){let j=r.length/3,Z=0;N(K,Z),Z+=K.length;for(let ee=0,pe=ne.length;ee<pe;ee++){let ge=ne[ee];N(ge,Z),Z+=ge.length}n.addGroup(j,r.length/3-j,1)})()}this.setAttribute("position",new et(r,3)),this.setAttribute("uv",new et(a,2)),this.computeVertexNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return(function(t,n,r){if(r.shapes=[],Array.isArray(t))for(let a=0,s=t.length;a<s;a++){let o=t[a];r.shapes.push(o.uuid)}else r.shapes.push(t.uuid);return r.options=Object.assign({},n),n.extrudePath!==void 0&&(r.options.extrudePath=n.extrudePath.toJSON()),r})(this.parameters.shapes,this.parameters.options,e)}static fromJSON(e,t){let n=[];for(let a=0,s=e.shapes.length;a<s;a++){let o=t[e.shapes[a]];n.push(o)}let r=e.options.extrudePath;return r!==void 0&&(e.options.extrudePath=new Go[r.type]().fromJSON(r)),new i(n,e.options)}},Sm={generateTopUV:function(i,e,t,n,r){let a=e[3*t],s=e[3*t+1],o=e[3*n],l=e[3*n+1],c=e[3*r],h=e[3*r+1];return[new be(a,s),new be(o,l),new be(c,h)]},generateSideWallUV:function(i,e,t,n,r,a){let s=e[3*t],o=e[3*t+1],l=e[3*t+2],c=e[3*n],h=e[3*n+1],p=e[3*n+2],u=e[3*r],f=e[3*r+1],y=e[3*r+2],M=e[3*a],m=e[3*a+1],x=e[3*a+2];return Math.abs(o-h)<Math.abs(s-c)?[new be(s,1-l),new be(c,1-p),new be(u,1-y),new be(M,1-x)]:[new be(o,1-l),new be(h,1-p),new be(f,1-y),new be(m,1-x)]}},ps=class i extends xr{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2;super([-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},kc=class i extends xr{constructor(e=1,t=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},va=class i extends Mt{constructor(e=.5,t=1,n=32,r=1,a=0,s=2*Math.PI){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:r,thetaStart:a,thetaLength:s},n=Math.max(3,n);let o=[],l=[],c=[],h=[],p=e,u=(t-e)/(r=Math.max(1,r)),f=new I,y=new be;for(let M=0;M<=r;M++){for(let m=0;m<=n;m++){let x=a+m/n*s;f.x=p*Math.cos(x),f.y=p*Math.sin(x),l.push(f.x,f.y,f.z),c.push(0,0,1),y.x=(f.x/t+1)/2,y.y=(f.y/t+1)/2,h.push(y.x,y.y)}p+=u}for(let M=0;M<r;M++){let m=M*(n+1);for(let x=0;x<n;x++){let v=x+m,g=v,w=v+n+1,R=v+n+2,A=v+1;o.push(g,w,A),o.push(w,R,A)}}this.setIndex(o),this.setAttribute("position",new et(l,3)),this.setAttribute("normal",new et(c,3)),this.setAttribute("uv",new et(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},Gc=class i extends Mt{constructor(e=new Xo([new be(0,.5),new be(-.5,-.5),new be(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],r=[],a=[],s=[],o=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(o,l,h),o+=l,l=0;function c(h){let p=r.length/3,u=h.extractPoints(t),f=u.shape,y=u.holes;Ji.isClockWise(f)===!1&&(f=f.reverse());for(let m=0,x=y.length;m<x;m++){let v=y[m];Ji.isClockWise(v)===!0&&(y[m]=v.reverse())}let M=Ji.triangulateShape(f,y);for(let m=0,x=y.length;m<x;m++){let v=y[m];f=f.concat(v)}for(let m=0,x=f.length;m<x;m++){let v=f[m];r.push(v.x,v.y,0),a.push(0,0,1),s.push(v.x,v.y)}for(let m=0,x=M.length;m<x;m++){let v=M[m],g=v[0]+p,w=v[1]+p,R=v[2]+p;n.push(g,w,R),l+=3}}this.setIndex(n),this.setAttribute("position",new et(r,3)),this.setAttribute("normal",new et(a,3)),this.setAttribute("uv",new et(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return(function(t,n){if(n.shapes=[],Array.isArray(t))for(let r=0,a=t.length;r<a;r++){let s=t[r];n.shapes.push(s.uuid)}else n.shapes.push(t.uuid);return n})(this.parameters.shapes,e)}static fromJSON(e,t){let n=[];for(let r=0,a=e.shapes.length;r<a;r++){let s=t[e.shapes[r]];n.push(s)}return new i(n,e.curveSegments)}},Vc=class i extends Mt{constructor(e=1,t=32,n=16,r=0,a=2*Math.PI,s=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:a,thetaStart:s,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(s+o,Math.PI),c=0,h=[],p=new I,u=new I,f=[],y=[],M=[],m=[];for(let x=0;x<=n;x++){let v=[],g=x/n,w=0;x===0&&s===0?w=.5/t:x===n&&l===Math.PI&&(w=-.5/t);for(let R=0;R<=t;R++){let A=R/t;p.x=-e*Math.cos(r+A*a)*Math.sin(s+g*o),p.y=e*Math.cos(s+g*o),p.z=e*Math.sin(r+A*a)*Math.sin(s+g*o),y.push(p.x,p.y,p.z),u.copy(p).normalize(),M.push(u.x,u.y,u.z),m.push(A+w,1-g),v.push(c++)}h.push(v)}for(let x=0;x<n;x++)for(let v=0;v<t;v++){let g=h[x][v+1],w=h[x][v],R=h[x+1][v],A=h[x+1][v+1];(x!==0||s>0)&&f.push(g,w,A),(x!==n-1||l<Math.PI)&&f.push(w,R,A)}this.setIndex(f),this.setAttribute("position",new et(y,3)),this.setAttribute("normal",new et(M,3)),this.setAttribute("uv",new et(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},Wc=class i extends xr{constructor(e=1,t=0){super([1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],[2,1,0,0,3,2,1,3,0,2,3,1],e,t),this.type="TetrahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},Xc=class i extends Mt{constructor(e=1,t=.4,n=12,r=48,a=2*Math.PI){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:a},n=Math.floor(n),r=Math.floor(r);let s=[],o=[],l=[],c=[],h=new I,p=new I,u=new I;for(let f=0;f<=n;f++)for(let y=0;y<=r;y++){let M=y/r*a,m=f/n*Math.PI*2;p.x=(e+t*Math.cos(m))*Math.cos(M),p.y=(e+t*Math.cos(m))*Math.sin(M),p.z=t*Math.sin(m),o.push(p.x,p.y,p.z),h.x=e*Math.cos(M),h.y=e*Math.sin(M),u.subVectors(p,h).normalize(),l.push(u.x,u.y,u.z),c.push(y/r),c.push(f/n)}for(let f=1;f<=n;f++)for(let y=1;y<=r;y++){let M=(r+1)*f+y-1,m=(r+1)*(f-1)+y-1,x=(r+1)*(f-1)+y,v=(r+1)*f+y;s.push(M,m,v),s.push(m,x,v)}this.setIndex(s),this.setAttribute("position",new et(o,3)),this.setAttribute("normal",new et(l,3)),this.setAttribute("uv",new et(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}},jc=class i extends Mt{constructor(e=1,t=.4,n=64,r=8,a=2,s=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:e,tube:t,tubularSegments:n,radialSegments:r,p:a,q:s},n=Math.floor(n),r=Math.floor(r);let o=[],l=[],c=[],h=[],p=new I,u=new I,f=new I,y=new I,M=new I,m=new I,x=new I;for(let g=0;g<=n;++g){let w=g/n*a*Math.PI*2;v(w,a,s,e,f),v(w+.01,a,s,e,y),m.subVectors(y,f),x.addVectors(y,f),M.crossVectors(m,x),x.crossVectors(M,m),M.normalize(),x.normalize();for(let R=0;R<=r;++R){let A=R/r*Math.PI*2,O=-t*Math.cos(A),X=t*Math.sin(A);p.x=f.x+(O*x.x+X*M.x),p.y=f.y+(O*x.y+X*M.y),p.z=f.z+(O*x.z+X*M.z),l.push(p.x,p.y,p.z),u.subVectors(p,f).normalize(),c.push(u.x,u.y,u.z),h.push(g/n),h.push(R/r)}}for(let g=1;g<=n;g++)for(let w=1;w<=r;w++){let R=(r+1)*(g-1)+(w-1),A=(r+1)*g+(w-1),O=(r+1)*g+w,X=(r+1)*(g-1)+w;o.push(R,A,X),o.push(A,O,X)}function v(g,w,R,A,O){let X=Math.cos(g),G=Math.sin(g),J=R/w*g,ne=Math.cos(J);O.x=A*(2+ne)*.5*X,O.y=A*(2+ne)*G*.5,O.z=A*Math.sin(J)*.5}this.setIndex(o),this.setAttribute("position",new et(l,3)),this.setAttribute("normal",new et(c,3)),this.setAttribute("uv",new et(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.tubularSegments,e.radialSegments,e.p,e.q)}},ya=class i extends Mt{constructor(e=new Ho(new I(-1,-1,0),new I(-1,1,0),new I(1,1,0)),t=64,n=1,r=8,a=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:r,closed:a};let s=e.computeFrenetFrames(t,a);this.tangents=s.tangents,this.normals=s.normals,this.binormals=s.binormals;let o=new I,l=new I,c=new be,h=new I,p=[],u=[],f=[],y=[];function M(m){h=e.getPointAt(m/t,h);let x=s.normals[m],v=s.binormals[m];for(let g=0;g<=r;g++){let w=g/r*Math.PI*2,R=Math.sin(w),A=-Math.cos(w);l.x=A*x.x+R*v.x,l.y=A*x.y+R*v.y,l.z=A*x.z+R*v.z,l.normalize(),u.push(l.x,l.y,l.z),o.x=h.x+n*l.x,o.y=h.y+n*l.y,o.z=h.z+n*l.z,p.push(o.x,o.y,o.z)}}(function(){for(let m=0;m<t;m++)M(m);M(a===!1?t:0),(function(){for(let m=0;m<=t;m++)for(let x=0;x<=r;x++)c.x=m/t,c.y=x/r,f.push(c.x,c.y)})(),(function(){for(let m=1;m<=t;m++)for(let x=1;x<=r;x++){let v=(r+1)*(m-1)+(x-1),g=(r+1)*m+(x-1),w=(r+1)*m+x,R=(r+1)*(m-1)+x;y.push(v,g,R),y.push(g,w,R)}})()})(),this.setIndex(y),this.setAttribute("position",new et(p,3)),this.setAttribute("normal",new et(u,3)),this.setAttribute("uv",new et(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new Go[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}},Yc=class extends Mt{constructor(e=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:e},e!==null){let t=[],n=new Set,r=new I,a=new I;if(e.index!==null){let s=e.attributes.position,o=e.index,l=e.groups;l.length===0&&(l=[{start:0,count:o.count,materialIndex:0}]);for(let c=0,h=l.length;c<h;++c){let p=l[c],u=p.start;for(let f=u,y=u+p.count;f<y;f+=3)for(let M=0;M<3;M++){let m=o.getX(f+M),x=o.getX(f+(M+1)%3);r.fromBufferAttribute(s,m),a.fromBufferAttribute(s,x),fu(r,a,n)===!0&&(t.push(r.x,r.y,r.z),t.push(a.x,a.y,a.z))}}}else{let s=e.attributes.position;for(let o=0,l=s.count/3;o<l;o++)for(let c=0;c<3;c++){let h=3*o+c,p=3*o+(c+1)%3;r.fromBufferAttribute(s,h),a.fromBufferAttribute(s,p),fu(r,a,n)===!0&&(t.push(r.x,r.y,r.z),t.push(a.x,a.y,a.z))}}this.setAttribute("position",new et(t,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};function fu(i,e,t){let n=`${i.x},${i.y},${i.z}-${e.x},${e.y},${e.z}`,r=`${e.x},${e.y},${e.z}-${i.x},${i.y},${i.z}`;return t.has(n)!==!0&&t.has(r)!==!0&&(t.add(n),t.add(r),!0)}var P0=Object.freeze({__proto__:null,BoxGeometry:Hn,CapsuleGeometry:Uc,CircleGeometry:Dc,ConeGeometry:Nc,CylinderGeometry:Wo,DodecahedronGeometry:Oc,EdgesGeometry:Bc,ExtrudeGeometry:Hc,IcosahedronGeometry:ps,LatheGeometry:Vo,OctahedronGeometry:kc,PlaneGeometry:jn,PolyhedronGeometry:xr,RingGeometry:va,ShapeGeometry:Gc,SphereGeometry:Vc,TetrahedronGeometry:Wc,TorusGeometry:Xc,TorusKnotGeometry:jc,TubeGeometry:ya,WireframeGeometry:Yc});var Di=class extends gi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new Ye(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ye(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new be(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};function mo(i,e,t){return!i||!t&&i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Em(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var _a=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],a=t[n-1];t:{e:{let s;n:{i:if(!(e<r)){for(let o=n+2;;){if(r===void 0){if(e<a)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(a=r,r=t[++n],e<r)break e}s=t.length;break n}if(e>=a)break t;{let o=t[1];e<o&&(n=2,a=o);for(let l=n-2;;){if(a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(r=a,a=t[--n-1],e>=a)break e}s=n,n=0}}for(;n<s;){let o=n+s>>>1;e<t[o]?s=o:n=o+1}if(r=t[n],a=t[n-1],a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,a,r)}return this.interpolate_(n,a,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,a=e*r;for(let s=0;s!==r;++s)t[s]=n[a+s];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},qc=class extends _a{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:hd,endingEnd:hd}}intervalChanged_(e,t,n){let r=this.parameterPositions,a=e-2,s=e+1,o=r[a],l=r[s];if(o===void 0)switch(this.getSettings_().endingStart){case dd:a=e,o=2*t-n;break;case ud:a=r.length-2,o=t+r[a]-r[a+1];break;default:a=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case dd:s=e,l=2*n-t;break;case ud:s=1,l=n+r[1]-r[0];break;default:s=e-1,l=t}let c=.5*(n-t),h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=a*h,this._offsetNext=s*h}interpolate_(e,t,n,r){let a=this.resultBuffer,s=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,p=this._offsetNext,u=this._weightPrev,f=this._weightNext,y=(n-t)/(r-t),M=y*y,m=M*y,x=-u*m+2*u*M-u*y,v=(1+u)*m+(-1.5-2*u)*M+(-.5+u)*y+1,g=(-1-f)*m+(1.5+f)*M+.5*y,w=f*m-f*M;for(let R=0;R!==o;++R)a[R]=x*s[h+R]+v*s[c+R]+g*s[l+R]+w*s[p+R];return a}},Zc=class extends _a{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let a=this.resultBuffer,s=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(n-t)/(r-t),p=1-h;for(let u=0;u!==o;++u)a[u]=s[c+u]*p+s[l+u]*h;return a}},Jc=class extends _a{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Qn=class{constructor(e,t,n,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=mo(t,this.TimeBufferType),this.values=mo(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:mo(e.times,Array),values:mo(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(n.interpolation=r)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Jc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Zc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new qc(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case go:t=this.InterpolantFactoryMethodDiscrete;break;case vo:t=this.InterpolantFactoryMethodLinear;break;case El:t=this.InterpolantFactoryMethodSmooth}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0){if(e===this.DefaultInterpolation)throw new Error(n);this.setInterpolation(this.DefaultInterpolation)}return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return go;case this.InterpolantFactoryMethodLinear:return vo;case this.InterpolantFactoryMethodSmooth:return El}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e}return this}trim(e,t){let n=this.times,r=n.length,a=0,s=r-1;for(;a!==r&&n[a]<e;)++a;for(;s!==-1&&n[s]>t;)--s;if(++s,a!==0||s!==r){a>=s&&(s=Math.max(s,1),a=s-1);let o=this.getValueSize();this.times=n.slice(a,s),this.values=this.values.slice(a*o,s*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!=0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,r=this.values,a=n.length;a===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let s=null;for(let o=0;o!==a;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(s!==null&&s>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,s),e=!1;break}s=l}if(r!==void 0&&Em(r))for(let o=0,l=r.length;o!==l;++o){let c=r[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===El,a=e.length-1,s=1;for(let o=1;o<a;++o){let l=!1,c=e[o];if(c!==e[o+1]&&(o!==1||c!==e[0]))if(r)l=!0;else{let h=o*n,p=h-n,u=h+n;for(let f=0;f!==n;++f){let y=t[h+f];if(y!==t[p+f]||y!==t[u+f]){l=!0;break}}}if(l){if(o!==s){e[s]=e[o];let h=o*n,p=s*n;for(let u=0;u!==n;++u)t[p+u]=t[h+u]}++s}}if(a>0){e[s]=e[a];for(let o=a*n,l=s*n,c=0;c!==n;++c)t[l+c]=t[o+c];++s}return s!==e.length?(this.times=e.slice(0,s),this.values=t.slice(0,s*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,n}};Qn.prototype.TimeBufferType=Float32Array,Qn.prototype.ValueBufferType=Float32Array,Qn.prototype.DefaultInterpolation=vo;var pr=class extends Qn{};pr.prototype.ValueTypeName="bool",pr.prototype.ValueBufferType=Array,pr.prototype.DefaultInterpolation=go,pr.prototype.InterpolantFactoryMethodLinear=void 0,pr.prototype.InterpolantFactoryMethodSmooth=void 0;var Kc=class extends Qn{};Kc.prototype.ValueTypeName="color";var Qc=class extends Qn{};Qc.prototype.ValueTypeName="number";var $c=class extends _a{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let a=this.resultBuffer,s=this.sampleValues,o=this.valueSize,l=(n-t)/(r-t),c=e*o;for(let h=c+o;c!==h;c+=4)zn.slerpFlat(a,0,s,c-o,s,c,l);return a}},ns=class extends Qn{InterpolantFactoryMethodLinear(e){return new $c(this.times,this.values,this.getValueSize(),e)}};ns.prototype.ValueTypeName="quaternion",ns.prototype.DefaultInterpolation=vo,ns.prototype.InterpolantFactoryMethodSmooth=void 0;var fr=class extends Qn{};fr.prototype.ValueTypeName="string",fr.prototype.ValueBufferType=Array,fr.prototype.DefaultInterpolation=go,fr.prototype.InterpolantFactoryMethodLinear=void 0,fr.prototype.InterpolantFactoryMethodSmooth=void 0;var eh=class extends Qn{};eh.prototype.ValueTypeName="vector";var th=class{constructor(e,t,n){let r=this,a,s=!1,o=0,l=0,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(h){l++,s===!1&&r.onStart!==void 0&&r.onStart(h,o,l),s=!0},this.itemEnd=function(h){o++,r.onProgress!==void 0&&r.onProgress(h,o,l),o===l&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(h){r.onError!==void 0&&r.onError(h)},this.resolveURL=function(h){return a?a(h):h},this.setURLModifier=function(h){return a=h,this},this.addHandler=function(h,p){return c.push(h,p),this},this.removeHandler=function(h){let p=c.indexOf(h);return p!==-1&&c.splice(p,2),this},this.getHandler=function(h){for(let p=0,u=c.length;p<u;p+=2){let f=c[p],y=c[p+1];if(f.global&&(f.lastIndex=0),f.test(h))return y}return null}}},Tm=new th,nh=class{constructor(e){this.manager=e!==void 0?e:Tm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise((function(r,a){n.load(e,r,t,a)}))}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};nh.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ma=class extends Yt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ye(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),t}};var $l=new yt,mu=new I,gu=new I,fs=class{constructor(e){this.camera=e,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new be(512,512),this.map=null,this.mapPass=null,this.matrix=new yt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ua,this._frameExtents=new be(1,1),this._viewportCount=1,this._viewports=[new Ot(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;mu.setFromMatrixPosition(e.matrixWorld),t.position.copy(mu),gu.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(gu),t.updateMatrixWorld(),$l.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix($l),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply($l)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),this.mapSize.x===512&&this.mapSize.y===512||(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},ih=class extends fs{constructor(){super(new pn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){let t=this.camera,n=2*ca*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height,a=e.distance||t.far;n===t.fov&&r===t.aspect&&a===t.far||(t.fov=n,t.aspect=r,t.far=a,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},ms=class extends Ma{constructor(e,t,n=0,r=Math.PI/3,a=0,s=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Yt.DEFAULT_UP),this.updateMatrix(),this.target=new Yt,this.distance=n,this.angle=r,this.penumbra=a,this.decay=s,this.map=null,this.shadow=new ih}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},vu=new yt,Ja=new I,ec=new I,rh=class extends fs{constructor(){super(new pn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new be(4,2),this._viewportCount=6,this._viewports=[new Ot(2,1,1,1),new Ot(0,1,1,1),new Ot(3,1,1,1),new Ot(1,1,1,1),new Ot(3,0,1,1),new Ot(1,0,1,1)],this._cubeDirections=[new I(1,0,0),new I(-1,0,0),new I(0,0,1),new I(0,0,-1),new I(0,1,0),new I(0,-1,0)],this._cubeUps=[new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,0,1),new I(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,r=this.matrix,a=e.distance||n.far;a!==n.far&&(n.far=a,n.updateProjectionMatrix()),Ja.setFromMatrixPosition(e.matrixWorld),n.position.copy(Ja),ec.copy(n.position),ec.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(ec),n.updateMatrixWorld(),r.makeTranslation(-Ja.x,-Ja.y,-Ja.z),vu.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(vu)}},$i=class extends Ma{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=r,this.shadow=new rh}get power(){return 4*this.intensity*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},ah=class extends fs{constructor(){super(new pa(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},jo=class extends Ma{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Yt.DEFAULT_UP),this.updateMatrix(),this.target=new Yt,this.shadow=new ah}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},Yo=class extends Ma{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}};var L0=new yt,I0=new yt,U0=new yt;var xa=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=yu(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=yu();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}};function yu(){return(typeof performance>"u"?Date:performance).now()}var D0=new I,N0=new zn,O0=new I,B0=new I;var F0=new I,z0=new zn,H0=new I,k0=new I;var dh="\\[\\]\\.:\\/",wm=new RegExp("["+dh+"]","g"),tc="[^"+dh+"]",Am="[^"+dh.replace("\\.","")+"]",Rm=new RegExp("^"+/((?:WC+[\/:])*)/.source.replace("WC",tc)+/(WCOD+)?/.source.replace("WCOD",Am)+/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",tc)+/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",tc)+"$"),Cm=["material","materials","bones","map"],Gt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(wm,"")}static parseTrackName(e){let t=Rm.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let a=n.nodeName.substring(r+1);Cm.indexOf(a)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=a)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(a){for(let s=0;s<a.length;s++){let o=a[s];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,a=n.length;r!==a;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,a=n.length;r!==a;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,a=n.length;r!==a;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,a=n.length;r!==a;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,r=t.propertyName,a=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e)return void console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material)return void console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.materials)return void console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);e=e.material.materials;break;case"bones":if(!e.skeleton)return void console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material)return void console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.map)return void console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);e=e.material.map;break;default:if(e[n]===void 0)return void console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);e=e[n]}if(c!==void 0){if(e[c]===void 0)return void console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);e=e[c]}}let s=e[r];if(s===void 0){let c=t.nodeName;return void console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+r+" but it wasn't found.",e)}let o=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(a!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry)return void console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);if(!e.geometry.morphAttributes)return void console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);e.morphTargetDictionary[a]!==void 0&&(a=e.morphTargetDictionary[a])}l=this.BindingType.ArrayElement,this.resolvedProperty=s,this.propertyIndex=a}else s.fromArray!==void 0&&s.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=s):Array.isArray(s)?(l=this.BindingType.EntireArray,this.resolvedProperty=s):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Gt.Composite=class{constructor(i,e,t){let n=t||Gt.parseTrackName(e);this._targetGroup=i,this._bindings=i.subscribe_(e,n)}getValue(i,e){this.bind();let t=this._targetGroup.nCachedObjects_,n=this._bindings[t];n!==void 0&&n.getValue(i,e)}setValue(i,e){let t=this._bindings;for(let n=this._targetGroup.nCachedObjects_,r=t.length;n!==r;++n)t[n].setValue(i,e)}bind(){let i=this._bindings;for(let e=this._targetGroup.nCachedObjects_,t=i.length;e!==t;++e)i[e].bind()}unbind(){let i=this._bindings;for(let e=this._targetGroup.nCachedObjects_,t=i.length;e!==t;++e)i[e].unbind()}},Gt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},Gt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},Gt.prototype.GetterByBindingType=[Gt.prototype._getValue_direct,Gt.prototype._getValue_array,Gt.prototype._getValue_arrayElement,Gt.prototype._getValue_toArray],Gt.prototype.SetterByBindingTypeAndVersioning=[[Gt.prototype._setValue_direct,Gt.prototype._setValue_direct_setNeedsUpdate,Gt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Gt.prototype._setValue_array,Gt.prototype._setValue_array_setNeedsUpdate,Gt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Gt.prototype._setValue_arrayElement,Gt.prototype._setValue_arrayElement_setNeedsUpdate,Gt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Gt.prototype._setValue_fromArray,Gt.prototype._setValue_fromArray_setNeedsUpdate,Gt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var G0=new Float32Array(1);var V0=new be;var W0=new I,X0=new I;var j0=new I;var Y0=new I,q0=new yt,Z0=new yt;var J0=new I,K0=new Ye,Q0=new Ye;var $0=new I,eg=new I,tg=new I;var ng=new I,ig=new rs;var rg=new ei;var ag=new I;typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"160"}})),typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="160");var q=null,Qo=["// noel.js - a wish for you","const tree = new Pine();","","const gift = Box.open();","const light = gift.spiral(4.25);","","const halo = light.burst();","await halo.rings();","","const dust = halo.scatter();","await tree.fill(dust);"],Je={codeEnd:4.35,lidStart:.55,lidEnd:.95,flash:.72,flashEnd:1.1,climbStart:.98,climbEnd:4.48,bloomStart:4.34,bloomEnd:5.42,roseOut:5.26,cloudFull:6.36,skelStart:6.1,skelEnd:6.8,fillStart:6.4,fillEnd:9.25,ribbonFillStart:7.08,ribbonFillEnd:9.12,revealStart:9.72,revealEnd:11.48,total:11.56},xt=Math.PI*2,Wu=4.25,jt=(i,e,t)=>i<e?e:i>t?t:i,Lt=(i,e,t)=>{let n=jt((t-i)/(e-i),0,1);return n*n*(3-2*n)},ph=i=>1-Math.pow(1-i,3),Lm=i=>i<.5?4*i*i*i:1-Math.pow(-2*i+2,3)/2,Pt=(i,e)=>i+Math.random()*(e-i),vs=(i,e,t)=>i+(e-i)*t,Ta=i=>"rgb("+(i[0]|0)+","+(i[1]|0)+","+(i[2]|0)+")";function $o(i,e,t,n,r,a){a=Math.min(a,n/2,r/2),i.beginPath(),i.moveTo(e+a,t),i.arcTo(e+n,t,e+n,t+r,a),i.arcTo(e+n,t+r,e,t+r,a),i.arcTo(e,t+r,e,t,a),i.arcTo(e,t,e+n,t,a),i.closePath()}function Im(){let i=document.createElement("canvas");i.width=i.height=64;let e=i.getContext("2d"),t=e.createRadialGradient(32,32,0,32,32,32);return t.addColorStop(0,"rgba(255,255,255,1)"),t.addColorStop(.18,"rgba(255,240,214,0.92)"),t.addColorStop(.48,"rgba(255,204,138,0.30)"),t.addColorStop(1,"rgba(255,190,112,0)"),e.fillStyle=t,e.fillRect(0,0,64,64),i}function Um(){if(!q||!q.ctx)return;let i=q.ctx,e=[q.lightSprite,q.cloudTex,q.redBauble,q.goldBauble,q.snowSprite];i.save(),i.setTransform(1,0,0,1,0,0),i.globalCompositeOperation="source-over",i.globalAlpha=1;for(let t=0;t<e.length;t++){let n=e[t];n&&i.drawImage(n,0,0,n.width||64,n.height||64)}i.globalCompositeOperation="lighter",i.globalAlpha=.6,q.lightSprite&&i.drawImage(q.lightSprite,4,4,16,16),q.cloudTex&&i.drawImage(q.cloudTex,2,2,96,96),q.redBauble&&i.drawImage(q.redBauble,8,8,24,24),q.goldBauble&&i.drawImage(q.goldBauble,34,8,24,24),q.snowSprite&&i.drawImage(q.snowSprite,60,8,20,20),q.giftSprites&&(i.drawImage(q.giftSprites.front,86,8,32,24),i.drawImage(q.giftSprites.lid,122,8,32,24),i.drawImage(q.giftSprites.light,158,8,32,32)),i.globalAlpha=1,i.lineCap="round",i.lineJoin="round";for(let t of[17.5,9.5,7.3,4.55,.95])i.lineWidth=t,i.strokeStyle="rgba(255,214,234,0.9)",i.beginPath(),i.moveTo(4,4),i.quadraticCurveTo(16,10,34,6),i.stroke();i.fillStyle="rgba(255,230,244,0.9)",i.fillRect(10,10,7,7),i.beginPath(),i.arc(22,14,3,0,xt),i.fill(),i.restore(),i.setTransform(1,0,0,1,0,0),i.clearRect(0,0,q.canvas.width,q.canvas.height)}function Vu(i,e,t){let n=document.createElement("canvas");n.width=n.height=64;let r=n.getContext("2d"),a=r.createRadialGradient(23,20,1,32,34,31);return a.addColorStop(0,t),a.addColorStop(.22,i),a.addColorStop(.72,e),a.addColorStop(1,"rgba(28,2,8,0.95)"),r.fillStyle=a,r.beginPath(),r.arc(32,32,29,0,xt),r.fill(),r.fillStyle="rgba(255,246,224,0.78)",r.beginPath(),r.ellipse(23,19,6.5,4.2,-.55,0,xt),r.fill(),r.strokeStyle="rgba(255,218,152,0.82)",r.lineWidth=3.2,r.beginPath(),r.moveTo(26,7),r.lineTo(38,7),r.stroke(),n}function Dm(){let i=document.createElement("canvas");i.width=i.height=64;let e=i.getContext("2d");e.translate(32,32),e.strokeStyle="rgba(255,250,246,0.96)",e.lineCap="round",e.lineWidth=2.5;let t=e.createRadialGradient(0,0,0,0,0,26);t.addColorStop(0,"rgba(255,244,232,0.55)"),t.addColorStop(1,"rgba(255,226,214,0)"),e.fillStyle=t,e.beginPath(),e.arc(0,0,26,0,xt),e.fill();for(let n=0;n<6;n++)e.save(),e.rotate(n*Math.PI/3),e.beginPath(),e.moveTo(0,0),e.lineTo(0,-24),e.moveTo(0,-14),e.lineTo(-6,-19),e.moveTo(0,-14),e.lineTo(6,-19),e.stroke(),e.restore();return e.fillStyle="#fffaf2",e.beginPath(),e.arc(0,0,3.4,0,xt),e.fill(),i}function Nm(i){let a=document.createElement("canvas");a.width=a.height=1024;let s=a.getContext("2d");s.translate(512,512),s.globalCompositeOperation="lighter",s.filter="blur(18px)";let o=i?28:44;for(let p=0;p<o;p++){let u=Math.random()*xt,f=Math.sqrt(Math.random())*501.76*.68,y=Math.cos(u)*f,M=Math.sin(u)*f*.74,m=501.76*Pt(.15,.31),x=s.createRadialGradient(y,M,0,y,M,m),v=Math.random(),g=v<.4?"255,174,214":v<.7?"255,208,232":v<.88?"240,164,226":"255,232,226";x.addColorStop(0,"rgba("+g+","+Pt(.12,.25).toFixed(3)+")"),x.addColorStop(.42,"rgba("+g+","+Pt(.06,.13).toFixed(3)+")"),x.addColorStop(1,"rgba("+g+",0)"),s.fillStyle=x,s.beginPath(),s.arc(y,M,m,0,xt),s.fill()}s.filter="blur(10px)";for(let p=0;p<(i?12:20);p++){let u=-.2+Math.random()*(Math.PI+.4),f=501.76*Pt(.18,.6),y=Math.cos(u)*f,M=Math.sin(u)*f*.68,m=501.76*Pt(.055,.13),x=s.createRadialGradient(y,M,0,y,M,m);x.addColorStop(0,"rgba(255,235,246,"+Pt(.18,.32).toFixed(3)+")"),x.addColorStop(.52,"rgba(255,198,228,0.09)"),x.addColorStop(1,"rgba(255,178,216,0)"),s.fillStyle=x,s.beginPath(),s.arc(y,M,m,0,xt),s.fill()}s.filter="none";let l=i?11e3:24e3;for(let p=0;p<l;p++){let u=Math.pow(Math.random(),.62),f=Math.random()*xt,y=501.76*u,M=Math.cos(f)*y,m=Math.sin(f)*y,x=.55+.45*Math.pow(.5+.5*Math.sin(f*3+u*10),2),v=jt(1.05-u*.88,.12,1)*x,g=Math.random(),w=g<.56?"255,186,218":g<.8?"255,228,240":g<.93?"226,168,226":"255,236,206";s.fillStyle="rgba("+w+","+(Pt(.06,.28)*v).toFixed(3)+")";let R=Pt(.55,1.55);s.beginPath(),s.arc(M,m,R,0,xt),s.fill()}for(let p=0;p<(i?180:320);p++){let u=Math.pow(Math.random(),.72)*.88,f=Math.random()*xt,y=Math.cos(f)*501.76*u,M=Math.sin(f)*501.76*u,m=Pt(.8,2),x=s.createRadialGradient(y,M,0,y,M,m*3.2);x.addColorStop(0,"rgba(255,244,250,"+Pt(.55,.9).toFixed(2)+")"),x.addColorStop(.35,"rgba(255,206,234,"+Pt(.18,.32).toFixed(2)+")"),x.addColorStop(1,"rgba(255,170,214,0)"),s.fillStyle=x,s.beginPath(),s.arc(y,M,m*3.2,0,xt),s.fill()}let c=s.createRadialGradient(0,0,501.76*.08,0,0,501.76*.82);c.addColorStop(0,"rgba(255,196,226,0.08)"),c.addColorStop(.54,"rgba(255,182,220,0.12)"),c.addColorStop(.82,"rgba(250,162,214,0.06)"),c.addColorStop(1,"rgba(255,150,200,0)"),s.fillStyle=c,s.beginPath(),s.arc(0,0,501.76,0,xt),s.fill(),s.globalCompositeOperation="destination-in";let h=s.createRadialGradient(0,0,501.76*.24,0,0,501.76);return h.addColorStop(0,"rgba(0,0,0,1)"),h.addColorStop(.64,"rgba(0,0,0,0.96)"),h.addColorStop(.84,"rgba(0,0,0,0.48)"),h.addColorStop(1,"rgba(0,0,0,0)"),s.fillStyle=h,s.beginPath(),s.arc(0,0,501.76,0,xt),s.fill(),a}function uh(i,e,t){let n=document.createElement("canvas");n.width=Math.max(1,Math.ceil(i.w*e)),n.height=Math.max(1,Math.ceil(i.h*e));let r=n.getContext("2d");return r.setTransform(e,0,0,e,-i.x*e,-i.y*e),r.lineCap="butt",r.lineJoin="miter",t(r),n}function Om(i,e,t){let n=e*.78,r=e*.2,a=e*.085,s=-e*.49,o=t*.48,l=t*.5,c=l-o,h=s+n,p=i.createLinearGradient(s,c,s+n,l);p.addColorStop(0,"#fbd2df"),p.addColorStop(.35,"#f6b7cc"),p.addColorStop(.72,"#ea9cb7"),p.addColorStop(1,"#d57f9d"),i.fillStyle=p,$o(i,s,c,n,o,e*.018),i.fill(),i.save(),$o(i,s,c,n,o,e*.018),i.clip();let u=i.createLinearGradient(s,l,s+n*.86,c);u.addColorStop(0,"rgba(255,255,255,0)"),u.addColorStop(.4,"rgba(255,248,252,0.03)"),u.addColorStop(.56,"rgba(255,252,254,0.30)"),u.addColorStop(.66,"rgba(255,240,247,0.07)"),u.addColorStop(1,"rgba(255,255,255,0)"),i.fillStyle=u,i.fillRect(s,c,n,o);let f=i.createLinearGradient(0,c+o*.62,0,l);f.addColorStop(0,"rgba(120,36,68,0)"),f.addColorStop(1,"rgba(110,32,62,0.26)"),i.fillStyle=f,i.fillRect(s,c,n,o),i.restore(),i.strokeStyle="rgba(255,240,246,0.55)",i.lineWidth=Math.max(1,e*.006),i.beginPath(),i.moveTo(s+e*.015,c+e*.008),i.lineTo(h-e*.015,c+e*.008),i.stroke(),i.strokeStyle="rgba(140,56,86,0.35)",i.beginPath(),i.moveTo(s+e*.015,l-e*.008),i.lineTo(h-e*.015,l-e*.008),i.stroke();let y=i.createLinearGradient(h,c-a,h+r,l);y.addColorStop(0,"#e999b5"),y.addColorStop(.5,"#cf7695"),y.addColorStop(1,"#b25f7d"),i.fillStyle=y,i.beginPath(),i.moveTo(h,c),i.lineTo(h+r,c-a),i.lineTo(h+r,l-a),i.lineTo(h,l),i.closePath(),i.fill();let M=n*.14,m=s+n*.45,x=i.createLinearGradient(m,0,m+M,0);x.addColorStop(0,"#f6c9da"),x.addColorStop(.32,"#fff6fa"),x.addColorStop(.62,"#ffe4ee"),x.addColorStop(1,"#edb0c6"),i.fillStyle=x,i.fillRect(m,c,M,o),i.strokeStyle="rgba(222,148,176,0.55)",i.lineWidth=Math.max(.8,e*.004),i.strokeRect(m,c,M,o);let v=h+r*.08,g=n*.115,w=i.createLinearGradient(v,0,v+g,0);w.addColorStop(0,"#edb3c8"),w.addColorStop(.5,"#ffe4ee"),w.addColorStop(1,"#d891ac"),i.fillStyle=w,i.beginPath(),i.moveTo(v,c-a*.08),i.lineTo(v+g,c-a*.1),i.lineTo(v+g,l-a*.9),i.lineTo(v,l-a*.88),i.closePath(),i.fill();let R=c+o*.4,A=o*.13,O=i.createLinearGradient(0,R,0,R+A);O.addColorStop(0,"#ffe7f0"),O.addColorStop(.5,"#fff6fa"),O.addColorStop(1,"#f2bcd1"),i.fillStyle=O,i.fillRect(s,R,n,A),i.beginPath(),i.moveTo(h,R),i.lineTo(h+r,R-a),i.lineTo(h+r,R+A-a),i.lineTo(h,R+A),i.closePath(),i.fillStyle="rgba(236,168,194,0.9)",i.fill(),i.strokeStyle="rgba(214,140,168,0.5)",i.lineWidth=Math.max(.8,e*.004),i.beginPath(),i.moveTo(s,R),i.lineTo(s+n,R),i.moveTo(s,R+A),i.lineTo(s+n,R+A),i.stroke()}function Bm(i,e,t){let n=e*.83,r=e*.2,a=e*.088,s=t*.16,o=-n*.5,l=o+n,c=o+n*.48+r*.3,h=n*.135,p=c-h*.5,u=i.createLinearGradient(p,0,p+h,0);u.addColorStop(0,"#f6c9da"),u.addColorStop(.32,"#fff6fa"),u.addColorStop(.62,"#ffe4ee"),u.addColorStop(1,"#edb0c6");let f=i.createLinearGradient(o,-s-a,l+r,-s);f.addColorStop(0,"#ffe1ec"),f.addColorStop(.55,"#fbc4d8"),f.addColorStop(1,"#f0a4c0"),i.fillStyle=f,i.beginPath(),i.moveTo(o,-s),i.lineTo(l,-s),i.lineTo(l+r,-s-a),i.lineTo(o+r,-s-a),i.closePath(),i.fill(),i.fillStyle=u,i.beginPath(),i.moveTo(p,-s),i.lineTo(p+h,-s),i.lineTo(p+h+r,-s-a),i.lineTo(p+r,-s-a),i.closePath(),i.fill();let y=i.createLinearGradient(l,-s,l+r,0);y.addColorStop(0,"#e294b0"),y.addColorStop(1,"#b96481"),i.fillStyle=y,i.beginPath(),i.moveTo(l,-s),i.lineTo(l+r,-s-a),i.lineTo(l+r,-a),i.lineTo(l,0),i.closePath(),i.fill();let M=i.createLinearGradient(o,-s,l,0);M.addColorStop(0,"#ffe3ee"),M.addColorStop(.38,"#fac0d5"),M.addColorStop(1,"#e999b6"),i.fillStyle=M,$o(i,o,-s,n,s,e*.016),i.fill(),i.fillStyle=u,i.fillRect(p,-s,h,s),i.strokeStyle="rgba(228,156,184,0.55)",i.lineWidth=Math.max(.8,e*.004),i.strokeRect(p,-s,h,s),i.strokeStyle="rgba(255,244,249,0.6)",i.beginPath(),i.moveTo(o+e*.02,-s+e*.007),i.lineTo(l-e*.02,-s+e*.007),i.stroke(),i.save(),i.translate(c,-s-a*.62);let m=e*.2,x=t*.115;for(let g of[-1,1]){let w=i.createLinearGradient(0,0,g*m*.6,x*1.9);w.addColorStop(0,"#ffeaf2"),w.addColorStop(.6,"#f9c2d6"),w.addColorStop(1,"#eb9fbb"),i.fillStyle=w,i.beginPath(),i.moveTo(g*m*.12,x*.1),i.bezierCurveTo(g*m*.42,x*.55,g*m*.58,x*1.15,g*m*.72,x*1.72),i.lineTo(g*m*.5,x*1.52),i.lineTo(g*m*.38,x*1.86),i.bezierCurveTo(g*m*.3,x*1.22,g*m*.12,x*.62,-g*m*.04,x*.16),i.closePath(),i.fill(),i.strokeStyle="rgba(224,150,178,0.55)",i.lineWidth=Math.max(.8,e*.004),i.stroke()}for(let g of[-1,1]){i.save(),i.translate(g*m*.46,-x*.62),i.rotate(g*.3);let w=i.createRadialGradient(-g*m*.24,-x*.18,0,0,0,m*.72);w.addColorStop(0,"#fff8fb"),w.addColorStop(.45,"#ffe1ec"),w.addColorStop(.85,"#f7bdd3"),w.addColorStop(1,"#e89bb8"),i.fillStyle=w,i.beginPath(),i.ellipse(0,0,m*.6,x*.78,0,0,xt),i.fill(),i.strokeStyle="rgba(222,148,176,0.60)",i.lineWidth=Math.max(1,e*.005),i.stroke(),i.beginPath(),i.ellipse(g*m*.03,x*.03,m*.3,x*.43,g*-.12,0,xt);let R=i.createLinearGradient(0,-x*.45,0,x*.45);R.addColorStop(0,"rgba(98,16,44,0.42)"),R.addColorStop(.55,"rgba(132,34,66,0.25)"),R.addColorStop(1,"rgba(255,226,238,0.22)"),i.fillStyle=R,i.fill(),i.beginPath(),i.ellipse(g*m*.06,x*.06,m*.27,x*.34,0,.2,xt*.86),i.strokeStyle="rgba(210,130,160,0.45)",i.lineWidth=Math.max(.8,e*.004),i.stroke(),i.beginPath(),i.ellipse(-g*m*.12,-x*.2,m*.22,x*.25,0,Math.PI*1.02,Math.PI*1.88),i.strokeStyle="rgba(255,255,255,0.62)",i.lineWidth=Math.max(.9,e*.005),i.stroke(),i.restore()}let v=i.createRadialGradient(-m*.06,-x*.1,0,0,0,m*.24);v.addColorStop(0,"#ffffff"),v.addColorStop(.55,"#ffe8f1"),v.addColorStop(1,"#eaa5bf"),i.fillStyle=v,i.beginPath(),i.ellipse(0,0,m*.22,x*.42,0,0,xt),i.fill(),i.strokeStyle="rgba(214,138,166,0.66)",i.lineWidth=Math.max(.9,e*.0045),i.stroke(),i.restore()}function Fm(i,e){let t=e*1.05,n=i.createRadialGradient(0,0,0,0,0,t);n.addColorStop(0,"rgba(255,247,251,0.76)"),n.addColorStop(.3,"rgba(255,212,232,0.48)"),n.addColorStop(.66,"rgba(255,150,200,0.18)"),n.addColorStop(1,"rgba(255,130,190,0)"),i.fillStyle=n,i.beginPath(),i.arc(0,0,t,0,xt),i.fill()}function zm(){if(!q||!q.gift)return;let i=q.gift,e=i.w,t=i.h,n=Math.max(1.5,Math.min(3,q.dpr*1.5)),r={x:-.53*e,y:-.03*t,w:1.06*e,h:.59*t},a={x:-.47*e,y:-.42*t,w:1.14*e,h:.49*t},s=e*2.1,o=Math.max(1,Math.min(1.5,640/s));q.giftSprites={frontBox:r,lidBox:a,front:uh(r,n,l=>Om(l,e,t)),lid:uh(a,n,l=>Bm(l,e,t)),light:uh({x:-e*1.05,y:-e*1.05,w:s,h:s},o,l=>Fm(l,e))}}function Hm(i,e,t,n){let r=Lt(Je.lidStart,Je.lidEnd,e),a=.9+.1*Lt(0,.36,e)+.012*Math.sin(e*2.4),s=t.w,o=t.h,l=t.x,c=t.y,h=q.minD,p=.35+.65*Lt(.2,.7,e),u=i.createRadialGradient(l,c-o*.1,0,l,c-o*.1,s*1.95);u.addColorStop(0,"rgba(255,168,204,"+(.16+.18*r)*p+")"),u.addColorStop(.42,"rgba(255,120,176,"+(.07+.1*r)*p+")"),u.addColorStop(1,"rgba(255,110,170,0)"),i.fillStyle=u,i.beginPath(),i.arc(l,c-o*.1,s*1.95,0,xt),i.fill();let f=(.1+.84*Lt(Je.lidStart-.12,Je.lidStart+.22,e))*(1-Lt(Je.flashEnd,Je.flashEnd+.5,e));if(f>.01){let J=c-o*.52-r*o*.22,ne=i.createLinearGradient(l-s*2.6,0,l+s*2.6,0);ne.addColorStop(0,"rgba(255,150,200,0)"),ne.addColorStop(.5,"rgba(255,222,238,"+.62*f+")"),ne.addColorStop(1,"rgba(255,150,200,0)"),i.fillStyle=ne,i.fillRect(l-s*2.6,J-Math.max(.8,o*.012),s*5.2,Math.max(1.6,o*.024))}i.save(),i.translate(l,c),i.scale(a,a);let y=s*.78,M=s*.2,m=s*.085,x=-s*.49,v=o*.48,g=o*.5,w=g-v,R=x+y,A=q.giftSprites;i.beginPath(),i.moveTo(x,w),i.lineTo(R,w),i.lineTo(R+M,w-m),i.lineTo(x+M,w-m),i.closePath();let O=i.createLinearGradient(0,w-m,0,w);if(O.addColorStop(0,"#5a2338"),O.addColorStop(1,"#8e3f5c"),i.fillStyle=O,i.fill(),r>.01&&A){let J=x+y*.46,ne=w-m*.5;i.save(),i.globalCompositeOperation="lighter",i.globalAlpha*=r;let H=s*1.05;i.drawImage(A.light,J-H,ne-H*.66,H*2,H*2*.66),i.restore()}A&&i.drawImage(A.front,A.frontBox.x,A.frontBox.y,A.frontBox.w,A.frontBox.h);let X=r*o*.33,G=o*.16;if(i.save(),i.translate(0,w-m*.35-X),i.rotate(-r*.17),i.translate(0,(1-r)*G),A&&i.drawImage(A.lid,A.lidBox.x,A.lidBox.y,A.lidBox.w,A.lidBox.h),i.restore(),e>Je.lidStart-.18&&e<Je.flashEnd+.55){let J=Lt(Je.lidStart-.18,Je.lidStart+.2,e)*(1-Lt(Je.flashEnd,Je.flashEnd+.55,e));for(let ne=0;ne<16;ne++){let H=ne*2.399,K=s*(.42+.55*(ne*37%10)/10),te=Math.cos(H)*K,ye=-o*.45+Math.sin(H)*K*.62,Ce=.4+.6*Math.sin(e*9+ne*1.7),ue=Math.max(1,s*.012*(.6+.5*Ce));i.globalAlpha=J*(.35+.45*Ce),i.fillStyle=ne%3===0?"#ffe0ee":"#fff4fa",i.fillRect(te-ue/2,ye-ue/2,ue,ue)}i.globalAlpha=1}i.restore()}function km(i,e,t,n,r){let a=r?11:12.5,s=r?15:18,o=13,l=11,c=20,h=1-Lt(5.35,5.95,e);if(h<=.01)return;let p=Math.min(318,t*.42),u=c+Qo.length*s+l*2;i.save(),i.globalAlpha=h*.92,i.fillStyle="rgba(6,10,18,0.70)",$o(i,22,22,p,u,9),i.fill(),i.strokeStyle="rgba(150,190,235,0.16)",i.lineWidth=1,i.stroke(),i.textAlign="left",i.textBaseline="top",i.font="700 "+(a+1)+"px Consolas,Menlo,monospace",i.fillStyle="#e7c98e",i.fillText("noel.js",22+o,22+l),i.font=a+"px Consolas,Menlo,monospace";let f=Qo.reduce((x,v)=>x+v.length,0),M=Math.floor(Lt(.25,Je.codeEnd,e)*f),m=null;for(let x=0;x<Qo.length;x++){let v=Qo[x],g=v.slice(0,Math.max(0,Math.min(v.length,M)));M-=v.length,g&&(i.fillStyle=v.trim().indexOf("//")===0?"#6d87a5":"#cfe5fb",i.fillText(g,22+o,22+l+c+x*s)),M<0&&!m&&(m={x:22+o+(g?i.measureText(g).width:0),y:22+l+c+x*s}),M===0&&!m&&(m={x:22+o+(g?i.measureText(g).width:0),y:22+l+c+x*s})}m&&Math.floor(e*2.2)%2===0&&(i.fillStyle="#e8f4ff",i.fillText("|",m.x,m.y)),i.restore()}function Gm(i,e){let t=i*.5,n=e*.095,r=e*.83,a=i*.215,s=[];for(let o=0;o<9;o++){let l=o/8,c=r-(r-e*.29)*Math.pow(l,1.05),h=e*(.105*(1-l*.55));s.push({cy:c,top:c-h,hw:a*(1-l*.86)*(o===8?.5:1),t:l})}return{cx:t,topY:n,bottomY:r,tiers:s,w:i,h:e}}function Xu(i){return[i.x+i.w*(-.49+.78*.46),i.y+i.h*.02-i.w*.085*.5]}function Vm(i,e,t,n,r){let a=e.bottomY+n*.028,s=e.topY+n*.03,o=Math.max(e.baseHW*1.045,r*.16),l=a-(a-s)*Math.pow(jt(i,0,1),.9),c=o*Math.pow(1-jt(i,0,1),.86)+r*.005,h=-Math.PI/2+i*xt*Wu;return[e.cx+Math.cos(h)*c,l+Math.sin(h)*c*.215,c]}function fh(i,e,t){let n=q.skel,r=q.minD,[a,s]=Vm(i,n,e,t,r),o=q.gift,[l,c]=Xu(o),h=Lt(0,.105,i);return[l+(a-l)*h,c+(s-c)*h]}function ju(i,e){let t=i.tiers.slice().sort((n,r)=>r.cy-n.cy);if(e>=t[0].cy)return t[0].hw;if(e<=t[t.length-1].cy)return Math.max(2,t[t.length-1].hw);for(let n=0;n<t.length-1;n++){let r=t[n],a=t[n+1];if(e<=r.cy&&e>=a.cy){let s=(r.cy-e)/Math.max(1,r.cy-a.cy),o=s*s*(3-2*s);return Math.max(2,vs(r.hw,a.hw,o))}}return Math.max(2,t[t.length-1].hw)}function Wm(i){let e=[],t=q.isMobile?300:460,n=i.bottomY+(i.topY-i.bottomY)*.015,r=i.topY+(i.bottomY-i.topY)*.075,a=3.35;for(let s=0;s<=t;s++){let o=s/t,l=vs(n,r,Math.pow(o,.94)),c=ju(i,l)*.925,h=-Math.PI*.62+o*xt*a;e.push([i.cx+Math.cos(h)*c,l+Math.sin(h)*c*.165])}return e}function Yu(){let i=Math.random();return i<.42?[255,154,200]:i<.68?[255,196,222]:i<.84?[240,110,162]:i<.94?[255,232,242]:[255,214,170]}function Xm(i){let e=Math.random();return i===0?e<.4?[48,96,70]:e<.75?[66,118,88]:e<.92?[36,78,58]:[96,142,108]:i===1?e<.45?[255,216,132]:e<.78?[255,192,92]:[255,238,184]:i===2?e<.5?[214,46,52]:e<.8?[186,28,40]:[238,72,62]:i===3?e<.6?[244,226,192]:e<.85?[255,240,216]:[200,44,50]:i===5?e<.5?[236,184,76]:e<.82?[255,214,112]:[202,142,46]:i===6?[255,248,238]:e<.4?[255,238,214]:e<.7?[255,210,230]:[255,242,186]}function jm(i,e,t,n){let r=jt(n||0,0,Math.max(0,t-.002)),a=Math.max(18,Math.floor(460*Math.max(.04,t-r))),s=[];for(let o=0;o<=a;o++)s.push(fh(r+(t-r)*o/a,i,e));return s}function Ym(i,e,t,n,r,a,s){if(t<=5e-4||s<=.01)return;let o=jt(n||0,0,Math.max(0,t-.002)),l=jm(r,a,t,o),c=q.sc;i.save(),i.lineCap="round",i.lineJoin="round";let h=(u,f)=>{i.lineWidth=u*c,i.strokeStyle=f,i.beginPath(),i.moveTo(l[0][0],l[0][1]);for(let y=1;y<l.length-1;y++){let M=(l[y][0]+l[y+1][0])*.5,m=(l[y][1]+l[y+1][1])*.5;i.quadraticCurveTo(l[y][0],l[y][1],M,m)}i.lineTo(l[l.length-1][0],l[l.length-1][1]),i.stroke()};h(17.5,"rgba(255,126,186,"+.06*s+")"),h(9.5,"rgba(255,180,216,"+.105*s+")"),h(7.3,"rgba(186,30,46,"+.96*s+")"),h(4.55,"rgba(249,235,210,"+.99*s+")"),h(.95,"rgba(255,253,242,"+.72*s+")");let p=Math.floor((q.isMobile?54:104)*Math.min(1,t*1.25));i.globalCompositeOperation="lighter";for(let u=0;u<p;u++){let f=(u+.5)/p,y=Math.min(.34,t-o),M=Math.max(o,t-.34)+f*y,m=Math.min(l.length-1,Math.floor(jt((M-o)/Math.max(t-o,1e-4),0,1)*(l.length-1))),x=l[m],v=u*2.17,g=.35+.65*Math.sin(e*4.1+v);if(g<=.02)continue;let w=Math.sin(v*2.9)*10*c,R=(.8+1.9*(.5+.5*Math.sin(v*1.3)))*c;i.globalAlpha=jt(s*g,0,1)*.85,i.fillStyle=u%4===0?"#ffc3df":u%4===1?"#fff1f8":u%4===2?"#ff8fc4":"#ffe6c8",i.fillRect(x[0]+w,x[1]+Math.cos(v*1.7)*7,R,R)}i.restore()}function qm(i,e,t,n,r,a){if(r<=.01)return;let s=25*a,o=i.createRadialGradient(e,t,0,e,t,s);o.addColorStop(0,"rgba(255,255,255,"+.98*r+")"),o.addColorStop(.2,"rgba(255,232,244,"+.92*r+")"),o.addColorStop(.5,"rgba(255,160,206,"+.42*r+")"),o.addColorStop(1,"rgba(255,130,190,0)"),i.fillStyle=o,i.beginPath(),i.arc(e,t,s,0,xt),i.fill();let l=r*(.62+.18*Math.sin(n*9)),c=i.createLinearGradient(e-s*3.4,0,e+s*3.4,0);c.addColorStop(0,"rgba(255,160,210,0)"),c.addColorStop(.5,"rgba(255,232,244,"+l+")"),c.addColorStop(1,"rgba(255,160,210,0)"),i.fillStyle=c,i.fillRect(e-s*3.4,t-1.1*a,s*6.8,2.2*a),i.globalAlpha=l,i.fillStyle="#fff0f6",i.fillRect(e-.9*a,t-s*1.3,1.8*a,s*2.6),i.globalAlpha=1}function Sr(i,e){let t=Math.sin(i*127.1+e*311.7+.137)*43758.5453123;return t-Math.floor(t)}function Zm(i){let e=i?[82,62,44]:[176,132,104],t=[];for(let n=0;n<3;n++){let r=e[n];for(let a=0;a<r;a++){let s=n*1e3+a,o=Sr(s,5),l=o<.46?[255,243,250]:o<.74?[255,210,234]:o<.92?[255,164,214]:[255,228,190];t.push({a:a/r*xt+(Sr(s,1)-.5)*.055+n*.41,layer:n,rj:.955+.09*Sr(s,2),size:.85+2.05*Math.pow(Sr(s,3),1.7),ph:Sr(s,4)*xt,sp:2.1+3.6*Sr(s,6),lift:.55+.85*Sr(s,7),col:l})}}return t}function Jm(i,e,t){let n=Je.climbEnd-.14,r=Je.roseOut+.38;if(e<n||e>r)return;let a=jt((e-n)/(r-n),0,1),s=q.roseHoldX,o=q.roseHoldY,l=q.minD,c=Lt(0,.14,a),h=1-Lt(.64,1,a);if(c*h<=.01)return;let p=ph(jt((e-n)/.38,0,1)),u=c*h*p;i.save(),i.globalCompositeOperation="lighter",i.translate(s,o),i.scale(1,.19);let f=i.createRadialGradient(0,0,l*.08,0,0,l*.48);f.addColorStop(0,"rgba(255,214,238,0)"),f.addColorStop(.68,"rgba(255,164,214,"+.04*u+")"),f.addColorStop(.86,"rgba(255,222,242,"+.095*u+")"),f.addColorStop(1,"rgba(255,150,205,0)"),i.fillStyle=f,i.beginPath(),i.arc(0,0,l*.48,0,xt),i.fill(),i.restore();let y=[1,.7,1.22],M=[0,.075,.035],m=[1,.68,.38],x=[.55,1.05,.32];i.save(),i.globalCompositeOperation="lighter";let v=q.bloomRings||[];for(let g=0;g<v.length;g++){let w=v[g],R=w.layer,A=jt((a-M[R])/(1-M[R]),0,1),O=ph(jt((e-n-M[R]*.55)/.36,0,1)),X=Lt(.27,.96,A),G=Lt(0,.17,A),J=1-Lt(.61,1,A),ne=G*J*m[R];if(ne<=.012)continue;let H=.58+.42*Math.sin(e*w.sp+w.ph),K=jt(ne*(.46+.54*H),0,1);if(K<=.015)continue;let te=l*(.06+.34*O+.075*X)*y[R],ye=l*(.022+.058*O+.028*X)*y[R],Ce=w.a+(R===2?e*.2:0),ue=.5-.5*Math.sin(Ce),de=o+[.004,-.016,.012][R]*l-X*x[R]*l*.03,me=s+Math.cos(Ce)*te*w.rj+Math.cos(Ce)*X*l*.016*w.lift,Q=de+Math.sin(Ce)*ye*w.rj-X*l*(.008+.04*ue)*w.lift*(R===1?1.15:1),le=w.size*t*(.78+.38*H);if(i.globalAlpha=K,w.size>2.15){let Pe=le*5.4;i.globalAlpha=K*.48,i.drawImage(q.lightSprite,me-Pe/2,Q-Pe/2,Pe,Pe),i.globalAlpha=K}i.fillStyle=Ta(w.col),i.beginPath(),i.arc(me,Q,le*.62,0,xt),i.fill(),w.size>2.05&&R===0&&(i.globalAlpha=K*.55,i.fillRect(me-le*1.25,Q-le*.14,le*2.5,le*.28),i.fillRect(me-le*.14,Q-le*1.25,le*.28,le*2.5))}i.restore()}function Km(i,e,t){let n=Lt(Je.roseOut-.34,Je.roseOut+.46,e)*t;if(n<=.01)return;let r=q.cloud,a=q.w,s=q.h,o=.042*e;i.save(),i.translate(r.x,r.y),i.scale(1,r.sq);let l=i.createRadialGradient(0,0,r.R*.1,0,0,r.R*1.16);l.addColorStop(0,"rgba(255,192,224,"+.17*n+")"),l.addColorStop(.5,"rgba(255,164,212,"+.1*n+")"),l.addColorStop(.82,"rgba(240,136,200,"+.035*n+")"),l.addColorStop(1,"rgba(240,136,200,0)"),i.fillStyle=l,i.beginPath(),i.arc(0,0,r.R*1.16,0,xt),i.fill(),i.rotate(o),i.globalCompositeOperation="lighter",i.globalAlpha=n*.8;let c=r.R*2;i.drawImage(q.cloudTex,-r.R,-r.R,c,c),i.rotate(.8-o*1.5),i.globalAlpha=n*.3,i.drawImage(q.cloudTex,-r.R*.88,-r.R*.88,c*.88,c*.88),i.rotate(-2.1+o*.8),i.globalAlpha=n*.13;let h=c*1.08;i.drawImage(q.cloudTex,-h/2,-h/2,h,h),i.restore()}function gs(i,e){return 1}function Qm(i,e,t,n,r){if(n<=.001)return;let a=30*r*(.55+.45*n),s=.94+.06*Math.sin(performance.now()*.0022),o=i.createRadialGradient(e,t,0,e,t,a*3.3);o.addColorStop(0,"rgba(255,247,214,"+.68*n+")"),o.addColorStop(.26,"rgba(255,218,146,"+.34*n+")"),o.addColorStop(.62,"rgba(255,192,108,"+.11*n+")"),o.addColorStop(1,"rgba(255,178,90,0)"),i.fillStyle=o,i.beginPath(),i.arc(e,t,a*3.3,0,xt),i.fill();let l=(u,f,y,M)=>{i.beginPath();for(let m=0;m<u*2;m++){let x=-Math.PI/2+M+m*Math.PI/u,v=m%2===0?f:y,g=e+Math.cos(x)*v,w=t+Math.sin(x)*v;m===0?i.moveTo(g,w):i.lineTo(g,w)}i.closePath()};i.save(),i.globalCompositeOperation="lighter",(u=>{let f=i.createLinearGradient(e-u,0,e+u,0);f.addColorStop(0,"rgba(255,214,140,0)"),f.addColorStop(.5,"rgba(255,246,214,"+.66*n+")"),f.addColorStop(1,"rgba(255,214,140,0)"),i.fillStyle=f,i.fillRect(e-u,t-.9*r,u*2,1.8*r),i.save(),i.translate(e,t),i.rotate(Math.PI/2),i.fillStyle=f,i.fillRect(-u*1.15,-.8*r,u*2.3,1.6*r),i.restore()})(a*2.6),i.restore(),i.save(),i.shadowColor="rgba(255,188,84,0.88)",i.shadowBlur=a*.62;let h=i.createLinearGradient(e,t-a,e,t+a);h.addColorStop(0,"rgba(255,242,178,"+.96*n+")"),h.addColorStop(.48,"rgba(255,205,98,"+.96*n+")"),h.addColorStop(1,"rgba(224,146,48,"+.92*n+")"),i.fillStyle=h,l(5,a*s,a*.43*s,0),i.fill(),i.restore();let p=i.createRadialGradient(e,t,0,e,t,a);p.addColorStop(0,"rgba(255,255,250,"+n+")"),p.addColorStop(.42,"rgba(255,246,204,"+n+")"),p.addColorStop(1,"rgba(255,216,130,"+.94*n+")"),i.fillStyle=p,l(5,a*.72*s,a*.3*s,0),i.fill(),i.fillStyle="rgba(255,255,248,"+.96*n+")",i.beginPath(),i.arc(e,t,a*.13,0,xt),i.fill()}function $m(){let e=q.isMobile?3600:9e3,t=[];for(let n=0;n<e;n++){let r=Math.random(),a=r<.54?0:r<.79?1:r<.83?2:r<.91?3:r<.965?4:r<.985?5:6,s=a===2?Pt(3.2,5.4):a===5?Pt(3,5.1):a===6?Pt(2.3,4.3):a===1?Pt(1.35,2.45):a===4?Pt(1.05,2.5):a===0?Pt(2,4.8):Pt(1.05,2.1);t.push({idx:n,kind:a,size:s,color:Xm(a),pink:Yu(),delay:Math.random(),cloudAngle:Math.random()*xt,cloudR:Math.sqrt(Math.random())*.98,cloudSpin:Pt(-.8,.8),burstAngle:Math.random()*xt,burstDist:.14+.86*Math.random(),burstSpin:Pt(-1.4,1.4),swirl:Pt(-1,1),lift:Pt(.5,1),tw:Math.random()*xt,twSpeed:Pt(1.8,4.2),order:.5,tx:0,ty:0,tnx:0,tny:0,sprite:0})}return t}function e0(){let i=q.skel,e=q.treeRibbonPts,t=q.minD,n=i.bottomY+(i.topY-i.bottomY)*.012,r=i.topY+(i.bottomY-i.topY)*.072;for(let a of q.parts){if((a.kind===1||a.kind===4||a.kind===6)&&a.idx%23===0){let p=Math.random()*xt,u=q.roseR*(.1+.42*Math.sqrt(Math.random()));a.tx=i.cx+Math.cos(p)*u,a.ty=i.topY+Math.sin(p)*u*.48,a.tnx=0,a.tny=1,a.order=.86+.1*Math.random(),a.sprite=1;continue}let s=Math.pow(Math.random(),.94),o=vs(n,r,s),l=ju(i,o)*(.91+.075*Math.random()),c=Math.random()*2-1;(a.kind===2||a.kind===3||a.kind===5||a.kind===6)&&Math.random()<.62&&(c=(c<0?-1:1)*(.52+.45*Math.random()));let h=i.cx+c*l;if(a.tx=h,a.ty=o,a.tnx=c,a.tny=s,a.sprite=a.kind===2||a.kind===5?.92+.36*Math.random():a.kind===6?.85+.35*Math.random():1,a.order=jt(.43*s+.33*(1-Math.abs(c))+.24*Math.random(),0,1),(a.kind===1||a.kind===3)&&e&&e.length&&Math.random()<.34){let p=Math.floor(Math.random()*e.length),u=e[p];a.tx=u[0]+Pt(-2.2,2.2),a.ty=u[1]+Pt(-2.2,2.2),a.tnx=(u[0]-i.cx)/Math.max(1,i.baseHW||t*.2),a.tny=.6,a.order=jt(.1+.66*(p/e.length)+.12*Math.random(),0,1),a.sprite=3}}}function t0(i,e){if(e<Je.bloomStart)return;let t=q.skel,n=q.w,r=q.h,a=q.minD,s=q.cloud,o=q.sc,l=s.x,c=s.y,h=s.R,p=s.R*s.sq,u=q.roseHoldX,f=q.roseHoldY,y=q.isMobile?420:880,M=Je.bloomStart+.42,m=Lt(Je.bloomStart+.34,Je.bloomStart+.62,e),x=Lt(Je.roseOut-.06,Je.roseOut+.42,e);i.save(),i.globalCompositeOperation="lighter";for(let v=0;v<q.parts.length;v++){if(v>=y&&e<Je.roseOut)continue;let g=q.parts[v],w=g.cloudAngle+g.cloudSpin*e,R=g.cloudR,A=l+Math.cos(w)*h*R,O=c+Math.sin(w)*p*R,X=ph(jt((e-M-g.delay*.16)/.72,0,1)),G=g.burstAngle,J=g.burstDist>.42?.8+.2*g.burstDist:.24+.55*g.burstDist,ne=.5-.5*Math.sin(G),H=u+Math.cos(G)*a*(.035+.56*X*J),K=f+Math.sin(G)*a*(.018+.038*X*J)-X*a*(.01+.032*ne)*g.lift;H+=Math.cos(G)*x*a*.03*J,K-=x*a*(.012+.026*ne)*J*g.lift;let te=v<y?m*(.2+.66*X)*(.48+.52*Math.sin(e*g.twSpeed+g.tw))*(1-.5*x):0;te<0&&(te=0);let ye=g.pink[0],Ce=g.pink[1],ue=g.pink[2],de=ye,me=Ce,Q=ue,le=Lt(Je.roseOut+g.delay*.24,Je.cloudFull+g.delay*.16,e);if(le>0){let W=Math.sin(le*Math.PI)*a*.022*g.swirl;H+=(A-H)*le+W,K+=(O-K)*le+Math.sin(le*Math.PI)*a*.025;let ae=le*(.38+.44*Math.sin(e*g.twSpeed+g.tw));te=v<y?Math.max(te*(1-le),ae):ae*Lt(Je.roseOut,Je.roseOut+.26,e)}let Pe=0;if(e>=Je.fillStart){let W=Je.fillStart+g.order*1.38,ae=Lt(W,W+.95,e);if(Pe=ae,ae>0){let V=1-ae,se=(g.tx-t.cx)/Math.max(1,t.baseHW),j=a*.042*g.lift,Z=l+jt(se,-1.5,1.5)*h*(.22+.3*g.cloudR)+g.swirl*a*.012,ee=c+(g.cloudR-.46)*p*.85,pe=g.tx,ge=g.ty,C=vs(Z,pe,.32)+g.swirl*a*.05,fe=vs(ee,ge,.3)-j,$=pe+(se>=0?1:-1)*a*.03*(.3+.7*(1-g.tny)),ie=ge+a*.02,xe=V*V*V*Z+3*V*V*ae*C+3*V*ae*ae*$+ae*ae*ae*pe,Ie=V*V*V*ee+3*V*V*ae*fe+3*V*ae*ae*ie+ae*ae*ae*ge;H=xe,K=Ie;let Ue=Lt(.16,.82,ae);de=ye+(g.color[0]-ye)*Ue,me=Ce+(g.color[1]-Ce)*Ue,Q=ue+(g.color[2]-ue)*Ue,ae>=1?(H=g.tx+Math.sin(e*.8+g.tw)*1.1,K=g.ty+Math.sin(e*1.15+g.tw)*.9,te=.78+.22*Math.sin(e*g.twSpeed+g.tw)):te=(.6+.4*Math.sin(e*g.twSpeed+g.tw))*Lt(0,.14,ae)}}if(te<=.015)continue;let N=gs(H,K);if(N<=.015)continue;te*=N,te>1&&(te=1);let U=Pe>=.9;if(i.globalCompositeOperation=U&&(g.kind===0||g.kind===2||g.kind===3||g.kind===5||g.kind===6)?"source-over":"lighter",i.globalAlpha=te*(U?1:.82),U&&g.kind===1){let W=g.size*3.7*o;i.globalAlpha=te*.86,i.drawImage(q.lightSprite,H-W/2,K-W/2,W,W),i.globalAlpha=te,i.fillStyle=Ta([Math.min(255,de+18),Math.min(255,me+18),Math.min(255,Q+18)]);let ae=g.size*1.05*o;i.fillRect(H-ae/2,K-ae/2,ae,ae)}else if(U&&(g.kind===2||g.kind===5)){let W=g.size*1.14*o*g.sprite;i.drawImage(g.kind===2?q.redBauble:q.goldBauble,H-W,K-W,W*2,W*2)}else if(U&&g.kind===6){let W=g.size*1.35*o*g.sprite;i.globalAlpha=te*.92,i.drawImage(q.snowSprite,H-W,K-W,W*2,W*2)}else if(U&&g.kind===4){let W=g.size*1.05*o;i.fillStyle=Ta([de,me,Q]),i.fillRect(H-W*.16,K-W*1.35,W*.32,W*2.7),i.fillRect(H-W*1.35,K-W*.16,W*2.7,W*.32)}else if(U&&g.kind===0){let W=g.size*o;i.fillStyle=Ta([de,me,Q]),i.fillRect(H-W*.62,K-W*.32,W*1.24,W*.64),i.fillStyle="rgba(106,154,116,"+.55*te+")",i.fillRect(H-W*.2,K-W*.58,W*.4,W*1.16)}else{let W=g.size*o*(U?1:.66);i.fillStyle=Ta([de,me,Q]),i.fillRect(H-W/2,K-W/2,W,W)}}i.restore()}function n0(i,e,t,n){let r=q.fallers,a=q.isMobile?300:640;if(e>=Je.climbStart&&e<=Je.climbEnd+.05&&i>0){q.emitAcc+=i*(q.isMobile?170:330);let o=q.sNow;for(;q.emitAcc>=1;){if(q.emitAcc-=1,o<=.01)continue;let l=Math.max(0,o-Math.pow(Math.random(),1.6)*.07),c=fh(l,t,n),h=Math.sin(l*xt*Wu-Math.PI/2),p={x:c[0]+Pt(-13,13),y:c[1]+Pt(-11,11),vx:Pt(-24,28)-h*10,vy:Pt(10,38),g:Pt(10,24),life:0,max:Pt(2.8,5),size:Pt(1.75,3.45),ph:Pt(0,xt),col:Yu(),swirl:Pt(-1,1)};r.length>=a?r[q.emitIdx++%a]=p:r.push(p)}}i0(i,e)}function i0(i,e){let t=q.fallers;if(t.length){q.ctx.save(),q.ctx.globalCompositeOperation="lighter";for(let n=t.length-1;n>=0;n--){let r=t[n];if(r.life+=i,r.life>=r.max||r.y>q.h+20){t.splice(n,1);continue}r.vy+=r.g*i,r.x+=(r.vx+Math.sin(e*2.2+r.ph)*16*r.swirl)*i,r.y+=r.vy*i;let a=r.life/r.max,s=Math.pow(1-a,1.05)*(.68+.32*Math.sin(e*5+r.ph));if(s<=.02)continue;let o=gs(r.x,r.y);if(o<=.01)continue;s*=o*Lt(0,.12,a);let l=r.size*q.sc;if(q.ctx.globalAlpha=s,r.size>2.35){let c=l*5.6;q.ctx.globalAlpha=s*.55,q.ctx.drawImage(q.lightSprite,r.x-c/2,r.y-c/2,c,c),q.ctx.globalAlpha=s}q.ctx.fillStyle=Ta(r.col),q.ctx.beginPath(),q.ctx.arc(r.x,r.y,l*.62,0,xt),q.ctx.fill(),r.size>2&&(q.ctx.globalAlpha=s*.5,q.ctx.fillRect(r.x-l*1.5,r.y-l*.16,l*3,l*.32),q.ctx.fillRect(r.x-l*.16,r.y-l*1.5,l*.32,l*3))}q.ctx.restore()}}function qu(){let i=window.innerWidth,e=window.innerHeight,t=Math.min(i,e),n=null;try{n=q.getSkeleton&&q.getSkeleton()}catch{}(!n||!n.tiers||!n.tiers.length)&&(n=Gm(i,e)),n.baseHW=n.tiers[0].hw,q.w=i,q.h=e,q.minD=t,q.skel=n,q.sc=jt(t/900,.72,1.22);let r=jt(t*.225,142,238)*(q.isMobile?.88:1),a=r*.88;q.gift={w:r,h:a,x:n.cx,y:Math.min(e-a*.95,n.bottomY-a*.44)},zm(),q.roseR=jt(t*.166,88,176),q.roseHoldX=n.cx,q.roseHoldY=n.topY+e*.03,q.cloud={x:i*.5,y:Math.min(e*.93,n.bottomY+e*.095),R:i*.575,sq:q.isMobile?.265:.205},q.revealCx=n.cx,q.revealCy=n.topY+(n.bottomY-n.topY)*.52,q.feather=Math.max(150,t*.34),q.maxR=Math.hypot(Math.max(q.revealCx,i-q.revealCx),Math.max(q.revealCy,e-q.revealCy))+q.feather*.72,q.treeRibbonPts=Wm(n),e0()}function Zu(i){if(q||window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches)return!1;let e=!!(i&&i.isMobile),t=document.createElement("div");t.id="noel-intro",t.setAttribute("aria-hidden","true"),Object.assign(t.style,{position:"fixed",inset:"0",zIndex:"9999",cursor:"pointer",overflow:"hidden",background:"#03040b",contain:"strict",isolation:"isolate"});let n=document.createElement("div");Object.assign(n.style,{position:"absolute",inset:"0",willChange:"auto"});let r=document.createElement("div");Object.assign(r.style,{position:"absolute",inset:"0",background:"radial-gradient(125% 95% at 50% 60%, #090812 0%, #04050d 54%, #02030a 100%)"});let a=document.createElement("canvas");Object.assign(a.style,{position:"absolute",inset:"0",width:"100%",height:"100%"}),n.appendChild(r),n.appendChild(a),t.appendChild(n),document.body.appendChild(t);let s=a.getContext("2d"),o=Math.min(window.devicePixelRatio||1,2),l=()=>{a.width=Math.max(1,Math.floor(window.innerWidth*o)),a.height=Math.max(1,Math.floor(window.innerHeight*o)),q&&qu()};q={active:!0,start:performance.now(),stage:t,veil:n,dark:r,canvas:a,ctx:s,dpr:o,isMobile:e,getSkeleton:i&&i.getSkeleton||null,onFinish:i&&i.onFinish||null,onReveal:i&&i.onReveal||null,revealed:!1,revealK:0,holeR:0,feather:160,lastT:null,emitAcc:0,emitIdx:0,sNow:0,fallers:[],resize:l},q.cloudTex=Nm(e),q.lightSprite=Im(),q.redBauble=Vu("#ff6b5d","#a41622","#ffd4b2"),q.goldBauble=Vu("#ffe28a","#b7781e","#fff9dd"),q.snowSprite=Dm(),q.bloomRings=Zm(e),q.parts=$m(),window.__NOEL_DEBUG__&&(window.__noelDebug=()=>({sk:q.skel,roseHoldY:q.roseHoldY,roseHoldX:q.roseHoldX,roseR:q.roseR,cloud:q.cloud,gift:q.gift,parts:q.parts.length})),q.bgStars=[];for(let c=0;c<90;c++)q.bgStars.push({x:Math.random(),y:Math.random()*.86,r:Math.random()*1.2+.3,a:Math.random()*.34+.05,ph:Math.random()*xt});return l(),Um(),window.addEventListener("resize",l),t.addEventListener("pointerdown",()=>Ju(),{once:!0}),el(),!0}function el(){if(!q||!q.active)return;let i=Math.max(0,(performance.now()-q.start)/1e3),e=q.lastT==null?0:jt(i-q.lastT,0,.05);q.lastT=i;let{ctx:t,dpr:n,isMobile:r}=q,a=window.innerWidth,s=window.innerHeight;(a!==q.w||s!==q.h)&&qu();let o=q.minD,l=q.sc,c=q.skel;t.setTransform(n,0,0,n,0,0),t.clearRect(0,0,a,s);let h=window.__NOEL_PERF__?window.__noelPerfLog||(window.__noelPerfLog=[]):null,p=h?performance.now():0,u=h?g=>{let w=performance.now();h.push({T:+i.toFixed(3),name:g,ms:+(w-p).toFixed(2)}),p=w}:null;if(i>=Je.revealStart){if(!q.revealed){q.revealed=!0,q.stage.style.background="transparent",q.veil.style.willChange="mask-image, -webkit-mask-image";try{q.onReveal&&q.onReveal()}catch{}}q.revealK=Lt(Je.revealStart,Je.revealEnd,i),q.holeR=(q.maxR+q.feather*.45)*Math.pow(q.revealK,1.12);let g=Math.max(0,q.holeR-q.feather*.32),w=q.holeR+q.feather,R="radial-gradient(circle at "+q.revealCx.toFixed(1)+"px "+q.revealCy.toFixed(1)+"px, rgba(0,0,0,0) "+g.toFixed(1)+"px, rgba(0,0,0,1) "+w.toFixed(1)+"px)";q.veil.style.webkitMaskImage=R,q.veil.style.maskImage=R}if(q.revealK<1){t.save(),t.globalCompositeOperation="lighter";for(let g=0;g<q.bgStars.length;g++){let w=q.bgStars[g],R=w.x*a,A=w.y*s,O=gs(R,A);O<=.01||(t.globalAlpha=w.a*O*(.65+.35*Math.sin(i*1.7+w.ph)),t.fillStyle="#a9c0dd",t.fillRect(R,A,w.r,w.r))}t.restore()}let f=gs(Math.max(0,c.cx-a*.5),s*.5)*1;km(t,i,a,s,r),u&&u("code");let y=jt((i-Je.climbStart)/(Je.climbEnd-Je.climbStart),0,1),M=i<Je.climbStart?0:i>=Je.climbEnd?1:Lm(y);q.sNow=M;let m=fh(M,a,s),x=1,v=1-Lt(1.6,2.42,i);if(v>.01&&(t.save(),t.globalCompositeOperation="lighter",t.globalAlpha=v,t.globalCompositeOperation="source-over",Hm(t,i,q.gift,l),t.restore()),u&&u("gift"),i>Je.roseOut-.34&&Km(t,i,1),u&&u("cloud"),i>=Je.climbStart){let w=(1-Lt(Je.fillStart+.35,Je.fillStart+1.65,i))*gs(c.cx,s*.5),R=Lt(1.95,2.65,i)*.076;M>R+.01&&Ym(t,i,M,R,a,s,w);let O=(1-Lt(Je.roseOut-.02,Je.roseOut+.4,i))*Lt(Je.flash-.08,Je.flash+.12,i);if(O>.01){t.save(),t.globalCompositeOperation="lighter";let X=Lt(Je.climbEnd-.18,Je.climbEnd+.12,i)*(1-Lt(Je.roseOut,Je.roseOut+.34,i));qm(t,m[0],m[1],i,O,l*(1+.24*X)),t.restore()}if(i>=Je.flash-.08&&i<=Je.flashEnd){let X=Math.sin(jt((i-Je.flash)/.36,0,1)*Math.PI),[G,J]=Xu(q.gift);t.save(),t.globalCompositeOperation="lighter";let ne=t.createRadialGradient(G,J,0,G,J,q.gift.w*1.45);ne.addColorStop(0,"rgba(255,255,255,"+.94*X+")"),ne.addColorStop(.34,"rgba(255,206,232,"+.56*X+")"),ne.addColorStop(1,"rgba(255,150,200,0)"),t.fillStyle=ne,t.beginPath(),t.arc(G,J,q.gift.w*1.45,0,xt),t.fill(),t.restore()}}u&&u("climb"),n0(e,i,a,s),u&&u("fallers"),t0(t,i),u&&u("stardust"),Jm(t,i,l),u&&u("rings"),Qm(t,c.cx,c.topY,Lt(Je.fillEnd-.1,Je.fillEnd+.54,i)*x,l),u&&u("apex"),i>=Je.total&&Ju()}function Ju(){if(!q||!q.active)return;q.active=!1;try{q.resize&&window.removeEventListener("resize",q.resize)}catch{}let i=q.stage;if(i){i.style.pointerEvents="none";try{i.remove()}catch{}}let e=q.onFinish;if(q.onFinish=null,q.onReveal=null,e)try{e()}catch{}}var tl={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var ri=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},r0=new pa(-1,1,1,-1,0,1),mh=class extends Mt{constructor(){super(),this.setAttribute("position",new et([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new et([0,2,0,0,2,0],2))}},a0=new mh,wa=class{constructor(e){this._mesh=new at(a0,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,r0)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var nl=class extends ri{constructor(e,t){super(),this.textureID=t!==void 0?t:"tDiffuse",e instanceof nn?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Sa.clone(e.uniforms),this.material=new nn({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this.fsQuad=new wa(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var ys=class extends ri{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let r=e.getContext(),a=e.state;a.buffers.color.setMask(!1),a.buffers.depth.setMask(!1),a.buffers.color.setLocked(!0),a.buffers.depth.setLocked(!0);let s,o;this.inverse?(s=0,o=1):(s=1,o=0),a.buffers.stencil.setTest(!0),a.buffers.stencil.setOp(r.REPLACE,r.REPLACE,r.REPLACE),a.buffers.stencil.setFunc(r.ALWAYS,s,4294967295),a.buffers.stencil.setClear(o),a.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),a.buffers.color.setLocked(!1),a.buffers.depth.setLocked(!1),a.buffers.color.setMask(!0),a.buffers.depth.setMask(!0),a.buffers.stencil.setLocked(!1),a.buffers.stencil.setFunc(r.EQUAL,1,4294967295),a.buffers.stencil.setOp(r.KEEP,r.KEEP,r.KEEP),a.buffers.stencil.setLocked(!0)}},il=class extends ri{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var rl=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new be);this._width=n.width,this._height=n.height,t=new wn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:$n}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new nl(tl),this.copyPass.material.blending=Mu,this.clock=new xa}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let r=0,a=this.passes.length;r<a;r++){let s=this.passes[r];if(s.enabled!==!1){if(s.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(r),s.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),s.needsSwap){if(n){let o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}ys!==void 0&&(s instanceof ys?n=!0:s instanceof il&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new be);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,r=this._height*this._pixelRatio;this.renderTarget1.setSize(n,r),this.renderTarget2.setSize(n,r);for(let a=0;a<this.passes.length;a++)this.passes[a].setSize(n,r)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var al=class extends ri{constructor(e,t,n=null,r=null,a=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=r,this.clearAlpha=a,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new Ye}render(e,t,n){let r=e.autoClear;e.autoClear=!1;let a,s;this.overrideMaterial!==null&&(s=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor)),this.clearAlpha!==null&&(a=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(a),this.overrideMaterial!==null&&(this.scene.overrideMaterial=s),e.autoClear=r}};var Ku={name:"LuminosityHighPassShader",shaderID:"luminosityHighPass",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Ye(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var Aa=class i extends ri{constructor(e,t,n,r){super(),this.strength=t!==void 0?t:1,this.radius=n,this.threshold=r,this.resolution=e!==void 0?new be(e.x,e.y):new be(256,256),this.clearColor=new Ye(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let a=Math.round(this.resolution.x/2),s=Math.round(this.resolution.y/2);this.renderTargetBright=new wn(a,s,{type:$n}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let p=0;p<this.nMips;p++){let u=new wn(a,s,{type:$n});u.texture.name="UnrealBloomPass.h"+p,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);let f=new wn(a,s,{type:$n});f.texture.name="UnrealBloomPass.v"+p,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),a=Math.round(a/2),s=Math.round(s/2)}let o=Ku;this.highPassUniforms=Sa.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=r,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new nn({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let l=[3,5,7,9,11];a=Math.round(this.resolution.x/2),s=Math.round(this.resolution.y/2);for(let p=0;p<this.nMips;p++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(l[p])),this.separableBlurMaterials[p].uniforms.invSize.value=new be(1/a,1/s),a=Math.round(a/2),s=Math.round(s/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new I(1,1,1),new I(1,1,1),new I(1,1,1),new I(1,1,1),new I(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;let h=tl;this.copyUniforms=Sa.clone(h.uniforms),this.blendMaterial=new nn({uniforms:this.copyUniforms,vertexShader:h.vertexShader,fragmentShader:h.fragmentShader,blending:ft,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new Ye,this.oldClearAlpha=1,this.basic=new $t,this.fsQuad=new wa(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),r=Math.round(t/2);this.renderTargetBright.setSize(n,r);for(let a=0;a<this.nMips;a++)this.renderTargetsHorizontal[a].setSize(n,r),this.renderTargetsVertical[a].setSize(n,r),this.separableBlurMaterials[a].uniforms.invSize.value=new be(1/n,1/r),n=Math.round(n/2),r=Math.round(r/2)}render(e,t,n,r,a){e.getClearColor(this._oldClearColor),this.oldClearAlpha=e.getClearAlpha();let s=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),a&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=n.texture,e.setRenderTarget(null),e.clear(),this.fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this.fsQuad.render(e);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this.fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this.fsQuad.render(e),o=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this.fsQuad.render(e),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,a&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(n),this.fsQuad.render(e)),e.setClearColor(this._oldClearColor,this.oldClearAlpha),e.autoClear=s}getSeperableBlurMaterial(e){let t=[];for(let n=0;n<e;n++)t.push(.39894*Math.exp(-.5*n*n/(e*e))/e);return new nn({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new be(.5,.5)},direction:{value:new be(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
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
				}`})}getCompositeMaterial(e){return new nn({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}};Aa.BlurDirectionX=new be(1,0);Aa.BlurDirectionY=new be(0,1);var sl=class extends ma{constructor(e=null){super();let t=new Hn;t.deleteAttribute("uv");let n=new Di({side:Mn}),r=new Di,a=5;e!==null&&e._useLegacyLights===!1&&(a=900);let s=new $i(16777215,a,28,2);s.position.set(.418,16.199,.3),this.add(s);let o=new at(t,n);o.position.set(-.757,13.219,.717),o.scale.set(31.713,28.305,28.591),this.add(o);let l=new at(t,r);l.position.set(-10.906,2.009,1.846),l.rotation.set(0,-.195,0),l.scale.set(2.328,7.905,4.651),this.add(l);let c=new at(t,r);c.position.set(-5.607,-.754,-.758),c.rotation.set(0,.994,0),c.scale.set(1.97,1.534,3.955),this.add(c);let h=new at(t,r);h.position.set(6.167,.857,7.803),h.rotation.set(0,.561,0),h.scale.set(3.927,6.285,3.687),this.add(h);let p=new at(t,r);p.position.set(-2.017,.018,6.124),p.rotation.set(0,.333,0),p.scale.set(2.002,4.566,2.064),this.add(p);let u=new at(t,r);u.position.set(2.291,-.756,-2.621),u.rotation.set(0,-.286,0),u.scale.set(1.546,1.552,1.496),this.add(u);let f=new at(t,r);f.position.set(-2.193,-.369,-5.547),f.rotation.set(0,.516,0),f.scale.set(3.875,3.487,2.986),this.add(f);let y=new at(t,Ra(50));y.position.set(-16.116,14.37,8.208),y.scale.set(.1,2.428,2.739),this.add(y);let M=new at(t,Ra(50));M.position.set(-16.109,18.021,-8.207),M.scale.set(.1,2.425,2.751),this.add(M);let m=new at(t,Ra(17));m.position.set(14.904,12.198,-1.832),m.scale.set(.15,4.265,6.331),this.add(m);let x=new at(t,Ra(43));x.position.set(-.462,8.89,14.52),x.scale.set(4.38,5.441,.088),this.add(x);let v=new at(t,Ra(20));v.position.set(3.235,11.486,-12.541),v.scale.set(2.5,2,.1),this.add(v);let g=new at(t,Ra(100));g.position.set(0,20,0),g.scale.set(1,.1,1),this.add(g)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function Ra(i){let e=new $t;return e.color.setScalar(i),e}if(!window.__TREE_APP_BOOTED__){let c=function(){return n?Promise.resolve(null):new Promise(d=>{let b=indexedDB.open(t,1);b.onupgradeneeded=S=>{let E=S.target.result;E.objectStoreNames.contains("photos")||E.createObjectStore("photos",{keyPath:"id"}),E.objectStoreNames.contains("music")||E.createObjectStore("music",{keyPath:"id"})},b.onsuccess=S=>{l=S.target.result,d(l)},b.onerror=()=>d(null)})},h=function(d){if(!l)return null;let b=l.transaction("photos","readwrite"),S=Date.now()+Math.random().toString();return b.objectStore("photos").add({id:S,data:d}),S},p=function(){return n?Promise.resolve(n.photos||[]):l?new Promise(d=>{l.transaction("photos","readonly").objectStore("photos").getAll().onsuccess=b=>d(b.target.result)}):Promise.resolve([])},u=function(d){l&&l.transaction("photos","readwrite").objectStore("photos").delete(d)},f=function(){l&&l.transaction("photos","readwrite").objectStore("photos").clear()},y=function(d){if(!l)return;l.transaction("music","readwrite").objectStore("music").put({id:"bgm",data:d})},M=function(){return n&&n.music?Promise.resolve(m(n.music)):l?new Promise(d=>{l.transaction("music","readonly").objectStore("music").get("bgm").onsuccess=b=>d(b.target.result?b.target.result.data:null)}):Promise.resolve(null)},m=function(d){for(var b=d.split(","),S=b[0].match(/:(.*?);/)[1],E=atob(b[1]),P=E.length,_=new Uint8Array(P);P--;)_[P]=E.charCodeAt(P);return new Blob([_],{type:S})},er=function(){document.body.classList.add("cyber-theme"),document.getElementById("slider-tree").max=tt?14e3:6e4,document.getElementById("slider-tree").value=r.particles.count,document.getElementById("slider-dust").value=r.particles.dustCount,document.getElementById("slider-snow-count").value=r.snow.count,document.getElementById("slider-snow-size").value=r.snow.sizeBase;let d=document.getElementById("input-line2");if(d.tagName==="INPUT"){let _=document.createElement("textarea");_.id="input-line2",_.className="input-glass",_.placeholder="第二行文字，可输入多行",_.setAttribute("oninput","updateTextConfig()"),d.replaceWith(_)}let b=document.getElementById("font-select");if(!b.querySelector('option[value="cyber"]')){let _=document.createElement("option");_.value="cyber",_.textContent="赛博浪漫",b.appendChild(_)}if(!document.getElementById("cyber-code")){let _=document.createElement("div");_.id="cyber-code",_.setAttribute("aria-hidden","true"),_.innerHTML='<div class="winter-brand">冬夜拾光</div><div class="winter-brand-sub">WINTER MEMORIES</div><div class="winter-brand-rule"></div><div class="winter-brand-caption">把回忆，藏进一树星光。</div>',document.getElementById("canvas-container").after(_)}let S=Ca();localStorage.getItem("v16_text_config")||(document.getElementById("display-line1").innerText=S.line1,document.getElementById("display-line2").innerText=S.line2),document.getElementById("toggle-ui-btn").textContent="⚙ 设置";let E=document.querySelector('button[onclick="triggerPhotoGrab()"]');E&&(E.textContent="放大照片 (X)");let P=document.querySelector("#mb-grab span");P&&(P.textContent="照片"),document.getElementById("dock-tree").addEventListener("click",()=>setMode("TREE")),document.getElementById("dock-scatter").addEventListener("click",()=>setMode("SCATTER")),document.getElementById("dock-heart").addEventListener("click",()=>setMode("HEART")),document.getElementById("dock-galaxy").addEventListener("click",()=>setMode("GALAXY")),document.getElementById("dock-photo").addEventListener("click",()=>focusNextPhoto()),document.getElementById("dock-settings").addEventListener("click",()=>toggleUI()),document.getElementById("photo-panel-manage").addEventListener("click",()=>openDeleteManager()),document.getElementById("photo-panel-input").addEventListener("change",_=>{an(_.target.files),_.target.value=""}),tt||(a.uiVisible=!1,document.getElementById("left-sidebar").classList.add("panel-hidden"),document.querySelector(".bottom-left-panel").classList.add("panel-hidden"))},an=function(d){Array.from(d||[]).forEach(b=>{if(!b.type.startsWith("image/"))return;let S=new FileReader;S.onload=E=>{let P=h(E.target.result);Ar(E.target.result,P)},S.readAsDataURL(b)})},si=function(){let d=document.getElementById("photo-panel-list");if(!d)return;let b=A.filter(S=>S.type==="PHOTO");document.getElementById("photo-panel-count").textContent=b.length+" 张",d.innerHTML="",b.forEach((S,E)=>{let P=document.createElement("button");P.className="photo-list-button"+(a.focusTarget===S.mesh?" active":"");let _=document.createElement("img");_.alt="",_.src=S.source||S.roundTexture?.image?.toDataURL()||"";let L=document.createElement("span");L.textContent="回忆 "+String(E+1).padStart(2,"0"),P.append(_,L),P.addEventListener("click",()=>focusPhotoById(S.photoId)),d.appendChild(P)})},Ms=function(){let d=document.getElementById("title-container"),b=!1,S=0,E=0,P=L=>{let T=d.getBoundingClientRect();b=!0,S=L.clientX-T.left,E=L.clientY-T.top,d.style.transform="none",d.style.right="auto",d.style.left=T.left+"px",d.style.top=T.top+"px"},_=L=>{if(!b)return;let T=window.innerWidth,D=window.innerHeight;d.style.left=Math.max(-30,Math.min(T-60,Math.round(L.clientX-S)))+"px",d.style.top=Math.max(0,Math.min(D-70,Math.round(L.clientY-E)))+"px"};d.addEventListener("pointerdown",L=>{try{d.setPointerCapture(L.pointerId)}catch{}P(L)}),d.addEventListener("pointermove",_),["pointerup","pointercancel","pointerleave"].forEach(L=>d.addEventListener(L,()=>{b=!1}))},Ca=function(){return{line1:"Merry Christmas",line2:tt?`TO: 特别的你
这个冬天希望你吃饱穿暖，
平平安安。
Merry Christmas。`:`TO: 特别的你

这个冬天希望你吃饱穿暖，
平平安安，
把回忆藏进这一树星光里。
Merry Christmas，冬夜快乐。`}},dn=function(d,b,S){let E=rn.clamp((S-d)/(b-d),0,1);return E*E*(3-2*E)},tr=function(d){ee.forEach(b=>{let S=b.userData.introKind==="core"?b.geometry.index?.count||b.geometry.attributes.position.count:b.userData.count;if(!S)return;let E=Math.floor(S*d);b.geometry.setDrawRange(0,b.userData.introKind==="core"?Math.floor(E/3)*3:E)})},xs=function(){window.matchMedia?.("(prefers-reduced-motion: reduce)").matches||(He.active=!0,He.start=performance.now(),He.tree=0,He.ribbon=0,He.heart=0,He.ground=0,He.dust=0,He.photos=0,He.codeTyped=-1,He.codeLines=Array.from(document.querySelectorAll("#cyber-code li")).map(d=>({element:d,html:d.innerHTML,text:d.textContent})),He.codeTotal=He.codeLines.reduce((d,b)=>d+b.text.length,0),He.line1=document.getElementById("display-line1").innerText,He.line2=document.getElementById("display-line2").innerText,He.line2Opacity=parseFloat(document.getElementById("display-line2").style.opacity)||1,document.getElementById("display-line1").textContent="",document.getElementById("display-line2").textContent="",tr(0))},yi=function(){He.active&&(He.active=!1,He.tree=1,He.ribbon=1,He.heart=1,He.ground=1,He.dust=1,He.photos=1,He.codeLines.forEach(d=>{d.element.innerHTML=d.html}),document.getElementById("display-line1").innerText=He.line1,document.getElementById("display-line2").innerText=He.line2,document.getElementById("display-line2").style.opacity=He.line2Opacity,$?.userData.lidGroup&&($.userData.lidGroup.position.y=0),$?.userData.light&&($.userData.light.intensity=.6),tr(1))},oi=function(){he=!1,yi(),!tt&&!Ni&&(Ni=!0,setTimeout(()=>{Rn==="idle"&&Ps()},450))},bs=function(){if(!He.active)return;let d=(performance.now()-He.start)/1e3;if(d>=10){yi();return}He.tree=dn(2.2,7,d),He.ribbon=dn(.6,3.8,d),He.heart=dn(6.7,7.7,d),He.ground=dn(2.6,4.4,d),He.dust=dn(3.8,7.8,d),He.photos=dn(4.8,6.5,d);let b=Math.floor(dn(0,6.4,d)*He.codeTotal);if(b!==He.codeTyped){He.codeTyped=b;let S=b,E=-1;He.codeLines.forEach((_,L)=>{let T=Math.max(0,Math.min(_.text.length,S));_.element.textContent=_.text.slice(0,T),S-=T,T<_.text.length&&E<0&&(E=L)}),E<0&&(E=He.codeLines.length-1);let P=He.codeLines[E];if(P){let _=document.createElement("span");_.className="code-cursor",_.textContent=P.element.textContent,P.element.replaceChildren(_)}}document.getElementById("display-line1").textContent=He.line1.slice(0,Math.floor(dn(7,8.7,d)*He.line1.length)),document.getElementById("display-line2").textContent=He.line2.slice(0,Math.floor(dn(8.1,9.8,d)*He.line2.length)),$?.userData.lidGroup&&($.userData.lidGroup.position.y=.65*dn(.2,1.1,d)*(1-dn(3.8,5.4,d))),$?.userData.light&&($.userData.light.intensity=.6+4*dn(.4,1.4,d)*(1-dn(4.5,7,d))),tr(He.ribbon)},Ss=function(){let d=window.innerWidth,b=window.innerHeight;if(!R||!v||!r||!r.particles)return null;R.updateMatrixWorld(!0),v.updateMatrixWorld(!0);let S=r.particles.treeHeight,E=r.particles.treeRadius,P=(D,k,z=0)=>{let F=new I(D,k,z).applyMatrix4(R.matrixWorld).project(v);return[(F.x*.5+.5)*d,(1-(F.y*.5+.5))*b]},_=[];for(let D=0;D<=8;D++){let k=D/8,z=-S/2+3.8+k*(S-4.5),F=4-k*1.1,re=E*Math.pow(1-k,.86)+.18,Y=z-F*.52,oe=P(0,Y),Ee=P(re*1.02,Y),Se=P(0,z);_.push({cy:oe[1],top:Se[1],hw:Math.abs(Ee[0]-oe[0]),t:k})}_.sort((D,k)=>k.cy-D.cy);let L=P(0,S/2+1.45,0),T=P(0,-S/2+3.8-4*.52,0);return{cx:P(0,0,0)[0],topY:L[1],bottomY:T[1],tiers:_,w:d,h:b}},Tr=function(){let d=JSON.parse(localStorage.getItem("v16_text_config")),b=Ca(),S=d&&d.line1==="把回忆，"&&d.line2==="藏进一树星光。"&&(d.fontKey||"style1")==="style1"||d&&d.line1==="Merry Christmas"&&typeof d.line2=="string"&&(d.line2.includes("折成一棵粉色的树")||d.line2.includes("极光与星海")||d.line2.includes("发光的树"));d&&!S?(document.getElementById("input-line1").value=d.line1||"",document.getElementById("input-line2").value=d.line2||"",document.getElementById("font-select").value=d.fontKey||"cyber",document.getElementById("slider-fontsize").value=d.size||100,document.getElementById("color-picker").value=d.color||"#ffd5ea",nr(d.fontKey,d.line1,d.line2,d.size,d.color)):(S&&localStorage.removeItem("v16_text_config"),document.getElementById("input-line1").value=b.line1,document.getElementById("input-line2").value=b.line2,document.getElementById("font-select").value="cyber",document.getElementById("color-picker").value="#e8f3ff",nr("cyber",b.line1,b.line2,100,"#e8f3ff"))},nr=function(d,b,S,E,P){let _=o[d]||o.style1,L=document.getElementById("display-line1"),T=document.getElementById("display-line2"),D=document.getElementById("title-container"),k=Number(E)||100;if(D.classList.toggle("cyber-copy",d==="cyber"),L.innerText=b,T.innerText=S,L.style.color=P,T.style.color=P,L.style.textTransform=_.transform,T.style.textTransform=_.transform,d==="cyber"){D.style.fontFamily="'Great Vibes','Snell Roundhand',cursive",L.style.fontFamily="'Great Vibes','Snell Roundhand',cursive",T.style.fontFamily="'Ma Shan Zheng','STKaiti','KaiTi',cursive",L.style.fontSize=(tt?.37:.52)*k+"px",T.style.fontSize=(tt?.17:.185)*k+"px",L.style.letterSpacing="1px",T.style.letterSpacing=tt?"2px":"3px",L.style.lineHeight="1.15",T.style.lineHeight=tt?"1.55":"1.75",L.style.whiteSpace="nowrap",T.style.whiteSpace="pre-line",T.style.marginTop=tt?"8px":"20px",T.style.opacity=".88",L.style.textShadow="0 0 20px rgba(124,190,255,.34), 0 0 42px rgba(255,221,157,.12)",T.style.textShadow="0 0 12px rgba(138,199,255,.24), 0 1px 2px rgba(1,6,18,.85)";return}D.style.fontFamily=_.font,L.style.fontFamily="inherit",T.style.fontFamily="inherit",L.style.letterSpacing=_.spacing,T.style.letterSpacing=_.spacing,L.style.textShadow=_.shadow,T.style.textShadow=_.shadow,L.style.lineHeight="1.45",T.style.lineHeight="1.45",L.style.whiteSpace="nowrap",T.style.whiteSpace="pre-line",T.style.marginTop="2px",T.style.opacity="1";let z=tt?.34:.48;L.style.fontSize=z*k+"px",T.style.fontSize=z*k+"px"},wr=function(){if(!(Ue||!se.src))try{Ie||(Ie=new(window.AudioContext||window.webkitAudioContext));let d=Ie.createMediaElementSource(se);Ue=Ie.createAnalyser(),Ue.fftSize=256,Ue.smoothingTimeConstant=.78,d.connect(Ue),Ue.connect(Ie.destination),Ge=new Uint8Array(Ue.frequencyBinCount)}catch(d){console.warn("audio analyser unavailable",d),Ue=null}},ir=function(){wr(),Ie&&Ie.state==="suspended"&&Ie.resume()},_i=function(d){document.getElementById("play-btn").innerText=d?"⏸":"⏯"},B=function(){let d=document.getElementById("gesture-hint");if(!d)return;let S={TREE:"聚合 (圣诞树)",SCATTER:"散开 (星云)",HEART:"心愿 (爱心)",GALAXY:"星河 (漫游)",FOCUS:"放大照片"}[a.mode]||a.mode,E=typeof tt<"u"&&tt,P=window.__treeDebug&&window.__treeDebug.gestureState,_={TREE:"握拳",SCATTER:"张手",HEART:"比心🫰",GALAXY:"双手张开"},L={TREE:"圣诞树",SCATTER:"星云",HEART:"爱心",GALAXY:"星河"},T;if(a.gestureNotice&&performance.now()<a.gestureNoticeUntil)T=" · "+a.gestureNotice;else if(a.gestureLock){let z=P&&P.holdCandidate&&P.holdCandidate!==P.lockedMode&&P.holdMs>60?P.holdCandidate:null;if(z){let F=Math.min(99,Math.round(P.holdMs/Ct.switchHoldMs*100)),re=Math.max(0,(Ct.switchHoldMs-P.holdMs)/1e3);T=E?" · 🔒 保持"+_[z]+" "+F+"% → "+L[z]:" · 🔒 保持「"+_[z]+"」"+F+"%（再保持 "+re.toFixed(1)+" 秒 → "+L[z]+"）"}else{let F=a.mode==="GALAXY"?"，单手掌心✋朝向镜头，上下左右移动画面 · 双手左右开合缩放 · 单手捏合抓照片 · ☝ 食指左右滑换照片":a.mode==="SCATTER"?"，五指捏合缩小 / 五指张开放大":a.mode==="HEART"?"，移动手可移动爱心，五指捏合缩小 / 五指张开放大 / 滚轮或双手捏合缩放":"";T=E?a.mode==="GALAXY"?" · 🔒 星河 · 上下左右移动画面 / 捏合抓照片 / ☝ 换照片":a.mode==="SCATTER"?" · 🔒 星云 · 五指捏合缩小 / 张开放大":a.mode==="HEART"?" · 🔒 爱心 · 五指捏合缩小 / 张开放大":" · 🔒 已锁定 · 保持下一个手势约 1 秒可切换":" · 🔒 已锁定："+S+F+" / 保持另一个手势约 1 秒直接切换"}}else a.mode==="FOCUS"?T=E?" · ☝ 食指左右滑换照片":" · ☝ 食指左右滑：左滑下一张 / 右滑上一张 · 握拳或张手可离开相框":a.mode==="GALAXY"?T=E?" · 上下左右移动画面 / 捏合抓照片 / ☝ 换照片":" · 单手掌心✋朝镜头，上下左右移画面 / 单手捏合抓照片 / ☝ 食指左右滑换照片 / 双手左右开合缩放":a.mode==="SCATTER"?T=E?" · 五指捏合缩小 / 张开放大":" · 五指捏合缩小 / 五指张开放大":a.mode==="HEART"?T=E?" · 五指捏合缩小 / 张开放大 / 移动手移爱心":" · 五指捏合缩小 / 五指张开放大 / 移动手可移动爱心":T=E?" · 可做手势选择":" · 未锁定，可做手势选择";let D=typeof ws=="function"?ws():"",k="状态: "+S+T+D;d.innerText!==k&&(d.innerText=k)},ce=function(){let d=document.getElementById("canvas-container");x=new ma;let b=document.createElement("canvas");b.width=768,b.height=768;let S=b.getContext("2d"),E=S.createRadialGradient(414,300,22,384,384,590);E.addColorStop(0,"#3d695e"),E.addColorStop(.28,"#335f55"),E.addColorStop(.55,"#2b5149"),E.addColorStop(.8,"#22413b"),E.addColorStop(1,"#17322e"),S.fillStyle=E,S.fillRect(0,0,768,768);let P=Xe(17170);for(let L=0;L<8200;L++){let T=P()*768,D=P()*768,k=.012+P()*.024;S.fillStyle=P()<.54?`rgba(214,238,226,${k})`:`rgba(8,30,27,${k})`,S.fillRect(T,D,1+P()*1.6,1+P()*1.6)}let _=new _r(b);_.colorSpace=Vt,x.background=_,x.fog=new Uo(1982779,.00125),v=new pn(42,window.innerWidth/window.innerHeight,.1,1e3),v.position.set(0,tt?1:2,tt?68:48),g=new as({antialias:!tt,alpha:!1,powerPreference:"high-performance"}),g.setSize(window.innerWidth,window.innerHeight),g.setPixelRatio(Math.min(window.devicePixelRatio,tt?1.25:1.5)),g.toneMapping=sh,g.toneMappingExposure=1.06,d.appendChild(g.domElement),R=new Qt,R.position.set(0,tt?-2.2:2.35,0),x.add(R)},ve=function(){let d=new fa(g);x.environment=d.fromScene(new sl,.04).texture},Te=function(){x.add(new Yo(16773338,.88));let d=new $i(16763257,2.2,26);d.position.set(0,4,7),R.add(d);let b=new ms(16770227,720);b.position.set(26,36,42),b.angle=.52,b.penumbra=.55,x.add(b);let S=new ms(10999237,380);S.position.set(-28,16,22),x.add(S);let E=new jo(16773595,.82);E.position.set(0,0,50),x.add(E)},_e=function(){let d=new al(x,v),b=new Aa(new be(window.innerWidth,window.innerHeight),1.5,.4,.85);b.threshold=.66,b.strength=tt?.46:.6,b.radius=.58,w=new rl(g),w.addPass(d),w.addPass(b)},ze=function(){let d=(ut,un=!1)=>{let sn=new _r(ut);return sn.colorSpace=Vt,sn.needsUpdate=!0,un&&(sn.wrapS=sn.wrapT=is),sn},b=document.createElement("canvas");b.width=128,b.height=128;let S=b.getContext("2d");S.fillStyle="#ffffff",S.fillRect(0,0,128,128),S.fillStyle="#880000",S.beginPath();for(let ut=-128;ut<256;ut+=32)S.moveTo(ut,0),S.lineTo(ut+32,128),S.lineTo(ut+16,128),S.lineTo(ut-16,0);S.fill(),te=d(b,!0),te.repeat.set(3,3);let E=document.createElement("canvas");E.width=256,E.height=256;let P=E.getContext("2d"),_=P.createRadialGradient(128,128,0,128,128,128);_.addColorStop(0,"rgba(255,255,255,1)"),_.addColorStop(.15,"rgba(255,246,220,.68)"),_.addColorStop(.42,"rgba(255,205,125,.18)"),_.addColorStop(1,"rgba(255,177,82,0)"),P.fillStyle=_,P.fillRect(0,0,256,256),ye=d(E);let L=document.createElement("canvas");L.width=128,L.height=128;let T=L.getContext("2d"),D=T.createRadialGradient(64,64,0,64,64,64);D.addColorStop(0,"rgba(255,255,255,1)"),D.addColorStop(.12,"rgba(255,247,226,.95)"),D.addColorStop(.34,"rgba(255,216,140,.30)"),D.addColorStop(1,"rgba(255,188,94,0)"),T.fillStyle=D,T.fillRect(0,0,128,128),Ce=d(L);let k=(ut,un,sn,Nn,Si,Ei,Ba)=>{ut.beginPath();for(let Hi=0;Hi<10;Hi++){let Lr=-Math.PI/2+Hi*Math.PI/5,Ir=Hi%2===0?Nn:Si,Fa=un+Math.cos(Lr)*Ir,za=sn+Math.sin(Lr)*Ir;Hi===0?ut.moveTo(Fa,za):ut.lineTo(Fa,za)}ut.closePath(),ut.fillStyle=Ei,Ba&&(ut.strokeStyle=Ba,ut.lineWidth=Math.max(2,Nn*.045),ut.stroke()),ut.fill()},z=document.createElement("canvas");z.width=256,z.height=256;let F=z.getContext("2d");F.drawImage(E,32,32,192,192),F.save(),F.shadowColor="#ffd47c",F.shadowBlur=26,k(F,128,128,78,32,"#fff1bd","#ffd37a"),F.restore(),k(F,128,128,43,18,"#ffffff",null),ue=d(z);let re=document.createElement("canvas");re.width=512,re.height=512;let Y=re.getContext("2d"),oe=Y.createRadialGradient(256,256,0,256,256,256);oe.addColorStop(0,"rgba(255,249,224,.96)"),oe.addColorStop(.17,"rgba(255,214,120,.52)"),oe.addColorStop(.48,"rgba(255,170,60,.13)"),oe.addColorStop(1,"rgba(255,150,40,0)"),Y.fillStyle=oe,Y.fillRect(0,0,512,512),Y.save(),Y.shadowColor="#ffce5a",Y.shadowBlur=42;let Ee=Y.createRadialGradient(256,248,6,256,256,175);Ee.addColorStop(0,"#fffbe8"),Ee.addColorStop(.42,"#ffedaa"),Ee.addColorStop(.74,"#f4c348"),Ee.addColorStop(1,"#d3931d"),k(Y,256,256,176,61,Ee,"#ffe9a0"),Y.restore(),Y.save(),Y.shadowColor="#fff6d0",Y.shadowBlur=16,k(Y,256,256,92,34,"rgba(255,250,226,.92)",null),Y.restore(),me=d(re);let Se=document.createElement("canvas");Se.width=512,Se.height=128;let we=Se.getContext("2d"),Le=we.createLinearGradient(0,0,512,0);Le.addColorStop(0,"rgba(255,196,96,0)"),Le.addColorStop(.28,"rgba(255,211,126,.14)"),Le.addColorStop(.465,"rgba(255,239,197,.86)"),Le.addColorStop(.5,"rgba(255,255,255,1)"),Le.addColorStop(.535,"rgba(255,239,197,.86)"),Le.addColorStop(.72,"rgba(255,211,126,.14)"),Le.addColorStop(1,"rgba(255,196,96,0)"),we.fillStyle=Le,we.fillRect(0,58,512,12);let Fe=we.createLinearGradient(0,0,0,128);Fe.addColorStop(0,"rgba(0,0,0,0)"),Fe.addColorStop(.43,"rgba(0,0,0,.16)"),Fe.addColorStop(.5,"rgba(0,0,0,1)"),Fe.addColorStop(.57,"rgba(0,0,0,.16)"),Fe.addColorStop(1,"rgba(0,0,0,0)"),we.globalCompositeOperation="destination-in",we.fillStyle=Fe,we.fillRect(0,0,512,128),Q=d(Se);let $e=document.createElement("canvas");$e.width=256,$e.height=256;let Ne=$e.getContext("2d"),Ve=(ut,un,sn)=>{Ne.save(),Ne.translate(128,128),Ne.strokeStyle=ut,Ne.lineWidth=un,Ne.lineCap="round",Ne.shadowColor="#cfe9df",Ne.shadowBlur=sn;for(let Nn=0;Nn<6;Nn++)Ne.save(),Ne.rotate(Nn*Math.PI/3),Ne.beginPath(),Ne.moveTo(0,-106),Ne.lineTo(0,106),Ne.moveTo(0,-68),Ne.lineTo(-22,-88),Ne.moveTo(0,-68),Ne.lineTo(22,-88),Ne.moveTo(0,-40),Ne.lineTo(-17,-56),Ne.moveTo(0,-40),Ne.lineTo(17,-56),Ne.stroke(),Ne.restore();Ne.restore()};Ve("#b9dfd1",12,16),Ve("#ffffff",6,8),Ne.fillStyle="#ffffff",Ne.beginPath(),Ne.arc(128,128,11,0,Math.PI*2),Ne.fill(),le=d($e);let Me=document.createElement("canvas");Me.width=256,Me.height=256;let Re=Me.getContext("2d");Re.save(),Re.shadowColor="#ffd77d",Re.shadowBlur=20;let ke=Re.createLinearGradient(66,75,190,210);ke.addColorStop(0,"#fff3bd"),ke.addColorStop(.38,"#e9b954"),ke.addColorStop(.72,"#c7892d"),ke.addColorStop(1,"#ffe29a"),Re.strokeStyle="#ffe4a0",Re.lineWidth=13,Re.beginPath(),Re.arc(128,66,21,Math.PI*1.02,Math.PI*1.98),Re.stroke(),Re.fillStyle=ke,Re.beginPath(),Re.moveTo(102,92),Re.bezierCurveTo(89,110,90,143,74,173),Re.quadraticCurveTo(60,185,52,185),Re.quadraticCurveTo(128,203,204,185),Re.quadraticCurveTo(196,185,182,173),Re.bezierCurveTo(166,143,167,110,154,92),Re.quadraticCurveTo(128,75,102,92),Re.closePath(),Re.fill(),Re.strokeStyle="rgba(255,244,197,.72)",Re.lineWidth=5,Re.beginPath(),Re.moveTo(88,170),Re.quadraticCurveTo(128,184,168,170),Re.stroke(),Re.restore(),Re.fillStyle="#f3bf5b",Re.beginPath(),Re.arc(128,199,13,0,Math.PI*2),Re.fill(),Pe=d(Me);let ht=document.createElement("canvas");ht.width=256,ht.height=256;let Be=ht.getContext("2d");Be.save(),Be.shadowColor="rgba(255,228,176,.82)",Be.shadowBlur=20;let ot=Be.createLinearGradient(70,45,190,225);ot.addColorStop(0,"#fffdf5"),ot.addColorStop(.38,"#fff2d6"),ot.addColorStop(.72,"#e2c285"),ot.addColorStop(1,"#a9864e"),Be.fillStyle=ot,Be.beginPath(),Be.moveTo(128,26),Be.bezierCurveTo(154,70,198,112,193,164),Be.bezierCurveTo(188,214,159,232,128,232),Be.bezierCurveTo(97,232,68,214,63,164),Be.bezierCurveTo(58,112,102,70,128,26),Be.closePath(),Be.fill(),Be.restore(),Be.fillStyle="rgba(255,255,255,.48)",Be.beginPath(),Be.moveTo(128,43),Be.lineTo(151,112),Be.lineTo(128,194),Be.lineTo(108,112),Be.closePath(),Be.fill(),Be.fillStyle="rgba(255,255,255,.22)",Be.beginPath(),Be.moveTo(75,151),Be.lineTo(108,112),Be.lineTo(128,194),Be.lineTo(83,197),Be.closePath(),Be.fill(),Be.fillStyle="rgba(86,61,28,.16)",Be.beginPath(),Be.moveTo(181,151),Be.lineTo(151,112),Be.lineTo(128,194),Be.lineTo(173,197),Be.closePath(),Be.fill(),Be.strokeStyle="rgba(255,255,255,.78)",Be.lineWidth=5,Be.beginPath(),Be.moveTo(128,31),Be.bezierCurveTo(154,72,194,114,190,164),Be.stroke(),N=d(ht);let It=document.createElement("canvas");It.width=256,It.height=256;let je=It.getContext("2d");je.save(),je.shadowColor="rgba(255,255,255,.65)",je.shadowBlur=14;let Nt=je.createRadialGradient(102,92,10,128,132,102);Nt.addColorStop(0,"#ffffff"),Nt.addColorStop(.28,"#f2f2f2"),Nt.addColorStop(.62,"#b9b9b9"),Nt.addColorStop(1,"#6e6e6e"),je.fillStyle=Nt,je.beginPath(),je.arc(128,136,94,0,Math.PI*2),je.fill(),je.restore(),je.fillStyle="rgba(255,255,255,.85)",je.beginPath(),je.ellipse(98,98,26,16,-.6,0,Math.PI*2),je.fill(),je.fillStyle="rgba(255,255,255,.3)",je.beginPath(),je.ellipse(158,178,20,11,-.5,0,Math.PI*2),je.fill(),je.fillStyle="#d8d8d8",je.fillRect(116,30,24,16),je.strokeStyle="#a8a8a8",je.lineWidth=3,je.strokeRect(116,30,24,16),je.strokeStyle="#e8e8e8",je.lineWidth=5,je.beginPath(),je.arc(128,26,10,Math.PI,Math.PI*2),je.stroke(),U=d(It);let Ut=document.createElement("canvas");Ut.width=256,Ut.height=256;let bt=Ut.getContext("2d");bt.save(),bt.translate(148,128),bt.shadowColor="rgba(255,220,220,.55)",bt.shadowBlur=10,bt.strokeStyle="#fdfdfd",bt.lineWidth=32,bt.lineCap="round",bt.beginPath(),bt.moveTo(0,96),bt.lineTo(0,-52),bt.arc(-44,-52,44,0,Math.PI,!0),bt.stroke(),bt.strokeStyle="#d92b1f",bt.lineWidth=32,bt.setLineDash([24,20]),bt.beginPath(),bt.moveTo(0,96),bt.lineTo(0,-52),bt.arc(-44,-52,44,0,Math.PI,!0),bt.stroke(),bt.restore(),W=d(Ut);let nt=document.createElement("canvas");nt.width=128,nt.height=128;let Ae=nt.getContext("2d");Ae.fillStyle="#ffffff",Ae.strokeStyle="#b8b8b8",Ae.lineWidth=3,Ae.beginPath(),Ae.moveTo(64,58),Ae.bezierCurveTo(30,26,10,40,18,64),Ae.bezierCurveTo(22,82,44,84,64,62),Ae.closePath(),Ae.fill(),Ae.stroke(),Ae.beginPath(),Ae.moveTo(64,58),Ae.bezierCurveTo(98,26,118,40,110,64),Ae.bezierCurveTo(106,82,84,84,64,62),Ae.closePath(),Ae.fill(),Ae.stroke(),Ae.beginPath(),Ae.moveTo(58,66),Ae.lineTo(44,104),Ae.lineTo(56,100),Ae.lineTo(62,74),Ae.closePath(),Ae.fill(),Ae.stroke(),Ae.beginPath(),Ae.moveTo(70,66),Ae.lineTo(84,104),Ae.lineTo(72,100),Ae.lineTo(66,74),Ae.closePath(),Ae.fill(),Ae.stroke(),Ae.beginPath(),Ae.arc(64,60,10,0,Math.PI*2),Ae.fillStyle="#f4f4f4",Ae.fill(),Ae.stroke(),de=d(nt);let st=document.createElement("canvas");st.width=512,st.height=256;let De=st.getContext("2d");De.clearRect(0,0,512,256);let Ze=Xe(17171);De.lineCap="round",De.lineJoin="round",De.strokeStyle="#263b2b",De.lineWidth=7,De.beginPath(),De.moveTo(7,130),De.bezierCurveTo(150,116,340,142,503,127),De.stroke(),De.strokeStyle="#61734a",De.lineWidth=2,De.beginPath(),De.moveTo(10,126),De.bezierCurveTo(154,112,340,137,500,123),De.stroke();let Dt=["#143b2d","#1c4c37","#255d42","#326f4d","#477f59","#628e63"];for(let ut=.03;ut<1;ut+=.032){let un=20+ut*455,sn=130+Math.sin(ut*4.1)*12,Nn=(22+Math.pow(Math.sin(Math.PI*Math.min(1,ut*1.02)),.68)*88)*(.76+Ze()*.28);for(let Si of[-1,1]){if(Ze()<.14)continue;let Ei=Nn*(.62+Ze()*.38),Ba=un+Ei*(.36+Ze()*.24),Hi=sn+Si*Ei*(.68+Ze()*.2);De.strokeStyle=Ze()<.5?"#314a31":"#4a5d39",De.lineWidth=2.1+Ze()*1.3,De.beginPath(),De.moveTo(un,sn),De.quadraticCurveTo(un+Ei*.24,sn+Si*Ei*.35,Ba,Hi),De.stroke();for(let Lr=0;Lr<11;Lr++){let Ir=Lr/10,Fa=un+(Ba-un)*Ir,za=sn+(Hi-sn)*Ir+Si*Math.sin(Ir*Math.PI)*5;for(let vl=0;vl<2;vl++){let Oh=(vl?.5:-.5)+(Ze()-.5)*.36,Bh=7+Ze()*15;De.strokeStyle=Dt[Math.min(Dt.length-1,Math.floor(Ze()*Dt.length))],De.globalAlpha=.72+Ze()*.25,De.lineWidth=1.1+Ze()*1.85,De.beginPath(),De.moveTo(Fa,za),De.lineTo(Fa+Math.cos(Oh)*Bh+(Ze()-.5)*3,za+Math.sin(Oh)*Bh+Si*2.5),De.stroke()}}De.globalAlpha=1}}for(let ut=0;ut<720;ut++){let un=10+Ze()*496,sn=Math.sin(Math.PI*Math.min(1,un/512))*.68+.28,Nn=130+(Ze()-.5)*170*sn,Si=-Math.PI*.5+(Ze()-.5)*2.75,Ei=10+Ze()*20;De.strokeStyle=Dt[Math.floor(Ze()*Dt.length)],De.globalAlpha=.42+Ze()*.42,De.lineWidth=1.2+Ze()*2.1,De.beginPath(),De.moveTo(un,Nn),De.lineTo(un+Math.cos(Si)*Ei,Nn+Math.sin(Si)*Ei),De.stroke()}De.globalAlpha=1,ae=d(st);let rt=document.createElement("canvas");rt.width=512,rt.height=96;let vt=rt.getContext("2d"),Kt=vt.createLinearGradient(0,0,0,96);Kt.addColorStop(0,"#d9ccb0"),Kt.addColorStop(.14,"#f7efdc"),Kt.addColorStop(.5,"#f3ead5"),Kt.addColorStop(.86,"#f7efdc"),Kt.addColorStop(1,"#d2c3a6"),vt.fillStyle=Kt,vt.fillRect(0,0,512,96);for(let ut=16;ut<82;ut+=5)vt.fillStyle=ut%10===1?"rgba(255,255,255,.20)":"rgba(159,132,91,.10)",vt.fillRect(0,ut,512,1);vt.fillStyle="#b82e28",vt.fillRect(0,0,512,13),vt.fillRect(0,83,512,13),vt.fillStyle="#8d1f1d",vt.fillRect(0,0,512,3),vt.fillRect(0,93,512,3),vt.fillStyle="#d7aa58",vt.fillRect(0,15,512,3),vt.fillRect(0,78,512,3),vt.fillStyle="rgba(255,255,255,.28)",vt.fillRect(0,22,512,2);for(let ut=32;ut<512;ut+=64)vt.fillStyle="rgba(115,89,56,.15)",vt.fillRect(ut,20,1,56),vt.fillStyle="rgba(255,255,255,.2)",vt.fillRect(ut+2,20,1,56);V=d(rt,!0)},Xe=function(d){let b=d>>>0;return()=>(b=Math.imul(b,1664525)+1013904223>>>0,b/4294967296)},it=function(){return new nn({transparent:!0,depthWrite:!1,blending:ft,side:ni,toneMapped:!1,uniforms:{uTime:{value:0}},vertexShader:"varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}",fragmentShader:`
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
                    }`})},dt=function({z:d,baseY:b,width:S,maxPeak:E,seed:P,bottomColor:_,midColor:L,topColor:T,opacity:D}){let k=Xe(P),z=tt?88:148,F=S/(z-1),re=-S/2,Y=[];for(let nt of[-1,1])for(let Ae=0;Ae<6;Ae++){let st=nt*S*(.075+k()*.39),De=Ae===0?1:Ae===1?.82:.36+k()*.34;Y.push({x:st,h:E*De*(.76+k()*.25),w:E*(Ae<2?1.55+k()*.55:.88+k()*.5)})}Y.push({x:-S*.035,h:E*.23,w:E*1.25},{x:S*.07,h:E*.19,w:E*1.05});let oe=[];for(let nt=0;nt<z;nt++){let Ae=re+nt*F,st=Math.abs(Ae)/(S*.5),De=E*(.065+.045*Math.min(1,st));for(let Ze of Y){let Dt=Ze.h*Math.max(0,1-Math.abs(Ae-Ze.x)/Ze.w);Dt>De&&(De=Dt)}De*=.93+.055*Math.sin(Ae*1.17+P*.13)+.035*Math.sin(Ae*2.83+P*.07),De+=Math.abs(Math.sin(Ae*1.62+P))*E*.032*(.22+st),nt%3===0&&(De*=1.04+k()*.055),oe.push(Math.max(E*.025,De))}let Ee=[0,.3,.62,.86,1],Se=[],we=[],Le=[],Fe=new Ye,$e=new Ye(_),Ne=new Ye(L),Ve=new Ye(T);for(let nt=0;nt<z;nt++){let Ae=re+nt*F,st=oe[nt],De=rn.clamp((st/E-.18)/.58,0,1);for(let Ze=0;Ze<Ee.length;Ze++){let Dt=Ee[Ze],rt=Ze===3?Math.sin(Ae*2.1+P)*.22:Math.sin(Ae*1.13+P*.7+Ze)*.1;Se.push(Ae+Math.sin(Ae*1.7+Ze)*.18,b+st*Dt+rt,d),Ze===0?Fe.copy($e):Ze===1?Fe.copy($e).lerp(Ne,.5):Ze===2?Fe.copy(Ne).lerp(Ve,.18):Fe.copy(Ne).lerp(Ve,.5+De*.38),Fe.offsetHSL(0,0,(k()-.5)*.035),we.push(Fe.r,Fe.g,Fe.b)}}for(let nt=0;nt<z-1;nt++)for(let Ae=0;Ae<Ee.length-1;Ae++){let st=nt*5+Ae,De=(nt+1)*5+Ae,Ze=nt*5+Ae+1,Dt=(nt+1)*5+Ae+1;(nt+Ae)%2===0?Le.push(st,De,Ze,De,Dt,Ze):Le.push(st,De,Dt,st,Dt,Ze)}let Me=new Mt;Me.setAttribute("position",new et(Se,3)),Me.setAttribute("color",new et(we,3)),Me.setIndex(Le);let Re=Me.toNonIndexed();Me.dispose();let ke=Re.attributes.color;for(let nt=0;nt<ke.count;nt+=3){let Ae=.85+k()*.22;for(let st=0;st<3;st++){let De=(nt+st)*3;ke.array[De]*=Ae,ke.array[De+1]*=Ae,ke.array[De+2]*=Math.min(1.25,Ae*1.04)}}ke.needsUpdate=!0;let ht=new at(Re,new $t({vertexColors:!0,transparent:D<1,opacity:D,depthWrite:!0,toneMapped:!1,fog:!1,side:ni})),Be=new Qt;Be.add(ht);let ot=tt?90:210,It=new Float32Array(ot*3),je=new Float32Array(ot*3),Nt=new Ye;for(let nt=0;nt<ot;nt++){let Ae=Math.floor(k()*(z-1)),st=.28+k()*.72,De=oe[Ae]*st,Ze=re+Ae*F+(k()-.5)*F;It[nt*3]=Ze,It[nt*3+1]=b+De+.25,It[nt*3+2]=d+.55+k()*.3,Nt.set(k()<.34?15398143:10274047).multiplyScalar(.58+k()*.34),je[nt*3]=Nt.r,je[nt*3+1]=Nt.g,je[nt*3+2]=Nt.b}let Ut=new Mt;Ut.setAttribute("position",new _t(It,3)),Ut.setAttribute("color",new _t(je,3));let bt=new kn(Ut,new Pn({map:Ce,size:.6,vertexColors:!0,transparent:!0,opacity:.34,blending:ft,depthWrite:!1,sizeAttenuation:!0,toneMapped:!1,fog:!1}));return Be.add(bt),Be},gt=function(){return new nn({depthWrite:!0,toneMapped:!1,side:ni,uniforms:{uTime:{value:0},uRippleA:{value:new Ot(0,0,9,0)},uRippleB:{value:new Ot(0,0,9,0)}},vertexShader:"varying vec3 vWorld;void main(){vec4 world=modelMatrix*vec4(position,1.0);vWorld=world.xyz;gl_Position=projectionMatrix*viewMatrix*world;}",fragmentShader:`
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
                    }`})},Tt=function(){let d=new Qt;d.name="ReferenceWinterScene",x.add(d);let b=tt?-16:-13.65,S=it(),E=new at(new jn(tt?270:235,96),S);E.position.set(0,tt?26:25,-121),E.renderOrder=-8,d.add(E);let P=tt?720:1750,_=new Float32Array(P*3),L=new Float32Array(P*3),T=new Ye,D=Xe(771877);for(let Ve=0;Ve<P;Ve++){_[Ve*3]=(D()-.5)*240,_[Ve*3+1]=b+12+Math.pow(D(),.72)*78,_[Ve*3+2]=-112+D()*4;let Me=D();T.set(Me<.5?14477823:Me<.78?16777215:Me<.92?10469618:16770736),T.multiplyScalar(.42+D()*.55),L[Ve*3]=T.r,L[Ve*3+1]=T.g,L[Ve*3+2]=T.b}let k=new Mt;k.setAttribute("position",new _t(_,3)),k.setAttribute("color",new _t(L,3));let z=new kn(k,new Pn({map:Ce,size:tt?.95:1.18,vertexColors:!0,transparent:!0,opacity:.92,blending:ft,depthWrite:!1,sizeAttenuation:!0,toneMapped:!1,fog:!1}));z.renderOrder=-7,d.add(z);let F=dt({z:-126,baseY:b,width:340,maxPeak:23,seed:337,bottomColor:661300,midColor:1255500,topColor:4022166,opacity:.46});d.add(F);let re=dt({z:-109,baseY:b,width:305,maxPeak:26,seed:4207,bottomColor:595248,midColor:1190484,topColor:6984396,opacity:.92});d.add(re);let Y=dt({z:-89,baseY:b,width:255,maxPeak:19.5,seed:9913,bottomColor:462886,midColor:926018,topColor:4878248,opacity:1});d.add(Y);let oe=new qt(new Xt({map:ye,color:3102096,transparent:!0,opacity:.22,blending:ft,depthWrite:!1,depthTest:!0,toneMapped:!1,fog:!1}));oe.scale.set(300,7,1),oe.position.set(0,b+3.2,-104),oe.renderOrder=-5,d.add(oe);let Ee=gt(),Se=new at(new jn(320,210),Ee);Se.rotation.x=-Math.PI/2,Se.position.set(0,b,-35),Se.renderOrder=-2,d.add(Se);let we=new qt(new Xt({map:ye,color:4157365,transparent:!0,opacity:.34,blending:ft,depthWrite:!1,depthTest:!0,toneMapped:!1,fog:!1}));we.scale.set(190,8,1),we.position.set(0,b+2.2,-112),d.add(we);let Le=new Qt;Le.visible=!1,d.add(Le);let Fe=new qt(new Xt({map:ye,color:7913471,transparent:!0,opacity:.6,blending:ft,depthWrite:!1,depthTest:!1,toneMapped:!1,fog:!1}));Fe.scale.set(10,10,1),Le.add(Fe);let $e=new qt(new Xt({map:me,color:16777215,transparent:!0,opacity:1,blending:ft,depthWrite:!1,depthTest:!1,toneMapped:!1,fog:!1}));$e.scale.set(4.2,4.2,1),$e.renderOrder=4,Le.add($e);let Ne=[];for(let Ve=0;Ve<8;Ve++){let Me=new qt(new Xt({map:Ve<2?ue:ye,color:Ve<2?16770222:8043007,transparent:!0,opacity:0,blending:ft,depthWrite:!1,depthTest:!1,toneMapped:!1,fog:!1}));Me.renderOrder=3,Le.add(Me),Ne.push(Me)}return{group:d,baseY:b,auroraMaterial:S,lakeMaterial:Ee,fallingStar:Le,fallStarCore:$e,fallStarGlow:Fe,fallTrail:Ne,rippleA:Ee.uniforms.uRippleA.value,rippleB:Ee.uniforms.uRippleB.value,lastImpactCycle:-1}},Rt=function(d,b){let S=xe;if(!S)return;S.auroraMaterial.uniforms.uTime.value=d,S.lakeMaterial.uniforms.uTime.value=d,S.rippleA.z<6.5&&(S.rippleA.z+=b),S.rippleB.z<6.5&&(S.rippleB.z+=b);let E=14,P=(d-.8)/E,_=Math.floor(P),L=P-_,T=.15,D=3.65,k=_>=0&&L>=T&&L<=D+.08;if(S.fallingStar.visible=k,k){let z=rn.clamp((L-T)/(D-T),0,1),F=Math.pow(z,1.55),re=_%2===0?-1:1,Y=re*2.8,oe=S.baseY+43,Ee=-76,Se=re*(tt?10.5:14),we=S.baseY+.25,Le=-22,Fe=(Ve,Me,Re)=>{let ke=Math.pow(Me,1.55);Ve.position.set(rn.lerp(Y,Se,ke),rn.lerp(oe,we,ke*ke),rn.lerp(Ee,Le,ke));let ht=Math.sin(Math.min(1,Me*1.15)*Math.PI);Ve.visible=Ve===S.fallStarCore||Ve===S.fallStarGlow?Ve!==S.fallStarGlow||Me<.99:Me>.015},$e=F;S.fallStarCore.position.set(rn.lerp(Y,Se,$e),rn.lerp(oe,we,$e*$e),rn.lerp(Ee,Le,$e)),S.fallStarGlow.position.copy(S.fallStarCore.position);let Ne=rn.smoothstep(z,.76,1);S.fallStarCore.scale.setScalar(4.2*(1-.34*z)),S.fallStarCore.material.opacity=1-Ne*.65,S.fallStarGlow.scale.setScalar(10-2.5*z),S.fallStarGlow.material.opacity=.6*(1-Ne*.5),S.fallTrail.forEach((Ve,Me)=>{let Re=Math.max(0,F-Me*.028);Fe(Ve,Re,Me);let ke=Math.pow(Re,1.55);Ve.position.set(rn.lerp(Y,Se,ke),rn.lerp(oe,we,ke*ke),rn.lerp(Ee,Le,ke)),Ve.scale.setScalar((Me<2?2.2:4.2)-Me*.38),Ve.material.opacity=Math.max(0,.55-Me*.062)*(1-Ne*.55)})}if(_>=0&&L>=D&&S.lastImpactCycle!==_){S.lastImpactCycle=_;let z=_%2===0?-1:1,F=z*(tt?10.5:14),re=-22;_%2===0?S.rippleA.set(F,re,0,1):S.rippleB.set(F,re,0,1)}},Ht=function(){let d=new Qt;d.name="WinterMemoriesBackground",x.add(d);let b=Xe(20261222),S=[],E=[],P=(Y,oe,Ee,Se,we,Le,Fe)=>{let $e=new qt(new Xt({map:ye,color:Y,transparent:!0,opacity:Se,blending:ft,depthWrite:!1,depthTest:!0,toneMapped:!1,fog:!1}));$e.scale.set(oe,Ee,1),$e.position.set(we,Le,Fe),$e.renderOrder=-7,d.add($e)};P(16762485,34,9,.24,0,-10.8,-22),P(15266527,20,8,.12,0,2,-58),P(16767128,14,5,.16,-14,-7,-28),P(16767128,12,4.5,.14,15,-6.5,-27);let _=tt?34:82;for(let Y=0;Y<_;Y++){let oe=b(),Ee=oe<.62,Se=oe>=.62&&oe<.83,we=oe>=.83&&oe<.94,Le=Ee?b()<.48?16758878:16765057:Se?16772294:we?13625565:16777215,Fe=new qt(new Xt({map:ye,color:Le,transparent:!0,opacity:.05+b()*.12,blending:ft,depthWrite:!1,depthTest:!0,toneMapped:!1,fog:!1})),$e=(b()-.5)*82,Ne=-16+b()*46,Ve=-68+b()*46,Me=1.1+Math.pow(b(),2.25)*6.4;Fe.position.set($e,Ne,Ve),Fe.scale.set(Me,Me,1),Fe.renderOrder=-6,d.add(Fe),S.push({sprite:Fe,baseX:$e,baseY:Ne,baseOpacity:Fe.material.opacity,phase:b()*Math.PI*2,speed:.11+b()*.22,drift:.3+b()*.9,rise:.05+b()*.12})}let L=tt?70:220,T=new Float32Array(L*3),D=new Float32Array(L*3),k=new Ye;for(let Y=0;Y<L;Y++){T[Y*3]=(b()-.5)*118,T[Y*3+1]=-16+b()*48,T[Y*3+2]=-76+b()*55;let oe=b();k.set(oe<.38?16777215:oe<.68?16772552:oe<.86?13757151:16761975).multiplyScalar(.58+b()*.38),D[Y*3]=k.r,D[Y*3+1]=k.g,D[Y*3+2]=k.b}let z=new Mt;z.setAttribute("position",new _t(T,3)),z.setAttribute("color",new _t(D,3));let F=new kn(z,new Pn({map:Ce,size:.86,vertexColors:!0,transparent:!0,opacity:.6,blending:ft,depthWrite:!1,sizeAttenuation:!0,toneMapped:!1,fog:!1}));F.renderOrder=-6,d.add(F);let re=tt?20:58;for(let Y=0;Y<re;Y++){let oe=b()<.18,Ee=oe?.72+b()*.52:.26+b()*.56,Se=new qt(new Xt({map:le,color:b()<.24?14216932:16777215,transparent:!0,opacity:oe?.25+b()*.24:.18+b()*.3,blending:ba,depthWrite:!1,depthTest:!0,toneMapped:!1,fog:!1})),we=(b()-.5)*92,Le=-16+b()*44,Fe=-56+b()*45;Se.position.set(we,Le,Fe),Se.scale.set(Ee,Ee,1),Se.material.rotation=(b()-.5)*.9,Se.renderOrder=-5,d.add(Se),E.push({sprite:Se,baseX:we,phase:b()*Math.PI*2,vy:.45+b()*1.05,sway:.22+b()*.65,rot:(b()-.5)*.25,baseOpacity:Se.material.opacity})}xe={group:d,bokeh:S,snowflakes:E,dots:F}},Ln=function(d,b){let S=xe;!S||!S.bokeh||(S.bokeh.forEach((E,P)=>{E.sprite.position.x=E.baseX+Math.sin(d*E.speed+E.phase)*E.drift,E.sprite.position.y=E.baseY+Math.sin(d*E.speed*.63+E.phase*1.7)*.42+E.rise*((d*.12+P*.37)%1-.5),E.sprite.material.opacity=E.baseOpacity*(.72+.28*Math.sin(d*(.7+E.speed)+E.phase*2.1))}),S.snowflakes.forEach(E=>{E.sprite.position.y-=E.vy*b,E.sprite.position.x=E.baseX+Math.sin(d*.48+E.phase)*E.sway,E.sprite.material.rotation+=E.rot*b,E.sprite.material.opacity=E.baseOpacity*(.82+.18*Math.sin(d*.8+E.phase)),E.sprite.position.y<-18&&(E.sprite.position.y=29+E.phase*.08)}))},In=function(){if(X&&(x.remove(X),X.geometry.dispose(),X.material.dispose(),X=null,J=[]),r.snow.count<=0)return;let d=new ps(r.snow.sizeBase,0),b=new $t({color:14216703,transparent:!0,opacity:.72,blending:ft,depthWrite:!1,toneMapped:!1});X=new ss(d,b,r.snow.count),X.instanceMatrix.setUsage(ii);for(let S=0;S<r.snow.count;S++){G.position.set((Math.random()-.5)*r.snow.range,Math.random()*r.snow.range,(Math.random()-.5)*r.snow.range),G.rotation.set(Math.random()*Math.PI,Math.random()*Math.PI,Math.random()*Math.PI);let E=.5+Math.random()*r.snow.sizeVar;G.scale.set(E,E,E),G.updateMatrix(),X.setMatrixAt(S,G.matrix),J.push({vy:Math.random()*.5+.8,rx:(Math.random()-.5)*2,ry:(Math.random()-.5)*2,rz:(Math.random()-.5)*2})}x.add(X)},zt=function(d,b){let S=new jn(1,1),E=new $t({map:Ce,transparent:!0,opacity:b?.58:.76,depthWrite:!1,blending:ft,side:ni,toneMapped:!1}),P=new ss(S,E,d);P.instanceMatrix.setUsage(ii),P.frustumCulled=!1;let _={mesh:P,particles:[],isDust:b,baseOpacity:E.opacity};Z.push(_),R.add(P);let L=new Ye;for(let T=0;T<d;T++){let D=new Yt,k=new li(D,b?"DUST":"SPARK",b);k.batch=_,k.instanceIndex=T;let z=b?.024+Math.random()*.065:k.isRim?.065+Math.random()*.095:Math.random()<.19?.2+Math.random()*.13:.1+Math.random()*.11;D.scale.setScalar(z),k.baseScale=z,D.position.copy(b?k.posScatter:k.posTree),D.quaternion.copy(v.quaternion),D.updateMatrix(),P.setMatrixAt(T,D.matrix);let F=Math.random();b?L.set(F<.36?16770489:F<.61?14151395:F<.85?16777215:16762746):k.isRim?L.set(F<.3?16765820:F<.52?16770989:F<.72?16759904:F<.89?16774358:16751697):L.set(F<.17?1523503:F<.35?2119228:F<.53?2844743:F<.69?3700561:F<.82?4950364:F<.9?6919787:F<.96?14728310:16767377),L.multiplyScalar(b?.78:k.isRim?1.08:1),P.setColorAt(T,L),_.particles.push(k),A.push(k)}P.instanceMatrix.needsUpdate=!0,P.instanceColor&&(P.instanceColor.needsUpdate=!0)},en=function(){let d=r.particles.treeHeight,b=r.particles.treeRadius;[{phase:.45,turns:8.7,scale:.92,width:.055,core:14084351,coreOpacity:.55,dust:3400,size:.44,wave:.025,colors:[16777215,14084607,16774360]},{phase:2.5,turns:7.25,scale:.82,width:.04,core:16769704,coreOpacity:.48,dust:2200,size:.4,wave:.085,colors:[16773839,16777215,16766352]},{phase:4.38,turns:6.05,scale:.72,width:.03,core:10470655,coreOpacity:.42,dust:1900,size:.4,wave:.13,colors:[14281727,16777215,12178687]}].forEach((F,re)=>{let Y=[];for(let ke=0;ke<=280;ke++){let ht=ke/280,Be=ht*Math.PI*2*F.turns+F.phase,ot=Math.max(.1,b*Math.pow(1-ht,.87)*F.scale);Y.push(new I(Math.cos(Be)*ot,-d/2+.62+ht*(d-1.08)+Math.sin(Be*1.9+F.phase)*F.wave,Math.sin(Be)*ot))}let oe=new Mr(Y),Ee=new $t({color:F.core,transparent:!0,opacity:F.coreOpacity,blending:ft,depthWrite:!1,toneMapped:!1,fog:!1}),Se=new at(new ya(oe,380,F.width,6,!1),Ee);Se.userData.baseOpacity=F.coreOpacity,Se.userData.introKind="core",R.add(Se),ee.push(Se);let we=tt?Math.floor(F.dust*.42):F.dust,Le=new Float32Array(we*3),Fe=new Float32Array(we*3),$e=new Ye,Ne=new I;for(let ke=0;ke<we;ke++){let ht=ke/(we-1);oe.getPoint(rn.clamp(ht+(Math.random()-.5)*.002,0,1),Ne);let Be=re===0?.13:.1;Ne.x+=(Math.random()-.5)*Be,Ne.y+=(Math.random()-.5)*Be*.8,Ne.z+=(Math.random()-.5)*Be,Le.set([Ne.x,Ne.y,Ne.z],ke*3);let ot=Math.random();$e.set(F.colors[ot<.52?0:ot<.84?1:2]).multiplyScalar(ot<.84?1.08:1.2),Fe.set([$e.r,$e.g,$e.b],ke*3)}let Ve=new Mt;Ve.setAttribute("position",new _t(Le,3)),Ve.setAttribute("color",new _t(Fe,3));let Me=new Pn({map:Ce,size:F.size,vertexColors:!0,transparent:!0,opacity:.7,blending:ft,depthWrite:!1,sizeAttenuation:!0,toneMapped:!1,fog:!1}),Re=new kn(Ve,Me);Re.userData.baseOpacity=.7,Re.userData.introKind="dust",Re.userData.count=we,R.add(Re),ee.push(Re)}),fe=new Qt,fe.position.set(0,d/2+1.45,0);let E=(F,re,Y,oe,Ee,Se=0,we=0)=>{let Le=new qt(new Xt({map:F,color:re,transparent:!0,opacity:Ee,blending:ft,depthWrite:!1,depthTest:!1,toneMapped:!1,fog:!1,rotation:Se}));return Le.scale.set(Y,oe,1),Le.position.z=we,Le.renderOrder=9,fe.add(Le),Le},P=E(ye,10471679,11.5,11.5,.66,0,-.15),_=E(me,16777215,5.3,5.3,1,0,.12),L=E(Q,15004415,34,6.8,.98,0,.18);E(Q,13033727,21,4.6,.88,Math.PI/2,.16),E(Q,11128063,13,3.4,.46,.72,.1),E(Q,11128063,12,3.2,.4,-.72,.1),fe.userData={halo:P,star:_,flareH:L};let T=new $i(13624319,3.1,12);fe.add(T),R.add(fe);let D=Xe(17120),k=[8378111,16747716,10466559,16765578];for(let F=1;F<=8;F++){let re=F/8,Y=-d/2+3.8+re*(d-4.5),oe=4-re*1.1,Ee=b*Math.pow(1-re,.86)+.18,Se=F>=7?6:F>=4?8:9,we=F*.73;for(let Le=0;Le<Se;Le++){let Fe=Le/Se*Math.PI*2+we+(D()-.5)*.32,$e=.88+.11*Math.sin(Fe*6+F*1.7)+.065*Math.sin(Fe*11-re),Ne=Ee*$e*.95+.2,Ve=Y-oe*(.55+.11*Math.sin(Fe*3+F)),Me=D(),Re,ke=16777215,ht,Be=.97,ot=!1;Me<.3?(Re=Pe,ht=1.42):Me<.56?(Re=le,ke=15923455,ht=1.78,Be=.96):Me<.78?(Re=ue,ke=16769696,ht=1.26,Be=.98,ot=!0):Me<.94?(Re=N,ke=k[Math.floor(D()*k.length)],ht=1.2,Be=.96):(Re=ue,ke=16777215,ht=.72,Be=.9,ot=!0),ht*=.9+D()*.24;let It=new Xt({map:Re,color:ke,transparent:!0,opacity:Be,blending:ot?ft:ba,depthWrite:!1,depthTest:!0,toneMapped:!1,fog:!1,rotation:(D()-.5)*.22}),je=new qt(It);je.position.set(Math.cos(Fe)*Ne,Ve,Math.sin(Fe)*Ne),je.scale.set(ht,ht,1),je.renderOrder=3,je.userData={baseOpacity:Be,baseY:Ve,phase:D()*Math.PI*2,baseRotation:It.rotation,spin:(D()-.5)*.08},R.add(je),ge.push(je)}}let z=tt?7:11;for(let F=0;F<z;F++){let re=[16777215,12574975,16770216][F%3],Y=new qt(new Xt({map:ue,color:re,transparent:!0,opacity:.9,blending:ft,depthWrite:!1,toneMapped:!1,fog:!1})),oe=(F+.5)/z;Y.userData={radius:(b*Math.pow(1-oe,.86)+.18)*(1.14+Math.random()*.3),height:-d/2+3.4+oe*(d-4.2),speed:(.3+Math.random()*.32)*(F%2?1:-1),phase:Math.random()*Math.PI*2,baseScale:.55+Math.random()*.4,tw:Math.random()*Math.PI*2},Y.renderOrder=4,R.add(Y),C.push(Y)}createGiftAndGround(d)},Un=function(d){let b=-d/2-1.3;for(let[k,z,F,re]of[[3.6,.045,.34,12574975],[5.5,.055,.24,16769704],[7.8,.055,.16,9419007],[10.6,.05,.09,7312345]]){let Y=new $t({color:re,transparent:!0,opacity:F,blending:ft,depthWrite:!1,side:ni,toneMapped:!1,fog:!1}),oe=new at(new va(k,k+z,128),Y);oe.rotation.x=-Math.PI/2,oe.position.y=b,oe.userData.baseOpacity=F,R.add(oe),pe.push(oe)}let S=(k,z,F,re,Y,oe,Ee)=>{let Se=new qt(new Xt({map:ye,color:k,transparent:!0,opacity:re,blending:ft,depthWrite:!1,toneMapped:!1,fog:!1}));Se.scale.set(z,F,1),Se.position.set(Y,oe,Ee),Se.userData.baseOpacity=re,R.add(Se),pe.push(Se)};S(9419007,21,3.2,.32,0,b+.12,-.5),S(16769704,9,1.35,.26,.4,b+.18,.4);let E=tt?560:1650,P=new Float32Array(E*3),_=new Float32Array(E*3),L=new Ye;for(let k=0;k<E;k++){let z=k%5,F=1.6+Math.pow(Math.random(),.72)*14.5,re=z/5*Math.PI*2+F*.57+(Math.random()-.5)*.62;P[k*3]=Math.cos(re)*F,P[k*3+1]=b+(Math.random()-.5)*.34+Math.sin(F*1.4)*.12,P[k*3+2]=Math.sin(re)*F;let Y=Math.random();L.set(Y<.48?11128063:Y<.74?16777215:Y<.9?16770216:16764805).multiplyScalar(.82+Math.random()*.36),_[k*3]=L.r,_[k*3+1]=L.g,_[k*3+2]=L.b}let T=new Mt;T.setAttribute("position",new _t(P,3)),T.setAttribute("color",new _t(_,3));let D=new kn(T,new Pn({map:Ce,size:.46,vertexColors:!0,transparent:!0,opacity:.8,blending:ft,depthWrite:!1,sizeAttenuation:!0,toneMapped:!1,fog:!1}));D.userData.baseOpacity=.8,D.userData.spin=.15,R.add(D),pe.push(D),$=null},mn=function(){let d=r.particles.treeHeight,b=r.particles.treeRadius,S=new $t({map:ae,color:9739917,transparent:!0,alphaTest:.12,side:ni,depthWrite:!0,toneMapped:!1,fog:!1}),E=Xe(17177);for(let Me=0;Me<=8;Me++){let Re=Me/8,ke=-d/2+3.8+Re*(d-4.5),ht=4-Re*1.1,Be=b*Math.pow(1-Re,.86)+.18,ot=Me===8?10:Me<2?18:16;for(let It=0;It<ot;It++){let je=It/ot*Math.PI*2+Me*.57+(E()-.5)*.22,Nt=.86+.12*Math.sin(je*6+Me*1.7)+.06*Math.sin(je*11-Re),Ut=Be*Nt*(.92+E()*.12)+.34,bt=Math.max(2.15,Ut*(.48+E()*.07)),nt=new jn(Ut,bt);nt.translate(Ut/2,0,0);let Ae=new at(nt,S);Ae.rotation.order="YXZ",Ae.rotation.y=-je;let st=-.075-E()*.075-(1-Re)*.03;Ae.rotation.z=st,Ae.position.set(0,ke-ht*(.3+E()*.07),0),Ae.renderOrder=-2,Ae.userData={bough:!0,baseOpacity:.95,baseTilt:st,phase:E()*Math.PI*2},R.add(Ae),ee.push(Ae)}}let P=[],_=4.6,L=.66;for(let Me=0;Me<=420;Me++){let Re=Me/420,ke=Re*Math.PI*2*_+L,ht=Math.max(.42,b*Math.pow(1-Re,.87)*.82+.34);P.push(new I(Math.cos(ke)*ht,-d/2+1.25+Re*(d-3.42)+Math.sin(ke*1.85+L)*.16,Math.sin(ke)*ht))}let T=new Mr(P),D=460,k=new Float32Array((D+1)*6),z=new Float32Array((D+1)*4),F=[],re=.64;for(let Me=0;Me<=D;Me++){let Re=Me/D,ke=T.getPoint(Re),ht=T.getTangent(Re).normalize(),Be=new I(ke.x,0,ke.z).normalize(),ot=new I().crossVectors(ht,Be);ot.lengthSq()<1e-5?ot.set(0,1,0):ot.normalize(),ot.y<0&&ot.negate();let It=ke.clone().addScaledVector(Be,.27),je=It.clone().addScaledVector(ot,re*.5),Nt=It.clone().addScaledVector(ot,-re*.5);if(k.set([je.x,je.y,je.z,Nt.x,Nt.y,Nt.z],Me*6),z.set([Re*6.2,0,Re*6.2,1],Me*4),Me<D){let Ut=Me*2;F.push(Ut,Ut+1,Ut+2,Ut+1,Ut+3,Ut+2)}}let Y=new Mt;Y.setAttribute("position",new _t(k,3)),Y.setAttribute("uv",new _t(z,2)),Y.setIndex(F),Y.computeVertexNormals();let oe=new at(Y,new $t({map:V,color:12103320,transparent:!0,opacity:.99,side:ni,depthWrite:!0,alphaTest:.04,toneMapped:!1,fog:!1,blending:ba}));oe.renderOrder=1,oe.userData={baseOpacity:.99,introKind:"core"},R.add(oe),ee.push(oe),[{phase:1.12,turns:7.1,scale:.91,width:.018,core:16762478,coreOpacity:.1,dust:2800,size:.52,wave:.1,colors:[16765562,16772538,16759904,16775134]},{phase:3.46,turns:5.55,scale:.75,width:.016,core:16767114,coreOpacity:.08,dust:1900,size:.46,wave:.18,colors:[16769952,16774359,16761966,16777215]}].forEach((Me,Re)=>{let ke=[];for(let De=0;De<=280;De++){let Ze=De/280,Dt=Ze*Math.PI*2*Me.turns+Me.phase,rt=Math.max(.12,b*Math.pow(1-Ze,.87)*Me.scale+.25);ke.push(new I(Math.cos(Dt)*rt,-d/2+.62+Ze*(d-1.08)+Math.sin(Dt*1.9+Me.phase)*Me.wave,Math.sin(Dt)*rt))}let ht=new Mr(ke),Be=new $t({color:Me.core,transparent:!0,opacity:Me.coreOpacity,blending:ft,depthWrite:!1,toneMapped:!1,fog:!1}),ot=new at(new ya(ht,380,Me.width,6,!1),Be);ot.userData.baseOpacity=Me.coreOpacity,ot.userData.introKind="core",R.add(ot),ee.push(ot);let It=tt?Math.floor(Me.dust*.42):Me.dust,je=new Float32Array(It*3),Nt=new Float32Array(It*3),Ut=new Ye,bt=new I;for(let De=0;De<It;De++){let Ze=De/(It-1);ht.getPoint(rn.clamp(Ze+(Math.random()-.5)*.002,0,1),bt);let Dt=Re===0?.095:.08;bt.x+=(Math.random()-.5)*Dt,bt.y+=(Math.random()-.5)*Dt*.8,bt.z+=(Math.random()-.5)*Dt,je.set([bt.x,bt.y,bt.z],De*3);let rt=Math.random();Ut.set(Me.colors[Math.floor(rt*Me.colors.length)]).multiplyScalar(.92+Math.random()*.24),Nt.set([Ut.r,Ut.g,Ut.b],De*3)}let nt=new Mt;nt.setAttribute("position",new _t(je,3)),nt.setAttribute("color",new _t(Nt,3));let Ae=new Pn({map:Ce,size:Me.size,vertexColors:!0,transparent:!0,opacity:.64,blending:ft,depthWrite:!1,sizeAttenuation:!0,toneMapped:!1,fog:!1}),st=new kn(nt,Ae);st.userData.baseOpacity=.64,st.userData.introKind="dust",st.userData.count=It,R.add(st),ee.push(st)}),fe=new Qt,fe.position.set(0,d/2+1.45,0);let Se=(Me,Re,ke,ht,Be,ot=0,It=0)=>{let je=new qt(new Xt({map:Me,color:Re,transparent:!0,opacity:Be,blending:ft,depthWrite:!1,depthTest:!1,toneMapped:!1,fog:!1,rotation:ot}));return je.scale.set(ke,ht,1),je.position.z=It,je.renderOrder=9,fe.add(je),je},we=Se(ye,16762484,7.2,7.2,.25,0,-.15),Le=Se(me,13021563,4.5,4.5,1,0,.12),Fe=Se(Q,16767377,11.2,2.5,.28,0,.18);Se(Q,16762997,7.6,2,.2,Math.PI/2,.16),Se(Q,16766086,5.4,1.55,.12,.72,.1),Se(Q,16766086,5,1.45,.1,-.72,.1),fe.userData={halo:we,star:Le,flareH:Fe};let $e=new $i(16761966,2.2,13);fe.add($e),R.add(fe);let Ne=Xe(17120);for(let Me=1;Me<=8;Me++){let Re=Me/8,ke=-d/2+3.8+Re*(d-4.5),ht=4-Re*1.1,Be=b*Math.pow(1-Re,.86)+.18,ot=Me>=7?8:Me>=4?9:10,It=Me*.73;for(let je=0;je<ot;je++){let Nt=je/ot*Math.PI*2+It+(Ne()-.5)*.32,Ut=.88+.11*Math.sin(Nt*6+Me*1.7)+.065*Math.sin(Nt*11-Re),bt=Be*Ut+.4,nt=ke-ht*(.49+.11*Math.sin(Nt*3+Me)),Ae=Ne(),st,De=16777215,Ze,Dt=.97,rt=!1;Ae<.25?(st=U,De=13185577,Ze=1.34):Ae<.47?(st=U,De=15053895,Ze=1.26):Ae<.55?(st=U,De=15783316,Ze=1.22):Ae<.6?(st=U,De=2058312,Ze=1.2):Ae<.74?(st=W,Ze=1.48):Ae<.83?(st=Pe,Ze=1.58):Ae<.92?(st=ue,De=16765562,Ze=1.42,Dt=.98,rt=!0):Ae<.98?(st=N,De=16770738,Ze=1.54,Dt=.97):(st=le,De=16774365,Ze=1.75,Dt=.92),Ze*=1.02+Ne()*.24;let vt=new Xt({map:st,color:De,transparent:!0,opacity:Dt,blending:rt?ft:ba,depthWrite:!1,depthTest:!0,toneMapped:!1,fog:!1,rotation:(Ne()-.5)*.22}),Kt=new qt(vt);Kt.position.set(Math.cos(Nt)*bt,nt,Math.sin(Nt)*bt),Kt.scale.set(Ze,Ze,1),Kt.renderOrder=3,Kt.userData={baseOpacity:Dt,baseY:nt,phase:Ne()*Math.PI*2,baseRotation:vt.rotation,spin:(Ne()-.5)*.08},R.add(Kt),ge.push(Kt)}}let Ve=tt?8:13;for(let Me=0;Me<Ve;Me++){let Re=[16768928,16773063,16777215][Me%3],ke=new qt(new Xt({map:ue,color:Re,transparent:!0,opacity:.9,blending:ft,depthWrite:!1,toneMapped:!1,fog:!1})),ht=(Me+.5)/Ve;ke.userData={radius:(b*Math.pow(1-ht,.86)+.18)*(1.04+Math.random()*.24),height:-d/2+3.4+ht*(d-4.2),speed:(.26+Math.random()*.28)*(Me%2?1:-1),phase:Math.random()*Math.PI*2,baseScale:.38+Math.random()*.3,tw:Math.random()*Math.PI*2},ke.renderOrder=4,R.add(ke),C.push(ke)}wt(d)},wt=function(d){let b=-d/2-.55;for(let[z,F,re,Y]of[[3.1,.035,.09,16769187],[5.4,.04,.065,16764808],[8.2,.045,.04,16771005]]){let oe=new $t({color:Y,transparent:!0,opacity:re,blending:ft,depthWrite:!1,side:ni,toneMapped:!1,fog:!1}),Ee=new at(new va(z,z+F,128),oe);Ee.rotation.x=-Math.PI/2,Ee.position.y=b,Ee.userData.baseOpacity=re,R.add(Ee),pe.push(Ee)}let S=(z,F,re,Y,oe,Ee,Se)=>{let we=new qt(new Xt({map:ye,color:z,transparent:!0,opacity:Y,blending:ft,depthWrite:!1,toneMapped:!1,fog:!1}));we.scale.set(F,re,1),we.position.set(oe,Ee,Se),we.userData.baseOpacity=Y,R.add(we),pe.push(we)};S(16762228,25,4.6,.32,0,b+.15,-.8),S(16772559,11,2,.2,.2,b+.2,.3);let E=tt?480:1350,P=new Float32Array(E*3),_=new Float32Array(E*3),L=new Ye;for(let z=0;z<E;z++){let F=z%5,re=1.6+Math.pow(Math.random(),.72)*13.5,Y=F/5*Math.PI*2+re*.57+(Math.random()-.5)*.62;P[z*3]=Math.cos(Y)*re,P[z*3+1]=b+(Math.random()-.5)*.34+Math.sin(re*1.4)*.12,P[z*3+2]=Math.sin(Y)*re;let oe=Math.random();L.set(oe<.52?16769704:oe<.76?16774364:oe<.91?16761709:16776693).multiplyScalar(.78+Math.random()*.34),_[z*3]=L.r,_[z*3+1]=L.g,_[z*3+2]=L.b}let T=new Mt;T.setAttribute("position",new _t(P,3)),T.setAttribute("color",new _t(_,3));let D=new kn(T,new Pn({map:Ce,size:.38,vertexColors:!0,transparent:!0,opacity:.58,blending:ft,depthWrite:!1,sizeAttenuation:!0,toneMapped:!1,fog:!1}));D.userData.baseOpacity=.58,D.userData.spin=.11,R.add(D),pe.push(D),[{x:-8.15,z:7.65,s:1.98,c:10431524,rib:14267241,r:.14},{x:-6.35,z:8.72,s:1.62,c:14005100,rib:12136232,r:-.12},{x:-4.55,z:8.05,s:2.02,c:1858115,rib:13186089,r:.08},{x:-2.65,z:8.76,s:1.6,c:10234659,rib:14267241,r:-.16},{x:-.78,z:8.12,s:1.94,c:13580845,rib:14797470,r:.1},{x:1.05,z:8.76,s:1.62,c:13082715,rib:12137002,r:-.12},{x:2.92,z:8.05,s:1.98,c:1924421,rib:14267241,r:.08},{x:4.78,z:8.68,s:1.62,c:11679275,rib:14797470,r:-.15},{x:6.55,z:7.88,s:1.94,c:14004330,rib:11808552,r:.1},{x:8.12,z:7.2,s:1.72,c:1791297,rib:14267241,r:-.13},{x:.08,z:6.85,s:1.58,c:8332576,rib:14267241,r:.04}].forEach(z=>{let F=new Qt,re=b+z.s/2-.05,Y=new Di({color:z.c,roughness:.58,metalness:.05,envMapIntensity:.45,toneMapped:!1,fog:!1}),oe=new at(new Hn(z.s,z.s,z.s),Y);F.add(oe);let Ee=new Di({color:new Ye(z.rib).multiplyScalar(.86),roughness:.38,metalness:.14,envMapIntensity:.55,toneMapped:!1,fog:!1}),Se=z.s*.155;F.add(new at(new Hn(Se,z.s+.025,z.s+.025),Ee)),F.add(new at(new Hn(z.s+.025,z.s+.025,Se),Ee));let we=new at(new Hn(z.s+.03,z.s*.12,z.s+.03),new Di({color:new Ye(z.rib).multiplyScalar(.86),roughness:.42,metalness:.12,toneMapped:!1,fog:!1}));we.position.y=z.s*.44,F.add(we);let Le=new qt(new Xt({map:de,color:new Ye(z.rib).multiplyScalar(.78),transparent:!0,toneMapped:!1,depthWrite:!1,fog:!1}));Le.scale.set(z.s*.72,z.s*.72,1),Le.position.y=z.s/2+z.s*.18,F.add(Le),F.position.set(z.x,re,z.z),F.rotation.y=z.r,F.userData.baseOpacity=1,R.add(F),pe.push(F)}),$=null},At=function(){zt(r.particles.count,!1),mn(),O.parent!==R&&R.add(O)},Oi=function(){zt(r.particles.dustCount,!0)},Pa=function(){let d=(_,L,T,D,k,z)=>{let F=Xe(z);for(let re=0;re<D;re++){let Y=F()*L,oe=F()*T,Ee=3+Math.pow(F(),1.8)*Math.min(L,T)*.085,Se=_.createRadialGradient(Y,oe,0,Y,oe,Ee);Se.addColorStop(0,k[Math.floor(F()*k.length)]),Se.addColorStop(.34,k[Math.floor(F()*k.length)]),Se.addColorStop(1,"rgba(255,255,255,0)"),_.globalAlpha=.17+F()*.48,_.fillStyle=Se,_.beginPath(),_.arc(Y,oe,Ee,0,Math.PI*2),_.fill()}_.globalAlpha=1},b=(_,L,T,D,k)=>{let z=Xe(k);for(let F=0;F<D;F++){let re=z()*L,Y=z()*T,oe=.8+z()*3.4;_.fillStyle=`rgba(255,255,255,${.28+z()*.6})`,_.beginPath(),_.arc(re,Y,oe,0,Math.PI*2),_.fill()}},S=(_,L,T,D,k)=>{_.fillStyle=k;for(let z=0;z<4;z++){let F=T-D*(z/4),re=D*(.46-z*.065);_.beginPath(),_.moveTo(L,F-D*.32),_.lineTo(L-re*.46,F+re*.23),_.lineTo(L+re*.46,F+re*.23),_.closePath(),_.fill()}_.fillStyle="#3a3028",_.fillRect(L-3,T-2,6,D*.15)},E=(_,L,T,D,k,z)=>{let F=116*D,re=62*D;_.fillStyle=k,_.fillRect(L-F/2,T-re,F,re),_.fillStyle="#4d2d24",_.beginPath(),_.moveTo(L-F*.58,T-re),_.lineTo(L,T-re-48*D),_.lineTo(L+F*.58,T-re),_.closePath(),_.fill(),_.fillStyle="rgba(250,252,251,.94)",_.beginPath(),_.moveTo(L-F*.59,T-re+3),_.lineTo(L,T-re-50*D),_.lineTo(L+F*.59,T-re+3),_.lineTo(L+F*.44,T-re-4),_.lineTo(L,T-re-34*D),_.lineTo(L-F*.44,T-re-4),_.closePath(),_.fill(),_.fillStyle=z,_.fillRect(L-9*D,T-re+8*D,18*D,re-8*D),_.fillRect(L-F*.42,T-re*.56,F*.84,8*D)},P=(_,L)=>{let T=document.createElement("canvas");T.width=512,T.height=384;let D=T.getContext("2d");L(D,512,384);let k=D.createRadialGradient(256,180,70,256,192,350);k.addColorStop(.5,"rgba(0,0,0,0)"),k.addColorStop(1,"rgba(8,18,16,.42)"),D.fillStyle=k,D.fillRect(0,0,512,384);let z=Xe(Number(_.slice(-2))||1);for(let F=0;F<1300;F++)D.fillStyle=z()<.5?`rgba(255,255,255,${.018+z()*.035})`:`rgba(0,0,0,${.018+z()*.03})`,D.fillRect(z()*512,z()*384,1+z()*1.3,1+z()*1.3);Ar(T.toDataURL("image/jpeg",.92),_)};P("memory-01",(_,L,T)=>{let D=_.createLinearGradient(0,0,0,T);D.addColorStop(0,"#29395f"),D.addColorStop(.46,"#805c65"),D.addColorStop(.65,"#e3aa7d"),D.addColorStop(1,"#e9e7df"),_.fillStyle=D,_.fillRect(0,0,L,T),_.fillStyle="#3a4055",_.beginPath(),_.moveTo(0,250),_.lineTo(85,168),_.lineTo(150,222),_.lineTo(242,146),_.lineTo(326,232),_.lineTo(414,174),_.lineTo(512,250),_.lineTo(512,310),_.lineTo(0,310),_.fill(),_.fillStyle="rgba(255,245,228,.76)",_.beginPath(),_.moveTo(242,146),_.lineTo(270,186),_.lineTo(244,199),_.lineTo(218,182),_.closePath(),_.fill(),_.beginPath(),_.moveTo(85,168),_.lineTo(112,199),_.lineTo(85,211),_.lineTo(60,194),_.closePath(),_.fill(),D=_.createLinearGradient(0,255,0,384),D.addColorStop(0,"#dce5e4"),D.addColorStop(1,"#f8f7f2"),_.fillStyle=D,_.beginPath(),_.moveTo(0,292),_.quadraticCurveTo(130,268,250,286),_.quadraticCurveTo(388,250,512,288),_.lineTo(512,384),_.lineTo(0,384),_.fill(),E(_,305,295,.68,"#6c3d2d","#d5a54d"),_.fillStyle="#ffd77f",_.fillRect(274,256,14,18),_.fillRect(324,256,14,18),S(_,64,308,126,"#263d34"),S(_,116,304,92,"#30483d"),S(_,446,305,116,"#273d35"),d(_,L,T,18,["rgba(255,215,142,.8)","rgba(255,246,218,.85)"],11),b(_,L,T,44,12)}),P("memory-02",(_,L,T)=>{let D=_.createLinearGradient(0,0,0,T);D.addColorStop(0,"#6f6045"),D.addColorStop(.5,"#c99a5e"),D.addColorStop(.72,"#e8c995"),D.addColorStop(1,"#f3e8d4"),_.fillStyle=D,_.fillRect(0,0,L,T),d(_,L,T,42,["rgba(255,229,154,.8)","rgba(255,248,212,.8)","rgba(255,188,94,.72)"],21);let k=Xe(22);for(let z=0;z<11;z++){let F=20+z*46+k()*18,re=6+k()*8;_.fillStyle="rgba(241,226,198,.88)",_.fillRect(F,86+k()*25,re,238);for(let Y=0;Y<5;Y++)_.fillStyle="rgba(58,48,40,.46)",_.fillRect(F-2,110+k()*190,re+4,5+k()*6)}D=_.createLinearGradient(0,285,0,384),D.addColorStop(0,"rgba(246,235,213,.85)"),D.addColorStop(1,"#fbf7ed"),_.fillStyle=D,_.fillRect(0,300,L,84),b(_,L,T,36,23)}),P("memory-03",(_,L,T)=>{let D=_.createRadialGradient(252,170,16,252,180,285);D.addColorStop(0,"#315d4a"),D.addColorStop(.52,"#17382f"),D.addColorStop(1,"#081b19"),_.fillStyle=D,_.fillRect(0,0,L,T),_.strokeStyle="#1f4d36",_.lineCap="round";for(let k=0;k<20;k++)_.lineWidth=3+k*7%8,_.beginPath(),_.moveTo(k<10?-10:522,k<10?30+k*28:360-k*24),_.quadraticCurveTo(k%2?420:90,90+k%5*32,140+k*29%260,160+k*17%150),_.stroke();d(_,L,T,22,["rgba(255,206,115,.75)","rgba(255,246,215,.8)"],31),D=_.createRadialGradient(226,152,10,262,184,110),D.addColorStop(0,"#ffab91"),D.addColorStop(.26,"#e24332"),D.addColorStop(.72,"#a91f20"),D.addColorStop(1,"#5e1118"),_.fillStyle=D,_.beginPath(),_.arc(256,188,92,0,Math.PI*2),_.fill(),_.fillStyle="rgba(255,255,255,.38)",_.beginPath(),_.ellipse(222,149,29,15,-.55,0,Math.PI*2),_.fill(),_.fillStyle="#d8a64d",_.fillRect(237,82,38,24),_.fillStyle="#f4d58c",_.fillRect(244,76,24,8),b(_,L,T,28,32)}),P("memory-04",(_,L,T)=>{let D=_.createLinearGradient(0,0,0,T);D.addColorStop(0,"#ab3d31"),D.addColorStop(.5,"#7e2023"),D.addColorStop(1,"#2c0b10"),_.fillStyle=D,_.fillRect(0,0,L,T),d(_,L,T,26,["rgba(255,219,146,.72)","rgba(255,245,214,.68)"],41),_.save(),_.translate(256,214),_.rotate(-.07),_.fillStyle="#c9342b",_.fillRect(-124,-86,248,172),_.fillStyle="#e54a35",_.fillRect(-124,-86,248,18),_.fillStyle="#f3e4c5",_.fillRect(-18,-88,36,176),_.fillRect(-126,-10,252,34),_.fillStyle="#d9ad58",_.fillRect(-8,-88,5,176),_.fillRect(-126,-3,252,5),_.strokeStyle="#f3e4c5",_.lineWidth=18,_.lineCap="round",_.beginPath(),_.ellipse(-38,-103,31,22,-.38,0,Math.PI*2),_.stroke(),_.beginPath(),_.ellipse(38,-103,31,22,.38,0,Math.PI*2),_.stroke(),_.restore(),b(_,L,T,18,42)}),P("memory-05",(_,L,T)=>{let D=_.createLinearGradient(0,0,0,T);D.addColorStop(0,"#6d8390"),D.addColorStop(.56,"#b8c8ca"),D.addColorStop(1,"#f2f3ef"),_.fillStyle=D,_.fillRect(0,0,L,T),_.fillStyle="#eef2ef",_.beginPath(),_.moveTo(0,256),_.quadraticCurveTo(130,232,260,254),_.quadraticCurveTo(384,224,512,252),_.lineTo(512,384),_.lineTo(0,384),_.fill(),S(_,58,278,138,"#2a443b"),S(_,112,280,102,"#355045"),S(_,462,278,134,"#2c443d"),S(_,410,282,92,"#3c554b"),E(_,260,278,1,"#744938","#a8362d"),_.fillStyle="#ffd982",_.fillRect(220,234,24,25),_.fillRect(284,234,24,25),_.fillStyle="#f5efe0",_.fillRect(246,252,28,26),b(_,L,T,92,51)}),P("memory-06",(_,L,T)=>{let D=_.createLinearGradient(0,0,0,T);D.addColorStop(0,"#334962"),D.addColorStop(.45,"#b98167"),D.addColorStop(.68,"#edc391"),D.addColorStop(1,"#f0e9da"),_.fillStyle=D,_.fillRect(0,0,L,T),_.fillStyle="#364255",_.beginPath(),_.moveTo(0,238),_.lineTo(112,170),_.lineTo(208,226),_.lineTo(318,154),_.lineTo(400,222),_.lineTo(512,180),_.lineTo(512,296),_.lineTo(0,296),_.fill(),_.fillStyle="rgba(248,245,236,.84)",_.beginPath(),_.moveTo(0,292),_.quadraticCurveTo(120,260,260,286),_.quadraticCurveTo(400,260,512,290),_.lineTo(512,384),_.lineTo(0,384),_.fill(),E(_,142,306,1.08,"#a53c2d","#f1dec0"),_.fillStyle="#ffd884",_.fillRect(98,266,25,23),_.fillRect(164,266,25,23);for(let k=292;k<500;k+=38)_.fillStyle="#6f5543",_.fillRect(k,280,5,60),_.fillRect(k,290,38,5);S(_,458,312,120,"#293e37"),d(_,L,T,12,["rgba(255,221,153,.7)"],61),b(_,L,T,30,62)}),P("memory-07",(_,L,T)=>{let D=_.createRadialGradient(256,180,20,256,190,290);D.addColorStop(0,"#2d5b45"),D.addColorStop(.65,"#14372e"),D.addColorStop(1,"#061715"),_.fillStyle=D,_.fillRect(0,0,L,T),d(_,L,T,24,["rgba(255,216,135,.68)","rgba(246,249,232,.64)"],71);let k=Xe(72);for(let z=0;z<22;z++)_.save(),_.translate(40+k()*432,50+k()*280),_.rotate(k()*Math.PI*2),_.fillStyle=z%3?"#235b3d":"#37744d",_.beginPath(),_.ellipse(0,0,34+k()*16,11+k()*7,0,0,Math.PI*2),_.fill(),_.strokeStyle="rgba(170,203,156,.34)",_.lineWidth=2,_.beginPath(),_.moveTo(-24,0),_.lineTo(24,0),_.stroke(),_.restore();for(let z=0;z<36;z++){let F=48+k()*416,re=55+k()*270,Y=7+k()*9,oe=_.createRadialGradient(F-3,re-4,1,F,re,Y);oe.addColorStop(0,"#ff9c82"),oe.addColorStop(.35,"#d93932"),oe.addColorStop(1,"#76171d"),_.fillStyle=oe,_.beginPath(),_.arc(F,re,Y,0,Math.PI*2),_.fill()}b(_,L,T,42,73)}),P("memory-08",(_,L,T)=>{let D=_.createLinearGradient(0,0,0,T);D.addColorStop(0,"#1f4840"),D.addColorStop(.55,"#163a35"),D.addColorStop(1,"#0c2524"),_.fillStyle=D,_.fillRect(0,0,L,T),d(_,L,T,58,["rgba(255,211,121,.82)","rgba(255,245,207,.84)","rgba(255,180,86,.72)"],81),_.fillStyle="rgba(13,41,34,.8)";for(let z=0;z<6;z++){let F=250+z*21;_.beginPath(),_.moveTo(256,F-225),_.lineTo(256-(38+z*27),F),_.lineTo(256+(38+z*27),F),_.closePath(),_.fill()}let k=Xe(82);for(let z=0;z<48;z++){let F=256+(k()-.5)*(90+k()*90),re=100+k()*210,Y=2+k()*7,oe=_.createRadialGradient(F,re,0,F,re,Y);oe.addColorStop(0,"rgba(255,250,220,.95)"),oe.addColorStop(.35,"rgba(255,211,115,.62)"),oe.addColorStop(1,"rgba(255,180,80,0)"),_.fillStyle=oe,_.beginPath(),_.arc(F,re,Y,0,Math.PI*2),_.fill()}b(_,L,T,34,83)})},Ar=function(d,b){let S=new Image;S.decoding="async",S.onload=()=>{try{let P=S.naturalWidth||S.width||1,_=S.naturalHeight||S.height||1,L=Math.min(1,1024/Math.max(P,_)),T=Math.max(2,Math.round(P*L)),D=Math.max(2,Math.round(_*L)),k=document.createElement("canvas");k.width=T,k.height=D;let z=k.getContext("2d",{colorSpace:"srgb",alpha:!1,imageSmoothingQuality:"high"});z.imageSmoothingEnabled=!0,z.imageSmoothingQuality="high",z.fillStyle="#000",z.fillRect(0,0,T,D),z.drawImage(S,0,0,T,D);let F=new _r(k);F.colorSpace=Vt,F.magFilter=Fn,F.minFilter=sa,F.generateMipmaps=!0,F.anisotropy=Math.min(8,g&&g.capabilities?g.capabilities.getMaxAnisotropy():1),F.needsUpdate=!0,Es(F,b,{width:T,height:D},d)}catch(E){console.warn("photo bake failed, fallback to raw texture",E);let P=new Cn(S);P.colorSpace=Vt,P.needsUpdate=!0,Es(P,b,S,d)}},S.onerror=()=>console.warn("photo decode failed",b),S.src=d},La=function(d){let b=document.createElement("canvas");b.width=384,b.height=384;let S=b.getContext("2d"),E=d.naturalWidth||d.width,P=d.naturalHeight||d.height,_=Math.min(E,P),L=(E-_)/2,T=(P-_)/2;S.beginPath(),S.arc(192,192,190,0,Math.PI*2),S.clip(),S.drawImage(d,L,T,_,_,0,0,384,384);let D=new _r(b);return D.colorSpace=Vt,D.anisotropy=Math.min(8,g.capabilities.getMaxAnisotropy()),D},Es=function(d,b,S,E){let P=S.width/S.height,_=4.9,L=4.9;P>1?L=_/P:_=L*P;let T=new Qt,D=new Qt,k=new Qt,z=(re,Y,oe,Ee,Se,we)=>{let Le=new Qt,Fe=re+oe*2,$e=Y+oe+Ee,Ne=new at(new jn(Fe,$e),new $t({color:397839,transparent:!0,opacity:.34,depthWrite:!1,toneMapped:!1}));Ne.position.set(.055,-.06,-.03),Le.add(Ne);let Ve=new at(new jn(Fe,$e),new $t({color:12827819,toneMapped:!1,side:ni}));Le.add(Ve);let Me=new at(new jn(re,Y),new $t({map:d,color:14209733,toneMapped:!1,side:ni}));Me.position.set(0,(Ee-oe)/2,.02),Le.add(Me);let Re=new qt(new Xt({map:ye,color:Se,transparent:!0,opacity:we,blending:ft,depthWrite:!1}));return Re.scale.set(Fe*2.3,$e*2.3,1),Re.position.z=-.12,Le.add(Re),Le};D.add(z(_*.78,L*.78,_*.045,L*.2,16770749,.05)),k.add(z(_,L,_*.075,L*.22,16769966,.07)),k.visible=!1,T.add(D,k),T.userData={circle:D,focus:k,tilt:(Math.random()-.5)*.17},T.scale.setScalar(.9),O.add(T);let F=new li(T,"PHOTO",!1);F.photoId=b,F.texture=d,F.source=E,T.position.copy(F.posTree),A.push(F),si()},ol=function(){Z.forEach(d=>{R.remove(d.mesh),d.mesh.geometry.dispose(),d.mesh.material.dispose()}),Z=[],ee.forEach(d=>{R.remove(d),d.geometry.dispose(),d.material.dispose()}),ee=[],pe.forEach(d=>{R.remove(d),d.traverse?d.traverse(b=>{b.geometry?.dispose(),b.material?.dispose()}):(d.geometry?.dispose(),d.material?.dispose())}),pe=[],ge.forEach(d=>{R.remove(d),d.material?.dispose()}),ge=[],C.forEach(d=>{R.remove(d),d.material?.dispose()}),C=[],fe&&(R.remove(fe),fe.traverse(d=>{d.material&&d.material.dispose()}),fe=null),$&&(R.remove($),$.traverse(d=>{d.geometry?.dispose(),d.material?.dispose()}),$=null),A=A.filter(d=>d.type==="PHOTO")},ws=function(){if(Rn==="live"){if(xn==="loading")return" · "+(xi||"手势模型加载中…");if(xn==="error")return" · 手势模型加载失败：点『重试』"}switch(Rn){case"live":return a.hand.detected?" · 手势识别中":" · 等待手势（20-30cm）";case"requesting":return" · 摄像头连接中…";case"denied":return" · 摄像头权限被拒：点『重试』";case"busy":return" · 摄像头被其他页面占用：关掉后用『重试』";case"no-device":return" · 没找到摄像头";case"ended":return" · 摄像头已断开：点『重试』";case"error":return" · 摄像头异常：点『重试』";default:return""}},ct=function(d,b){Rn=d,window.CAM_STATE=d;let S=document.getElementById("cam-status");if(S){S.classList.toggle("active",d==="live");let L=d==="live"?"#00ff00":d==="requesting"?"#ffcc00":"#ff3333";S.style.background=L,S.style.boxShadow="0 0 6px "+L}let E={idle:"摄像头未启动",requesting:"摄像头连接中…",live:"摄像头已连接",denied:"权限被拒",busy:"被其他页面占用","no-device":"未找到摄像头",ended:"摄像头已断开",error:"摄像头异常"},P=document.getElementById("cam-msg");if(P){let L=b?(E[d]||d)+" · "+b:E[d]||d;xn==="loading"?L+=" · "+(xi||"模型加载中"):xn==="error"?L+=" · 手势模型失败":xn==="ready"&&d==="live"&&(L+=" · 手势就绪"),P.innerText=L}let _=document.getElementById("cam-retry");_&&_.classList.toggle("show",d!=="live"&&d!=="requesting"||xn==="error"),B(),Ia()},Ia=function(){let d=document.getElementById("gesture-start");if(!d)return;let b=Rn!=="live"||xn==="error"||xn==="idle";d.classList.toggle("show",b),Rn!=="live"?d.innerText="✋ 开启手势识别":xn==="error"&&(d.innerText="⟳ 重试手势模型")},bn=function(){try{return JSON.parse(localStorage.getItem(ci)||"null")||{}}catch{return{}}},vn=function(d){try{localStorage.setItem(ci,JSON.stringify(Object.assign(bn(),d)))}catch{}},Bi=function(d,b,S){let E=S&&S[b],P=E?d.findIndex(_=>_.key===E):-1;return P<=0?d.slice():[d[P],...d.slice(0,P),...d.slice(P+1)]},Ua=function(d,b,S){let E=null,P=new Promise((_,L)=>{E=setTimeout(()=>L(new Error((S||"操作")+"超时")),b)});return Promise.race([d,P]).finally(()=>{E&&clearTimeout(E)})},Fi=function(d){xi=d||"",xn==="loading"&&(ct(Rn,""),B())},Cs=function(d,b){xn=d,Ts=b||"",window.MODEL_STATE=d,ct(Rn,"")},$u=function(){let d=document.getElementById("webcam-canvas"),b=d.getContext("2d",{willReadFrequently:!0});function S(){K.readyState>=2&&b.drawImage(K,0,0,d.width,d.height),requestAnimationFrame(S)}S()},_h=function(d,b,S){let E=d.x-b.x,P=d.y-b.y,_=(d.z||0)-(b.z||0),L=S.x-b.x,T=S.y-b.y,D=(S.z||0)-(b.z||0),k=Math.hypot(E,P,_)||1e-6,z=Math.hypot(L,T,D)||1e-6,F=(E*L+P*T+_*D)/(k*z);return Math.acos(Math.max(-1,Math.min(1,F)))*180/Math.PI},tp=function(d){if(typeof d=="string")return d;let b=Array.isArray(d)?d[0]:d;return String(b&&(b.name||b.categoryName||b.label||b.displayName)||"")},ul=function(d,b,S){if(!d||d.length<21)return b!=null&&(hl[b]=null),null;let E=(rt,vt)=>Math.hypot(rt.x-vt.x,rt.y-vt.y,(rt.z||0)-(vt.z||0)),P=E(d[0],d[9]),_=E(d[5],d[17]),L=Math.max(P,_*.9,1e-4),T=ep.map(rt=>{let vt=_h(d[rt.tip],d[rt.pip],d[rt.mcp]),Kt=E(d[rt.tip],d[rt.mcp])/L,ut=E(d[rt.tip],d[0])/Math.max(E(d[rt.pip],d[0]),1e-4),un=dl((vt-60)/105),sn=dl((Kt-.4)/.85),Nn=dl((ut-.95)/.55);return .5*un+.3*sn+.2*Nn}),D=T;if(b!=null){let rt=hl[b];rt&&(D=T.map((vt,Kt)=>rt[Kt]*.4+vt*.6)),hl[b]=D}let k=D.reduce((rt,vt)=>rt+vt,0)/D.length,z=D.filter(rt=>rt<Ct.foldedFinger).length,F=D.filter(rt=>rt>Ct.openFinger).length,re=E(d[4],d[8])/L,Y=_h(d[4],d[3],d[2]),oe=E(d[4],d[5])/L,Ee=Math.min(E(d[4],d[7]),E(d[8],d[3]),E(d[4],d[8]))/L,Se=[4,8,12,16,20],we=0,Le=0,Fe=0;for(let rt of Se)we+=d[rt].x,Le+=d[rt].y,Fe+=d[rt].z||0;we/=5,Le/=5,Fe/=5;let $e=0,Ne=0,Ve=0;for(let rt=0;rt<5;rt++){let vt=d[Se[rt]];$e+=Math.hypot(vt.x-we,vt.y-Le,(vt.z||0)-Fe),Ne+=E(vt,d[0]);for(let Kt=rt+1;Kt<5;Kt++)Ve=Math.max(Ve,E(vt,d[Se[Kt]]))}let Me=$e/5/L,Re=Ne/5/L,ke=Ve/L,ht=Me<=Ct.fivePinchMaxSpread&&ke<=Ct.fivePinchMaxPair&&Re>=Ct.fivePinchMinReach,Be=d[5].x-d[0].x,ot=d[5].y-d[0].y,It=d[17].x-d[0].x,je=d[17].y-d[0].y,Nt=(Be*je-ot*It)/Math.max(1e-6,Math.hypot(Be,ot)*Math.hypot(It,je)),Ut=tp(S),bt=Ut==="Right"&&Nt>Ct.palmFacingMin||Ut==="Left"&&Nt<-Ct.palmFacingMin,nt=!ht&&D[0]>.5&&D[1]<.68&&D[2]<.25&&D[3]<.3&&Ee<.72&&re<.95,Ae=D.filter(rt=>rt>.78).length,st=Y>Ct.thumbUpMinAngle&&oe>Ct.thumbUpMinReach,De=z>=3&&Ae===0&&D[0]<Ct.fistIndexMax&&!nt&&!ht&&!st&&Re<Ct.fistMaxReach,Ze=De&&z>=4&&k<.3,Dt=F>=3&&k>Ct.openAverage;return{fist:De,fistStrong:Ze,fivePinch:ht,thumbUp:st,open:Dt,palmFacing:bt,palmSin:Nt,handedness:Ut,tipSpread:Me,tipReach:Re,tipMaxPair:ke,pinch:re<Ct.pinchStartRatio,fingerHeart:nt,pinchRatio:re,tipNear:Ee,thumbAngle:Y,thumbReach:oe,extension:D,extensions:D,curls:D,average:k}},Mh=function(){return{fistFrames:0,openFrames:0,pinchFrames:0,pinchReleaseFrames:0,pinchLatched:!1,heartFrames:0,galaxyFrames:0,lostFrames:0,lockedMode:null,holdCandidate:null,holdMs:0,lastT:0}},Na=function(d){d.fistFrames=0,d.openFrames=0,d.pinchFrames=0,d.pinchReleaseFrames=0,d.pinchLatched=!1,d.heartFrames=0,d.galaxyFrames=0,d.lostFrames=0,d.holdCandidate=null,d.holdMs=0,d.lastT=0},xh=function(d){if(!d||!d.extension)return!1;let b=d.extension;return b[0]>Ct.fistIndexMax&&b[1]<qn.otherFolded&&b[2]<qn.otherFolded&&b[3]<qn.otherFolded&&d.pinchRatio>qn.notPinching},bh=function(d,b){return a.mode!=="GALAXY"||a.dragging?!1:[d,b].filter(E=>E&&!E.fivePinch&&typeof E.pinchRatio=="number"&&E.pinchRatio<Ct.pinchEndRatio).length===1},pl=function(){let d=()=>({active:!1,anchorX:0,anchorY:0,anchorT:0,lastSeen:0,moved:!1,triggered:!1,missed:0,lastDx:0});return{slots:[d(),d()],lastTrigger:-1e9,lastDirection:null,movingSlot:-1,poseActive:!1}},np=function(d){let b=pl();d.slots=b.slots,d.lastTrigger=-1e9,d.lastDirection=null,d.movingSlot=-1,d.poseActive=!1},ip=function(d){return(d[0].x+d[5].x+d[9].x+d[13].x+d[17].x)/5},rp=function(d){return(d[0].y+d[5].y+d[9].y+d[13].y+d[17].y)/5},fl=function(d,b){return!!d&&!!b&&b.length>=21&&!!d.open&&!!d.palmFacing&&!d.fivePinch&&!(typeof d.pinchRatio=="number"&&d.pinchRatio<Ct.pinchEndRatio)},Sh=function(){return{active:!1,lastX:[null,null],lastY:[null,null],driver:-1,cands:[],moved:!1,lastMoveAt:-1e9}},Eh=function(d){d.active=!1,d.lastX=[null,null],d.lastY=[null,null],d.driver=-1,d.cands=[],d.moved=!1,d.lastMoveAt=-1e9},Th=function(d,b,S,E,P,_){let L=!!b!=!!S,T=[];if(a.mode==="GALAXY"&&!a.dragging&&L&&(fl(b,E)&&T.push(0),fl(S,P)&&T.push(1)),!T.length)return Eh(d),!1;let D=[null,null],k=[null,null];for(let Le of T){let Fe=Le===0?E:P;D[Le]=ip(Fe),k[Le]=rp(Fe)}if(!(d.active&&d.cands.length===T.length&&d.cands.every((Le,Fe)=>Le===T[Fe])))return d.active=!0,d.cands=T.slice(),d.lastX=D.slice(),d.lastY=k.slice(),d.driver=T.length===1?T[0]:-1,d.moved=!1,!1;let F=T[0],re=D[F]-d.lastX[F],Y=k[F]-d.lastY[F];if(d.moved=!1,Math.hypot(re,Y)<hi.startDelta)return!1;if(Math.abs(re)>hi.maxStep||Math.abs(Y)>hi.maxStep)return d.lastX=D.slice(),d.lastY=k.slice(),d.driver=-1,!1;d.lastX=D.slice(),d.lastY=k.slice(),d.driver=F;let oe=Number.isFinite(a.camX)?a.camX:0,Ee=Number.isFinite(a.camY)?a.camY:0,Se=Math.max(-hi.maxOffset,Math.min(hi.maxOffset,oe+re*hi.gain)),we=Math.max(-hi.maxOffset,Math.min(hi.maxOffset,Ee+Y*hi.gain));return a.camX=Se,a.camY=we,d.moved=Se!==oe||we!==Ee,d.moved&&(d.lastMoveAt=typeof _=="number"?_:performance.now()),d.moved},wh=function(){return{active:!1,spread:null,zone:"",moved:!1,lastMoveAt:-1e9}},ml=function(d){d.active=!1,d.spread=null,d.zone="",d.moved=!1,d.lastMoveAt=-1e9},Ah=function(d,b,S,E,P,_,L){let T=!!b!=!!S,D=T?b||S:null,k=T?b?E:P:null;if(!((a.mode==="SCATTER"||a.mode==="HEART")&&!a.dragging&&T&&!!D&&!!k&&k.length>=21))return ml(d),!1;if(D.fist||D.fingerHeart)return d.active=!1,d.spread=null,d.zone="",d.moved=!1,!1;let F=typeof D.tipSpread=="number"&&Number.isFinite(D.tipSpread)?D.tipSpread:null;if(F==null)return ml(d),!1;let re=zi.smooth;d.spread=d.spread==null?F:d.spread*(1-re)+F*re;let Y=zi.openSpread-zi.pinchSpread,oe=(d.spread-zi.pinchSpread)/Y;oe=Math.max(0,Math.min(1,oe)),oe=oe*oe*(3-2*oe);let Ee=zi.maxZ+(zi.minZ-zi.maxZ)*oe,Se=Number.isFinite(a.camZ)?a.camZ:Number.isFinite(_)?_:48;return d.zone=oe<.35?"out":oe>.65?"in":"mid",d.moved=Math.abs(Ee-Se)>.3,d.active=d.zone!=="in"||d.moved||Number.isFinite(_)&&Math.abs(Ee-_)>.8,a.camZ=Ee,d.moved&&(d.lastMoveAt=typeof L=="number"?L:performance.now()),d.moved},Rh=function(d,b,S,E,P,_){let L=typeof _=="number"?_:performance.now(),T=a.mode==="FOCUS"||a.mode==="GALAXY",D=!!b!=!!S,k=!(typeof A<"u"&&Array.isArray(A))||A.some(re=>re.type==="PHOTO"),z=T&&D&&!a.dragging&&k,F=null;d.movingSlot=-1,d.poseActive=!1;for(let re=0;re<2;re++){let Y=d.slots[re],oe=re===0?b:S,Ee=re===0?E:P;if(!(z&&!!oe&&!!Ee&&Ee.length>=21&&xh(oe))){Y.missed++,Y.moved=!1,Y.missed>=2&&(Y.active=!1,Y.triggered=!1,Y.anchorT=0,Y.lastSeen=0,Y.lastDx=0);continue}Y.missed=0,d.poseActive=!0;let we=1-Ee[8].x,Le=Ee[8].y;if(Y.triggered){Y.lastSeen=L;continue}if(!Y.active){Y.active=!0,Y.anchorX=we,Y.anchorY=Le,Y.anchorT=L,Y.lastSeen=L,Y.moved=!1,Y.lastDx=0;continue}if(L-Y.lastSeen>qn.gapResetMs){Y.anchorX=we,Y.anchorY=Le,Y.anchorT=L,Y.lastSeen=L,Y.moved=!1,Y.lastDx=0;continue}Y.lastSeen=L;let Fe=we-Y.anchorX,$e=Le-Y.anchorY,Ne=L-Y.anchorT;if(Ne>qn.maxDurationMs||Math.abs(Y.lastDx)>.03&&Y.lastDx*Fe<0){Y.anchorX=we,Y.anchorY=Le,Y.anchorT=L,Y.moved=!1,Y.lastDx=0;continue}if(Y.lastDx=Fe,Math.abs(Fe)>=qn.startDistance&&Math.abs(Fe)>=Math.abs($e)*1.25&&(Y.moved=!0),!!Y.moved&&(d.movingSlot=re,Math.abs(Fe)>=qn.triggerDistance&&Math.abs(Fe)>=Math.abs($e)*qn.horizontalRatio)){Y.triggered=!0,Y.moved=!1,Y.lastDx=0;let Ve=Fe<0?"NEXT":"PREV";L-d.lastTrigger>=qn.cooldownMs&&(d.lastTrigger=L,d.lastDirection=Ve,F={direction:Ve,slot:re,dx:Fe,dy:$e,dt:Ne});break}}return F},gl=function(d,b,S,E){let P=typeof E=="number"?E:performance.now(),_=d.lastT?Math.min(90,Math.max(0,P-d.lastT)):33;if(d.lastT=P,!b&&!S)return d.lostFrames++,d.lostFrames<Ct.lostFrames?(d.lockedMode&&d.holdMs>0&&(d.holdMs=Math.max(0,d.holdMs-_*.3),d.holdMs===0&&(d.holdCandidate=null)),null):(Na(d),d.lockedMode=a.gestureLock||d.lockedMode,"HANDS_LOST");d.lostFrames=0;let L=!!(b&&b.fivePinch||S&&S.fivePinch),T=!!(b&&b.fist&&!b.fivePinch&&b.average<.4||S&&S.fist&&!S.fivePinch&&S.average<.4),D=!T&&!!(b&&b.fingerHeart||S&&S.fingerHeart),k=!!(b&&S&&b.open&&S.open),z=!!(b&&b.open||S&&S.open),F=!!b!=!!S&&!!(b&&b.open&&b.palmFacing||S&&S.open&&S.palmFacing),re=[b&&b.pinchRatio,S&&S.pinchRatio].filter(we=>typeof we=="number"),Y=re.some(we=>we<Ct.pinchStartRatio),oe=re.some(we=>we<Ct.pinchEndRatio),Ee=(d.pinchLatched?oe:Y)&&!T&&!D&&!L;if(d.pinchLatched){if(Ee)d.pinchReleaseFrames=0;else if(d.pinchReleaseFrames++,d.pinchReleaseFrames>=Ct.pinchReleaseFrames)return d.pinchLatched=!1,d.pinchFrames=0,d.pinchReleaseFrames=0,d.holdCandidate=null,d.holdMs=0,"PINCH_END"}if(Ee&&!d.pinchLatched){if(d.pinchFrames++,d.pinchFrames>=Ct.pinchFrames)return d.pinchLatched=!0,d.pinchFrames=0,d.pinchReleaseFrames=0,d.holdCandidate=null,d.holdMs=0,"PINCH_START"}else Ee||(d.pinchFrames=0);if(d.lockedMode){let we=null;if(T?we="TREE":k?we="GALAXY":D?we="HEART":z&&a.mode!=="HEART"&&!(a.mode==="GALAXY"&&F)&&(we="SCATTER"),Ee||d.pinchLatched||!T&&L||!we||we===d.lockedMode)return d.holdMs=Math.max(0,d.holdMs-_*1.8),d.holdMs===0&&(d.holdCandidate=null),null;if(d.holdCandidate!==we&&(d.holdCandidate=we,d.holdMs=0),d.holdMs=Math.min(Ct.switchHoldMs,d.holdMs+_),d.holdMs>=Ct.switchHoldMs){let Le=we;return d.lockedMode=Le,a.gestureLock=Le,d.holdCandidate=null,d.holdMs=0,a.gestureNotice="已切换到“"+(ap[Le]||Le)+"”",a.gestureNoticeUntil=performance.now()+1600,Le}return null}if(Ee||d.pinchLatched)return null;if(L&&!T)return d.fistFrames=Math.max(0,d.fistFrames-1),d.openFrames=0,d.heartFrames=0,d.galaxyFrames=0,null;let Se=we=>(d.lockedMode=we,a.gestureLock=we,d.holdCandidate=null,d.holdMs=0,a.gestureNotice="",a.gestureNoticeUntil=0,we);if(T)return d.fistFrames=Math.min(Ct.fistFrames+1,d.fistFrames+1),d.openFrames=0,d.heartFrames=0,d.galaxyFrames=0,d.fistFrames>=Ct.fistFrames?Se("TREE"):null;if(d.fistFrames=Math.max(0,d.fistFrames-1),D)return d.heartFrames++,d.openFrames=0,d.galaxyFrames=0,d.heartFrames>=Ct.heartFrames?(d.pinchLatched=!1,Se("HEART")):null;if(d.heartFrames=0,k)return d.galaxyFrames++,d.openFrames=0,d.galaxyFrames>=Ct.galaxyFrames?Se("GALAXY"):null;if(d.galaxyFrames=0,z&&a.mode==="HEART")return d.openFrames=0,null;if(z&&!(a.mode==="GALAXY"&&F)){if(d.openFrames++,d.openFrames>=Ct.openFrames)return d.pinchLatched=!1,Se("SCATTER")}else d.openFrames=0;return null},Ph=function(d,b){return Ch.set(1-2*d.x,1-2*d.y,.5).unproject(v).sub(v.position).normalize(),b.copy(v.position).addScaledVector(Ch,Wn.depth)},op=function(d,b,S){let E,P,_;return d===2?(E=S?1:0,P=S?.86:0,_=S?.55:0):d===1?(E=S?1:.86,P=S?.72:.68,_=S?.3:.42):(E=S?.48:.42,P=S?.72:.66,_=S?1:.98),[E*b,P*b,_*b]},lp=function(){if(Wn.group)return;let d=new Qt;for(let T of sp){let D=new Mt;D.setAttribute("position",new _t(new Float32Array(Wn.max*3),3).setUsage(ii)),D.setAttribute("color",new _t(new Float32Array(Wn.max*3),3).setUsage(ii)),D.setDrawRange(0,0);let k=new os(D,new ga({vertexColors:!0,transparent:!0,opacity:.55,blending:ft,depthTest:!1,depthWrite:!1,toneMapped:!1})),z=new kn(D,new Pn({size:.3,map:ye,vertexColors:!0,transparent:!0,blending:ft,depthTest:!1,depthWrite:!1,sizeAttenuation:!0,toneMapped:!1}));k.frustumCulled=z.frustumCulled=!1,k.renderOrder=901,z.renderOrder=901;let F=new qt(new Xt({map:ye,color:12181247,transparent:!0,opacity:.8,blending:ft,depthTest:!1,depthWrite:!1,toneMapped:!1}));F.renderOrder=902,F.visible=!1,d.add(k,z,F),Wn.traces.push({tip:T,geo:D,line:k,dots:z,halo:F,pts:[]})}let b=new Mt;b.setAttribute("position",new _t(new Float32Array(bi.length*6),3).setUsage(ii)),b.setAttribute("color",new _t(new Float32Array(bi.length*6),3).setUsage(ii));let S=new Oo(b,new ga({vertexColors:!0,transparent:!0,opacity:.3,blending:ft,depthTest:!1,depthWrite:!1,toneMapped:!1}));S.frustumCulled=!1,S.renderOrder=901,S.visible=!1,d.add(S);let E=new Mt;E.setAttribute("position",new _t(new Float32Array(bi.length*Oa*3),3).setUsage(ii)),E.setAttribute("color",new _t(new Float32Array(bi.length*Oa*3),3).setUsage(ii));let P=new kn(E,new Pn({size:.12,map:ye,vertexColors:!0,transparent:!0,blending:ft,depthTest:!1,depthWrite:!1,sizeAttenuation:!0,toneMapped:!1}));P.frustumCulled=!1,P.renderOrder=902,P.visible=!1,d.add(P);let _=new Mt;_.setAttribute("position",new _t(new Float32Array(63),3).setUsage(ii)),_.setAttribute("color",new _t(new Float32Array(63),3).setUsage(ii));let L=new kn(_,new Pn({size:.24,map:ye,vertexColors:!0,transparent:!0,blending:ft,depthTest:!1,depthWrite:!1,sizeAttenuation:!0,toneMapped:!1}));L.frustumCulled=!1,L.renderOrder=902,L.visible=!1,d.add(L),x.add(d),Wn.group=d,Wn.bones=S,Wn.beads=P,Wn.joints=L,window.LIGHT_PAINT=Wn},Lh=function(d,b){let S=Wn;if(!S.group)return;if(!d){S.lastSeen=0;return}let E=performance.now();S.lastSeen=E,S.fingerHeart=!!(b&&b.fingerHeart),b&&b.extension&&(S.ext=b.extension);let P=Math.hypot((d[5].x-d[17].x)*2,(d[5].y-d[17].y)*2);S.palm=Math.max(.5,P*S.depth*Math.tan(v.fov*Math.PI/360));let _=S.joints.geometry.attributes.position.array;for(let L=0;L<21;L++)Ph(d[L],ar),_[L*3]=ar.x,_[L*3+1]=ar.y,_[L*3+2]=ar.z;S.joints.geometry.attributes.position.needsUpdate=!0;for(let L of S.traces){Ph(d[L.tip],ar);let T=L.pts[L.pts.length-1];(!T||T.p.distanceToSquared(ar)>.004)&&(L.pts.push({p:ar.clone(),t:E}),L.pts.length>S.max&&L.pts.shift())}},cp=function(){let d=Wn;if(!d.group)return;let b=performance.now(),S=b-d.lastSeen<160,E=d.life*1e3;for(let z of d.traces){for(;z.pts.length&&b-z.pts[0].t>E;)z.pts.shift();let F=z.pts.length,re=z.geo.attributes.position.array,Y=z.geo.attributes.color.array;for(let Ee=0;Ee<F;Ee++){let Se=z.pts[Ee],we=Math.pow(Math.max(0,1-(b-Se.t)/E),1.6);re[Ee*3]=Se.p.x,re[Ee*3+1]=Se.p.y,re[Ee*3+2]=Se.p.z,Y[Ee*3]=.52*we,Y[Ee*3+1]=.76*we,Y[Ee*3+2]=we}z.geo.setDrawRange(0,F),z.geo.attributes.position.needsUpdate=!0,z.geo.attributes.color.needsUpdate=!0,z.dots.material.size=Math.max(.04,d.palm*.07);let oe=z.pts[F-1];if(z.halo.visible=S&&!!oe,oe){z.halo.position.copy(oe.p);let Ee=d.palm*.26;z.halo.scale.set(Ee,Ee,1)}}if(d.bones.visible=d.beads.visible=d.joints.visible=S,!S)return;let P=d.joints.geometry.attributes.position.array,_=d.bones.geometry.attributes.position.array,L=d.bones.geometry.attributes.color.array,T=d.beads.geometry.attributes.position.array,D=d.beads.geometry.attributes.color.array;for(let z=0;z<bi.length;z++){let F=bi[z][0],re=bi[z][1],Y=bi[z][2],oe=bi[z][3],Ee=P[F*3],Se=P[F*3+1],we=P[F*3+2],Le=P[re*3],Fe=P[re*3+1],$e=P[re*3+2],Ne=oe>=0?.25+.75*Math.min(1,Math.max(0,d.ext[oe]||0)):d.fingerHeart?1:.55,Ve=op(Y,Ne,d.fingerHeart);_[z*6]=Ee,_[z*6+1]=Se,_[z*6+2]=we,_[z*6+3]=Le,_[z*6+4]=Fe,_[z*6+5]=$e;for(let Me=0;Me<2;Me++)L[z*6+Me*3]=Ve[0],L[z*6+Me*3+1]=Ve[1],L[z*6+Me*3+2]=Ve[2];for(let Me=1;Me<=Oa;Me++){let Re=Me/(Oa+1),ke=(z*Oa+(Me-1))*3;T[ke]=Ee+(Le-Ee)*Re,T[ke+1]=Se+(Fe-Se)*Re,T[ke+2]=we+($e-we)*Re,D[ke]=Ve[0],D[ke+1]=Ve[1],D[ke+2]=Ve[2]}}d.bones.geometry.attributes.position.needsUpdate=!0,d.bones.geometry.attributes.color.needsUpdate=!0,d.beads.geometry.attributes.position.needsUpdate=!0,d.beads.geometry.attributes.color.needsUpdate=!0;let k=d.joints.geometry.attributes.color.array;for(let z=0;z<21;z++){let F=z===4||z===8||z===12||z===16||z===20?1:.7;k[z*3]=F,k[z*3+1]=(d.fingerHeart?.74:.5)*F,k[z*3+2]=(d.fingerHeart?.36:.66)*F}d.joints.geometry.attributes.color.needsUpdate=!0,d.joints.material.size=Math.max(.05,d.palm*(d.fingerHeart?.1:.09)),d.beads.material.size=Math.max(.03,d.palm*.055)},Ih=function(){let d=null,b=1/0,S=a.hand.detected?a.hand.sx:0,E=a.hand.detected?a.hand.sy:0;return A.filter(P=>P.type==="PHOTO").forEach(P=>{P.mesh.updateMatrixWorld();let _=new I;P.mesh.getWorldPosition(_);let L=_.project(v),T=Math.hypot(L.x-S,L.y+E);L.z>-1&&L.z<1&&T<b&&(b=T,d=P.mesh)}),d},hp=function(){if(a.dragging||a.mode!=="GALAXY")return!1;let d=Ih();return d?(a.focusTarget===d&&(a.focusTarget=null),a.dragging=!0,a.dragMesh=d,a.dragStart=performance.now(),a.dragStartX=a.hand.sx,a.dragStartY=a.hand.sy,a.dragMoved=0,!0):!1},sr=function(d){if(!a.dragging)return;a.dragging=!1;let b=a.dragMesh;a.dragMesh=null;let E=performance.now()-a.dragStart<450||a.dragMoved<.12;d&&b&&E?(setMode("FOCUS"),a.focusType=0,a.focusTarget=b,si(),B()):b&&a.mode==="FOCUS"&&setMode("SCATTER")},Uh=function(d,b){let S=document.getElementById("gesture-badge");if(!S)return;let E="未检测到手",P=Pr.movingSlot>=0,_=Pr.poseActive,L=d&&d.fingerHeart||b&&b.fingerHeart,T=a.mode==="GALAXY"&&Ls.active&&performance.now()-Ls.lastMoveAt<260,D=a.mode==="GALAXY"&&!!d!=!!b&&!!(d&&d.open&&d.palmFacing||b&&b.open&&b.palmFacing),k=a.mode==="SCATTER"||a.mode==="HEART"?Is.zone:"";if(P?E="☝ 左右滑动换照片":(a.mode==="FOCUS"||a.mode==="GALAXY")&&_&&(!L||a.mode==="FOCUS")?E="☝ 食指左右滑":T?E="✋ 手心上下左右移画面":D?E="✋ 掌心朝镜头 · 上下左右移画面":k==="out"?E="🤏 五指捏合 · 缩小":k==="in"?E="🖐 五指张开 · 放大":k==="mid"?E="🤏 五指开合缩放":d&&d.fist||b&&b.fist?E="握拳":d&&b&&d.open&&b.open?E="双手张开":L?E="比心 🫰":d&&d.pinchRatio<Ct.pinchStartRatio||b&&b.pinchRatio<Ct.pinchStartRatio?E="捏合":d&&d.open||b&&b.open?E="张手":(d||b)&&(E="手掌"),a.gestureLock&&E!=="未检测到手"){let z=Vn,F="";z&&z.holdCandidate&&z.holdCandidate!==z.lockedMode&&z.holdMs>60&&(F=" "+Math.min(99,Math.round(z.holdMs/Ct.switchHoldMs*100))+"%"),E="🔒 "+E+F}S.innerText!==E&&(S.innerText=E),S.classList.toggle("show",xn==="ready")},Dh=function(d){let b=d.landmarks&&d.landmarks[0],S=d.landmarks&&d.landmarks[1],E=ul(b,0,d.handednesses&&d.handednesses[0]),P=ul(S,1,d.handednesses&&d.handednesses[1]),_=performance.now();Th(Ls,E,P,b,S,_),Ah(Is,E,P,b,S,v.position.z,_);let L=Rh(Pr,E,P,b,S,_);if(Uh(E,P),L&&(L.direction==="NEXT"?focusNextPhoto():focusPrevPhoto())&&(a.gestureNotice=L.direction==="NEXT"?"☝ 已切换到下一张照片":"☝ 已切换到上一张照片",a.gestureNoticeUntil=performance.now()+1500,Na(Vn),B()),!E&&!P){gl(Vn,null,null)==="HANDS_LOST"&&(a.hand.detected=!1,a.hand2.detected=!1,a.hand2.span=0,a.hand2.pinchSpan=0,a.hand.smoothInit=!1,sr(!1),Lh(null));return}a.hand.detected=!0,a.hand2.detected=!!(E&&P);let T=a.dragging?Ct.pinchEndRatio:Ct.pinchStartRatio,D=E&&E.pinchRatio<T?b:P&&P.pinchRatio<T?S:null,k=D||b||S,z=D?D===b?E:P:E||P,F=D?{x:(k[4].x+k[8].x)/2,y:(k[4].y+k[8].y)/2}:k[9];if(a.hand.x=(F.x-.5)*2,a.hand.y=(F.y-.5)*2,a.hand.smoothInit||(a.hand.sx=a.hand.x,a.hand.sy=a.hand.y,a.hand.smoothInit=!0),a.hand.sx+=(a.hand.x-a.hand.sx)*.35,a.hand.sy+=(a.hand.y-a.hand.sy)*.35,a.mode==="HEART"&&!a.dragging&&vi.set(a.hand.sx*10,-a.hand.sy*6,0),a.dragging){let oe=a.hand.sx-a.dragStartX,Ee=a.hand.sy-a.dragStartY;a.dragMoved=Math.max(a.dragMoved,Math.hypot(oe,Ee))}let re=a.mode==="FOCUS"&&Pr.poseActive||a.mode==="GALAXY"&&(Pr.movingSlot>=0||!!(L&&L.direction));if(re){let oe=Vn.lockedMode||a.gestureLock;Na(Vn),Vn.lockedMode=oe}let Y=re?null:gl(Vn,E,P);if(window.__GESTURE_TRACE&&((window.__GESTURE_TRACE_LOG||(window.__GESTURE_TRACE_LOG=[])).push([Math.round(performance.now()),Y||"-",E?[+E.average.toFixed(2),E.fist?1:0,E.open?1:0,E.fingerHeart?1:0]:null,P?[+P.average.toFixed(2),P.fist?1:0,P.open?1:0,P.fingerHeart?1:0]:null,Vn.fistFrames,Vn.openFrames,Math.round(Vn.holdMs),Vn.lostFrames,a.mode,a.gestureLock]),window.__GESTURE_TRACE_LOG.length>240&&window.__GESTURE_TRACE_LOG.shift()),Y==="HANDS_LOST"?sr(!1):Y==="TREE"?(sr(!1),a.mode!=="TREE"&&setMode("TREE",!0),a.lastSwitch=_,B()):Y==="SCATTER"?(sr(!1),a.mode!=="SCATTER"&&setMode("SCATTER",!0),a.lastSwitch=_,B()):Y==="HEART"?(sr(!1),a.mode!=="HEART"&&setMode("HEART",!0),a.lastSwitch=_,B()):Y==="GALAXY"?(sr(!1),a.mode!=="GALAXY"&&setMode("GALAXY",!0),a.lastSwitch=_,B()):Y==="PINCH_START"?bh(E,P)&&hp():Y==="PINCH_END"&&a.dragging&&sr(!0),E&&P&&(a.mode==="GALAXY"||a.mode==="HEART")){let oe=Math.abs(b[0].x-S[0].x),Ee=E.pinchRatio<.58,Se=P.pinchRatio<.58,we=a.mode==="HEART"&&tt?20:16,Le=a.mode==="HEART"?tt?88:90:tt?88:80;if(Ee&&Se){a.hand2.span=0;let Fe={x:(b[4].x+b[8].x)/2,y:(b[4].y+b[8].y)/2},$e={x:(S[4].x+S[8].x)/2,y:(S[4].y+S[8].y)/2},Ne=Math.hypot(Fe.x-$e.x,Fe.y-$e.y);a.hand2.pinchSpan>0&&(a.camZ=Math.max(we,Math.min(Le,(a.camZ!=null?a.camZ:v.position.z)-(Ne-a.hand2.pinchSpan)*60))),a.hand2.pinchSpan=Ne}else if(a.mode==="GALAXY"&&E.open&&P.open){if(a.hand2.pinchSpan=0,a.hand2.span>0){let Fe=oe-a.hand2.span;a.camZ=Math.max(we,Math.min(Le,(a.camZ!=null?a.camZ:v.position.z)-Fe*52))}a.hand2.span=oe}else a.hand2.pinchSpan=0,a.hand2.span=0}else a.hand2.span=0,a.hand2.pinchSpan=0;Lh(k,z)},Nh=function(){requestAnimationFrame(Nh);let d=Math.min(ne.getDelta(),.05);if(he){el();return}let b=ne.getElapsedTime();if(bs(),el(),Ln(b,d),Ue&&j){Ue.getByteFrequencyData(Ge);let T=0;for(let k=2;k<14;k++)T+=Ge[k];let D=Math.min(1,T/12/150);Ke+=(D-Ke)*Math.min(1,d*6)}else Ke+=(0-Ke)*Math.min(1,d*2.5);if(X&&a.mode==="TREE"){X.visible=!0;for(let T=0;T<r.snow.count;T++){X.getMatrixAt(T,G.matrix),G.matrix.decompose(G.position,G.quaternion,G.scale);let D=J[T];G.position.y-=D.vy*r.snow.speed*d,G.position.x+=Math.sin(b*.5+T)*2.5*d,G.position.z+=Math.cos(b*.3+T)*1.5*d,G.rotation.x+=D.rx*d,G.rotation.y+=D.ry*d,G.rotation.z+=D.rz*d,G.position.y<-25&&(G.position.y=40,G.position.x=(Math.random()-.5)*r.snow.range,G.position.z=(Math.random()-.5)*r.snow.range),G.updateMatrix(),X.setMatrixAt(T,G.matrix)}X.instanceMatrix.needsUpdate=!0}else X&&(X.visible=!1);if(s.x!==0||s.y!==0){let T=r.interaction.rotationSpeed*2;a.rotation.x+=s.x*T*d,a.rotation.y+=s.y*T*d}else if(a.mode==="SCATTER"&&a.hand.detected&&!a.dragging&&!Is.active){let D=r.interaction.rotationSpeed;a.hand.x>.3?a.rotation.y-=D*d*(a.hand.x-.3):a.hand.x<-.3&&(a.rotation.y-=D*d*(a.hand.x+.3)),a.hand.y<-.3?a.rotation.x+=D*d*(-a.hand.y-.3):a.hand.y>.3&&(a.rotation.x-=D*d*(a.hand.y-.3))}else a.mode==="TREE"?(a.rotation.y+=.3*d,a.rotation.x+=(0-a.rotation.x)*2*d):a.mode==="GALAXY"?a.rotation.y+=.06*d:a.rotation.y+=.1*d;a.mode==="HEART"&&ai.lerp(vi,1-Math.exp(-4*d));let S=a.mode==="TREE"?"tree":a.mode==="HEART"?"heart":"glow";window.__particleBlendMode!==S&&(window.__particleBlendMode=S,Z.forEach(T=>{if(T.isDust)return;let D=T.mesh.material,k=S!=="glow";D.blending=k?ba:ft,D.opacity=k?T.baseOpacity*(S==="heart"?.9:.96):T.baseOpacity,D.needsUpdate=!0}));let E=tt?68:48,P=E;a.mode==="GALAXY"&&(P=E*.62),a.camZ!=null&&(P=a.camZ),v.position.z+=(P-v.position.z)*(1-Math.exp(-2.4*d));let _=Number.isFinite(a.camX)?a.camX:0;v.position.x+=(_-v.position.x)*(1-Math.exp(-3.2*d));let L=(tt?1:2)+(Number.isFinite(a.camY)?a.camY:0);v.position.y+=(L-v.position.y)*(1-Math.exp(-3.2*d)),R.rotation.y=a.rotation.y,R.rotation.x=a.rotation.x,R.updateMatrixWorld(!0),v.updateMatrixWorld(),R.getWorldQuaternion(qe).invert(),We.copy(qe).multiply(v.quaternion),ie=rn.lerp(ie,a.mode==="TREE"?1:0,1-Math.exp(-5*d)),ee.forEach(T=>{T.visible=ie>.01,T.material.opacity=T.userData.baseOpacity*ie*(1+Ke*.25),T.userData.bough&&(T.rotation.z=T.userData.baseTilt+Math.sin(b*1.45+T.userData.phase)*.01+Ke*(.022*Math.sin(b*3.1+T.userData.phase)+.01))}),pe.forEach(T=>{T.visible=ie>.01&&He.ground>.01,T.material&&(T.material.opacity=T.userData.baseOpacity*ie*He.ground),T.userData.spin&&(T.rotation.y=b*T.userData.spin)}),fe&&(fe.visible=ie>.01&&He.heart>.01,fe.scale.setScalar(ie*He.heart*(1+.05*Math.sin(b*2.2)))),ge.forEach(T=>{let D=T.userData,k=ie>.01&&He.heart>.01;T.visible=k,k&&(T.material.opacity=D.baseOpacity*ie*He.heart*(.92+.08*Math.sin(b*1.8+D.phase)),T.position.y=D.baseY+Math.sin(b*1.15+D.phase)*.07,T.material.rotation=D.baseRotation+Math.sin(b*.75+D.phase)*.045)}),C.forEach(T=>{let D=T.userData,k=ie>.01&&He.heart>.01;if(T.visible=k,!k)return;let z=b*D.speed+D.phase;T.position.set(Math.cos(z)*D.radius,D.height+Math.sin(b*.9+D.tw)*.32,Math.sin(z)*D.radius);let F=.78+.22*Math.sin(b*2.6+D.tw)+Ke*.3;T.scale.set(D.baseScale*F,D.baseScale*F,1),T.material.opacity=.9*ie*He.heart*(.72+.28*Math.sin(b*3.1+D.tw*2))}),$&&($.visible=ie>.01,$.scale.setScalar(1.05*ie)),A.forEach(T=>T.update(d,a.mode,a.focusTarget)),Z.forEach(T=>{T.mesh.instanceMatrix.needsUpdate=!0,T.mesh.material.opacity=T.baseOpacity*(T.isDust?He.dust:1)*(a.mode==="TREE"&&!T.isDust?1.06:a.mode==="HEART"&&!T.isDust?.9:1)}),cp(),w.render()};window.__TREE_APP_BOOTED__=!0;let i=null,e=null,t="GrandTreeDB_v17_Clean",n=null,r={colors:{bg:1917756,champagneGold:16767114,deepGreen:2315582,accentRed:13189941},particles:{count:52e3,dustCount:2200,treeHeight:25.5,treeRadius:13},snow:{count:420,range:68,speed:2.6,sizeBase:.05,sizeVar:.11},camera:{z:46},interaction:{rotationSpeed:1.4,grabRadius:.25}},a={mode:"TREE",focusTarget:null,focusType:0,hand:{detected:!1,x:0,y:0,sx:0,sy:0,smoothInit:!1},hand2:{detected:!1,span:0,pinchSpan:0},rotation:{x:0,y:0},uiVisible:!0,cameraVisible:!0,dragging:!1,dragMesh:null,dragStart:0,dragStartX:0,dragStartY:0,dragMoved:0,camX:0,camY:0,camZ:null,lastSwitch:0,gestureLock:null,gestureNotice:"",gestureNoticeUntil:0},s={x:0,y:0},o={style1:{font:"'Ma Shan Zheng', 'STKaiti', 'KaiTi', cursive",spacing:"4px",shadow:"2px 2px 8px rgba(180,50,50,0.8)",transform:"none"},style2:{font:"'Cinzel', 'Times New Roman', serif",spacing:"6px",shadow:"0 0 20px rgba(255,215,0,0.5)",transform:"none"},style3:{font:"'Great Vibes', 'Snell Roundhand', cursive",spacing:"1px",shadow:"0 0 15px rgba(255,200,255,0.7)",transform:"none"},style4:{font:"'Monoton', 'Impact', cursive",spacing:"1px",shadow:"0 0 10px #fff",transform:"none"},style5:{font:"'Abril Fatface', 'Georgia', serif",spacing:"0px",shadow:"0 5px 15px rgba(0,0,0,0.8)",transform:"none"}},l,x,v,g,w,R,A=[],O=new Qt,X,G=new Yt,J=[],ne=new xa,H,K,te,ye,Ce,ue,de,me,Q,le,Pe,N,U,W,ae,V,se=new Audio;se.loop=!0;let j=!1,Z=[],ee=[],pe=[],ge=[],C=[],fe,$,ie=1,xe=null,Ie=null,Ue=null,Ge=null,Ke=0,We=new zn,qe=new zn,lt=new I,Zt=new I,Qe=new I,Et=new I,mt=new I,Er=new I,ai=new I,vi=new I,An=new I,fn=new I,He={active:!1,start:0,tree:1,ribbon:1,heart:1,ground:1,dust:1,photos:1,codeLines:[],codeTyped:-1,line1:"",line2:"",line2Opacity:.88},he=!1,Ni=!1;window.focusPhotoById=d=>{let b=A.find(S=>S.type==="PHOTO"&&String(S.photoId)===String(d));return b?(setMode("FOCUS"),a.focusType=0,a.focusTarget=b.mesh,si(),B(),!0):!1},window.focusNextPhoto=()=>{let d=A.filter(S=>S.type==="PHOTO");if(!d.length)return!1;let b=d.findIndex(S=>S.mesh===a.focusTarget);return focusPhotoById(d[(b+1)%d.length].photoId)},window.focusPrevPhoto=()=>{let d=A.filter(E=>E.type==="PHOTO");if(!d.length)return!1;let b=d.findIndex(E=>E.mesh===a.focusTarget),S=b<0?d.length-1:(b-1+d.length)%d.length;return focusPhotoById(d[S].photoId)};async function _s(){n&&(document.body.classList.add("exported-mode"),r=n.config,setTimeout(()=>nr(n.text.fontKey,n.text.line1,n.text.line2,n.text.size,n.text.color),100)),er(),ce(),ve(),Te(),ze(),Ht(),lp(),At(),Oi(),In(),Pa(),_e(),setupEvents(),he=!1,Nh(),he=!!Zu({isMobile:tt,onFinish:oi,onReveal:oi,getSkeleton:Ss});let d=document.getElementById("loader");d&&(d.style.opacity=0,setTimeout(()=>d.remove(),500));try{await c(),n||Tr();let b=await p();b?.length>0&&(O.clear(),A=A.filter(E=>E.type!=="PHOTO"),b.forEach(E=>Ar(E.data,E.id)));let S=await M();S&&(se.src=URL.createObjectURL(S),n&&document.body.addEventListener("click",()=>{j||toggleMusicPlay()},{once:!0}),_i(!1))}catch(b){console.warn(b)}tt?Ia():he||(Ni=!0,setTimeout(()=>{Rn==="idle"&&Ps()},700)),Ms(),setMode("TREE"),xs()}window.toggleUI=()=>{a.uiVisible=!a.uiVisible,document.getElementById("left-sidebar").classList.toggle("panel-hidden",!a.uiVisible),document.querySelector(".bottom-left-panel").classList.toggle("panel-hidden",!a.uiVisible),document.getElementById("toggle-ui-btn").textContent=a.uiVisible?"⚙ 收起设置":"⚙ 设置",document.getElementById("dock-settings").classList.toggle("active",a.uiVisible)},window.toggleCameraDisplay=()=>{a.cameraVisible=!a.cameraVisible,document.getElementById("webcam-wrapper").classList.toggle("camera-hidden",!a.cameraVisible)},window.toggleFullScreen=()=>{document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen()},window.finishCyberIntro=yi,window.updateTextConfig=()=>{let d=document.getElementById("font-select").value,b=document.getElementById("input-line1").value,S=document.getElementById("input-line2").value,E=document.getElementById("slider-fontsize").value,P=document.getElementById("color-picker").value;localStorage.setItem("v16_text_config",JSON.stringify({fontKey:d,line1:b,line2:S,size:E,color:P})),nr(d,b,S,E,P)},window.toggleMusicPlay=()=>{if(!se.src)return alert("请先上传音乐");j?(se.pause(),j=!1):(ir(),se.play(),j=!0),_i(j)},window.replayMusic=()=>{se.src&&(ir(),se.currentTime=0,se.play(),j=!0,_i(!0))},window.updateVolume=d=>{se.volume=d/100},window.updateRotationSpeed=d=>{r.interaction.rotationSpeed=parseFloat(d)},window.setMode=function(d,b=!1){if(He.active&&yi(),!b){a.gestureLock=null,a.gestureNotice="",a.gestureNoticeUntil=0;let E=window.__treeDebug&&window.__treeDebug.gestureState;E&&(E.lockedMode=null,Na(E))}let S=a.mode;a.mode=d,a.focusTarget=null,a.camX=0,a.camY=0,a.camZ=null,a.hand2.span=0,a.hand2.pinchSpan=0,a.dragging=!1,a.dragMesh=null,d==="HEART"&&(ai.set(0,0,0),vi.set(0,0,0),S!=="HEART"&&(a.rotation.x=0,a.rotation.y=0)),document.getElementById("dock-tree")?.classList.toggle("active",d==="TREE"),document.getElementById("dock-scatter")?.classList.toggle("active",d==="SCATTER"),document.getElementById("dock-heart")?.classList.toggle("active",d==="HEART"),document.getElementById("dock-galaxy")?.classList.toggle("active",d==="GALAXY"),document.getElementById("dock-photo")?.classList.toggle("active",d==="FOCUS"),si(),B()},window.triggerPhotoGrab=()=>{He.active&&yi(),a.focusType=Math.floor(Math.random()*4);let d=Ih();return d?(setMode("FOCUS"),a.focusTarget=d,si(),!0):!1},window.startRotate=d=>{d==="up"&&(s.x=-1),d==="down"&&(s.x=1),d==="left"&&(s.y=-1),d==="right"&&(s.y=1)},window.stopRotate=()=>{s={x:0,y:0}},window.resetRotation=()=>{a.rotation={x:0,y:0},a.mode!=="TREE"&&setMode("TREE")},window.setupEvents=function(){window.addEventListener("resize",()=>{v.aspect=window.innerWidth/window.innerHeight,v.updateProjectionMatrix(),g.setSize(window.innerWidth,window.innerHeight),w.setSize(window.innerWidth,window.innerHeight)}),document.getElementById("file-input").addEventListener("change",d=>{let b=d.target.files;b.length&&Array.from(b).forEach(S=>{let E=new FileReader;E.onload=P=>{let _=P.target.result,L=h(_);Ar(_,L)},E.readAsDataURL(S)})}),document.getElementById("music-input").addEventListener("change",d=>{let b=d.target.files[0];b&&(y(b),se.src=URL.createObjectURL(b),ir(),se.play().then(()=>{j=!0,_i(!0)}).catch(console.error))}),window.addEventListener("keydown",d=>{if(d.target.tagName==="INPUT"||d.target.tagName==="TEXTAREA"||d.target.tagName==="SELECT")return;let b=d.key.toLowerCase(),S=d.code;b==="h"&&window.toggleUI(),S==="Space"&&(d.preventDefault(),setMode("TREE")),b==="z"&&setMode("SCATTER"),b==="x"&&triggerPhotoGrab(),b==="c"&&setMode("HEART"),b==="v"&&setMode("GALAXY"),S==="ArrowUp"&&(s.x=-1),S==="ArrowDown"&&(s.x=1),S==="ArrowLeft"&&(s.y=-1),S==="ArrowRight"&&(s.y=1)}),window.addEventListener("keyup",d=>{let b=d.code;["ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(b)&&(s={x:0,y:0})})},window.updateSnowSettings=()=>{r.snow.sizeBase=parseFloat(document.getElementById("slider-snow-size").value),r.snow.count=parseInt(document.getElementById("slider-snow-count").value),In()},window.updateSnowSpeed=d=>{r.snow.speed=parseFloat(d)};class li{constructor(b,S,E=!1){this.mesh=b,this.type=S,this.isDust=E,this.posTree=new I,this.posScatter=new I,this.posHeart=new I,this.posGalaxy=new I,this.baseScale=b.scale.x,this.photoId=null,this.batch=null,this.instanceIndex=-1,this.seed=Math.random(),this.twinkle=Math.random()*Math.PI*2;let P=S==="PHOTO"?.3:2;this.spinSpeed=new I((Math.random()-.5)*P,(Math.random()-.5)*P,(Math.random()-.5)*P),this.calcPos()}calcPos(){let b=r.particles.treeHeight;if(this.type==="PHOTO"){let E=A.filter(T=>T.type==="PHOTO").length,P=.12+E%8*.108,_=E*2.399+.58,L=r.particles.treeRadius*Math.pow(1-P,.82)+.95;this.posTree.set(Math.cos(_)*L,(P-.5)*b,Math.sin(_)*L)}else{let P=Array.from({length:9},(Ne,Ve)=>Math.pow(.12+.88*(1-Ve/8),1.3)),_=P.reduce((Ne,Ve)=>Ne+Ve,0),L=this.seed*_,T=0;for(;T<8&&(L-=P[T])>0;)T++;let D=T/8,k=-b/2+3.8+D*(b-4.5),z=4-D*1.1,F=Math.random()<.36;this.isRim=F;let re=Math.random()*Math.PI*2,Y=r.particles.treeRadius*Math.pow(1-D,.86)+.18,oe=.86+.13*Math.sin(re*6+T*1.7)+.075*Math.sin(re*11-T),Ee=Math.random()<.62,Se=F?.88+Math.random()*.16:Ee?.7+Math.random()*.28:Math.sqrt(Math.random())*.74,we=Y*Se*oe,Le=(Math.sin(re*6+T*1.7)*.3+Math.sin(re*11-T)*.13)*Se,Fe=F?Math.abs(Math.sin(re*6+T*1.7))*z*.14:0,$e=F?k-z*(.94+Math.random()*.13)+Le-Fe:k-z*Se*(.82+Math.random()*.18)+Le+(Math.random()-.5)*.1;if(this.posTree.set(Math.cos(re)*we,$e,Math.sin(re)*we),!F&&Math.random()<.24){let Ne=Math.pow(Math.random(),1.35),Ve=Math.random()*Math.PI*2,Me=r.particles.treeRadius*Math.pow(1-Ne,.86)*Math.sqrt(Math.random())*.82;this.posTree.set(Math.cos(Ve)*Me,-b/2+Ne*b,Math.sin(Ve)*Me)}}let S=Math.random()*Math.PI*2;if(this.isDust){let E=24+Math.random()*38;this.posScatter.set(Math.cos(S)*E,Math.sin(S)*E*.68,-12-Math.random()*48)}else{let E=9+Math.random()*13,P=Math.acos(2*Math.random()-1);this.posScatter.set(E*Math.sin(P)*Math.cos(S),E*Math.sin(P)*Math.sin(S),E*Math.cos(P))}if(this.type==="PHOTO"){let P=A.filter(L=>L.type==="PHOTO").length*2.4+.6,_=r.particles.treeRadius*1.55+2.2;this.posHeart.set(Math.cos(P)*_,Math.sin(P*1.3)*3.2+1.6,Math.sin(P)*_)}else{let E=r.particles.treeHeight/3.35,P=(Y,oe,Ee)=>{let Se=Y*Y+2.25*Ee*Ee+oe*oe-1;return Se*Se*Se-Y*Y*oe*oe*oe-.1125*Ee*Ee*oe*oe*oe},_=0,L=0,T=0,D=0;do _=Math.random()*2-1,L=Math.random()*2-1,T=Math.random()*2-1,D=_*_+L*L+T*T;while(D>1||D<1e-6);let k=1/Math.sqrt(D);_*=k,L*=k,T*=k;let z=.02,F=2;for(let Y=0;Y<16;Y++){let oe=(z+F)*.5;P(_*oe,L*oe,T*oe)<=0?z=oe:F=oe}let re=z*(.86+.14*Math.pow(Math.random(),.6));this.posHeart.set(_*re*E,L*re*E+2.2,T*re*E)}{let E=Math.random()*Math.PI*2;if(this.isDust){let P=30+Math.random()*46;this.posGalaxy.set(Math.cos(E)*P,(Math.random()-.5)*24,Math.sin(E)*P*.6-8)}else if(this.type==="PHOTO"){let P=19+Math.random()*22;this.posGalaxy.set(Math.cos(E)*P,(Math.random()-.5)*15,Math.sin(E)*P*.72-4)}else{let P=15+Math.pow(Math.random(),.72)*42;this.posGalaxy.set(Math.cos(E)*P,(Math.random()-.5)*11+Math.sin(E*3)*1.8,Math.sin(E)*P*.8-6)}}}update(b,S,E){let P=a.dragMesh===this.mesh,_=!P&&S==="FOCUS"&&this.mesh===E,L=1,T=this.posTree;if(this.isDust?T=S==="GALAXY"?this.posGalaxy:this.posScatter:P?(Qe.set(a.hand.sx,-a.hand.sy,.5).unproject(v).sub(v.position).normalize(),Et.copy(v.position).addScaledVector(Qe,tt?16:21),T=R.worldToLocal(Et)):S==="HEART"?T=An.copy(this.posHeart).add(ai):S==="GALAXY"?T=this.posGalaxy:(S==="SCATTER"||S==="FOCUS"&&!_)&&(T=this.posScatter),_&&(lt.set(0,.4,-13.5),v.localToWorld(lt),T=R.worldToLocal(lt)),S==="TREE"&&!He.active&&!this.isDust&&this.type!=="PHOTO"&&!P){let z=r.particles.treeHeight,F=rn.clamp((this.posTree.y+z/2)/z,0,1),re=ne.elapsedTime,Y=(.05+Ke*.5)*(.25+F*.75);fn.set(this.posTree.x+Math.sin(re*2.1+this.twinkle*4+F*3)*Y,this.posTree.y+Math.sin(re*1.6+this.twinkle*2.6)*Y*.35,this.posTree.z+Math.cos(re*1.7+this.twinkle*3+F*2.2)*Y*.7),T=fn}if(He.active&&S==="TREE"&&!this.isDust&&this.type!=="PHOTO"){let z=r.particles.treeHeight,F=rn.clamp((this.posTree.y+z/2)/z,0,1),re=-z/2-.95;L=dn(F,F+.12,He.tree*1.12),Zt.set(this.posTree.x*L,re+(this.posTree.y-re)*L,this.posTree.z*L),T=Zt}if(this.type==="PHOTO"&&!P&&!_&&(S==="SCATTER"||S==="GALAXY"||S==="HEART")){let z=ne.elapsedTime,F=S==="GALAXY"?1.6:1;mt.set(Math.sin(z*.4*F+this.twinkle*3)*.95*F,Math.cos(z*.33*F+this.twinkle*2)*.75*F,Math.sin(z*.29*F+this.twinkle)*.6*F),T=Er.copy(T).add(mt)}let D=1-Math.exp(-(_?8:P?11:4.2)*b);this.mesh.position.lerp(T,D);let k=this.baseScale;this.isDust?k=this.baseScale*(.78+.3*Math.sin(ne.elapsedTime*2.4+this.twinkle)):this.type==="PHOTO"?(this.mesh.userData.circle.visible=!_,this.mesh.userData.focus.visible=_,this.mesh.lookAt(v.position),this.mesh.rotateZ((this.mesh.userData.tilt||0)*(_?.3:1)),_?(k=tt?1.42:1.95,this.mesh.rotateZ(Math.sin(ne.elapsedTime*.7)*.012)):P?(k=this.baseScale*1.28,this.mesh.rotateZ(Math.sin(ne.elapsedTime*1.6)*.05)):S==="SCATTER"?k=this.baseScale*1.28:S==="GALAXY"?k=this.baseScale*1.18:S==="HEART"?k=this.baseScale*1.06:S==="FOCUS"?k=this.baseScale*.62:k=this.baseScale*(1+.035*Math.sin(ne.elapsedTime*1.4+this.twinkle))):(this.mesh.quaternion.copy(We),k=this.baseScale*(.86+.22*Math.sin(ne.elapsedTime*3+this.twinkle)),S==="TREE"&&(k*=1+Ke*.22*Math.sin(ne.elapsedTime*3.2+this.twinkle*2)),S==="FOCUS"?k*=.6:S==="GALAXY"&&(k*=1.15)),He.active&&S==="TREE"&&(this.type==="PHOTO"?k*=He.photos:this.isDust||(k*=L)),this.mesh.scale.setScalar(rn.lerp(this.mesh.scale.x,k,1-Math.exp(-7*b))),this.batch&&(this.mesh.updateMatrix(),this.batch.mesh.setMatrixAt(this.instanceIndex,this.mesh.matrix))}}window.applyParticleSettings=()=>{ol(),r.particles.count=parseInt(document.getElementById("slider-tree").value),r.particles.dustCount=parseInt(document.getElementById("slider-dust").value),At(),Oi(),In()};let Rn="idle",xn="idle",Ts="",Mi=null,Rr=!1;async function gn(){if(Rr)return!1;if(!navigator.mediaDevices||!navigator.mediaDevices.getUserMedia)return ct("no-device"),!1;Rr=!0;try{Mi&&(Mi.getTracks().forEach(S=>{try{S.stop()}catch{}}),Mi=null),ct("requesting");let d=await navigator.mediaDevices.getUserMedia({video:{facingMode:"user",width:{ideal:640},height:{ideal:480},frameRate:{ideal:30}},audio:!1});Mi=d,K=document.getElementById("webcam-video"),K.srcObject=d,await K.play().catch(()=>{}),$u();let b=d.getVideoTracks()[0];return b&&b.addEventListener("ended",()=>ct("ended")),ct("live"),!0}catch(d){let b=d&&d.name||"";return b==="NotAllowedError"||b==="SecurityError"||b==="PermissionDeniedError"?ct("denied","在地址栏摄像头图标里允许"):b==="NotReadableError"||b==="TrackStartError"||b==="AbortError"?(ct("busy","关掉其他占用摄像头的标签页"),setTimeout(()=>{Rn==="busy"&&gn()},4e3)):b==="NotFoundError"||b==="DevicesNotFoundError"||b==="OverconstrainedError"?ct("no-device"):ct("error",b||String(d)),console.warn("camera unavailable",d),!1}finally{Rr=!1}}let ci="grand_tree_gesture_loader_v177",As=[{key:"jsdelivr",label:"jsDelivr",url:"https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.3/vision_bundle.mjs"},{key:"gcore",label:"Gcore",url:"https://gcore.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.3/vision_bundle.mjs"},{key:"local",label:"本站",url:"./vendor/tasks-vision/vision_bundle.mjs"},{key:"unpkg",label:"unpkg",url:"https://unpkg.com/@mediapipe/tasks-vision@0.10.3/vision_bundle.mjs"}],rr=[{key:"jsdelivr",label:"jsDelivr",url:"https://cdn.jsdelivr.net/gh/130-wei/christmas-tree-v17.6@main/vendor/hand_model.task"},{key:"gcore",label:"Gcore",url:"https://gcore.jsdelivr.net/gh/130-wei/christmas-tree-v17.6@main/vendor/hand_model.task"},{key:"local",label:"本站",url:"./vendor/hand_model.task"},{key:"storage",label:"Google",url:"https://storage.googleapis.com/mediapipe-models/hand_landmarker/hand_landmarker/float16/1/hand_landmarker.task"}],Cr=[{key:"jsdelivr",label:"jsDelivr",base:"https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.3/wasm"},{key:"gcore",label:"Gcore",base:"https://gcore.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.3/wasm"},{key:"local",label:"本站",base:new URL("./vendor/tasks-vision/wasm",location.href).href},{key:"unpkg",label:"unpkg",base:"https://unpkg.com/@mediapipe/tasks-vision@0.10.3/wasm"},{key:"local_fresh",label:"本站刷新",base:new URL("./vendor/tasks-vision/wasm",location.href).href,bust:"1777"}],Jt=null,Dn=null,xi="",Gn=0;async function Rs(d,b,S){let E=new AbortController,P=null,_=()=>{P&&clearTimeout(P),P=setTimeout(()=>E.abort(),b||8e3)};_();try{let L=await fetch(d,{cache:"force-cache",signal:E.signal});if(!L.ok)throw new Error("HTTP "+L.status);if(L.body&&L.body.getReader){let D=L.body.getReader(),k=[],z=0,F=Number(L.headers.get("content-length"))||7819105,re=S?"（"+S+"）":"",Y=-1;for(;;){_();let Se=await D.read();if(Se.done)break;k.push(Se.value),z+=Se.value.length;let we=Math.min(99,Math.round(z/F*100));Gn=we,(we===99||we-Y>=3)&&(Y=we,Fi("下载手部模型"+re+" "+we+"%"))}if(z<1e6)throw new Error("模型文件不完整");let oe=new Uint8Array(z),Ee=0;for(let Se of k)oe.set(Se,Ee),Ee+=Se.length;return oe}let T=new Uint8Array(await L.arrayBuffer());if(T.length<1e6)throw new Error("模型文件不完整");return T}catch(L){throw L&&L.name==="AbortError"?new Error("下载超时"+(S?"（"+S+"）":"")):L}finally{P&&clearTimeout(P)}}async function gh(d,b){let S=new AbortController,E=null,P=()=>{E&&clearTimeout(E),E=setTimeout(()=>S.abort(),7e3)};P();try{let _=await fetch(d,{cache:"force-cache",signal:S.signal});if(!_.ok)return!1;let L=_.body&&_.body.getReader?_.body.getReader():null;if(!L)return!0;let T=Number(_.headers.get("content-length"))||0,D=0,k=-1;for(;;){P();let z=await L.read();if(z.done)break;if(D+=z.value.length,b&&T>0){let F=Math.min(99,Math.round(D/T*100));(F-k>=2||F===99)&&(k=F,b(F))}}return!0}catch{return!1}finally{E&&clearTimeout(E)}}async function Qu(d,b){try{let E=await i.isSimdSupported()?"wasm_internal":"wasm_nosimd_internal";await Promise.all([gh(d.base+"/vision_"+E+".js"),gh(d.base+"/vision_"+E+".wasm",b)])}catch{}}async function ll(){if(H)return H;if(Dn)return Dn;Cs("loading"),Dn=(async()=>{let d=null,b=bn();if(!e){let P=!1;for(let _ of Bi(As,"bundle",b))try{Fi("加载识别组件（"+_.label+"）");let L=await Ua(import(_.url),15e3,"识别组件加载");if(!L.FilesetResolver||!L.HandLandmarker)throw new Error("识别组件内容异常");i=L.FilesetResolver,e=L.HandLandmarker,vn({bundle:_.key}),P=!0;break}catch(L){d=L,console.warn("vision bundle failed:",_.key,L)}if(!P)throw d||new Error("识别组件加载失败")}if(!Jt){let P=Bi(rr,"model",b),_=Bi(Cr,"wasm",b),L=!1,T=!1,D=0,k=Qu(_[0],F=>{D=F,L&&F<99&&Fi("预载识别引擎（"+_[0].label+"） "+F+"%")}).then(()=>{T=!0}),z=null;for(let F of P)try{if(Fi("下载手部模型（"+F.label+"）"),z=await Rs(F.url,8e3,F.label),z){vn({model:F.key});break}}catch(re){d=re,console.warn("hand model source failed:",F.key,re)}if(!z)throw k.catch(()=>{}),d||new Error("手部模型下载失败");L=!0,!T&&D<99&&Fi("预载识别引擎（"+_[0].label+"） "+D+"%"),await k,Jt=z}Fi("启动识别引擎");let S=P=>({baseOptions:{modelAssetBuffer:Jt.slice(),delegate:P},runningMode:"VIDEO",numHands:2,minHandDetectionConfidence:.5,minHandPresenceConfidence:.5,minTrackingConfidence:.5}),E=Bi(Cr,"wasm",bn());for(let P of E)try{Fi("启动 GPU 识别引擎（"+P.label+"）");let _=await i.forVisionTasks(P.base);if(P.bust){let T="?v="+P.bust;_.wasmLoaderPath+=T,_.wasmBinaryPath+=T}let L=null;try{L=await Ua(e.createFromOptions(_,S("GPU")),9e3,"GPU 识别引擎")}catch(T){console.warn("GPU delegate failed/timeout, retry CPU:",P.key,T),Fi("切换 CPU 识别引擎（"+P.label+"）"),L=await Ua(e.createFromOptions(_,S("CPU")),12e3,"CPU 识别引擎")}return H=L,vn({wasm:P.key}),Cs("ready"),xi="",H}catch(_){d=_,console.warn("hand model load failed on:",P.key,_)}throw Cs("error",String(d&&d.message||d||"unknown")),d||new Error("hand model failed")})();try{return await Dn}finally{Dn=null,xi="",B()}}async function Ps(){if(!(!await gn()&&Rn!=="live"))try{await ll(),Da()}catch(b){console.warn("hand model failed",b)}}(function(){let b=document.getElementById("cam-retry");b&&b.addEventListener("click",async()=>{if(Rn!=="live"&&await gn(),!H)try{await ll(),Da()}catch{}})})(),(function(){let b=document.getElementById("gesture-start");b&&b.addEventListener("click",async()=>{b.innerText="正在开启…";try{await Ps()}catch(S){console.warn(S)}Ia()})})(),window.addEventListener("pagehide",()=>{Mi&&Mi.getTracks().forEach(d=>{try{d.stop()}catch{}})});let vh=-1,yh=0,cl=0;async function Da(){if(Da.running)return;Da.running=!0;function d(){if(K&&H&&K.readyState>=2&&K.currentTime!==vh){let b=performance.now();if(b-yh>=(tt?66:33)){yh=b,vh=K.currentTime;try{let S=H.detectForVideo(K,b);cl=0,Dh(S),B(),document.getElementById("cam-status").classList.toggle("active",S.landmarks.length>0)}catch{++cl>=8&&(cl=0,H=null,Cs("error","detect"))}}}requestAnimationFrame(d)}d()}let Ct=Object.freeze({openFinger:.62,foldedFinger:.38,openAverage:.55,pinchStartRatio:.42,pinchEndRatio:.6,fistFrames:4,openFrames:4,pinchFrames:2,pinchReleaseFrames:3,heartFrames:4,galaxyFrames:4,lostFrames:8,switchHoldMs:900,fistIndexMax:.72,palmFacingMin:.22,fivePinchMaxSpread:.42,fivePinchMaxPair:1.05,fivePinchMinReach:1.08,fistMaxReach:1.05,thumbUpMinAngle:138,thumbUpMinReach:.72}),ep=[{tip:8,pip:6,mcp:5},{tip:12,pip:10,mcp:9},{tip:16,pip:14,mcp:13},{tip:20,pip:18,mcp:17}],hl=[null,null],dl=d=>d<0?0:d>1?1:d,qn=Object.freeze({otherFolded:.52,notPinching:.62,startDistance:.06,triggerDistance:.16,maxDurationMs:560,horizontalRatio:1.6,gapResetMs:220,cooldownMs:300}),Pr=pl(),hi=Object.freeze({startDelta:.008,maxStep:.22,gain:14,maxOffset:6.5}),Ls=Sh(),zi=Object.freeze({pinchSpread:.3,openSpread:.52,minZ:24,maxZ:90,smooth:.5}),Is=wh(),ap={TREE:"圣诞树",SCATTER:"星云",HEART:"爱心",GALAXY:"星河"},Vn=Mh();window.__treeDebug={analyzeHand:ul,processGestures:Dh,advanceGesture:gl,createGestureState:Mh,resetGestureState:Na,refreshHint:B,updateGestureBadge:Uh,GESTURE_TUNING:Ct,PHOTO_SWIPE_TUNING:qn,GALAXY_PAN_TUNING:hi,SCATTER_PINCH_ZOOM_TUNING:zi,STATE:a,getMusicBeat:()=>Ke,gestureState:Vn,photoSwipeState:Pr,galaxyPanState:Ls,scatterPinchZoomState:Is,createPhotoSwipeState:pl,resetPhotoSwipeState:np,updatePhotoSwipe:Rh,createGalaxyPanState:Sh,resetGalaxyPanState:Eh,updateGalaxyPan:Th,isGalaxyPanHand:fl,createScatterPinchZoomState:wh,resetScatterPinchZoomState:ml,updateScatterPinchZoom:Ah,isIndexOnlySwipePose:xh,canPinchGrabPhoto:bh,focusNextPhoto,focusPrevPhoto,heartMoveTarget:vi,HandLandmarker:e,FilesetResolver:i,loadHandModel:ll,startCamera:gn,initMediaPipe:Ps,predictWebcam:Da,get modelState(){return xn},get modelError(){return Ts},get modelBytes(){return Jt},get cameraX(){return v?v.position.x:null},get cameraY(){return v?v.position.y:null},get cameraZ(){return v?v.position.z:null}};let Wn={depth:11,life:1.25,max:48,group:null,traces:[],joints:null,bones:null,beads:null,lastSeen:0,palm:1.2,fingerHeart:!1,ext:[.8,.8,.8,.8]},bi=[[1,2,0,-1],[2,3,0,-1],[3,4,0,-1],[5,6,1,0],[6,7,1,0],[7,8,1,0],[9,10,1,1],[10,11,1,1],[11,12,1,1],[13,14,0,2],[14,15,0,2],[15,16,0,2],[17,18,0,3],[18,19,0,3],[19,20,0,3],[8,4,2,-1]],Oa=4,sp=[4,8,12,16,20],Ch=new I,ar=new I;window.setupEvents=()=>{window.addEventListener("resize",()=>{v.aspect=window.innerWidth/window.innerHeight,v.updateProjectionMatrix(),g.setSize(window.innerWidth,window.innerHeight),w.setSize(window.innerWidth,window.innerHeight)});let d=b=>{if(a.mode!=="GALAXY"&&a.mode!=="HEART")return!1;let S=a.camZ!=null?a.camZ:v.position.z,E=a.mode==="HEART"&&tt?20:16;return a.camZ=Math.max(E,Math.min(tt?88:90,S+b)),!0};window.addEventListener("wheel",b=>{a.mode!=="GALAXY"&&a.mode!=="HEART"||b.target&&b.target.closest&&b.target.closest("#left-sidebar, #photo-panel, #delete-manager")||(b.preventDefault(),d(b.deltaY*.03))},{passive:!1}),window.addEventListener("pointerdown",()=>{He.active&&yi()},{capture:!0}),document.getElementById("file-input").addEventListener("change",b=>{an(b.target.files),b.target.value=""}),document.getElementById("music-input").addEventListener("change",b=>{let S=b.target.files[0];S&&(y(S),se.src=URL.createObjectURL(S),ir(),se.play().then(()=>{j=!0,_i(!0)}).catch(console.error))}),window.addEventListener("keydown",b=>{if(b.target.tagName==="INPUT"||b.target.tagName==="TEXTAREA"||b.target.tagName==="SELECT")return;let S=b.code,E=b.key.toLowerCase();E==="h"&&window.toggleUI(),S==="Space"&&(b.preventDefault(),setMode("TREE")),E==="z"&&setMode("SCATTER"),E==="x"&&triggerPhotoGrab(),E==="c"&&setMode("HEART"),E==="v"&&setMode("GALAXY"),(E==="+"||E==="=")&&d(-5),(E==="-"||E==="_")&&d(5),S==="ArrowUp"&&(s.x=-1),S==="ArrowDown"&&(s.x=1),S==="ArrowLeft"&&(s.y=-1),S==="ArrowRight"&&(s.y=1)}),window.addEventListener("keyup",b=>{let S=b.code;["ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(S)&&(s={x:0,y:0})})},window.openDeleteManager=async()=>{document.getElementById("delete-manager").classList.remove("hidden");let d=document.getElementById("photo-grid");d.innerHTML="";let b=await p();!b||b.length===0?d.innerHTML='<div style="color:#888;">暂无照片</div>':b.forEach(S=>{let E=document.createElement("div");E.className="photo-item";let P=document.createElement("img");P.className="photo-thumb",P.src=S.data;let _=document.createElement("div");_.className="delete-x",_.innerText="X",_.onclick=L=>{L.stopPropagation(),confirmDelete(S.id,E)},E.appendChild(P),E.appendChild(_),d.appendChild(E)})},window.confirmDelete=(d,b)=>{u(d),b.remove();let S=A.find(E=>E.photoId===d);S&&(a.focusTarget===S.mesh&&setMode("TREE"),O.remove(S.mesh),A.splice(A.indexOf(S),1),si())},window.clearAllPhotos=()=>{confirm("确定要清空所有照片吗？")&&(f(),A.filter(d=>d.type==="PHOTO").forEach(d=>O.remove(d.mesh)),A=A.filter(d=>d.type!=="PHOTO"),setMode("TREE"),si(),window.openDeleteManager())},window.closeDeleteManager=()=>{document.getElementById("delete-manager").classList.add("hidden")};let tt=window.matchMedia&&(window.matchMedia("(max-width: 760px)").matches||window.matchMedia("(hover: none) and (pointer: coarse)").matches)||/Android|iPhone|iPad|iPod|HarmonyOS|Mobile/i.test(navigator.userAgent);if(window.IS_MOBILE=tt,tt){r.particles.count=9e3,r.particles.dustCount=1e3,r.snow.count=0;let d=(E,P,_)=>{let L=document.getElementById(E);L&&(_&&(L.max=_),L.value=P)};d("slider-tree",9e3,14e3),d("slider-dust",1e3,3e3),d("slider-snow-count",0,1500);let b=document.getElementById("left-sidebar"),S=document.querySelector(".bottom-left-panel");b&&S&&(b.appendChild(S),b.classList.remove("panel-hidden"),S.classList.remove("panel-hidden")),window.__sheet=function(E){let P=document.getElementById("left-sidebar");if(!P)return;P.style.transition="transform .35s cubic-bezier(.4,0,.2,1)",P.style.transform=E?"none":"translateY(calc(100% + 130px))",P.style.opacity=E?"1":"0",P.style.pointerEvents=E?"auto":"none",window.__sheetOpen=!!E,a.uiVisible=!!E;let _=document.getElementById("mb-settings");_&&(_.style.borderColor=E?"rgba(212,175,55,.95)":"rgba(212,175,55,.35)"),document.getElementById("toggle-ui-btn").textContent=E?"⚙ 收起设置":"⚙ 设置"},window.__sheet(!1),window.toggleUI=function(){window.__sheet(!window.__sheetOpen)},document.querySelectorAll("button.elegant-btn").forEach(E=>{/\((SPACE|Z|X)\)/i.test(E.textContent||"")&&(E.textContent=E.textContent.replace(/\s*\((SPACE|Z|X)\)/gi,"").trim())}),document.addEventListener("dblclick",E=>E.preventDefault(),{passive:!1})}window.toggleFullScreen=function(){let d=document.documentElement,b=d.requestFullscreen||d.webkitRequestFullscreen,S=document.exitFullscreen||document.webkitExitFullscreen;if(document.fullscreenElement||document.webkitFullscreenElement){if(S)try{S.call(document)}catch{}}else{if(!b){window.toggleUI();return}try{let P=b.call(d);P&&P.catch&&P.catch(()=>window.toggleUI())}catch{window.toggleUI()}}},(function(){let b=document.getElementById("canvas-container");if(b){b.style.touchAction="none";let P=new Map,_=0;b.addEventListener("pointerdown",T=>{P.set(T.pointerId,{x:T.clientX,y:T.clientY});try{b.setPointerCapture(T.pointerId)}catch{}}),b.addEventListener("pointermove",T=>{let D=P.get(T.pointerId);if(!D)return;let k=T.clientX-D.x,z=T.clientY-D.y;if(D.x=T.clientX,D.y=T.clientY,P.size===1)a.rotation.y+=k*.006,a.rotation.x=Math.max(-1,Math.min(1,a.rotation.x+z*.004)),s={x:0,y:0};else if(P.size===2){let F=[...P.values()],re=Math.hypot(F[0].x-F[1].x,F[0].y-F[1].y);if(_&&v){let Y=a.mode==="HEART"?20:26;v.position.z=Math.max(Y,Math.min(88,v.position.z-(re-_)*.22)),a.camZ=v.position.z}_=re}},{passive:!0});let L=T=>{P.delete(T.pointerId),P.size<2&&(_=0)};["pointerup","pointercancel","pointerleave"].forEach(T=>b.addEventListener(T,L))}document.querySelectorAll(".dir-btn[onmousedown]").forEach(P=>{let _=(P.getAttribute("onmousedown")||"").match(/startRotate\('(\w+)'\)/);if(!_)return;let L=_[1];P.onmousedown=null,P.onmouseup=null,P.onmouseleave=null,P.addEventListener("pointerdown",T=>{T.preventDefault(),window.startRotate(L)}),["pointerup","pointercancel","pointerleave"].forEach(T=>P.addEventListener(T,()=>window.stopRotate()))});let S=(P,_)=>{let L=document.getElementById(P);L&&L.addEventListener("click",_)};S("mb-tree",()=>window.setMode("TREE")),S("mb-scatter",()=>window.setMode("SCATTER")),S("mb-heart",()=>window.setMode("HEART")),S("mb-galaxy",()=>window.setMode("GALAXY")),S("mb-grab",()=>window.triggerPhotoGrab()),S("mb-cam",()=>window.toggleCameraDisplay()),S("mb-settings",()=>{window.__sheet&&window.__sheet(!window.__sheetOpen)});let E=()=>{se&&se.src&&se.play().then(()=>{j=!0,_i(!0)}).catch(()=>{}),document.removeEventListener("pointerdown",E)};document.addEventListener("pointerdown",E)})(),_s()}})();
