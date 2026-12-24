/*! Grand Luxury Tree v17.18.0 bundle (includes three.js, MIT License) */
"use strict";(()=>{var ep=1,rf=2,Nn=3,ir=0,Ai=1,Hi=2;var tp=0,Ta=1,ht=2;var vr=100;var Sc=204,Ec=205;var ip=0,af=1,sf=2,er=0,of=1,Ah=2,lf=3,cf=4,hf=5,df=6;var np=300,la=301,ca=302,wc=303,Tc=304,tl=306,ds=1e3,Fn=1001,Ac=1002,Ui=1003,xd=1004;var Hl=1005;var Si=1006,uf=1007;var ha=1008;var br=1009;var Rh=1012,rp=1013,Kn=1014,Qn=1015,ln=1016,ap=1017,sp=1018,_r=1020;var vn=1023;var Mr=1026,da=1027;var op=1029;var lp=1031,cp=1033,zl=33776,kl=33777,Gl=33778,Vl=33779,bd=35840,_d=35841,Md=35842,Sd=35843,hp=36196,Ed=37492,wd=37496,Td=37808,Ad=37809,Rd=37810,Cd=37811,Pd=37812,Ld=37813,Id=37814,Ud=37815,Dd=37816,Od=37817,Nd=37818,Bd=37819,Fd=37820,Hd=37821,Wl=36492,zd=36494,kd=36495;var Gd=36284,Vd=36285,Wd=36286;var wo=2300,To=2301,Xl=2302,Xd=2400,jd=2401,Yd=2402;var dp=3e3,Sr=3001;var yn="",Qt="srgb",Hn="srgb-linear",Ch="display-p3",il="display-p3-linear",Ao="linear",ei="srgb",Ro="rec709",Co="p3";var Br=7680;var Rc=35044,Jt=35048;var qd="300 es",Cc=1035,ua=2e3,Po=2001,nr=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let i=this._listeners;return i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let i=this._listeners[e];if(i!==void 0){let r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let t=this._listeners[e.type];if(t!==void 0){e.target=this;let i=t.slice(0);for(let r=0,a=i.length;r<a;r++)i[r].call(this,e);e.target=null}}},wi=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Zd=1234567,aa=Math.PI/180,pa=180/Math.PI;function bn(){let n=4294967295*Math.random()|0,e=4294967295*Math.random()|0,t=4294967295*Math.random()|0,i=4294967295*Math.random()|0;return(wi[255&n]+wi[n>>8&255]+wi[n>>16&255]+wi[n>>24&255]+"-"+wi[255&e]+wi[e>>8&255]+"-"+wi[e>>16&15|64]+wi[e>>24&255]+"-"+wi[63&t|128]+wi[t>>8&255]+"-"+wi[t>>16&255]+wi[t>>24&255]+wi[255&i]+wi[i>>8&255]+wi[i>>16&255]+wi[i>>24&255]).toLowerCase()}function xi(n,e,t){return Math.max(e,Math.min(t,n))}function Pc(n,e){return(n%e+e)%e}function as(n,e,t){return(1-t)*n+t*e}function Lc(n){return(n&n-1)==0&&n!==0}function Lo(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function xn(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Xt(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(4294967295*n);case Uint16Array:return Math.round(65535*n);case Uint8Array:return Math.round(255*n);case Int32Array:return Math.round(2147483647*n);case Int16Array:return Math.round(32767*n);case Int8Array:return Math.round(127*n);default:throw new Error("Invalid component type.")}}var St={DEG2RAD:aa,RAD2DEG:pa,generateUUID:bn,clamp:xi,euclideanModulo:Pc,mapLinear:function(n,e,t,i,r){return i+(n-e)*(r-i)/(t-e)},inverseLerp:function(n,e,t){return n!==e?(t-n)/(e-n):0},lerp:as,damp:function(n,e,t,i){return as(n,e,1-Math.exp(-t*i))},pingpong:function(n,e=1){return e-Math.abs(Pc(n,2*e)-e)},smoothstep:function(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e))*n*(3-2*n)},smootherstep:function(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e))*n*n*(n*(6*n-15)+10)},randInt:function(n,e){return n+Math.floor(Math.random()*(e-n+1))},randFloat:function(n,e){return n+Math.random()*(e-n)},randFloatSpread:function(n){return n*(.5-Math.random())},seededRandom:function(n){n!==void 0&&(Zd=n);let e=Zd+=1831565813;return e=Math.imul(e^e>>>15,1|e),e^=e+Math.imul(e^e>>>7,61|e),((e^e>>>14)>>>0)/4294967296},degToRad:function(n){return n*aa},radToDeg:function(n){return n*pa},isPowerOfTwo:Lc,ceilPowerOfTwo:function(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))},floorPowerOfTwo:Lo,setQuaternionFromProperEuler:function(n,e,t,i,r){let a=Math.cos,s=Math.sin,l=a(t/2),c=s(t/2),h=a((e+i)/2),d=s((e+i)/2),p=a((e-i)/2),u=s((e-i)/2),m=a((i-e)/2),_=s((i-e)/2);switch(r){case"XYX":n.set(l*d,c*p,c*u,l*h);break;case"YZY":n.set(c*u,l*d,c*p,l*h);break;case"ZXZ":n.set(c*p,c*u,l*d,l*h);break;case"XZX":n.set(l*d,c*_,c*m,l*h);break;case"YXY":n.set(c*m,l*d,c*_,l*h);break;case"ZYZ":n.set(c*_,c*m,l*d,l*h);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}},normalize:Xt,denormalize:xn},Ne=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(xi(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),r=Math.sin(t),a=this.x-e.x,s=this.y-e.y;return this.x=a*i-s*r+e.x,this.y=a*r+s*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},It=class n{constructor(e,t,i,r,a,s,l,c,h){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,a,s,l,c,h)}set(e,t,i,r,a,s,l,c,h){let d=this.elements;return d[0]=e,d[1]=r,d[2]=l,d[3]=t,d[4]=a,d[5]=c,d[6]=i,d[7]=s,d[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,a=this.elements,s=i[0],l=i[3],c=i[6],h=i[1],d=i[4],p=i[7],u=i[2],m=i[5],_=i[8],S=r[0],v=r[3],E=r[6],b=r[1],x=r[4],I=r[7],D=r[2],U=r[5],k=r[8];return a[0]=s*S+l*b+c*D,a[3]=s*v+l*x+c*U,a[6]=s*E+l*I+c*k,a[1]=h*S+d*b+p*D,a[4]=h*v+d*x+p*U,a[7]=h*E+d*I+p*k,a[2]=u*S+m*b+_*D,a[5]=u*v+m*x+_*U,a[8]=u*E+m*I+_*k,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],r=e[2],a=e[3],s=e[4],l=e[5],c=e[6],h=e[7],d=e[8];return t*s*d-t*l*h-i*a*d+i*l*c+r*a*h-r*s*c}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],a=e[3],s=e[4],l=e[5],c=e[6],h=e[7],d=e[8],p=d*s-l*h,u=l*c-d*a,m=h*a-s*c,_=t*p+i*u+r*m;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);let S=1/_;return e[0]=p*S,e[1]=(r*h-d*i)*S,e[2]=(l*i-r*s)*S,e[3]=u*S,e[4]=(d*t-r*c)*S,e[5]=(r*a-l*t)*S,e[6]=m*S,e[7]=(i*c-h*t)*S,e[8]=(s*t-i*a)*S,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,a,s,l){let c=Math.cos(a),h=Math.sin(a);return this.set(i*c,i*h,-i*(c*s+h*l)+s+e,-r*h,r*c,-r*(-h*s+c*l)+l+t,0,0,1),this}scale(e,t){return this.premultiply(jl.makeScale(e,t)),this}rotate(e){return this.premultiply(jl.makeRotation(-e)),this}translate(e,t){return this.premultiply(jl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},jl=new It;function up(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Io(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function pf(){let n=Io("canvas");return n.style.display="block",n}var Jd={};function ss(n){n in Jd||(Jd[n]=!0,console.warn(n))}var Kd=new It().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),Qd=new It().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),Gs={[Hn]:{transfer:Ao,primaries:Ro,toReference:n=>n,fromReference:n=>n},[Qt]:{transfer:ei,primaries:Ro,toReference:n=>n.convertSRGBToLinear(),fromReference:n=>n.convertLinearToSRGB()},[il]:{transfer:Ao,primaries:Co,toReference:n=>n.applyMatrix3(Qd),fromReference:n=>n.applyMatrix3(Kd)},[Ch]:{transfer:ei,primaries:Co,toReference:n=>n.convertSRGBToLinear().applyMatrix3(Qd),fromReference:n=>n.applyMatrix3(Kd).convertLinearToSRGB()}},ff=new Set([Hn,il]),jt={enabled:!0,_workingColorSpace:Hn,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(n){if(!ff.has(n))throw new Error(`Unsupported working color space, "${n}".`);this._workingColorSpace=n},convert:function(n,e,t){if(this.enabled===!1||e===t||!e||!t)return n;let i=Gs[e].toReference;return(0,Gs[t].fromReference)(i(n))},fromWorkingColorSpace:function(n,e){return this.convert(n,this._workingColorSpace,e)},toWorkingColorSpace:function(n,e){return this.convert(n,e,this._workingColorSpace)},getPrimaries:function(n){return Gs[n].primaries},getTransfer:function(n){return n===yn?Ao:Gs[n].transfer}};function sa(n){return n<.04045?.0773993808*n:Math.pow(.9478672986*n+.0521327014,2.4)}function Yl(n){return n<.0031308?12.92*n:1.055*Math.pow(n,.41666)-.055}var Fr,Uo=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Fr===void 0&&(Fr=Io("canvas")),Fr.width=e.width,Fr.height=e.height;let i=Fr.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=Fr}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Io("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let r=i.getImageData(0,0,e.width,e.height),a=r.data;for(let s=0;s<a.length;s++)a[s]=255*sa(a[s]/255);return i.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(255*sa(t[i]/255)):t[i]=sa(t[i]);return{data:t,width:e.width,height:e.height}}return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},mf=0,Do=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:mf++}),this.uuid=bn(),this.data=e,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let a;if(Array.isArray(r)){a=[];for(let s=0,l=r.length;s<l;s++)r[s].isDataTexture?a.push(ql(r[s].image)):a.push(ql(r[s]))}else a=ql(r);i.url=a}return t||(e.images[this.uuid]=i),i}};function ql(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Uo.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var gf=0,Fi=class n extends nr{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=1001,r=1001,a=1006,s=1008,l=1023,c=1009,h=n.DEFAULT_ANISOTROPY,d=""){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:gf++}),this.uuid=bn(),this.name="",this.source=new Do(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=a,this.minFilter=s,this.anisotropy=h,this.format=l,this.internalFormat=null,this.type=c,this.offset=new Ne(0,0),this.repeat=new Ne(1,1),this.center=new Ne(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new It,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof d=="string"?this.colorSpace=d:(ss("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=d===Sr?Qt:yn),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==np)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ds:e.x=e.x-Math.floor(e.x);break;case Fn:e.x=e.x<0?0:1;break;case Ac:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case ds:e.y=e.y-Math.floor(e.y);break;case Fn:e.y=e.y<0?0:1;break;case Ac:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return ss("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===Qt?Sr:dp}set encoding(e){ss("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=e===Sr?Qt:yn}};Fi.DEFAULT_IMAGE=null,Fi.DEFAULT_MAPPING=np,Fi.DEFAULT_ANISOTROPY=1;var zt=class n{constructor(e=0,t=0,i=0,r=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,a=this.w,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r+s[12]*a,this.y=s[1]*t+s[5]*i+s[9]*r+s[13]*a,this.z=s[2]*t+s[6]*i+s[10]*r+s[14]*a,this.w=s[3]*t+s[7]*i+s[11]*r+s[15]*a,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,a,c=e.elements,h=c[0],d=c[4],p=c[8],u=c[1],m=c[5],_=c[9],S=c[2],v=c[6],E=c[10];if(Math.abs(d-u)<.01&&Math.abs(p-S)<.01&&Math.abs(_-v)<.01){if(Math.abs(d+u)<.1&&Math.abs(p+S)<.1&&Math.abs(_+v)<.1&&Math.abs(h+m+E-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let x=(h+1)/2,I=(m+1)/2,D=(E+1)/2,U=(d+u)/4,k=(p+S)/4,K=(_+v)/4;return x>I&&x>D?x<.01?(i=0,r=.707106781,a=.707106781):(i=Math.sqrt(x),r=U/i,a=k/i):I>D?I<.01?(i=.707106781,r=0,a=.707106781):(r=Math.sqrt(I),i=U/r,a=K/r):D<.01?(i=.707106781,r=.707106781,a=0):(a=Math.sqrt(D),i=k/a,r=K/a),this.set(i,r,a,t),this}let b=Math.sqrt((v-_)*(v-_)+(p-S)*(p-S)+(u-d)*(u-d));return Math.abs(b)<.001&&(b=1),this.x=(v-_)/b,this.y=(p-S)/b,this.z=(u-d)/b,this.w=Math.acos((h+m+E-1)/2),this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ic=class extends nr{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new zt(0,0,e,t),this.scissorTest=!1,this.viewport=new zt(0,0,e,t);let r={width:e,height:t,depth:1};i.encoding!==void 0&&(ss("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),i.colorSpace=i.encoding===Sr?Qt:yn),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Si,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},i),this.texture=new Fi(r,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=i.generateMipmaps,this.texture.internalFormat=i.internalFormat,this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}setSize(e,t,i=1){this.width===e&&this.height===t&&this.depth===i||(this.width=e,this.height=t,this.depth=i,this.texture.image.width=e,this.texture.image.height=t,this.texture.image.depth=i,this.dispose()),this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.texture=e.texture.clone(),this.texture.isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new Do(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Di=class extends Ic{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Oo=class extends Fi{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Ui,this.minFilter=Ui,this.wrapR=Fn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Uc=class extends Fi{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Ui,this.minFilter=Ui,this.wrapR=Fn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Xi=class{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,a,s,l){let c=i[r+0],h=i[r+1],d=i[r+2],p=i[r+3],u=a[s+0],m=a[s+1],_=a[s+2],S=a[s+3];if(l===0)return e[t+0]=c,e[t+1]=h,e[t+2]=d,void(e[t+3]=p);if(l===1)return e[t+0]=u,e[t+1]=m,e[t+2]=_,void(e[t+3]=S);if(p!==S||c!==u||h!==m||d!==_){let v=1-l,E=c*u+h*m+d*_+p*S,b=E>=0?1:-1,x=1-E*E;if(x>Number.EPSILON){let D=Math.sqrt(x),U=Math.atan2(D,E*b);v=Math.sin(v*U)/D,l=Math.sin(l*U)/D}let I=l*b;if(c=c*v+u*I,h=h*v+m*I,d=d*v+_*I,p=p*v+S*I,v===1-l){let D=1/Math.sqrt(c*c+h*h+d*d+p*p);c*=D,h*=D,d*=D,p*=D}}e[t]=c,e[t+1]=h,e[t+2]=d,e[t+3]=p}static multiplyQuaternionsFlat(e,t,i,r,a,s){let l=i[r],c=i[r+1],h=i[r+2],d=i[r+3],p=a[s],u=a[s+1],m=a[s+2],_=a[s+3];return e[t]=l*_+d*p+c*m-h*u,e[t+1]=c*_+d*u+h*p-l*m,e[t+2]=h*_+d*m+l*u-c*p,e[t+3]=d*_-l*p-c*u-h*m,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,r=e._y,a=e._z,s=e._order,l=Math.cos,c=Math.sin,h=l(i/2),d=l(r/2),p=l(a/2),u=c(i/2),m=c(r/2),_=c(a/2);switch(s){case"XYZ":this._x=u*d*p+h*m*_,this._y=h*m*p-u*d*_,this._z=h*d*_+u*m*p,this._w=h*d*p-u*m*_;break;case"YXZ":this._x=u*d*p+h*m*_,this._y=h*m*p-u*d*_,this._z=h*d*_-u*m*p,this._w=h*d*p+u*m*_;break;case"ZXY":this._x=u*d*p-h*m*_,this._y=h*m*p+u*d*_,this._z=h*d*_+u*m*p,this._w=h*d*p-u*m*_;break;case"ZYX":this._x=u*d*p-h*m*_,this._y=h*m*p+u*d*_,this._z=h*d*_-u*m*p,this._w=h*d*p+u*m*_;break;case"YZX":this._x=u*d*p+h*m*_,this._y=h*m*p+u*d*_,this._z=h*d*_-u*m*p,this._w=h*d*p-u*m*_;break;case"XZY":this._x=u*d*p-h*m*_,this._y=h*m*p-u*d*_,this._z=h*d*_+u*m*p,this._w=h*d*p+u*m*_;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+s)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],r=t[4],a=t[8],s=t[1],l=t[5],c=t[9],h=t[2],d=t[6],p=t[10],u=i+l+p;if(u>0){let m=.5/Math.sqrt(u+1);this._w=.25/m,this._x=(d-c)*m,this._y=(a-h)*m,this._z=(s-r)*m}else if(i>l&&i>p){let m=2*Math.sqrt(1+i-l-p);this._w=(d-c)/m,this._x=.25*m,this._y=(r+s)/m,this._z=(a+h)/m}else if(l>p){let m=2*Math.sqrt(1+l-i-p);this._w=(a-h)/m,this._x=(r+s)/m,this._y=.25*m,this._z=(c+d)/m}else{let m=2*Math.sqrt(1+p-i-l);this._w=(s-r)/m,this._x=(a+h)/m,this._y=(c+d)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(xi(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,r=e._y,a=e._z,s=e._w,l=t._x,c=t._y,h=t._z,d=t._w;return this._x=i*d+s*l+r*h-a*c,this._y=r*d+s*c+a*l-i*h,this._z=a*d+s*h+i*c-r*l,this._w=s*d-i*l-r*c-a*h,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,r=this._y,a=this._z,s=this._w,l=s*e._w+i*e._x+r*e._y+a*e._z;if(l<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,l=-l):this.copy(e),l>=1)return this._w=s,this._x=i,this._y=r,this._z=a,this;let c=1-l*l;if(c<=Number.EPSILON){let m=1-t;return this._w=m*s+t*this._w,this._x=m*i+t*this._x,this._y=m*r+t*this._y,this._z=m*a+t*this._z,this.normalize(),this}let h=Math.sqrt(c),d=Math.atan2(h,l),p=Math.sin((1-t)*d)/h,u=Math.sin(t*d)/h;return this._w=s*p+this._w*u,this._x=i*p+this._x*u,this._y=r*p+this._y*u,this._z=a*p+this._z*u,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=Math.random(),t=Math.sqrt(1-e),i=Math.sqrt(e),r=2*Math.PI*Math.random(),a=2*Math.PI*Math.random();return this.set(t*Math.cos(r),i*Math.sin(a),i*Math.cos(a),t*Math.sin(r))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},N=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion($d.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion($d.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,r=this.z,a=e.elements;return this.x=a[0]*t+a[3]*i+a[6]*r,this.y=a[1]*t+a[4]*i+a[7]*r,this.z=a[2]*t+a[5]*i+a[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,a=e.elements,s=1/(a[3]*t+a[7]*i+a[11]*r+a[15]);return this.x=(a[0]*t+a[4]*i+a[8]*r+a[12])*s,this.y=(a[1]*t+a[5]*i+a[9]*r+a[13])*s,this.z=(a[2]*t+a[6]*i+a[10]*r+a[14])*s,this}applyQuaternion(e){let t=this.x,i=this.y,r=this.z,a=e.x,s=e.y,l=e.z,c=e.w,h=2*(s*r-l*i),d=2*(l*t-a*r),p=2*(a*i-s*t);return this.x=t+c*h+s*p-l*d,this.y=i+c*d+l*h-a*p,this.z=r+c*p+a*d-s*h,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,r=this.z,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*r,this.y=a[1]*t+a[5]*i+a[9]*r,this.z=a[2]*t+a[6]*i+a[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,r=e.y,a=e.z,s=t.x,l=t.y,c=t.z;return this.x=r*c-a*l,this.y=a*s-i*c,this.z=i*l-r*s,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Zl.copy(this).projectOnVector(e),this.sub(Zl)}reflect(e){return this.sub(Zl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(xi(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,4*t)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,3*t)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=2*(Math.random()-.5),t=Math.random()*Math.PI*2,i=Math.sqrt(1-e**2);return this.x=i*Math.cos(t),this.y=i*Math.sin(t),this.z=e,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Zl=new N,$d=new Xi,cn=class{constructor(e=new N(1/0,1/0,1/0),t=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(rn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(rn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=rn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let a=i.getAttribute("position");if(t===!0&&a!==void 0&&e.isInstancedMesh!==!0)for(let s=0,l=a.count;s<l;s++)e.isMesh===!0?e.getVertexPosition(s,rn):rn.fromBufferAttribute(a,s),rn.applyMatrix4(e.matrixWorld),this.expandByPoint(rn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Vs.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Vs.copy(i.boundingBox)),Vs.applyMatrix4(e.matrixWorld),this.union(Vs)}let r=e.children;for(let a=0,s=r.length;a<s;a++)this.expandByObject(r[a],t);return this}containsPoint(e){return!(e.x<this.min.x||e.x>this.max.x||e.y<this.min.y||e.y>this.max.y||e.z<this.min.z||e.z>this.max.z)}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return!(e.max.x<this.min.x||e.min.x>this.max.x||e.max.y<this.min.y||e.min.y>this.max.y||e.max.z<this.min.z||e.min.z>this.max.z)}intersectsSphere(e){return this.clampPoint(e.center,rn),rn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(qa),Ws.subVectors(this.max,qa),Hr.subVectors(e.a,qa),zr.subVectors(e.b,qa),kr.subVectors(e.c,qa),jn.subVectors(zr,Hr),Yn.subVectors(kr,zr),ur.subVectors(Hr,kr);let t=[0,-jn.z,jn.y,0,-Yn.z,Yn.y,0,-ur.z,ur.y,jn.z,0,-jn.x,Yn.z,0,-Yn.x,ur.z,0,-ur.x,-jn.y,jn.x,0,-Yn.y,Yn.x,0,-ur.y,ur.x,0];return!!Jl(t,Hr,zr,kr,Ws)&&(t=[1,0,0,0,1,0,0,0,1],!!Jl(t,Hr,zr,kr,Ws)&&(Xs.crossVectors(jn,Yn),t=[Xs.x,Xs.y,Xs.z],Jl(t,Hr,zr,kr,Ws)))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,rn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=.5*this.getSize(rn).length()),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(Ln[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ln[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ln[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ln[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ln[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ln[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ln[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ln[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ln)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},Ln=[new N,new N,new N,new N,new N,new N,new N,new N],rn=new N,Vs=new cn,Hr=new N,zr=new N,kr=new N,jn=new N,Yn=new N,ur=new N,qa=new N,Ws=new N,Xs=new N,pr=new N;function Jl(n,e,t,i,r){for(let a=0,s=n.length-3;a<=s;a+=3){pr.fromArray(n,a);let l=r.x*Math.abs(pr.x)+r.y*Math.abs(pr.y)+r.z*Math.abs(pr.z),c=e.dot(pr),h=t.dot(pr),d=i.dot(pr);if(Math.max(-Math.max(c,h,d),Math.min(c,h,d))>l)return!1}return!0}var vf=new cn,Za=new N,Kl=new N,hn=class{constructor(e=new N,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):vf.setFromPoints(e).getCenter(i);let r=0;for(let a=0,s=e.length;a<s;a++)r=Math.max(r,i.distanceToSquared(e[a]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Za.subVectors(e,this.center);let t=Za.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),r=.5*(i-this.radius);this.center.addScaledVector(Za,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Kl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Za.copy(e.center).add(Kl)),this.expandByPoint(Za.copy(e.center).sub(Kl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},In=new N,Ql=new N,js=new N,qn=new N,$l=new N,Ys=new N,ec=new N,fa=class{constructor(e=new N,t=new N(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,In)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=In.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(In.copy(this.origin).addScaledVector(this.direction,t),In.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){Ql.copy(e).add(t).multiplyScalar(.5),js.copy(t).sub(e).normalize(),qn.copy(this.origin).sub(Ql);let a=.5*e.distanceTo(t),s=-this.direction.dot(js),l=qn.dot(this.direction),c=-qn.dot(js),h=qn.lengthSq(),d=Math.abs(1-s*s),p,u,m,_;if(d>0)if(p=s*c-l,u=s*l-c,_=a*d,p>=0)if(u>=-_)if(u<=_){let S=1/d;p*=S,u*=S,m=p*(p+s*u+2*l)+u*(s*p+u+2*c)+h}else u=a,p=Math.max(0,-(s*u+l)),m=-p*p+u*(u+2*c)+h;else u=-a,p=Math.max(0,-(s*u+l)),m=-p*p+u*(u+2*c)+h;else u<=-_?(p=Math.max(0,-(-s*a+l)),u=p>0?-a:Math.min(Math.max(-a,-c),a),m=-p*p+u*(u+2*c)+h):u<=_?(p=0,u=Math.min(Math.max(-a,-c),a),m=u*(u+2*c)+h):(p=Math.max(0,-(s*a+l)),u=p>0?a:Math.min(Math.max(-a,-c),a),m=-p*p+u*(u+2*c)+h);else u=s>0?-a:a,p=Math.max(0,-(s*u+l)),m=-p*p+u*(u+2*c)+h;return i&&i.copy(this.origin).addScaledVector(this.direction,p),r&&r.copy(Ql).addScaledVector(js,u),m}intersectSphere(e,t){In.subVectors(e.center,this.origin);let i=In.dot(this.direction),r=In.dot(In)-i*i,a=e.radius*e.radius;if(r>a)return null;let s=Math.sqrt(a-r),l=i-s,c=i+s;return c<0?null:l<0?this.at(c,t):this.at(l,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0?!0:e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,a,s,l,c,h=1/this.direction.x,d=1/this.direction.y,p=1/this.direction.z,u=this.origin;return h>=0?(i=(e.min.x-u.x)*h,r=(e.max.x-u.x)*h):(i=(e.max.x-u.x)*h,r=(e.min.x-u.x)*h),d>=0?(a=(e.min.y-u.y)*d,s=(e.max.y-u.y)*d):(a=(e.max.y-u.y)*d,s=(e.min.y-u.y)*d),i>s||a>r?null:((a>i||isNaN(i))&&(i=a),(s<r||isNaN(r))&&(r=s),p>=0?(l=(e.min.z-u.z)*p,c=(e.max.z-u.z)*p):(l=(e.max.z-u.z)*p,c=(e.min.z-u.z)*p),i>c||l>r?null:((l>i||i!=i)&&(i=l),(c<r||r!=r)&&(r=c),r<0?null:this.at(i>=0?i:r,t)))}intersectsBox(e){return this.intersectBox(e,In)!==null}intersectTriangle(e,t,i,r,a){$l.subVectors(t,e),Ys.subVectors(i,e),ec.crossVectors($l,Ys);let s,l=this.direction.dot(ec);if(l>0){if(r)return null;s=1}else{if(!(l<0))return null;s=-1,l=-l}qn.subVectors(this.origin,e);let c=s*this.direction.dot(Ys.crossVectors(qn,Ys));if(c<0)return null;let h=s*this.direction.dot($l.cross(qn));if(h<0||c+h>l)return null;let d=-s*qn.dot(ec);return d<0?null:this.at(d/l,a)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},At=class n{constructor(e,t,i,r,a,s,l,c,h,d,p,u,m,_,S,v){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,a,s,l,c,h,d,p,u,m,_,S,v)}set(e,t,i,r,a,s,l,c,h,d,p,u,m,_,S,v){let E=this.elements;return E[0]=e,E[4]=t,E[8]=i,E[12]=r,E[1]=a,E[5]=s,E[9]=l,E[13]=c,E[2]=h,E[6]=d,E[10]=p,E[14]=u,E[3]=m,E[7]=_,E[11]=S,E[15]=v,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,r=1/Gr.setFromMatrixColumn(e,0).length(),a=1/Gr.setFromMatrixColumn(e,1).length(),s=1/Gr.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*a,t[5]=i[5]*a,t[6]=i[6]*a,t[7]=0,t[8]=i[8]*s,t[9]=i[9]*s,t[10]=i[10]*s,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,r=e.y,a=e.z,s=Math.cos(i),l=Math.sin(i),c=Math.cos(r),h=Math.sin(r),d=Math.cos(a),p=Math.sin(a);if(e.order==="XYZ"){let u=s*d,m=s*p,_=l*d,S=l*p;t[0]=c*d,t[4]=-c*p,t[8]=h,t[1]=m+_*h,t[5]=u-S*h,t[9]=-l*c,t[2]=S-u*h,t[6]=_+m*h,t[10]=s*c}else if(e.order==="YXZ"){let u=c*d,m=c*p,_=h*d,S=h*p;t[0]=u+S*l,t[4]=_*l-m,t[8]=s*h,t[1]=s*p,t[5]=s*d,t[9]=-l,t[2]=m*l-_,t[6]=S+u*l,t[10]=s*c}else if(e.order==="ZXY"){let u=c*d,m=c*p,_=h*d,S=h*p;t[0]=u-S*l,t[4]=-s*p,t[8]=_+m*l,t[1]=m+_*l,t[5]=s*d,t[9]=S-u*l,t[2]=-s*h,t[6]=l,t[10]=s*c}else if(e.order==="ZYX"){let u=s*d,m=s*p,_=l*d,S=l*p;t[0]=c*d,t[4]=_*h-m,t[8]=u*h+S,t[1]=c*p,t[5]=S*h+u,t[9]=m*h-_,t[2]=-h,t[6]=l*c,t[10]=s*c}else if(e.order==="YZX"){let u=s*c,m=s*h,_=l*c,S=l*h;t[0]=c*d,t[4]=S-u*p,t[8]=_*p+m,t[1]=p,t[5]=s*d,t[9]=-l*d,t[2]=-h*d,t[6]=m*p+_,t[10]=u-S*p}else if(e.order==="XZY"){let u=s*c,m=s*h,_=l*c,S=l*h;t[0]=c*d,t[4]=-p,t[8]=h*d,t[1]=u*p+S,t[5]=s*d,t[9]=m*p-_,t[2]=_*p-m,t[6]=l*d,t[10]=S*p+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(yf,e,xf)}lookAt(e,t,i){let r=this.elements;return Vi.subVectors(e,t),Vi.lengthSq()===0&&(Vi.z=1),Vi.normalize(),Zn.crossVectors(i,Vi),Zn.lengthSq()===0&&(Math.abs(i.z)===1?Vi.x+=1e-4:Vi.z+=1e-4,Vi.normalize(),Zn.crossVectors(i,Vi)),Zn.normalize(),qs.crossVectors(Vi,Zn),r[0]=Zn.x,r[4]=qs.x,r[8]=Vi.x,r[1]=Zn.y,r[5]=qs.y,r[9]=Vi.y,r[2]=Zn.z,r[6]=qs.z,r[10]=Vi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,a=this.elements,s=i[0],l=i[4],c=i[8],h=i[12],d=i[1],p=i[5],u=i[9],m=i[13],_=i[2],S=i[6],v=i[10],E=i[14],b=i[3],x=i[7],I=i[11],D=i[15],U=r[0],k=r[4],K=r[8],Y=r[12],ie=r[1],le=r[5],V=r[9],ae=r[13],de=r[2],Ce=r[6],Ge=r[10],Me=r[14],ye=r[3],Ae=r[7],ce=r[11],ge=r[15];return a[0]=s*U+l*ie+c*de+h*ye,a[4]=s*k+l*le+c*Ce+h*Ae,a[8]=s*K+l*V+c*Ge+h*ce,a[12]=s*Y+l*ae+c*Me+h*ge,a[1]=d*U+p*ie+u*de+m*ye,a[5]=d*k+p*le+u*Ce+m*Ae,a[9]=d*K+p*V+u*Ge+m*ce,a[13]=d*Y+p*ae+u*Me+m*ge,a[2]=_*U+S*ie+v*de+E*ye,a[6]=_*k+S*le+v*Ce+E*Ae,a[10]=_*K+S*V+v*Ge+E*ce,a[14]=_*Y+S*ae+v*Me+E*ge,a[3]=b*U+x*ie+I*de+D*ye,a[7]=b*k+x*le+I*Ce+D*Ae,a[11]=b*K+x*V+I*Ge+D*ce,a[15]=b*Y+x*ae+I*Me+D*ge,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],r=e[8],a=e[12],s=e[1],l=e[5],c=e[9],h=e[13],d=e[2],p=e[6],u=e[10],m=e[14];return e[3]*(+a*c*p-r*h*p-a*l*u+i*h*u+r*l*m-i*c*m)+e[7]*(+t*c*m-t*h*u+a*s*u-r*s*m+r*h*d-a*c*d)+e[11]*(+t*h*p-t*l*m-a*s*p+i*s*m+a*l*d-i*h*d)+e[15]*(-r*l*d-t*c*p+t*l*u+r*s*p-i*s*u+i*c*d)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],a=e[3],s=e[4],l=e[5],c=e[6],h=e[7],d=e[8],p=e[9],u=e[10],m=e[11],_=e[12],S=e[13],v=e[14],E=e[15],b=p*v*h-S*u*h+S*c*m-l*v*m-p*c*E+l*u*E,x=_*u*h-d*v*h-_*c*m+s*v*m+d*c*E-s*u*E,I=d*S*h-_*p*h+_*l*m-s*S*m-d*l*E+s*p*E,D=_*p*c-d*S*c-_*l*u+s*S*u+d*l*v-s*p*v,U=t*b+i*x+r*I+a*D;if(U===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let k=1/U;return e[0]=b*k,e[1]=(S*u*a-p*v*a-S*r*m+i*v*m+p*r*E-i*u*E)*k,e[2]=(l*v*a-S*c*a+S*r*h-i*v*h-l*r*E+i*c*E)*k,e[3]=(p*c*a-l*u*a-p*r*h+i*u*h+l*r*m-i*c*m)*k,e[4]=x*k,e[5]=(d*v*a-_*u*a+_*r*m-t*v*m-d*r*E+t*u*E)*k,e[6]=(_*c*a-s*v*a-_*r*h+t*v*h+s*r*E-t*c*E)*k,e[7]=(s*u*a-d*c*a+d*r*h-t*u*h-s*r*m+t*c*m)*k,e[8]=I*k,e[9]=(_*p*a-d*S*a-_*i*m+t*S*m+d*i*E-t*p*E)*k,e[10]=(s*S*a-_*l*a+_*i*h-t*S*h-s*i*E+t*l*E)*k,e[11]=(d*l*a-s*p*a-d*i*h+t*p*h+s*i*m-t*l*m)*k,e[12]=D*k,e[13]=(d*S*r-_*p*r+_*i*u-t*S*u-d*i*v+t*p*v)*k,e[14]=(_*l*r-s*S*r-_*i*c+t*S*c+s*i*v-t*l*v)*k,e[15]=(s*p*r-d*l*r+d*i*c-t*p*c-s*i*u+t*l*u)*k,this}scale(e){let t=this.elements,i=e.x,r=e.y,a=e.z;return t[0]*=i,t[4]*=r,t[8]*=a,t[1]*=i,t[5]*=r,t[9]*=a,t[2]*=i,t[6]*=r,t[10]*=a,t[3]*=i,t[7]*=r,t[11]*=a,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),r=Math.sin(t),a=1-i,s=e.x,l=e.y,c=e.z,h=a*s,d=a*l;return this.set(h*s+i,h*l-r*c,h*c+r*l,0,h*l+r*c,d*l+i,d*c-r*s,0,h*c-r*l,d*c+r*s,a*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,a,s){return this.set(1,i,a,0,e,1,s,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){let r=this.elements,a=t._x,s=t._y,l=t._z,c=t._w,h=a+a,d=s+s,p=l+l,u=a*h,m=a*d,_=a*p,S=s*d,v=s*p,E=l*p,b=c*h,x=c*d,I=c*p,D=i.x,U=i.y,k=i.z;return r[0]=(1-(S+E))*D,r[1]=(m+I)*D,r[2]=(_-x)*D,r[3]=0,r[4]=(m-I)*U,r[5]=(1-(u+E))*U,r[6]=(v+b)*U,r[7]=0,r[8]=(_+x)*k,r[9]=(v-b)*k,r[10]=(1-(u+S))*k,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){let r=this.elements,a=Gr.set(r[0],r[1],r[2]).length(),s=Gr.set(r[4],r[5],r[6]).length(),l=Gr.set(r[8],r[9],r[10]).length();this.determinant()<0&&(a=-a),e.x=r[12],e.y=r[13],e.z=r[14],an.copy(this);let c=1/a,h=1/s,d=1/l;return an.elements[0]*=c,an.elements[1]*=c,an.elements[2]*=c,an.elements[4]*=h,an.elements[5]*=h,an.elements[6]*=h,an.elements[8]*=d,an.elements[9]*=d,an.elements[10]*=d,t.setFromRotationMatrix(an),i.x=a,i.y=s,i.z=l,this}makePerspective(e,t,i,r,a,s,l=2e3){let c=this.elements,h=2*a/(t-e),d=2*a/(i-r),p=(t+e)/(t-e),u=(i+r)/(i-r),m,_;if(l===ua)m=-(s+a)/(s-a),_=-2*s*a/(s-a);else{if(l!==Po)throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+l);m=-s/(s-a),_=-s*a/(s-a)}return c[0]=h,c[4]=0,c[8]=p,c[12]=0,c[1]=0,c[5]=d,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,r,a,s,l=2e3){let c=this.elements,h=1/(t-e),d=1/(i-r),p=1/(s-a),u=(t+e)*h,m=(i+r)*d,_,S;if(l===ua)_=(s+a)*p,S=-2*p;else{if(l!==Po)throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+l);_=a*p,S=-1*p}return c[0]=2*h,c[4]=0,c[8]=0,c[12]=-u,c[1]=0,c[5]=2*d,c[9]=0,c[13]=-m,c[2]=0,c[6]=0,c[10]=S,c[14]=-_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},Gr=new N,an=new At,yf=new N(0,0,0),xf=new N(1,1,1),Zn=new N,qs=new N,Vi=new N,eu=new At,tu=new Xi,ma=class n{constructor(e=0,t=0,i=0,r=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let r=e.elements,a=r[0],s=r[4],l=r[8],c=r[1],h=r[5],d=r[9],p=r[2],u=r[6],m=r[10];switch(t){case"XYZ":this._y=Math.asin(xi(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-d,m),this._z=Math.atan2(-s,a)):(this._x=Math.atan2(u,h),this._z=0);break;case"YXZ":this._x=Math.asin(-xi(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(l,m),this._z=Math.atan2(c,h)):(this._y=Math.atan2(-p,a),this._z=0);break;case"ZXY":this._x=Math.asin(xi(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-p,m),this._z=Math.atan2(-s,h)):(this._y=0,this._z=Math.atan2(c,a));break;case"ZYX":this._y=Math.asin(-xi(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(u,m),this._z=Math.atan2(c,a)):(this._x=0,this._z=Math.atan2(-s,h));break;case"YZX":this._z=Math.asin(xi(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-d,h),this._y=Math.atan2(-p,a)):(this._x=0,this._y=Math.atan2(l,m));break;case"XZY":this._z=Math.asin(-xi(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(u,h),this._y=Math.atan2(l,a)):(this._x=Math.atan2(-d,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return eu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(eu,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return tu.setFromEuler(this),this.setFromQuaternion(tu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ma.DEFAULT_ORDER="XYZ";var No=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!=0}isEnabled(e){return(this.mask&(1<<e|0))!=0}},bf=0,iu=new N,Vr=new Xi,Un=new At,Zs=new N,Ja=new N,_f=new N,Mf=new Xi,nu=new N(1,0,0),ru=new N(0,1,0),au=new N(0,0,1),Sf={type:"added"},Ef={type:"removed"},si=class n extends nr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:bf++}),this.uuid=bn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new N,t=new ma,i=new Xi,r=new N(1,1,1);t._onChange((function(){i.setFromEuler(t,!1)})),i._onChange((function(){t.setFromQuaternion(i,void 0,!1)})),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new At},normalMatrix:{value:new It}}),this.matrix=new At,this.matrixWorld=new At,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new No,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Vr.setFromAxisAngle(e,t),this.quaternion.multiply(Vr),this}rotateOnWorldAxis(e,t){return Vr.setFromAxisAngle(e,t),this.quaternion.premultiply(Vr),this}rotateX(e){return this.rotateOnAxis(nu,e)}rotateY(e){return this.rotateOnAxis(ru,e)}rotateZ(e){return this.rotateOnAxis(au,e)}translateOnAxis(e,t){return iu.copy(e).applyQuaternion(this.quaternion),this.position.add(iu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(nu,e)}translateY(e){return this.translateOnAxis(ru,e)}translateZ(e){return this.translateOnAxis(au,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Un.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Zs.copy(e):Zs.set(e,t,i);let r=this.parent;this.updateWorldMatrix(!0,!1),Ja.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Un.lookAt(Ja,Zs,this.up):Un.lookAt(Zs,Ja,this.up),this.quaternion.setFromRotationMatrix(Un),r&&(Un.extractRotation(r.matrixWorld),Vr.setFromRotationMatrix(Un),this.quaternion.premultiply(Vr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.parent!==null&&e.parent.remove(e),e.parent=this,this.children.push(e),e.dispatchEvent(Sf)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Ef)),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Un.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Un.multiply(e.parent.matrixWorld)),e.applyMatrix4(Un),this.add(e),e.updateWorldMatrix(!1,!0),this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let r=this.children;for(let a=0,s=r.length;a<s;a++)r[a].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ja,e,_f),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ja,Mf,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,r=t.length;i<r;i++){let a=t[i];a.matrixWorldAutoUpdate!==!0&&e!==!0||a.updateMatrixWorld(e)}}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.matrixWorldAutoUpdate===!0&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),t===!0){let r=this.children;for(let a=0,s=r.length;a<s;a++){let l=r[a];l.matrixWorldAutoUpdate===!0&&l.updateWorldMatrix(!1,!0)}}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let r={};function a(l,c){return l[c.uuid]===void 0&&(l[c.uuid]=c.toJSON(e)),c.uuid}if(r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.visibility=this._visibility,r.active=this._active,r.bounds=this._bounds.map((l=>({boxInitialized:l.boxInitialized,boxMin:l.box.min.toArray(),boxMax:l.box.max.toArray(),sphereInitialized:l.sphereInitialized,sphereRadius:l.sphere.radius,sphereCenter:l.sphere.center.toArray()}))),r.maxGeometryCount=this._maxGeometryCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.geometryCount=this._geometryCount,r.matricesTexture=this._matricesTexture.toJSON(e),this.boundingSphere!==null&&(r.boundingSphere={center:r.boundingSphere.center.toArray(),radius:r.boundingSphere.radius}),this.boundingBox!==null&&(r.boundingBox={min:r.boundingBox.min.toArray(),max:r.boundingBox.max.toArray()})),this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=a(e.geometries,this.geometry);let l=this.geometry.parameters;if(l!==void 0&&l.shapes!==void 0){let c=l.shapes;if(Array.isArray(c))for(let h=0,d=c.length;h<d;h++){let p=c[h];a(e.shapes,p)}else a(e.shapes,c)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let l=[];for(let c=0,h=this.material.length;c<h;c++)l.push(a(e.materials,this.material[c]));r.material=l}else r.material=a(e.materials,this.material);if(this.children.length>0){r.children=[];for(let l=0;l<this.children.length;l++)r.children.push(this.children[l].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let l=0;l<this.animations.length;l++){let c=this.animations[l];r.animations.push(a(e.animations,c))}}if(t){let l=s(e.geometries),c=s(e.materials),h=s(e.textures),d=s(e.images),p=s(e.shapes),u=s(e.skeletons),m=s(e.animations),_=s(e.nodes);l.length>0&&(i.geometries=l),c.length>0&&(i.materials=c),h.length>0&&(i.textures=h),d.length>0&&(i.images=d),p.length>0&&(i.shapes=p),u.length>0&&(i.skeletons=u),m.length>0&&(i.animations=m),_.length>0&&(i.nodes=_)}return i.object=r,i;function s(l){let c=[];for(let h in l){let d=l[h];delete d.metadata,c.push(d)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let r=e.children[i];this.add(r.clone())}return this}};si.DEFAULT_UP=new N(0,1,0),si.DEFAULT_MATRIX_AUTO_UPDATE=!0,si.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var sn=new N,Dn=new N,tc=new N,On=new N,Wr=new N,Xr=new N,su=new N,ic=new N,nc=new N,rc=new N,Js=!1,$n=class n{constructor(e=new N,t=new N,i=new N){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),sn.subVectors(e,t),r.cross(sn);let a=r.lengthSq();return a>0?r.multiplyScalar(1/Math.sqrt(a)):r.set(0,0,0)}static getBarycoord(e,t,i,r,a){sn.subVectors(r,t),Dn.subVectors(i,t),tc.subVectors(e,t);let s=sn.dot(sn),l=sn.dot(Dn),c=sn.dot(tc),h=Dn.dot(Dn),d=Dn.dot(tc),p=s*h-l*l;if(p===0)return a.set(0,0,0),null;let u=1/p,m=(h*c-l*d)*u,_=(s*d-l*c)*u;return a.set(1-m-_,_,m)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,On)!==null&&On.x>=0&&On.y>=0&&On.x+On.y<=1}static getUV(e,t,i,r,a,s,l,c){return Js===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),Js=!0),this.getInterpolation(e,t,i,r,a,s,l,c)}static getInterpolation(e,t,i,r,a,s,l,c){return this.getBarycoord(e,t,i,r,On)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(a,On.x),c.addScaledVector(s,On.y),c.addScaledVector(l,On.z),c)}static isFrontFacing(e,t,i,r){return sn.subVectors(i,t),Dn.subVectors(e,t),sn.cross(Dn).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return sn.subVectors(this.c,this.b),Dn.subVectors(this.a,this.b),.5*sn.cross(Dn).length()}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getUV(e,t,i,r,a){return Js===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),Js=!0),n.getInterpolation(e,this.a,this.b,this.c,t,i,r,a)}getInterpolation(e,t,i,r,a){return n.getInterpolation(e,this.a,this.b,this.c,t,i,r,a)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,r=this.b,a=this.c,s,l;Wr.subVectors(r,i),Xr.subVectors(a,i),ic.subVectors(e,i);let c=Wr.dot(ic),h=Xr.dot(ic);if(c<=0&&h<=0)return t.copy(i);nc.subVectors(e,r);let d=Wr.dot(nc),p=Xr.dot(nc);if(d>=0&&p<=d)return t.copy(r);let u=c*p-d*h;if(u<=0&&c>=0&&d<=0)return s=c/(c-d),t.copy(i).addScaledVector(Wr,s);rc.subVectors(e,a);let m=Wr.dot(rc),_=Xr.dot(rc);if(_>=0&&m<=_)return t.copy(a);let S=m*h-c*_;if(S<=0&&h>=0&&_<=0)return l=h/(h-_),t.copy(i).addScaledVector(Xr,l);let v=d*_-m*p;if(v<=0&&p-d>=0&&m-_>=0)return su.subVectors(a,r),l=(p-d)/(p-d+(m-_)),t.copy(r).addScaledVector(su,l);let E=1/(v+S+u);return s=S*E,l=u*E,t.copy(i).addScaledVector(Wr,s).addScaledVector(Xr,l)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},pp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Jn={h:0,s:0,l:0},Ks={h:0,s:0,l:0};function ac(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+6*(e-n)*t:t<.5?e:t<2/3?n+6*(e-n)*(2/3-t):n}var je=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Qt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(255&e)/255,jt.toWorkingColorSpace(this,t),this}setRGB(e,t,i,r=jt.workingColorSpace){return this.r=e,this.g=t,this.b=i,jt.toWorkingColorSpace(this,r),this}setHSL(e,t,i,r=jt.workingColorSpace){if(e=Pc(e,1),t=xi(t,0,1),i=xi(i,0,1),t===0)this.r=this.g=this.b=i;else{let a=i<=.5?i*(1+t):i+t-i*t,s=2*i-a;this.r=ac(s,a,e+1/3),this.g=ac(s,a,e),this.b=ac(s,a,e-1/3)}return jt.toWorkingColorSpace(this,r),this}setStyle(e,t=Qt){function i(a){a!==void 0&&parseFloat(a)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let a,s=r[1],l=r[2];switch(s){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(l))return i(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,t);if(a=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(l))return i(a[4]),this.setRGB(Math.min(100,parseInt(a[1],10))/100,Math.min(100,parseInt(a[2],10))/100,Math.min(100,parseInt(a[3],10))/100,t);break;case"hsl":case"hsla":if(a=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(l))return i(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let a=r[1],s=a.length;if(s===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,t);if(s===6)return this.setHex(parseInt(a,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Qt){let i=pp[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=sa(e.r),this.g=sa(e.g),this.b=sa(e.b),this}copyLinearToSRGB(e){return this.r=Yl(e.r),this.g=Yl(e.g),this.b=Yl(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Qt){return jt.fromWorkingColorSpace(Ti.copy(this),e),65536*Math.round(xi(255*Ti.r,0,255))+256*Math.round(xi(255*Ti.g,0,255))+Math.round(xi(255*Ti.b,0,255))}getHexString(e=Qt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=jt.workingColorSpace){jt.fromWorkingColorSpace(Ti.copy(this),t);let i=Ti.r,r=Ti.g,a=Ti.b,s=Math.max(i,r,a),l=Math.min(i,r,a),c,h,d=(l+s)/2;if(l===s)c=0,h=0;else{let p=s-l;switch(h=d<=.5?p/(s+l):p/(2-s-l),s){case i:c=(r-a)/p+(r<a?6:0);break;case r:c=(a-i)/p+2;break;case a:c=(i-r)/p+4}c/=6}return e.h=c,e.s=h,e.l=d,e}getRGB(e,t=jt.workingColorSpace){return jt.fromWorkingColorSpace(Ti.copy(this),t),e.r=Ti.r,e.g=Ti.g,e.b=Ti.b,e}getStyle(e=Qt){jt.fromWorkingColorSpace(Ti.copy(this),e);let t=Ti.r,i=Ti.g,r=Ti.b;return e!==Qt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(255*t)},${Math.round(255*i)},${Math.round(255*r)})`}offsetHSL(e,t,i){return this.getHSL(Jn),this.setHSL(Jn.h+e,Jn.s+t,Jn.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Jn),e.getHSL(Ks);let i=as(Jn.h,Ks.h,t),r=as(Jn.s,Ks.s,t),a=as(Jn.l,Ks.l,t);return this.setHSL(i,r,a),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,r=this.b,a=e.elements;return this.r=a[0]*t+a[3]*i+a[6]*r,this.g=a[1]*t+a[4]*i+a[7]*r,this.b=a[2]*t+a[5]*i+a[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ti=new je;je.NAMES=pp;var wf=0,_n=class extends nr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:wf++}),this.uuid=bn(),this.name="",this.type="Material",this.blending=1,this.side=ir,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Sc,this.blendDst=Ec,this.blendEquation=vr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new je(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Br,this.stencilZFail=Br,this.stencilZPass=Br,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r!==void 0?r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i:console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`)}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};function r(a){let s=[];for(let l in a){let c=a[l];delete c.metadata,s.push(c)}return s}if(i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==1&&(i.blending=this.blending),this.side!==ir&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Sc&&(i.blendSrc=this.blendSrc),this.blendDst!==Ec&&(i.blendDst=this.blendDst),this.blendEquation!==vr&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==3&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==519&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Br&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Br&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Br&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData),t){let a=r(e.textures),s=r(e.images);a.length>0&&(i.textures=a),s.length>0&&(i.images=s)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let r=t.length;i=new Array(r);for(let a=0;a!==r;++a)i[a]=t[a].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},li=class extends _n{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new je(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=ip,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},tg=Tf();function Tf(){let n=new ArrayBuffer(4),e=new Float32Array(n),t=new Uint32Array(n),i=new Uint32Array(512),r=new Uint32Array(512);for(let c=0;c<256;++c){let h=c-127;h<-27?(i[c]=0,i[256|c]=32768,r[c]=24,r[256|c]=24):h<-14?(i[c]=1024>>-h-14,i[256|c]=1024>>-h-14|32768,r[c]=-h-1,r[256|c]=-h-1):h<=15?(i[c]=h+15<<10,i[256|c]=h+15<<10|32768,r[c]=13,r[256|c]=13):h<128?(i[c]=31744,i[256|c]=64512,r[c]=24,r[256|c]=24):(i[c]=31744,i[256|c]=64512,r[c]=13,r[256|c]=13)}let a=new Uint32Array(2048),s=new Uint32Array(64),l=new Uint32Array(64);for(let c=1;c<1024;++c){let h=c<<13,d=0;for(;(8388608&h)==0;)h<<=1,d-=8388608;h&=-8388609,d+=947912704,a[c]=h|d}for(let c=1024;c<2048;++c)a[c]=939524096+(c-1024<<13);for(let c=1;c<31;++c)s[c]=c<<23;s[31]=1199570944,s[32]=2147483648;for(let c=33;c<63;++c)s[c]=2147483648+(c-32<<23);s[63]=3347054592;for(let c=1;c<64;++c)c!==32&&(l[c]=1024);return{floatView:e,uint32View:t,baseTable:i,shiftTable:r,mantissaTable:a,exponentTable:s,offsetTable:l}}var ci=new N,Qs=new Ne,it=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Rc,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=Qn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return console.warn("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,a=this.itemSize;r<a;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Qs.fromBufferAttribute(this,t),Qs.applyMatrix3(e),this.setXY(t,Qs.x,Qs.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)ci.fromBufferAttribute(this,t),ci.applyMatrix3(e),this.setXYZ(t,ci.x,ci.y,ci.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)ci.fromBufferAttribute(this,t),ci.applyMatrix4(e),this.setXYZ(t,ci.x,ci.y,ci.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)ci.fromBufferAttribute(this,t),ci.applyNormalMatrix(e),this.setXYZ(t,ci.x,ci.y,ci.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)ci.fromBufferAttribute(this,t),ci.transformDirection(e),this.setXYZ(t,ci.x,ci.y,ci.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=xn(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Xt(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=xn(t,this.array)),t}setX(e,t){return this.normalized&&(t=Xt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=xn(t,this.array)),t}setY(e,t){return this.normalized&&(t=Xt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=xn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Xt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=xn(t,this.array)),t}setW(e,t){return this.normalized&&(t=Xt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=Xt(t,this.array),i=Xt(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=Xt(t,this.array),i=Xt(i,this.array),r=Xt(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,a){return e*=this.itemSize,this.normalized&&(t=Xt(t,this.array),i=Xt(i,this.array),r=Xt(r,this.array),a=Xt(a,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=a,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Rc&&(e.usage=this.usage),e}};var Bo=class extends it{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Fo=class extends it{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var dt=class extends it{constructor(e,t,i){super(new Float32Array(e),t,i)}};var Af=0,Qi=new At,sc=new si,jr=new N,Wi=new cn,Ka=new cn,yi=new N,ft=class n extends nr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Af++}),this.uuid=bn(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(up(e)?Fo:Bo)(e,1):this.index=e,this}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let a=new It().getNormalMatrix(e);i.applyNormalMatrix(a),i.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Qi.makeRotationFromQuaternion(e),this.applyMatrix4(Qi),this}rotateX(e){return Qi.makeRotationX(e),this.applyMatrix4(Qi),this}rotateY(e){return Qi.makeRotationY(e),this.applyMatrix4(Qi),this}rotateZ(e){return Qi.makeRotationZ(e),this.applyMatrix4(Qi),this}translate(e,t,i){return Qi.makeTranslation(e,t,i),this.applyMatrix4(Qi),this}scale(e,t,i){return Qi.makeScale(e,t,i),this.applyMatrix4(Qi),this}lookAt(e){return sc.lookAt(e),sc.updateMatrix(),this.applyMatrix4(sc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(jr).negate(),this.translate(jr.x,jr.y,jr.z),this}setFromPoints(e){let t=[];for(let i=0,r=e.length;i<r;i++){let a=e[i];t.push(a.x,a.y,a.z||0)}return this.setAttribute("position",new dt(t,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new cn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),void this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){let a=t[i];Wi.setFromBufferAttribute(a),this.morphTargetsRelative?(yi.addVectors(this.boundingBox.min,Wi.min),this.boundingBox.expandByPoint(yi),yi.addVectors(this.boundingBox.max,Wi.max),this.boundingBox.expandByPoint(yi)):(this.boundingBox.expandByPoint(Wi.min),this.boundingBox.expandByPoint(Wi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new hn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),void this.boundingSphere.set(new N,1/0);if(e){let i=this.boundingSphere.center;if(Wi.setFromBufferAttribute(e),t)for(let a=0,s=t.length;a<s;a++){let l=t[a];Ka.setFromBufferAttribute(l),this.morphTargetsRelative?(yi.addVectors(Wi.min,Ka.min),Wi.expandByPoint(yi),yi.addVectors(Wi.max,Ka.max),Wi.expandByPoint(yi)):(Wi.expandByPoint(Ka.min),Wi.expandByPoint(Ka.max))}Wi.getCenter(i);let r=0;for(let a=0,s=e.count;a<s;a++)yi.fromBufferAttribute(e,a),r=Math.max(r,i.distanceToSquared(yi));if(t)for(let a=0,s=t.length;a<s;a++){let l=t[a],c=this.morphTargetsRelative;for(let h=0,d=l.count;h<d;h++)yi.fromBufferAttribute(l,h),c&&(jr.fromBufferAttribute(e,h),yi.add(jr)),r=Math.max(r,i.distanceToSquared(yi))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0)return void console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");let i=e.array,r=t.position.array,a=t.normal.array,s=t.uv.array,l=r.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new it(new Float32Array(4*l),4));let c=this.getAttribute("tangent").array,h=[],d=[];for(let ie=0;ie<l;ie++)h[ie]=new N,d[ie]=new N;let p=new N,u=new N,m=new N,_=new Ne,S=new Ne,v=new Ne,E=new N,b=new N;function x(ie,le,V){p.fromArray(r,3*ie),u.fromArray(r,3*le),m.fromArray(r,3*V),_.fromArray(s,2*ie),S.fromArray(s,2*le),v.fromArray(s,2*V),u.sub(p),m.sub(p),S.sub(_),v.sub(_);let ae=1/(S.x*v.y-v.x*S.y);isFinite(ae)&&(E.copy(u).multiplyScalar(v.y).addScaledVector(m,-S.y).multiplyScalar(ae),b.copy(m).multiplyScalar(S.x).addScaledVector(u,-v.x).multiplyScalar(ae),h[ie].add(E),h[le].add(E),h[V].add(E),d[ie].add(b),d[le].add(b),d[V].add(b))}let I=this.groups;I.length===0&&(I=[{start:0,count:i.length}]);for(let ie=0,le=I.length;ie<le;++ie){let V=I[ie],ae=V.start;for(let de=ae,Ce=ae+V.count;de<Ce;de+=3)x(i[de+0],i[de+1],i[de+2])}let D=new N,U=new N,k=new N,K=new N;function Y(ie){k.fromArray(a,3*ie),K.copy(k);let le=h[ie];D.copy(le),D.sub(k.multiplyScalar(k.dot(le))).normalize(),U.crossVectors(K,le);let V=U.dot(d[ie])<0?-1:1;c[4*ie]=D.x,c[4*ie+1]=D.y,c[4*ie+2]=D.z,c[4*ie+3]=V}for(let ie=0,le=I.length;ie<le;++ie){let V=I[ie],ae=V.start;for(let de=ae,Ce=ae+V.count;de<Ce;de+=3)Y(i[de+0]),Y(i[de+1]),Y(i[de+2])}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new it(new Float32Array(3*t.count),3),this.setAttribute("normal",i);else for(let u=0,m=i.count;u<m;u++)i.setXYZ(u,0,0,0);let r=new N,a=new N,s=new N,l=new N,c=new N,h=new N,d=new N,p=new N;if(e)for(let u=0,m=e.count;u<m;u+=3){let _=e.getX(u+0),S=e.getX(u+1),v=e.getX(u+2);r.fromBufferAttribute(t,_),a.fromBufferAttribute(t,S),s.fromBufferAttribute(t,v),d.subVectors(s,a),p.subVectors(r,a),d.cross(p),l.fromBufferAttribute(i,_),c.fromBufferAttribute(i,S),h.fromBufferAttribute(i,v),l.add(d),c.add(d),h.add(d),i.setXYZ(_,l.x,l.y,l.z),i.setXYZ(S,c.x,c.y,c.z),i.setXYZ(v,h.x,h.y,h.z)}else for(let u=0,m=t.count;u<m;u+=3)r.fromBufferAttribute(t,u+0),a.fromBufferAttribute(t,u+1),s.fromBufferAttribute(t,u+2),d.subVectors(s,a),p.subVectors(r,a),d.cross(p),i.setXYZ(u+0,d.x,d.y,d.z),i.setXYZ(u+1,d.x,d.y,d.z),i.setXYZ(u+2,d.x,d.y,d.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)yi.fromBufferAttribute(e,t),yi.normalize(),e.setXYZ(t,yi.x,yi.y,yi.z)}toNonIndexed(){function e(l,c){let h=l.array,d=l.itemSize,p=l.normalized,u=new h.constructor(c.length*d),m=0,_=0;for(let S=0,v=c.length;S<v;S++){m=l.isInterleavedBufferAttribute?c[S]*l.data.stride+l.offset:c[S]*d;for(let E=0;E<d;E++)u[_++]=h[m++]}return new it(u,d,p)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,r=this.attributes;for(let l in r){let c=e(r[l],i);t.setAttribute(l,c)}let a=this.morphAttributes;for(let l in a){let c=[],h=a[l];for(let d=0,p=h.length;d<p;d++){let u=e(h[d],i);c.push(u)}t.morphAttributes[l]=c}t.morphTargetsRelative=this.morphTargetsRelative;let s=this.groups;for(let l=0,c=s.length;l<c;l++){let h=s[l];t.addGroup(h.start,h.count,h.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let h in c)c[h]!==void 0&&(e[h]=c[h]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let c in i){let h=i[c];e.data.attributes[c]=h.toJSON(e.data)}let r={},a=!1;for(let c in this.morphAttributes){let h=this.morphAttributes[c],d=[];for(let p=0,u=h.length;p<u;p++){let m=h[p];d.push(m.toJSON(e.data))}d.length>0&&(r[c]=d,a=!0)}a&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let s=this.groups;s.length>0&&(e.data.groups=JSON.parse(JSON.stringify(s)));let l=this.boundingSphere;return l!==null&&(e.data.boundingSphere={center:l.center.toArray(),radius:l.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone(t));let r=e.attributes;for(let h in r){let d=r[h];this.setAttribute(h,d.clone(t))}let a=e.morphAttributes;for(let h in a){let d=[],p=a[h];for(let u=0,m=p.length;u<m;u++)d.push(p[u].clone(t));this.morphAttributes[h]=d}this.morphTargetsRelative=e.morphTargetsRelative;let s=e.groups;for(let h=0,d=s.length;h<d;h++){let p=s[h];this.addGroup(p.start,p.count,p.materialIndex)}let l=e.boundingBox;l!==null&&(this.boundingBox=l.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},ou=new At,fr=new fa,$s=new hn,lu=new N,Yr=new N,qr=new N,Zr=new N,oc=new N,eo=new N,to=new Ne,io=new Ne,no=new Ne,cu=new N,hu=new N,du=new N,ro=new N,ao=new N,pt=class extends si{constructor(e=new ft,t=new li){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let i=e[t[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let s=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[s]=r}}}}getVertexPosition(e,t){let i=this.geometry,r=i.attributes.position,a=i.morphAttributes.position,s=i.morphTargetsRelative;t.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){eo.set(0,0,0);for(let c=0,h=a.length;c<h;c++){let d=l[c],p=a[c];d!==0&&(oc.fromBufferAttribute(p,e),s?eo.addScaledVector(oc,d):eo.addScaledVector(oc.sub(t),d))}t.add(eo)}return t}raycast(e,t){let i=this.geometry,r=this.material,a=this.matrixWorld;if(r!==void 0){if(i.boundingSphere===null&&i.computeBoundingSphere(),$s.copy(i.boundingSphere),$s.applyMatrix4(a),fr.copy(e.ray).recast(e.near),$s.containsPoint(fr.origin)===!1&&(fr.intersectSphere($s,lu)===null||fr.origin.distanceToSquared(lu)>(e.far-e.near)**2))return;ou.copy(a).invert(),fr.copy(e.ray).applyMatrix4(ou),i.boundingBox!==null&&fr.intersectsBox(i.boundingBox)===!1||this._computeIntersections(e,t,fr)}}_computeIntersections(e,t,i){let r,a=this.geometry,s=this.material,l=a.index,c=a.attributes.position,h=a.attributes.uv,d=a.attributes.uv1,p=a.attributes.normal,u=a.groups,m=a.drawRange;if(l!==null)if(Array.isArray(s))for(let _=0,S=u.length;_<S;_++){let v=u[_],E=s[v.materialIndex];for(let b=Math.max(v.start,m.start),x=Math.min(l.count,Math.min(v.start+v.count,m.start+m.count));b<x;b+=3)r=so(this,E,e,i,h,d,p,l.getX(b),l.getX(b+1),l.getX(b+2)),r&&(r.faceIndex=Math.floor(b/3),r.face.materialIndex=v.materialIndex,t.push(r))}else for(let _=Math.max(0,m.start),S=Math.min(l.count,m.start+m.count);_<S;_+=3)r=so(this,s,e,i,h,d,p,l.getX(_),l.getX(_+1),l.getX(_+2)),r&&(r.faceIndex=Math.floor(_/3),t.push(r));else if(c!==void 0)if(Array.isArray(s))for(let _=0,S=u.length;_<S;_++){let v=u[_],E=s[v.materialIndex];for(let b=Math.max(v.start,m.start),x=Math.min(c.count,Math.min(v.start+v.count,m.start+m.count));b<x;b+=3)r=so(this,E,e,i,h,d,p,b,b+1,b+2),r&&(r.faceIndex=Math.floor(b/3),r.face.materialIndex=v.materialIndex,t.push(r))}else for(let _=Math.max(0,m.start),S=Math.min(c.count,m.start+m.count);_<S;_+=3)r=so(this,s,e,i,h,d,p,_,_+1,_+2),r&&(r.faceIndex=Math.floor(_/3),t.push(r))}};function so(n,e,t,i,r,a,s,l,c,h){n.getVertexPosition(l,Yr),n.getVertexPosition(c,qr),n.getVertexPosition(h,Zr);let d=(function(p,u,m,_,S,v,E,b){let x;if(x=u.side===Ai?_.intersectTriangle(E,v,S,!0,b):_.intersectTriangle(S,v,E,u.side===ir,b),x===null)return null;ao.copy(b),ao.applyMatrix4(p.matrixWorld);let I=m.ray.origin.distanceTo(ao);return I<m.near||I>m.far?null:{distance:I,point:ao.clone(),object:p}})(n,e,t,i,Yr,qr,Zr,ro);if(d){r&&(to.fromBufferAttribute(r,l),io.fromBufferAttribute(r,c),no.fromBufferAttribute(r,h),d.uv=$n.getInterpolation(ro,Yr,qr,Zr,to,io,no,new Ne)),a&&(to.fromBufferAttribute(a,l),io.fromBufferAttribute(a,c),no.fromBufferAttribute(a,h),d.uv1=$n.getInterpolation(ro,Yr,qr,Zr,to,io,no,new Ne),d.uv2=d.uv1),s&&(cu.fromBufferAttribute(s,l),hu.fromBufferAttribute(s,c),du.fromBufferAttribute(s,h),d.normal=$n.getInterpolation(ro,Yr,qr,Zr,cu,hu,du,new N),d.normal.dot(i.direction)>0&&d.normal.multiplyScalar(-1));let p={a:l,b:c,c:h,normal:new N,materialIndex:0};$n.getNormal(Yr,qr,Zr,p.normal),d.face=p}return d}var ji=class n extends ft{constructor(e=1,t=1,i=1,r=1,a=1,s=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:a,depthSegments:s};let l=this;r=Math.floor(r),a=Math.floor(a),s=Math.floor(s);let c=[],h=[],d=[],p=[],u=0,m=0;function _(S,v,E,b,x,I,D,U,k,K,Y){let ie=I/k,le=D/K,V=I/2,ae=D/2,de=U/2,Ce=k+1,Ge=K+1,Me=0,ye=0,Ae=new N;for(let ce=0;ce<Ge;ce++){let ge=ce*le-ae;for(let Xe=0;Xe<Ce;Xe++){let z=Xe*ie-V;Ae[S]=z*b,Ae[v]=ge*x,Ae[E]=de,h.push(Ae.x,Ae.y,Ae.z),Ae[S]=0,Ae[v]=0,Ae[E]=U>0?1:-1,d.push(Ae.x,Ae.y,Ae.z),p.push(Xe/k),p.push(1-ce/K),Me+=1}}for(let ce=0;ce<K;ce++)for(let ge=0;ge<k;ge++){let Xe=u+ge+Ce*ce,z=u+ge+Ce*(ce+1),F=u+(ge+1)+Ce*(ce+1),Z=u+(ge+1)+Ce*ce;c.push(Xe,z,Z),c.push(z,F,Z),ye+=6}l.addGroup(m,ye,Y),m+=ye,u+=Me}_("z","y","x",-1,-1,i,t,e,s,a,0),_("z","y","x",1,-1,i,t,-e,s,a,1),_("x","z","y",1,1,e,i,t,r,s,2),_("x","z","y",1,-1,e,i,-t,r,s,3),_("x","y","z",1,-1,e,t,i,r,a,4),_("x","y","z",-1,-1,e,t,-i,r,a,5),this.setIndex(c),this.setAttribute("position",new dt(h,3)),this.setAttribute("normal",new dt(d,3)),this.setAttribute("uv",new dt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function ga(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let r=n[t][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone():Array.isArray(r)?e[t][i]=r.slice():e[t][i]=r}}return e}function Ii(n){let e={};for(let t=0;t<n.length;t++){let i=ga(n[t]);for(let r in i)e[r]=i[r]}return e}function fp(n){return n.getRenderTarget()===null?n.outputColorSpace:jt.workingColorSpace}var Aa={clone:ga,merge:Ii},Yt=class extends _n{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,this.fragmentShader=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ga(e.uniforms),this.uniformsGroups=(function(t){let i=[];for(let r=0;r<t.length;r++)i.push(t[r].clone());return i})(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let a=this.uniforms[r].value;a&&a.isTexture?t.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[r]={type:"m4",value:a.toArray()}:t.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},us=class extends si{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new At,this.projectionMatrix=new At,this.projectionMatrixInverse=new At,this.coordinateSystem=ua}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ei=class extends us{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=2*pa*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(.5*aa*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return 2*pa*Math.atan(Math.tan(.5*aa*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(e,t,i,r,a,s){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=a,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(.5*aa*this.fov)/this.zoom,i=2*t,r=this.aspect*i,a=-.5*r,s=this.view;if(this.view!==null&&this.view.enabled){let c=s.fullWidth,h=s.fullHeight;a+=s.offsetX*r/c,t-=s.offsetY*i/h,r*=s.width/c,i*=s.height/h}let l=this.filmOffset;l!==0&&(a+=e*l/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+r,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Jr=-90,Dc=class extends si{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Ei(Jr,1,e,t);r.layers=this.layers,this.add(r);let a=new Ei(Jr,1,e,t);a.layers=this.layers,this.add(a);let s=new Ei(Jr,1,e,t);s.layers=this.layers,this.add(s);let l=new Ei(Jr,1,e,t);l.layers=this.layers,this.add(l);let c=new Ei(Jr,1,e,t);c.layers=this.layers,this.add(c);let h=new Ei(Jr,1,e,t);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,r,a,s,l,c]=t;for(let h of t)this.remove(h);if(e===ua)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),s.up.set(0,0,1),s.lookAt(0,-1,0),l.up.set(0,1,0),l.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else{if(e!==Po)throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),s.up.set(0,0,-1),s.lookAt(0,-1,0),l.up.set(0,-1,0),l.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1)}for(let h of t)this.add(h),h.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[a,s,l,c,h,d]=this.children,p=e.getRenderTarget(),u=e.getActiveCubeFace(),m=e.getActiveMipmapLevel(),_=e.xr.enabled;e.xr.enabled=!1;let S=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,r),e.render(t,a),e.setRenderTarget(i,1,r),e.render(t,s),e.setRenderTarget(i,2,r),e.render(t,l),e.setRenderTarget(i,3,r),e.render(t,c),e.setRenderTarget(i,4,r),e.render(t,h),i.texture.generateMipmaps=S,e.setRenderTarget(i,5,r),e.render(t,d),e.setRenderTarget(p,u,m),e.xr.enabled=_,i.texture.needsPMREMUpdate=!0}},Ho=class extends Fi{constructor(e,t,i,r,a,s,l,c,h,d){super(e=e!==void 0?e:[],t=t!==void 0?t:la,i,r,a,s,l,c,h,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Oc=class extends Di{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];t.encoding!==void 0&&(ss("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),t.colorSpace=t.encoding===Sr?Qt:yn),this.texture=new Ho(r,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0&&t.generateMipmaps,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Si}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new ji(5,5,5),a=new Yt({name:"CubemapFromEquirect",uniforms:ga(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Ai,blending:0});a.uniforms.tEquirect.value=t;let s=new pt(r,a),l=t.minFilter;return t.minFilter===ha&&(t.minFilter=Si),new Dc(1,10,this).update(e,s),t.minFilter=l,s.geometry.dispose(),s.material.dispose(),this}clear(e,t,i,r){let a=e.getRenderTarget();for(let s=0;s<6;s++)e.setRenderTarget(this,s),e.clear(t,i,r);e.setRenderTarget(a)}},lc=new N,Rf=new N,Cf=new It,Bn=class{constructor(e=new N(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let r=lc.subVectors(i,t).cross(Rf.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(lc),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return a<0||a>1?null:t.copy(e.start).addScaledVector(i,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||Cf.getNormalMatrix(e),r=this.coplanarPoint(lc).applyMatrix4(e),a=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(a),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},mr=new hn,oo=new N,va=class{constructor(e=new Bn,t=new Bn,i=new Bn,r=new Bn,a=new Bn,s=new Bn){this.planes=[e,t,i,r,a,s]}set(e,t,i,r,a,s){let l=this.planes;return l[0].copy(e),l[1].copy(t),l[2].copy(i),l[3].copy(r),l[4].copy(a),l[5].copy(s),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=2e3){let i=this.planes,r=e.elements,a=r[0],s=r[1],l=r[2],c=r[3],h=r[4],d=r[5],p=r[6],u=r[7],m=r[8],_=r[9],S=r[10],v=r[11],E=r[12],b=r[13],x=r[14],I=r[15];if(i[0].setComponents(c-a,u-h,v-m,I-E).normalize(),i[1].setComponents(c+a,u+h,v+m,I+E).normalize(),i[2].setComponents(c+s,u+d,v+_,I+b).normalize(),i[3].setComponents(c-s,u-d,v-_,I-b).normalize(),i[4].setComponents(c-l,u-p,v-S,I-x).normalize(),t===ua)i[5].setComponents(c+l,u+p,v+S,I+x).normalize();else{if(t!==Po)throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);i[5].setComponents(l,p,S,x).normalize()}return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),mr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),mr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(mr)}intersectsSprite(e){return mr.center.set(0,0,0),mr.radius=.7071067811865476,mr.applyMatrix4(e.matrixWorld),this.intersectsSphere(mr)}intersectsSphere(e){let t=this.planes,i=e.center,r=-e.radius;for(let a=0;a<6;a++)if(t[a].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let r=t[i];if(oo.x=r.normal.x>0?e.max.x:e.min.x,oo.y=r.normal.y>0?e.max.y:e.min.y,oo.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(oo)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function mp(){let n=null,e=!1,t=null,i=null;function r(a,s){t(a,s),i=n.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(a){t=a},setContext:function(a){n=a}}}function Pf(n,e){let t=e.isWebGL2,i=new WeakMap;return{get:function(r){return r.isInterleavedBufferAttribute&&(r=r.data),i.get(r)},remove:function(r){r.isInterleavedBufferAttribute&&(r=r.data);let a=i.get(r);a&&(n.deleteBuffer(a.buffer),i.delete(r))},update:function(r,a){if(r.isGLBufferAttribute){let l=i.get(r);return void((!l||l.version<r.version)&&i.set(r,{buffer:r.buffer,type:r.type,bytesPerElement:r.elementSize,version:r.version}))}r.isInterleavedBufferAttribute&&(r=r.data);let s=i.get(r);if(s===void 0)i.set(r,(function(l,c){let h=l.array,d=l.usage,p=h.byteLength,u=n.createBuffer(),m;if(n.bindBuffer(c,u),n.bufferData(c,h,d),l.onUploadCallback(),h instanceof Float32Array)m=n.FLOAT;else if(h instanceof Uint16Array)if(l.isFloat16BufferAttribute){if(!t)throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");m=n.HALF_FLOAT}else m=n.UNSIGNED_SHORT;else if(h instanceof Int16Array)m=n.SHORT;else if(h instanceof Uint32Array)m=n.UNSIGNED_INT;else if(h instanceof Int32Array)m=n.INT;else if(h instanceof Int8Array)m=n.BYTE;else if(h instanceof Uint8Array)m=n.UNSIGNED_BYTE;else{if(!(h instanceof Uint8ClampedArray))throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);m=n.UNSIGNED_BYTE}return{buffer:u,type:m,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:p}})(r,a));else if(s.version<r.version){if(s.size!==r.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");(function(l,c,h){let d=c.array,p=c._updateRange,u=c.updateRanges;if(n.bindBuffer(h,l),p.count===-1&&u.length===0&&n.bufferSubData(h,0,d),u.length!==0){for(let m=0,_=u.length;m<_;m++){let S=u[m];t?n.bufferSubData(h,S.start*d.BYTES_PER_ELEMENT,d,S.start,S.count):n.bufferSubData(h,S.start*d.BYTES_PER_ELEMENT,d.subarray(S.start,S.start+S.count))}c.clearUpdateRanges()}p.count!==-1&&(t?n.bufferSubData(h,p.offset*d.BYTES_PER_ELEMENT,d,p.offset,p.count):n.bufferSubData(h,p.offset*d.BYTES_PER_ELEMENT,d.subarray(p.offset,p.offset+p.count)),p.count=-1),c.onUploadCallback()})(s.buffer,r,a),s.version=r.version}}}}var Ri=class n extends ft{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};let a=e/2,s=t/2,l=Math.floor(i),c=Math.floor(r),h=l+1,d=c+1,p=e/l,u=t/c,m=[],_=[],S=[],v=[];for(let E=0;E<d;E++){let b=E*u-s;for(let x=0;x<h;x++){let I=x*p-a;_.push(I,-b,0),S.push(0,0,1),v.push(x/l),v.push(1-E/c)}}for(let E=0;E<c;E++)for(let b=0;b<l;b++){let x=b+h*E,I=b+h*(E+1),D=b+1+h*(E+1),U=b+1+h*E;m.push(x,I,U),m.push(I,D,U)}this.setIndex(m),this.setAttribute("position",new dt(_,3)),this.setAttribute("normal",new dt(S,3)),this.setAttribute("uv",new dt(v,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},Tt={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
}`},Ye={common:{diffuse:{value:new je(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new It},alphaMap:{value:null},alphaMapTransform:{value:new It},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new It}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new It}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new It}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new It},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new It},normalScale:{value:new Ne(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new It},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new It}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new It}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new It}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new je(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new je(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new It},alphaTest:{value:0},uvTransform:{value:new It}},sprite:{diffuse:{value:new je(16777215)},opacity:{value:1},center:{value:new Ne(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new It},alphaMap:{value:null},alphaMapTransform:{value:new It},alphaTest:{value:0}}},gn={basic:{uniforms:Ii([Ye.common,Ye.specularmap,Ye.envmap,Ye.aomap,Ye.lightmap,Ye.fog]),vertexShader:Tt.meshbasic_vert,fragmentShader:Tt.meshbasic_frag},lambert:{uniforms:Ii([Ye.common,Ye.specularmap,Ye.envmap,Ye.aomap,Ye.lightmap,Ye.emissivemap,Ye.bumpmap,Ye.normalmap,Ye.displacementmap,Ye.fog,Ye.lights,{emissive:{value:new je(0)}}]),vertexShader:Tt.meshlambert_vert,fragmentShader:Tt.meshlambert_frag},phong:{uniforms:Ii([Ye.common,Ye.specularmap,Ye.envmap,Ye.aomap,Ye.lightmap,Ye.emissivemap,Ye.bumpmap,Ye.normalmap,Ye.displacementmap,Ye.fog,Ye.lights,{emissive:{value:new je(0)},specular:{value:new je(1118481)},shininess:{value:30}}]),vertexShader:Tt.meshphong_vert,fragmentShader:Tt.meshphong_frag},standard:{uniforms:Ii([Ye.common,Ye.envmap,Ye.aomap,Ye.lightmap,Ye.emissivemap,Ye.bumpmap,Ye.normalmap,Ye.displacementmap,Ye.roughnessmap,Ye.metalnessmap,Ye.fog,Ye.lights,{emissive:{value:new je(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Tt.meshphysical_vert,fragmentShader:Tt.meshphysical_frag},toon:{uniforms:Ii([Ye.common,Ye.aomap,Ye.lightmap,Ye.emissivemap,Ye.bumpmap,Ye.normalmap,Ye.displacementmap,Ye.gradientmap,Ye.fog,Ye.lights,{emissive:{value:new je(0)}}]),vertexShader:Tt.meshtoon_vert,fragmentShader:Tt.meshtoon_frag},matcap:{uniforms:Ii([Ye.common,Ye.bumpmap,Ye.normalmap,Ye.displacementmap,Ye.fog,{matcap:{value:null}}]),vertexShader:Tt.meshmatcap_vert,fragmentShader:Tt.meshmatcap_frag},points:{uniforms:Ii([Ye.points,Ye.fog]),vertexShader:Tt.points_vert,fragmentShader:Tt.points_frag},dashed:{uniforms:Ii([Ye.common,Ye.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Tt.linedashed_vert,fragmentShader:Tt.linedashed_frag},depth:{uniforms:Ii([Ye.common,Ye.displacementmap]),vertexShader:Tt.depth_vert,fragmentShader:Tt.depth_frag},normal:{uniforms:Ii([Ye.common,Ye.bumpmap,Ye.normalmap,Ye.displacementmap,{opacity:{value:1}}]),vertexShader:Tt.meshnormal_vert,fragmentShader:Tt.meshnormal_frag},sprite:{uniforms:Ii([Ye.sprite,Ye.fog]),vertexShader:Tt.sprite_vert,fragmentShader:Tt.sprite_frag},background:{uniforms:{uvTransform:{value:new It},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Tt.background_vert,fragmentShader:Tt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:Tt.backgroundCube_vert,fragmentShader:Tt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Tt.cube_vert,fragmentShader:Tt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Tt.equirect_vert,fragmentShader:Tt.equirect_frag},distanceRGBA:{uniforms:Ii([Ye.common,Ye.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Tt.distanceRGBA_vert,fragmentShader:Tt.distanceRGBA_frag},shadow:{uniforms:Ii([Ye.lights,Ye.fog,{color:{value:new je(0)},opacity:{value:1}}]),vertexShader:Tt.shadow_vert,fragmentShader:Tt.shadow_frag}};gn.physical={uniforms:Ii([gn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new It},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new It},clearcoatNormalScale:{value:new Ne(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new It},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new It},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new It},sheen:{value:0},sheenColor:{value:new je(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new It},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new It},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new It},transmissionSamplerSize:{value:new Ne},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new It},attenuationDistance:{value:0},attenuationColor:{value:new je(0)},specularColor:{value:new je(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new It},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new It},anisotropyVector:{value:new Ne},anisotropyMap:{value:null},anisotropyMapTransform:{value:new It}}]),vertexShader:Tt.meshphysical_vert,fragmentShader:Tt.meshphysical_frag};var lo={r:0,b:0,g:0};function Lf(n,e,t,i,r,a,s){let l=new je(0),c,h,d=a===!0?0:1,p=null,u=0,m=null;function _(S,v){S.getRGB(lo,fp(n)),i.buffers.color.setClear(lo.r,lo.g,lo.b,v,s)}return{getClearColor:function(){return l},setClearColor:function(S,v=1){l.set(S),d=v,_(l,d)},getClearAlpha:function(){return d},setClearAlpha:function(S){d=S,_(l,d)},render:function(S,v){let E=!1,b=v.isScene===!0?v.background:null;b&&b.isTexture&&(b=(v.backgroundBlurriness>0?t:e).get(b)),b===null?_(l,d):b&&b.isColor&&(_(b,1),E=!0);let x=n.xr.getEnvironmentBlendMode();x==="additive"?i.buffers.color.setClear(0,0,0,1,s):x==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,s),(n.autoClear||E)&&n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil),b&&(b.isCubeTexture||b.mapping===tl)?(h===void 0&&(h=new pt(new ji(1,1,1),new Yt({name:"BackgroundCubeMaterial",uniforms:ga(gn.backgroundCube.uniforms),vertexShader:gn.backgroundCube.vertexShader,fragmentShader:gn.backgroundCube.fragmentShader,side:Ai,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(I,D,U){this.matrixWorld.copyPosition(U.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(h)),h.material.uniforms.envMap.value=b,h.material.uniforms.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,h.material.toneMapped=jt.getTransfer(b.colorSpace)!==ei,p===b&&u===b.version&&m===n.toneMapping||(h.material.needsUpdate=!0,p=b,u=b.version,m=n.toneMapping),h.layers.enableAll(),S.unshift(h,h.geometry,h.material,0,0,null)):b&&b.isTexture&&(c===void 0&&(c=new pt(new Ri(2,2),new Yt({name:"BackgroundMaterial",uniforms:ga(gn.background.uniforms),vertexShader:gn.background.vertexShader,fragmentShader:gn.background.fragmentShader,side:ir,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=b,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.toneMapped=jt.getTransfer(b.colorSpace)!==ei,b.matrixAutoUpdate===!0&&b.updateMatrix(),c.material.uniforms.uvTransform.value.copy(b.matrix),p===b&&u===b.version&&m===n.toneMapping||(c.material.needsUpdate=!0,p=b,u=b.version,m=n.toneMapping),c.layers.enableAll(),S.unshift(c,c.geometry,c.material,0,0,null))}}}function If(n,e,t,i){let r=n.getParameter(n.MAX_VERTEX_ATTRIBS),a=i.isWebGL2?null:e.get("OES_vertex_array_object"),s=i.isWebGL2||a!==null,l={},c=m(null),h=c,d=!1;function p(D){return i.isWebGL2?n.bindVertexArray(D):a.bindVertexArrayOES(D)}function u(D){return i.isWebGL2?n.deleteVertexArray(D):a.deleteVertexArrayOES(D)}function m(D){let U=[],k=[],K=[];for(let Y=0;Y<r;Y++)U[Y]=0,k[Y]=0,K[Y]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:k,attributeDivisors:K,object:D,attributes:{},index:null}}function _(){let D=h.newAttributes;for(let U=0,k=D.length;U<k;U++)D[U]=0}function S(D){v(D,0)}function v(D,U){let k=h.newAttributes,K=h.enabledAttributes,Y=h.attributeDivisors;k[D]=1,K[D]===0&&(n.enableVertexAttribArray(D),K[D]=1),Y[D]!==U&&((i.isWebGL2?n:e.get("ANGLE_instanced_arrays"))[i.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](D,U),Y[D]=U)}function E(){let D=h.newAttributes,U=h.enabledAttributes;for(let k=0,K=U.length;k<K;k++)U[k]!==D[k]&&(n.disableVertexAttribArray(k),U[k]=0)}function b(D,U,k,K,Y,ie,le){le===!0?n.vertexAttribIPointer(D,U,k,Y,ie):n.vertexAttribPointer(D,U,k,K,Y,ie)}function x(){I(),d=!0,h!==c&&(h=c,p(h.object))}function I(){c.geometry=null,c.program=null,c.wireframe=!1}return{setup:function(D,U,k,K,Y){let ie=!1;if(s){let le=(function(V,ae,de){let Ce=de.wireframe===!0,Ge=l[V.id];Ge===void 0&&(Ge={},l[V.id]=Ge);let Me=Ge[ae.id];Me===void 0&&(Me={},Ge[ae.id]=Me);let ye=Me[Ce];return ye===void 0&&(ye=m(i.isWebGL2?n.createVertexArray():a.createVertexArrayOES()),Me[Ce]=ye),ye})(K,k,U);h!==le&&(h=le,p(h.object)),ie=(function(V,ae,de,Ce){let Ge=h.attributes,Me=ae.attributes,ye=0,Ae=de.getAttributes();for(let ce in Ae)if(Ae[ce].location>=0){let ge=Ge[ce],Xe=Me[ce];if(Xe===void 0&&(ce==="instanceMatrix"&&V.instanceMatrix&&(Xe=V.instanceMatrix),ce==="instanceColor"&&V.instanceColor&&(Xe=V.instanceColor)),ge===void 0||ge.attribute!==Xe||Xe&&ge.data!==Xe.data)return!0;ye++}return h.attributesNum!==ye||h.index!==Ce})(D,K,k,Y),ie&&(function(V,ae,de,Ce){let Ge={},Me=ae.attributes,ye=0,Ae=de.getAttributes();for(let ce in Ae)if(Ae[ce].location>=0){let ge=Me[ce];ge===void 0&&(ce==="instanceMatrix"&&V.instanceMatrix&&(ge=V.instanceMatrix),ce==="instanceColor"&&V.instanceColor&&(ge=V.instanceColor));let Xe={};Xe.attribute=ge,ge&&ge.data&&(Xe.data=ge.data),Ge[ce]=Xe,ye++}h.attributes=Ge,h.attributesNum=ye,h.index=Ce})(D,K,k,Y)}else{let le=U.wireframe===!0;h.geometry===K.id&&h.program===k.id&&h.wireframe===le||(h.geometry=K.id,h.program=k.id,h.wireframe=le,ie=!0)}Y!==null&&t.update(Y,n.ELEMENT_ARRAY_BUFFER),(ie||d)&&(d=!1,(function(le,V,ae,de){if(i.isWebGL2===!1&&(le.isInstancedMesh||de.isInstancedBufferGeometry)&&e.get("ANGLE_instanced_arrays")===null)return;_();let Ce=de.attributes,Ge=ae.getAttributes(),Me=V.defaultAttributeValues;for(let ye in Ge){let Ae=Ge[ye];if(Ae.location>=0){let ce=Ce[ye];if(ce===void 0&&(ye==="instanceMatrix"&&le.instanceMatrix&&(ce=le.instanceMatrix),ye==="instanceColor"&&le.instanceColor&&(ce=le.instanceColor)),ce!==void 0){let ge=ce.normalized,Xe=ce.itemSize,z=t.get(ce);if(z===void 0)continue;let F=z.buffer,Z=z.type,fe=z.bytesPerElement,q=i.isWebGL2===!0&&(Z===n.INT||Z===n.UNSIGNED_INT||ce.gpuType===rp);if(ce.isInterleavedBufferAttribute){let ve=ce.data,J=ve.stride,ee=ce.offset;if(ve.isInstancedInterleavedBuffer){for(let pe=0;pe<Ae.locationSize;pe++)v(Ae.location+pe,ve.meshPerAttribute);le.isInstancedMesh!==!0&&de._maxInstanceCount===void 0&&(de._maxInstanceCount=ve.meshPerAttribute*ve.count)}else for(let pe=0;pe<Ae.locationSize;pe++)S(Ae.location+pe);n.bindBuffer(n.ARRAY_BUFFER,F);for(let pe=0;pe<Ae.locationSize;pe++)b(Ae.location+pe,Xe/Ae.locationSize,Z,ge,J*fe,(ee+Xe/Ae.locationSize*pe)*fe,q)}else{if(ce.isInstancedBufferAttribute){for(let ve=0;ve<Ae.locationSize;ve++)v(Ae.location+ve,ce.meshPerAttribute);le.isInstancedMesh!==!0&&de._maxInstanceCount===void 0&&(de._maxInstanceCount=ce.meshPerAttribute*ce.count)}else for(let ve=0;ve<Ae.locationSize;ve++)S(Ae.location+ve);n.bindBuffer(n.ARRAY_BUFFER,F);for(let ve=0;ve<Ae.locationSize;ve++)b(Ae.location+ve,Xe/Ae.locationSize,Z,ge,Xe*fe,Xe/Ae.locationSize*ve*fe,q)}}else if(Me!==void 0){let ge=Me[ye];if(ge!==void 0)switch(ge.length){case 2:n.vertexAttrib2fv(Ae.location,ge);break;case 3:n.vertexAttrib3fv(Ae.location,ge);break;case 4:n.vertexAttrib4fv(Ae.location,ge);break;default:n.vertexAttrib1fv(Ae.location,ge)}}}}E()})(D,U,k,K),Y!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(Y).buffer))},reset:x,resetDefaultState:I,dispose:function(){x();for(let D in l){let U=l[D];for(let k in U){let K=U[k];for(let Y in K)u(K[Y].object),delete K[Y];delete U[k]}delete l[D]}},releaseStatesOfGeometry:function(D){if(l[D.id]===void 0)return;let U=l[D.id];for(let k in U){let K=U[k];for(let Y in K)u(K[Y].object),delete K[Y];delete U[k]}delete l[D.id]},releaseStatesOfProgram:function(D){for(let U in l){let k=l[U];if(k[D.id]===void 0)continue;let K=k[D.id];for(let Y in K)u(K[Y].object),delete K[Y];delete k[D.id]}},initAttributes:_,enableAttribute:S,disableUnusedAttributes:E}}function Uf(n,e,t,i){let r=i.isWebGL2,a;this.setMode=function(s){a=s},this.render=function(s,l){n.drawArrays(a,s,l),t.update(l,a,1)},this.renderInstances=function(s,l,c){if(c===0)return;let h,d;if(r)h=n,d="drawArraysInstanced";else if(h=e.get("ANGLE_instanced_arrays"),d="drawArraysInstancedANGLE",h===null)return void console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");h[d](a,s,l,c),t.update(l,a,c)},this.renderMultiDraw=function(s,l,c){if(c===0)return;let h=e.get("WEBGL_multi_draw");if(h===null)for(let d=0;d<c;d++)this.render(s[d],l[d]);else{h.multiDrawArraysWEBGL(a,s,0,l,0,c);let d=0;for(let p=0;p<c;p++)d+=l[p];t.update(d,a,1)}}}function Df(n,e,t){let i;function r(I){if(I==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";I="mediump"}return I==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let a=typeof WebGL2RenderingContext<"u"&&n.constructor.name==="WebGL2RenderingContext",s=t.precision!==void 0?t.precision:"highp",l=r(s);l!==s&&(console.warn("THREE.WebGLRenderer:",s,"not supported, using",l,"instead."),s=l);let c=a||e.has("WEBGL_draw_buffers"),h=t.logarithmicDepthBuffer===!0,d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),p=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),u=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),_=n.getParameter(n.MAX_VERTEX_ATTRIBS),S=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),v=n.getParameter(n.MAX_VARYING_VECTORS),E=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),b=p>0,x=a||e.has("OES_texture_float");return{isWebGL2:a,drawBuffers:c,getMaxAnisotropy:function(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let I=e.get("EXT_texture_filter_anisotropic");i=n.getParameter(I.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:r,precision:s,logarithmicDepthBuffer:h,maxTextures:d,maxVertexTextures:p,maxTextureSize:u,maxCubemapSize:m,maxAttributes:_,maxVertexUniforms:S,maxVaryings:v,maxFragmentUniforms:E,vertexTextures:b,floatFragmentTextures:x,floatVertexTextures:b&&x,maxSamples:a?n.getParameter(n.MAX_SAMPLES):0}}function Of(n){let e=this,t=null,i=0,r=!1,a=!1,s=new Bn,l=new It,c={value:null,needsUpdate:!1};function h(d,p,u,m){let _=d!==null?d.length:0,S=null;if(_!==0){if(S=c.value,m!==!0||S===null){let v=u+4*_,E=p.matrixWorldInverse;l.getNormalMatrix(E),(S===null||S.length<v)&&(S=new Float32Array(v));for(let b=0,x=u;b!==_;++b,x+=4)s.copy(d[b]).applyMatrix4(E,l),s.normal.toArray(S,x),S[x+3]=s.constant}c.value=S,c.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,S}this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,p){let u=d.length!==0||p||i!==0||r;return r=p,i=d.length,u},this.beginShadows=function(){a=!0,h(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(d,p){t=h(d,p,0)},this.setState=function(d,p,u){let m=d.clippingPlanes,_=d.clipIntersection,S=d.clipShadows,v=n.get(d);if(!r||m===null||m.length===0||a&&!S)a?h(null):(function(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0})();else{let E=a?0:i,b=4*E,x=v.clippingState||null;c.value=x,x=h(m,p,b,u);for(let I=0;I!==b;++I)x[I]=t[I];v.clippingState=x,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=E}}}function Nf(n){let e=new WeakMap;function t(r,a){return a===wc?r.mapping=la:a===Tc&&(r.mapping=ca),r}function i(r){let a=r.target;a.removeEventListener("dispose",i);let s=e.get(a);s!==void 0&&(e.delete(a),s.dispose())}return{get:function(r){if(r&&r.isTexture){let a=r.mapping;if(a===wc||a===Tc){if(e.has(r))return t(e.get(r).texture,r.mapping);{let s=r.image;if(s&&s.height>0){let l=new Oc(s.height/2);return l.fromEquirectangularTexture(n,r),e.set(r,l),r.addEventListener("dispose",i),t(l.texture,r.mapping)}return null}}}return r},dispose:function(){e=new WeakMap}}}var ya=class extends us{constructor(e=-1,t=1,i=1,r=-1,a=.1,s=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=a,this.far=s,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,a,s){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=a,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,a=i-e,s=i+e,l=r+t,c=r-t;if(this.view!==null&&this.view.enabled){let h=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=h*this.view.offsetX,s=a+h*this.view.width,l-=d*this.view.offsetY,c=l-d*this.view.height}this.projectionMatrix.makeOrthographic(a,s,l,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},uu=[.125,.215,.35,.446,.526,.582],Qa=20,cc=new ya,pu=new je,hc=null,dc=0,uc=0,gr=(1+Math.sqrt(5))/2,Kr=1/gr,fu=[new N(1,1,1),new N(-1,1,1),new N(1,1,-1),new N(-1,1,-1),new N(0,gr,Kr),new N(0,gr,-Kr),new N(Kr,0,gr),new N(-Kr,0,gr),new N(gr,Kr,0),new N(-gr,Kr,0)],xa=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,r=100){hc=this._renderer.getRenderTarget(),dc=this._renderer.getActiveCubeFace(),uc=this._renderer.getActiveMipmapLevel(),this._setSize(256);let a=this._allocateTargets();return a.depthBuffer=!0,this._sceneToCubeUV(e,i,r,a),t>0&&this._blur(a,0,0,t),this._applyPMREM(a),this._cleanup(a),a}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=vu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=gu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(hc,dc,uc),e.scissorTest=!1,co(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===la||e.mapping===ca?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),hc=this._renderer.getRenderTarget(),dc=this._renderer.getActiveCubeFace(),uc=this._renderer.getActiveMipmapLevel();let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:Si,minFilter:Si,generateMipmaps:!1,type:ln,format:vn,colorSpace:Hn,depthBuffer:!1},r=mu(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=mu(e,t,i);let{_lodMax:a}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=(function(s){let l=[],c=[],h=[],d=s,p=s-4+1+uu.length;for(let u=0;u<p;u++){let m=Math.pow(2,d);c.push(m);let _=1/m;u>s-4?_=uu[u-s+4-1]:u===0&&(_=0),h.push(_);let S=1/(m-2),v=-S,E=1+S,b=[v,v,E,v,E,E,v,v,E,E,v,E],x=6,I=6,D=3,U=2,k=1,K=new Float32Array(D*I*x),Y=new Float32Array(U*I*x),ie=new Float32Array(k*I*x);for(let V=0;V<x;V++){let ae=V%3*2/3-1,de=V>2?0:-1,Ce=[ae,de,0,ae+2/3,de,0,ae+2/3,de+1,0,ae,de,0,ae+2/3,de+1,0,ae,de+1,0];K.set(Ce,D*I*V),Y.set(b,U*I*V);let Ge=[V,V,V,V,V,V];ie.set(Ge,k*I*V)}let le=new ft;le.setAttribute("position",new it(K,D)),le.setAttribute("uv",new it(Y,U)),le.setAttribute("faceIndex",new it(ie,k)),l.push(le),d>4&&d--}return{lodPlanes:l,sizeLods:c,sigmas:h}})(a)),this._blurMaterial=(function(s,l,c){let h=new Float32Array(Qa),d=new N(0,1,0);return new Yt({name:"SphericalGaussianBlur",defines:{n:Qa,CUBEUV_TEXEL_WIDTH:1/l,CUBEUV_TEXEL_HEIGHT:1/c,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:h},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:d}},vertexShader:Ph(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})})(a,e,t)}return r}_compileMaterial(e){let t=new pt(this._lodPlanes[0],e);this._renderer.compile(t,cc)}_sceneToCubeUV(e,t,i,r){let a=new Ei(90,1,t,i),s=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],c=this._renderer,h=c.autoClear,d=c.toneMapping;c.getClearColor(pu),c.toneMapping=er,c.autoClear=!1;let p=new li({name:"PMREM.Background",side:Ai,depthWrite:!1,depthTest:!1}),u=new pt(new ji,p),m=!1,_=e.background;_?_.isColor&&(p.color.copy(_),e.background=null,m=!0):(p.color.copy(pu),m=!0);for(let S=0;S<6;S++){let v=S%3;v===0?(a.up.set(0,s[S],0),a.lookAt(l[S],0,0)):v===1?(a.up.set(0,0,s[S]),a.lookAt(0,l[S],0)):(a.up.set(0,s[S],0),a.lookAt(0,0,l[S]));let E=this._cubeSize;co(r,v*E,S>2?E:0,E,E),c.setRenderTarget(r),m&&c.render(u,a),c.render(e,a)}u.geometry.dispose(),u.material.dispose(),c.toneMapping=d,c.autoClear=h,e.background=_}_textureToCubeUV(e,t){let i=this._renderer,r=e.mapping===la||e.mapping===ca;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=vu()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=gu());let a=r?this._cubemapMaterial:this._equirectMaterial,s=new pt(this._lodPlanes[0],a);a.uniforms.envMap.value=e;let l=this._cubeSize;co(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(s,cc)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;for(let r=1;r<this._lodPlanes.length;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),s=fu[(r-1)%fu.length];this._blur(e,r-1,r,a,s)}t.autoClear=i}_blur(e,t,i,r,a){let s=this._pingPongRenderTarget;this._halfBlur(e,s,t,i,r,"latitudinal",a),this._halfBlur(s,e,i,i,r,"longitudinal",a)}_halfBlur(e,t,i,r,a,s,l){let c=this._renderer,h=this._blurMaterial;s!=="latitudinal"&&s!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let d=new pt(this._lodPlanes[r],h),p=h.uniforms,u=this._sizeLods[i]-1,m=isFinite(a)?Math.PI/(2*u):2*Math.PI/39,_=a/m,S=isFinite(a)?1+Math.floor(3*_):Qa;S>Qa&&console.warn(`sigmaRadians, ${a}, is too large and will clip, as it requested ${S} samples when the maximum is set to 20`);let v=[],E=0;for(let I=0;I<Qa;++I){let D=I/_,U=Math.exp(-D*D/2);v.push(U),I===0?E+=U:I<S&&(E+=2*U)}for(let I=0;I<v.length;I++)v[I]=v[I]/E;p.envMap.value=e.texture,p.samples.value=S,p.weights.value=v,p.latitudinal.value=s==="latitudinal",l&&(p.poleAxis.value=l);let{_lodMax:b}=this;p.dTheta.value=m,p.mipInt.value=b-i;let x=this._sizeLods[r];co(t,3*x*(r>b-4?r-b+4:0),4*(this._cubeSize-x),3*x,2*x),c.setRenderTarget(t),c.render(d,cc)}};function mu(n,e,t){let i=new Di(n,e,t);return i.texture.mapping=tl,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function co(n,e,t,i,r){n.viewport.set(e,t,i,r),n.scissor.set(e,t,i,r)}function gu(){return new Yt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ph(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}function vu(){return new Yt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ph(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function Ph(){return`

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
	`}function Bf(n){let e=new WeakMap,t=null;function i(r){let a=r.target;a.removeEventListener("dispose",i);let s=e.get(a);s!==void 0&&(e.delete(a),s.dispose())}return{get:function(r){if(r&&r.isTexture){let a=r.mapping,s=a===wc||a===Tc,l=a===la||a===ca;if(s||l){if(r.isRenderTargetTexture&&r.needsPMREMUpdate===!0){r.needsPMREMUpdate=!1;let c=e.get(r);return t===null&&(t=new xa(n)),c=s?t.fromEquirectangular(r,c):t.fromCubemap(r,c),e.set(r,c),c.texture}if(e.has(r))return e.get(r).texture;{let c=r.image;if(s&&c&&c.height>0||l&&c&&(function(h){let d=0,p=6;for(let u=0;u<p;u++)h[u]!==void 0&&d++;return d===p})(c)){t===null&&(t=new xa(n));let h=s?t.fromEquirectangular(r):t.fromCubemap(r);return e.set(r,h),r.addEventListener("dispose",i),h.texture}return null}}}return r},dispose:function(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}}}function Ff(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let r;switch(i){case"WEBGL_depth_texture":r=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=n.getExtension(i)}return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(i){i.isWebGL2?(t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance")):(t("WEBGL_depth_texture"),t("OES_texture_float"),t("OES_texture_half_float"),t("OES_texture_half_float_linear"),t("OES_standard_derivatives"),t("OES_element_index_uint"),t("OES_vertex_array_object"),t("ANGLE_instanced_arrays")),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture")},get:function(i){let r=t(i);return r===null&&console.warn("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function Hf(n,e,t,i){let r={},a=new WeakMap;function s(c){let h=c.target;h.index!==null&&e.remove(h.index);for(let p in h.attributes)e.remove(h.attributes[p]);for(let p in h.morphAttributes){let u=h.morphAttributes[p];for(let m=0,_=u.length;m<_;m++)e.remove(u[m])}h.removeEventListener("dispose",s),delete r[h.id];let d=a.get(h);d&&(e.remove(d),a.delete(h)),i.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,t.memory.geometries--}function l(c){let h=[],d=c.index,p=c.attributes.position,u=0;if(d!==null){let S=d.array;u=d.version;for(let v=0,E=S.length;v<E;v+=3){let b=S[v+0],x=S[v+1],I=S[v+2];h.push(b,x,x,I,I,b)}}else{if(p===void 0)return;{let S=p.array;u=p.version;for(let v=0,E=S.length/3-1;v<E;v+=3){let b=v+0,x=v+1,I=v+2;h.push(b,x,x,I,I,b)}}}let m=new(up(h)?Fo:Bo)(h,1);m.version=u;let _=a.get(c);_&&e.remove(_),a.set(c,m)}return{get:function(c,h){return r[h.id]===!0||(h.addEventListener("dispose",s),r[h.id]=!0,t.memory.geometries++),h},update:function(c){let h=c.attributes;for(let p in h)e.update(h[p],n.ARRAY_BUFFER);let d=c.morphAttributes;for(let p in d){let u=d[p];for(let m=0,_=u.length;m<_;m++)e.update(u[m],n.ARRAY_BUFFER)}},getWireframeAttribute:function(c){let h=a.get(c);if(h){let d=c.index;d!==null&&h.version<d.version&&l(c)}else l(c);return a.get(c)}}}function zf(n,e,t,i){let r=i.isWebGL2,a,s,l;this.setMode=function(c){a=c},this.setIndex=function(c){s=c.type,l=c.bytesPerElement},this.render=function(c,h){n.drawElements(a,h,s,c*l),t.update(h,a,1)},this.renderInstances=function(c,h,d){if(d===0)return;let p,u;if(r)p=n,u="drawElementsInstanced";else if(p=e.get("ANGLE_instanced_arrays"),u="drawElementsInstancedANGLE",p===null)return void console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");p[u](a,h,s,c*l,d),t.update(h,a,d)},this.renderMultiDraw=function(c,h,d){if(d===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let u=0;u<d;u++)this.render(c[u]/l,h[u]);else{p.multiDrawElementsWEBGL(a,h,0,s,c,0,d);let u=0;for(let m=0;m<d;m++)u+=h[m];t.update(u,a,1)}}}function kf(n){let e={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:{geometries:0,textures:0},render:e,programs:null,autoReset:!0,reset:function(){e.calls=0,e.triangles=0,e.points=0,e.lines=0},update:function(t,i,r){switch(e.calls++,i){case n.TRIANGLES:e.triangles+=r*(t/3);break;case n.LINES:e.lines+=r*(t/2);break;case n.LINE_STRIP:e.lines+=r*(t-1);break;case n.LINE_LOOP:e.lines+=r*t;break;case n.POINTS:e.points+=r*t;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",i)}}}}function Gf(n,e){return n[0]-e[0]}function Vf(n,e){return Math.abs(e[1])-Math.abs(n[1])}function Wf(n,e,t){let i={},r=new Float32Array(8),a=new WeakMap,s=new zt,l=[];for(let c=0;c<8;c++)l[c]=[c,0];return{update:function(c,h,d){let p=c.morphTargetInfluences;if(e.isWebGL2===!0){let u=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,m=u!==void 0?u.length:0,_=a.get(h);if(_===void 0||_.count!==m){let ae=function(){le.dispose(),a.delete(h),h.removeEventListener("dispose",ae)};_!==void 0&&_.texture.dispose();let E=h.morphAttributes.position!==void 0,b=h.morphAttributes.normal!==void 0,x=h.morphAttributes.color!==void 0,I=h.morphAttributes.position||[],D=h.morphAttributes.normal||[],U=h.morphAttributes.color||[],k=0;E===!0&&(k=1),b===!0&&(k=2),x===!0&&(k=3);let K=h.attributes.position.count*k,Y=1;K>e.maxTextureSize&&(Y=Math.ceil(K/e.maxTextureSize),K=e.maxTextureSize);let ie=new Float32Array(K*Y*4*m),le=new Oo(ie,K,Y,m);le.type=Qn,le.needsUpdate=!0;let V=4*k;for(let de=0;de<m;de++){let Ce=I[de],Ge=D[de],Me=U[de],ye=K*Y*4*de;for(let Ae=0;Ae<Ce.count;Ae++){let ce=Ae*V;E===!0&&(s.fromBufferAttribute(Ce,Ae),ie[ye+ce+0]=s.x,ie[ye+ce+1]=s.y,ie[ye+ce+2]=s.z,ie[ye+ce+3]=0),b===!0&&(s.fromBufferAttribute(Ge,Ae),ie[ye+ce+4]=s.x,ie[ye+ce+5]=s.y,ie[ye+ce+6]=s.z,ie[ye+ce+7]=0),x===!0&&(s.fromBufferAttribute(Me,Ae),ie[ye+ce+8]=s.x,ie[ye+ce+9]=s.y,ie[ye+ce+10]=s.z,ie[ye+ce+11]=Me.itemSize===4?s.w:1)}}_={count:m,texture:le,size:new Ne(K,Y)},a.set(h,_),h.addEventListener("dispose",ae)}let S=0;for(let E=0;E<p.length;E++)S+=p[E];let v=h.morphTargetsRelative?1:1-S;d.getUniforms().setValue(n,"morphTargetBaseInfluence",v),d.getUniforms().setValue(n,"morphTargetInfluences",p),d.getUniforms().setValue(n,"morphTargetsTexture",_.texture,t),d.getUniforms().setValue(n,"morphTargetsTextureSize",_.size)}else{let u=p===void 0?0:p.length,m=i[h.id];if(m===void 0||m.length!==u){m=[];for(let b=0;b<u;b++)m[b]=[b,0];i[h.id]=m}for(let b=0;b<u;b++){let x=m[b];x[0]=b,x[1]=p[b]}m.sort(Vf);for(let b=0;b<8;b++)b<u&&m[b][1]?(l[b][0]=m[b][0],l[b][1]=m[b][1]):(l[b][0]=Number.MAX_SAFE_INTEGER,l[b][1]=0);l.sort(Gf);let _=h.morphAttributes.position,S=h.morphAttributes.normal,v=0;for(let b=0;b<8;b++){let x=l[b],I=x[0],D=x[1];I!==Number.MAX_SAFE_INTEGER&&D?(_&&h.getAttribute("morphTarget"+b)!==_[I]&&h.setAttribute("morphTarget"+b,_[I]),S&&h.getAttribute("morphNormal"+b)!==S[I]&&h.setAttribute("morphNormal"+b,S[I]),r[b]=D,v+=D):(_&&h.hasAttribute("morphTarget"+b)===!0&&h.deleteAttribute("morphTarget"+b),S&&h.hasAttribute("morphNormal"+b)===!0&&h.deleteAttribute("morphNormal"+b),r[b]=0)}let E=h.morphTargetsRelative?1:1-v;d.getUniforms().setValue(n,"morphTargetBaseInfluence",E),d.getUniforms().setValue(n,"morphTargetInfluences",r)}}}}function Xf(n,e,t,i){let r=new WeakMap;function a(s){let l=s.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:function(s){let l=i.render.frame,c=s.geometry,h=e.get(s,c);if(r.get(h)!==l&&(e.update(h),r.set(h,l)),s.isInstancedMesh&&(s.hasEventListener("dispose",a)===!1&&s.addEventListener("dispose",a),r.get(s)!==l&&(t.update(s.instanceMatrix,n.ARRAY_BUFFER),s.instanceColor!==null&&t.update(s.instanceColor,n.ARRAY_BUFFER),r.set(s,l))),s.isSkinnedMesh){let d=s.skeleton;r.get(d)!==l&&(d.update(),r.set(d,l))}return h},dispose:function(){r=new WeakMap}}}var zo=class extends Fi{constructor(e,t,i,r,a,s,l,c,h,d){if((d=d!==void 0?d:Mr)!==Mr&&d!==da)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&d===Mr&&(i=Kn),i===void 0&&d===da&&(i=_r),super(null,r,a,s,l,c,d,i,h),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=l!==void 0?l:Ui,this.minFilter=c!==void 0?c:Ui,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},gp=new Fi,vp=new zo(1,1);vp.compareFunction=515;var yp=new Oo,xp=new Uc,bp=new Ho,yu=[],xu=[],bu=new Float32Array(16),_u=new Float32Array(9),Mu=new Float32Array(4);function Ra(n,e,t){let i=n[0];if(i<=0||i>0)return n;let r=e*t,a=yu[r];if(a===void 0&&(a=new Float32Array(r),yu[r]=a),e!==0){i.toArray(a,0);for(let s=1,l=0;s!==e;++s)l+=t,n[s].toArray(a,l)}return a}function ui(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function pi(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function nl(n,e){let t=xu[e];t===void 0&&(t=new Int32Array(e),xu[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function jf(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function Yf(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(ui(t,e))return;n.uniform2fv(this.addr,e),pi(t,e)}}function qf(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)t[0]===e.r&&t[1]===e.g&&t[2]===e.b||(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(ui(t,e))return;n.uniform3fv(this.addr,e),pi(t,e)}}function Zf(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(ui(t,e))return;n.uniform4fv(this.addr,e),pi(t,e)}}function Jf(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(ui(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),pi(t,e)}else{if(ui(t,i))return;Mu.set(i),n.uniformMatrix2fv(this.addr,!1,Mu),pi(t,i)}}function Kf(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(ui(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),pi(t,e)}else{if(ui(t,i))return;_u.set(i),n.uniformMatrix3fv(this.addr,!1,_u),pi(t,i)}}function Qf(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(ui(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),pi(t,e)}else{if(ui(t,i))return;bu.set(i),n.uniformMatrix4fv(this.addr,!1,bu),pi(t,i)}}function $f(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function e0(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(ui(t,e))return;n.uniform2iv(this.addr,e),pi(t,e)}}function t0(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(ui(t,e))return;n.uniform3iv(this.addr,e),pi(t,e)}}function i0(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(ui(t,e))return;n.uniform4iv(this.addr,e),pi(t,e)}}function n0(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function r0(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(ui(t,e))return;n.uniform2uiv(this.addr,e),pi(t,e)}}function a0(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(ui(t,e))return;n.uniform3uiv(this.addr,e),pi(t,e)}}function s0(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(ui(t,e))return;n.uniform4uiv(this.addr,e),pi(t,e)}}function o0(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let a=this.type===n.SAMPLER_2D_SHADOW?vp:gp;t.setTexture2D(e||a,r)}function l0(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||xp,r)}function c0(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTextureCube(e||bp,r)}function h0(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||yp,r)}function d0(n,e){n.uniform1fv(this.addr,e)}function u0(n,e){let t=Ra(e,this.size,2);n.uniform2fv(this.addr,t)}function p0(n,e){let t=Ra(e,this.size,3);n.uniform3fv(this.addr,t)}function f0(n,e){let t=Ra(e,this.size,4);n.uniform4fv(this.addr,t)}function m0(n,e){let t=Ra(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function g0(n,e){let t=Ra(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function v0(n,e){let t=Ra(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function y0(n,e){n.uniform1iv(this.addr,e)}function x0(n,e){n.uniform2iv(this.addr,e)}function b0(n,e){n.uniform3iv(this.addr,e)}function _0(n,e){n.uniform4iv(this.addr,e)}function M0(n,e){n.uniform1uiv(this.addr,e)}function S0(n,e){n.uniform2uiv(this.addr,e)}function E0(n,e){n.uniform3uiv(this.addr,e)}function w0(n,e){n.uniform4uiv(this.addr,e)}function T0(n,e,t){let i=this.cache,r=e.length,a=nl(t,r);ui(i,a)||(n.uniform1iv(this.addr,a),pi(i,a));for(let s=0;s!==r;++s)t.setTexture2D(e[s]||gp,a[s])}function A0(n,e,t){let i=this.cache,r=e.length,a=nl(t,r);ui(i,a)||(n.uniform1iv(this.addr,a),pi(i,a));for(let s=0;s!==r;++s)t.setTexture3D(e[s]||xp,a[s])}function R0(n,e,t){let i=this.cache,r=e.length,a=nl(t,r);ui(i,a)||(n.uniform1iv(this.addr,a),pi(i,a));for(let s=0;s!==r;++s)t.setTextureCube(e[s]||bp,a[s])}function C0(n,e,t){let i=this.cache,r=e.length,a=nl(t,r);ui(i,a)||(n.uniform1iv(this.addr,a),pi(i,a));for(let s=0;s!==r;++s)t.setTexture2DArray(e[s]||yp,a[s])}var Nc=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=(function(r){switch(r){case 5126:return jf;case 35664:return Yf;case 35665:return qf;case 35666:return Zf;case 35674:return Jf;case 35675:return Kf;case 35676:return Qf;case 5124:case 35670:return $f;case 35667:case 35671:return e0;case 35668:case 35672:return t0;case 35669:case 35673:return i0;case 5125:return n0;case 36294:return r0;case 36295:return a0;case 36296:return s0;case 35678:case 36198:case 36298:case 36306:case 35682:return o0;case 35679:case 36299:case 36307:return l0;case 35680:case 36300:case 36308:case 36293:return c0;case 36289:case 36303:case 36311:case 36292:return h0}})(t.type)}},Bc=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=(function(r){switch(r){case 5126:return d0;case 35664:return u0;case 35665:return p0;case 35666:return f0;case 35674:return m0;case 35675:return g0;case 35676:return v0;case 5124:case 35670:return y0;case 35667:case 35671:return x0;case 35668:case 35672:return b0;case 35669:case 35673:return _0;case 5125:return M0;case 36294:return S0;case 36295:return E0;case 36296:return w0;case 35678:case 36198:case 36298:case 36306:case 35682:return T0;case 35679:case 36299:case 36307:return A0;case 35680:case 36300:case 36308:case 36293:return R0;case 36289:case 36303:case 36311:case 36292:return C0}})(t.type)}},Fc=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let r=this.seq;for(let a=0,s=r.length;a!==s;++a){let l=r[a];l.setValue(e,t[l.id],i)}}},pc=/(\w+)(\])?(\[|\.)?/g;function Su(n,e){n.seq.push(e),n.map[e.id]=e}function P0(n,e,t){let i=n.name,r=i.length;for(pc.lastIndex=0;;){let a=pc.exec(i),s=pc.lastIndex,l=a[1],c=a[2]==="]",h=a[3];if(c&&(l|=0),h===void 0||h==="["&&s+2===r){Su(t,h===void 0?new Nc(l,n,e):new Bc(l,n,e));break}{let d=t.map[l];d===void 0&&(d=new Fc(l),Su(t,d)),t=d}}}var oa=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){let a=e.getActiveUniform(t,r);P0(a,e.getUniformLocation(t,a.name),this)}}setValue(e,t,i,r){let a=this.map[t];a!==void 0&&a.setValue(e,i,r)}setOptional(e,t,i){let r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let a=0,s=t.length;a!==s;++a){let l=t[a],c=i[l.id];c.needsUpdate!==!1&&l.setValue(e,c.value,r)}}static seqWithValue(e,t){let i=[];for(let r=0,a=e.length;r!==a;++r){let s=e[r];s.id in t&&i.push(s)}return i}};function Eu(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var L0=37297,I0=0;function wu(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=n.getShaderInfoLog(e).trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let s=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+(function(l,c){let h=l.split(`
`),d=[],p=Math.max(c-6,0),u=Math.min(c+6,h.length);for(let m=p;m<u;m++){let _=m+1;d.push(`${_===c?">":" "} ${_}: ${h[m]}`)}return d.join(`
`)})(n.getShaderSource(e),s)}return r}function U0(n,e){let t=(function(i){let r=jt.getPrimaries(jt.workingColorSpace),a=jt.getPrimaries(i),s;switch(r===a?s="":r===Co&&a===Ro?s="LinearDisplayP3ToLinearSRGB":r===Ro&&a===Co&&(s="LinearSRGBToLinearDisplayP3"),i){case Hn:case il:return[s,"LinearTransferOETF"];case Qt:case Ch:return[s,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",i),[s,"LinearTransferOETF"]}})(e);return`vec4 ${n}( vec4 value ) { return ${t[0]}( ${t[1]}( value ) ); }`}function D0(n,e){let t;switch(e){case of:t="Linear";break;case Ah:t="Reinhard";break;case lf:t="OptimizedCineon";break;case cf:t="ACESFilmic";break;case df:t="AgX";break;case hf:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function Qr(n){return n!==""}function Tu(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Au(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var O0=/^[ \t]*#include +<([\w\d./]+)>/gm;function Hc(n){return n.replace(O0,B0)}var N0=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function B0(n,e){let t=Tt[e];if(t===void 0){let i=N0.get(e);if(i===void 0)throw new Error("Can not resolve #include <"+e+">");t=Tt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i)}return Hc(t)}var F0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ru(n){return n.replace(F0,H0)}function H0(n,e,t,i){let r="";for(let a=parseInt(e);a<parseInt(t);a++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return r}function Cu(n){let e="precision "+n.precision+` float;
precision `+n.precision+" int;";return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function z0(n,e,t,i){let r=n.getContext(),a=t.defines,s=t.vertexShader,l=t.fragmentShader,c=(function(V){let ae="SHADOWMAP_TYPE_BASIC";return V.shadowMapType===ep?ae="SHADOWMAP_TYPE_PCF":V.shadowMapType===rf?ae="SHADOWMAP_TYPE_PCF_SOFT":V.shadowMapType===Nn&&(ae="SHADOWMAP_TYPE_VSM"),ae})(t),h=(function(V){let ae="ENVMAP_TYPE_CUBE";if(V.envMap)switch(V.envMapMode){case la:case ca:ae="ENVMAP_TYPE_CUBE";break;case tl:ae="ENVMAP_TYPE_CUBE_UV"}return ae})(t),d=(function(V){let ae="ENVMAP_MODE_REFLECTION";return V.envMap&&V.envMapMode===ca&&(ae="ENVMAP_MODE_REFRACTION"),ae})(t),p=(function(V){let ae="ENVMAP_BLENDING_NONE";if(V.envMap)switch(V.combine){case ip:ae="ENVMAP_BLENDING_MULTIPLY";break;case af:ae="ENVMAP_BLENDING_MIX";break;case sf:ae="ENVMAP_BLENDING_ADD"}return ae})(t),u=(function(V){let ae=V.envMapCubeUVHeight;if(ae===null)return null;let de=Math.log2(ae)-2,Ce=1/ae;return{texelWidth:1/(3*Math.max(Math.pow(2,de),112)),texelHeight:Ce,maxMip:de}})(t),m=t.isWebGL2?"":(function(V){return[V.extensionDerivatives||V.envMapCubeUVHeight||V.bumpMap||V.normalMapTangentSpace||V.clearcoatNormalMap||V.flatShading||V.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(V.extensionFragDepth||V.logarithmicDepthBuffer)&&V.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",V.extensionDrawBuffers&&V.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(V.extensionShaderTextureLOD||V.envMap||V.transmission)&&V.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(Qr).join(`
`)})(t),_=(function(V){return[V.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":""].filter(Qr).join(`
`)})(t),S=(function(V){let ae=[];for(let de in V){let Ce=V[de];Ce!==!1&&ae.push("#define "+de+" "+Ce)}return ae.join(`
`)})(a),v=r.createProgram(),E,b,x=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(E=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,S].filter(Qr).join(`
`),E.length>0&&(E+=`
`),b=[m,"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,S].filter(Qr).join(`
`),b.length>0&&(b+=`
`)):(E=[Cu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,S,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+d:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors&&t.isWebGL2?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Qr).join(`
`),b=[m,Cu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,S,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.envMap?"#define "+d:"",t.envMap?"#define "+p:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==er?"#define TONE_MAPPING":"",t.toneMapping!==er?Tt.tonemapping_pars_fragment:"",t.toneMapping!==er?D0("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Tt.colorspace_pars_fragment,U0("linearToOutputTexel",t.outputColorSpace),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Qr).join(`
`)),s=Hc(s),s=Tu(s,t),s=Au(s,t),l=Hc(l),l=Tu(l,t),l=Au(l,t),s=Ru(s),l=Ru(l),t.isWebGL2&&t.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,E=[_,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+E,b=["precision mediump sampler2DArray;","#define varying in",t.glslVersion===qd?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===qd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+b);let I=x+E+s,D=x+b+l,U=Eu(r,r.VERTEX_SHADER,I),k=Eu(r,r.FRAGMENT_SHADER,D);function K(V){if(n.debug.checkShaderErrors){let ae=r.getProgramInfoLog(v).trim(),de=r.getShaderInfoLog(U).trim(),Ce=r.getShaderInfoLog(k).trim(),Ge=!0,Me=!0;if(r.getProgramParameter(v,r.LINK_STATUS)===!1)if(Ge=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,v,U,k);else{let ye=wu(r,U,"vertex"),Ae=wu(r,k,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(v,r.VALIDATE_STATUS)+`

Program Info Log: `+ae+`
`+ye+`
`+Ae)}else ae!==""?console.warn("THREE.WebGLProgram: Program Info Log:",ae):de!==""&&Ce!==""||(Me=!1);Me&&(V.diagnostics={runnable:Ge,programLog:ae,vertexShader:{log:de,prefix:E},fragmentShader:{log:Ce,prefix:b}})}r.deleteShader(U),r.deleteShader(k),Y=new oa(r,v),ie=(function(ae,de){let Ce={},Ge=ae.getProgramParameter(de,ae.ACTIVE_ATTRIBUTES);for(let Me=0;Me<Ge;Me++){let ye=ae.getActiveAttrib(de,Me),Ae=ye.name,ce=1;ye.type===ae.FLOAT_MAT2&&(ce=2),ye.type===ae.FLOAT_MAT3&&(ce=3),ye.type===ae.FLOAT_MAT4&&(ce=4),Ce[Ae]={type:ye.type,location:ae.getAttribLocation(de,Ae),locationSize:ce}}return Ce})(r,v)}let Y,ie;r.attachShader(v,U),r.attachShader(v,k),t.index0AttributeName!==void 0?r.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(v,0,"position"),r.linkProgram(v),this.getUniforms=function(){return Y===void 0&&K(this),Y},this.getAttributes=function(){return ie===void 0&&K(this),ie};let le=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return le===!1&&(le=r.getProgramParameter(v,L0)),le},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=I0++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=U,this.fragmentShader=k,this}var k0=0,zc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,r=this._getShaderStage(t),a=this._getShaderStage(i),s=this._getShaderCacheForMaterial(e);return s.has(r)===!1&&(s.add(r),r.usedTimes++),s.has(a)===!1&&(s.add(a),a.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new kc(e),t.set(e,i)),i}},kc=class{constructor(e){this.id=k0++,this.code=e,this.usedTimes=0}};function G0(n,e,t,i,r,a,s){let l=new No,c=new zc,h=[],d=r.isWebGL2,p=r.logarithmicDepthBuffer,u=r.vertexTextures,m=r.precision,_={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function S(v){return v===0?"uv":`uv${v}`}return{getParameters:function(v,E,b,x,I){let D=x.fog,U=I.geometry,k=v.isMeshStandardMaterial?x.environment:null,K=(v.isMeshStandardMaterial?t:e).get(v.envMap||k),Y=K&&K.mapping===tl?K.image.height:null,ie=_[v.type];v.precision!==null&&(m=r.getMaxPrecision(v.precision),m!==v.precision&&console.warn("THREE.WebGLProgram.getParameters:",v.precision,"not supported, using",m,"instead."));let le=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,V=le!==void 0?le.length:0,ae,de,Ce,Ge,Me=0;if(U.morphAttributes.position!==void 0&&(Me=1),U.morphAttributes.normal!==void 0&&(Me=2),U.morphAttributes.color!==void 0&&(Me=3),ie){let di=gn[ie];ae=di.vertexShader,de=di.fragmentShader}else ae=v.vertexShader,de=v.fragmentShader,c.update(v),Ce=c.getVertexShaderID(v),Ge=c.getFragmentShaderID(v);let ye=n.getRenderTarget(),Ae=I.isInstancedMesh===!0,ce=I.isBatchedMesh===!0,ge=!!v.map,Xe=!!v.matcap,z=!!K,F=!!v.aoMap,Z=!!v.lightMap,fe=!!v.bumpMap,q=!!v.normalMap,ve=!!v.displacementMap,J=!!v.emissiveMap,ee=!!v.metalnessMap,pe=!!v.roughnessMap,we=v.anisotropy>0,be=v.clearcoat>0,O=v.iridescence>0,Ie=v.sheen>0,se=v.transmission>0,oe=we&&!!v.anisotropyMap,Re=be&&!!v.clearcoatMap,qe=be&&!!v.clearcoatNormalMap,Ze=be&&!!v.clearcoatRoughnessMap,at=O&&!!v.iridescenceMap,mt=O&&!!v.iridescenceThicknessMap,nt=Ie&&!!v.sheenColorMap,Je=Ie&&!!v.sheenRoughnessMap,gt=!!v.specularMap,ai=!!v.specularColorMap,lt=!!v.specularIntensityMap,xt=se&&!!v.transmissionMap,yt=se&&!!v.thicknessMap,mi=!!v.gradientMap,Gt=!!v.alphaMap,zi=v.alphaTest>0,ii=!!v.alphaHash,bi=!!v.extensions,gi=!!U.attributes.uv1,xe=!!U.attributes.uv2,sr=!!U.attributes.uv3,En=er;return v.toneMapped&&(ye!==null&&ye.isXRRenderTarget!==!0||(En=n.toneMapping)),{isWebGL2:d,shaderID:ie,shaderType:v.type,shaderName:v.name,vertexShader:ae,fragmentShader:de,defines:v.defines,customVertexShaderID:Ce,customFragmentShaderID:Ge,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:m,batching:ce,instancing:Ae,instancingColor:Ae&&I.instanceColor!==null,supportsVertexTextures:u,outputColorSpace:ye===null?n.outputColorSpace:ye.isXRRenderTarget===!0?ye.texture.colorSpace:Hn,map:ge,matcap:Xe,envMap:z,envMapMode:z&&K.mapping,envMapCubeUVHeight:Y,aoMap:F,lightMap:Z,bumpMap:fe,normalMap:q,displacementMap:u&&ve,emissiveMap:J,normalMapObjectSpace:q&&v.normalMapType===1,normalMapTangentSpace:q&&v.normalMapType===0,metalnessMap:ee,roughnessMap:pe,anisotropy:we,anisotropyMap:oe,clearcoat:be,clearcoatMap:Re,clearcoatNormalMap:qe,clearcoatRoughnessMap:Ze,iridescence:O,iridescenceMap:at,iridescenceThicknessMap:mt,sheen:Ie,sheenColorMap:nt,sheenRoughnessMap:Je,specularMap:gt,specularColorMap:ai,specularIntensityMap:lt,transmission:se,transmissionMap:xt,thicknessMap:yt,gradientMap:mi,opaque:v.transparent===!1&&v.blending===1,alphaMap:Gt,alphaTest:zi,alphaHash:ii,combine:v.combine,mapUv:ge&&S(v.map.channel),aoMapUv:F&&S(v.aoMap.channel),lightMapUv:Z&&S(v.lightMap.channel),bumpMapUv:fe&&S(v.bumpMap.channel),normalMapUv:q&&S(v.normalMap.channel),displacementMapUv:ve&&S(v.displacementMap.channel),emissiveMapUv:J&&S(v.emissiveMap.channel),metalnessMapUv:ee&&S(v.metalnessMap.channel),roughnessMapUv:pe&&S(v.roughnessMap.channel),anisotropyMapUv:oe&&S(v.anisotropyMap.channel),clearcoatMapUv:Re&&S(v.clearcoatMap.channel),clearcoatNormalMapUv:qe&&S(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ze&&S(v.clearcoatRoughnessMap.channel),iridescenceMapUv:at&&S(v.iridescenceMap.channel),iridescenceThicknessMapUv:mt&&S(v.iridescenceThicknessMap.channel),sheenColorMapUv:nt&&S(v.sheenColorMap.channel),sheenRoughnessMapUv:Je&&S(v.sheenRoughnessMap.channel),specularMapUv:gt&&S(v.specularMap.channel),specularColorMapUv:ai&&S(v.specularColorMap.channel),specularIntensityMapUv:lt&&S(v.specularIntensityMap.channel),transmissionMapUv:xt&&S(v.transmissionMap.channel),thicknessMapUv:yt&&S(v.thicknessMap.channel),alphaMapUv:Gt&&S(v.alphaMap.channel),vertexTangents:!!U.attributes.tangent&&(q||we),vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!U.attributes.color&&U.attributes.color.itemSize===4,vertexUv1s:gi,vertexUv2s:xe,vertexUv3s:sr,pointsUvs:I.isPoints===!0&&!!U.attributes.uv&&(ge||Gt),fog:!!D,useFog:v.fog===!0,fogExp2:D&&D.isFogExp2,flatShading:v.flatShading===!0,sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:p,skinning:I.isSkinnedMesh===!0,morphTargets:U.morphAttributes.position!==void 0,morphNormals:U.morphAttributes.normal!==void 0,morphColors:U.morphAttributes.color!==void 0,morphTargetsCount:V,morphTextureStride:Me,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:v.dithering,shadowMapEnabled:n.shadowMap.enabled&&b.length>0,shadowMapType:n.shadowMap.type,toneMapping:En,useLegacyLights:n._useLegacyLights,decodeVideoTexture:ge&&v.map.isVideoTexture===!0&&jt.getTransfer(v.map.colorSpace)===ei,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===2,flipSided:v.side===Ai,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionDerivatives:bi&&v.extensions.derivatives===!0,extensionFragDepth:bi&&v.extensions.fragDepth===!0,extensionDrawBuffers:bi&&v.extensions.drawBuffers===!0,extensionShaderTextureLOD:bi&&v.extensions.shaderTextureLOD===!0,extensionClipCullDistance:bi&&v.extensions.clipCullDistance&&i.has("WEBGL_clip_cull_distance"),rendererExtensionFragDepth:d||i.has("EXT_frag_depth"),rendererExtensionDrawBuffers:d||i.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:d||i.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()}},getProgramCacheKey:function(v){let E=[];if(v.shaderID?E.push(v.shaderID):(E.push(v.customVertexShaderID),E.push(v.customFragmentShaderID)),v.defines!==void 0)for(let b in v.defines)E.push(b),E.push(v.defines[b]);return v.isRawShaderMaterial===!1&&((function(b,x){b.push(x.precision),b.push(x.outputColorSpace),b.push(x.envMapMode),b.push(x.envMapCubeUVHeight),b.push(x.mapUv),b.push(x.alphaMapUv),b.push(x.lightMapUv),b.push(x.aoMapUv),b.push(x.bumpMapUv),b.push(x.normalMapUv),b.push(x.displacementMapUv),b.push(x.emissiveMapUv),b.push(x.metalnessMapUv),b.push(x.roughnessMapUv),b.push(x.anisotropyMapUv),b.push(x.clearcoatMapUv),b.push(x.clearcoatNormalMapUv),b.push(x.clearcoatRoughnessMapUv),b.push(x.iridescenceMapUv),b.push(x.iridescenceThicknessMapUv),b.push(x.sheenColorMapUv),b.push(x.sheenRoughnessMapUv),b.push(x.specularMapUv),b.push(x.specularColorMapUv),b.push(x.specularIntensityMapUv),b.push(x.transmissionMapUv),b.push(x.thicknessMapUv),b.push(x.combine),b.push(x.fogExp2),b.push(x.sizeAttenuation),b.push(x.morphTargetsCount),b.push(x.morphAttributeCount),b.push(x.numDirLights),b.push(x.numPointLights),b.push(x.numSpotLights),b.push(x.numSpotLightMaps),b.push(x.numHemiLights),b.push(x.numRectAreaLights),b.push(x.numDirLightShadows),b.push(x.numPointLightShadows),b.push(x.numSpotLightShadows),b.push(x.numSpotLightShadowsWithMaps),b.push(x.numLightProbes),b.push(x.shadowMapType),b.push(x.toneMapping),b.push(x.numClippingPlanes),b.push(x.numClipIntersection),b.push(x.depthPacking)})(E,v),(function(b,x){l.disableAll(),x.isWebGL2&&l.enable(0),x.supportsVertexTextures&&l.enable(1),x.instancing&&l.enable(2),x.instancingColor&&l.enable(3),x.matcap&&l.enable(4),x.envMap&&l.enable(5),x.normalMapObjectSpace&&l.enable(6),x.normalMapTangentSpace&&l.enable(7),x.clearcoat&&l.enable(8),x.iridescence&&l.enable(9),x.alphaTest&&l.enable(10),x.vertexColors&&l.enable(11),x.vertexAlphas&&l.enable(12),x.vertexUv1s&&l.enable(13),x.vertexUv2s&&l.enable(14),x.vertexUv3s&&l.enable(15),x.vertexTangents&&l.enable(16),x.anisotropy&&l.enable(17),x.alphaHash&&l.enable(18),x.batching&&l.enable(19),b.push(l.mask),l.disableAll(),x.fog&&l.enable(0),x.useFog&&l.enable(1),x.flatShading&&l.enable(2),x.logarithmicDepthBuffer&&l.enable(3),x.skinning&&l.enable(4),x.morphTargets&&l.enable(5),x.morphNormals&&l.enable(6),x.morphColors&&l.enable(7),x.premultipliedAlpha&&l.enable(8),x.shadowMapEnabled&&l.enable(9),x.useLegacyLights&&l.enable(10),x.doubleSided&&l.enable(11),x.flipSided&&l.enable(12),x.useDepthPacking&&l.enable(13),x.dithering&&l.enable(14),x.transmission&&l.enable(15),x.sheen&&l.enable(16),x.opaque&&l.enable(17),x.pointsUvs&&l.enable(18),x.decodeVideoTexture&&l.enable(19),b.push(l.mask)})(E,v),E.push(n.outputColorSpace)),E.push(v.customProgramCacheKey),E.join()},getUniforms:function(v){let E=_[v.type],b;if(E){let x=gn[E];b=Aa.clone(x.uniforms)}else b=v.uniforms;return b},acquireProgram:function(v,E){let b;for(let x=0,I=h.length;x<I;x++){let D=h[x];if(D.cacheKey===E){b=D,++b.usedTimes;break}}return b===void 0&&(b=new z0(n,E,v,a),h.push(b)),b},releaseProgram:function(v){if(--v.usedTimes==0){let E=h.indexOf(v);h[E]=h[h.length-1],h.pop(),v.destroy()}},releaseShaderCache:function(v){c.remove(v)},programs:h,dispose:function(){c.dispose()}}}function V0(){let n=new WeakMap;return{get:function(e){let t=n.get(e);return t===void 0&&(t={},n.set(e,t)),t},remove:function(e){n.delete(e)},update:function(e,t,i){n.get(e)[t]=i},dispose:function(){n=new WeakMap}}}function W0(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function Pu(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Lu(){let n=[],e=0,t=[],i=[],r=[];function a(s,l,c,h,d,p){let u=n[e];return u===void 0?(u={id:s.id,object:s,geometry:l,material:c,groupOrder:h,renderOrder:s.renderOrder,z:d,group:p},n[e]=u):(u.id=s.id,u.object=s,u.geometry=l,u.material=c,u.groupOrder=h,u.renderOrder=s.renderOrder,u.z=d,u.group=p),e++,u}return{opaque:t,transmissive:i,transparent:r,init:function(){e=0,t.length=0,i.length=0,r.length=0},push:function(s,l,c,h,d,p){let u=a(s,l,c,h,d,p);c.transmission>0?i.push(u):c.transparent===!0?r.push(u):t.push(u)},unshift:function(s,l,c,h,d,p){let u=a(s,l,c,h,d,p);c.transmission>0?i.unshift(u):c.transparent===!0?r.unshift(u):t.unshift(u)},finish:function(){for(let s=e,l=n.length;s<l;s++){let c=n[s];if(c.id===null)break;c.id=null,c.object=null,c.geometry=null,c.material=null,c.group=null}},sort:function(s,l){t.length>1&&t.sort(s||W0),i.length>1&&i.sort(l||Pu),r.length>1&&r.sort(l||Pu)}}}function X0(){let n=new WeakMap;return{get:function(e,t){let i=n.get(e),r;return i===void 0?(r=new Lu,n.set(e,[r])):t>=i.length?(r=new Lu,i.push(r)):r=i[t],r},dispose:function(){n=new WeakMap}}}function j0(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new N,color:new je};break;case"SpotLight":t={position:new N,direction:new N,color:new je,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new N,color:new je,distance:0,decay:0};break;case"HemisphereLight":t={direction:new N,skyColor:new je,groundColor:new je};break;case"RectAreaLight":t={color:new je,position:new N,halfWidth:new N,halfHeight:new N}}return n[e.id]=t,t}}}var Y0=0;function q0(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function Z0(n,e){let t=new j0,i=(function(){let c={};return{get:function(h){if(c[h.id]!==void 0)return c[h.id];let d;switch(h.type){case"DirectionalLight":case"SpotLight":d={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ne};break;case"PointLight":d={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ne,shadowCameraNear:1,shadowCameraFar:1e3}}return c[h.id]=d,d}}})(),r={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)r.probe.push(new N);let a=new N,s=new At,l=new At;return{setup:function(c,h){let d=0,p=0,u=0;for(let ie=0;ie<9;ie++)r.probe[ie].set(0,0,0);let m=0,_=0,S=0,v=0,E=0,b=0,x=0,I=0,D=0,U=0,k=0;c.sort(q0);let K=h===!0?Math.PI:1;for(let ie=0,le=c.length;ie<le;ie++){let V=c[ie],ae=V.color,de=V.intensity,Ce=V.distance,Ge=V.shadow&&V.shadow.map?V.shadow.map.texture:null;if(V.isAmbientLight)d+=ae.r*de*K,p+=ae.g*de*K,u+=ae.b*de*K;else if(V.isLightProbe){for(let Me=0;Me<9;Me++)r.probe[Me].addScaledVector(V.sh.coefficients[Me],de);k++}else if(V.isDirectionalLight){let Me=t.get(V);if(Me.color.copy(V.color).multiplyScalar(V.intensity*K),V.castShadow){let ye=V.shadow,Ae=i.get(V);Ae.shadowBias=ye.bias,Ae.shadowNormalBias=ye.normalBias,Ae.shadowRadius=ye.radius,Ae.shadowMapSize=ye.mapSize,r.directionalShadow[m]=Ae,r.directionalShadowMap[m]=Ge,r.directionalShadowMatrix[m]=V.shadow.matrix,b++}r.directional[m]=Me,m++}else if(V.isSpotLight){let Me=t.get(V);Me.position.setFromMatrixPosition(V.matrixWorld),Me.color.copy(ae).multiplyScalar(de*K),Me.distance=Ce,Me.coneCos=Math.cos(V.angle),Me.penumbraCos=Math.cos(V.angle*(1-V.penumbra)),Me.decay=V.decay,r.spot[S]=Me;let ye=V.shadow;if(V.map&&(r.spotLightMap[D]=V.map,D++,ye.updateMatrices(V),V.castShadow&&U++),r.spotLightMatrix[S]=ye.matrix,V.castShadow){let Ae=i.get(V);Ae.shadowBias=ye.bias,Ae.shadowNormalBias=ye.normalBias,Ae.shadowRadius=ye.radius,Ae.shadowMapSize=ye.mapSize,r.spotShadow[S]=Ae,r.spotShadowMap[S]=Ge,I++}S++}else if(V.isRectAreaLight){let Me=t.get(V);Me.color.copy(ae).multiplyScalar(de),Me.halfWidth.set(.5*V.width,0,0),Me.halfHeight.set(0,.5*V.height,0),r.rectArea[v]=Me,v++}else if(V.isPointLight){let Me=t.get(V);if(Me.color.copy(V.color).multiplyScalar(V.intensity*K),Me.distance=V.distance,Me.decay=V.decay,V.castShadow){let ye=V.shadow,Ae=i.get(V);Ae.shadowBias=ye.bias,Ae.shadowNormalBias=ye.normalBias,Ae.shadowRadius=ye.radius,Ae.shadowMapSize=ye.mapSize,Ae.shadowCameraNear=ye.camera.near,Ae.shadowCameraFar=ye.camera.far,r.pointShadow[_]=Ae,r.pointShadowMap[_]=Ge,r.pointShadowMatrix[_]=V.shadow.matrix,x++}r.point[_]=Me,_++}else if(V.isHemisphereLight){let Me=t.get(V);Me.skyColor.copy(V.color).multiplyScalar(de*K),Me.groundColor.copy(V.groundColor).multiplyScalar(de*K),r.hemi[E]=Me,E++}}v>0&&(e.isWebGL2?n.has("OES_texture_float_linear")===!0?(r.rectAreaLTC1=Ye.LTC_FLOAT_1,r.rectAreaLTC2=Ye.LTC_FLOAT_2):(r.rectAreaLTC1=Ye.LTC_HALF_1,r.rectAreaLTC2=Ye.LTC_HALF_2):n.has("OES_texture_float_linear")===!0?(r.rectAreaLTC1=Ye.LTC_FLOAT_1,r.rectAreaLTC2=Ye.LTC_FLOAT_2):n.has("OES_texture_half_float_linear")===!0?(r.rectAreaLTC1=Ye.LTC_HALF_1,r.rectAreaLTC2=Ye.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),r.ambient[0]=d,r.ambient[1]=p,r.ambient[2]=u;let Y=r.hash;Y.directionalLength===m&&Y.pointLength===_&&Y.spotLength===S&&Y.rectAreaLength===v&&Y.hemiLength===E&&Y.numDirectionalShadows===b&&Y.numPointShadows===x&&Y.numSpotShadows===I&&Y.numSpotMaps===D&&Y.numLightProbes===k||(r.directional.length=m,r.spot.length=S,r.rectArea.length=v,r.point.length=_,r.hemi.length=E,r.directionalShadow.length=b,r.directionalShadowMap.length=b,r.pointShadow.length=x,r.pointShadowMap.length=x,r.spotShadow.length=I,r.spotShadowMap.length=I,r.directionalShadowMatrix.length=b,r.pointShadowMatrix.length=x,r.spotLightMatrix.length=I+D-U,r.spotLightMap.length=D,r.numSpotLightShadowsWithMaps=U,r.numLightProbes=k,Y.directionalLength=m,Y.pointLength=_,Y.spotLength=S,Y.rectAreaLength=v,Y.hemiLength=E,Y.numDirectionalShadows=b,Y.numPointShadows=x,Y.numSpotShadows=I,Y.numSpotMaps=D,Y.numLightProbes=k,r.version=Y0++)},setupView:function(c,h){let d=0,p=0,u=0,m=0,_=0,S=h.matrixWorldInverse;for(let v=0,E=c.length;v<E;v++){let b=c[v];if(b.isDirectionalLight){let x=r.directional[d];x.direction.setFromMatrixPosition(b.matrixWorld),a.setFromMatrixPosition(b.target.matrixWorld),x.direction.sub(a),x.direction.transformDirection(S),d++}else if(b.isSpotLight){let x=r.spot[u];x.position.setFromMatrixPosition(b.matrixWorld),x.position.applyMatrix4(S),x.direction.setFromMatrixPosition(b.matrixWorld),a.setFromMatrixPosition(b.target.matrixWorld),x.direction.sub(a),x.direction.transformDirection(S),u++}else if(b.isRectAreaLight){let x=r.rectArea[m];x.position.setFromMatrixPosition(b.matrixWorld),x.position.applyMatrix4(S),l.identity(),s.copy(b.matrixWorld),s.premultiply(S),l.extractRotation(s),x.halfWidth.set(.5*b.width,0,0),x.halfHeight.set(0,.5*b.height,0),x.halfWidth.applyMatrix4(l),x.halfHeight.applyMatrix4(l),m++}else if(b.isPointLight){let x=r.point[p];x.position.setFromMatrixPosition(b.matrixWorld),x.position.applyMatrix4(S),p++}else if(b.isHemisphereLight){let x=r.hemi[_];x.direction.setFromMatrixPosition(b.matrixWorld),x.direction.transformDirection(S),_++}}},state:r}}function Iu(n,e){let t=new Z0(n,e),i=[],r=[];return{init:function(){i.length=0,r.length=0},state:{lightsArray:i,shadowsArray:r,lights:t},setupLights:function(a){t.setup(i,a)},setupLightsView:function(a){t.setupView(i,a)},pushLight:function(a){i.push(a)},pushShadow:function(a){r.push(a)}}}function J0(n,e){let t=new WeakMap;return{get:function(i,r=0){let a=t.get(i),s;return a===void 0?(s=new Iu(n,e),t.set(i,[s])):r>=a.length?(s=new Iu(n,e),a.push(s)):s=a[r],s},dispose:function(){t=new WeakMap}}}var Gc=class extends _n{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Vc=class extends _n{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function K0(n,e,t){let i=new va,r=new Ne,a=new Ne,s=new zt,l=new Gc({depthPacking:3201}),c=new Vc,h={},d=t.maxTextureSize,p={[ir]:Ai,[Ai]:ir,2:2},u=new Yt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ne},radius:{value:4}},vertexShader:`void main() {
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
}`}),m=u.clone();m.defines.HORIZONTAL_PASS=1;let _=new ft;_.setAttribute("position",new it(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let S=new pt(_,u),v=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ep;let E=this.type;function b(U,k){let K=e.update(S);u.defines.VSM_SAMPLES!==U.blurSamples&&(u.defines.VSM_SAMPLES=U.blurSamples,m.defines.VSM_SAMPLES=U.blurSamples,u.needsUpdate=!0,m.needsUpdate=!0),U.mapPass===null&&(U.mapPass=new Di(r.x,r.y)),u.uniforms.shadow_pass.value=U.map.texture,u.uniforms.resolution.value=U.mapSize,u.uniforms.radius.value=U.radius,n.setRenderTarget(U.mapPass),n.clear(),n.renderBufferDirect(k,null,K,u,S,null),m.uniforms.shadow_pass.value=U.mapPass.texture,m.uniforms.resolution.value=U.mapSize,m.uniforms.radius.value=U.radius,n.setRenderTarget(U.map),n.clear(),n.renderBufferDirect(k,null,K,m,S,null)}function x(U,k,K,Y){let ie=null,le=K.isPointLight===!0?U.customDistanceMaterial:U.customDepthMaterial;if(le!==void 0)ie=le;else if(ie=K.isPointLight===!0?c:l,n.localClippingEnabled&&k.clipShadows===!0&&Array.isArray(k.clippingPlanes)&&k.clippingPlanes.length!==0||k.displacementMap&&k.displacementScale!==0||k.alphaMap&&k.alphaTest>0||k.map&&k.alphaTest>0){let V=ie.uuid,ae=k.uuid,de=h[V];de===void 0&&(de={},h[V]=de);let Ce=de[ae];Ce===void 0&&(Ce=ie.clone(),de[ae]=Ce,k.addEventListener("dispose",D)),ie=Ce}return ie.visible=k.visible,ie.wireframe=k.wireframe,ie.side=Y===Nn?k.shadowSide!==null?k.shadowSide:k.side:k.shadowSide!==null?k.shadowSide:p[k.side],ie.alphaMap=k.alphaMap,ie.alphaTest=k.alphaTest,ie.map=k.map,ie.clipShadows=k.clipShadows,ie.clippingPlanes=k.clippingPlanes,ie.clipIntersection=k.clipIntersection,ie.displacementMap=k.displacementMap,ie.displacementScale=k.displacementScale,ie.displacementBias=k.displacementBias,ie.wireframeLinewidth=k.wireframeLinewidth,ie.linewidth=k.linewidth,K.isPointLight===!0&&ie.isMeshDistanceMaterial===!0&&(n.properties.get(ie).light=K),ie}function I(U,k,K,Y,ie){if(U.visible===!1)return;if(U.layers.test(k.layers)&&(U.isMesh||U.isLine||U.isPoints)&&(U.castShadow||U.receiveShadow&&ie===Nn)&&(!U.frustumCulled||i.intersectsObject(U))){U.modelViewMatrix.multiplyMatrices(K.matrixWorldInverse,U.matrixWorld);let V=e.update(U),ae=U.material;if(Array.isArray(ae)){let de=V.groups;for(let Ce=0,Ge=de.length;Ce<Ge;Ce++){let Me=de[Ce],ye=ae[Me.materialIndex];if(ye&&ye.visible){let Ae=x(U,ye,Y,ie);U.onBeforeShadow(n,U,k,K,V,Ae,Me),n.renderBufferDirect(K,null,V,Ae,U,Me),U.onAfterShadow(n,U,k,K,V,Ae,Me)}}}else if(ae.visible){let de=x(U,ae,Y,ie);U.onBeforeShadow(n,U,k,K,V,de,null),n.renderBufferDirect(K,null,V,de,U,null),U.onAfterShadow(n,U,k,K,V,de,null)}}let le=U.children;for(let V=0,ae=le.length;V<ae;V++)I(le[V],k,K,Y,ie)}function D(U){U.target.removeEventListener("dispose",D);for(let k in h){let K=h[k],Y=U.target.uuid;Y in K&&(K[Y].dispose(),delete K[Y])}}this.render=function(U,k,K){if(v.enabled===!1||v.autoUpdate===!1&&v.needsUpdate===!1||U.length===0)return;let Y=n.getRenderTarget(),ie=n.getActiveCubeFace(),le=n.getActiveMipmapLevel(),V=n.state;V.setBlending(0),V.buffers.color.setClear(1,1,1,1),V.buffers.depth.setTest(!0),V.setScissorTest(!1);let ae=E!==Nn&&this.type===Nn,de=E===Nn&&this.type!==Nn;for(let Ce=0,Ge=U.length;Ce<Ge;Ce++){let Me=U[Ce],ye=Me.shadow;if(ye===void 0){console.warn("THREE.WebGLShadowMap:",Me,"has no shadow.");continue}if(ye.autoUpdate===!1&&ye.needsUpdate===!1)continue;r.copy(ye.mapSize);let Ae=ye.getFrameExtents();if(r.multiply(Ae),a.copy(ye.mapSize),(r.x>d||r.y>d)&&(r.x>d&&(a.x=Math.floor(d/Ae.x),r.x=a.x*Ae.x,ye.mapSize.x=a.x),r.y>d&&(a.y=Math.floor(d/Ae.y),r.y=a.y*Ae.y,ye.mapSize.y=a.y)),ye.map===null||ae===!0||de===!0){let ge=this.type!==Nn?{minFilter:Ui,magFilter:Ui}:{};ye.map!==null&&ye.map.dispose(),ye.map=new Di(r.x,r.y,ge),ye.map.texture.name=Me.name+".shadowMap",ye.camera.updateProjectionMatrix()}n.setRenderTarget(ye.map),n.clear();let ce=ye.getViewportCount();for(let ge=0;ge<ce;ge++){let Xe=ye.getViewport(ge);s.set(a.x*Xe.x,a.y*Xe.y,a.x*Xe.z,a.y*Xe.w),V.viewport(s),ye.updateMatrices(Me,ge),i=ye.getFrustum(),I(k,K,ye.camera,Me,this.type)}ye.isPointLightShadow!==!0&&this.type===Nn&&b(ye,K),ye.needsUpdate=!1}E=this.type,v.needsUpdate=!1,n.setRenderTarget(Y,ie,le)}}function Q0(n,e,t){let i=t.isWebGL2,r=new function(){let O=!1,Ie=new zt,se=null,oe=new zt(0,0,0,0);return{setMask:function(Re){se===Re||O||(n.colorMask(Re,Re,Re,Re),se=Re)},setLocked:function(Re){O=Re},setClear:function(Re,qe,Ze,at,mt){mt===!0&&(Re*=at,qe*=at,Ze*=at),Ie.set(Re,qe,Ze,at),oe.equals(Ie)===!1&&(n.clearColor(Re,qe,Ze,at),oe.copy(Ie))},reset:function(){O=!1,se=null,oe.set(-1,0,0,0)}}},a=new function(){let O=!1,Ie=null,se=null,oe=null;return{setTest:function(Re){Re?fe(n.DEPTH_TEST):q(n.DEPTH_TEST)},setMask:function(Re){Ie===Re||O||(n.depthMask(Re),Ie=Re)},setFunc:function(Re){if(se!==Re){switch(Re){case 0:n.depthFunc(n.NEVER);break;case 1:n.depthFunc(n.ALWAYS);break;case 2:n.depthFunc(n.LESS);break;case 3:default:n.depthFunc(n.LEQUAL);break;case 4:n.depthFunc(n.EQUAL);break;case 5:n.depthFunc(n.GEQUAL);break;case 6:n.depthFunc(n.GREATER);break;case 7:n.depthFunc(n.NOTEQUAL)}se=Re}},setLocked:function(Re){O=Re},setClear:function(Re){oe!==Re&&(n.clearDepth(Re),oe=Re)},reset:function(){O=!1,Ie=null,se=null,oe=null}}},s=new function(){let O=!1,Ie=null,se=null,oe=null,Re=null,qe=null,Ze=null,at=null,mt=null;return{setTest:function(nt){O||(nt?fe(n.STENCIL_TEST):q(n.STENCIL_TEST))},setMask:function(nt){Ie===nt||O||(n.stencilMask(nt),Ie=nt)},setFunc:function(nt,Je,gt){se===nt&&oe===Je&&Re===gt||(n.stencilFunc(nt,Je,gt),se=nt,oe=Je,Re=gt)},setOp:function(nt,Je,gt){qe===nt&&Ze===Je&&at===gt||(n.stencilOp(nt,Je,gt),qe=nt,Ze=Je,at=gt)},setLocked:function(nt){O=nt},setClear:function(nt){mt!==nt&&(n.clearStencil(nt),mt=nt)},reset:function(){O=!1,Ie=null,se=null,oe=null,Re=null,qe=null,Ze=null,at=null,mt=null}}},l=new WeakMap,c=new WeakMap,h={},d={},p=new WeakMap,u=[],m=null,_=!1,S=null,v=null,E=null,b=null,x=null,I=null,D=null,U=new je(0,0,0),k=0,K=!1,Y=null,ie=null,le=null,V=null,ae=null,de=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Ce=!1,Ge=0,Me=n.getParameter(n.VERSION);Me.indexOf("WebGL")!==-1?(Ge=parseFloat(/^WebGL (\d)/.exec(Me)[1]),Ce=Ge>=1):Me.indexOf("OpenGL ES")!==-1&&(Ge=parseFloat(/^OpenGL ES (\d)/.exec(Me)[1]),Ce=Ge>=2);let ye=null,Ae={},ce=n.getParameter(n.SCISSOR_BOX),ge=n.getParameter(n.VIEWPORT),Xe=new zt().fromArray(ce),z=new zt().fromArray(ge);function F(O,Ie,se,oe){let Re=new Uint8Array(4),qe=n.createTexture();n.bindTexture(O,qe),n.texParameteri(O,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(O,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ze=0;Ze<se;Ze++)!i||O!==n.TEXTURE_3D&&O!==n.TEXTURE_2D_ARRAY?n.texImage2D(Ie+Ze,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Re):n.texImage3D(Ie,0,n.RGBA,1,1,oe,0,n.RGBA,n.UNSIGNED_BYTE,Re);return qe}let Z={};function fe(O){h[O]!==!0&&(n.enable(O),h[O]=!0)}function q(O){h[O]!==!1&&(n.disable(O),h[O]=!1)}Z[n.TEXTURE_2D]=F(n.TEXTURE_2D,n.TEXTURE_2D,1),Z[n.TEXTURE_CUBE_MAP]=F(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),i&&(Z[n.TEXTURE_2D_ARRAY]=F(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Z[n.TEXTURE_3D]=F(n.TEXTURE_3D,n.TEXTURE_3D,1,1)),r.setClear(0,0,0,1),a.setClear(1),s.setClear(0),fe(n.DEPTH_TEST),a.setFunc(3),pe(!1),we(1),fe(n.CULL_FACE),ee(0);let ve={[vr]:n.FUNC_ADD,101:n.FUNC_SUBTRACT,102:n.FUNC_REVERSE_SUBTRACT};if(i)ve[103]=n.MIN,ve[104]=n.MAX;else{let O=e.get("EXT_blend_minmax");O!==null&&(ve[103]=O.MIN_EXT,ve[104]=O.MAX_EXT)}let J={200:n.ZERO,201:n.ONE,202:n.SRC_COLOR,[Sc]:n.SRC_ALPHA,210:n.SRC_ALPHA_SATURATE,208:n.DST_COLOR,206:n.DST_ALPHA,203:n.ONE_MINUS_SRC_COLOR,[Ec]:n.ONE_MINUS_SRC_ALPHA,209:n.ONE_MINUS_DST_COLOR,207:n.ONE_MINUS_DST_ALPHA,211:n.CONSTANT_COLOR,212:n.ONE_MINUS_CONSTANT_COLOR,213:n.CONSTANT_ALPHA,214:n.ONE_MINUS_CONSTANT_ALPHA};function ee(O,Ie,se,oe,Re,qe,Ze,at,mt,nt){if(O!==0){if(_===!1&&(fe(n.BLEND),_=!0),O===5)Re=Re||Ie,qe=qe||se,Ze=Ze||oe,Ie===v&&Re===x||(n.blendEquationSeparate(ve[Ie],ve[Re]),v=Ie,x=Re),se===E&&oe===b&&qe===I&&Ze===D||(n.blendFuncSeparate(J[se],J[oe],J[qe],J[Ze]),E=se,b=oe,I=qe,D=Ze),at.equals(U)!==!1&&mt===k||(n.blendColor(at.r,at.g,at.b,mt),U.copy(at),k=mt),S=O,K=!1;else if(O!==S||nt!==K){if(v===vr&&x===vr||(n.blendEquation(n.FUNC_ADD),v=vr,x=vr),nt)switch(O){case 1:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case 2:n.blendFunc(n.ONE,n.ONE);break;case 3:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case 4:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",O)}else switch(O){case 1:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case 2:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case 3:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case 4:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",O)}E=null,b=null,I=null,D=null,U.set(0,0,0),k=0,S=O,K=nt}}else _===!0&&(q(n.BLEND),_=!1)}function pe(O){Y!==O&&(O?n.frontFace(n.CW):n.frontFace(n.CCW),Y=O)}function we(O){O!==0?(fe(n.CULL_FACE),O!==ie&&(O===1?n.cullFace(n.BACK):O===2?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):q(n.CULL_FACE),ie=O}function be(O,Ie,se){O?(fe(n.POLYGON_OFFSET_FILL),V===Ie&&ae===se||(n.polygonOffset(Ie,se),V=Ie,ae=se)):q(n.POLYGON_OFFSET_FILL)}return{buffers:{color:r,depth:a,stencil:s},enable:fe,disable:q,bindFramebuffer:function(O,Ie){return d[O]!==Ie&&(n.bindFramebuffer(O,Ie),d[O]=Ie,i&&(O===n.DRAW_FRAMEBUFFER&&(d[n.FRAMEBUFFER]=Ie),O===n.FRAMEBUFFER&&(d[n.DRAW_FRAMEBUFFER]=Ie)),!0)},drawBuffers:function(O,Ie){let se=u,oe=!1;if(O)if(se=p.get(Ie),se===void 0&&(se=[],p.set(Ie,se)),O.isWebGLMultipleRenderTargets){let Re=O.texture;if(se.length!==Re.length||se[0]!==n.COLOR_ATTACHMENT0){for(let qe=0,Ze=Re.length;qe<Ze;qe++)se[qe]=n.COLOR_ATTACHMENT0+qe;se.length=Re.length,oe=!0}}else se[0]!==n.COLOR_ATTACHMENT0&&(se[0]=n.COLOR_ATTACHMENT0,oe=!0);else se[0]!==n.BACK&&(se[0]=n.BACK,oe=!0);oe&&(t.isWebGL2?n.drawBuffers(se):e.get("WEBGL_draw_buffers").drawBuffersWEBGL(se))},useProgram:function(O){return m!==O&&(n.useProgram(O),m=O,!0)},setBlending:ee,setMaterial:function(O,Ie){O.side===2?q(n.CULL_FACE):fe(n.CULL_FACE);let se=O.side===Ai;Ie&&(se=!se),pe(se),O.blending===1&&O.transparent===!1?ee(0):ee(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),a.setFunc(O.depthFunc),a.setTest(O.depthTest),a.setMask(O.depthWrite),r.setMask(O.colorWrite);let oe=O.stencilWrite;s.setTest(oe),oe&&(s.setMask(O.stencilWriteMask),s.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),s.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),be(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?fe(n.SAMPLE_ALPHA_TO_COVERAGE):q(n.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:pe,setCullFace:we,setLineWidth:function(O){O!==le&&(Ce&&n.lineWidth(O),le=O)},setPolygonOffset:be,setScissorTest:function(O){O?fe(n.SCISSOR_TEST):q(n.SCISSOR_TEST)},activeTexture:function(O){O===void 0&&(O=n.TEXTURE0+de-1),ye!==O&&(n.activeTexture(O),ye=O)},bindTexture:function(O,Ie,se){se===void 0&&(se=ye===null?n.TEXTURE0+de-1:ye);let oe=Ae[se];oe===void 0&&(oe={type:void 0,texture:void 0},Ae[se]=oe),oe.type===O&&oe.texture===Ie||(ye!==se&&(n.activeTexture(se),ye=se),n.bindTexture(O,Ie||Z[O]),oe.type=O,oe.texture=Ie)},unbindTexture:function(){let O=Ae[ye];O!==void 0&&O.type!==void 0&&(n.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)},compressedTexImage2D:function(){try{n.compressedTexImage2D.apply(n,arguments)}catch(O){console.error("THREE.WebGLState:",O)}},compressedTexImage3D:function(){try{n.compressedTexImage3D.apply(n,arguments)}catch(O){console.error("THREE.WebGLState:",O)}},texImage2D:function(){try{n.texImage2D.apply(n,arguments)}catch(O){console.error("THREE.WebGLState:",O)}},texImage3D:function(){try{n.texImage3D.apply(n,arguments)}catch(O){console.error("THREE.WebGLState:",O)}},updateUBOMapping:function(O,Ie){let se=c.get(Ie);se===void 0&&(se=new WeakMap,c.set(Ie,se));let oe=se.get(O);oe===void 0&&(oe=n.getUniformBlockIndex(Ie,O.name),se.set(O,oe))},uniformBlockBinding:function(O,Ie){let se=c.get(Ie).get(O);l.get(Ie)!==se&&(n.uniformBlockBinding(Ie,se,O.__bindingPointIndex),l.set(Ie,se))},texStorage2D:function(){try{n.texStorage2D.apply(n,arguments)}catch(O){console.error("THREE.WebGLState:",O)}},texStorage3D:function(){try{n.texStorage3D.apply(n,arguments)}catch(O){console.error("THREE.WebGLState:",O)}},texSubImage2D:function(){try{n.texSubImage2D.apply(n,arguments)}catch(O){console.error("THREE.WebGLState:",O)}},texSubImage3D:function(){try{n.texSubImage3D.apply(n,arguments)}catch(O){console.error("THREE.WebGLState:",O)}},compressedTexSubImage2D:function(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(O){console.error("THREE.WebGLState:",O)}},compressedTexSubImage3D:function(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(O){console.error("THREE.WebGLState:",O)}},scissor:function(O){Xe.equals(O)===!1&&(n.scissor(O.x,O.y,O.z,O.w),Xe.copy(O))},viewport:function(O){z.equals(O)===!1&&(n.viewport(O.x,O.y,O.z,O.w),z.copy(O))},reset:function(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),i===!0&&(n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null)),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},ye=null,Ae={},d={},p=new WeakMap,u=[],m=null,_=!1,S=null,v=null,E=null,b=null,x=null,I=null,D=null,U=new je(0,0,0),k=0,K=!1,Y=null,ie=null,le=null,V=null,ae=null,Xe.set(0,0,n.canvas.width,n.canvas.height),z.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),s.reset()}}}function $0(n,e,t,i,r,a,s){let l=r.isWebGL2,c=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,h=typeof navigator<"u"&&/OculusBrowser/g.test(navigator.userAgent),d=new WeakMap,p,u=new WeakMap,m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(z,F){return m?new OffscreenCanvas(z,F):Io("canvas")}function S(z,F,Z,fe){let q=1;if((z.width>fe||z.height>fe)&&(q=fe/Math.max(z.width,z.height)),q<1||F===!0){if(typeof HTMLImageElement<"u"&&z instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&z instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&z instanceof ImageBitmap){let ve=F?Lo:Math.floor,J=ve(q*z.width),ee=ve(q*z.height);p===void 0&&(p=_(J,ee));let pe=Z?_(J,ee):p;return pe.width=J,pe.height=ee,pe.getContext("2d").drawImage(z,0,0,J,ee),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+z.width+"x"+z.height+") to ("+J+"x"+ee+")."),pe}return"data"in z&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+z.width+"x"+z.height+")."),z}return z}function v(z){return Lc(z.width)&&Lc(z.height)}function E(z,F){return z.generateMipmaps&&F&&z.minFilter!==Ui&&z.minFilter!==Si}function b(z){n.generateMipmap(z)}function x(z,F,Z,fe,q=!1){if(l===!1)return F;if(z!==null){if(n[z]!==void 0)return n[z];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+z+"'")}let ve=F;if(F===n.RED&&(Z===n.FLOAT&&(ve=n.R32F),Z===n.HALF_FLOAT&&(ve=n.R16F),Z===n.UNSIGNED_BYTE&&(ve=n.R8)),F===n.RED_INTEGER&&(Z===n.UNSIGNED_BYTE&&(ve=n.R8UI),Z===n.UNSIGNED_SHORT&&(ve=n.R16UI),Z===n.UNSIGNED_INT&&(ve=n.R32UI),Z===n.BYTE&&(ve=n.R8I),Z===n.SHORT&&(ve=n.R16I),Z===n.INT&&(ve=n.R32I)),F===n.RG&&(Z===n.FLOAT&&(ve=n.RG32F),Z===n.HALF_FLOAT&&(ve=n.RG16F),Z===n.UNSIGNED_BYTE&&(ve=n.RG8)),F===n.RGBA){let J=q?Ao:jt.getTransfer(fe);Z===n.FLOAT&&(ve=n.RGBA32F),Z===n.HALF_FLOAT&&(ve=n.RGBA16F),Z===n.UNSIGNED_BYTE&&(ve=J===ei?n.SRGB8_ALPHA8:n.RGBA8),Z===n.UNSIGNED_SHORT_4_4_4_4&&(ve=n.RGBA4),Z===n.UNSIGNED_SHORT_5_5_5_1&&(ve=n.RGB5_A1)}return ve!==n.R16F&&ve!==n.R32F&&ve!==n.RG16F&&ve!==n.RG32F&&ve!==n.RGBA16F&&ve!==n.RGBA32F||e.get("EXT_color_buffer_float"),ve}function I(z,F,Z){return E(z,Z)===!0||z.isFramebufferTexture&&z.minFilter!==Ui&&z.minFilter!==Si?Math.log2(Math.max(F.width,F.height))+1:z.mipmaps!==void 0&&z.mipmaps.length>0?z.mipmaps.length:z.isCompressedTexture&&Array.isArray(z.image)?F.mipmaps.length:1}function D(z){return z===Ui||z===xd||z===Hl?n.NEAREST:n.LINEAR}function U(z){let F=z.target;F.removeEventListener("dispose",U),(function(Z){let fe=i.get(Z);if(fe.__webglInit===void 0)return;let q=Z.source,ve=u.get(q);if(ve){let J=ve[fe.__cacheKey];J.usedTimes--,J.usedTimes===0&&K(Z),Object.keys(ve).length===0&&u.delete(q)}i.remove(Z)})(F),F.isVideoTexture&&d.delete(F)}function k(z){let F=z.target;F.removeEventListener("dispose",k),(function(Z){let fe=Z.texture,q=i.get(Z),ve=i.get(fe);if(ve.__webglTexture!==void 0&&(n.deleteTexture(ve.__webglTexture),s.memory.textures--),Z.depthTexture&&Z.depthTexture.dispose(),Z.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(q.__webglFramebuffer[J]))for(let ee=0;ee<q.__webglFramebuffer[J].length;ee++)n.deleteFramebuffer(q.__webglFramebuffer[J][ee]);else n.deleteFramebuffer(q.__webglFramebuffer[J]);q.__webglDepthbuffer&&n.deleteRenderbuffer(q.__webglDepthbuffer[J])}else{if(Array.isArray(q.__webglFramebuffer))for(let J=0;J<q.__webglFramebuffer.length;J++)n.deleteFramebuffer(q.__webglFramebuffer[J]);else n.deleteFramebuffer(q.__webglFramebuffer);if(q.__webglDepthbuffer&&n.deleteRenderbuffer(q.__webglDepthbuffer),q.__webglMultisampledFramebuffer&&n.deleteFramebuffer(q.__webglMultisampledFramebuffer),q.__webglColorRenderbuffer)for(let J=0;J<q.__webglColorRenderbuffer.length;J++)q.__webglColorRenderbuffer[J]&&n.deleteRenderbuffer(q.__webglColorRenderbuffer[J]);q.__webglDepthRenderbuffer&&n.deleteRenderbuffer(q.__webglDepthRenderbuffer)}if(Z.isWebGLMultipleRenderTargets)for(let J=0,ee=fe.length;J<ee;J++){let pe=i.get(fe[J]);pe.__webglTexture&&(n.deleteTexture(pe.__webglTexture),s.memory.textures--),i.remove(fe[J])}i.remove(fe),i.remove(Z)})(F)}function K(z){let F=i.get(z);n.deleteTexture(F.__webglTexture);let Z=z.source;delete u.get(Z)[F.__cacheKey],s.memory.textures--}let Y=0;function ie(z,F){let Z=i.get(z);if(z.isVideoTexture&&(function(fe){let q=s.render.frame;d.get(fe)!==q&&(d.set(fe,q),fe.update())})(z),z.isRenderTargetTexture===!1&&z.version>0&&Z.__version!==z.version){let fe=z.image;if(fe===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else{if(fe.complete!==!1)return void Ge(Z,z,F);console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete")}}t.bindTexture(n.TEXTURE_2D,Z.__webglTexture,n.TEXTURE0+F)}let le={[ds]:n.REPEAT,[Fn]:n.CLAMP_TO_EDGE,[Ac]:n.MIRRORED_REPEAT},V={[Ui]:n.NEAREST,[xd]:n.NEAREST_MIPMAP_NEAREST,[Hl]:n.NEAREST_MIPMAP_LINEAR,[Si]:n.LINEAR,[uf]:n.LINEAR_MIPMAP_NEAREST,[ha]:n.LINEAR_MIPMAP_LINEAR},ae={512:n.NEVER,519:n.ALWAYS,513:n.LESS,515:n.LEQUAL,514:n.EQUAL,518:n.GEQUAL,516:n.GREATER,517:n.NOTEQUAL};function de(z,F,Z){if(Z?(n.texParameteri(z,n.TEXTURE_WRAP_S,le[F.wrapS]),n.texParameteri(z,n.TEXTURE_WRAP_T,le[F.wrapT]),z!==n.TEXTURE_3D&&z!==n.TEXTURE_2D_ARRAY||n.texParameteri(z,n.TEXTURE_WRAP_R,le[F.wrapR]),n.texParameteri(z,n.TEXTURE_MAG_FILTER,V[F.magFilter]),n.texParameteri(z,n.TEXTURE_MIN_FILTER,V[F.minFilter])):(n.texParameteri(z,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(z,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE),z!==n.TEXTURE_3D&&z!==n.TEXTURE_2D_ARRAY||n.texParameteri(z,n.TEXTURE_WRAP_R,n.CLAMP_TO_EDGE),F.wrapS===Fn&&F.wrapT===Fn||console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),n.texParameteri(z,n.TEXTURE_MAG_FILTER,D(F.magFilter)),n.texParameteri(z,n.TEXTURE_MIN_FILTER,D(F.minFilter)),F.minFilter!==Ui&&F.minFilter!==Si&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),F.compareFunction&&(n.texParameteri(z,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(z,n.TEXTURE_COMPARE_FUNC,ae[F.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){let fe=e.get("EXT_texture_filter_anisotropic");if(F.magFilter===Ui||F.minFilter!==Hl&&F.minFilter!==ha||F.type===Qn&&e.has("OES_texture_float_linear")===!1||l===!1&&F.type===ln&&e.has("OES_texture_half_float_linear")===!1)return;(F.anisotropy>1||i.get(F).__currentAnisotropy)&&(n.texParameterf(z,fe.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(F.anisotropy,r.getMaxAnisotropy())),i.get(F).__currentAnisotropy=F.anisotropy)}}function Ce(z,F){let Z=!1;z.__webglInit===void 0&&(z.__webglInit=!0,F.addEventListener("dispose",U));let fe=F.source,q=u.get(fe);q===void 0&&(q={},u.set(fe,q));let ve=(function(J){let ee=[];return ee.push(J.wrapS),ee.push(J.wrapT),ee.push(J.wrapR||0),ee.push(J.magFilter),ee.push(J.minFilter),ee.push(J.anisotropy),ee.push(J.internalFormat),ee.push(J.format),ee.push(J.type),ee.push(J.generateMipmaps),ee.push(J.premultiplyAlpha),ee.push(J.flipY),ee.push(J.unpackAlignment),ee.push(J.colorSpace),ee.join()})(F);if(ve!==z.__cacheKey){q[ve]===void 0&&(q[ve]={texture:n.createTexture(),usedTimes:0},s.memory.textures++,Z=!0),q[ve].usedTimes++;let J=q[z.__cacheKey];J!==void 0&&(q[z.__cacheKey].usedTimes--,J.usedTimes===0&&K(F)),z.__cacheKey=ve,z.__webglTexture=q[ve].texture}return Z}function Ge(z,F,Z){let fe=n.TEXTURE_2D;(F.isDataArrayTexture||F.isCompressedArrayTexture)&&(fe=n.TEXTURE_2D_ARRAY),F.isData3DTexture&&(fe=n.TEXTURE_3D);let q=Ce(z,F),ve=F.source;t.bindTexture(fe,z.__webglTexture,n.TEXTURE0+Z);let J=i.get(ve);if(ve.version!==J.__version||q===!0){t.activeTexture(n.TEXTURE0+Z);let ee=jt.getPrimaries(jt.workingColorSpace),pe=F.colorSpace===yn?null:jt.getPrimaries(F.colorSpace),we=F.colorSpace===yn||ee===pe?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,F.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,F.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,we);let be=(function(Je){return!l&&(Je.wrapS!==Fn||Je.wrapT!==Fn||Je.minFilter!==Ui&&Je.minFilter!==Si)})(F)&&v(F.image)===!1,O=S(F.image,be,!1,r.maxTextureSize);O=Xe(F,O);let Ie=v(O)||l,se=a.convert(F.format,F.colorSpace),oe,Re=a.convert(F.type),qe=x(F.internalFormat,se,Re,F.colorSpace,F.isVideoTexture);de(fe,F,Ie);let Ze=F.mipmaps,at=l&&F.isVideoTexture!==!0&&qe!==hp,mt=J.__version===void 0||q===!0,nt=I(F,O,Ie);if(F.isDepthTexture)qe=n.DEPTH_COMPONENT,l?qe=F.type===Qn?n.DEPTH_COMPONENT32F:F.type===Kn?n.DEPTH_COMPONENT24:F.type===_r?n.DEPTH24_STENCIL8:n.DEPTH_COMPONENT16:F.type===Qn&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),F.format===Mr&&qe===n.DEPTH_COMPONENT&&F.type!==Rh&&F.type!==Kn&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),F.type=Kn,Re=a.convert(F.type)),F.format===da&&qe===n.DEPTH_COMPONENT&&(qe=n.DEPTH_STENCIL,F.type!==_r&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),F.type=_r,Re=a.convert(F.type))),mt&&(at?t.texStorage2D(n.TEXTURE_2D,1,qe,O.width,O.height):t.texImage2D(n.TEXTURE_2D,0,qe,O.width,O.height,0,se,Re,null));else if(F.isDataTexture)if(Ze.length>0&&Ie){at&&mt&&t.texStorage2D(n.TEXTURE_2D,nt,qe,Ze[0].width,Ze[0].height);for(let Je=0,gt=Ze.length;Je<gt;Je++)oe=Ze[Je],at?t.texSubImage2D(n.TEXTURE_2D,Je,0,0,oe.width,oe.height,se,Re,oe.data):t.texImage2D(n.TEXTURE_2D,Je,qe,oe.width,oe.height,0,se,Re,oe.data);F.generateMipmaps=!1}else at?(mt&&t.texStorage2D(n.TEXTURE_2D,nt,qe,O.width,O.height),t.texSubImage2D(n.TEXTURE_2D,0,0,0,O.width,O.height,se,Re,O.data)):t.texImage2D(n.TEXTURE_2D,0,qe,O.width,O.height,0,se,Re,O.data);else if(F.isCompressedTexture)if(F.isCompressedArrayTexture){at&&mt&&t.texStorage3D(n.TEXTURE_2D_ARRAY,nt,qe,Ze[0].width,Ze[0].height,O.depth);for(let Je=0,gt=Ze.length;Je<gt;Je++)oe=Ze[Je],F.format!==vn?se!==null?at?t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Je,0,0,0,oe.width,oe.height,O.depth,se,oe.data,0,0):t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,Je,qe,oe.width,oe.height,O.depth,0,oe.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):at?t.texSubImage3D(n.TEXTURE_2D_ARRAY,Je,0,0,0,oe.width,oe.height,O.depth,se,Re,oe.data):t.texImage3D(n.TEXTURE_2D_ARRAY,Je,qe,oe.width,oe.height,O.depth,0,se,Re,oe.data)}else{at&&mt&&t.texStorage2D(n.TEXTURE_2D,nt,qe,Ze[0].width,Ze[0].height);for(let Je=0,gt=Ze.length;Je<gt;Je++)oe=Ze[Je],F.format!==vn?se!==null?at?t.compressedTexSubImage2D(n.TEXTURE_2D,Je,0,0,oe.width,oe.height,se,oe.data):t.compressedTexImage2D(n.TEXTURE_2D,Je,qe,oe.width,oe.height,0,oe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):at?t.texSubImage2D(n.TEXTURE_2D,Je,0,0,oe.width,oe.height,se,Re,oe.data):t.texImage2D(n.TEXTURE_2D,Je,qe,oe.width,oe.height,0,se,Re,oe.data)}else if(F.isDataArrayTexture)at?(mt&&t.texStorage3D(n.TEXTURE_2D_ARRAY,nt,qe,O.width,O.height,O.depth),t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,O.width,O.height,O.depth,se,Re,O.data)):t.texImage3D(n.TEXTURE_2D_ARRAY,0,qe,O.width,O.height,O.depth,0,se,Re,O.data);else if(F.isData3DTexture)at?(mt&&t.texStorage3D(n.TEXTURE_3D,nt,qe,O.width,O.height,O.depth),t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,O.width,O.height,O.depth,se,Re,O.data)):t.texImage3D(n.TEXTURE_3D,0,qe,O.width,O.height,O.depth,0,se,Re,O.data);else if(F.isFramebufferTexture){if(mt)if(at)t.texStorage2D(n.TEXTURE_2D,nt,qe,O.width,O.height);else{let Je=O.width,gt=O.height;for(let ai=0;ai<nt;ai++)t.texImage2D(n.TEXTURE_2D,ai,qe,Je,gt,0,se,Re,null),Je>>=1,gt>>=1}}else if(Ze.length>0&&Ie){at&&mt&&t.texStorage2D(n.TEXTURE_2D,nt,qe,Ze[0].width,Ze[0].height);for(let Je=0,gt=Ze.length;Je<gt;Je++)oe=Ze[Je],at?t.texSubImage2D(n.TEXTURE_2D,Je,0,0,se,Re,oe):t.texImage2D(n.TEXTURE_2D,Je,qe,se,Re,oe);F.generateMipmaps=!1}else at?(mt&&t.texStorage2D(n.TEXTURE_2D,nt,qe,O.width,O.height),t.texSubImage2D(n.TEXTURE_2D,0,0,0,se,Re,O)):t.texImage2D(n.TEXTURE_2D,0,qe,se,Re,O);E(F,Ie)&&b(fe),J.__version=ve.version,F.onUpdate&&F.onUpdate(F)}z.__version=F.version}function Me(z,F,Z,fe,q,ve){let J=a.convert(Z.format,Z.colorSpace),ee=a.convert(Z.type),pe=x(Z.internalFormat,J,ee,Z.colorSpace);if(!i.get(F).__hasExternalTextures){let we=Math.max(1,F.width>>ve),be=Math.max(1,F.height>>ve);q===n.TEXTURE_3D||q===n.TEXTURE_2D_ARRAY?t.texImage3D(q,ve,pe,we,be,F.depth,0,J,ee,null):t.texImage2D(q,ve,pe,we,be,0,J,ee,null)}t.bindFramebuffer(n.FRAMEBUFFER,z),ge(F)?c.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,fe,q,i.get(Z).__webglTexture,0,ce(F)):(q===n.TEXTURE_2D||q>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&q<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,fe,q,i.get(Z).__webglTexture,ve),t.bindFramebuffer(n.FRAMEBUFFER,null)}function ye(z,F,Z){if(n.bindRenderbuffer(n.RENDERBUFFER,z),F.depthBuffer&&!F.stencilBuffer){let fe=l===!0?n.DEPTH_COMPONENT24:n.DEPTH_COMPONENT16;if(Z||ge(F)){let q=F.depthTexture;q&&q.isDepthTexture&&(q.type===Qn?fe=n.DEPTH_COMPONENT32F:q.type===Kn&&(fe=n.DEPTH_COMPONENT24));let ve=ce(F);ge(F)?c.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ve,fe,F.width,F.height):n.renderbufferStorageMultisample(n.RENDERBUFFER,ve,fe,F.width,F.height)}else n.renderbufferStorage(n.RENDERBUFFER,fe,F.width,F.height);n.framebufferRenderbuffer(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.RENDERBUFFER,z)}else if(F.depthBuffer&&F.stencilBuffer){let fe=ce(F);Z&&ge(F)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,fe,n.DEPTH24_STENCIL8,F.width,F.height):ge(F)?c.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,fe,n.DEPTH24_STENCIL8,F.width,F.height):n.renderbufferStorage(n.RENDERBUFFER,n.DEPTH_STENCIL,F.width,F.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.RENDERBUFFER,z)}else{let fe=F.isWebGLMultipleRenderTargets===!0?F.texture:[F.texture];for(let q=0;q<fe.length;q++){let ve=fe[q],J=a.convert(ve.format,ve.colorSpace),ee=a.convert(ve.type),pe=x(ve.internalFormat,J,ee,ve.colorSpace),we=ce(F);Z&&ge(F)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,we,pe,F.width,F.height):ge(F)?c.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,we,pe,F.width,F.height):n.renderbufferStorage(n.RENDERBUFFER,pe,F.width,F.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Ae(z){let F=i.get(z),Z=z.isWebGLCubeRenderTarget===!0;if(z.depthTexture&&!F.__autoAllocateDepthBuffer){if(Z)throw new Error("target.depthTexture not supported in Cube render targets");(function(fe,q){if(q&&q.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,fe),!q.depthTexture||!q.depthTexture.isDepthTexture)throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");i.get(q.depthTexture).__webglTexture&&q.depthTexture.image.width===q.width&&q.depthTexture.image.height===q.height||(q.depthTexture.image.width=q.width,q.depthTexture.image.height=q.height,q.depthTexture.needsUpdate=!0),ie(q.depthTexture,0);let ve=i.get(q.depthTexture).__webglTexture,J=ce(q);if(q.depthTexture.format===Mr)ge(q)?c.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ve,0,J):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ve,0);else{if(q.depthTexture.format!==da)throw new Error("Unknown depthTexture format");ge(q)?c.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ve,0,J):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ve,0)}})(F.__webglFramebuffer,z)}else if(Z){F.__webglDepthbuffer=[];for(let fe=0;fe<6;fe++)t.bindFramebuffer(n.FRAMEBUFFER,F.__webglFramebuffer[fe]),F.__webglDepthbuffer[fe]=n.createRenderbuffer(),ye(F.__webglDepthbuffer[fe],z,!1)}else t.bindFramebuffer(n.FRAMEBUFFER,F.__webglFramebuffer),F.__webglDepthbuffer=n.createRenderbuffer(),ye(F.__webglDepthbuffer,z,!1);t.bindFramebuffer(n.FRAMEBUFFER,null)}function ce(z){return Math.min(r.maxSamples,z.samples)}function ge(z){let F=i.get(z);return l&&z.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&F.__useRenderToTexture!==!1}function Xe(z,F){let Z=z.colorSpace,fe=z.format,q=z.type;return z.isCompressedTexture===!0||z.isVideoTexture===!0||z.format===Cc||Z!==Hn&&Z!==yn&&(jt.getTransfer(Z)===ei?l===!1?e.has("EXT_sRGB")===!0&&fe===vn?(z.format=Cc,z.minFilter=Si,z.generateMipmaps=!1):F=Uo.sRGBToLinear(F):fe===vn&&q===br||console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",Z)),F}this.allocateTextureUnit=function(){let z=Y;return z>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+z+" texture units while this GPU supports only "+r.maxTextures),Y+=1,z},this.resetTextureUnits=function(){Y=0},this.setTexture2D=ie,this.setTexture2DArray=function(z,F){let Z=i.get(z);z.version>0&&Z.__version!==z.version?Ge(Z,z,F):t.bindTexture(n.TEXTURE_2D_ARRAY,Z.__webglTexture,n.TEXTURE0+F)},this.setTexture3D=function(z,F){let Z=i.get(z);z.version>0&&Z.__version!==z.version?Ge(Z,z,F):t.bindTexture(n.TEXTURE_3D,Z.__webglTexture,n.TEXTURE0+F)},this.setTextureCube=function(z,F){let Z=i.get(z);z.version>0&&Z.__version!==z.version?(function(fe,q,ve){if(q.image.length!==6)return;let J=Ce(fe,q),ee=q.source;t.bindTexture(n.TEXTURE_CUBE_MAP,fe.__webglTexture,n.TEXTURE0+ve);let pe=i.get(ee);if(ee.version!==pe.__version||J===!0){t.activeTexture(n.TEXTURE0+ve);let we=jt.getPrimaries(jt.workingColorSpace),be=q.colorSpace===yn?null:jt.getPrimaries(q.colorSpace),O=q.colorSpace===yn||we===be?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,q.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,q.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,q.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,O);let Ie=q.isCompressedTexture||q.image[0].isCompressedTexture,se=q.image[0]&&q.image[0].isDataTexture,oe=[];for(let lt=0;lt<6;lt++)oe[lt]=Ie||se?se?q.image[lt].image:q.image[lt]:S(q.image[lt],!1,!0,r.maxCubemapSize),oe[lt]=Xe(q,oe[lt]);let Re=oe[0],qe=v(Re)||l,Ze=a.convert(q.format,q.colorSpace),at=a.convert(q.type),mt=x(q.internalFormat,Ze,at,q.colorSpace),nt=l&&q.isVideoTexture!==!0,Je=pe.__version===void 0||J===!0,gt,ai=I(q,Re,qe);if(de(n.TEXTURE_CUBE_MAP,q,qe),Ie){nt&&Je&&t.texStorage2D(n.TEXTURE_CUBE_MAP,ai,mt,Re.width,Re.height);for(let lt=0;lt<6;lt++){gt=oe[lt].mipmaps;for(let xt=0;xt<gt.length;xt++){let yt=gt[xt];q.format!==vn?Ze!==null?nt?t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+lt,xt,0,0,yt.width,yt.height,Ze,yt.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+lt,xt,mt,yt.width,yt.height,0,yt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):nt?t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+lt,xt,0,0,yt.width,yt.height,Ze,at,yt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+lt,xt,mt,yt.width,yt.height,0,Ze,at,yt.data)}}}else{gt=q.mipmaps,nt&&Je&&(gt.length>0&&ai++,t.texStorage2D(n.TEXTURE_CUBE_MAP,ai,mt,oe[0].width,oe[0].height));for(let lt=0;lt<6;lt++)if(se){nt?t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0,0,0,oe[lt].width,oe[lt].height,Ze,at,oe[lt].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0,mt,oe[lt].width,oe[lt].height,0,Ze,at,oe[lt].data);for(let xt=0;xt<gt.length;xt++){let yt=gt[xt].image[lt].image;nt?t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+lt,xt+1,0,0,yt.width,yt.height,Ze,at,yt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+lt,xt+1,mt,yt.width,yt.height,0,Ze,at,yt.data)}}else{nt?t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0,0,0,Ze,at,oe[lt]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0,mt,Ze,at,oe[lt]);for(let xt=0;xt<gt.length;xt++){let yt=gt[xt];nt?t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+lt,xt+1,0,0,Ze,at,yt.image[lt]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+lt,xt+1,mt,Ze,at,yt.image[lt])}}}E(q,qe)&&b(n.TEXTURE_CUBE_MAP),pe.__version=ee.version,q.onUpdate&&q.onUpdate(q)}fe.__version=q.version})(Z,z,F):t.bindTexture(n.TEXTURE_CUBE_MAP,Z.__webglTexture,n.TEXTURE0+F)},this.rebindTextures=function(z,F,Z){let fe=i.get(z);F!==void 0&&Me(fe.__webglFramebuffer,z,z.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),Z!==void 0&&Ae(z)},this.setupRenderTarget=function(z){let F=z.texture,Z=i.get(z),fe=i.get(F);z.addEventListener("dispose",k),z.isWebGLMultipleRenderTargets!==!0&&(fe.__webglTexture===void 0&&(fe.__webglTexture=n.createTexture()),fe.__version=F.version,s.memory.textures++);let q=z.isWebGLCubeRenderTarget===!0,ve=z.isWebGLMultipleRenderTargets===!0,J=v(z)||l;if(q){Z.__webglFramebuffer=[];for(let ee=0;ee<6;ee++)if(l&&F.mipmaps&&F.mipmaps.length>0){Z.__webglFramebuffer[ee]=[];for(let pe=0;pe<F.mipmaps.length;pe++)Z.__webglFramebuffer[ee][pe]=n.createFramebuffer()}else Z.__webglFramebuffer[ee]=n.createFramebuffer()}else{if(l&&F.mipmaps&&F.mipmaps.length>0){Z.__webglFramebuffer=[];for(let ee=0;ee<F.mipmaps.length;ee++)Z.__webglFramebuffer[ee]=n.createFramebuffer()}else Z.__webglFramebuffer=n.createFramebuffer();if(ve)if(r.drawBuffers){let ee=z.texture;for(let pe=0,we=ee.length;pe<we;pe++){let be=i.get(ee[pe]);be.__webglTexture===void 0&&(be.__webglTexture=n.createTexture(),s.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(l&&z.samples>0&&ge(z)===!1){let ee=ve?F:[F];Z.__webglMultisampledFramebuffer=n.createFramebuffer(),Z.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,Z.__webglMultisampledFramebuffer);for(let pe=0;pe<ee.length;pe++){let we=ee[pe];Z.__webglColorRenderbuffer[pe]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,Z.__webglColorRenderbuffer[pe]);let be=a.convert(we.format,we.colorSpace),O=a.convert(we.type),Ie=x(we.internalFormat,be,O,we.colorSpace,z.isXRRenderTarget===!0),se=ce(z);n.renderbufferStorageMultisample(n.RENDERBUFFER,se,Ie,z.width,z.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+pe,n.RENDERBUFFER,Z.__webglColorRenderbuffer[pe])}n.bindRenderbuffer(n.RENDERBUFFER,null),z.depthBuffer&&(Z.__webglDepthRenderbuffer=n.createRenderbuffer(),ye(Z.__webglDepthRenderbuffer,z,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(q){t.bindTexture(n.TEXTURE_CUBE_MAP,fe.__webglTexture),de(n.TEXTURE_CUBE_MAP,F,J);for(let ee=0;ee<6;ee++)if(l&&F.mipmaps&&F.mipmaps.length>0)for(let pe=0;pe<F.mipmaps.length;pe++)Me(Z.__webglFramebuffer[ee][pe],z,F,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,pe);else Me(Z.__webglFramebuffer[ee],z,F,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0);E(F,J)&&b(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(ve){let ee=z.texture;for(let pe=0,we=ee.length;pe<we;pe++){let be=ee[pe],O=i.get(be);t.bindTexture(n.TEXTURE_2D,O.__webglTexture),de(n.TEXTURE_2D,be,J),Me(Z.__webglFramebuffer,z,be,n.COLOR_ATTACHMENT0+pe,n.TEXTURE_2D,0),E(be,J)&&b(n.TEXTURE_2D)}t.unbindTexture()}else{let ee=n.TEXTURE_2D;if((z.isWebGL3DRenderTarget||z.isWebGLArrayRenderTarget)&&(l?ee=z.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),t.bindTexture(ee,fe.__webglTexture),de(ee,F,J),l&&F.mipmaps&&F.mipmaps.length>0)for(let pe=0;pe<F.mipmaps.length;pe++)Me(Z.__webglFramebuffer[pe],z,F,n.COLOR_ATTACHMENT0,ee,pe);else Me(Z.__webglFramebuffer,z,F,n.COLOR_ATTACHMENT0,ee,0);E(F,J)&&b(ee),t.unbindTexture()}z.depthBuffer&&Ae(z)},this.updateRenderTargetMipmap=function(z){let F=v(z)||l,Z=z.isWebGLMultipleRenderTargets===!0?z.texture:[z.texture];for(let fe=0,q=Z.length;fe<q;fe++){let ve=Z[fe];if(E(ve,F)){let J=z.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:n.TEXTURE_2D,ee=i.get(ve).__webglTexture;t.bindTexture(J,ee),b(J),t.unbindTexture()}}},this.updateMultisampleRenderTarget=function(z){if(l&&z.samples>0&&ge(z)===!1){let F=z.isWebGLMultipleRenderTargets?z.texture:[z.texture],Z=z.width,fe=z.height,q=n.COLOR_BUFFER_BIT,ve=[],J=z.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ee=i.get(z),pe=z.isWebGLMultipleRenderTargets===!0;if(pe)for(let we=0;we<F.length;we++)t.bindFramebuffer(n.FRAMEBUFFER,ee.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+we,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,ee.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+we,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,ee.__webglMultisampledFramebuffer),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ee.__webglFramebuffer);for(let we=0;we<F.length;we++){ve.push(n.COLOR_ATTACHMENT0+we),z.depthBuffer&&ve.push(J);let be=ee.__ignoreDepthValues!==void 0&&ee.__ignoreDepthValues;if(be===!1&&(z.depthBuffer&&(q|=n.DEPTH_BUFFER_BIT),z.stencilBuffer&&(q|=n.STENCIL_BUFFER_BIT)),pe&&n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,ee.__webglColorRenderbuffer[we]),be===!0&&(n.invalidateFramebuffer(n.READ_FRAMEBUFFER,[J]),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[J])),pe){let O=i.get(F[we]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,O,0)}n.blitFramebuffer(0,0,Z,fe,0,0,Z,fe,q,n.NEAREST),h&&n.invalidateFramebuffer(n.READ_FRAMEBUFFER,ve)}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),pe)for(let we=0;we<F.length;we++){t.bindFramebuffer(n.FRAMEBUFFER,ee.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+we,n.RENDERBUFFER,ee.__webglColorRenderbuffer[we]);let be=i.get(F[we]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,ee.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+we,n.TEXTURE_2D,be,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ee.__webglMultisampledFramebuffer)}},this.setupDepthRenderbuffer=Ae,this.setupFrameBufferTexture=Me,this.useMultisampledRTT=ge}function em(n,e,t){let i=t.isWebGL2;return{convert:function(r,a=""){let s,l=jt.getTransfer(a);if(r===br)return n.UNSIGNED_BYTE;if(r===ap)return n.UNSIGNED_SHORT_4_4_4_4;if(r===sp)return n.UNSIGNED_SHORT_5_5_5_1;if(r===1010)return n.BYTE;if(r===1011)return n.SHORT;if(r===Rh)return n.UNSIGNED_SHORT;if(r===rp)return n.INT;if(r===Kn)return n.UNSIGNED_INT;if(r===Qn)return n.FLOAT;if(r===ln)return i?n.HALF_FLOAT:(s=e.get("OES_texture_half_float"),s!==null?s.HALF_FLOAT_OES:null);if(r===1021)return n.ALPHA;if(r===vn)return n.RGBA;if(r===1024)return n.LUMINANCE;if(r===1025)return n.LUMINANCE_ALPHA;if(r===Mr)return n.DEPTH_COMPONENT;if(r===da)return n.DEPTH_STENCIL;if(r===Cc)return s=e.get("EXT_sRGB"),s!==null?s.SRGB_ALPHA_EXT:null;if(r===1028)return n.RED;if(r===op)return n.RED_INTEGER;if(r===1030)return n.RG;if(r===lp)return n.RG_INTEGER;if(r===cp)return n.RGBA_INTEGER;if(r===zl||r===kl||r===Gl||r===Vl)if(l===ei){if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s===null)return null;if(r===zl)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===kl)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===Gl)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===Vl)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else{if(s=e.get("WEBGL_compressed_texture_s3tc"),s===null)return null;if(r===zl)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===kl)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===Gl)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===Vl)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}if(r===bd||r===_d||r===Md||r===Sd){if(s=e.get("WEBGL_compressed_texture_pvrtc"),s===null)return null;if(r===bd)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===_d)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===Md)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===Sd)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}if(r===hp)return s=e.get("WEBGL_compressed_texture_etc1"),s!==null?s.COMPRESSED_RGB_ETC1_WEBGL:null;if(r===Ed||r===wd){if(s=e.get("WEBGL_compressed_texture_etc"),s===null)return null;if(r===Ed)return l===ei?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(r===wd)return l===ei?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}if(r===Td||r===Ad||r===Rd||r===Cd||r===Pd||r===Ld||r===Id||r===Ud||r===Dd||r===Od||r===Nd||r===Bd||r===Fd||r===Hd){if(s=e.get("WEBGL_compressed_texture_astc"),s===null)return null;if(r===Td)return l===ei?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===Ad)return l===ei?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===Rd)return l===ei?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===Cd)return l===ei?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===Pd)return l===ei?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===Ld)return l===ei?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===Id)return l===ei?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===Ud)return l===ei?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===Dd)return l===ei?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===Od)return l===ei?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===Nd)return l===ei?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===Bd)return l===ei?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===Fd)return l===ei?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===Hd)return l===ei?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}if(r===Wl||r===zd||r===kd){if(s=e.get("EXT_texture_compression_bptc"),s===null)return null;if(r===Wl)return l===ei?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===zd)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===kd)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}if(r===36283||r===Gd||r===Vd||r===Wd){if(s=e.get("EXT_texture_compression_rgtc"),s===null)return null;if(r===Wl)return s.COMPRESSED_RED_RGTC1_EXT;if(r===Gd)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===Vd)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===Wd)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}return r===_r?i?n.UNSIGNED_INT_24_8:(s=e.get("WEBGL_depth_texture"),s!==null?s.UNSIGNED_INT_24_8_WEBGL:null):n[r]!==void 0?n[r]:null}}}var Wc=class extends Ei{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},kt=class extends si{constructor(){super(),this.isGroup=!0,this.type="Group"}},tm={type:"move"},os=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new kt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new kt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new kt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,a=null,s=null,l=this._targetRay,c=this._grip,h=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(h&&e.hand){s=!0;for(let S of e.hand.values()){let v=t.getJointPose(S,i),E=this._getHandJoint(h,S);v!==null&&(E.matrix.fromArray(v.transform.matrix),E.matrix.decompose(E.position,E.rotation,E.scale),E.matrixWorldNeedsUpdate=!0,E.jointRadius=v.radius),E.visible=v!==null}let d=h.joints["index-finger-tip"],p=h.joints["thumb-tip"],u=d.position.distanceTo(p.position),m=.02,_=.005;h.inputState.pinching&&u>m+_?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!h.inputState.pinching&&u<=m-_&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(a=t.getPose(e.gripSpace,i),a!==null&&(c.matrix.fromArray(a.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,a.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(a.linearVelocity)):c.hasLinearVelocity=!1,a.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(a.angularVelocity)):c.hasAngularVelocity=!1));l!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&a!==null&&(r=a),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,this.dispatchEvent(tm)))}return l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),h!==null&&(h.visible=s!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new kt;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},Xc=class extends nr{constructor(e,t){super();let i=this,r=null,a=1,s=null,l="local-floor",c=1,h=null,d=null,p=null,u=null,m=null,_=null,S=t.getContextAttributes(),v=null,E=null,b=[],x=[],I=new Ne,D=null,U=new Ei;U.layers.enable(1),U.viewport=new zt;let k=new Ei;k.layers.enable(2),k.viewport=new zt;let K=[U,k],Y=new Wc;Y.layers.enable(1),Y.layers.enable(2);let ie=null,le=null;function V(ce){let ge=x.indexOf(ce.inputSource);if(ge===-1)return;let Xe=b[ge];Xe!==void 0&&(Xe.update(ce.inputSource,ce.frame,h||s),Xe.dispatchEvent({type:ce.type,data:ce.inputSource}))}function ae(){r.removeEventListener("select",V),r.removeEventListener("selectstart",V),r.removeEventListener("selectend",V),r.removeEventListener("squeeze",V),r.removeEventListener("squeezestart",V),r.removeEventListener("squeezeend",V),r.removeEventListener("end",ae),r.removeEventListener("inputsourceschange",de);for(let ce=0;ce<b.length;ce++){let ge=x[ce];ge!==null&&(x[ce]=null,b[ce].disconnect(ge))}ie=null,le=null,e.setRenderTarget(v),m=null,u=null,p=null,r=null,E=null,Ae.stop(),i.isPresenting=!1,e.setPixelRatio(D),e.setSize(I.width,I.height,!1),i.dispatchEvent({type:"sessionend"})}function de(ce){for(let ge=0;ge<ce.removed.length;ge++){let Xe=ce.removed[ge],z=x.indexOf(Xe);z>=0&&(x[z]=null,b[z].disconnect(Xe))}for(let ge=0;ge<ce.added.length;ge++){let Xe=ce.added[ge],z=x.indexOf(Xe);if(z===-1){for(let Z=0;Z<b.length;Z++){if(Z>=x.length){x.push(Xe),z=Z;break}if(x[Z]===null){x[Z]=Xe,z=Z;break}}if(z===-1)break}let F=b[z];F&&F.connect(Xe)}}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ce){let ge=b[ce];return ge===void 0&&(ge=new os,b[ce]=ge),ge.getTargetRaySpace()},this.getControllerGrip=function(ce){let ge=b[ce];return ge===void 0&&(ge=new os,b[ce]=ge),ge.getGripSpace()},this.getHand=function(ce){let ge=b[ce];return ge===void 0&&(ge=new os,b[ce]=ge),ge.getHandSpace()},this.setFramebufferScaleFactor=function(ce){a=ce,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ce){l=ce,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||s},this.setReferenceSpace=function(ce){h=ce},this.getBaseLayer=function(){return u!==null?u:m},this.getBinding=function(){return p},this.getFrame=function(){return _},this.getSession=function(){return r},this.setSession=async function(ce){if(r=ce,r!==null){if(v=e.getRenderTarget(),r.addEventListener("select",V),r.addEventListener("selectstart",V),r.addEventListener("selectend",V),r.addEventListener("squeeze",V),r.addEventListener("squeezestart",V),r.addEventListener("squeezeend",V),r.addEventListener("end",ae),r.addEventListener("inputsourceschange",de),S.xrCompatible!==!0&&await t.makeXRCompatible(),D=e.getPixelRatio(),e.getSize(I),r.renderState.layers===void 0||e.capabilities.isWebGL2===!1){let ge={antialias:r.renderState.layers!==void 0||S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:a};m=new XRWebGLLayer(r,t,ge),r.updateRenderState({baseLayer:m}),e.setPixelRatio(1),e.setSize(m.framebufferWidth,m.framebufferHeight,!1),E=new Di(m.framebufferWidth,m.framebufferHeight,{format:vn,type:br,colorSpace:e.outputColorSpace,stencilBuffer:S.stencil})}else{let ge=null,Xe=null,z=null;S.depth&&(z=S.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ge=S.stencil?da:Mr,Xe=S.stencil?_r:Kn);let F={colorFormat:t.RGBA8,depthFormat:z,scaleFactor:a};p=new XRWebGLBinding(r,t),u=p.createProjectionLayer(F),r.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),E=new Di(u.textureWidth,u.textureHeight,{format:vn,type:br,depthTexture:new zo(u.textureWidth,u.textureHeight,Xe,void 0,void 0,void 0,void 0,void 0,void 0,ge),stencilBuffer:S.stencil,colorSpace:e.outputColorSpace,samples:S.antialias?4:0}),e.properties.get(E).__ignoreDepthValues=u.ignoreDepthValues}E.isXRRenderTarget=!0,this.setFoveation(c),h=null,s=await r.requestReferenceSpace(l),Ae.setContext(r),Ae.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode};let Ce=new N,Ge=new N;function Me(ce,ge){ge===null?ce.matrixWorld.copy(ce.matrix):ce.matrixWorld.multiplyMatrices(ge.matrixWorld,ce.matrix),ce.matrixWorldInverse.copy(ce.matrixWorld).invert()}this.updateCamera=function(ce){if(r===null)return;Y.near=k.near=U.near=ce.near,Y.far=k.far=U.far=ce.far,ie===Y.near&&le===Y.far||(r.updateRenderState({depthNear:Y.near,depthFar:Y.far}),ie=Y.near,le=Y.far);let ge=ce.parent,Xe=Y.cameras;Me(Y,ge);for(let z=0;z<Xe.length;z++)Me(Xe[z],ge);Xe.length===2?(function(z,F,Z){Ce.setFromMatrixPosition(F.matrixWorld),Ge.setFromMatrixPosition(Z.matrixWorld);let fe=Ce.distanceTo(Ge),q=F.projectionMatrix.elements,ve=Z.projectionMatrix.elements,J=q[14]/(q[10]-1),ee=q[14]/(q[10]+1),pe=(q[9]+1)/q[5],we=(q[9]-1)/q[5],be=(q[8]-1)/q[0],O=(ve[8]+1)/ve[0],Ie=J*be,se=J*O,oe=fe/(-be+O),Re=oe*-be;F.matrixWorld.decompose(z.position,z.quaternion,z.scale),z.translateX(Re),z.translateZ(oe),z.matrixWorld.compose(z.position,z.quaternion,z.scale),z.matrixWorldInverse.copy(z.matrixWorld).invert();let qe=J+oe,Ze=ee+oe,at=Ie-Re,mt=se+(fe-Re),nt=pe*ee/Ze*qe,Je=we*ee/Ze*qe;z.projectionMatrix.makePerspective(at,mt,nt,Je,qe,Ze),z.projectionMatrixInverse.copy(z.projectionMatrix).invert()})(Y,U,k):Y.projectionMatrix.copy(U.projectionMatrix),(function(z,F,Z){Z===null?z.matrix.copy(F.matrixWorld):(z.matrix.copy(Z.matrixWorld),z.matrix.invert(),z.matrix.multiply(F.matrixWorld)),z.matrix.decompose(z.position,z.quaternion,z.scale),z.updateMatrixWorld(!0),z.projectionMatrix.copy(F.projectionMatrix),z.projectionMatrixInverse.copy(F.projectionMatrixInverse),z.isPerspectiveCamera&&(z.fov=2*pa*Math.atan(1/z.projectionMatrix.elements[5]),z.zoom=1)})(ce,Y,ge)},this.getCamera=function(){return Y},this.getFoveation=function(){if(u!==null||m!==null)return c},this.setFoveation=function(ce){c=ce,u!==null&&(u.fixedFoveation=ce),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=ce)};let ye=null,Ae=new mp;Ae.setAnimationLoop((function(ce,ge){if(d=ge.getViewerPose(h||s),_=ge,d!==null){let Xe=d.views;m!==null&&(e.setRenderTargetFramebuffer(E,m.framebuffer),e.setRenderTarget(E));let z=!1;Xe.length!==Y.cameras.length&&(Y.cameras.length=0,z=!0);for(let F=0;F<Xe.length;F++){let Z=Xe[F],fe=null;if(m!==null)fe=m.getViewport(Z);else{let ve=p.getViewSubImage(u,Z);fe=ve.viewport,F===0&&(e.setRenderTargetTextures(E,ve.colorTexture,u.ignoreDepthValues?void 0:ve.depthStencilTexture),e.setRenderTarget(E))}let q=K[F];q===void 0&&(q=new Ei,q.layers.enable(F),q.viewport=new zt,K[F]=q),q.matrix.fromArray(Z.transform.matrix),q.matrix.decompose(q.position,q.quaternion,q.scale),q.projectionMatrix.fromArray(Z.projectionMatrix),q.projectionMatrixInverse.copy(q.projectionMatrix).invert(),q.viewport.set(fe.x,fe.y,fe.width,fe.height),F===0&&(Y.matrix.copy(q.matrix),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale)),z===!0&&Y.cameras.push(q)}}for(let Xe=0;Xe<b.length;Xe++){let z=x[Xe],F=b[Xe];z!==null&&F!==void 0&&F.update(z,ge,h||s)}ye&&ye(ce,ge),ge.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ge}),_=null})),this.setAnimationLoop=function(ce){ye=ce},this.dispose=function(){}}};function im(n,e){function t(r,a){r.matrixAutoUpdate===!0&&r.updateMatrix(),a.value.copy(r.matrix)}function i(r,a){r.opacity.value=a.opacity,a.color&&r.diffuse.value.copy(a.color),a.emissive&&r.emissive.value.copy(a.emissive).multiplyScalar(a.emissiveIntensity),a.map&&(r.map.value=a.map,t(a.map,r.mapTransform)),a.alphaMap&&(r.alphaMap.value=a.alphaMap,t(a.alphaMap,r.alphaMapTransform)),a.bumpMap&&(r.bumpMap.value=a.bumpMap,t(a.bumpMap,r.bumpMapTransform),r.bumpScale.value=a.bumpScale,a.side===Ai&&(r.bumpScale.value*=-1)),a.normalMap&&(r.normalMap.value=a.normalMap,t(a.normalMap,r.normalMapTransform),r.normalScale.value.copy(a.normalScale),a.side===Ai&&r.normalScale.value.negate()),a.displacementMap&&(r.displacementMap.value=a.displacementMap,t(a.displacementMap,r.displacementMapTransform),r.displacementScale.value=a.displacementScale,r.displacementBias.value=a.displacementBias),a.emissiveMap&&(r.emissiveMap.value=a.emissiveMap,t(a.emissiveMap,r.emissiveMapTransform)),a.specularMap&&(r.specularMap.value=a.specularMap,t(a.specularMap,r.specularMapTransform)),a.alphaTest>0&&(r.alphaTest.value=a.alphaTest);let s=e.get(a).envMap;if(s&&(r.envMap.value=s,r.flipEnvMap.value=s.isCubeTexture&&s.isRenderTargetTexture===!1?-1:1,r.reflectivity.value=a.reflectivity,r.ior.value=a.ior,r.refractionRatio.value=a.refractionRatio),a.lightMap){r.lightMap.value=a.lightMap;let l=n._useLegacyLights===!0?Math.PI:1;r.lightMapIntensity.value=a.lightMapIntensity*l,t(a.lightMap,r.lightMapTransform)}a.aoMap&&(r.aoMap.value=a.aoMap,r.aoMapIntensity.value=a.aoMapIntensity,t(a.aoMap,r.aoMapTransform))}return{refreshFogUniforms:function(r,a){a.color.getRGB(r.fogColor.value,fp(n)),a.isFog?(r.fogNear.value=a.near,r.fogFar.value=a.far):a.isFogExp2&&(r.fogDensity.value=a.density)},refreshMaterialUniforms:function(r,a,s,l,c){a.isMeshBasicMaterial||a.isMeshLambertMaterial?i(r,a):a.isMeshToonMaterial?(i(r,a),(function(h,d){d.gradientMap&&(h.gradientMap.value=d.gradientMap)})(r,a)):a.isMeshPhongMaterial?(i(r,a),(function(h,d){h.specular.value.copy(d.specular),h.shininess.value=Math.max(d.shininess,1e-4)})(r,a)):a.isMeshStandardMaterial?(i(r,a),(function(h,d){h.metalness.value=d.metalness,d.metalnessMap&&(h.metalnessMap.value=d.metalnessMap,t(d.metalnessMap,h.metalnessMapTransform)),h.roughness.value=d.roughness,d.roughnessMap&&(h.roughnessMap.value=d.roughnessMap,t(d.roughnessMap,h.roughnessMapTransform)),e.get(d).envMap&&(h.envMapIntensity.value=d.envMapIntensity)})(r,a),a.isMeshPhysicalMaterial&&(function(h,d,p){h.ior.value=d.ior,d.sheen>0&&(h.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),h.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(h.sheenColorMap.value=d.sheenColorMap,t(d.sheenColorMap,h.sheenColorMapTransform)),d.sheenRoughnessMap&&(h.sheenRoughnessMap.value=d.sheenRoughnessMap,t(d.sheenRoughnessMap,h.sheenRoughnessMapTransform))),d.clearcoat>0&&(h.clearcoat.value=d.clearcoat,h.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(h.clearcoatMap.value=d.clearcoatMap,t(d.clearcoatMap,h.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(h.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,t(d.clearcoatRoughnessMap,h.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(h.clearcoatNormalMap.value=d.clearcoatNormalMap,t(d.clearcoatNormalMap,h.clearcoatNormalMapTransform),h.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===Ai&&h.clearcoatNormalScale.value.negate())),d.iridescence>0&&(h.iridescence.value=d.iridescence,h.iridescenceIOR.value=d.iridescenceIOR,h.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],h.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(h.iridescenceMap.value=d.iridescenceMap,t(d.iridescenceMap,h.iridescenceMapTransform)),d.iridescenceThicknessMap&&(h.iridescenceThicknessMap.value=d.iridescenceThicknessMap,t(d.iridescenceThicknessMap,h.iridescenceThicknessMapTransform))),d.transmission>0&&(h.transmission.value=d.transmission,h.transmissionSamplerMap.value=p.texture,h.transmissionSamplerSize.value.set(p.width,p.height),d.transmissionMap&&(h.transmissionMap.value=d.transmissionMap,t(d.transmissionMap,h.transmissionMapTransform)),h.thickness.value=d.thickness,d.thicknessMap&&(h.thicknessMap.value=d.thicknessMap,t(d.thicknessMap,h.thicknessMapTransform)),h.attenuationDistance.value=d.attenuationDistance,h.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(h.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(h.anisotropyMap.value=d.anisotropyMap,t(d.anisotropyMap,h.anisotropyMapTransform))),h.specularIntensity.value=d.specularIntensity,h.specularColor.value.copy(d.specularColor),d.specularColorMap&&(h.specularColorMap.value=d.specularColorMap,t(d.specularColorMap,h.specularColorMapTransform)),d.specularIntensityMap&&(h.specularIntensityMap.value=d.specularIntensityMap,t(d.specularIntensityMap,h.specularIntensityMapTransform))})(r,a,c)):a.isMeshMatcapMaterial?(i(r,a),(function(h,d){d.matcap&&(h.matcap.value=d.matcap)})(r,a)):a.isMeshDepthMaterial?i(r,a):a.isMeshDistanceMaterial?(i(r,a),(function(h,d){let p=e.get(d).light;h.referencePosition.value.setFromMatrixPosition(p.matrixWorld),h.nearDistance.value=p.shadow.camera.near,h.farDistance.value=p.shadow.camera.far})(r,a)):a.isMeshNormalMaterial?i(r,a):a.isLineBasicMaterial?((function(h,d){h.diffuse.value.copy(d.color),h.opacity.value=d.opacity,d.map&&(h.map.value=d.map,t(d.map,h.mapTransform))})(r,a),a.isLineDashedMaterial&&(function(h,d){h.dashSize.value=d.dashSize,h.totalSize.value=d.dashSize+d.gapSize,h.scale.value=d.scale})(r,a)):a.isPointsMaterial?(function(h,d,p,u){h.diffuse.value.copy(d.color),h.opacity.value=d.opacity,h.size.value=d.size*p,h.scale.value=.5*u,d.map&&(h.map.value=d.map,t(d.map,h.uvTransform)),d.alphaMap&&(h.alphaMap.value=d.alphaMap,t(d.alphaMap,h.alphaMapTransform)),d.alphaTest>0&&(h.alphaTest.value=d.alphaTest)})(r,a,s,l):a.isSpriteMaterial?(function(h,d){h.diffuse.value.copy(d.color),h.opacity.value=d.opacity,h.rotation.value=d.rotation,d.map&&(h.map.value=d.map,t(d.map,h.mapTransform)),d.alphaMap&&(h.alphaMap.value=d.alphaMap,t(d.alphaMap,h.alphaMapTransform)),d.alphaTest>0&&(h.alphaTest.value=d.alphaTest)})(r,a):a.isShadowMaterial?(r.color.value.copy(a.color),r.opacity.value=a.opacity):a.isShaderMaterial&&(a.uniformsNeedUpdate=!1)}}}function nm(n,e,t,i){let r={},a={},s=[],l=t.isWebGL2?n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS):0;function c(p,u,m,_){let S=p.value,v=u+"_"+m;if(_[v]===void 0)return _[v]=typeof S=="number"||typeof S=="boolean"?S:S.clone(),!0;{let E=_[v];if(typeof S=="number"||typeof S=="boolean"){if(E!==S)return _[v]=S,!0}else if(E.equals(S)===!1)return E.copy(S),!0}return!1}function h(p){let u={boundary:0,storage:0};return typeof p=="number"||typeof p=="boolean"?(u.boundary=4,u.storage=4):p.isVector2?(u.boundary=8,u.storage=8):p.isVector3||p.isColor?(u.boundary=16,u.storage=12):p.isVector4?(u.boundary=16,u.storage=16):p.isMatrix3?(u.boundary=48,u.storage=48):p.isMatrix4?(u.boundary=64,u.storage=64):p.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",p),u}function d(p){let u=p.target;u.removeEventListener("dispose",d);let m=s.indexOf(u.__bindingPointIndex);s.splice(m,1),n.deleteBuffer(r[u.id]),delete r[u.id],delete a[u.id]}return{bind:function(p,u){let m=u.program;i.uniformBlockBinding(p,m)},update:function(p,u){let m=r[p.id];m===void 0&&((function(v){let E=v.uniforms,b=0,x=16;for(let D=0,U=E.length;D<U;D++){let k=Array.isArray(E[D])?E[D]:[E[D]];for(let K=0,Y=k.length;K<Y;K++){let ie=k[K],le=Array.isArray(ie.value)?ie.value:[ie.value];for(let V=0,ae=le.length;V<ae;V++){let de=h(le[V]),Ce=b%x;Ce!==0&&x-Ce<de.boundary&&(b+=x-Ce),ie.__data=new Float32Array(de.storage/Float32Array.BYTES_PER_ELEMENT),ie.__offset=b,b+=de.storage}}}let I=b%x;I>0&&(b+=x-I),v.__size=b,v.__cache={}})(p),m=(function(v){let E=(function(){for(let D=0;D<l;D++)if(s.indexOf(D)===-1)return s.push(D),D;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0})();v.__bindingPointIndex=E;let b=n.createBuffer(),x=v.__size,I=v.usage;return n.bindBuffer(n.UNIFORM_BUFFER,b),n.bufferData(n.UNIFORM_BUFFER,x,I),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,E,b),b})(p),r[p.id]=m,p.addEventListener("dispose",d));let _=u.program;i.updateUBOMapping(p,_);let S=e.render.frame;a[p.id]!==S&&((function(v){let E=r[v.id],b=v.uniforms,x=v.__cache;n.bindBuffer(n.UNIFORM_BUFFER,E);for(let I=0,D=b.length;I<D;I++){let U=Array.isArray(b[I])?b[I]:[b[I]];for(let k=0,K=U.length;k<K;k++){let Y=U[k];if(c(Y,I,k,x)===!0){let ie=Y.__offset,le=Array.isArray(Y.value)?Y.value:[Y.value],V=0;for(let ae=0;ae<le.length;ae++){let de=le[ae],Ce=h(de);typeof de=="number"||typeof de=="boolean"?(Y.__data[0]=de,n.bufferSubData(n.UNIFORM_BUFFER,ie+V,Y.__data)):de.isMatrix3?(Y.__data[0]=de.elements[0],Y.__data[1]=de.elements[1],Y.__data[2]=de.elements[2],Y.__data[3]=0,Y.__data[4]=de.elements[3],Y.__data[5]=de.elements[4],Y.__data[6]=de.elements[5],Y.__data[7]=0,Y.__data[8]=de.elements[6],Y.__data[9]=de.elements[7],Y.__data[10]=de.elements[8],Y.__data[11]=0):(de.toArray(Y.__data,V),V+=Ce.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,ie,Y.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)})(p),a[p.id]=S)},dispose:function(){for(let p in r)n.deleteBuffer(r[p]);s=[],r={},a={}}}}var ps=class{constructor(e={}){let{canvas:t=pf(),context:i=null,depth:r=!0,stencil:a=!0,alpha:s=!1,antialias:l=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:h=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:p=!1}=e,u;this.isWebGLRenderer=!0,u=i!==null?i.getContextAttributes().alpha:s;let m=new Uint32Array(4),_=new Int32Array(4),S=null,v=null,E=[],b=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Qt,this._useLegacyLights=!1,this.toneMapping=er,this.toneMappingExposure=1;let x=this,I=!1,D=0,U=0,k=null,K=-1,Y=null,ie=new zt,le=new zt,V=null,ae=new je(0),de=0,Ce=t.width,Ge=t.height,Me=1,ye=null,Ae=null,ce=new zt(0,0,Ce,Ge),ge=new zt(0,0,Ce,Ge),Xe=!1,z=new va,F=!1,Z=!1,fe=null,q=new At,ve=new Ne,J=new N,ee={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function pe(){return k===null?Me:1}let we,be,O,Ie,se,oe,Re,qe,Ze,at,mt,nt,Je,gt,ai,lt,xt,yt,mi,Gt,zi,ii,bi,gi,xe=i;function sr(G,me){for(let Te=0;Te<G.length;Te++){let ze=G[Te],Pe=t.getContext(ze,me);if(Pe!==null)return Pe}return null}try{let G={alpha:!0,depth:r,stencil:a,antialias:l,premultipliedAlpha:c,preserveDrawingBuffer:h,powerPreference:d,failIfMajorPerformanceCaveat:p};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r160"),t.addEventListener("webglcontextlost",Ua,!1),t.addEventListener("webglcontextrestored",Da,!1),t.addEventListener("webglcontextcreationerror",Oa,!1),xe===null){let me=["webgl2","webgl","experimental-webgl"];if(x.isWebGL1Renderer===!0&&me.shift(),xe=sr(me,G),xe===null)throw sr(me)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext<"u"&&xe instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),xe.getShaderPrecisionFormat===void 0&&(xe.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(G){throw console.error("THREE.WebGLRenderer: "+G.message),G}function En(){we=new Ff(xe),be=new Df(xe,we,e),we.init(be),ii=new em(xe,we,be),O=new Q0(xe,we,be),Ie=new kf(xe),se=new V0,oe=new $0(xe,we,O,se,be,ii,Ie),Re=new Nf(x),qe=new Bf(x),Ze=new Pf(xe,be),bi=new If(xe,we,Ze,be),at=new Hf(xe,Ze,Ie,bi),mt=new Xf(xe,at,Ze,Ie),mi=new Wf(xe,be,oe),lt=new Of(se),nt=new G0(x,Re,qe,we,be,bi,lt),Je=new im(x,se),gt=new X0,ai=new J0(we,be),yt=new Lf(x,Re,qe,O,mt,u,c),xt=new K0(x,mt,be),gi=new nm(xe,Ie,be,O),Gt=new Uf(xe,we,Ie,be),zi=new zf(xe,we,Ie,be),Ie.programs=nt.programs,x.capabilities=be,x.extensions=we,x.properties=se,x.renderLists=gt,x.shadowMap=xt,x.state=O,x.info=Ie}En();let di=new Xc(x,xe);function Ua(G){G.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),I=!0}function Da(){console.log("THREE.WebGLRenderer: Context Restored."),I=!1;let G=Ie.autoReset,me=xt.enabled,Te=xt.autoUpdate,ze=xt.needsUpdate,Pe=xt.type;En(),Ie.autoReset=G,xt.enabled=me,xt.autoUpdate=Te,xt.needsUpdate=ze,xt.type=Pe}function Oa(G){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",G.statusMessage)}function As(G){let me=G.target;me.removeEventListener("dispose",As),(function(Te){(function(ze){let Pe=se.get(ze).programs;Pe!==void 0&&(Pe.forEach((function(Qe){nt.releaseProgram(Qe)})),ze.isShaderMaterial&&nt.releaseShaderCache(ze))})(Te),se.remove(Te)})(me)}function Rr(G,me,Te){G.transparent===!0&&G.side===2&&G.forceSinglePass===!1?(G.side=Ai,G.needsUpdate=!0,Yi(G,me,Te),G.side=ir,G.needsUpdate=!0,Yi(G,me,Te),G.side=2):Yi(G,me,Te)}this.xr=di,this.getContext=function(){return xe},this.getContextAttributes=function(){return xe.getContextAttributes()},this.forceContextLoss=function(){let G=we.get("WEBGL_lose_context");G&&G.loseContext()},this.forceContextRestore=function(){let G=we.get("WEBGL_lose_context");G&&G.restoreContext()},this.getPixelRatio=function(){return Me},this.setPixelRatio=function(G){G!==void 0&&(Me=G,this.setSize(Ce,Ge,!1))},this.getSize=function(G){return G.set(Ce,Ge)},this.setSize=function(G,me,Te=!0){di.isPresenting?console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting."):(Ce=G,Ge=me,t.width=Math.floor(G*Me),t.height=Math.floor(me*Me),Te===!0&&(t.style.width=G+"px",t.style.height=me+"px"),this.setViewport(0,0,G,me))},this.getDrawingBufferSize=function(G){return G.set(Ce*Me,Ge*Me).floor()},this.setDrawingBufferSize=function(G,me,Te){Ce=G,Ge=me,Me=Te,t.width=Math.floor(G*Te),t.height=Math.floor(me*Te),this.setViewport(0,0,G,me)},this.getCurrentViewport=function(G){return G.copy(ie)},this.getViewport=function(G){return G.copy(ce)},this.setViewport=function(G,me,Te,ze){G.isVector4?ce.set(G.x,G.y,G.z,G.w):ce.set(G,me,Te,ze),O.viewport(ie.copy(ce).multiplyScalar(Me).floor())},this.getScissor=function(G){return G.copy(ge)},this.setScissor=function(G,me,Te,ze){G.isVector4?ge.set(G.x,G.y,G.z,G.w):ge.set(G,me,Te,ze),O.scissor(le.copy(ge).multiplyScalar(Me).floor())},this.getScissorTest=function(){return Xe},this.setScissorTest=function(G){O.setScissorTest(Xe=G)},this.setOpaqueSort=function(G){ye=G},this.setTransparentSort=function(G){Ae=G},this.getClearColor=function(G){return G.copy(yt.getClearColor())},this.setClearColor=function(){yt.setClearColor.apply(yt,arguments)},this.getClearAlpha=function(){return yt.getClearAlpha()},this.setClearAlpha=function(){yt.setClearAlpha.apply(yt,arguments)},this.clear=function(G=!0,me=!0,Te=!0){let ze=0;if(G){let Pe=!1;if(k!==null){let Qe=k.texture.format;Pe=Qe===cp||Qe===lp||Qe===op}if(Pe){let Qe=k.texture.type,ut=Qe===br||Qe===Kn||Qe===Rh||Qe===_r||Qe===ap||Qe===sp,vt=yt.getClearColor(),Et=yt.getClearAlpha(),_t=vt.r,Ct=vt.g,wt=vt.b;ut?(m[0]=_t,m[1]=Ct,m[2]=wt,m[3]=Et,xe.clearBufferuiv(xe.COLOR,0,m)):(_[0]=_t,_[1]=Ct,_[2]=wt,_[3]=Et,xe.clearBufferiv(xe.COLOR,0,_))}else ze|=xe.COLOR_BUFFER_BIT}me&&(ze|=xe.DEPTH_BUFFER_BIT),Te&&(ze|=xe.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),xe.clear(ze)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Ua,!1),t.removeEventListener("webglcontextrestored",Da,!1),t.removeEventListener("webglcontextcreationerror",Oa,!1),gt.dispose(),ai.dispose(),se.dispose(),Re.dispose(),qe.dispose(),mt.dispose(),bi.dispose(),gi.dispose(),nt.dispose(),di.dispose(),di.removeEventListener("sessionstart",Rs),di.removeEventListener("sessionend",Na),fe&&(fe.dispose(),fe=null),et.stop()},this.renderBufferDirect=function(G,me,Te,ze,Pe,Qe){me===null&&(me=ee);let ut=Pe.isMesh&&Pe.matrixWorld.determinant()<0,vt=(function(oi,Oi,Dt,Pt,Ot){Oi.isScene!==!0&&(Oi=ee),oe.resetTextureUnits();let Lr=Oi.fog,Ls=Pt.isMeshStandardMaterial?Oi.environment:null,fl=k===null?x.outputColorSpace:k.isXRRenderTarget===!0?k.texture.colorSpace:Hn,Gn=(Pt.isMeshStandardMaterial?qe:Re).get(Pt.envMap||Ls),ml=Pt.vertexColors===!0&&!!Dt.attributes.color&&Dt.attributes.color.itemSize===4,gl=!!Dt.attributes.tangent&&(!!Pt.normalMap||Pt.anisotropy>0),vl=!!Dt.morphAttributes.position,yl=!!Dt.morphAttributes.normal,xl=!!Dt.morphAttributes.color,bl=er;Pt.toneMapped&&(k!==null&&k.isXRRenderTarget!==!0||(bl=x.toneMapping));let Is=Dt.morphAttributes.position||Dt.morphAttributes.normal||Dt.morphAttributes.color,_l=Is!==void 0?Is.length:0,Nt=se.get(Pt),Bh=v.state.lights;if(F===!0&&(Z===!0||oi!==Y)){let Ni=oi===Y&&Pt.id===K;lt.setState(Pt,oi,Ni)}let Ci=!1;Pt.version===Nt.__version?Nt.needsLights&&Nt.lightsStateVersion!==Bh.state.version||Nt.outputColorSpace!==fl||Ot.isBatchedMesh&&Nt.batching===!1?Ci=!0:Ot.isBatchedMesh||Nt.batching!==!0?Ot.isInstancedMesh&&Nt.instancing===!1?Ci=!0:Ot.isInstancedMesh||Nt.instancing!==!0?Ot.isSkinnedMesh&&Nt.skinning===!1?Ci=!0:Ot.isSkinnedMesh||Nt.skinning!==!0?Ot.isInstancedMesh&&Nt.instancingColor===!0&&Ot.instanceColor===null||Ot.isInstancedMesh&&Nt.instancingColor===!1&&Ot.instanceColor!==null||Nt.envMap!==Gn||Pt.fog===!0&&Nt.fog!==Lr?Ci=!0:Nt.numClippingPlanes===void 0||Nt.numClippingPlanes===lt.numPlanes&&Nt.numIntersection===lt.numIntersection?(Nt.vertexAlphas!==ml||Nt.vertexTangents!==gl||Nt.morphTargets!==vl||Nt.morphNormals!==yl||Nt.morphColors!==xl||Nt.toneMapping!==bl||be.isWebGL2===!0&&Nt.morphTargetsCount!==_l)&&(Ci=!0):Ci=!0:Ci=!0:Ci=!0:Ci=!0:(Ci=!0,Nt.__version=Pt.version);let Tn=Nt.currentProgram;Ci===!0&&(Tn=Yi(Pt,Oi,Ot));let Us=!1,or=!1,Fa=!1,_i=Tn.getUniforms(),An=Nt.uniforms;if(O.useProgram(Tn.program)&&(Us=!0,or=!0,Fa=!0),Pt.id!==K&&(K=Pt.id,or=!0),Us||Y!==oi){_i.setValue(xe,"projectionMatrix",oi.projectionMatrix),_i.setValue(xe,"viewMatrix",oi.matrixWorldInverse);let Ni=_i.map.cameraPosition;Ni!==void 0&&Ni.setValue(xe,J.setFromMatrixPosition(oi.matrixWorld)),be.logarithmicDepthBuffer&&_i.setValue(xe,"logDepthBufFC",2/(Math.log(oi.far+1)/Math.LN2)),(Pt.isMeshPhongMaterial||Pt.isMeshToonMaterial||Pt.isMeshLambertMaterial||Pt.isMeshBasicMaterial||Pt.isMeshStandardMaterial||Pt.isShaderMaterial)&&_i.setValue(xe,"isOrthographic",oi.isOrthographicCamera===!0),Y!==oi&&(Y=oi,or=!0,Fa=!0)}if(Ot.isSkinnedMesh){_i.setOptional(xe,Ot,"bindMatrix"),_i.setOptional(xe,Ot,"bindMatrixInverse");let Ni=Ot.skeleton;Ni&&(be.floatVertexTextures?(Ni.boneTexture===null&&Ni.computeBoneTexture(),_i.setValue(xe,"boneTexture",Ni.boneTexture,oe)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}Ot.isBatchedMesh&&(_i.setOptional(xe,Ot,"batchingTexture"),_i.setValue(xe,"batchingTexture",Ot._matricesTexture,oe));let lr=Dt.morphAttributes;(lr.position!==void 0||lr.normal!==void 0||lr.color!==void 0&&be.isWebGL2===!0)&&mi.update(Ot,Dt,Tn),(or||Nt.receiveShadow!==Ot.receiveShadow)&&(Nt.receiveShadow=Ot.receiveShadow,_i.setValue(xe,"receiveShadow",Ot.receiveShadow)),Pt.isMeshGouraudMaterial&&Pt.envMap!==null&&(An.envMap.value=Gn,An.flipEnvMap.value=Gn.isCubeTexture&&Gn.isRenderTargetTexture===!1?-1:1),or&&(_i.setValue(xe,"toneMappingExposure",x.toneMappingExposure),Nt.needsLights&&(ki=Fa,(qi=An).ambientLightColor.needsUpdate=ki,qi.lightProbe.needsUpdate=ki,qi.directionalLights.needsUpdate=ki,qi.directionalLightShadows.needsUpdate=ki,qi.pointLights.needsUpdate=ki,qi.pointLightShadows.needsUpdate=ki,qi.spotLights.needsUpdate=ki,qi.spotLightShadows.needsUpdate=ki,qi.rectAreaLights.needsUpdate=ki,qi.hemisphereLights.needsUpdate=ki),Lr&&Pt.fog===!0&&Je.refreshFogUniforms(An,Lr),Je.refreshMaterialUniforms(An,Pt,Me,Ge,fe),oa.upload(xe,Cs(Nt),An,oe));var qi,ki;if(Pt.isShaderMaterial&&Pt.uniformsNeedUpdate===!0&&(oa.upload(xe,Cs(Nt),An,oe),Pt.uniformsNeedUpdate=!1),Pt.isSpriteMaterial&&_i.setValue(xe,"center",Ot.center),_i.setValue(xe,"modelViewMatrix",Ot.modelViewMatrix),_i.setValue(xe,"normalMatrix",Ot.normalMatrix),_i.setValue(xe,"modelMatrix",Ot.matrixWorld),Pt.isShaderMaterial||Pt.isRawShaderMaterial){let Ni=Pt.uniformsGroups;for(let Ha=0,Ml=Ni.length;Ha<Ml;Ha++)if(be.isWebGL2){let Ir=Ni[Ha];gi.update(Ir,Tn),gi.bind(Ir,Tn)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return Tn})(G,me,Te,ze,Pe);O.setMaterial(ze,ut);let Et=Te.index,_t=1;if(ze.wireframe===!0){if(Et=at.getWireframeAttribute(Te),Et===void 0)return;_t=2}let Ct=Te.drawRange,wt=Te.attributes.position,Vt=Ct.start*_t,Kt=(Ct.start+Ct.count)*_t;Qe!==null&&(Vt=Math.max(Vt,Qe.start*_t),Kt=Math.min(Kt,(Qe.start+Qe.count)*_t)),Et!==null?(Vt=Math.max(Vt,0),Kt=Math.min(Kt,Et.count)):wt!=null&&(Vt=Math.max(Vt,0),Kt=Math.min(Kt,wt.count));let en=Kt-Vt;if(en<0||en===1/0)return;let wn;bi.setup(Pe,ze,vt,Te,Et);let $t=Gt;if(Et!==null&&(wn=Ze.get(Et),$t=zi,$t.setIndex(wn)),Pe.isMesh)ze.wireframe===!0?(O.setLineWidth(ze.wireframeLinewidth*pe()),$t.setMode(xe.LINES)):$t.setMode(xe.TRIANGLES);else if(Pe.isLine){let oi=ze.linewidth;oi===void 0&&(oi=1),O.setLineWidth(oi*pe()),Pe.isLineSegments?$t.setMode(xe.LINES):Pe.isLineLoop?$t.setMode(xe.LINE_LOOP):$t.setMode(xe.LINE_STRIP)}else Pe.isPoints?$t.setMode(xe.POINTS):Pe.isSprite&&$t.setMode(xe.TRIANGLES);if(Pe.isBatchedMesh)$t.renderMultiDraw(Pe._multiDrawStarts,Pe._multiDrawCounts,Pe._multiDrawCount);else if(Pe.isInstancedMesh)$t.renderInstances(Vt,en,Pe.count);else if(Te.isInstancedBufferGeometry){let oi=Te._maxInstanceCount!==void 0?Te._maxInstanceCount:1/0,Oi=Math.min(Te.instanceCount,oi);$t.renderInstances(Vt,en,Oi)}else $t.render(Vt,en)},this.compile=function(G,me,Te=null){Te===null&&(Te=G),v=ai.get(Te),v.init(),b.push(v),Te.traverseVisible((function(Pe){Pe.isLight&&Pe.layers.test(me.layers)&&(v.pushLight(Pe),Pe.castShadow&&v.pushShadow(Pe))})),G!==Te&&G.traverseVisible((function(Pe){Pe.isLight&&Pe.layers.test(me.layers)&&(v.pushLight(Pe),Pe.castShadow&&v.pushShadow(Pe))})),v.setupLights(x._useLegacyLights);let ze=new Set;return G.traverse((function(Pe){let Qe=Pe.material;if(Qe)if(Array.isArray(Qe))for(let ut=0;ut<Qe.length;ut++){let vt=Qe[ut];Rr(vt,Te,Pe),ze.add(vt)}else Rr(Qe,Te,Pe),ze.add(Qe)})),b.pop(),v=null,ze},this.compileAsync=function(G,me,Te=null){let ze=this.compile(G,me,Te);return new Promise((Pe=>{function Qe(){ze.forEach((function(ut){se.get(ut).currentProgram.isReady()&&ze.delete(ut)})),ze.size!==0?setTimeout(Qe,10):Pe(G)}we.get("KHR_parallel_shader_compile")!==null?Qe():setTimeout(Qe,10)}))};let kn=null;function Rs(){et.stop()}function Na(){et.start()}let et=new mp;function un(G,me,Te,ze){if(G.visible===!1)return;if(G.layers.test(me.layers)){if(G.isGroup)Te=G.renderOrder;else if(G.isLOD)G.autoUpdate===!0&&G.update(me);else if(G.isLight)v.pushLight(G),G.castShadow&&v.pushShadow(G);else if(G.isSprite){if(!G.frustumCulled||z.intersectsSprite(G)){ze&&J.setFromMatrixPosition(G.matrixWorld).applyMatrix4(q);let Qe=mt.update(G),ut=G.material;ut.visible&&S.push(G,Qe,ut,Te,J.z,null)}}else if((G.isMesh||G.isLine||G.isPoints)&&(!G.frustumCulled||z.intersectsObject(G))){let Qe=mt.update(G),ut=G.material;if(ze&&(G.boundingSphere!==void 0?(G.boundingSphere===null&&G.computeBoundingSphere(),J.copy(G.boundingSphere.center)):(Qe.boundingSphere===null&&Qe.computeBoundingSphere(),J.copy(Qe.boundingSphere.center)),J.applyMatrix4(G.matrixWorld).applyMatrix4(q)),Array.isArray(ut)){let vt=Qe.groups;for(let Et=0,_t=vt.length;Et<_t;Et++){let Ct=vt[Et],wt=ut[Ct.materialIndex];wt&&wt.visible&&S.push(G,Qe,wt,Te,J.z,Ct)}}else ut.visible&&S.push(G,Qe,ut,Te,J.z,null)}}let Pe=G.children;for(let Qe=0,ut=Pe.length;Qe<ut;Qe++)un(Pe[Qe],me,Te,ze)}function Cr(G,me,Te,ze){let Pe=G.opaque,Qe=G.transmissive,ut=G.transparent;v.setupLightsView(Te),F===!0&&lt.setGlobalState(x.clippingPlanes,Te),Qe.length>0&&(function(vt,Et,_t,Ct){if((_t.isScene===!0?_t.overrideMaterial:null)!==null)return;let Vt=be.isWebGL2;fe===null&&(fe=new Di(1,1,{generateMipmaps:!0,type:we.has("EXT_color_buffer_half_float")?ln:br,minFilter:ha,samples:Vt?4:0})),x.getDrawingBufferSize(ve),Vt?fe.setSize(ve.x,ve.y):fe.setSize(Lo(ve.x),Lo(ve.y));let Kt=x.getRenderTarget();x.setRenderTarget(fe),x.getClearColor(ae),de=x.getClearAlpha(),de<1&&x.setClearColor(16777215,.5),x.clear();let en=x.toneMapping;x.toneMapping=er,Pr(vt,_t,Ct),oe.updateMultisampleRenderTarget(fe),oe.updateRenderTargetMipmap(fe);let wn=!1;for(let $t=0,oi=Et.length;$t<oi;$t++){let Oi=Et[$t],Dt=Oi.object,Pt=Oi.geometry,Ot=Oi.material,Lr=Oi.group;if(Ot.side===2&&Dt.layers.test(Ct.layers)){let Ls=Ot.side;Ot.side=Ai,Ot.needsUpdate=!0,Ba(Dt,_t,Ct,Pt,Ot,Lr),Ot.side=Ls,Ot.needsUpdate=!0,wn=!0}}wn===!0&&(oe.updateMultisampleRenderTarget(fe),oe.updateRenderTargetMipmap(fe)),x.setRenderTarget(Kt),x.setClearColor(ae,de),x.toneMapping=en})(Pe,Qe,me,Te),ze&&O.viewport(ie.copy(ze)),Pe.length>0&&Pr(Pe,me,Te),Qe.length>0&&Pr(Qe,me,Te),ut.length>0&&Pr(ut,me,Te),O.buffers.depth.setTest(!0),O.buffers.depth.setMask(!0),O.buffers.color.setMask(!0),O.setPolygonOffset(!1)}function Pr(G,me,Te){let ze=me.isScene===!0?me.overrideMaterial:null;for(let Pe=0,Qe=G.length;Pe<Qe;Pe++){let ut=G[Pe],vt=ut.object,Et=ut.geometry,_t=ze===null?ut.material:ze,Ct=ut.group;vt.layers.test(Te.layers)&&Ba(vt,me,Te,Et,_t,Ct)}}function Ba(G,me,Te,ze,Pe,Qe){G.onBeforeRender(x,me,Te,ze,Pe,Qe),G.modelViewMatrix.multiplyMatrices(Te.matrixWorldInverse,G.matrixWorld),G.normalMatrix.getNormalMatrix(G.modelViewMatrix),Pe.onBeforeRender(x,me,Te,ze,G,Qe),Pe.transparent===!0&&Pe.side===2&&Pe.forceSinglePass===!1?(Pe.side=Ai,Pe.needsUpdate=!0,x.renderBufferDirect(Te,me,ze,Pe,G,Qe),Pe.side=ir,Pe.needsUpdate=!0,x.renderBufferDirect(Te,me,ze,Pe,G,Qe),Pe.side=2):x.renderBufferDirect(Te,me,ze,Pe,G,Qe),G.onAfterRender(x,me,Te,ze,Pe,Qe)}function Yi(G,me,Te){me.isScene!==!0&&(me=ee);let ze=se.get(G),Pe=v.state.lights,Qe=v.state.shadowsArray,ut=Pe.state.version,vt=nt.getParameters(G,Pe.state,Qe,me,Te),Et=nt.getProgramCacheKey(vt),_t=ze.programs;ze.environment=G.isMeshStandardMaterial?me.environment:null,ze.fog=me.fog,ze.envMap=(G.isMeshStandardMaterial?qe:Re).get(G.envMap||ze.environment),_t===void 0&&(G.addEventListener("dispose",As),_t=new Map,ze.programs=_t);let Ct=_t.get(Et);if(Ct!==void 0){if(ze.currentProgram===Ct&&ze.lightsStateVersion===ut)return Ps(G,vt),Ct}else vt.uniforms=nt.getUniforms(G),G.onBuild(Te,vt,x),G.onBeforeCompile(vt,x),Ct=nt.acquireProgram(vt,Et),_t.set(Et,Ct),ze.uniforms=vt.uniforms;let wt=ze.uniforms;return(G.isShaderMaterial||G.isRawShaderMaterial)&&G.clipping!==!0||(wt.clippingPlanes=lt.uniform),Ps(G,vt),ze.needsLights=(function(Vt){return Vt.isMeshLambertMaterial||Vt.isMeshToonMaterial||Vt.isMeshPhongMaterial||Vt.isMeshStandardMaterial||Vt.isShadowMaterial||Vt.isShaderMaterial&&Vt.lights===!0})(G),ze.lightsStateVersion=ut,ze.needsLights&&(wt.ambientLightColor.value=Pe.state.ambient,wt.lightProbe.value=Pe.state.probe,wt.directionalLights.value=Pe.state.directional,wt.directionalLightShadows.value=Pe.state.directionalShadow,wt.spotLights.value=Pe.state.spot,wt.spotLightShadows.value=Pe.state.spotShadow,wt.rectAreaLights.value=Pe.state.rectArea,wt.ltc_1.value=Pe.state.rectAreaLTC1,wt.ltc_2.value=Pe.state.rectAreaLTC2,wt.pointLights.value=Pe.state.point,wt.pointLightShadows.value=Pe.state.pointShadow,wt.hemisphereLights.value=Pe.state.hemi,wt.directionalShadowMap.value=Pe.state.directionalShadowMap,wt.directionalShadowMatrix.value=Pe.state.directionalShadowMatrix,wt.spotShadowMap.value=Pe.state.spotShadowMap,wt.spotLightMatrix.value=Pe.state.spotLightMatrix,wt.spotLightMap.value=Pe.state.spotLightMap,wt.pointShadowMap.value=Pe.state.pointShadowMap,wt.pointShadowMatrix.value=Pe.state.pointShadowMatrix),ze.currentProgram=Ct,ze.uniformsList=null,Ct}function Cs(G){if(G.uniformsList===null){let me=G.currentProgram.getUniforms();G.uniformsList=oa.seqWithValue(me.seq,G.uniforms)}return G.uniformsList}function Ps(G,me){let Te=se.get(G);Te.outputColorSpace=me.outputColorSpace,Te.batching=me.batching,Te.instancing=me.instancing,Te.instancingColor=me.instancingColor,Te.skinning=me.skinning,Te.morphTargets=me.morphTargets,Te.morphNormals=me.morphNormals,Te.morphColors=me.morphColors,Te.morphTargetsCount=me.morphTargetsCount,Te.numClippingPlanes=me.numClippingPlanes,Te.numIntersection=me.numClipIntersection,Te.vertexAlphas=me.vertexAlphas,Te.vertexTangents=me.vertexTangents,Te.toneMapping=me.toneMapping}et.setAnimationLoop((function(G){kn&&kn(G)})),typeof self<"u"&&et.setContext(self),this.setAnimationLoop=function(G){kn=G,di.setAnimationLoop(G),G===null?et.stop():et.start()},di.addEventListener("sessionstart",Rs),di.addEventListener("sessionend",Na),this.render=function(G,me){if(me!==void 0&&me.isCamera!==!0)return void console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");if(I===!0)return;G.matrixWorldAutoUpdate===!0&&G.updateMatrixWorld(),me.parent===null&&me.matrixWorldAutoUpdate===!0&&me.updateMatrixWorld(),di.enabled===!0&&di.isPresenting===!0&&(di.cameraAutoUpdate===!0&&di.updateCamera(me),me=di.getCamera()),G.isScene===!0&&G.onBeforeRender(x,G,me,k),v=ai.get(G,b.length),v.init(),b.push(v),q.multiplyMatrices(me.projectionMatrix,me.matrixWorldInverse),z.setFromProjectionMatrix(q),Z=this.localClippingEnabled,F=lt.init(this.clippingPlanes,Z),S=gt.get(G,E.length),S.init(),E.push(S),un(G,me,0,x.sortObjects),S.finish(),x.sortObjects===!0&&S.sort(ye,Ae),this.info.render.frame++,F===!0&&lt.beginShadows();let Te=v.state.shadowsArray;if(xt.render(Te,G,me),F===!0&&lt.endShadows(),this.info.autoReset===!0&&this.info.reset(),yt.render(S,G),v.setupLights(x._useLegacyLights),me.isArrayCamera){let ze=me.cameras;for(let Pe=0,Qe=ze.length;Pe<Qe;Pe++){let ut=ze[Pe];Cr(S,G,ut,ut.viewport)}}else Cr(S,G,me);k!==null&&(oe.updateMultisampleRenderTarget(k),oe.updateRenderTargetMipmap(k)),G.isScene===!0&&G.onAfterRender(x,G,me),bi.resetDefaultState(),K=-1,Y=null,b.pop(),v=b.length>0?b[b.length-1]:null,E.pop(),S=E.length>0?E[E.length-1]:null},this.getActiveCubeFace=function(){return D},this.getActiveMipmapLevel=function(){return U},this.getRenderTarget=function(){return k},this.setRenderTargetTextures=function(G,me,Te){se.get(G.texture).__webglTexture=me,se.get(G.depthTexture).__webglTexture=Te;let ze=se.get(G);ze.__hasExternalTextures=!0,ze.__hasExternalTextures&&(ze.__autoAllocateDepthBuffer=Te===void 0,ze.__autoAllocateDepthBuffer||we.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),ze.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(G,me){let Te=se.get(G);Te.__webglFramebuffer=me,Te.__useDefaultFramebuffer=me===void 0},this.setRenderTarget=function(G,me=0,Te=0){k=G,D=me,U=Te;let ze=!0,Pe=null,Qe=!1,ut=!1;if(G){let vt=se.get(G);vt.__useDefaultFramebuffer!==void 0?(O.bindFramebuffer(xe.FRAMEBUFFER,null),ze=!1):vt.__webglFramebuffer===void 0?oe.setupRenderTarget(G):vt.__hasExternalTextures&&oe.rebindTextures(G,se.get(G.texture).__webglTexture,se.get(G.depthTexture).__webglTexture);let Et=G.texture;(Et.isData3DTexture||Et.isDataArrayTexture||Et.isCompressedArrayTexture)&&(ut=!0);let _t=se.get(G).__webglFramebuffer;G.isWebGLCubeRenderTarget?(Pe=Array.isArray(_t[me])?_t[me][Te]:_t[me],Qe=!0):Pe=be.isWebGL2&&G.samples>0&&oe.useMultisampledRTT(G)===!1?se.get(G).__webglMultisampledFramebuffer:Array.isArray(_t)?_t[Te]:_t,ie.copy(G.viewport),le.copy(G.scissor),V=G.scissorTest}else ie.copy(ce).multiplyScalar(Me).floor(),le.copy(ge).multiplyScalar(Me).floor(),V=Xe;if(O.bindFramebuffer(xe.FRAMEBUFFER,Pe)&&be.drawBuffers&&ze&&O.drawBuffers(G,Pe),O.viewport(ie),O.scissor(le),O.setScissorTest(V),Qe){let vt=se.get(G.texture);xe.framebufferTexture2D(xe.FRAMEBUFFER,xe.COLOR_ATTACHMENT0,xe.TEXTURE_CUBE_MAP_POSITIVE_X+me,vt.__webglTexture,Te)}else if(ut){let vt=se.get(G.texture),Et=me||0;xe.framebufferTextureLayer(xe.FRAMEBUFFER,xe.COLOR_ATTACHMENT0,vt.__webglTexture,Te||0,Et)}K=-1},this.readRenderTargetPixels=function(G,me,Te,ze,Pe,Qe,ut){if(!G||!G.isWebGLRenderTarget)return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let vt=se.get(G).__webglFramebuffer;if(G.isWebGLCubeRenderTarget&&ut!==void 0&&(vt=vt[ut]),vt){O.bindFramebuffer(xe.FRAMEBUFFER,vt);try{let Et=G.texture,_t=Et.format,Ct=Et.type;if(_t!==vn&&ii.convert(_t)!==xe.getParameter(xe.IMPLEMENTATION_COLOR_READ_FORMAT))return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");let wt=Ct===ln&&(we.has("EXT_color_buffer_half_float")||be.isWebGL2&&we.has("EXT_color_buffer_float"));if(!(Ct===br||ii.convert(Ct)===xe.getParameter(xe.IMPLEMENTATION_COLOR_READ_TYPE)||Ct===Qn&&(be.isWebGL2||we.has("OES_texture_float")||we.has("WEBGL_color_buffer_float"))||wt))return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");me>=0&&me<=G.width-ze&&Te>=0&&Te<=G.height-Pe&&xe.readPixels(me,Te,ze,Pe,ii.convert(_t),ii.convert(Ct),Qe)}finally{let Et=k!==null?se.get(k).__webglFramebuffer:null;O.bindFramebuffer(xe.FRAMEBUFFER,Et)}}},this.copyFramebufferToTexture=function(G,me,Te=0){let ze=Math.pow(2,-Te),Pe=Math.floor(me.image.width*ze),Qe=Math.floor(me.image.height*ze);oe.setTexture2D(me,0),xe.copyTexSubImage2D(xe.TEXTURE_2D,Te,0,0,G.x,G.y,Pe,Qe),O.unbindTexture()},this.copyTextureToTexture=function(G,me,Te,ze=0){let Pe=me.image.width,Qe=me.image.height,ut=ii.convert(Te.format),vt=ii.convert(Te.type);oe.setTexture2D(Te,0),xe.pixelStorei(xe.UNPACK_FLIP_Y_WEBGL,Te.flipY),xe.pixelStorei(xe.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Te.premultiplyAlpha),xe.pixelStorei(xe.UNPACK_ALIGNMENT,Te.unpackAlignment),me.isDataTexture?xe.texSubImage2D(xe.TEXTURE_2D,ze,G.x,G.y,Pe,Qe,ut,vt,me.image.data):me.isCompressedTexture?xe.compressedTexSubImage2D(xe.TEXTURE_2D,ze,G.x,G.y,me.mipmaps[0].width,me.mipmaps[0].height,ut,me.mipmaps[0].data):xe.texSubImage2D(xe.TEXTURE_2D,ze,G.x,G.y,ut,vt,me.image),ze===0&&Te.generateMipmaps&&xe.generateMipmap(xe.TEXTURE_2D),O.unbindTexture()},this.copyTextureToTexture3D=function(G,me,Te,ze,Pe=0){if(x.isWebGL1Renderer)return void console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");let Qe=G.max.x-G.min.x+1,ut=G.max.y-G.min.y+1,vt=G.max.z-G.min.z+1,Et=ii.convert(ze.format),_t=ii.convert(ze.type),Ct;if(ze.isData3DTexture)oe.setTexture3D(ze,0),Ct=xe.TEXTURE_3D;else{if(!ze.isDataArrayTexture&&!ze.isCompressedArrayTexture)return void console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");oe.setTexture2DArray(ze,0),Ct=xe.TEXTURE_2D_ARRAY}xe.pixelStorei(xe.UNPACK_FLIP_Y_WEBGL,ze.flipY),xe.pixelStorei(xe.UNPACK_PREMULTIPLY_ALPHA_WEBGL,ze.premultiplyAlpha),xe.pixelStorei(xe.UNPACK_ALIGNMENT,ze.unpackAlignment);let wt=xe.getParameter(xe.UNPACK_ROW_LENGTH),Vt=xe.getParameter(xe.UNPACK_IMAGE_HEIGHT),Kt=xe.getParameter(xe.UNPACK_SKIP_PIXELS),en=xe.getParameter(xe.UNPACK_SKIP_ROWS),wn=xe.getParameter(xe.UNPACK_SKIP_IMAGES),$t=Te.isCompressedTexture?Te.mipmaps[Pe]:Te.image;xe.pixelStorei(xe.UNPACK_ROW_LENGTH,$t.width),xe.pixelStorei(xe.UNPACK_IMAGE_HEIGHT,$t.height),xe.pixelStorei(xe.UNPACK_SKIP_PIXELS,G.min.x),xe.pixelStorei(xe.UNPACK_SKIP_ROWS,G.min.y),xe.pixelStorei(xe.UNPACK_SKIP_IMAGES,G.min.z),Te.isDataTexture||Te.isData3DTexture?xe.texSubImage3D(Ct,Pe,me.x,me.y,me.z,Qe,ut,vt,Et,_t,$t.data):Te.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),xe.compressedTexSubImage3D(Ct,Pe,me.x,me.y,me.z,Qe,ut,vt,Et,$t.data)):xe.texSubImage3D(Ct,Pe,me.x,me.y,me.z,Qe,ut,vt,Et,_t,$t),xe.pixelStorei(xe.UNPACK_ROW_LENGTH,wt),xe.pixelStorei(xe.UNPACK_IMAGE_HEIGHT,Vt),xe.pixelStorei(xe.UNPACK_SKIP_PIXELS,Kt),xe.pixelStorei(xe.UNPACK_SKIP_ROWS,en),xe.pixelStorei(xe.UNPACK_SKIP_IMAGES,wn),Pe===0&&ze.generateMipmaps&&xe.generateMipmap(Ct),O.unbindTexture()},this.initTexture=function(G){G.isCubeTexture?oe.setTextureCube(G,0):G.isData3DTexture?oe.setTexture3D(G,0):G.isDataArrayTexture||G.isCompressedArrayTexture?oe.setTexture2DArray(G,0):oe.setTexture2D(G,0),O.unbindTexture()},this.resetState=function(){D=0,U=0,k=null,O.reset(),bi.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ua}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=e===Ch?"display-p3":"srgb",t.unpackColorSpace=jt.workingColorSpace===il?"display-p3":"srgb"}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===Qt?Sr:dp}set outputEncoding(e){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=e===Sr?Qt:Hn}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(e){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=e}},jc=class extends ps{};jc.prototype.isWebGL1Renderer=!0;var ko=class n{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new je(e),this.density=t}clone(){return new n(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var ba=class extends si{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t}},Yc=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Rc,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.version=0,this.uuid=bn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return console.warn("THREE.InterleavedBuffer: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let r=0,a=this.stride;r<a;r++)this.array[e+r]=t.array[i+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=bn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(t,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=bn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Li=new N,Go=class n{constructor(e,t,i,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=r}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)Li.fromBufferAttribute(this,t),Li.applyMatrix4(e),this.setXYZ(t,Li.x,Li.y,Li.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Li.fromBufferAttribute(this,t),Li.applyNormalMatrix(e),this.setXYZ(t,Li.x,Li.y,Li.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Li.fromBufferAttribute(this,t),Li.transformDirection(e),this.setXYZ(t,Li.x,Li.y,Li.z);return this}setX(e,t){return this.normalized&&(t=Xt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Xt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Xt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Xt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=xn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=xn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=xn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=xn(t,this.array)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=Xt(t,this.array),i=Xt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=Xt(t,this.array),i=Xt(i,this.array),r=Xt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=r,this}setXYZW(e,t,i,r,a){return e=e*this.data.stride+this.offset,this.normalized&&(t=Xt(t,this.array),i=Xt(i,this.array),r=Xt(r,this.array),a=Xt(a,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=r,this.data.array[e+3]=a,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let r=i*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)t.push(this.data.array[r+a])}return new it(new this.array.constructor(t),this.itemSize,this.normalized)}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new n(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let r=i*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)t.push(this.data.array[r+a])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},qt=class extends _n{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new je(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},$r,$a=new N,ea=new N,ta=new N,ia=new Ne,es=new Ne,_p=new At,ho=new N,ts=new N,uo=new N,Uu=new Ne,fc=new Ne,Du=new Ne,Zt=class extends si{constructor(e=new qt){if(super(),this.isSprite=!0,this.type="Sprite",$r===void 0){$r=new ft;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Yc(t,5);$r.setIndex([0,1,2,0,2,3]),$r.setAttribute("position",new Go(i,3,0,!1)),$r.setAttribute("uv",new Go(i,2,3,!1))}this.geometry=$r,this.material=e,this.center=new Ne(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),ea.setFromMatrixScale(this.matrixWorld),_p.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),ta.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ea.multiplyScalar(-ta.z);let i=this.material.rotation,r,a;i!==0&&(a=Math.cos(i),r=Math.sin(i));let s=this.center;po(ho.set(-.5,-.5,0),ta,s,ea,r,a),po(ts.set(.5,-.5,0),ta,s,ea,r,a),po(uo.set(.5,.5,0),ta,s,ea,r,a),Uu.set(0,0),fc.set(1,0),Du.set(1,1);let l=e.ray.intersectTriangle(ho,ts,uo,!1,$a);if(l===null&&(po(ts.set(-.5,.5,0),ta,s,ea,r,a),fc.set(0,1),l=e.ray.intersectTriangle(ho,uo,ts,!1,$a),l===null))return;let c=e.ray.origin.distanceTo($a);c<e.near||c>e.far||t.push({distance:c,point:$a.clone(),uv:$n.getInterpolation($a,ho,ts,uo,Uu,fc,Du,new Ne),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function po(n,e,t,i,r,a){ia.subVectors(n,t).addScalar(.5).multiply(i),r!==void 0?(es.x=a*ia.x-r*ia.y,es.y=r*ia.x+a*ia.y):es.copy(ia),n.copy(e),n.x+=es.x,n.y+=es.y,n.applyMatrix4(_p)}var ig=new N,ng=new N;var rg=new N,ag=new zt,sg=new zt,og=new N,lg=new At,cg=new N,hg=new hn,dg=new At,ug=new fa;var pg=new At,fg=new At;var Vo=class extends it{constructor(e,t,i,r=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},na=new At,Ou=new At,fo=[],Nu=new cn,rm=new At,is=new pt,ns=new hn,fs=class extends pt{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Vo(new Float32Array(16*i),16),this.instanceColor=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,rm)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new cn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,na),Nu.copy(e.boundingBox).applyMatrix4(na),this.boundingBox.union(Nu)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new hn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,na),ns.copy(e.boundingSphere).applyMatrix4(na),this.boundingSphere.union(ns)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,3*e)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,16*e)}raycast(e,t){let i=this.matrixWorld,r=this.count;if(is.geometry=this.geometry,is.material=this.material,is.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ns.copy(this.boundingSphere),ns.applyMatrix4(i),e.ray.intersectsSphere(ns)!==!1))for(let a=0;a<r;a++){this.getMatrixAt(a,na),Ou.multiplyMatrices(i,na),is.matrixWorld=Ou,is.raycast(e,fo);for(let s=0,l=fo.length;s<l;s++){let c=fo[s];c.instanceId=a,c.object=this,t.push(c)}fo.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Vo(new Float32Array(3*this.instanceMatrix.count),3)),t.toArray(this.instanceColor.array,3*e)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,16*e)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"})}};var qc=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(e,t){let i=this.pool,r=this.list;this.index>=i.length&&i.push({start:-1,count:-1,z:-1});let a=i[this.index];r.push(a),this.index++,a.start=e.start,a.count=e.count,a.z=t}reset(){this.list.length=0,this.index=0}};var mg=new At,gg=new At,vg=new At,yg=new At,xg=new va,bg=new cn,_g=new hn,Mg=new N,Sg=new qc,Eg=new pt;var Mn=class extends _n{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new je(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Bu=new N,Fu=new N,Hu=new At,mc=new fa,mo=new hn,ms=class extends si{constructor(e=new ft,t=new Mn){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let r=1,a=t.count;r<a;r++)Bu.fromBufferAttribute(t,r-1),Fu.fromBufferAttribute(t,r),i[r]=i[r-1],i[r]+=Bu.distanceTo(Fu);e.setAttribute("lineDistance",new dt(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let i=this.geometry,r=this.matrixWorld,a=e.params.Line.threshold,s=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),mo.copy(i.boundingSphere),mo.applyMatrix4(r),mo.radius+=a,e.ray.intersectsSphere(mo)===!1)return;Hu.copy(r).invert(),mc.copy(e.ray).applyMatrix4(Hu);let l=a/((this.scale.x+this.scale.y+this.scale.z)/3),c=l*l,h=new N,d=new N,p=new N,u=new N,m=this.isLineSegments?2:1,_=i.index,S=i.attributes.position;if(_!==null)for(let v=Math.max(0,s.start),E=Math.min(_.count,s.start+s.count)-1;v<E;v+=m){let b=_.getX(v),x=_.getX(v+1);if(h.fromBufferAttribute(S,b),d.fromBufferAttribute(S,x),mc.distanceSqToSegment(h,d,u,p)>c)continue;u.applyMatrix4(this.matrixWorld);let I=e.ray.origin.distanceTo(u);I<e.near||I>e.far||t.push({distance:I,point:p.clone().applyMatrix4(this.matrixWorld),index:v,face:null,faceIndex:null,object:this})}else for(let v=Math.max(0,s.start),E=Math.min(S.count,s.start+s.count)-1;v<E;v+=m){if(h.fromBufferAttribute(S,v),d.fromBufferAttribute(S,v+1),mc.distanceSqToSegment(h,d,u,p)>c)continue;u.applyMatrix4(this.matrixWorld);let b=e.ray.origin.distanceTo(u);b<e.near||b>e.far||t.push({distance:b,point:p.clone().applyMatrix4(this.matrixWorld),index:v,face:null,faceIndex:null,object:this})}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let i=e[t[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let s=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[s]=r}}}}},zu=new N,ku=new N,rr=class extends ms{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let r=0,a=t.count;r<a;r+=2)zu.fromBufferAttribute(t,r),ku.fromBufferAttribute(t,r+1),i[r]=r===0?0:i[r-1],i[r+1]=i[r]+zu.distanceTo(ku);e.setAttribute("lineDistance",new dt(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var fi=class extends _n{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new je(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Gu=new At,Zc=new fa,go=new hn,vo=new N,hi=class extends si{constructor(e=new ft,t=new fi){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let i=this.geometry,r=this.matrixWorld,a=e.params.Points.threshold,s=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),go.copy(i.boundingSphere),go.applyMatrix4(r),go.radius+=a,e.ray.intersectsSphere(go)===!1)return;Gu.copy(r).invert(),Zc.copy(e.ray).applyMatrix4(Gu);let l=a/((this.scale.x+this.scale.y+this.scale.z)/3),c=l*l,h=i.index,d=i.attributes.position;if(h!==null)for(let p=Math.max(0,s.start),u=Math.min(h.count,s.start+s.count);p<u;p++){let m=h.getX(p);vo.fromBufferAttribute(d,m),Vu(vo,m,c,r,e,t,this)}else for(let p=Math.max(0,s.start),u=Math.min(d.count,s.start+s.count);p<u;p++)vo.fromBufferAttribute(d,p),Vu(vo,p,c,r,e,t,this)}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let i=e[t[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let s=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[s]=r}}}}};function Vu(n,e,t,i,r,a,s){let l=Zc.distanceSqToPoint(n);if(l<t){let c=new N;Zc.closestPointToPoint(n,c),c.applyMatrix4(i);let h=r.ray.origin.distanceTo(c);if(h<r.near||h>r.far)return;a.push({distance:h,distanceToRay:Math.sqrt(l),point:c,index:e,face:null,object:s})}}var Sn=class extends Fi{constructor(e,t,i,r,a,s,l,c,h){super(e,t,i,r,a,s,l,c,h),this.isCanvasTexture=!0,this.needsUpdate=!0}},$i=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,r=this.getPoint(0),a=0;t.push(0);for(let s=1;s<=e;s++)i=this.getPoint(s/e),a+=i.distanceTo(r),t.push(a),r=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let i=this.getLengths(),r=0,a=i.length,s;s=t||e*i[a-1];let l,c=0,h=a-1;for(;c<=h;)if(r=Math.floor(c+(h-c)/2),l=i[r]-s,l<0)c=r+1;else{if(!(l>0)){h=r;break}h=r-1}if(r=h,i[r]===s)return r/(a-1);let d=i[r];return(r+(s-d)/(i[r+1]-d))/(a-1)}getTangent(e,t){let r=e-1e-4,a=e+1e-4;r<0&&(r=0),a>1&&(a=1);let s=this.getPoint(r),l=this.getPoint(a),c=t||(s.isVector2?new Ne:new N);return c.copy(l).sub(s).normalize(),c}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t){let i=new N,r=[],a=[],s=[],l=new N,c=new At;for(let m=0;m<=e;m++){let _=m/e;r[m]=this.getTangentAt(_,new N)}a[0]=new N,s[0]=new N;let h=Number.MAX_VALUE,d=Math.abs(r[0].x),p=Math.abs(r[0].y),u=Math.abs(r[0].z);d<=h&&(h=d,i.set(1,0,0)),p<=h&&(h=p,i.set(0,1,0)),u<=h&&i.set(0,0,1),l.crossVectors(r[0],i).normalize(),a[0].crossVectors(r[0],l),s[0].crossVectors(r[0],a[0]);for(let m=1;m<=e;m++){if(a[m]=a[m-1].clone(),s[m]=s[m-1].clone(),l.crossVectors(r[m-1],r[m]),l.length()>Number.EPSILON){l.normalize();let _=Math.acos(xi(r[m-1].dot(r[m]),-1,1));a[m].applyMatrix4(c.makeRotationAxis(l,_))}s[m].crossVectors(r[m],a[m])}if(t===!0){let m=Math.acos(xi(a[0].dot(a[e]),-1,1));m/=e,r[0].dot(l.crossVectors(a[0],a[e]))>0&&(m=-m);for(let _=1;_<=e;_++)a[_].applyMatrix4(c.makeRotationAxis(r[_],m*_)),s[_].crossVectors(r[_],a[_])}return{tangents:r,normals:a,binormals:s}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},gs=class extends $i{constructor(e=0,t=0,i=1,r=1,a=0,s=2*Math.PI,l=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=r,this.aStartAngle=a,this.aEndAngle=s,this.aClockwise=l,this.aRotation=c}getPoint(e,t){let i=t||new Ne,r=2*Math.PI,a=this.aEndAngle-this.aStartAngle,s=Math.abs(a)<Number.EPSILON;for(;a<0;)a+=r;for(;a>r;)a-=r;a<Number.EPSILON&&(a=s?0:r),this.aClockwise!==!0||s||(a===r?a=-r:a-=r);let l=this.aStartAngle+e*a,c=this.aX+this.xRadius*Math.cos(l),h=this.aY+this.yRadius*Math.sin(l);if(this.aRotation!==0){let d=Math.cos(this.aRotation),p=Math.sin(this.aRotation),u=c-this.aX,m=h-this.aY;c=u*d-m*p+this.aX,h=u*p+m*d+this.aY}return i.set(c,h)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Jc=class extends gs{constructor(e,t,i,r,a,s){super(e,t,i,i,r,a,s),this.isArcCurve=!0,this.type="ArcCurve"}};function Lh(){let n=0,e=0,t=0,i=0;function r(a,s,l,c){n=a,e=l,t=-3*a+3*s-2*l-c,i=2*a-2*s+l+c}return{initCatmullRom:function(a,s,l,c,h){r(s,l,h*(l-a),h*(c-s))},initNonuniformCatmullRom:function(a,s,l,c,h,d,p){let u=(s-a)/h-(l-a)/(h+d)+(l-s)/d,m=(l-s)/d-(c-s)/(d+p)+(c-l)/p;u*=d,m*=d,r(s,l,u,m)},calc:function(a){let s=a*a;return n+e*a+t*s+i*(s*a)}}}var yo=new N,gc=new Lh,vc=new Lh,yc=new Lh,Er=class extends $i{constructor(e=[],t=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=r}getPoint(e,t=new N){let i=t,r=this.points,a=r.length,s=(a-(this.closed?0:1))*e,l,c,h=Math.floor(s),d=s-h;this.closed?h+=h>0?0:(Math.floor(Math.abs(h)/a)+1)*a:d===0&&h===a-1&&(h=a-2,d=1),this.closed||h>0?l=r[(h-1)%a]:(yo.subVectors(r[0],r[1]).add(r[0]),l=yo);let p=r[h%a],u=r[(h+1)%a];if(this.closed||h+2<a?c=r[(h+2)%a]:(yo.subVectors(r[a-1],r[a-2]).add(r[a-1]),c=yo),this.curveType==="centripetal"||this.curveType==="chordal"){let m=this.curveType==="chordal"?.5:.25,_=Math.pow(l.distanceToSquared(p),m),S=Math.pow(p.distanceToSquared(u),m),v=Math.pow(u.distanceToSquared(c),m);S<1e-4&&(S=1),_<1e-4&&(_=S),v<1e-4&&(v=S),gc.initNonuniformCatmullRom(l.x,p.x,u.x,c.x,_,S,v),vc.initNonuniformCatmullRom(l.y,p.y,u.y,c.y,_,S,v),yc.initNonuniformCatmullRom(l.z,p.z,u.z,c.z,_,S,v)}else this.curveType==="catmullrom"&&(gc.initCatmullRom(l.x,p.x,u.x,c.x,this.tension),vc.initCatmullRom(l.y,p.y,u.y,c.y,this.tension),yc.initCatmullRom(l.z,p.z,u.z,c.z,this.tension));return i.set(gc.calc(d),vc.calc(d),yc.calc(d)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(new N().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Wu(n,e,t,i,r){let a=.5*(i-e),s=.5*(r-t),l=n*n;return(2*t-2*i+a+s)*(n*l)+(-3*t+3*i-2*a-s)*l+a*n+t}function ls(n,e,t,i){return(function(r,a){let s=1-r;return s*s*a})(n,e)+(function(r,a){return 2*(1-r)*r*a})(n,t)+(function(r,a){return r*r*a})(n,i)}function cs(n,e,t,i,r){return(function(a,s){let l=1-a;return l*l*l*s})(n,e)+(function(a,s){let l=1-a;return 3*l*l*a*s})(n,t)+(function(a,s){return 3*(1-a)*a*a*s})(n,i)+(function(a,s){return a*a*a*s})(n,r)}var Wo=class extends $i{constructor(e=new Ne,t=new Ne,i=new Ne,r=new Ne){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new Ne){let i=t,r=this.v0,a=this.v1,s=this.v2,l=this.v3;return i.set(cs(e,r.x,a.x,s.x,l.x),cs(e,r.y,a.y,s.y,l.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Kc=class extends $i{constructor(e=new N,t=new N,i=new N,r=new N){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new N){let i=t,r=this.v0,a=this.v1,s=this.v2,l=this.v3;return i.set(cs(e,r.x,a.x,s.x,l.x),cs(e,r.y,a.y,s.y,l.y),cs(e,r.z,a.z,s.z,l.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Xo=class extends $i{constructor(e=new Ne,t=new Ne){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Ne){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Ne){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Qc=class extends $i{constructor(e=new N,t=new N){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new N){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new N){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},jo=class extends $i{constructor(e=new Ne,t=new Ne,i=new Ne){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new Ne){let i=t,r=this.v0,a=this.v1,s=this.v2;return i.set(ls(e,r.x,a.x,s.x),ls(e,r.y,a.y,s.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Yo=class extends $i{constructor(e=new N,t=new N,i=new N){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new N){let i=t,r=this.v0,a=this.v1,s=this.v2;return i.set(ls(e,r.x,a.x,s.x),ls(e,r.y,a.y,s.y),ls(e,r.z,a.z,s.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},qo=class extends $i{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Ne){let i=t,r=this.points,a=(r.length-1)*e,s=Math.floor(a),l=a-s,c=r[s===0?s:s-1],h=r[s],d=r[s>r.length-2?r.length-1:s+1],p=r[s>r.length-3?r.length-1:s+2];return i.set(Wu(l,c.x,h.x,d.x,p.x),Wu(l,c.y,h.y,d.y,p.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(new Ne().fromArray(r))}return this}},Zo=Object.freeze({__proto__:null,ArcCurve:Jc,CatmullRomCurve3:Er,CubicBezierCurve:Wo,CubicBezierCurve3:Kc,EllipseCurve:gs,LineCurve:Xo,LineCurve3:Qc,QuadraticBezierCurve:jo,QuadraticBezierCurve3:Yo,SplineCurve:qo}),$c=class extends $i{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Zo[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),r=this.getCurveLengths(),a=0;for(;a<r.length;){if(r[a]>=i){let s=r[a]-i,l=this.curves[a],c=l.getLength(),h=c===0?0:1-s/c;return l.getPointAt(h,t)}a++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,r=this.curves.length;i<r;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let r=0,a=this.curves;r<a.length;r++){let s=a[r],l=s.isEllipseCurve?2*e:s.isLineCurve||s.isLineCurve3?1:s.isSplineCurve?e*s.points.length:e,c=s.getPoints(l);for(let h=0;h<c.length;h++){let d=c[h];i&&i.equals(d)||(t.push(d),i=d)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let r=e.curves[t];this.curves.push(new Zo[r.type]().fromJSON(r))}return this}},vs=class extends $c{constructor(e){super(),this.type="Path",this.currentPoint=new Ne,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new Xo(this.currentPoint.clone(),new Ne(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,r){let a=new jo(this.currentPoint.clone(),new Ne(e,t),new Ne(i,r));return this.curves.push(a),this.currentPoint.set(i,r),this}bezierCurveTo(e,t,i,r,a,s){let l=new Wo(this.currentPoint.clone(),new Ne(e,t),new Ne(i,r),new Ne(a,s));return this.curves.push(l),this.currentPoint.set(a,s),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new qo(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,r,a,s){let l=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+l,t+c,i,r,a,s),this}absarc(e,t,i,r,a,s){return this.absellipse(e,t,i,i,r,a,s),this}ellipse(e,t,i,r,a,s,l,c){let h=this.currentPoint.x,d=this.currentPoint.y;return this.absellipse(e+h,t+d,i,r,a,s,l,c),this}absellipse(e,t,i,r,a,s,l,c){let h=new gs(e,t,i,r,a,s,l,c);if(this.curves.length>0){let p=h.getPoint(0);p.equals(this.currentPoint)||this.lineTo(p.x,p.y)}this.curves.push(h);let d=h.getPoint(1);return this.currentPoint.copy(d),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Jo=class n extends ft{constructor(e=[new Ne(0,-.5),new Ne(.5,0),new Ne(0,.5)],t=12,i=0,r=2*Math.PI){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:r},t=Math.floor(t),r=xi(r,0,2*Math.PI);let a=[],s=[],l=[],c=[],h=[],d=1/t,p=new N,u=new Ne,m=new N,_=new N,S=new N,v=0,E=0;for(let b=0;b<=e.length-1;b++)switch(b){case 0:v=e[b+1].x-e[b].x,E=e[b+1].y-e[b].y,m.x=1*E,m.y=-v,m.z=0*E,S.copy(m),m.normalize(),c.push(m.x,m.y,m.z);break;case e.length-1:c.push(S.x,S.y,S.z);break;default:v=e[b+1].x-e[b].x,E=e[b+1].y-e[b].y,m.x=1*E,m.y=-v,m.z=0*E,_.copy(m),m.x+=S.x,m.y+=S.y,m.z+=S.z,m.normalize(),c.push(m.x,m.y,m.z),S.copy(_)}for(let b=0;b<=t;b++){let x=i+b*d*r,I=Math.sin(x),D=Math.cos(x);for(let U=0;U<=e.length-1;U++){p.x=e[U].x*I,p.y=e[U].y,p.z=e[U].x*D,s.push(p.x,p.y,p.z),u.x=b/t,u.y=U/(e.length-1),l.push(u.x,u.y);let k=c[3*U+0]*I,K=c[3*U+1],Y=c[3*U+0]*D;h.push(k,K,Y)}}for(let b=0;b<t;b++)for(let x=0;x<e.length-1;x++){let I=x+b*e.length,D=I,U=I+e.length,k=I+e.length+1,K=I+1;a.push(D,U,K),a.push(k,K,U)}this.setIndex(a),this.setAttribute("position",new dt(s,3)),this.setAttribute("uv",new dt(l,2)),this.setAttribute("normal",new dt(h,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.points,e.segments,e.phiStart,e.phiLength)}},eh=class n extends Jo{constructor(e=1,t=1,i=4,r=8){let a=new vs;a.absarc(0,-t/2,e,1.5*Math.PI,0),a.absarc(0,t/2,e,0,.5*Math.PI),super(a.getPoints(i),r),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:i,radialSegments:r}}static fromJSON(e){return new n(e.radius,e.length,e.capSegments,e.radialSegments)}},th=class n extends ft{constructor(e=1,t=32,i=0,r=2*Math.PI){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:r},t=Math.max(3,t);let a=[],s=[],l=[],c=[],h=new N,d=new Ne;s.push(0,0,0),l.push(0,0,1),c.push(.5,.5);for(let p=0,u=3;p<=t;p++,u+=3){let m=i+p/t*r;h.x=e*Math.cos(m),h.y=e*Math.sin(m),s.push(h.x,h.y,h.z),l.push(0,0,1),d.x=(s[u]/e+1)/2,d.y=(s[u+1]/e+1)/2,c.push(d.x,d.y)}for(let p=1;p<=t;p++)a.push(p,p+1,0);this.setIndex(a),this.setAttribute("position",new dt(s,3)),this.setAttribute("normal",new dt(l,3)),this.setAttribute("uv",new dt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Ko=class n extends ft{constructor(e=1,t=1,i=1,r=32,a=1,s=!1,l=0,c=2*Math.PI){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:r,heightSegments:a,openEnded:s,thetaStart:l,thetaLength:c};let h=this;r=Math.floor(r),a=Math.floor(a);let d=[],p=[],u=[],m=[],_=0,S=[],v=i/2,E=0;function b(x){let I=_,D=new Ne,U=new N,k=0,K=x===!0?e:t,Y=x===!0?1:-1;for(let le=1;le<=r;le++)p.push(0,v*Y,0),u.push(0,Y,0),m.push(.5,.5),_++;let ie=_;for(let le=0;le<=r;le++){let V=le/r*c+l,ae=Math.cos(V),de=Math.sin(V);U.x=K*de,U.y=v*Y,U.z=K*ae,p.push(U.x,U.y,U.z),u.push(0,Y,0),D.x=.5*ae+.5,D.y=.5*de*Y+.5,m.push(D.x,D.y),_++}for(let le=0;le<r;le++){let V=I+le,ae=ie+le;x===!0?d.push(ae,ae+1,V):d.push(ae+1,ae,V),k+=3}h.addGroup(E,k,x===!0?1:2),E+=k}(function(){let x=new N,I=new N,D=0,U=(t-e)/i;for(let k=0;k<=a;k++){let K=[],Y=k/a,ie=Y*(t-e)+e;for(let le=0;le<=r;le++){let V=le/r,ae=V*c+l,de=Math.sin(ae),Ce=Math.cos(ae);I.x=ie*de,I.y=-Y*i+v,I.z=ie*Ce,p.push(I.x,I.y,I.z),x.set(de,U,Ce).normalize(),u.push(x.x,x.y,x.z),m.push(V,1-Y),K.push(_++)}S.push(K)}for(let k=0;k<r;k++)for(let K=0;K<a;K++){let Y=S[K][k],ie=S[K+1][k],le=S[K+1][k+1],V=S[K][k+1];d.push(Y,ie,V),d.push(ie,le,V),D+=6}h.addGroup(E,D,0),E+=D})(),s===!1&&(e>0&&b(!0),t>0&&b(!1)),this.setIndex(d),this.setAttribute("position",new dt(p,3)),this.setAttribute("normal",new dt(u,3)),this.setAttribute("uv",new dt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},ih=class n extends Ko{constructor(e=1,t=1,i=32,r=1,a=!1,s=0,l=2*Math.PI){super(0,e,t,i,r,a,s,l),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:r,openEnded:a,thetaStart:s,thetaLength:l}}static fromJSON(e){return new n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},wr=class n extends ft{constructor(e=[],t=[],i=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:r};let a=[],s=[];function l(u,m,_,S){let v=S+1,E=[];for(let b=0;b<=v;b++){E[b]=[];let x=u.clone().lerp(_,b/v),I=m.clone().lerp(_,b/v),D=v-b;for(let U=0;U<=D;U++)E[b][U]=U===0&&b===v?x:x.clone().lerp(I,U/D)}for(let b=0;b<v;b++)for(let x=0;x<2*(v-b)-1;x++){let I=Math.floor(x/2);x%2==0?(c(E[b][I+1]),c(E[b+1][I]),c(E[b][I])):(c(E[b][I+1]),c(E[b+1][I+1]),c(E[b+1][I]))}}function c(u){a.push(u.x,u.y,u.z)}function h(u,m){let _=3*u;m.x=e[_+0],m.y=e[_+1],m.z=e[_+2]}function d(u,m,_,S){S<0&&u.x===1&&(s[m]=u.x-1),_.x===0&&_.z===0&&(s[m]=S/2/Math.PI+.5)}function p(u){return Math.atan2(u.z,-u.x)}(function(u){let m=new N,_=new N,S=new N;for(let v=0;v<t.length;v+=3)h(t[v+0],m),h(t[v+1],_),h(t[v+2],S),l(m,_,S,u)})(r),(function(u){let m=new N;for(let _=0;_<a.length;_+=3)m.x=a[_+0],m.y=a[_+1],m.z=a[_+2],m.normalize().multiplyScalar(u),a[_+0]=m.x,a[_+1]=m.y,a[_+2]=m.z})(i),(function(){let u=new N;for(let _=0;_<a.length;_+=3){u.x=a[_+0],u.y=a[_+1],u.z=a[_+2];let S=p(u)/2/Math.PI+.5,v=(m=u,Math.atan2(-m.y,Math.sqrt(m.x*m.x+m.z*m.z))/Math.PI+.5);s.push(S,1-v)}var m;(function(){let _=new N,S=new N,v=new N,E=new N,b=new Ne,x=new Ne,I=new Ne;for(let D=0,U=0;D<a.length;D+=9,U+=6){_.set(a[D+0],a[D+1],a[D+2]),S.set(a[D+3],a[D+4],a[D+5]),v.set(a[D+6],a[D+7],a[D+8]),b.set(s[U+0],s[U+1]),x.set(s[U+2],s[U+3]),I.set(s[U+4],s[U+5]),E.copy(_).add(S).add(v).divideScalar(3);let k=p(E);d(b,U+0,_,k),d(x,U+2,S,k),d(I,U+4,v,k)}})(),(function(){for(let _=0;_<s.length;_+=6){let S=s[_+0],v=s[_+2],E=s[_+4],b=Math.max(S,v,E),x=Math.min(S,v,E);b>.9&&x<.1&&(S<.2&&(s[_+0]+=1),v<.2&&(s[_+2]+=1),E<.2&&(s[_+4]+=1))}})()})(),this.setAttribute("position",new dt(a,3)),this.setAttribute("normal",new dt(a.slice(),3)),this.setAttribute("uv",new dt(s,2)),r===0?this.computeVertexNormals():this.normalizeNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.details)}},nh=class n extends wr{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,r=1/i;super([-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-r,-i,0,-r,i,0,r,-i,0,r,i,-r,-i,0,-r,i,0,r,-i,0,r,i,0,-i,0,-r,i,0,-r,-i,0,r,i,0,r],[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9],e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},xo=new N,bo=new N,xc=new N,_o=new $n,rh=class extends ft{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let r=Math.pow(10,4),a=Math.cos(aa*t),s=e.getIndex(),l=e.getAttribute("position"),c=s?s.count:l.count,h=[0,0,0],d=["a","b","c"],p=new Array(3),u={},m=[];for(let _=0;_<c;_+=3){s?(h[0]=s.getX(_),h[1]=s.getX(_+1),h[2]=s.getX(_+2)):(h[0]=_,h[1]=_+1,h[2]=_+2);let{a:S,b:v,c:E}=_o;if(S.fromBufferAttribute(l,h[0]),v.fromBufferAttribute(l,h[1]),E.fromBufferAttribute(l,h[2]),_o.getNormal(xc),p[0]=`${Math.round(S.x*r)},${Math.round(S.y*r)},${Math.round(S.z*r)}`,p[1]=`${Math.round(v.x*r)},${Math.round(v.y*r)},${Math.round(v.z*r)}`,p[2]=`${Math.round(E.x*r)},${Math.round(E.y*r)},${Math.round(E.z*r)}`,p[0]!==p[1]&&p[1]!==p[2]&&p[2]!==p[0])for(let b=0;b<3;b++){let x=(b+1)%3,I=p[b],D=p[x],U=_o[d[b]],k=_o[d[x]],K=`${I}_${D}`,Y=`${D}_${I}`;Y in u&&u[Y]?(xc.dot(u[Y].normal)<=a&&(m.push(U.x,U.y,U.z),m.push(k.x,k.y,k.z)),u[Y]=null):K in u||(u[K]={index0:h[b],index1:h[x],normal:xc.clone()})}}for(let _ in u)if(u[_]){let{index0:S,index1:v}=u[_];xo.fromBufferAttribute(l,S),bo.fromBufferAttribute(l,v),m.push(xo.x,xo.y,xo.z),m.push(bo.x,bo.y,bo.z)}this.setAttribute("position",new dt(m,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},Qo=class extends vs{constructor(e){super(e),this.uuid=bn(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,r=this.holes.length;i<r;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let r=e.holes[t];this.holes.push(new vs().fromJSON(r))}return this}},am=function(n,e,t=2){let i=e&&e.length,r=i?e[0]*t:n.length,a=Xu(n,0,r,t,!0),s=[];if(!a||a.next===a.prev)return s;let l,c,h,d,p,u,m;if(i&&(a=(function(_,S,v,E){let b=[],x,I,D,U,k;for(x=0,I=S.length;x<I;x++)D=S[x]*E,U=x<I-1?S[x+1]*E:_.length,k=Xu(_,D,U,E,!1),k===k.next&&(k.steiner=!0),b.push(pm(k));for(b.sort(hm),x=0;x<b.length;x++)v=dm(b[x],v);return v})(n,e,a,t)),n.length>80*t){l=h=n[0],c=d=n[1];for(let _=t;_<r;_+=t)p=n[_],u=n[_+1],p<l&&(l=p),u<c&&(c=u),p>h&&(h=p),u>d&&(d=u);m=Math.max(h-l,d-c),m=m!==0?32767/m:0}return ys(a,s,t,l,c,m,0),s};function Xu(n,e,t,i,r){let a,s;if(r===(function(l,c,h,d){let p=0;for(let u=c,m=h-d;u<h;u+=d)p+=(l[m]-l[u])*(l[u+1]+l[m+1]),m=u;return p})(n,e,t,i)>0)for(a=e;a<t;a+=i)s=ju(a,n[a],n[a+1],s);else for(a=t-i;a>=e;a-=i)s=ju(a,n[a],n[a+1],s);return s&&rl(s,s.next)&&(bs(s),s=s.next),s}function Tr(n,e){if(!n)return n;e||(e=n);let t,i=n;do if(t=!1,i.steiner||!rl(i,i.next)&&ni(i.prev,i,i.next)!==0)i=i.next;else{if(bs(i),i=e=i.prev,i===i.next)break;t=!0}while(t||i!==e);return e}function ys(n,e,t,i,r,a,s){if(!n)return;!s&&a&&(function(d,p,u,m){let _=d;do _.z===0&&(_.z=ah(_.x,_.y,p,u,m)),_.prevZ=_.prev,_.nextZ=_.next,_=_.next;while(_!==d);_.prevZ.nextZ=null,_.prevZ=null,(function(S){let v,E,b,x,I,D,U,k,K=1;do{for(E=S,S=null,I=null,D=0;E;){for(D++,b=E,U=0,v=0;v<K&&(U++,b=b.nextZ,b);v++);for(k=K;U>0||k>0&&b;)U!==0&&(k===0||!b||E.z<=b.z)?(x=E,E=E.nextZ,U--):(x=b,b=b.nextZ,k--),I?I.nextZ=x:S=x,x.prevZ=I,I=x;E=b}I.nextZ=null,K*=2}while(D>1)})(_)})(n,i,r,a);let l,c,h=n;for(;n.prev!==n.next;)if(l=n.prev,c=n.next,a?om(n,i,r,a):sm(n))e.push(l.i/t|0),e.push(n.i/t|0),e.push(c.i/t|0),bs(n),n=c.next,h=c.next;else if((n=c)===h){s?s===1?ys(n=lm(Tr(n),e,t),e,t,i,r,a,2):s===2&&cm(n,e,t,i,r,a):ys(Tr(n),e,t,i,r,a,1);break}}function sm(n){let e=n.prev,t=n,i=n.next;if(ni(e,t,i)>=0)return!1;let r=e.x,a=t.x,s=i.x,l=e.y,c=t.y,h=i.y,d=r<a?r<s?r:s:a<s?a:s,p=l<c?l<h?l:h:c<h?c:h,u=r>a?r>s?r:s:a>s?a:s,m=l>c?l>h?l:h:c>h?c:h,_=i.next;for(;_!==e;){if(_.x>=d&&_.x<=u&&_.y>=p&&_.y<=m&&ra(r,l,a,c,s,h,_.x,_.y)&&ni(_.prev,_,_.next)>=0)return!1;_=_.next}return!0}function om(n,e,t,i){let r=n.prev,a=n,s=n.next;if(ni(r,a,s)>=0)return!1;let l=r.x,c=a.x,h=s.x,d=r.y,p=a.y,u=s.y,m=l<c?l<h?l:h:c<h?c:h,_=d<p?d<u?d:u:p<u?p:u,S=l>c?l>h?l:h:c>h?c:h,v=d>p?d>u?d:u:p>u?p:u,E=ah(m,_,e,t,i),b=ah(S,v,e,t,i),x=n.prevZ,I=n.nextZ;for(;x&&x.z>=E&&I&&I.z<=b;){if(x.x>=m&&x.x<=S&&x.y>=_&&x.y<=v&&x!==r&&x!==s&&ra(l,d,c,p,h,u,x.x,x.y)&&ni(x.prev,x,x.next)>=0||(x=x.prevZ,I.x>=m&&I.x<=S&&I.y>=_&&I.y<=v&&I!==r&&I!==s&&ra(l,d,c,p,h,u,I.x,I.y)&&ni(I.prev,I,I.next)>=0))return!1;I=I.nextZ}for(;x&&x.z>=E;){if(x.x>=m&&x.x<=S&&x.y>=_&&x.y<=v&&x!==r&&x!==s&&ra(l,d,c,p,h,u,x.x,x.y)&&ni(x.prev,x,x.next)>=0)return!1;x=x.prevZ}for(;I&&I.z<=b;){if(I.x>=m&&I.x<=S&&I.y>=_&&I.y<=v&&I!==r&&I!==s&&ra(l,d,c,p,h,u,I.x,I.y)&&ni(I.prev,I,I.next)>=0)return!1;I=I.nextZ}return!0}function lm(n,e,t){let i=n;do{let r=i.prev,a=i.next.next;!rl(r,a)&&Mp(r,i,i.next,a)&&xs(r,a)&&xs(a,r)&&(e.push(r.i/t|0),e.push(i.i/t|0),e.push(a.i/t|0),bs(i),bs(i.next),i=n=a),i=i.next}while(i!==n);return Tr(i)}function cm(n,e,t,i,r,a){let s=n;do{let l=s.next.next;for(;l!==s.prev;){if(s.i!==l.i&&fm(s,l)){let c=Sp(s,l);return s=Tr(s,s.next),c=Tr(c,c.next),ys(s,e,t,i,r,a,0),void ys(c,e,t,i,r,a,0)}l=l.next}s=s.next}while(s!==n)}function hm(n,e){return n.x-e.x}function dm(n,e){let t=(function(r,a){let s,l=a,c=-1/0,h=r.x,d=r.y;do{if(d<=l.y&&d>=l.next.y&&l.next.y!==l.y){let v=l.x+(d-l.y)*(l.next.x-l.x)/(l.next.y-l.y);if(v<=h&&v>c&&(c=v,s=l.x<l.next.x?l:l.next,v===h))return s}l=l.next}while(l!==a);if(!s)return null;let p=s,u=s.x,m=s.y,_,S=1/0;l=s;do h>=l.x&&l.x>=u&&h!==l.x&&ra(d<m?h:c,d,u,m,d<m?c:h,d,l.x,l.y)&&(_=Math.abs(d-l.y)/(h-l.x),xs(l,r)&&(_<S||_===S&&(l.x>s.x||l.x===s.x&&um(s,l)))&&(s=l,S=_)),l=l.next;while(l!==p);return s})(n,e);if(!t)return e;let i=Sp(t,n);return Tr(i,i.next),Tr(t,t.next)}function um(n,e){return ni(n.prev,n,e.prev)<0&&ni(e.next,n,n.next)<0}function ah(n,e,t,i,r){return(n=1431655765&((n=858993459&((n=252645135&((n=16711935&((n=(n-t)*r|0)|n<<8))|n<<4))|n<<2))|n<<1))|(e=1431655765&((e=858993459&((e=252645135&((e=16711935&((e=(e-i)*r|0)|e<<8))|e<<4))|e<<2))|e<<1))<<1}function pm(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function ra(n,e,t,i,r,a,s,l){return(r-s)*(e-l)>=(n-s)*(a-l)&&(n-s)*(i-l)>=(t-s)*(e-l)&&(t-s)*(a-l)>=(r-s)*(i-l)}function fm(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!(function(t,i){let r=t;do{if(r.i!==t.i&&r.next.i!==t.i&&r.i!==i.i&&r.next.i!==i.i&&Mp(r,r.next,t,i))return!0;r=r.next}while(r!==t);return!1})(n,e)&&(xs(n,e)&&xs(e,n)&&(function(t,i){let r=t,a=!1,s=(t.x+i.x)/2,l=(t.y+i.y)/2;do r.y>l!=r.next.y>l&&r.next.y!==r.y&&s<(r.next.x-r.x)*(l-r.y)/(r.next.y-r.y)+r.x&&(a=!a),r=r.next;while(r!==t);return a})(n,e)&&(ni(n.prev,n,e.prev)||ni(n,e.prev,e))||rl(n,e)&&ni(n.prev,n,n.next)>0&&ni(e.prev,e,e.next)>0)}function ni(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function rl(n,e){return n.x===e.x&&n.y===e.y}function Mp(n,e,t,i){let r=So(ni(n,e,t)),a=So(ni(n,e,i)),s=So(ni(t,i,n)),l=So(ni(t,i,e));return r!==a&&s!==l||!(r!==0||!Mo(n,t,e))||!(a!==0||!Mo(n,i,e))||!(s!==0||!Mo(t,n,i))||!(l!==0||!Mo(t,e,i))}function Mo(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function So(n){return n>0?1:n<0?-1:0}function xs(n,e){return ni(n.prev,n,n.next)<0?ni(n,e,n.next)>=0&&ni(n,n.prev,e)>=0:ni(n,e,n.prev)<0||ni(n,n.next,e)<0}function Sp(n,e){let t=new sh(n.i,n.x,n.y),i=new sh(e.i,e.x,e.y),r=n.next,a=e.prev;return n.next=e,e.prev=n,t.next=r,r.prev=t,i.next=t,t.prev=i,a.next=i,i.prev=a,i}function ju(n,e,t,i){let r=new sh(n,e,t);return i?(r.next=i.next,r.prev=i,i.next.prev=r,i.next=r):(r.prev=r,r.next=r),r}function bs(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function sh(n,e,t){this.i=n,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}var tr=class n{static area(e){let t=e.length,i=0;for(let r=t-1,a=0;a<t;r=a++)i+=e[r].x*e[a].y-e[a].x*e[r].y;return .5*i}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],r=[],a=[];Yu(e),qu(i,e);let s=e.length;t.forEach(Yu);for(let c=0;c<t.length;c++)r.push(s),s+=t[c].length,qu(i,t[c]);let l=am(i,r);for(let c=0;c<l.length;c+=3)a.push(l.slice(c,c+3));return a}};function Yu(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function qu(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}var oh=class n extends ft{constructor(e=new Qo([new Ne(.5,.5),new Ne(-.5,.5),new Ne(-.5,-.5),new Ne(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,r=[],a=[];for(let l=0,c=e.length;l<c;l++)s(e[l]);function s(l){let c=[],h=t.curveSegments!==void 0?t.curveSegments:12,d=t.steps!==void 0?t.steps:1,p=t.depth!==void 0?t.depth:1,u=t.bevelEnabled===void 0||t.bevelEnabled,m=t.bevelThickness!==void 0?t.bevelThickness:.2,_=t.bevelSize!==void 0?t.bevelSize:m-.1,S=t.bevelOffset!==void 0?t.bevelOffset:0,v=t.bevelSegments!==void 0?t.bevelSegments:3,E=t.extrudePath,b=t.UVGenerator!==void 0?t.UVGenerator:mm,x,I,D,U,k,K=!1;E&&(x=E.getSpacedPoints(d),K=!0,u=!1,I=E.computeFrenetFrames(d,!1),D=new N,U=new N,k=new N),u||(v=0,m=0,_=0,S=0);let Y=l.extractPoints(h),ie=Y.shape,le=Y.holes;if(!tr.isClockWise(ie)){ie=ie.reverse();for(let J=0,ee=le.length;J<ee;J++){let pe=le[J];tr.isClockWise(pe)&&(le[J]=pe.reverse())}}let V=tr.triangulateShape(ie,le),ae=ie;for(let J=0,ee=le.length;J<ee;J++){let pe=le[J];ie=ie.concat(pe)}function de(J,ee,pe){return ee||console.error("THREE.ExtrudeGeometry: vec does not exist"),J.clone().addScaledVector(ee,pe)}let Ce=ie.length,Ge=V.length;function Me(J,ee,pe){let we,be,O,Ie=J.x-ee.x,se=J.y-ee.y,oe=pe.x-J.x,Re=pe.y-J.y,qe=Ie*Ie+se*se,Ze=Ie*Re-se*oe;if(Math.abs(Ze)>Number.EPSILON){let at=Math.sqrt(qe),mt=Math.sqrt(oe*oe+Re*Re),nt=ee.x-se/at,Je=ee.y+Ie/at,gt=((pe.x-Re/mt-nt)*Re-(pe.y+oe/mt-Je)*oe)/(Ie*Re-se*oe);we=nt+Ie*gt-J.x,be=Je+se*gt-J.y;let ai=we*we+be*be;if(ai<=2)return new Ne(we,be);O=Math.sqrt(ai/2)}else{let at=!1;Ie>Number.EPSILON?oe>Number.EPSILON&&(at=!0):Ie<-Number.EPSILON?oe<-Number.EPSILON&&(at=!0):Math.sign(se)===Math.sign(Re)&&(at=!0),at?(we=-se,be=Ie,O=Math.sqrt(qe)):(we=Ie,be=se,O=Math.sqrt(qe/2))}return new Ne(we/O,be/O)}let ye=[];for(let J=0,ee=ae.length,pe=ee-1,we=J+1;J<ee;J++,pe++,we++)pe===ee&&(pe=0),we===ee&&(we=0),ye[J]=Me(ae[J],ae[pe],ae[we]);let Ae=[],ce,ge=ye.concat();for(let J=0,ee=le.length;J<ee;J++){let pe=le[J];ce=[];for(let we=0,be=pe.length,O=be-1,Ie=we+1;we<be;we++,O++,Ie++)O===be&&(O=0),Ie===be&&(Ie=0),ce[we]=Me(pe[we],pe[O],pe[Ie]);Ae.push(ce),ge=ge.concat(ce)}for(let J=0;J<v;J++){let ee=J/v,pe=m*Math.cos(ee*Math.PI/2),we=_*Math.sin(ee*Math.PI/2)+S;for(let be=0,O=ae.length;be<O;be++){let Ie=de(ae[be],ye[be],we);F(Ie.x,Ie.y,-pe)}for(let be=0,O=le.length;be<O;be++){let Ie=le[be];ce=Ae[be];for(let se=0,oe=Ie.length;se<oe;se++){let Re=de(Ie[se],ce[se],we);F(Re.x,Re.y,-pe)}}}let Xe=_+S;for(let J=0;J<Ce;J++){let ee=u?de(ie[J],ge[J],Xe):ie[J];K?(U.copy(I.normals[0]).multiplyScalar(ee.x),D.copy(I.binormals[0]).multiplyScalar(ee.y),k.copy(x[0]).add(U).add(D),F(k.x,k.y,k.z)):F(ee.x,ee.y,0)}for(let J=1;J<=d;J++)for(let ee=0;ee<Ce;ee++){let pe=u?de(ie[ee],ge[ee],Xe):ie[ee];K?(U.copy(I.normals[J]).multiplyScalar(pe.x),D.copy(I.binormals[J]).multiplyScalar(pe.y),k.copy(x[J]).add(U).add(D),F(k.x,k.y,k.z)):F(pe.x,pe.y,p/d*J)}for(let J=v-1;J>=0;J--){let ee=J/v,pe=m*Math.cos(ee*Math.PI/2),we=_*Math.sin(ee*Math.PI/2)+S;for(let be=0,O=ae.length;be<O;be++){let Ie=de(ae[be],ye[be],we);F(Ie.x,Ie.y,p+pe)}for(let be=0,O=le.length;be<O;be++){let Ie=le[be];ce=Ae[be];for(let se=0,oe=Ie.length;se<oe;se++){let Re=de(Ie[se],ce[se],we);K?F(Re.x,Re.y+x[d-1].y,x[d-1].x+pe):F(Re.x,Re.y,p+pe)}}}function z(J,ee){let pe=J.length;for(;--pe>=0;){let we=pe,be=pe-1;be<0&&(be=J.length-1);for(let O=0,Ie=d+2*v;O<Ie;O++){let se=Ce*O,oe=Ce*(O+1);fe(ee+we+se,ee+be+se,ee+be+oe,ee+we+oe)}}}function F(J,ee,pe){c.push(J),c.push(ee),c.push(pe)}function Z(J,ee,pe){q(J),q(ee),q(pe);let we=r.length/3,be=b.generateTopUV(i,r,we-3,we-2,we-1);ve(be[0]),ve(be[1]),ve(be[2])}function fe(J,ee,pe,we){q(J),q(ee),q(we),q(ee),q(pe),q(we);let be=r.length/3,O=b.generateSideWallUV(i,r,be-6,be-3,be-2,be-1);ve(O[0]),ve(O[1]),ve(O[3]),ve(O[1]),ve(O[2]),ve(O[3])}function q(J){r.push(c[3*J+0]),r.push(c[3*J+1]),r.push(c[3*J+2])}function ve(J){a.push(J.x),a.push(J.y)}(function(){let J=r.length/3;if(u){let ee=0,pe=Ce*ee;for(let we=0;we<Ge;we++){let be=V[we];Z(be[2]+pe,be[1]+pe,be[0]+pe)}ee=d+2*v,pe=Ce*ee;for(let we=0;we<Ge;we++){let be=V[we];Z(be[0]+pe,be[1]+pe,be[2]+pe)}}else{for(let ee=0;ee<Ge;ee++){let pe=V[ee];Z(pe[2],pe[1],pe[0])}for(let ee=0;ee<Ge;ee++){let pe=V[ee];Z(pe[0]+Ce*d,pe[1]+Ce*d,pe[2]+Ce*d)}}i.addGroup(J,r.length/3-J,0)})(),(function(){let J=r.length/3,ee=0;z(ae,ee),ee+=ae.length;for(let pe=0,we=le.length;pe<we;pe++){let be=le[pe];z(be,ee),ee+=be.length}i.addGroup(J,r.length/3-J,1)})()}this.setAttribute("position",new dt(r,3)),this.setAttribute("uv",new dt(a,2)),this.computeVertexNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return(function(t,i,r){if(r.shapes=[],Array.isArray(t))for(let a=0,s=t.length;a<s;a++){let l=t[a];r.shapes.push(l.uuid)}else r.shapes.push(t.uuid);return r.options=Object.assign({},i),i.extrudePath!==void 0&&(r.options.extrudePath=i.extrudePath.toJSON()),r})(this.parameters.shapes,this.parameters.options,e)}static fromJSON(e,t){let i=[];for(let a=0,s=e.shapes.length;a<s;a++){let l=t[e.shapes[a]];i.push(l)}let r=e.options.extrudePath;return r!==void 0&&(e.options.extrudePath=new Zo[r.type]().fromJSON(r)),new n(i,e.options)}},mm={generateTopUV:function(n,e,t,i,r){let a=e[3*t],s=e[3*t+1],l=e[3*i],c=e[3*i+1],h=e[3*r],d=e[3*r+1];return[new Ne(a,s),new Ne(l,c),new Ne(h,d)]},generateSideWallUV:function(n,e,t,i,r,a){let s=e[3*t],l=e[3*t+1],c=e[3*t+2],h=e[3*i],d=e[3*i+1],p=e[3*i+2],u=e[3*r],m=e[3*r+1],_=e[3*r+2],S=e[3*a],v=e[3*a+1],E=e[3*a+2];return Math.abs(l-d)<Math.abs(s-h)?[new Ne(s,1-c),new Ne(h,1-p),new Ne(u,1-_),new Ne(S,1-E)]:[new Ne(l,1-c),new Ne(d,1-p),new Ne(m,1-_),new Ne(v,1-E)]}},_s=class n extends wr{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2;super([-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},lh=class n extends wr{constructor(e=1,t=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},_a=class n extends ft{constructor(e=.5,t=1,i=32,r=1,a=0,s=2*Math.PI){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:r,thetaStart:a,thetaLength:s},i=Math.max(3,i);let l=[],c=[],h=[],d=[],p=e,u=(t-e)/(r=Math.max(1,r)),m=new N,_=new Ne;for(let S=0;S<=r;S++){for(let v=0;v<=i;v++){let E=a+v/i*s;m.x=p*Math.cos(E),m.y=p*Math.sin(E),c.push(m.x,m.y,m.z),h.push(0,0,1),_.x=(m.x/t+1)/2,_.y=(m.y/t+1)/2,d.push(_.x,_.y)}p+=u}for(let S=0;S<r;S++){let v=S*(i+1);for(let E=0;E<i;E++){let b=E+v,x=b,I=b+i+1,D=b+i+2,U=b+1;l.push(x,I,U),l.push(I,D,U)}}this.setIndex(l),this.setAttribute("position",new dt(c,3)),this.setAttribute("normal",new dt(h,3)),this.setAttribute("uv",new dt(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},ch=class n extends ft{constructor(e=new Qo([new Ne(0,.5),new Ne(-.5,-.5),new Ne(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let i=[],r=[],a=[],s=[],l=0,c=0;if(Array.isArray(e)===!1)h(e);else for(let d=0;d<e.length;d++)h(e[d]),this.addGroup(l,c,d),l+=c,c=0;function h(d){let p=r.length/3,u=d.extractPoints(t),m=u.shape,_=u.holes;tr.isClockWise(m)===!1&&(m=m.reverse());for(let v=0,E=_.length;v<E;v++){let b=_[v];tr.isClockWise(b)===!0&&(_[v]=b.reverse())}let S=tr.triangulateShape(m,_);for(let v=0,E=_.length;v<E;v++){let b=_[v];m=m.concat(b)}for(let v=0,E=m.length;v<E;v++){let b=m[v];r.push(b.x,b.y,0),a.push(0,0,1),s.push(b.x,b.y)}for(let v=0,E=S.length;v<E;v++){let b=S[v],x=b[0]+p,I=b[1]+p,D=b[2]+p;i.push(x,I,D),c+=3}}this.setIndex(i),this.setAttribute("position",new dt(r,3)),this.setAttribute("normal",new dt(a,3)),this.setAttribute("uv",new dt(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return(function(t,i){if(i.shapes=[],Array.isArray(t))for(let r=0,a=t.length;r<a;r++){let s=t[r];i.shapes.push(s.uuid)}else i.shapes.push(t.uuid);return i})(this.parameters.shapes,e)}static fromJSON(e,t){let i=[];for(let r=0,a=e.shapes.length;r<a;r++){let s=t[e.shapes[r]];i.push(s)}return new n(i,e.curveSegments)}},hh=class n extends ft{constructor(e=1,t=32,i=16,r=0,a=2*Math.PI,s=0,l=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:r,phiLength:a,thetaStart:s,thetaLength:l},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let c=Math.min(s+l,Math.PI),h=0,d=[],p=new N,u=new N,m=[],_=[],S=[],v=[];for(let E=0;E<=i;E++){let b=[],x=E/i,I=0;E===0&&s===0?I=.5/t:E===i&&c===Math.PI&&(I=-.5/t);for(let D=0;D<=t;D++){let U=D/t;p.x=-e*Math.cos(r+U*a)*Math.sin(s+x*l),p.y=e*Math.cos(s+x*l),p.z=e*Math.sin(r+U*a)*Math.sin(s+x*l),_.push(p.x,p.y,p.z),u.copy(p).normalize(),S.push(u.x,u.y,u.z),v.push(U+I,1-x),b.push(h++)}d.push(b)}for(let E=0;E<i;E++)for(let b=0;b<t;b++){let x=d[E][b+1],I=d[E][b],D=d[E+1][b],U=d[E+1][b+1];(E!==0||s>0)&&m.push(x,I,U),(E!==i-1||c<Math.PI)&&m.push(I,D,U)}this.setIndex(m),this.setAttribute("position",new dt(_,3)),this.setAttribute("normal",new dt(S,3)),this.setAttribute("uv",new dt(v,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},dh=class n extends wr{constructor(e=1,t=0){super([1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],[2,1,0,0,3,2,1,3,0,2,3,1],e,t),this.type="TetrahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},uh=class n extends ft{constructor(e=1,t=.4,i=12,r=48,a=2*Math.PI){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:r,arc:a},i=Math.floor(i),r=Math.floor(r);let s=[],l=[],c=[],h=[],d=new N,p=new N,u=new N;for(let m=0;m<=i;m++)for(let _=0;_<=r;_++){let S=_/r*a,v=m/i*Math.PI*2;p.x=(e+t*Math.cos(v))*Math.cos(S),p.y=(e+t*Math.cos(v))*Math.sin(S),p.z=t*Math.sin(v),l.push(p.x,p.y,p.z),d.x=e*Math.cos(S),d.y=e*Math.sin(S),u.subVectors(p,d).normalize(),c.push(u.x,u.y,u.z),h.push(_/r),h.push(m/i)}for(let m=1;m<=i;m++)for(let _=1;_<=r;_++){let S=(r+1)*m+_-1,v=(r+1)*(m-1)+_-1,E=(r+1)*(m-1)+_,b=(r+1)*m+_;s.push(S,v,b),s.push(v,E,b)}this.setIndex(s),this.setAttribute("position",new dt(l,3)),this.setAttribute("normal",new dt(c,3)),this.setAttribute("uv",new dt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}},ph=class n extends ft{constructor(e=1,t=.4,i=64,r=8,a=2,s=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:e,tube:t,tubularSegments:i,radialSegments:r,p:a,q:s},i=Math.floor(i),r=Math.floor(r);let l=[],c=[],h=[],d=[],p=new N,u=new N,m=new N,_=new N,S=new N,v=new N,E=new N;for(let x=0;x<=i;++x){let I=x/i*a*Math.PI*2;b(I,a,s,e,m),b(I+.01,a,s,e,_),v.subVectors(_,m),E.addVectors(_,m),S.crossVectors(v,E),E.crossVectors(S,v),S.normalize(),E.normalize();for(let D=0;D<=r;++D){let U=D/r*Math.PI*2,k=-t*Math.cos(U),K=t*Math.sin(U);p.x=m.x+(k*E.x+K*S.x),p.y=m.y+(k*E.y+K*S.y),p.z=m.z+(k*E.z+K*S.z),c.push(p.x,p.y,p.z),u.subVectors(p,m).normalize(),h.push(u.x,u.y,u.z),d.push(x/i),d.push(D/r)}}for(let x=1;x<=i;x++)for(let I=1;I<=r;I++){let D=(r+1)*(x-1)+(I-1),U=(r+1)*x+(I-1),k=(r+1)*x+I,K=(r+1)*(x-1)+I;l.push(D,U,K),l.push(U,k,K)}function b(x,I,D,U,k){let K=Math.cos(x),Y=Math.sin(x),ie=D/I*x,le=Math.cos(ie);k.x=U*(2+le)*.5*K,k.y=U*(2+le)*Y*.5,k.z=U*Math.sin(ie)*.5}this.setIndex(l),this.setAttribute("position",new dt(c,3)),this.setAttribute("normal",new dt(h,3)),this.setAttribute("uv",new dt(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.tubularSegments,e.radialSegments,e.p,e.q)}},Ma=class n extends ft{constructor(e=new Yo(new N(-1,-1,0),new N(-1,1,0),new N(1,1,0)),t=64,i=1,r=8,a=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:r,closed:a};let s=e.computeFrenetFrames(t,a);this.tangents=s.tangents,this.normals=s.normals,this.binormals=s.binormals;let l=new N,c=new N,h=new Ne,d=new N,p=[],u=[],m=[],_=[];function S(v){d=e.getPointAt(v/t,d);let E=s.normals[v],b=s.binormals[v];for(let x=0;x<=r;x++){let I=x/r*Math.PI*2,D=Math.sin(I),U=-Math.cos(I);c.x=U*E.x+D*b.x,c.y=U*E.y+D*b.y,c.z=U*E.z+D*b.z,c.normalize(),u.push(c.x,c.y,c.z),l.x=d.x+i*c.x,l.y=d.y+i*c.y,l.z=d.z+i*c.z,p.push(l.x,l.y,l.z)}}(function(){for(let v=0;v<t;v++)S(v);S(a===!1?t:0),(function(){for(let v=0;v<=t;v++)for(let E=0;E<=r;E++)h.x=v/t,h.y=E/r,m.push(h.x,h.y)})(),(function(){for(let v=1;v<=t;v++)for(let E=1;E<=r;E++){let b=(r+1)*(v-1)+(E-1),x=(r+1)*v+(E-1),I=(r+1)*v+E,D=(r+1)*(v-1)+E;_.push(b,x,D),_.push(x,I,D)}})()})(),this.setIndex(_),this.setAttribute("position",new dt(p,3)),this.setAttribute("normal",new dt(u,3)),this.setAttribute("uv",new dt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new n(new Zo[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}},fh=class extends ft{constructor(e=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:e},e!==null){let t=[],i=new Set,r=new N,a=new N;if(e.index!==null){let s=e.attributes.position,l=e.index,c=e.groups;c.length===0&&(c=[{start:0,count:l.count,materialIndex:0}]);for(let h=0,d=c.length;h<d;++h){let p=c[h],u=p.start;for(let m=u,_=u+p.count;m<_;m+=3)for(let S=0;S<3;S++){let v=l.getX(m+S),E=l.getX(m+(S+1)%3);r.fromBufferAttribute(s,v),a.fromBufferAttribute(s,E),Zu(r,a,i)===!0&&(t.push(r.x,r.y,r.z),t.push(a.x,a.y,a.z))}}}else{let s=e.attributes.position;for(let l=0,c=s.count/3;l<c;l++)for(let h=0;h<3;h++){let d=3*l+h,p=3*l+(h+1)%3;r.fromBufferAttribute(s,d),a.fromBufferAttribute(s,p),Zu(r,a,i)===!0&&(t.push(r.x,r.y,r.z),t.push(a.x,a.y,a.z))}}this.setAttribute("position",new dt(t,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};function Zu(n,e,t){let i=`${n.x},${n.y},${n.z}-${e.x},${e.y},${e.z}`,r=`${e.x},${e.y},${e.z}-${n.x},${n.y},${n.z}`;return t.has(i)!==!0&&t.has(r)!==!0&&(t.add(i),t.add(r),!0)}var wg=Object.freeze({__proto__:null,BoxGeometry:ji,CapsuleGeometry:eh,CircleGeometry:th,ConeGeometry:ih,CylinderGeometry:Ko,DodecahedronGeometry:nh,EdgesGeometry:rh,ExtrudeGeometry:oh,IcosahedronGeometry:_s,LatheGeometry:Jo,OctahedronGeometry:lh,PlaneGeometry:Ri,PolyhedronGeometry:wr,RingGeometry:_a,ShapeGeometry:ch,SphereGeometry:hh,TetrahedronGeometry:dh,TorusGeometry:uh,TorusKnotGeometry:ph,TubeGeometry:Ma,WireframeGeometry:fh});var zn=class extends _n{constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new je(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new je(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new Ne(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};function Eo(n,e,t){return!n||!t&&n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function gm(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var Sa=class{constructor(e,t,i,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,r=t[i],a=t[i-1];t:{e:{let s;i:{n:if(!(e<r)){for(let l=i+2;;){if(r===void 0){if(e<a)break n;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===l)break;if(a=r,r=t[++i],e<r)break e}s=t.length;break i}if(e>=a)break t;{let l=t[1];e<l&&(i=2,a=l);for(let c=i-2;;){if(a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(r=a,a=t[--i-1],e>=a)break e}s=i,i=0}}for(;i<s;){let l=i+s>>>1;e<t[l]?s=l:i=l+1}if(r=t[i],a=t[i-1],a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,a,r)}return this.interpolate_(i,a,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,r=this.valueSize,a=e*r;for(let s=0;s!==r;++s)t[s]=i[a+s];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},mh=class extends Sa{constructor(e,t,i,r){super(e,t,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Xd,endingEnd:Xd}}intervalChanged_(e,t,i){let r=this.parameterPositions,a=e-2,s=e+1,l=r[a],c=r[s];if(l===void 0)switch(this.getSettings_().endingStart){case jd:a=e,l=2*t-i;break;case Yd:a=r.length-2,l=t+r[a]-r[a+1];break;default:a=e,l=i}if(c===void 0)switch(this.getSettings_().endingEnd){case jd:s=e,c=2*i-t;break;case Yd:s=1,c=i+r[1]-r[0];break;default:s=e-1,c=t}let h=.5*(i-t),d=this.valueSize;this._weightPrev=h/(t-l),this._weightNext=h/(c-i),this._offsetPrev=a*d,this._offsetNext=s*d}interpolate_(e,t,i,r){let a=this.resultBuffer,s=this.sampleValues,l=this.valueSize,c=e*l,h=c-l,d=this._offsetPrev,p=this._offsetNext,u=this._weightPrev,m=this._weightNext,_=(i-t)/(r-t),S=_*_,v=S*_,E=-u*v+2*u*S-u*_,b=(1+u)*v+(-1.5-2*u)*S+(-.5+u)*_+1,x=(-1-m)*v+(1.5+m)*S+.5*_,I=m*v-m*S;for(let D=0;D!==l;++D)a[D]=E*s[d+D]+b*s[h+D]+x*s[c+D]+I*s[p+D];return a}},gh=class extends Sa{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let a=this.resultBuffer,s=this.sampleValues,l=this.valueSize,c=e*l,h=c-l,d=(i-t)/(r-t),p=1-d;for(let u=0;u!==l;++u)a[u]=s[h+u]*p+s[c+u]*d;return a}},vh=class extends Sa{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e){return this.copySampleValue_(e-1)}},on=class{constructor(e,t,i,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Eo(t,this.TimeBufferType),this.values=Eo(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Eo(e.times,Array),values:Eo(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(i.interpolation=r)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new vh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new gh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new mh(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case wo:t=this.InterpolantFactoryMethodDiscrete;break;case To:t=this.InterpolantFactoryMethodLinear;break;case Xl:t=this.InterpolantFactoryMethodSmooth}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0){if(e===this.DefaultInterpolation)throw new Error(i);this.setInterpolation(this.DefaultInterpolation)}return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return wo;case this.InterpolantFactoryMethodLinear:return To;case this.InterpolantFactoryMethodSmooth:return Xl}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]*=e}return this}trim(e,t){let i=this.times,r=i.length,a=0,s=r-1;for(;a!==r&&i[a]<e;)++a;for(;s!==-1&&i[s]>t;)--s;if(++s,a!==0||s!==r){a>=s&&(s=Math.max(s,1),a=s-1);let l=this.getValueSize();this.times=i.slice(a,s),this.values=this.values.slice(a*l,s*l)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!=0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,r=this.values,a=i.length;a===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let s=null;for(let l=0;l!==a;l++){let c=i[l];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,l,c),e=!1;break}if(s!==null&&s>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,l,c,s),e=!1;break}s=c}if(r!==void 0&&gm(r))for(let l=0,c=r.length;l!==c;++l){let h=r[l];if(isNaN(h)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,l,h),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===Xl,a=e.length-1,s=1;for(let l=1;l<a;++l){let c=!1,h=e[l];if(h!==e[l+1]&&(l!==1||h!==e[0]))if(r)c=!0;else{let d=l*i,p=d-i,u=d+i;for(let m=0;m!==i;++m){let _=t[d+m];if(_!==t[p+m]||_!==t[u+m]){c=!0;break}}}if(c){if(l!==s){e[s]=e[l];let d=l*i,p=s*i;for(let u=0;u!==i;++u)t[p+u]=t[d+u]}++s}}if(a>0){e[s]=e[a];for(let l=a*i,c=s*i,h=0;h!==i;++h)t[c+h]=t[l+h];++s}return s!==e.length?(this.times=e.slice(0,s),this.values=t.slice(0,s*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=new this.constructor(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}};on.prototype.TimeBufferType=Float32Array,on.prototype.ValueBufferType=Float32Array,on.prototype.DefaultInterpolation=To;var yr=class extends on{};yr.prototype.ValueTypeName="bool",yr.prototype.ValueBufferType=Array,yr.prototype.DefaultInterpolation=wo,yr.prototype.InterpolantFactoryMethodLinear=void 0,yr.prototype.InterpolantFactoryMethodSmooth=void 0;var yh=class extends on{};yh.prototype.ValueTypeName="color";var xh=class extends on{};xh.prototype.ValueTypeName="number";var bh=class extends Sa{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let a=this.resultBuffer,s=this.sampleValues,l=this.valueSize,c=(i-t)/(r-t),h=e*l;for(let d=h+l;h!==d;h+=4)Xi.slerpFlat(a,0,s,h-l,s,h,c);return a}},hs=class extends on{InterpolantFactoryMethodLinear(e){return new bh(this.times,this.values,this.getValueSize(),e)}};hs.prototype.ValueTypeName="quaternion",hs.prototype.DefaultInterpolation=To,hs.prototype.InterpolantFactoryMethodSmooth=void 0;var xr=class extends on{};xr.prototype.ValueTypeName="string",xr.prototype.ValueBufferType=Array,xr.prototype.DefaultInterpolation=wo,xr.prototype.InterpolantFactoryMethodLinear=void 0,xr.prototype.InterpolantFactoryMethodSmooth=void 0;var _h=class extends on{};_h.prototype.ValueTypeName="vector";var Mh=class{constructor(e,t,i){let r=this,a,s=!1,l=0,c=0,h=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.itemStart=function(d){c++,s===!1&&r.onStart!==void 0&&r.onStart(d,l,c),s=!0},this.itemEnd=function(d){l++,r.onProgress!==void 0&&r.onProgress(d,l,c),l===c&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(d){r.onError!==void 0&&r.onError(d)},this.resolveURL=function(d){return a?a(d):d},this.setURLModifier=function(d){return a=d,this},this.addHandler=function(d,p){return h.push(d,p),this},this.removeHandler=function(d){let p=h.indexOf(d);return p!==-1&&h.splice(p,2),this},this.getHandler=function(d){for(let p=0,u=h.length;p<u;p+=2){let m=h[p],_=h[p+1];if(m.global&&(m.lastIndex=0),m.test(d))return _}return null}}},vm=new Mh,Sh=class{constructor(e){this.manager=e!==void 0?e:vm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise((function(r,a){i.load(e,r,t,a)}))}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};Sh.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ea=class extends si{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new je(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),t}};var bc=new At,Ju=new N,Ku=new N,Ms=class{constructor(e){this.camera=e,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ne(512,512),this.map=null,this.mapPass=null,this.matrix=new At,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new va,this._frameExtents=new Ne(1,1),this._viewportCount=1,this._viewports=[new zt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;Ju.setFromMatrixPosition(e.matrixWorld),t.position.copy(Ju),Ku.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Ku),t.updateMatrixWorld(),bc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(bc),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(bc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),this.mapSize.x===512&&this.mapSize.y===512||(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Eh=class extends Ms{constructor(){super(new Ei(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){let t=this.camera,i=2*pa*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height,a=e.distance||t.far;i===t.fov&&r===t.aspect&&a===t.far||(t.fov=i,t.aspect=r,t.far=a,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},Ss=class extends Ea{constructor(e,t,i=0,r=Math.PI/3,a=0,s=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(si.DEFAULT_UP),this.updateMatrix(),this.target=new si,this.distance=i,this.angle=r,this.penumbra=a,this.decay=s,this.map=null,this.shadow=new Eh}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},Qu=new At,rs=new N,_c=new N,wh=class extends Ms{constructor(){super(new Ei(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Ne(4,2),this._viewportCount=6,this._viewports=[new zt(2,1,1,1),new zt(0,1,1,1),new zt(3,1,1,1),new zt(1,1,1,1),new zt(3,0,1,1),new zt(1,0,1,1)],this._cubeDirections=[new N(1,0,0),new N(-1,0,0),new N(0,0,1),new N(0,0,-1),new N(0,1,0),new N(0,-1,0)],this._cubeUps=[new N(0,1,0),new N(0,1,0),new N(0,1,0),new N(0,1,0),new N(0,0,1),new N(0,0,-1)]}updateMatrices(e,t=0){let i=this.camera,r=this.matrix,a=e.distance||i.far;a!==i.far&&(i.far=a,i.updateProjectionMatrix()),rs.setFromMatrixPosition(e.matrixWorld),i.position.copy(rs),_c.copy(i.position),_c.add(this._cubeDirections[t]),i.up.copy(this._cubeUps[t]),i.lookAt(_c),i.updateMatrixWorld(),r.makeTranslation(-rs.x,-rs.y,-rs.z),Qu.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Qu)}},ar=class extends Ea{constructor(e,t,i=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=r,this.shadow=new wh}get power(){return 4*this.intensity*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Th=class extends Ms{constructor(){super(new ya(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},$o=class extends Ea{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(si.DEFAULT_UP),this.updateMatrix(),this.target=new si,this.shadow=new Th}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},el=class extends Ea{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}};var Tg=new At,Ag=new At,Rg=new At;var wa=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=$u(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=$u();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}};function $u(){return(typeof performance>"u"?Date:performance).now()}var Cg=new N,Pg=new Xi,Lg=new N,Ig=new N;var Ug=new N,Dg=new Xi,Og=new N,Ng=new N;var Ih="\\[\\]\\.:\\/",ym=new RegExp("["+Ih+"]","g"),Mc="[^"+Ih+"]",xm="[^"+Ih.replace("\\.","")+"]",bm=new RegExp("^"+/((?:WC+[\/:])*)/.source.replace("WC",Mc)+/(WCOD+)?/.source.replace("WCOD",xm)+/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Mc)+/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Mc)+"$"),_m=["material","materials","bones","map"],ti=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(ym,"")}static parseTrackName(e){let t=bm.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=i.nodeName&&i.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let a=i.nodeName.substring(r+1);_m.indexOf(a)!==-1&&(i.nodeName=i.nodeName.substring(0,r),i.objectName=a)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(a){for(let s=0;s<a.length;s++){let l=a[s];if(l.name===t||l.uuid===t)return l;let c=i(l.children);if(c)return c}return null},r=i(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let r=0,a=i.length;r!==a;++r)e[t++]=i[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let r=0,a=i.length;r!==a;++r)i[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,a=i.length;r!==a;++r)i[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,a=i.length;r!==a;++r)i[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,r=t.propertyName,a=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e)return void console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");if(i){let h=t.objectIndex;switch(i){case"materials":if(!e.material)return void console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.materials)return void console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);e=e.material.materials;break;case"bones":if(!e.skeleton)return void console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);e=e.skeleton.bones;for(let d=0;d<e.length;d++)if(e[d].name===h){h=d;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material)return void console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.map)return void console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);e=e.material.map;break;default:if(e[i]===void 0)return void console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);e=e[i]}if(h!==void 0){if(e[h]===void 0)return void console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);e=e[h]}}let s=e[r];if(s===void 0){let h=t.nodeName;return void console.error("THREE.PropertyBinding: Trying to update property for track: "+h+"."+r+" but it wasn't found.",e)}let l=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?l=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(l=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry)return void console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);if(!e.geometry.morphAttributes)return void console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);e.morphTargetDictionary[a]!==void 0&&(a=e.morphTargetDictionary[a])}c=this.BindingType.ArrayElement,this.resolvedProperty=s,this.propertyIndex=a}else s.fromArray!==void 0&&s.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=s):Array.isArray(s)?(c=this.BindingType.EntireArray,this.resolvedProperty=s):this.propertyName=r;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][l]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ti.Composite=class{constructor(n,e,t){let i=t||ti.parseTrackName(e);this._targetGroup=n,this._bindings=n.subscribe_(e,i)}getValue(n,e){this.bind();let t=this._targetGroup.nCachedObjects_,i=this._bindings[t];i!==void 0&&i.getValue(n,e)}setValue(n,e){let t=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=t.length;i!==r;++i)t[i].setValue(n,e)}bind(){let n=this._bindings;for(let e=this._targetGroup.nCachedObjects_,t=n.length;e!==t;++e)n[e].bind()}unbind(){let n=this._bindings;for(let e=this._targetGroup.nCachedObjects_,t=n.length;e!==t;++e)n[e].unbind()}},ti.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},ti.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},ti.prototype.GetterByBindingType=[ti.prototype._getValue_direct,ti.prototype._getValue_array,ti.prototype._getValue_arrayElement,ti.prototype._getValue_toArray],ti.prototype.SetterByBindingTypeAndVersioning=[[ti.prototype._setValue_direct,ti.prototype._setValue_direct_setNeedsUpdate,ti.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ti.prototype._setValue_array,ti.prototype._setValue_array_setNeedsUpdate,ti.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ti.prototype._setValue_arrayElement,ti.prototype._setValue_arrayElement_setNeedsUpdate,ti.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ti.prototype._setValue_fromArray,ti.prototype._setValue_fromArray_setNeedsUpdate,ti.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Bg=new Float32Array(1);var Fg=new Ne;var Hg=new N,zg=new N;var kg=new N;var Gg=new N,Vg=new At,Wg=new At;var Xg=new N,jg=new je,Yg=new je;var qg=new N,Zg=new N,Jg=new N;var Kg=new N,Qg=new us;var $g=new cn;var e1=new N;typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"160"}})),typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="160");var $=null,al=["// noel.js - a wish for you","const tree = new Pine();","","const gift = Box.open();","const light = gift.spiral(4.25);","","const halo = light.burst();","await halo.rings();","","const dust = halo.scatter();","await tree.fill(dust);"],ct={codeEnd:4.35,lidStart:.55,lidEnd:.95,flash:.72,flashEnd:1.1,climbStart:.98,climbEnd:4.48,bloomStart:4.34,bloomEnd:5.42,roseOut:5.26,cloudFull:6.36,skelStart:6.1,skelEnd:6.8,fillStart:6.4,fillEnd:9.25,ribbonFillStart:7.08,ribbonFillEnd:9.12,revealStart:9.72,revealEnd:11.48,total:11.56},Rt=Math.PI*2,wp=4.25,ri=(n,e,t)=>n<e?e:n>t?t:n,Ht=(n,e,t)=>{let i=ri((t-n)/(e-n),0,1);return i*i*(3-2*i)},Dh=n=>1-Math.pow(1-n,3),Sm=n=>n<.5?4*n*n*n:1-Math.pow(-2*n+2,3)/2,Bt=(n,e)=>n+Math.random()*(e-n),ws=(n,e,t)=>n+(e-n)*t,Ca=n=>"rgb("+(n[0]|0)+","+(n[1]|0)+","+(n[2]|0)+")";function sl(n,e,t,i,r,a){a=Math.min(a,i/2,r/2),n.beginPath(),n.moveTo(e+a,t),n.arcTo(e+i,t,e+i,t+r,a),n.arcTo(e+i,t+r,e,t+r,a),n.arcTo(e,t+r,e,t,a),n.arcTo(e,t,e+i,t,a),n.closePath()}function Em(){let n=document.createElement("canvas");n.width=n.height=64;let e=n.getContext("2d"),t=e.createRadialGradient(32,32,0,32,32,32);return t.addColorStop(0,"rgba(255,255,255,1)"),t.addColorStop(.18,"rgba(255,240,214,0.92)"),t.addColorStop(.48,"rgba(255,204,138,0.30)"),t.addColorStop(1,"rgba(255,190,112,0)"),e.fillStyle=t,e.fillRect(0,0,64,64),n}function wm(){if(!$||!$.ctx)return;let n=$.ctx,e=[$.lightSprite,$.cloudTex,$.redBauble,$.goldBauble,$.snowSprite];n.save(),n.setTransform(1,0,0,1,0,0),n.globalCompositeOperation="source-over",n.globalAlpha=1;for(let t=0;t<e.length;t++){let i=e[t];i&&n.drawImage(i,0,0,i.width||64,i.height||64)}n.globalCompositeOperation="lighter",n.globalAlpha=.6,$.lightSprite&&n.drawImage($.lightSprite,4,4,16,16),$.cloudTex&&n.drawImage($.cloudTex,2,2,96,96),$.redBauble&&n.drawImage($.redBauble,8,8,24,24),$.goldBauble&&n.drawImage($.goldBauble,34,8,24,24),$.snowSprite&&n.drawImage($.snowSprite,60,8,20,20),$.giftSprites&&(n.drawImage($.giftSprites.front,86,8,32,24),n.drawImage($.giftSprites.lid,122,8,32,24),n.drawImage($.giftSprites.light,158,8,32,32)),n.globalAlpha=1,n.lineCap="round",n.lineJoin="round";for(let t of[17.5,9.5,7.3,4.55,.95])n.lineWidth=t,n.strokeStyle="rgba(255,214,234,0.9)",n.beginPath(),n.moveTo(4,4),n.quadraticCurveTo(16,10,34,6),n.stroke();n.fillStyle="rgba(255,230,244,0.9)",n.fillRect(10,10,7,7),n.beginPath(),n.arc(22,14,3,0,Rt),n.fill(),n.restore(),n.setTransform(1,0,0,1,0,0),n.clearRect(0,0,$.canvas.width,$.canvas.height)}function Ep(n,e,t){let i=document.createElement("canvas");i.width=i.height=64;let r=i.getContext("2d"),a=r.createRadialGradient(23,20,1,32,34,31);return a.addColorStop(0,t),a.addColorStop(.22,n),a.addColorStop(.72,e),a.addColorStop(1,"rgba(28,2,8,0.95)"),r.fillStyle=a,r.beginPath(),r.arc(32,32,29,0,Rt),r.fill(),r.fillStyle="rgba(255,246,224,0.78)",r.beginPath(),r.ellipse(23,19,6.5,4.2,-.55,0,Rt),r.fill(),r.strokeStyle="rgba(255,218,152,0.82)",r.lineWidth=3.2,r.beginPath(),r.moveTo(26,7),r.lineTo(38,7),r.stroke(),i}function Tm(){let n=document.createElement("canvas");n.width=n.height=64;let e=n.getContext("2d");e.translate(32,32),e.strokeStyle="rgba(255,250,246,0.96)",e.lineCap="round",e.lineWidth=2.5;let t=e.createRadialGradient(0,0,0,0,0,26);t.addColorStop(0,"rgba(255,244,232,0.55)"),t.addColorStop(1,"rgba(255,226,214,0)"),e.fillStyle=t,e.beginPath(),e.arc(0,0,26,0,Rt),e.fill();for(let i=0;i<6;i++)e.save(),e.rotate(i*Math.PI/3),e.beginPath(),e.moveTo(0,0),e.lineTo(0,-24),e.moveTo(0,-14),e.lineTo(-6,-19),e.moveTo(0,-14),e.lineTo(6,-19),e.stroke(),e.restore();return e.fillStyle="#fffaf2",e.beginPath(),e.arc(0,0,3.4,0,Rt),e.fill(),n}function Am(n){let a=document.createElement("canvas");a.width=a.height=1024;let s=a.getContext("2d");s.translate(512,512),s.globalCompositeOperation="lighter",s.filter="blur(18px)";let l=n?28:44;for(let p=0;p<l;p++){let u=Math.random()*Rt,m=Math.sqrt(Math.random())*501.76*.68,_=Math.cos(u)*m,S=Math.sin(u)*m*.74,v=501.76*Bt(.15,.31),E=s.createRadialGradient(_,S,0,_,S,v),b=Math.random(),x=b<.4?"255,174,214":b<.7?"255,208,232":b<.88?"240,164,226":"255,232,226";E.addColorStop(0,"rgba("+x+","+Bt(.12,.25).toFixed(3)+")"),E.addColorStop(.42,"rgba("+x+","+Bt(.06,.13).toFixed(3)+")"),E.addColorStop(1,"rgba("+x+",0)"),s.fillStyle=E,s.beginPath(),s.arc(_,S,v,0,Rt),s.fill()}s.filter="blur(10px)";for(let p=0;p<(n?12:20);p++){let u=-.2+Math.random()*(Math.PI+.4),m=501.76*Bt(.18,.6),_=Math.cos(u)*m,S=Math.sin(u)*m*.68,v=501.76*Bt(.055,.13),E=s.createRadialGradient(_,S,0,_,S,v);E.addColorStop(0,"rgba(255,235,246,"+Bt(.18,.32).toFixed(3)+")"),E.addColorStop(.52,"rgba(255,198,228,0.09)"),E.addColorStop(1,"rgba(255,178,216,0)"),s.fillStyle=E,s.beginPath(),s.arc(_,S,v,0,Rt),s.fill()}s.filter="none";let c=n?11e3:24e3;for(let p=0;p<c;p++){let u=Math.pow(Math.random(),.62),m=Math.random()*Rt,_=501.76*u,S=Math.cos(m)*_,v=Math.sin(m)*_,E=.55+.45*Math.pow(.5+.5*Math.sin(m*3+u*10),2),b=ri(1.05-u*.88,.12,1)*E,x=Math.random(),I=x<.56?"255,186,218":x<.8?"255,228,240":x<.93?"226,168,226":"255,236,206";s.fillStyle="rgba("+I+","+(Bt(.06,.28)*b).toFixed(3)+")";let D=Bt(.55,1.55);s.beginPath(),s.arc(S,v,D,0,Rt),s.fill()}for(let p=0;p<(n?180:320);p++){let u=Math.pow(Math.random(),.72)*.88,m=Math.random()*Rt,_=Math.cos(m)*501.76*u,S=Math.sin(m)*501.76*u,v=Bt(.8,2),E=s.createRadialGradient(_,S,0,_,S,v*3.2);E.addColorStop(0,"rgba(255,244,250,"+Bt(.55,.9).toFixed(2)+")"),E.addColorStop(.35,"rgba(255,206,234,"+Bt(.18,.32).toFixed(2)+")"),E.addColorStop(1,"rgba(255,170,214,0)"),s.fillStyle=E,s.beginPath(),s.arc(_,S,v*3.2,0,Rt),s.fill()}let h=s.createRadialGradient(0,0,501.76*.08,0,0,501.76*.82);h.addColorStop(0,"rgba(255,196,226,0.08)"),h.addColorStop(.54,"rgba(255,182,220,0.12)"),h.addColorStop(.82,"rgba(250,162,214,0.06)"),h.addColorStop(1,"rgba(255,150,200,0)"),s.fillStyle=h,s.beginPath(),s.arc(0,0,501.76,0,Rt),s.fill(),s.globalCompositeOperation="destination-in";let d=s.createRadialGradient(0,0,501.76*.24,0,0,501.76);return d.addColorStop(0,"rgba(0,0,0,1)"),d.addColorStop(.64,"rgba(0,0,0,0.96)"),d.addColorStop(.84,"rgba(0,0,0,0.48)"),d.addColorStop(1,"rgba(0,0,0,0)"),s.fillStyle=d,s.beginPath(),s.arc(0,0,501.76,0,Rt),s.fill(),a}function Uh(n,e,t){let i=document.createElement("canvas");i.width=Math.max(1,Math.ceil(n.w*e)),i.height=Math.max(1,Math.ceil(n.h*e));let r=i.getContext("2d");return r.setTransform(e,0,0,e,-n.x*e,-n.y*e),r.lineCap="butt",r.lineJoin="miter",t(r),i}function Rm(n,e,t){let i=e*.78,r=e*.2,a=e*.085,s=-e*.49,l=t*.48,c=t*.5,h=c-l,d=s+i,p=n.createLinearGradient(s,h,s+i,c);p.addColorStop(0,"#fbd2df"),p.addColorStop(.35,"#f6b7cc"),p.addColorStop(.72,"#ea9cb7"),p.addColorStop(1,"#d57f9d"),n.fillStyle=p,sl(n,s,h,i,l,e*.018),n.fill(),n.save(),sl(n,s,h,i,l,e*.018),n.clip();let u=n.createLinearGradient(s,c,s+i*.86,h);u.addColorStop(0,"rgba(255,255,255,0)"),u.addColorStop(.4,"rgba(255,248,252,0.03)"),u.addColorStop(.56,"rgba(255,252,254,0.30)"),u.addColorStop(.66,"rgba(255,240,247,0.07)"),u.addColorStop(1,"rgba(255,255,255,0)"),n.fillStyle=u,n.fillRect(s,h,i,l);let m=n.createLinearGradient(0,h+l*.62,0,c);m.addColorStop(0,"rgba(120,36,68,0)"),m.addColorStop(1,"rgba(110,32,62,0.26)"),n.fillStyle=m,n.fillRect(s,h,i,l),n.restore(),n.strokeStyle="rgba(255,240,246,0.55)",n.lineWidth=Math.max(1,e*.006),n.beginPath(),n.moveTo(s+e*.015,h+e*.008),n.lineTo(d-e*.015,h+e*.008),n.stroke(),n.strokeStyle="rgba(140,56,86,0.35)",n.beginPath(),n.moveTo(s+e*.015,c-e*.008),n.lineTo(d-e*.015,c-e*.008),n.stroke();let _=n.createLinearGradient(d,h-a,d+r,c);_.addColorStop(0,"#e999b5"),_.addColorStop(.5,"#cf7695"),_.addColorStop(1,"#b25f7d"),n.fillStyle=_,n.beginPath(),n.moveTo(d,h),n.lineTo(d+r,h-a),n.lineTo(d+r,c-a),n.lineTo(d,c),n.closePath(),n.fill();let S=i*.14,v=s+i*.45,E=n.createLinearGradient(v,0,v+S,0);E.addColorStop(0,"#f6c9da"),E.addColorStop(.32,"#fff6fa"),E.addColorStop(.62,"#ffe4ee"),E.addColorStop(1,"#edb0c6"),n.fillStyle=E,n.fillRect(v,h,S,l),n.strokeStyle="rgba(222,148,176,0.55)",n.lineWidth=Math.max(.8,e*.004),n.strokeRect(v,h,S,l);let b=d+r*.08,x=i*.115,I=n.createLinearGradient(b,0,b+x,0);I.addColorStop(0,"#edb3c8"),I.addColorStop(.5,"#ffe4ee"),I.addColorStop(1,"#d891ac"),n.fillStyle=I,n.beginPath(),n.moveTo(b,h-a*.08),n.lineTo(b+x,h-a*.1),n.lineTo(b+x,c-a*.9),n.lineTo(b,c-a*.88),n.closePath(),n.fill();let D=h+l*.4,U=l*.13,k=n.createLinearGradient(0,D,0,D+U);k.addColorStop(0,"#ffe7f0"),k.addColorStop(.5,"#fff6fa"),k.addColorStop(1,"#f2bcd1"),n.fillStyle=k,n.fillRect(s,D,i,U),n.beginPath(),n.moveTo(d,D),n.lineTo(d+r,D-a),n.lineTo(d+r,D+U-a),n.lineTo(d,D+U),n.closePath(),n.fillStyle="rgba(236,168,194,0.9)",n.fill(),n.strokeStyle="rgba(214,140,168,0.5)",n.lineWidth=Math.max(.8,e*.004),n.beginPath(),n.moveTo(s,D),n.lineTo(s+i,D),n.moveTo(s,D+U),n.lineTo(s+i,D+U),n.stroke()}function Cm(n,e,t){let i=e*.83,r=e*.2,a=e*.088,s=t*.16,l=-i*.5,c=l+i,h=l+i*.48+r*.3,d=i*.135,p=h-d*.5,u=n.createLinearGradient(p,0,p+d,0);u.addColorStop(0,"#f6c9da"),u.addColorStop(.32,"#fff6fa"),u.addColorStop(.62,"#ffe4ee"),u.addColorStop(1,"#edb0c6");let m=n.createLinearGradient(l,-s-a,c+r,-s);m.addColorStop(0,"#ffe1ec"),m.addColorStop(.55,"#fbc4d8"),m.addColorStop(1,"#f0a4c0"),n.fillStyle=m,n.beginPath(),n.moveTo(l,-s),n.lineTo(c,-s),n.lineTo(c+r,-s-a),n.lineTo(l+r,-s-a),n.closePath(),n.fill(),n.fillStyle=u,n.beginPath(),n.moveTo(p,-s),n.lineTo(p+d,-s),n.lineTo(p+d+r,-s-a),n.lineTo(p+r,-s-a),n.closePath(),n.fill();let _=n.createLinearGradient(c,-s,c+r,0);_.addColorStop(0,"#e294b0"),_.addColorStop(1,"#b96481"),n.fillStyle=_,n.beginPath(),n.moveTo(c,-s),n.lineTo(c+r,-s-a),n.lineTo(c+r,-a),n.lineTo(c,0),n.closePath(),n.fill();let S=n.createLinearGradient(l,-s,c,0);S.addColorStop(0,"#ffe3ee"),S.addColorStop(.38,"#fac0d5"),S.addColorStop(1,"#e999b6"),n.fillStyle=S,sl(n,l,-s,i,s,e*.016),n.fill(),n.fillStyle=u,n.fillRect(p,-s,d,s),n.strokeStyle="rgba(228,156,184,0.55)",n.lineWidth=Math.max(.8,e*.004),n.strokeRect(p,-s,d,s),n.strokeStyle="rgba(255,244,249,0.6)",n.beginPath(),n.moveTo(l+e*.02,-s+e*.007),n.lineTo(c-e*.02,-s+e*.007),n.stroke(),n.save(),n.translate(h,-s-a*.62);let v=e*.2,E=t*.115;for(let x of[-1,1]){let I=n.createLinearGradient(0,0,x*v*.6,E*1.9);I.addColorStop(0,"#ffeaf2"),I.addColorStop(.6,"#f9c2d6"),I.addColorStop(1,"#eb9fbb"),n.fillStyle=I,n.beginPath(),n.moveTo(x*v*.12,E*.1),n.bezierCurveTo(x*v*.42,E*.55,x*v*.58,E*1.15,x*v*.72,E*1.72),n.lineTo(x*v*.5,E*1.52),n.lineTo(x*v*.38,E*1.86),n.bezierCurveTo(x*v*.3,E*1.22,x*v*.12,E*.62,-x*v*.04,E*.16),n.closePath(),n.fill(),n.strokeStyle="rgba(224,150,178,0.55)",n.lineWidth=Math.max(.8,e*.004),n.stroke()}for(let x of[-1,1]){n.save(),n.translate(x*v*.46,-E*.62),n.rotate(x*.3);let I=n.createRadialGradient(-x*v*.24,-E*.18,0,0,0,v*.72);I.addColorStop(0,"#fff8fb"),I.addColorStop(.45,"#ffe1ec"),I.addColorStop(.85,"#f7bdd3"),I.addColorStop(1,"#e89bb8"),n.fillStyle=I,n.beginPath(),n.ellipse(0,0,v*.6,E*.78,0,0,Rt),n.fill(),n.strokeStyle="rgba(222,148,176,0.60)",n.lineWidth=Math.max(1,e*.005),n.stroke(),n.beginPath(),n.ellipse(x*v*.03,E*.03,v*.3,E*.43,x*-.12,0,Rt);let D=n.createLinearGradient(0,-E*.45,0,E*.45);D.addColorStop(0,"rgba(98,16,44,0.42)"),D.addColorStop(.55,"rgba(132,34,66,0.25)"),D.addColorStop(1,"rgba(255,226,238,0.22)"),n.fillStyle=D,n.fill(),n.beginPath(),n.ellipse(x*v*.06,E*.06,v*.27,E*.34,0,.2,Rt*.86),n.strokeStyle="rgba(210,130,160,0.45)",n.lineWidth=Math.max(.8,e*.004),n.stroke(),n.beginPath(),n.ellipse(-x*v*.12,-E*.2,v*.22,E*.25,0,Math.PI*1.02,Math.PI*1.88),n.strokeStyle="rgba(255,255,255,0.62)",n.lineWidth=Math.max(.9,e*.005),n.stroke(),n.restore()}let b=n.createRadialGradient(-v*.06,-E*.1,0,0,0,v*.24);b.addColorStop(0,"#ffffff"),b.addColorStop(.55,"#ffe8f1"),b.addColorStop(1,"#eaa5bf"),n.fillStyle=b,n.beginPath(),n.ellipse(0,0,v*.22,E*.42,0,0,Rt),n.fill(),n.strokeStyle="rgba(214,138,166,0.66)",n.lineWidth=Math.max(.9,e*.0045),n.stroke(),n.restore()}function Pm(n,e){let t=e*1.05,i=n.createRadialGradient(0,0,0,0,0,t);i.addColorStop(0,"rgba(255,247,251,0.76)"),i.addColorStop(.3,"rgba(255,212,232,0.48)"),i.addColorStop(.66,"rgba(255,150,200,0.18)"),i.addColorStop(1,"rgba(255,130,190,0)"),n.fillStyle=i,n.beginPath(),n.arc(0,0,t,0,Rt),n.fill()}function Lm(){if(!$||!$.gift)return;let n=$.gift,e=n.w,t=n.h,i=Math.max(1.5,Math.min(3,$.dpr*1.5)),r={x:-.53*e,y:-.03*t,w:1.06*e,h:.59*t},a={x:-.47*e,y:-.42*t,w:1.14*e,h:.49*t},s=e*2.1,l=Math.max(1,Math.min(1.5,640/s));$.giftSprites={frontBox:r,lidBox:a,front:Uh(r,i,c=>Rm(c,e,t)),lid:Uh(a,i,c=>Cm(c,e,t)),light:Uh({x:-e*1.05,y:-e*1.05,w:s,h:s},l,c=>Pm(c,e))}}function Im(n,e,t,i){let r=Ht(ct.lidStart,ct.lidEnd,e),a=.9+.1*Ht(0,.36,e)+.012*Math.sin(e*2.4),s=t.w,l=t.h,c=t.x,h=t.y,d=$.minD,p=.35+.65*Ht(.2,.7,e),u=n.createRadialGradient(c,h-l*.1,0,c,h-l*.1,s*1.95);u.addColorStop(0,"rgba(255,168,204,"+(.16+.18*r)*p+")"),u.addColorStop(.42,"rgba(255,120,176,"+(.07+.1*r)*p+")"),u.addColorStop(1,"rgba(255,110,170,0)"),n.fillStyle=u,n.beginPath(),n.arc(c,h-l*.1,s*1.95,0,Rt),n.fill();let m=(.1+.84*Ht(ct.lidStart-.12,ct.lidStart+.22,e))*(1-Ht(ct.flashEnd,ct.flashEnd+.5,e));if(m>.01){let ie=h-l*.52-r*l*.22,le=n.createLinearGradient(c-s*2.6,0,c+s*2.6,0);le.addColorStop(0,"rgba(255,150,200,0)"),le.addColorStop(.5,"rgba(255,222,238,"+.62*m+")"),le.addColorStop(1,"rgba(255,150,200,0)"),n.fillStyle=le,n.fillRect(c-s*2.6,ie-Math.max(.8,l*.012),s*5.2,Math.max(1.6,l*.024))}n.save(),n.translate(c,h),n.scale(a,a);let _=s*.78,S=s*.2,v=s*.085,E=-s*.49,b=l*.48,x=l*.5,I=x-b,D=E+_,U=$.giftSprites;n.beginPath(),n.moveTo(E,I),n.lineTo(D,I),n.lineTo(D+S,I-v),n.lineTo(E+S,I-v),n.closePath();let k=n.createLinearGradient(0,I-v,0,I);if(k.addColorStop(0,"#5a2338"),k.addColorStop(1,"#8e3f5c"),n.fillStyle=k,n.fill(),r>.01&&U){let ie=E+_*.46,le=I-v*.5;n.save(),n.globalCompositeOperation="lighter",n.globalAlpha*=r;let V=s*1.05;n.drawImage(U.light,ie-V,le-V*.66,V*2,V*2*.66),n.restore()}U&&n.drawImage(U.front,U.frontBox.x,U.frontBox.y,U.frontBox.w,U.frontBox.h);let K=r*l*.33,Y=l*.16;if(n.save(),n.translate(0,I-v*.35-K),n.rotate(-r*.17),n.translate(0,(1-r)*Y),U&&n.drawImage(U.lid,U.lidBox.x,U.lidBox.y,U.lidBox.w,U.lidBox.h),n.restore(),e>ct.lidStart-.18&&e<ct.flashEnd+.55){let ie=Ht(ct.lidStart-.18,ct.lidStart+.2,e)*(1-Ht(ct.flashEnd,ct.flashEnd+.55,e));for(let le=0;le<16;le++){let V=le*2.399,ae=s*(.42+.55*(le*37%10)/10),de=Math.cos(V)*ae,Ce=-l*.45+Math.sin(V)*ae*.62,Ge=.4+.6*Math.sin(e*9+le*1.7),Me=Math.max(1,s*.012*(.6+.5*Ge));n.globalAlpha=ie*(.35+.45*Ge),n.fillStyle=le%3===0?"#ffe0ee":"#fff4fa",n.fillRect(de-Me/2,Ce-Me/2,Me,Me)}n.globalAlpha=1}n.restore()}function Um(n,e,t,i,r){let a=r?11:12.5,s=r?15:18,l=13,c=11,h=20,d=1-Ht(5.35,5.95,e);if(d<=.01)return;let p=Math.min(318,t*.42),u=h+al.length*s+c*2;n.save(),n.globalAlpha=d*.92,n.fillStyle="rgba(6,10,18,0.70)",sl(n,22,22,p,u,9),n.fill(),n.strokeStyle="rgba(150,190,235,0.16)",n.lineWidth=1,n.stroke(),n.textAlign="left",n.textBaseline="top",n.font="700 "+(a+1)+"px Consolas,Menlo,monospace",n.fillStyle="#e7c98e",n.fillText("noel.js",22+l,22+c),n.font=a+"px Consolas,Menlo,monospace";let m=al.reduce((E,b)=>E+b.length,0),S=Math.floor(Ht(.25,ct.codeEnd,e)*m),v=null;for(let E=0;E<al.length;E++){let b=al[E],x=b.slice(0,Math.max(0,Math.min(b.length,S)));S-=b.length,x&&(n.fillStyle=b.trim().indexOf("//")===0?"#6d87a5":"#cfe5fb",n.fillText(x,22+l,22+c+h+E*s)),S<0&&!v&&(v={x:22+l+(x?n.measureText(x).width:0),y:22+c+h+E*s}),S===0&&!v&&(v={x:22+l+(x?n.measureText(x).width:0),y:22+c+h+E*s})}v&&Math.floor(e*2.2)%2===0&&(n.fillStyle="#e8f4ff",n.fillText("|",v.x,v.y)),n.restore()}function Dm(n,e){let t=n*.5,i=e*.095,r=e*.83,a=n*.215,s=[];for(let l=0;l<9;l++){let c=l/8,h=r-(r-e*.29)*Math.pow(c,1.05),d=e*(.105*(1-c*.55));s.push({cy:h,top:h-d,hw:a*(1-c*.86)*(l===8?.5:1),t:c})}return{cx:t,topY:i,bottomY:r,tiers:s,w:n,h:e}}function Tp(n){return[n.x+n.w*(-.49+.78*.46),n.y+n.h*.02-n.w*.085*.5]}function Om(n,e,t,i,r){let a=e.bottomY+i*.028,s=e.topY+i*.03,l=Math.max(e.baseHW*1.045,r*.16),c=a-(a-s)*Math.pow(ri(n,0,1),.9),h=l*Math.pow(1-ri(n,0,1),.86)+r*.005,d=-Math.PI/2+n*Rt*wp;return[e.cx+Math.cos(d)*h,c+Math.sin(d)*h*.215,h]}function Oh(n,e,t){let i=$.skel,r=$.minD,[a,s]=Om(n,i,e,t,r),l=$.gift,[c,h]=Tp(l),d=Ht(0,.105,n);return[c+(a-c)*d,h+(s-h)*d]}function Ap(n,e){let t=n.tiers.slice().sort((i,r)=>r.cy-i.cy);if(e>=t[0].cy)return t[0].hw;if(e<=t[t.length-1].cy)return Math.max(2,t[t.length-1].hw);for(let i=0;i<t.length-1;i++){let r=t[i],a=t[i+1];if(e<=r.cy&&e>=a.cy){let s=(r.cy-e)/Math.max(1,r.cy-a.cy),l=s*s*(3-2*s);return Math.max(2,ws(r.hw,a.hw,l))}}return Math.max(2,t[t.length-1].hw)}function Nm(n){let e=[],t=$.isMobile?300:460,i=n.bottomY+(n.topY-n.bottomY)*.015,r=n.topY+(n.bottomY-n.topY)*.075,a=3.35;for(let s=0;s<=t;s++){let l=s/t,c=ws(i,r,Math.pow(l,.94)),h=Ap(n,c)*.925,d=-Math.PI*.62+l*Rt*a;e.push([n.cx+Math.cos(d)*h,c+Math.sin(d)*h*.165])}return e}function Rp(){let n=Math.random();return n<.42?[255,154,200]:n<.68?[255,196,222]:n<.84?[240,110,162]:n<.94?[255,232,242]:[255,214,170]}function Bm(n){let e=Math.random();return n===0?e<.4?[48,96,70]:e<.75?[66,118,88]:e<.92?[36,78,58]:[96,142,108]:n===1?e<.45?[255,216,132]:e<.78?[255,192,92]:[255,238,184]:n===2?e<.5?[214,46,52]:e<.8?[186,28,40]:[238,72,62]:n===3?e<.6?[244,226,192]:e<.85?[255,240,216]:[200,44,50]:n===5?e<.5?[236,184,76]:e<.82?[255,214,112]:[202,142,46]:n===6?[255,248,238]:e<.4?[255,238,214]:e<.7?[255,210,230]:[255,242,186]}function Fm(n,e,t,i){let r=ri(i||0,0,Math.max(0,t-.002)),a=Math.max(18,Math.floor(460*Math.max(.04,t-r))),s=[];for(let l=0;l<=a;l++)s.push(Oh(r+(t-r)*l/a,n,e));return s}function Hm(n,e,t,i,r,a,s){if(t<=5e-4||s<=.01)return;let l=ri(i||0,0,Math.max(0,t-.002)),c=Fm(r,a,t,l),h=$.sc;n.save(),n.lineCap="round",n.lineJoin="round";let d=(u,m)=>{n.lineWidth=u*h,n.strokeStyle=m,n.beginPath(),n.moveTo(c[0][0],c[0][1]);for(let _=1;_<c.length-1;_++){let S=(c[_][0]+c[_+1][0])*.5,v=(c[_][1]+c[_+1][1])*.5;n.quadraticCurveTo(c[_][0],c[_][1],S,v)}n.lineTo(c[c.length-1][0],c[c.length-1][1]),n.stroke()};d(17.5,"rgba(255,126,186,"+.06*s+")"),d(9.5,"rgba(255,180,216,"+.105*s+")"),d(7.3,"rgba(186,30,46,"+.96*s+")"),d(4.55,"rgba(249,235,210,"+.99*s+")"),d(.95,"rgba(255,253,242,"+.72*s+")");let p=Math.floor(($.isMobile?54:104)*Math.min(1,t*1.25));n.globalCompositeOperation="lighter";for(let u=0;u<p;u++){let m=(u+.5)/p,_=Math.min(.34,t-l),S=Math.max(l,t-.34)+m*_,v=Math.min(c.length-1,Math.floor(ri((S-l)/Math.max(t-l,1e-4),0,1)*(c.length-1))),E=c[v],b=u*2.17,x=.35+.65*Math.sin(e*4.1+b);if(x<=.02)continue;let I=Math.sin(b*2.9)*10*h,D=(.8+1.9*(.5+.5*Math.sin(b*1.3)))*h;n.globalAlpha=ri(s*x,0,1)*.85,n.fillStyle=u%4===0?"#ffc3df":u%4===1?"#fff1f8":u%4===2?"#ff8fc4":"#ffe6c8",n.fillRect(E[0]+I,E[1]+Math.cos(b*1.7)*7,D,D)}n.restore()}function zm(n,e,t,i,r,a){if(r<=.01)return;let s=25*a,l=n.createRadialGradient(e,t,0,e,t,s);l.addColorStop(0,"rgba(255,255,255,"+.98*r+")"),l.addColorStop(.2,"rgba(255,232,244,"+.92*r+")"),l.addColorStop(.5,"rgba(255,160,206,"+.42*r+")"),l.addColorStop(1,"rgba(255,130,190,0)"),n.fillStyle=l,n.beginPath(),n.arc(e,t,s,0,Rt),n.fill();let c=r*(.62+.18*Math.sin(i*9)),h=n.createLinearGradient(e-s*3.4,0,e+s*3.4,0);h.addColorStop(0,"rgba(255,160,210,0)"),h.addColorStop(.5,"rgba(255,232,244,"+c+")"),h.addColorStop(1,"rgba(255,160,210,0)"),n.fillStyle=h,n.fillRect(e-s*3.4,t-1.1*a,s*6.8,2.2*a),n.globalAlpha=c,n.fillStyle="#fff0f6",n.fillRect(e-.9*a,t-s*1.3,1.8*a,s*2.6),n.globalAlpha=1}function Ar(n,e){let t=Math.sin(n*127.1+e*311.7+.137)*43758.5453123;return t-Math.floor(t)}function km(n){let e=n?[82,62,44]:[176,132,104],t=[];for(let i=0;i<3;i++){let r=e[i];for(let a=0;a<r;a++){let s=i*1e3+a,l=Ar(s,5),c=l<.46?[255,243,250]:l<.74?[255,210,234]:l<.92?[255,164,214]:[255,228,190];t.push({a:a/r*Rt+(Ar(s,1)-.5)*.055+i*.41,layer:i,rj:.955+.09*Ar(s,2),size:.85+2.05*Math.pow(Ar(s,3),1.7),ph:Ar(s,4)*Rt,sp:2.1+3.6*Ar(s,6),lift:.55+.85*Ar(s,7),col:c})}}return t}function Gm(n,e,t){let i=ct.climbEnd-.14,r=ct.roseOut+.38;if(e<i||e>r)return;let a=ri((e-i)/(r-i),0,1),s=$.roseHoldX,l=$.roseHoldY,c=$.minD,h=Ht(0,.14,a),d=1-Ht(.64,1,a);if(h*d<=.01)return;let p=Dh(ri((e-i)/.38,0,1)),u=h*d*p;n.save(),n.globalCompositeOperation="lighter",n.translate(s,l),n.scale(1,.19);let m=n.createRadialGradient(0,0,c*.08,0,0,c*.48);m.addColorStop(0,"rgba(255,214,238,0)"),m.addColorStop(.68,"rgba(255,164,214,"+.04*u+")"),m.addColorStop(.86,"rgba(255,222,242,"+.095*u+")"),m.addColorStop(1,"rgba(255,150,205,0)"),n.fillStyle=m,n.beginPath(),n.arc(0,0,c*.48,0,Rt),n.fill(),n.restore();let _=[1,.7,1.22],S=[0,.075,.035],v=[1,.68,.38],E=[.55,1.05,.32];n.save(),n.globalCompositeOperation="lighter";let b=$.bloomRings||[];for(let x=0;x<b.length;x++){let I=b[x],D=I.layer,U=ri((a-S[D])/(1-S[D]),0,1),k=Dh(ri((e-i-S[D]*.55)/.36,0,1)),K=Ht(.27,.96,U),Y=Ht(0,.17,U),ie=1-Ht(.61,1,U),le=Y*ie*v[D];if(le<=.012)continue;let V=.58+.42*Math.sin(e*I.sp+I.ph),ae=ri(le*(.46+.54*V),0,1);if(ae<=.015)continue;let de=c*(.06+.34*k+.075*K)*_[D],Ce=c*(.022+.058*k+.028*K)*_[D],Ge=I.a+(D===2?e*.2:0),Me=.5-.5*Math.sin(Ge),ye=l+[.004,-.016,.012][D]*c-K*E[D]*c*.03,Ae=s+Math.cos(Ge)*de*I.rj+Math.cos(Ge)*K*c*.016*I.lift,ce=ye+Math.sin(Ge)*Ce*I.rj-K*c*(.008+.04*Me)*I.lift*(D===1?1.15:1),ge=I.size*t*(.78+.38*V);if(n.globalAlpha=ae,I.size>2.15){let Xe=ge*5.4;n.globalAlpha=ae*.48,n.drawImage($.lightSprite,Ae-Xe/2,ce-Xe/2,Xe,Xe),n.globalAlpha=ae}n.fillStyle=Ca(I.col),n.beginPath(),n.arc(Ae,ce,ge*.62,0,Rt),n.fill(),I.size>2.05&&D===0&&(n.globalAlpha=ae*.55,n.fillRect(Ae-ge*1.25,ce-ge*.14,ge*2.5,ge*.28),n.fillRect(Ae-ge*.14,ce-ge*1.25,ge*.28,ge*2.5))}n.restore()}function Vm(n,e,t){let i=Ht(ct.roseOut-.34,ct.roseOut+.46,e)*t;if(i<=.01)return;let r=$.cloud,a=$.w,s=$.h,l=.042*e;n.save(),n.translate(r.x,r.y),n.scale(1,r.sq);let c=n.createRadialGradient(0,0,r.R*.1,0,0,r.R*1.16);c.addColorStop(0,"rgba(255,192,224,"+.17*i+")"),c.addColorStop(.5,"rgba(255,164,212,"+.1*i+")"),c.addColorStop(.82,"rgba(240,136,200,"+.035*i+")"),c.addColorStop(1,"rgba(240,136,200,0)"),n.fillStyle=c,n.beginPath(),n.arc(0,0,r.R*1.16,0,Rt),n.fill(),n.rotate(l),n.globalCompositeOperation="lighter",n.globalAlpha=i*.8;let h=r.R*2;n.drawImage($.cloudTex,-r.R,-r.R,h,h),n.rotate(.8-l*1.5),n.globalAlpha=i*.3,n.drawImage($.cloudTex,-r.R*.88,-r.R*.88,h*.88,h*.88),n.rotate(-2.1+l*.8),n.globalAlpha=i*.13;let d=h*1.08;n.drawImage($.cloudTex,-d/2,-d/2,d,d),n.restore()}function Es(n,e){return 1}function Wm(n,e,t,i,r){if(i<=.001)return;let a=30*r*(.55+.45*i),s=.94+.06*Math.sin(performance.now()*.0022),l=n.createRadialGradient(e,t,0,e,t,a*3.3);l.addColorStop(0,"rgba(255,247,214,"+.68*i+")"),l.addColorStop(.26,"rgba(255,218,146,"+.34*i+")"),l.addColorStop(.62,"rgba(255,192,108,"+.11*i+")"),l.addColorStop(1,"rgba(255,178,90,0)"),n.fillStyle=l,n.beginPath(),n.arc(e,t,a*3.3,0,Rt),n.fill();let c=(u,m,_,S)=>{n.beginPath();for(let v=0;v<u*2;v++){let E=-Math.PI/2+S+v*Math.PI/u,b=v%2===0?m:_,x=e+Math.cos(E)*b,I=t+Math.sin(E)*b;v===0?n.moveTo(x,I):n.lineTo(x,I)}n.closePath()};n.save(),n.globalCompositeOperation="lighter",(u=>{let m=n.createLinearGradient(e-u,0,e+u,0);m.addColorStop(0,"rgba(255,214,140,0)"),m.addColorStop(.5,"rgba(255,246,214,"+.66*i+")"),m.addColorStop(1,"rgba(255,214,140,0)"),n.fillStyle=m,n.fillRect(e-u,t-.9*r,u*2,1.8*r),n.save(),n.translate(e,t),n.rotate(Math.PI/2),n.fillStyle=m,n.fillRect(-u*1.15,-.8*r,u*2.3,1.6*r),n.restore()})(a*2.6),n.restore(),n.save(),n.shadowColor="rgba(255,188,84,0.88)",n.shadowBlur=a*.62;let d=n.createLinearGradient(e,t-a,e,t+a);d.addColorStop(0,"rgba(255,242,178,"+.96*i+")"),d.addColorStop(.48,"rgba(255,205,98,"+.96*i+")"),d.addColorStop(1,"rgba(224,146,48,"+.92*i+")"),n.fillStyle=d,c(5,a*s,a*.43*s,0),n.fill(),n.restore();let p=n.createRadialGradient(e,t,0,e,t,a);p.addColorStop(0,"rgba(255,255,250,"+i+")"),p.addColorStop(.42,"rgba(255,246,204,"+i+")"),p.addColorStop(1,"rgba(255,216,130,"+.94*i+")"),n.fillStyle=p,c(5,a*.72*s,a*.3*s,0),n.fill(),n.fillStyle="rgba(255,255,248,"+.96*i+")",n.beginPath(),n.arc(e,t,a*.13,0,Rt),n.fill()}function Xm(){let e=$.isMobile?3600:9e3,t=[];for(let i=0;i<e;i++){let r=Math.random(),a=r<.54?0:r<.79?1:r<.83?2:r<.91?3:r<.965?4:r<.985?5:6,s=a===2?Bt(3.2,5.4):a===5?Bt(3,5.1):a===6?Bt(2.3,4.3):a===1?Bt(1.35,2.45):a===4?Bt(1.05,2.5):a===0?Bt(2,4.8):Bt(1.05,2.1);t.push({idx:i,kind:a,size:s,color:Bm(a),pink:Rp(),delay:Math.random(),cloudAngle:Math.random()*Rt,cloudR:Math.sqrt(Math.random())*.98,cloudSpin:Bt(-.8,.8),burstAngle:Math.random()*Rt,burstDist:.14+.86*Math.random(),burstSpin:Bt(-1.4,1.4),swirl:Bt(-1,1),lift:Bt(.5,1),tw:Math.random()*Rt,twSpeed:Bt(1.8,4.2),order:.5,tx:0,ty:0,tnx:0,tny:0,sprite:0})}return t}function jm(){let n=$.skel,e=$.treeRibbonPts,t=$.minD,i=n.bottomY+(n.topY-n.bottomY)*.012,r=n.topY+(n.bottomY-n.topY)*.072;for(let a of $.parts){if((a.kind===1||a.kind===4||a.kind===6)&&a.idx%23===0){let p=Math.random()*Rt,u=$.roseR*(.1+.42*Math.sqrt(Math.random()));a.tx=n.cx+Math.cos(p)*u,a.ty=n.topY+Math.sin(p)*u*.48,a.tnx=0,a.tny=1,a.order=.86+.1*Math.random(),a.sprite=1;continue}let s=Math.pow(Math.random(),.94),l=ws(i,r,s),c=Ap(n,l)*(.91+.075*Math.random()),h=Math.random()*2-1;(a.kind===2||a.kind===3||a.kind===5||a.kind===6)&&Math.random()<.62&&(h=(h<0?-1:1)*(.52+.45*Math.random()));let d=n.cx+h*c;if(a.tx=d,a.ty=l,a.tnx=h,a.tny=s,a.sprite=a.kind===2||a.kind===5?.92+.36*Math.random():a.kind===6?.85+.35*Math.random():1,a.order=ri(.43*s+.33*(1-Math.abs(h))+.24*Math.random(),0,1),(a.kind===1||a.kind===3)&&e&&e.length&&Math.random()<.34){let p=Math.floor(Math.random()*e.length),u=e[p];a.tx=u[0]+Bt(-2.2,2.2),a.ty=u[1]+Bt(-2.2,2.2),a.tnx=(u[0]-n.cx)/Math.max(1,n.baseHW||t*.2),a.tny=.6,a.order=ri(.1+.66*(p/e.length)+.12*Math.random(),0,1),a.sprite=3}}}function Ym(n,e){if(e<ct.bloomStart)return;let t=$.skel,i=$.w,r=$.h,a=$.minD,s=$.cloud,l=$.sc,c=s.x,h=s.y,d=s.R,p=s.R*s.sq,u=$.roseHoldX,m=$.roseHoldY,_=$.isMobile?420:880,S=ct.bloomStart+.42,v=Ht(ct.bloomStart+.34,ct.bloomStart+.62,e),E=Ht(ct.roseOut-.06,ct.roseOut+.42,e);n.save(),n.globalCompositeOperation="lighter";for(let b=0;b<$.parts.length;b++){if(b>=_&&e<ct.roseOut)continue;let x=$.parts[b],I=x.cloudAngle+x.cloudSpin*e,D=x.cloudR,U=c+Math.cos(I)*d*D,k=h+Math.sin(I)*p*D,K=Dh(ri((e-S-x.delay*.16)/.72,0,1)),Y=x.burstAngle,ie=x.burstDist>.42?.8+.2*x.burstDist:.24+.55*x.burstDist,le=.5-.5*Math.sin(Y),V=u+Math.cos(Y)*a*(.035+.56*K*ie),ae=m+Math.sin(Y)*a*(.018+.038*K*ie)-K*a*(.01+.032*le)*x.lift;V+=Math.cos(Y)*E*a*.03*ie,ae-=E*a*(.012+.026*le)*ie*x.lift;let de=b<_?v*(.2+.66*K)*(.48+.52*Math.sin(e*x.twSpeed+x.tw))*(1-.5*E):0;de<0&&(de=0);let Ce=x.pink[0],Ge=x.pink[1],Me=x.pink[2],ye=Ce,Ae=Ge,ce=Me,ge=Ht(ct.roseOut+x.delay*.24,ct.cloudFull+x.delay*.16,e);if(ge>0){let Z=Math.sin(ge*Math.PI)*a*.022*x.swirl;V+=(U-V)*ge+Z,ae+=(k-ae)*ge+Math.sin(ge*Math.PI)*a*.025;let fe=ge*(.38+.44*Math.sin(e*x.twSpeed+x.tw));de=b<_?Math.max(de*(1-ge),fe):fe*Ht(ct.roseOut,ct.roseOut+.26,e)}let Xe=0;if(e>=ct.fillStart){let Z=ct.fillStart+x.order*1.38,fe=Ht(Z,Z+.95,e);if(Xe=fe,fe>0){let q=1-fe,ve=(x.tx-t.cx)/Math.max(1,t.baseHW),J=a*.042*x.lift,ee=c+ri(ve,-1.5,1.5)*d*(.22+.3*x.cloudR)+x.swirl*a*.012,pe=h+(x.cloudR-.46)*p*.85,we=x.tx,be=x.ty,O=ws(ee,we,.32)+x.swirl*a*.05,Ie=ws(pe,be,.3)-J,se=we+(ve>=0?1:-1)*a*.03*(.3+.7*(1-x.tny)),oe=be+a*.02,Re=q*q*q*ee+3*q*q*fe*O+3*q*fe*fe*se+fe*fe*fe*we,qe=q*q*q*pe+3*q*q*fe*Ie+3*q*fe*fe*oe+fe*fe*fe*be;V=Re,ae=qe;let Ze=Ht(.16,.82,fe);ye=Ce+(x.color[0]-Ce)*Ze,Ae=Ge+(x.color[1]-Ge)*Ze,ce=Me+(x.color[2]-Me)*Ze,fe>=1?(V=x.tx+Math.sin(e*.8+x.tw)*1.1,ae=x.ty+Math.sin(e*1.15+x.tw)*.9,de=.78+.22*Math.sin(e*x.twSpeed+x.tw)):de=(.6+.4*Math.sin(e*x.twSpeed+x.tw))*Ht(0,.14,fe)}}if(de<=.015)continue;let z=Es(V,ae);if(z<=.015)continue;de*=z,de>1&&(de=1);let F=Xe>=.9;if(n.globalCompositeOperation=F&&(x.kind===0||x.kind===2||x.kind===3||x.kind===5||x.kind===6)?"source-over":"lighter",n.globalAlpha=de*(F?1:.82),F&&x.kind===1){let Z=x.size*3.7*l;n.globalAlpha=de*.86,n.drawImage($.lightSprite,V-Z/2,ae-Z/2,Z,Z),n.globalAlpha=de,n.fillStyle=Ca([Math.min(255,ye+18),Math.min(255,Ae+18),Math.min(255,ce+18)]);let fe=x.size*1.05*l;n.fillRect(V-fe/2,ae-fe/2,fe,fe)}else if(F&&(x.kind===2||x.kind===5)){let Z=x.size*1.14*l*x.sprite;n.drawImage(x.kind===2?$.redBauble:$.goldBauble,V-Z,ae-Z,Z*2,Z*2)}else if(F&&x.kind===6){let Z=x.size*1.35*l*x.sprite;n.globalAlpha=de*.92,n.drawImage($.snowSprite,V-Z,ae-Z,Z*2,Z*2)}else if(F&&x.kind===4){let Z=x.size*1.05*l;n.fillStyle=Ca([ye,Ae,ce]),n.fillRect(V-Z*.16,ae-Z*1.35,Z*.32,Z*2.7),n.fillRect(V-Z*1.35,ae-Z*.16,Z*2.7,Z*.32)}else if(F&&x.kind===0){let Z=x.size*l;n.fillStyle=Ca([ye,Ae,ce]),n.fillRect(V-Z*.62,ae-Z*.32,Z*1.24,Z*.64),n.fillStyle="rgba(106,154,116,"+.55*de+")",n.fillRect(V-Z*.2,ae-Z*.58,Z*.4,Z*1.16)}else{let Z=x.size*l*(F?1:.66);n.fillStyle=Ca([ye,Ae,ce]),n.fillRect(V-Z/2,ae-Z/2,Z,Z)}}n.restore()}function qm(n,e,t,i){let r=$.fallers,a=$.isMobile?300:640;if(e>=ct.climbStart&&e<=ct.climbEnd+.05&&n>0){$.emitAcc+=n*($.isMobile?170:330);let l=$.sNow;for(;$.emitAcc>=1;){if($.emitAcc-=1,l<=.01)continue;let c=Math.max(0,l-Math.pow(Math.random(),1.6)*.07),h=Oh(c,t,i),d=Math.sin(c*Rt*wp-Math.PI/2),p={x:h[0]+Bt(-13,13),y:h[1]+Bt(-11,11),vx:Bt(-24,28)-d*10,vy:Bt(10,38),g:Bt(10,24),life:0,max:Bt(2.8,5),size:Bt(1.75,3.45),ph:Bt(0,Rt),col:Rp(),swirl:Bt(-1,1)};r.length>=a?r[$.emitIdx++%a]=p:r.push(p)}}Zm(n,e)}function Zm(n,e){let t=$.fallers;if(t.length){$.ctx.save(),$.ctx.globalCompositeOperation="lighter";for(let i=t.length-1;i>=0;i--){let r=t[i];if(r.life+=n,r.life>=r.max||r.y>$.h+20){t.splice(i,1);continue}r.vy+=r.g*n,r.x+=(r.vx+Math.sin(e*2.2+r.ph)*16*r.swirl)*n,r.y+=r.vy*n;let a=r.life/r.max,s=Math.pow(1-a,1.05)*(.68+.32*Math.sin(e*5+r.ph));if(s<=.02)continue;let l=Es(r.x,r.y);if(l<=.01)continue;s*=l*Ht(0,.12,a);let c=r.size*$.sc;if($.ctx.globalAlpha=s,r.size>2.35){let h=c*5.6;$.ctx.globalAlpha=s*.55,$.ctx.drawImage($.lightSprite,r.x-h/2,r.y-h/2,h,h),$.ctx.globalAlpha=s}$.ctx.fillStyle=Ca(r.col),$.ctx.beginPath(),$.ctx.arc(r.x,r.y,c*.62,0,Rt),$.ctx.fill(),r.size>2&&($.ctx.globalAlpha=s*.5,$.ctx.fillRect(r.x-c*1.5,r.y-c*.16,c*3,c*.32),$.ctx.fillRect(r.x-c*.16,r.y-c*1.5,c*.32,c*3))}$.ctx.restore()}}function Cp(){let n=window.innerWidth,e=window.innerHeight,t=Math.min(n,e),i=null;try{i=$.getSkeleton&&$.getSkeleton()}catch{}(!i||!i.tiers||!i.tiers.length)&&(i=Dm(n,e)),i.baseHW=i.tiers[0].hw,$.w=n,$.h=e,$.minD=t,$.skel=i,$.sc=ri(t/900,.72,1.22);let r=ri(t*.225,142,238)*($.isMobile?.88:1),a=r*.88;$.gift={w:r,h:a,x:i.cx,y:Math.min(e-a*.95,i.bottomY-a*.44)},Lm(),$.roseR=ri(t*.166,88,176),$.roseHoldX=i.cx,$.roseHoldY=i.topY+e*.03,$.cloud={x:n*.5,y:Math.min(e*.93,i.bottomY+e*.095),R:n*.575,sq:$.isMobile?.265:.205},$.revealCx=i.cx,$.revealCy=i.topY+(i.bottomY-i.topY)*.52,$.feather=Math.max(150,t*.34),$.maxR=Math.hypot(Math.max($.revealCx,n-$.revealCx),Math.max($.revealCy,e-$.revealCy))+$.feather*.72,$.treeRibbonPts=Nm(i),jm()}function Pp(n){if($||window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches)return!1;let e=!!(n&&n.isMobile),t=document.createElement("div");t.id="noel-intro",t.setAttribute("aria-hidden","true"),Object.assign(t.style,{position:"fixed",inset:"0",zIndex:"9999",cursor:"pointer",overflow:"hidden",background:"#03040b",contain:"strict",isolation:"isolate"});let i=document.createElement("div");Object.assign(i.style,{position:"absolute",inset:"0",willChange:"auto"});let r=document.createElement("div");Object.assign(r.style,{position:"absolute",inset:"0",background:"radial-gradient(125% 95% at 50% 60%, #090812 0%, #04050d 54%, #02030a 100%)"});let a=document.createElement("canvas");Object.assign(a.style,{position:"absolute",inset:"0",width:"100%",height:"100%"}),i.appendChild(r),i.appendChild(a),t.appendChild(i),document.body.appendChild(t);let s=a.getContext("2d"),l=Math.min(window.devicePixelRatio||1,2),c=()=>{a.width=Math.max(1,Math.floor(window.innerWidth*l)),a.height=Math.max(1,Math.floor(window.innerHeight*l)),$&&Cp()};$={active:!0,start:performance.now(),stage:t,veil:i,dark:r,canvas:a,ctx:s,dpr:l,isMobile:e,getSkeleton:n&&n.getSkeleton||null,onFinish:n&&n.onFinish||null,onReveal:n&&n.onReveal||null,revealed:!1,revealK:0,holeR:0,feather:160,lastT:null,emitAcc:0,emitIdx:0,sNow:0,fallers:[],resize:c},$.cloudTex=Am(e),$.lightSprite=Em(),$.redBauble=Ep("#ff6b5d","#a41622","#ffd4b2"),$.goldBauble=Ep("#ffe28a","#b7781e","#fff9dd"),$.snowSprite=Tm(),$.bloomRings=km(e),$.parts=Xm(),window.__NOEL_DEBUG__&&(window.__noelDebug=()=>({sk:$.skel,roseHoldY:$.roseHoldY,roseHoldX:$.roseHoldX,roseR:$.roseR,cloud:$.cloud,gift:$.gift,parts:$.parts.length})),$.bgStars=[];for(let h=0;h<90;h++)$.bgStars.push({x:Math.random(),y:Math.random()*.86,r:Math.random()*1.2+.3,a:Math.random()*.34+.05,ph:Math.random()*Rt});return c(),wm(),window.addEventListener("resize",c),t.addEventListener("pointerdown",()=>Lp(),{once:!0}),ol(),!0}function ol(){if(!$||!$.active)return;let n=Math.max(0,(performance.now()-$.start)/1e3),e=$.lastT==null?0:ri(n-$.lastT,0,.05);$.lastT=n;let{ctx:t,dpr:i,isMobile:r}=$,a=window.innerWidth,s=window.innerHeight;(a!==$.w||s!==$.h)&&Cp();let l=$.minD,c=$.sc,h=$.skel;t.setTransform(i,0,0,i,0,0),t.clearRect(0,0,a,s);let d=window.__NOEL_PERF__?window.__noelPerfLog||(window.__noelPerfLog=[]):null,p=d?performance.now():0,u=d?x=>{let I=performance.now();d.push({T:+n.toFixed(3),name:x,ms:+(I-p).toFixed(2)}),p=I}:null;if(n>=ct.revealStart){if(!$.revealed){$.revealed=!0,$.stage.style.background="transparent",$.veil.style.willChange="mask-image, -webkit-mask-image";try{$.onReveal&&$.onReveal()}catch{}}$.revealK=Ht(ct.revealStart,ct.revealEnd,n),$.holeR=($.maxR+$.feather*.45)*Math.pow($.revealK,1.12);let x=Math.max(0,$.holeR-$.feather*.32),I=$.holeR+$.feather,D="radial-gradient(circle at "+$.revealCx.toFixed(1)+"px "+$.revealCy.toFixed(1)+"px, rgba(0,0,0,0) "+x.toFixed(1)+"px, rgba(0,0,0,1) "+I.toFixed(1)+"px)";$.veil.style.webkitMaskImage=D,$.veil.style.maskImage=D}if($.revealK<1){t.save(),t.globalCompositeOperation="lighter";for(let x=0;x<$.bgStars.length;x++){let I=$.bgStars[x],D=I.x*a,U=I.y*s,k=Es(D,U);k<=.01||(t.globalAlpha=I.a*k*(.65+.35*Math.sin(n*1.7+I.ph)),t.fillStyle="#a9c0dd",t.fillRect(D,U,I.r,I.r))}t.restore()}let m=Es(Math.max(0,h.cx-a*.5),s*.5)*1;Um(t,n,a,s,r),u&&u("code");let _=ri((n-ct.climbStart)/(ct.climbEnd-ct.climbStart),0,1),S=n<ct.climbStart?0:n>=ct.climbEnd?1:Sm(_);$.sNow=S;let v=Oh(S,a,s),E=1,b=1-Ht(1.6,2.42,n);if(b>.01&&(t.save(),t.globalCompositeOperation="lighter",t.globalAlpha=b,t.globalCompositeOperation="source-over",Im(t,n,$.gift,c),t.restore()),u&&u("gift"),n>ct.roseOut-.34&&Vm(t,n,1),u&&u("cloud"),n>=ct.climbStart){let I=(1-Ht(ct.fillStart+.35,ct.fillStart+1.65,n))*Es(h.cx,s*.5),D=Ht(1.95,2.65,n)*.076;S>D+.01&&Hm(t,n,S,D,a,s,I);let k=(1-Ht(ct.roseOut-.02,ct.roseOut+.4,n))*Ht(ct.flash-.08,ct.flash+.12,n);if(k>.01){t.save(),t.globalCompositeOperation="lighter";let K=Ht(ct.climbEnd-.18,ct.climbEnd+.12,n)*(1-Ht(ct.roseOut,ct.roseOut+.34,n));zm(t,v[0],v[1],n,k,c*(1+.24*K)),t.restore()}if(n>=ct.flash-.08&&n<=ct.flashEnd){let K=Math.sin(ri((n-ct.flash)/.36,0,1)*Math.PI),[Y,ie]=Tp($.gift);t.save(),t.globalCompositeOperation="lighter";let le=t.createRadialGradient(Y,ie,0,Y,ie,$.gift.w*1.45);le.addColorStop(0,"rgba(255,255,255,"+.94*K+")"),le.addColorStop(.34,"rgba(255,206,232,"+.56*K+")"),le.addColorStop(1,"rgba(255,150,200,0)"),t.fillStyle=le,t.beginPath(),t.arc(Y,ie,$.gift.w*1.45,0,Rt),t.fill(),t.restore()}}u&&u("climb"),qm(e,n,a,s),u&&u("fallers"),Ym(t,n),u&&u("stardust"),Gm(t,n,c),u&&u("rings"),Wm(t,h.cx,h.topY,Ht(ct.fillEnd-.1,ct.fillEnd+.54,n)*E,c),u&&u("apex"),n>=ct.total&&Lp()}function Lp(){if(!$||!$.active)return;$.active=!1;try{$.resize&&window.removeEventListener("resize",$.resize)}catch{}let n=$.stage;if(n){n.style.pointerEvents="none";try{n.remove()}catch{}}let e=$.onFinish;if($.onFinish=null,$.onReveal=null,e)try{e()}catch{}}var ll={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var dn=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},Jm=new ya(-1,1,1,-1,0,1),Nh=class extends ft{constructor(){super(),this.setAttribute("position",new dt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new dt([0,2,0,0,2,0],2))}},Km=new Nh,Pa=class{constructor(e){this._mesh=new pt(Km,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,Jm)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var cl=class extends dn{constructor(e,t){super(),this.textureID=t!==void 0?t:"tDiffuse",e instanceof Yt?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Aa.clone(e.uniforms),this.material=new Yt({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this.fsQuad=new Pa(this.material)}render(e,t,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this.fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var Ts=class extends dn{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,i){let r=e.getContext(),a=e.state;a.buffers.color.setMask(!1),a.buffers.depth.setMask(!1),a.buffers.color.setLocked(!0),a.buffers.depth.setLocked(!0);let s,l;this.inverse?(s=0,l=1):(s=1,l=0),a.buffers.stencil.setTest(!0),a.buffers.stencil.setOp(r.REPLACE,r.REPLACE,r.REPLACE),a.buffers.stencil.setFunc(r.ALWAYS,s,4294967295),a.buffers.stencil.setClear(l),a.buffers.stencil.setLocked(!0),e.setRenderTarget(i),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),a.buffers.color.setLocked(!1),a.buffers.depth.setLocked(!1),a.buffers.color.setMask(!0),a.buffers.depth.setMask(!0),a.buffers.stencil.setLocked(!1),a.buffers.stencil.setFunc(r.EQUAL,1,4294967295),a.buffers.stencil.setOp(r.KEEP,r.KEEP,r.KEEP),a.buffers.stencil.setLocked(!0)}},hl=class extends dn{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var dl=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let i=e.getSize(new Ne);this._width=i.width,this._height=i.height,t=new Di(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:ln}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new cl(ll),this.copyPass.material.blending=tp,this.clock=new wa}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());let t=this.renderer.getRenderTarget(),i=!1;for(let r=0,a=this.passes.length;r<a;r++){let s=this.passes[r];if(s.enabled!==!1){if(s.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(r),s.render(this.renderer,this.writeBuffer,this.readBuffer,e,i),s.needsSwap){if(i){let l=this.renderer.getContext(),c=this.renderer.state.buffers.stencil;c.setFunc(l.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),c.setFunc(l.EQUAL,1,4294967295)}this.swapBuffers()}Ts!==void 0&&(s instanceof Ts?i=!0:s instanceof hl&&(i=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new Ne);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let i=this._width*this._pixelRatio,r=this._height*this._pixelRatio;this.renderTarget1.setSize(i,r),this.renderTarget2.setSize(i,r);for(let a=0;a<this.passes.length;a++)this.passes[a].setSize(i,r)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var ul=class extends dn{constructor(e,t,i=null,r=null,a=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=i,this.clearColor=r,this.clearAlpha=a,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new je}render(e,t,i){let r=e.autoClear;e.autoClear=!1;let a,s;this.overrideMaterial!==null&&(s=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor)),this.clearAlpha!==null&&(a=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(a),this.overrideMaterial!==null&&(this.scene.overrideMaterial=s),e.autoClear=r}};var Ip={name:"LuminosityHighPassShader",shaderID:"luminosityHighPass",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new je(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var La=class n extends dn{constructor(e,t,i,r){super(),this.strength=t!==void 0?t:1,this.radius=i,this.threshold=r,this.resolution=e!==void 0?new Ne(e.x,e.y):new Ne(256,256),this.clearColor=new je(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let a=Math.round(this.resolution.x/2),s=Math.round(this.resolution.y/2);this.renderTargetBright=new Di(a,s,{type:ln}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let p=0;p<this.nMips;p++){let u=new Di(a,s,{type:ln});u.texture.name="UnrealBloomPass.h"+p,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);let m=new Di(a,s,{type:ln});m.texture.name="UnrealBloomPass.v"+p,m.texture.generateMipmaps=!1,this.renderTargetsVertical.push(m),a=Math.round(a/2),s=Math.round(s/2)}let l=Ip;this.highPassUniforms=Aa.clone(l.uniforms),this.highPassUniforms.luminosityThreshold.value=r,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Yt({uniforms:this.highPassUniforms,vertexShader:l.vertexShader,fragmentShader:l.fragmentShader}),this.separableBlurMaterials=[];let c=[3,5,7,9,11];a=Math.round(this.resolution.x/2),s=Math.round(this.resolution.y/2);for(let p=0;p<this.nMips;p++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(c[p])),this.separableBlurMaterials[p].uniforms.invSize.value=new Ne(1/a,1/s),a=Math.round(a/2),s=Math.round(s/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let h=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=h,this.bloomTintColors=[new N(1,1,1),new N(1,1,1),new N(1,1,1),new N(1,1,1),new N(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;let d=ll;this.copyUniforms=Aa.clone(d.uniforms),this.blendMaterial=new Yt({uniforms:this.copyUniforms,vertexShader:d.vertexShader,fragmentShader:d.fragmentShader,blending:ht,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new je,this.oldClearAlpha=1,this.basic=new li,this.fsQuad=new Pa(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(e,t){let i=Math.round(e/2),r=Math.round(t/2);this.renderTargetBright.setSize(i,r);for(let a=0;a<this.nMips;a++)this.renderTargetsHorizontal[a].setSize(i,r),this.renderTargetsVertical[a].setSize(i,r),this.separableBlurMaterials[a].uniforms.invSize.value=new Ne(1/i,1/r),i=Math.round(i/2),r=Math.round(r/2)}render(e,t,i,r,a){e.getClearColor(this._oldClearColor),this.oldClearAlpha=e.getClearAlpha();let s=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),a&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=i.texture,e.setRenderTarget(null),e.clear(),this.fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this.fsQuad.render(e);let l=this.renderTargetBright;for(let c=0;c<this.nMips;c++)this.fsQuad.material=this.separableBlurMaterials[c],this.separableBlurMaterials[c].uniforms.colorTexture.value=l.texture,this.separableBlurMaterials[c].uniforms.direction.value=n.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[c]),e.clear(),this.fsQuad.render(e),this.separableBlurMaterials[c].uniforms.colorTexture.value=this.renderTargetsHorizontal[c].texture,this.separableBlurMaterials[c].uniforms.direction.value=n.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[c]),e.clear(),this.fsQuad.render(e),l=this.renderTargetsVertical[c];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this.fsQuad.render(e),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,a&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(i),this.fsQuad.render(e)),e.setClearColor(this._oldClearColor,this.oldClearAlpha),e.autoClear=s}getSeperableBlurMaterial(e){let t=[];for(let i=0;i<e;i++)t.push(.39894*Math.exp(-.5*i*i/(e*e))/e);return new Yt({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new Ne(.5,.5)},direction:{value:new Ne(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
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
				}`})}getCompositeMaterial(e){return new Yt({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}};La.BlurDirectionX=new Ne(1,0);La.BlurDirectionY=new Ne(0,1);var pl=class extends ba{constructor(e=null){super();let t=new ji;t.deleteAttribute("uv");let i=new zn({side:Ai}),r=new zn,a=5;e!==null&&e._useLegacyLights===!1&&(a=900);let s=new ar(16777215,a,28,2);s.position.set(.418,16.199,.3),this.add(s);let l=new pt(t,i);l.position.set(-.757,13.219,.717),l.scale.set(31.713,28.305,28.591),this.add(l);let c=new pt(t,r);c.position.set(-10.906,2.009,1.846),c.rotation.set(0,-.195,0),c.scale.set(2.328,7.905,4.651),this.add(c);let h=new pt(t,r);h.position.set(-5.607,-.754,-.758),h.rotation.set(0,.994,0),h.scale.set(1.97,1.534,3.955),this.add(h);let d=new pt(t,r);d.position.set(6.167,.857,7.803),d.rotation.set(0,.561,0),d.scale.set(3.927,6.285,3.687),this.add(d);let p=new pt(t,r);p.position.set(-2.017,.018,6.124),p.rotation.set(0,.333,0),p.scale.set(2.002,4.566,2.064),this.add(p);let u=new pt(t,r);u.position.set(2.291,-.756,-2.621),u.rotation.set(0,-.286,0),u.scale.set(1.546,1.552,1.496),this.add(u);let m=new pt(t,r);m.position.set(-2.193,-.369,-5.547),m.rotation.set(0,.516,0),m.scale.set(3.875,3.487,2.986),this.add(m);let _=new pt(t,Ia(50));_.position.set(-16.116,14.37,8.208),_.scale.set(.1,2.428,2.739),this.add(_);let S=new pt(t,Ia(50));S.position.set(-16.109,18.021,-8.207),S.scale.set(.1,2.425,2.751),this.add(S);let v=new pt(t,Ia(17));v.position.set(14.904,12.198,-1.832),v.scale.set(.15,4.265,6.331),this.add(v);let E=new pt(t,Ia(43));E.position.set(-.462,8.89,14.52),E.scale.set(4.38,5.441,.088),this.add(E);let b=new pt(t,Ia(20));b.position.set(3.235,11.486,-12.541),b.scale.set(2.5,2,.1),this.add(b);let x=new pt(t,Ia(100));x.position.set(0,20,0),x.scale.set(1,.1,1),this.add(x)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function Ia(n){let e=new li;return e.color.setScalar(n),e}if(!window.__TREE_APP_BOOTED__){let h=function(){return i?Promise.resolve(null):new Promise(o=>{let f=indexedDB.open(t,1);f.onupgradeneeded=g=>{let M=g.target.result;M.objectStoreNames.contains("photos")||M.createObjectStore("photos",{keyPath:"id"}),M.objectStoreNames.contains("music")||M.createObjectStore("music",{keyPath:"id"})},f.onsuccess=g=>{c=g.target.result,o(c)},f.onerror=()=>o(null)})},d=function(o){if(!c)return null;let f=c.transaction("photos","readwrite"),g=Date.now()+Math.random().toString();return f.objectStore("photos").add({id:g,data:o}),g},p=function(){return i?Promise.resolve(i.photos||[]):c?new Promise(o=>{c.transaction("photos","readonly").objectStore("photos").getAll().onsuccess=f=>o(f.target.result)}):Promise.resolve([])},u=function(o){c&&c.transaction("photos","readwrite").objectStore("photos").delete(o)},m=function(){c&&c.transaction("photos","readwrite").objectStore("photos").clear()},_=function(o){if(!c)return;c.transaction("music","readwrite").objectStore("music").put({id:"bgm",data:o})},S=function(){return i&&i.music?Promise.resolve(v(i.music)):c?new Promise(o=>{c.transaction("music","readonly").objectStore("music").get("bgm").onsuccess=f=>o(f.target.result?f.target.result.data:null)}):Promise.resolve(null)},v=function(o){for(var f=o.split(","),g=f[0].match(/:(.*?);/)[1],M=atob(f[1]),w=M.length,y=new Uint8Array(w);w--;)y[w]=M.charCodeAt(w);return new Blob([y],{type:g})},Pr=function(){document.body.classList.add("cyber-theme"),document.getElementById("slider-tree").max=tt?14e3:6e4,document.getElementById("slider-tree").value=r.particles.count,document.getElementById("slider-dust").value=r.particles.dustCount,document.getElementById("slider-snow-count").value=r.snow.count,document.getElementById("slider-snow-size").value=r.snow.sizeBase;let o=document.getElementById("input-line2");if(o.tagName==="INPUT"){let y=document.createElement("textarea");y.id="input-line2",y.className="input-glass",y.placeholder="第二行文字，可输入多行",y.setAttribute("oninput","updateTextConfig()"),o.replaceWith(y)}let f=document.getElementById("font-select");if(!f.querySelector('option[value="cyber"]')){let y=document.createElement("option");y.value="cyber",y.textContent="赛博浪漫",f.appendChild(y)}if(!document.getElementById("cyber-code")){let y=document.createElement("div");y.id="cyber-code",y.setAttribute("aria-hidden","true"),y.innerHTML='<div class="winter-brand">冬夜拾光</div><div class="winter-brand-sub">WINTER MEMORIES</div><div class="winter-brand-rule"></div><div class="winter-brand-caption">把回忆，藏进一树星光。</div>',document.getElementById("canvas-container").after(y)}let g=G();localStorage.getItem("v16_text_config")||(document.getElementById("display-line1").innerText=g.line1,document.getElementById("display-line2").innerText=g.line2),document.getElementById("toggle-ui-btn").textContent="⚙ 设置";let M=document.querySelector('button[onclick="triggerPhotoGrab()"]');M&&(M.textContent="放大照片 (X)");let w=document.querySelector("#mb-grab span");w&&(w.textContent="照片"),document.getElementById("dock-tree").addEventListener("click",()=>setMode("TREE")),document.getElementById("dock-scatter").addEventListener("click",()=>setMode("SCATTER")),document.getElementById("dock-heart").addEventListener("click",()=>setMode("HEART")),document.getElementById("dock-galaxy").addEventListener("click",()=>setMode("GALAXY")),document.getElementById("dock-photo").addEventListener("click",()=>focusNextPhoto()),document.getElementById("dock-settings").addEventListener("click",()=>toggleUI()),document.getElementById("photo-panel-manage").addEventListener("click",()=>openDeleteManager()),document.getElementById("photo-panel-input").addEventListener("change",y=>{Ba(y.target.files),y.target.value=""}),tt||(a.uiVisible=!1,document.getElementById("left-sidebar").classList.add("panel-hidden"),document.querySelector(".bottom-left-panel").classList.add("panel-hidden"))},Ba=function(o){Array.from(o||[]).forEach(f=>{if(!f.type.startsWith("image/"))return;let g=new FileReader;g.onload=M=>{let w=d(M.target.result);Ds(M.target.result,w)},g.readAsDataURL(f)})},Yi=function(){let o=document.getElementById("photo-panel-list");if(!o)return;let f=U.filter(g=>g.type==="PHOTO");document.getElementById("photo-panel-count").textContent=f.length+" 张",o.innerHTML="",f.forEach((g,M)=>{let w=document.createElement("button");w.className="photo-list-button"+(a.focusTarget===g.mesh?" active":"");let y=document.createElement("img");y.alt="",y.src=g.source||g.roundTexture?.image?.toDataURL()||"";let T=document.createElement("span");T.textContent="回忆 "+String(M+1).padStart(2,"0"),w.append(y,T),w.addEventListener("click",()=>focusPhotoById(g.photoId)),o.appendChild(w)})},Ps=function(){let o=document.getElementById("title-container"),f=!1,g=0,M=0,w=T=>{let P=o.getBoundingClientRect();f=!0,g=T.clientX-P.left,M=T.clientY-P.top,o.style.transform="none",o.style.right="auto",o.style.left=P.left+"px",o.style.top=P.top+"px"},y=T=>{if(!f)return;let P=window.innerWidth,C=window.innerHeight;o.style.left=Math.max(-30,Math.min(P-60,Math.round(T.clientX-g)))+"px",o.style.top=Math.max(0,Math.min(C-70,Math.round(T.clientY-M)))+"px"};o.addEventListener("pointerdown",T=>{try{o.setPointerCapture(T.pointerId)}catch{}w(T)}),o.addEventListener("pointermove",y),["pointerup","pointercancel","pointerleave"].forEach(T=>o.addEventListener(T,()=>{f=!1}))},G=function(){return{line1:"Merry Christmas",line2:tt?`TO: 特别的你
这个冬天希望你吃饱穿暖，
平平安安。
Merry Christmas。`:`TO: 特别的你

这个冬天希望你吃饱穿暖，
平平安安，
把回忆藏进这一树星光里。
Merry Christmas，冬夜快乐。`}},me=function(o,f,g){let M=St.clamp((g-o)/(f-o),0,1);return M*M*(3-2*M)},Te=function(o){we.forEach(f=>{let g=f.userData.introKind==="core"?f.geometry.index?.count||f.geometry.attributes.position.count:f.userData.count;if(!g)return;let M=Math.floor(g*o);f.geometry.setDrawRange(0,f.userData.introKind==="core"?Math.floor(M/3)*3:M)})},ze=function(){window.matchMedia?.("(prefers-reduced-motion: reduce)").matches||(et.active=!0,et.start=performance.now(),et.tree=0,et.ribbon=0,et.heart=0,et.ground=0,et.dust=0,et.photos=0,et.codeTyped=-1,et.codeLines=Array.from(document.querySelectorAll("#cyber-code li")).map(o=>({element:o,html:o.innerHTML,text:o.textContent})),et.codeTotal=et.codeLines.reduce((o,f)=>o+f.text.length,0),et.line1=document.getElementById("display-line1").innerText,et.line2=document.getElementById("display-line2").innerText,et.line2Opacity=parseFloat(document.getElementById("display-line2").style.opacity)||1,document.getElementById("display-line1").textContent="",document.getElementById("display-line2").textContent="",Te(0))},Pe=function(){et.active&&(et.active=!1,et.tree=1,et.ribbon=1,et.heart=1,et.ground=1,et.dust=1,et.photos=1,et.codeLines.forEach(o=>{o.element.innerHTML=o.html}),document.getElementById("display-line1").innerText=et.line1,document.getElementById("display-line2").innerText=et.line2,document.getElementById("display-line2").style.opacity=et.line2Opacity,oe?.userData.lidGroup&&(oe.userData.lidGroup.position.y=0),oe?.userData.light&&(oe.userData.light.intensity=.6),Te(1))},Qe=function(){un=!1,Pe(),!tt&&!Cr&&(Cr=!0,setTimeout(()=>{Zi==="idle"&&Hs()},450))},ut=function(){if(!et.active)return;let o=(performance.now()-et.start)/1e3;if(o>=10){Pe();return}et.tree=me(2.2,7,o),et.ribbon=me(.6,3.8,o),et.heart=me(6.7,7.7,o),et.ground=me(2.6,4.4,o),et.dust=me(3.8,7.8,o),et.photos=me(4.8,6.5,o);let f=Math.floor(me(0,6.4,o)*et.codeTotal);if(f!==et.codeTyped){et.codeTyped=f;let g=f,M=-1;et.codeLines.forEach((y,T)=>{let P=Math.max(0,Math.min(y.text.length,g));y.element.textContent=y.text.slice(0,P),g-=P,P<y.text.length&&M<0&&(M=T)}),M<0&&(M=et.codeLines.length-1);let w=et.codeLines[M];if(w){let y=document.createElement("span");y.className="code-cursor",y.textContent=w.element.textContent,w.element.replaceChildren(y)}}document.getElementById("display-line1").textContent=et.line1.slice(0,Math.floor(me(7,8.7,o)*et.line1.length)),document.getElementById("display-line2").textContent=et.line2.slice(0,Math.floor(me(8.1,9.8,o)*et.line2.length)),oe?.userData.lidGroup&&(oe.userData.lidGroup.position.y=.65*me(.2,1.1,o)*(1-me(3.8,5.4,o))),oe?.userData.light&&(oe.userData.light.intensity=.6+4*me(.4,1.4,o)*(1-me(4.5,7,o))),Te(et.ribbon)},vt=function(){let o=window.innerWidth,f=window.innerHeight;if(!D||!b||!r||!r.particles)return null;D.updateMatrixWorld(!0),b.updateMatrixWorld(!0);let g=r.particles.treeHeight,M=r.particles.treeRadius,w=(C,L,A=0)=>{let R=new N(C,L,A).applyMatrix4(D.matrixWorld).project(b);return[(R.x*.5+.5)*o,(1-(R.y*.5+.5))*f]},y=[];for(let C=0;C<=8;C++){let L=C/8,A=-g/2+3.8+L*(g-4.5),R=4-L*1.1,j=M*Math.pow(1-L,.86)+.18,H=A-R*.52,B=w(0,H),X=w(j*1.02,H),re=w(0,A);y.push({cy:B[1],top:re[1],hw:Math.abs(X[0]-B[0]),t:L})}y.sort((C,L)=>L.cy-C.cy);let T=w(0,g/2+1.45,0),P=w(0,-g/2+3.8-4*.52,0);return{cx:w(0,0,0)[0],topY:T[1],bottomY:P[1],tiers:y,w:o,h:f}},Et=function(){let o=JSON.parse(localStorage.getItem("v16_text_config")),f=G(),g=o&&o.line1==="把回忆，"&&o.line2==="藏进一树星光。"&&(o.fontKey||"style1")==="style1"||o&&o.line1==="Merry Christmas"&&typeof o.line2=="string"&&(o.line2.includes("折成一棵粉色的树")||o.line2.includes("极光与星海")||o.line2.includes("发光的树"));o&&!g?(document.getElementById("input-line1").value=o.line1||"",document.getElementById("input-line2").value=o.line2||"",document.getElementById("font-select").value=o.fontKey||"cyber",document.getElementById("slider-fontsize").value=o.size||100,document.getElementById("color-picker").value=o.color||"#ffd5ea",_t(o.fontKey,o.line1,o.line2,o.size,o.color)):(g&&localStorage.removeItem("v16_text_config"),document.getElementById("input-line1").value=f.line1,document.getElementById("input-line2").value=f.line2,document.getElementById("font-select").value="cyber",document.getElementById("color-picker").value="#e8f3ff",_t("cyber",f.line1,f.line2,100,"#e8f3ff"))},_t=function(o,f,g,M,w){let y=l[o]||l.style1,T=document.getElementById("display-line1"),P=document.getElementById("display-line2"),C=document.getElementById("title-container"),L=Number(M)||100;if(C.classList.toggle("cyber-copy",o==="cyber"),T.innerText=f,P.innerText=g,T.style.color=w,P.style.color=w,T.style.textTransform=y.transform,P.style.textTransform=y.transform,o==="cyber"){C.style.fontFamily="'Great Vibes','Snell Roundhand',cursive",T.style.fontFamily="'Great Vibes','Snell Roundhand',cursive",P.style.fontFamily="'Ma Shan Zheng','STKaiti','KaiTi',cursive",T.style.fontSize=(tt?.37:.52)*L+"px",P.style.fontSize=(tt?.17:.185)*L+"px",T.style.letterSpacing="1px",P.style.letterSpacing=tt?"2px":"3px",T.style.lineHeight="1.15",P.style.lineHeight=tt?"1.55":"1.75",T.style.whiteSpace="nowrap",P.style.whiteSpace="pre-line",P.style.marginTop=tt?"8px":"20px",P.style.opacity=".88",T.style.textShadow="0 0 20px rgba(124,190,255,.34), 0 0 42px rgba(255,221,157,.12)",P.style.textShadow="0 0 12px rgba(138,199,255,.24), 0 1px 2px rgba(1,6,18,.85)";return}C.style.fontFamily=y.font,T.style.fontFamily="inherit",P.style.fontFamily="inherit",T.style.letterSpacing=y.spacing,P.style.letterSpacing=y.spacing,T.style.textShadow=y.shadow,P.style.textShadow=y.shadow,T.style.lineHeight="1.45",P.style.lineHeight="1.45",T.style.whiteSpace="nowrap",P.style.whiteSpace="pre-line",P.style.marginTop="2px",P.style.opacity="1";let A=tt?.34:.48;T.style.fontSize=A*L+"px",P.style.fontSize=A*L+"px"},Ct=function(){if(!(ii||!J.src))try{zi||(zi=new(window.AudioContext||window.webkitAudioContext));let o=zi.createMediaElementSource(J);ii=zi.createAnalyser(),ii.fftSize=256,ii.smoothingTimeConstant=.78,o.connect(ii),ii.connect(zi.destination),bi=new Uint8Array(ii.frequencyBinCount)}catch(o){console.warn("audio analyser unavailable",o),ii=null}},wt=function(){Ct(),zi&&zi.state==="suspended"&&zi.resume()},Vt=function(o){document.getElementById("play-btn").innerText=o?"⏸":"⏯"},Kt=function(){let o=document.getElementById("gesture-hint");if(!o)return;let g={TREE:"聚合 (圣诞树)",SCATTER:"散开 (粒子风暴)",HEART:"心愿 (爱心)",GALAXY:"星河 (漫游)",FOCUS:"放大照片"}[a.mode]||a.mode,M=typeof tt<"u"&&tt,w=window.__treeDebug&&window.__treeDebug.gestureState,y={TREE:"握拳",SCATTER:"张手",HEART:"比心🫰",GALAXY:"双手张开"},T={TREE:"圣诞树",SCATTER:"粒子风暴",HEART:"爱心",GALAXY:"星河"},P;if(a.gestureNotice&&performance.now()<a.gestureNoticeUntil)P=" · "+a.gestureNotice;else if(a.gestureLock){let A=w&&w.holdCandidate&&w.holdCandidate!==w.lockedMode&&w.holdMs>60?w.holdCandidate:null;if(A){let R=Math.min(99,Math.round(w.holdMs/Ut.switchHoldMs*100)),j=Math.max(0,(Ut.switchHoldMs-w.holdMs)/1e3);P=M?" · 🔒 保持"+y[A]+" "+R+"% → "+T[A]:" · 🔒 保持「"+y[A]+"」"+R+"%（再保持 "+j.toFixed(1)+" 秒 → "+T[A]+"）"}else{let R=a.mode==="GALAXY"?"，单手掌心✋朝向镜头，上下左右移动画面 · 双手左右开合缩放 · 单手捏合抓照片 · ☝ 食指左右滑换照片":a.mode==="SCATTER"?"，五指捏合缩小 / 五指张开放大":a.mode==="HEART"?"，移动手可移动爱心，五指捏合缩小 / 五指张开放大 / 滚轮或双手捏合缩放":"，☝ 单指画圈：花瓣随指尖从树底环绕到树顶";P=M?a.mode==="GALAXY"?" · 🔒 星河 · 上下左右移动画面 / 捏合抓照片 / ☝ 换照片":a.mode==="SCATTER"?" · 🔒 粒子风暴 · 五指捏合缩小 / 张开放大":a.mode==="HEART"?" · 🔒 爱心 · 五指捏合缩小 / 张开放大":" · 🔒 圣诞树 · ☝ 画圈召唤花瓣升腾":" · 🔒 已锁定："+g+R+" / 保持另一个手势约 1 秒直接切换"}}else a.mode==="FOCUS"?P=M?" · ☝ 食指左右滑换照片":" · ☝ 食指左右滑：左滑下一张 / 右滑上一张 · 握拳或张手可离开相框":a.mode==="GALAXY"?P=M?" · 上下左右移动画面 / 捏合抓照片 / ☝ 换照片":" · 单手掌心✋朝镜头，上下左右移画面 / 单手捏合抓照片 / ☝ 食指左右滑换照片 / 双手左右开合缩放":a.mode==="SCATTER"?P=M?" · 五指捏合缩小 / 张开放大":" · 五指捏合缩小 / 五指张开放大":a.mode==="HEART"?P=M?" · 五指捏合缩小 / 张开放大 / 移动手移爱心":" · 五指捏合缩小 / 五指张开放大 / 移动手可移动爱心":P=M?" · 可做手势选择 · ☝ 画圈召唤花瓣升腾":" · 未锁定，可做手势选择 · ☝ 单指画圈：花瓣随指尖从树底环绕到树顶";let C=typeof Xh=="function"?Xh():"",L="状态: "+g+P+C;o.innerText!==L&&(o.innerText=L)},en=function(){let o=document.getElementById("canvas-container");E=new ba;let f=document.createElement("canvas");f.width=768,f.height=768;let g=f.getContext("2d"),M=g.createRadialGradient(414,300,22,384,384,590);M.addColorStop(0,"#3d695e"),M.addColorStop(.28,"#335f55"),M.addColorStop(.55,"#2b5149"),M.addColorStop(.8,"#22413b"),M.addColorStop(1,"#17322e"),g.fillStyle=M,g.fillRect(0,0,768,768);let w=Dt(17170);for(let T=0;T<8200;T++){let P=w()*768,C=w()*768,L=.012+w()*.024;g.fillStyle=w()<.54?`rgba(214,238,226,${L})`:`rgba(8,30,27,${L})`,g.fillRect(P,C,1+w()*1.6,1+w()*1.6)}let y=new Sn(f);y.colorSpace=Qt,E.background=y,E.fog=new ko(1982779,.00125),b=new Ei(42,window.innerWidth/window.innerHeight,.1,1e3),b.position.set(0,tt?1:2,tt?68:48),x=new ps({antialias:!tt,alpha:!1,powerPreference:"high-performance"}),x.setSize(window.innerWidth,window.innerHeight),x.setPixelRatio(Math.min(window.devicePixelRatio,tt?1.25:1.5)),x.toneMapping=Ah,x.toneMappingExposure=1.06,o.appendChild(x.domElement),D=new kt,D.position.set(0,tt?-2.2:2.35,0),E.add(D)},wn=function(){let o=new xa(x);E.environment=o.fromScene(new pl,.04).texture},$t=function(){E.add(new el(16773338,.88));let o=new ar(16763257,2.2,26);o.position.set(0,4,7),D.add(o);let f=new Ss(16770227,720);f.position.set(26,36,42),f.angle=.52,f.penumbra=.55,E.add(f);let g=new Ss(10999237,380);g.position.set(-28,16,22),E.add(g);let M=new $o(16773595,.82);M.position.set(0,0,50),E.add(M)},oi=function(){let o=new ul(E,b),f=new La(new Ne(window.innerWidth,window.innerHeight),1.5,.4,.85);f.threshold=.66,f.strength=tt?.46:.6,f.radius=.58,I=new dl(x),I.addPass(o),I.addPass(f)},Oi=function(){let o=(bt,vi=!1)=>{let Wt=new Sn(bt);return Wt.colorSpace=Qt,Wt.needsUpdate=!0,vi&&(Wt.wrapS=Wt.wrapT=ds),Wt},f=document.createElement("canvas");f.width=128,f.height=128;let g=f.getContext("2d");g.fillStyle="#ffffff",g.fillRect(0,0,128,128),g.fillStyle="#880000",g.beginPath();for(let bt=-128;bt<256;bt+=32)g.moveTo(bt,0),g.lineTo(bt+32,128),g.lineTo(bt+16,128),g.lineTo(bt-16,0);g.fill(),de=o(f,!0),de.repeat.set(3,3);let M=document.createElement("canvas");M.width=256,M.height=256;let w=M.getContext("2d"),y=w.createRadialGradient(128,128,0,128,128,128);y.addColorStop(0,"rgba(255,255,255,1)"),y.addColorStop(.15,"rgba(255,246,220,.68)"),y.addColorStop(.42,"rgba(255,205,125,.18)"),y.addColorStop(1,"rgba(255,177,82,0)"),w.fillStyle=y,w.fillRect(0,0,256,256),Ce=o(M);let T=document.createElement("canvas");T.width=128,T.height=128;let P=T.getContext("2d"),C=P.createRadialGradient(64,64,0,64,64,64);C.addColorStop(0,"rgba(255,255,255,1)"),C.addColorStop(.12,"rgba(255,247,226,.95)"),C.addColorStop(.34,"rgba(255,216,140,.30)"),C.addColorStop(1,"rgba(255,188,94,0)"),P.fillStyle=C,P.fillRect(0,0,128,128),Ge=o(T);let L=(bt,vi,Wt,nn,Cn,Pn,Xa)=>{bt.beginPath();for(let Xn=0;Xn<10;Xn++){let Or=-Math.PI/2+Xn*Math.PI/5,Nr=Xn%2===0?nn:Cn,ja=vi+Math.cos(Or)*Nr,Ya=Wt+Math.sin(Or)*Nr;Xn===0?bt.moveTo(ja,Ya):bt.lineTo(ja,Ya)}bt.closePath(),bt.fillStyle=Pn,Xa&&(bt.strokeStyle=Xa,bt.lineWidth=Math.max(2,nn*.045),bt.stroke()),bt.fill()},A=document.createElement("canvas");A.width=256,A.height=256;let R=A.getContext("2d");R.drawImage(M,32,32,192,192),R.save(),R.shadowColor="#ffd47c",R.shadowBlur=26,L(R,128,128,78,32,"#fff1bd","#ffd37a"),R.restore(),L(R,128,128,43,18,"#ffffff",null),Me=o(A);let j=document.createElement("canvas");j.width=128,j.height=128;let H=j.getContext("2d");H.clearRect(0,0,128,128),H.save(),H.translate(64,64);let B=H.createLinearGradient(0,-46,0,46);B.addColorStop(0,"#ffe7f1"),B.addColorStop(.45,"#ffc0d9"),B.addColorStop(1,"#ff8fbe"),H.fillStyle=B,H.shadowColor="rgba(255,150,190,.55)",H.shadowBlur=10,H.beginPath(),H.moveTo(0,-46),H.bezierCurveTo(27,-30,31,9,0,46),H.bezierCurveTo(-31,9,-27,-30,0,-46),H.closePath(),H.fill(),H.shadowBlur=0,H.globalAlpha=.55;let X=H.createLinearGradient(0,-30,0,24);X.addColorStop(0,"rgba(255,255,255,.92)"),X.addColorStop(1,"rgba(255,255,255,0)"),H.fillStyle=X,H.beginPath(),H.moveTo(0,-30),H.bezierCurveTo(15,-18,17,5,0,24),H.bezierCurveTo(-17,5,-15,-18,0,-30),H.closePath(),H.fill(),H.restore(),ye=o(j);let re=document.createElement("canvas");re.width=512,re.height=512;let ne=re.getContext("2d"),_e=ne.createRadialGradient(256,256,0,256,256,256);_e.addColorStop(0,"rgba(255,249,224,.96)"),_e.addColorStop(.17,"rgba(255,214,120,.52)"),_e.addColorStop(.48,"rgba(255,170,60,.13)"),_e.addColorStop(1,"rgba(255,150,40,0)"),ne.fillStyle=_e,ne.fillRect(0,0,512,512),ne.save(),ne.shadowColor="#ffce5a",ne.shadowBlur=42;let Ue=ne.createRadialGradient(256,248,6,256,256,175);Ue.addColorStop(0,"#fffbe8"),Ue.addColorStop(.42,"#ffedaa"),Ue.addColorStop(.74,"#f4c348"),Ue.addColorStop(1,"#d3931d"),L(ne,256,256,176,61,Ue,"#ffe9a0"),ne.restore(),ne.save(),ne.shadowColor="#fff6d0",ne.shadowBlur=16,L(ne,256,256,92,34,"rgba(255,250,226,.92)",null),ne.restore(),ce=o(re);let Be=document.createElement("canvas");Be.width=512,Be.height=128;let Le=Be.getContext("2d"),ue=Le.createLinearGradient(0,0,512,0);ue.addColorStop(0,"rgba(255,196,96,0)"),ue.addColorStop(.28,"rgba(255,211,126,.14)"),ue.addColorStop(.465,"rgba(255,239,197,.86)"),ue.addColorStop(.5,"rgba(255,255,255,1)"),ue.addColorStop(.535,"rgba(255,239,197,.86)"),ue.addColorStop(.72,"rgba(255,211,126,.14)"),ue.addColorStop(1,"rgba(255,196,96,0)"),Le.fillStyle=ue,Le.fillRect(0,58,512,12);let W=Le.createLinearGradient(0,0,0,128);W.addColorStop(0,"rgba(0,0,0,0)"),W.addColorStop(.43,"rgba(0,0,0,.16)"),W.addColorStop(.5,"rgba(0,0,0,1)"),W.addColorStop(.57,"rgba(0,0,0,.16)"),W.addColorStop(1,"rgba(0,0,0,0)"),Le.globalCompositeOperation="destination-in",Le.fillStyle=W,Le.fillRect(0,0,512,128),ge=o(Be);let he=document.createElement("canvas");he.width=256,he.height=256;let te=he.getContext("2d"),ke=(bt,vi,Wt)=>{te.save(),te.translate(128,128),te.strokeStyle=bt,te.lineWidth=vi,te.lineCap="round",te.shadowColor="#cfe9df",te.shadowBlur=Wt;for(let nn=0;nn<6;nn++)te.save(),te.rotate(nn*Math.PI/3),te.beginPath(),te.moveTo(0,-106),te.lineTo(0,106),te.moveTo(0,-68),te.lineTo(-22,-88),te.moveTo(0,-68),te.lineTo(22,-88),te.moveTo(0,-40),te.lineTo(-17,-56),te.moveTo(0,-40),te.lineTo(17,-56),te.stroke(),te.restore();te.restore()};ke("#b9dfd1",12,16),ke("#ffffff",6,8),te.fillStyle="#ffffff",te.beginPath(),te.arc(128,128,11,0,Math.PI*2),te.fill(),Xe=o(he);let rt=document.createElement("canvas");rt.width=256,rt.height=256;let Oe=rt.getContext("2d");Oe.save(),Oe.shadowColor="#ffd77d",Oe.shadowBlur=20;let ot=Oe.createLinearGradient(66,75,190,210);ot.addColorStop(0,"#fff3bd"),ot.addColorStop(.38,"#e9b954"),ot.addColorStop(.72,"#c7892d"),ot.addColorStop(1,"#ffe29a"),Oe.strokeStyle="#ffe4a0",Oe.lineWidth=13,Oe.beginPath(),Oe.arc(128,66,21,Math.PI*1.02,Math.PI*1.98),Oe.stroke(),Oe.fillStyle=ot,Oe.beginPath(),Oe.moveTo(102,92),Oe.bezierCurveTo(89,110,90,143,74,173),Oe.quadraticCurveTo(60,185,52,185),Oe.quadraticCurveTo(128,203,204,185),Oe.quadraticCurveTo(196,185,182,173),Oe.bezierCurveTo(166,143,167,110,154,92),Oe.quadraticCurveTo(128,75,102,92),Oe.closePath(),Oe.fill(),Oe.strokeStyle="rgba(255,244,197,.72)",Oe.lineWidth=5,Oe.beginPath(),Oe.moveTo(88,170),Oe.quadraticCurveTo(128,184,168,170),Oe.stroke(),Oe.restore(),Oe.fillStyle="#f3bf5b",Oe.beginPath(),Oe.arc(128,199,13,0,Math.PI*2),Oe.fill(),z=o(rt);let st=document.createElement("canvas");st.width=256,st.height=256;let He=st.getContext("2d");He.save(),He.shadowColor="rgba(255,228,176,.82)",He.shadowBlur=20;let Lt=He.createLinearGradient(70,45,190,225);Lt.addColorStop(0,"#fffdf5"),Lt.addColorStop(.38,"#fff2d6"),Lt.addColorStop(.72,"#e2c285"),Lt.addColorStop(1,"#a9864e"),He.fillStyle=Lt,He.beginPath(),He.moveTo(128,26),He.bezierCurveTo(154,70,198,112,193,164),He.bezierCurveTo(188,214,159,232,128,232),He.bezierCurveTo(97,232,68,214,63,164),He.bezierCurveTo(58,112,102,70,128,26),He.closePath(),He.fill(),He.restore(),He.fillStyle="rgba(255,255,255,.48)",He.beginPath(),He.moveTo(128,43),He.lineTo(151,112),He.lineTo(128,194),He.lineTo(108,112),He.closePath(),He.fill(),He.fillStyle="rgba(255,255,255,.22)",He.beginPath(),He.moveTo(75,151),He.lineTo(108,112),He.lineTo(128,194),He.lineTo(83,197),He.closePath(),He.fill(),He.fillStyle="rgba(86,61,28,.16)",He.beginPath(),He.moveTo(181,151),He.lineTo(151,112),He.lineTo(128,194),He.lineTo(173,197),He.closePath(),He.fill(),He.strokeStyle="rgba(255,255,255,.78)",He.lineWidth=5,He.beginPath(),He.moveTo(128,31),He.bezierCurveTo(154,72,194,114,190,164),He.stroke(),F=o(st);let De=document.createElement("canvas");De.width=256,De.height=256;let Q=De.getContext("2d");Q.save(),Q.shadowColor="rgba(255,255,255,.65)",Q.shadowBlur=14;let Se=Q.createRadialGradient(102,92,10,128,132,102);Se.addColorStop(0,"#ffffff"),Se.addColorStop(.28,"#f2f2f2"),Se.addColorStop(.62,"#b9b9b9"),Se.addColorStop(1,"#6e6e6e"),Q.fillStyle=Se,Q.beginPath(),Q.arc(128,136,94,0,Math.PI*2),Q.fill(),Q.restore(),Q.fillStyle="rgba(255,255,255,.85)",Q.beginPath(),Q.ellipse(98,98,26,16,-.6,0,Math.PI*2),Q.fill(),Q.fillStyle="rgba(255,255,255,.3)",Q.beginPath(),Q.ellipse(158,178,20,11,-.5,0,Math.PI*2),Q.fill(),Q.fillStyle="#d8d8d8",Q.fillRect(116,30,24,16),Q.strokeStyle="#a8a8a8",Q.lineWidth=3,Q.strokeRect(116,30,24,16),Q.strokeStyle="#e8e8e8",Q.lineWidth=5,Q.beginPath(),Q.arc(128,26,10,Math.PI,Math.PI*2),Q.stroke(),Z=o(De);let Ee=document.createElement("canvas");Ee.width=256,Ee.height=256;let Fe=Ee.getContext("2d");Fe.save(),Fe.translate(148,128),Fe.shadowColor="rgba(255,220,220,.55)",Fe.shadowBlur=10,Fe.strokeStyle="#fdfdfd",Fe.lineWidth=32,Fe.lineCap="round",Fe.beginPath(),Fe.moveTo(0,96),Fe.lineTo(0,-52),Fe.arc(-44,-52,44,0,Math.PI,!0),Fe.stroke(),Fe.strokeStyle="#d92b1f",Fe.lineWidth=32,Fe.setLineDash([24,20]),Fe.beginPath(),Fe.moveTo(0,96),Fe.lineTo(0,-52),Fe.arc(-44,-52,44,0,Math.PI,!0),Fe.stroke(),Fe.restore(),fe=o(Ee);let $e=document.createElement("canvas");$e.width=128,$e.height=128;let Ve=$e.getContext("2d");Ve.fillStyle="#ffffff",Ve.strokeStyle="#b8b8b8",Ve.lineWidth=3,Ve.beginPath(),Ve.moveTo(64,58),Ve.bezierCurveTo(30,26,10,40,18,64),Ve.bezierCurveTo(22,82,44,84,64,62),Ve.closePath(),Ve.fill(),Ve.stroke(),Ve.beginPath(),Ve.moveTo(64,58),Ve.bezierCurveTo(98,26,118,40,110,64),Ve.bezierCurveTo(106,82,84,84,64,62),Ve.closePath(),Ve.fill(),Ve.stroke(),Ve.beginPath(),Ve.moveTo(58,66),Ve.lineTo(44,104),Ve.lineTo(56,100),Ve.lineTo(62,74),Ve.closePath(),Ve.fill(),Ve.stroke(),Ve.beginPath(),Ve.moveTo(70,66),Ve.lineTo(84,104),Ve.lineTo(72,100),Ve.lineTo(66,74),Ve.closePath(),Ve.fill(),Ve.stroke(),Ve.beginPath(),Ve.arc(64,60,10,0,Math.PI*2),Ve.fillStyle="#f4f4f4",Ve.fill(),Ve.stroke(),Ae=o($e);let Ke=document.createElement("canvas");Ke.width=512,Ke.height=256;let We=Ke.getContext("2d");We.clearRect(0,0,512,256);let Mt=Dt(17171);We.lineCap="round",We.lineJoin="round",We.strokeStyle="#263b2b",We.lineWidth=7,We.beginPath(),We.moveTo(7,130),We.bezierCurveTo(150,116,340,142,503,127),We.stroke(),We.strokeStyle="#61734a",We.lineWidth=2,We.beginPath(),We.moveTo(10,126),We.bezierCurveTo(154,112,340,137,500,123),We.stroke();let Mi=["#143b2d","#1c4c37","#255d42","#326f4d","#477f59","#628e63"];for(let bt=.03;bt<1;bt+=.032){let vi=20+bt*455,Wt=130+Math.sin(bt*4.1)*12,nn=(22+Math.pow(Math.sin(Math.PI*Math.min(1,bt*1.02)),.68)*88)*(.76+Mt()*.28);for(let Cn of[-1,1]){if(Mt()<.14)continue;let Pn=nn*(.62+Mt()*.38),Xa=vi+Pn*(.36+Mt()*.24),Xn=Wt+Cn*Pn*(.68+Mt()*.2);We.strokeStyle=Mt()<.5?"#314a31":"#4a5d39",We.lineWidth=2.1+Mt()*1.3,We.beginPath(),We.moveTo(vi,Wt),We.quadraticCurveTo(vi+Pn*.24,Wt+Cn*Pn*.35,Xa,Xn),We.stroke();for(let Or=0;Or<11;Or++){let Nr=Or/10,ja=vi+(Xa-vi)*Nr,Ya=Wt+(Xn-Wt)*Nr+Cn*Math.sin(Nr*Math.PI)*5;for(let Fl=0;Fl<2;Fl++){let vd=(Fl?.5:-.5)+(Mt()-.5)*.36,yd=7+Mt()*15;We.strokeStyle=Mi[Math.min(Mi.length-1,Math.floor(Mt()*Mi.length))],We.globalAlpha=.72+Mt()*.25,We.lineWidth=1.1+Mt()*1.85,We.beginPath(),We.moveTo(ja,Ya),We.lineTo(ja+Math.cos(vd)*yd+(Mt()-.5)*3,Ya+Math.sin(vd)*yd+Cn*2.5),We.stroke()}}We.globalAlpha=1}}for(let bt=0;bt<720;bt++){let vi=10+Mt()*496,Wt=Math.sin(Math.PI*Math.min(1,vi/512))*.68+.28,nn=130+(Mt()-.5)*170*Wt,Cn=-Math.PI*.5+(Mt()-.5)*2.75,Pn=10+Mt()*20;We.strokeStyle=Mi[Math.floor(Mt()*Mi.length)],We.globalAlpha=.42+Mt()*.42,We.lineWidth=1.2+Mt()*2.1,We.beginPath(),We.moveTo(vi,nn),We.lineTo(vi+Math.cos(Cn)*Pn,nn+Math.sin(Cn)*Pn),We.stroke()}We.globalAlpha=1,q=o(Ke);let Bi=document.createElement("canvas");Bi.width=512,Bi.height=96;let Ft=Bi.getContext("2d"),Pi=Ft.createLinearGradient(0,0,0,96);Pi.addColorStop(0,"#d9ccb0"),Pi.addColorStop(.14,"#f7efdc"),Pi.addColorStop(.5,"#f3ead5"),Pi.addColorStop(.86,"#f7efdc"),Pi.addColorStop(1,"#d2c3a6"),Ft.fillStyle=Pi,Ft.fillRect(0,0,512,96);for(let bt=16;bt<82;bt+=5)Ft.fillStyle=bt%10===1?"rgba(255,255,255,.20)":"rgba(159,132,91,.10)",Ft.fillRect(0,bt,512,1);Ft.fillStyle="#b82e28",Ft.fillRect(0,0,512,13),Ft.fillRect(0,83,512,13),Ft.fillStyle="#8d1f1d",Ft.fillRect(0,0,512,3),Ft.fillRect(0,93,512,3),Ft.fillStyle="#d7aa58",Ft.fillRect(0,15,512,3),Ft.fillRect(0,78,512,3),Ft.fillStyle="rgba(255,255,255,.28)",Ft.fillRect(0,22,512,2);for(let bt=32;bt<512;bt+=64)Ft.fillStyle="rgba(115,89,56,.15)",Ft.fillRect(bt,20,1,56),Ft.fillStyle="rgba(255,255,255,.2)",Ft.fillRect(bt+2,20,1,56);ve=o(Bi,!0)},Dt=function(o){let f=o>>>0;return()=>(f=Math.imul(f,1664525)+1013904223>>>0,f/4294967296)},Pt=function(o,f,g="star"){let M=()=>Math.sqrt(-2*Math.log(Math.max(1e-6,f())))*Math.cos(Math.PI*2*f()),w=Math.PI*2;if(g==="foreground")return o.set((f()*2-1)*30,-20+f()*40,10+f()*8),o;if(g==="deep"){let A=13+Math.pow(f(),.7)*26,R=f()*w;return o.set(Math.cos(R)*A*1.05,-22+f()*44,Math.sin(R)*A*.9-20-f()*8),o}if(g==="halo"){let A=1.6+Math.pow(f(),.8)*8.5,R=f()*w;return o.set(Math.cos(R)*A,-22+f()*46,Math.sin(R)*A-1.5),o}let y=f()<.5?0:Math.PI,T=f()<.74,P=7+Math.pow(f(),.78)*22,C=-22+f()*46,L=T?y+(C+22)*.052-P*.048+M()*.48:f()*w+M()*.4;return o.set(Math.cos(L)*P*1.06,C,Math.sin(L)*P*.94),o},Ot=function(){return new Yt({transparent:!0,depthWrite:!1,blending:ht,side:Hi,toneMapped:!1,uniforms:{uTime:{value:0},uFade:{value:0},uStrength:{value:1}},vertexShader:"varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}",fragmentShader:`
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
                    }`})},Lr=function({z:o,baseY:f,width:g,maxPeak:M,seed:w,bottomColor:y,midColor:T,topColor:P,opacity:C}){let L=Dt(w),A=tt?88:148,R=g/(A-1),j=-g/2,H=[];for(let Se of[-1,1])for(let Ee=0;Ee<6;Ee++){let Fe=Se*g*(.075+L()*.39),$e=Ee===0?1:Ee===1?.82:.36+L()*.34;H.push({x:Fe,h:M*$e*(.76+L()*.25),w:M*(Ee<2?1.55+L()*.55:.88+L()*.5)})}H.push({x:-g*.035,h:M*.23,w:M*1.25},{x:g*.07,h:M*.19,w:M*1.05});let B=[];for(let Se=0;Se<A;Se++){let Ee=j+Se*R,Fe=Math.abs(Ee)/(g*.5),$e=M*(.065+.045*Math.min(1,Fe));for(let Ve of H){let Ke=Ve.h*Math.max(0,1-Math.abs(Ee-Ve.x)/Ve.w);Ke>$e&&($e=Ke)}$e*=.93+.055*Math.sin(Ee*1.17+w*.13)+.035*Math.sin(Ee*2.83+w*.07),$e+=Math.abs(Math.sin(Ee*1.62+w))*M*.032*(.22+Fe),Se%3===0&&($e*=1.04+L()*.055),B.push(Math.max(M*.025,$e))}let X=[0,.3,.62,.86,1],re=[],ne=[],_e=[],Ue=new je,Be=new je(y),Le=new je(T),ue=new je(P);for(let Se=0;Se<A;Se++){let Ee=j+Se*R,Fe=B[Se],$e=St.clamp((Fe/M-.18)/.58,0,1);for(let Ve=0;Ve<X.length;Ve++){let Ke=X[Ve],We=Ve===3?Math.sin(Ee*2.1+w)*.22:Math.sin(Ee*1.13+w*.7+Ve)*.1;re.push(Ee+Math.sin(Ee*1.7+Ve)*.18,f+Fe*Ke+We,o),Ve===0?Ue.copy(Be):Ve===1?Ue.copy(Be).lerp(Le,.5):Ve===2?Ue.copy(Le).lerp(ue,.18):Ue.copy(Le).lerp(ue,.5+$e*.38),Ue.offsetHSL(0,0,(L()-.5)*.035),ne.push(Ue.r,Ue.g,Ue.b)}}for(let Se=0;Se<A-1;Se++)for(let Ee=0;Ee<X.length-1;Ee++){let Fe=Se*5+Ee,$e=(Se+1)*5+Ee,Ve=Se*5+Ee+1,Ke=(Se+1)*5+Ee+1;(Se+Ee)%2===0?_e.push(Fe,$e,Ve,$e,Ke,Ve):_e.push(Fe,$e,Ke,Fe,Ke,Ve)}let W=new ft;W.setAttribute("position",new dt(re,3)),W.setAttribute("color",new dt(ne,3)),W.setIndex(_e);let he=W.toNonIndexed();W.dispose();let te=he.attributes.color;for(let Se=0;Se<te.count;Se+=3){let Ee=.85+L()*.22;for(let Fe=0;Fe<3;Fe++){let $e=(Se+Fe)*3;te.array[$e]*=Ee,te.array[$e+1]*=Ee,te.array[$e+2]*=Math.min(1.25,Ee*1.04)}}te.needsUpdate=!0;let ke=new li({vertexColors:!0,transparent:!0,opacity:C,depthWrite:!1,depthTest:!1,toneMapped:!1,fog:!1,side:Hi});ke.userData.baseOpacity=C;let rt=new pt(he,ke);rt.renderOrder=-12;let Oe=new kt;Oe.add(rt);let ot=tt?90:210,st=new Float32Array(ot*3),He=new Float32Array(ot*3),Lt=new je;for(let Se=0;Se<ot;Se++){let Ee=Math.floor(L()*(A-1)),Fe=.28+L()*.72,$e=B[Ee]*Fe,Ve=j+Ee*R+(L()-.5)*R;st[Se*3]=Ve,st[Se*3+1]=f+$e+.25,st[Se*3+2]=o+.55+L()*.3,Lt.set(L()<.34?15398143:10274047).multiplyScalar(.58+L()*.34),He[Se*3]=Lt.r,He[Se*3+1]=Lt.g,He[Se*3+2]=Lt.b}let De=new ft;De.setAttribute("position",new it(st,3)),De.setAttribute("color",new it(He,3));let Q=new hi(De,new fi({map:Ge,size:.6,vertexColors:!0,transparent:!0,opacity:.34,blending:ht,depthWrite:!1,depthTest:!1,sizeAttenuation:!0,toneMapped:!1,fog:!1}));return Q.userData.baseOpacity=.34,Q.renderOrder=-11,Oe.add(Q),Oe},Ls=function(){return new Yt({depthWrite:!1,depthTest:!1,transparent:!0,toneMapped:!1,side:Hi,uniforms:{uTime:{value:0},uFade:{value:0},uRippleA:{value:new zt(0,0,9,0)},uRippleB:{value:new zt(0,0,9,0)}},vertexShader:"varying vec3 vWorld;void main(){vec4 world=modelMatrix*vec4(position,1.0);vWorld=world.xyz;gl_Position=projectionMatrix*viewMatrix*world;}",fragmentShader:`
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
                    }`})},fl=function(){return new Yt({transparent:!0,depthWrite:!1,depthTest:!1,blending:ht,side:Hi,toneMapped:!1,fog:!1,uniforms:{uTime:{value:0},uFade:{value:0},uStrength:{value:1}},vertexShader:"varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}",fragmentShader:`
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
                    }`})},Gn=function({z:o,baseY:f,width:g,maxPeak:M,seed:w,bottomColor:y,midColor:T,topColor:P,opacity:C}){let L=M+8,A=new Yt({transparent:!0,depthWrite:!1,depthTest:!1,toneMapped:!1,fog:!1,side:Hi,uniforms:{uSeed:{value:w*.0137},uHeight:{value:L},uPeak:{value:M},uFade:{value:1},uLow:{value:new je(y)},uMid:{value:new je(T)},uHigh:{value:new je(P)}},vertexShader:"varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}",fragmentShader:`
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
                    }`});A.userData.baseOpacity=C;let R=new pt(new Ri(g,L,1,1),A);R.position.set(0,f+L*.5,o),R.frustumCulled=!1;let j=new kt;return j.add(R),j},ml=function(){return new Yt({depthWrite:!1,depthTest:!1,transparent:!0,toneMapped:!1,fog:!1,side:Hi,uniforms:{uTime:{value:0},uFade:{value:0},uRippleA:{value:new zt(0,0,9,0)},uRippleB:{value:new zt(0,0,9,0)}},vertexShader:"varying vec3 vWorld;void main(){vec4 world=modelMatrix*vec4(position,1.0);vWorld=world.xyz;gl_Position=projectionMatrix*viewMatrix*world;}",fragmentShader:`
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
                    }`})},gl=function(){let o=new kt;o.name="ReferenceWinterScene",E.add(o);let f=tt?-16:-13.65,g=new Yt({transparent:!1,depthWrite:!1,depthTest:!1,toneMapped:!1,fog:!1,uniforms:{uBlend:{value:0}},vertexShader:"varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}",fragmentShader:`
                    uniform float uBlend;varying vec2 vUv;
                    float hash21(vec2 p){p=fract(p*vec2(234.34,435.345));p+=dot(p,p+34.23);return fract(p.x*p.y);}
                    void main(){
                        vec2 p=vUv-.5;float r=length(p*vec2(1.0,1.22));
                        vec3 teal=mix(vec3(.22,.395,.355),vec3(.075,.175,.155),smoothstep(.02,.72,r));
                        vec3 night=mix(vec3(.008,.017,.046),vec3(.002,.006,.020),smoothstep(.10,.72,r));
                        night+=vec3(.010,.019,.042)*exp(-pow((vUv.y-.25)*4.8,2.0));
                        float dust=hash21(floor(vUv*vec2(620.0,360.0)))*.0025;
                        gl_FragColor=vec4(mix(teal,night,uBlend)-dust*uBlend,1.0);
                    }`}),M=new pt(new Ri(210,125),g);M.position.set(0,0,-120),M.frustumCulled=!1,M.renderOrder=-100,M.visible=!1,E.add(M);let w=fl(),y=new pt(new Ri(tt?270:235,96),w);y.position.set(0,tt?26:25,-121),y.renderOrder=-17,o.add(y);let T=tt?720:1750,P=new Float32Array(T*3),C=new Float32Array(T*3),L=new je,A=Dt(771877);for(let he=0;he<T;he++){P[he*3]=(A()-.5)*240,P[he*3+1]=f+12+Math.pow(A(),.72)*78,P[he*3+2]=-112+A()*4;let te=A();L.set(te<.5?14477823:te<.78?16777215:te<.92?10469618:16770736),L.multiplyScalar(.42+A()*.55),C[he*3]=L.r,C[he*3+1]=L.g,C[he*3+2]=L.b}let R=new ft;R.setAttribute("position",new it(P,3)),R.setAttribute("color",new it(C,3));let j=new hi(R,new fi({map:Ge,size:tt?.95:1.18,vertexColors:!0,transparent:!0,opacity:.92,blending:ht,depthWrite:!1,depthTest:!1,sizeAttenuation:!0,toneMapped:!1,fog:!1}));j.renderOrder=-22,o.add(j);let H=Gn({z:-126,baseY:f,width:340,maxPeak:23,seed:337,bottomColor:463654,midColor:1057087,topColor:3100543,opacity:.4});H.renderOrder=-15,o.add(H);let B=Gn({z:-109,baseY:f,width:305,maxPeak:25,seed:4207,bottomColor:397343,midColor:859449,topColor:3692676,opacity:.96});B.renderOrder=-14,o.add(B);let X=Gn({z:-89,baseY:f,width:255,maxPeak:18.5,seed:9913,bottomColor:331035,midColor:727344,topColor:2836077,opacity:1});X.renderOrder=-13,o.add(X),H.traverse(he=>{he.renderOrder=-15}),B.traverse(he=>{he.renderOrder=-14}),X.traverse(he=>{he.renderOrder=-13});let re=new Zt(new qt({map:Ce,color:3102096,transparent:!0,opacity:.22,blending:ht,depthWrite:!1,depthTest:!1,toneMapped:!1,fog:!1}));re.scale.set(300,7,1),re.position.set(0,f+3.2,-104),re.renderOrder=-11,o.add(re);let ne=ml(),_e=new pt(new Ri(320,210),ne);_e.rotation.x=-Math.PI/2,_e.position.set(0,f,-35),_e.renderOrder=-12,o.add(_e);let Ue=new Zt(new qt({map:Ce,color:4157365,transparent:!0,opacity:.34,blending:ht,depthWrite:!1,depthTest:!1,toneMapped:!1,fog:!1}));Ue.scale.set(190,8,1),Ue.position.set(0,f+2.2,-112),Ue.renderOrder=-10,o.add(Ue);let Be=new kt;Be.visible=!1,o.add(Be);let Le=new Zt(new qt({map:Ce,color:7913471,transparent:!0,opacity:.42,blending:ht,depthWrite:!1,depthTest:!1,toneMapped:!1,fog:!1}));Le.scale.set(6,6,1),Be.add(Le);let ue=new Zt(new qt({map:Ge,color:15003647,transparent:!0,opacity:1,blending:ht,depthWrite:!1,depthTest:!1,toneMapped:!1,fog:!1}));ue.scale.set(1.8,1.8,1),ue.renderOrder=4,Be.add(ue);let W=[];for(let he=0;he<8;he++){let te=new Zt(new qt({map:he<2?Me:Ce,color:he<2?16770222:8043007,transparent:!0,opacity:0,blending:ht,depthWrite:!1,depthTest:!1,toneMapped:!1,fog:!1}));te.renderOrder=3,Be.add(te),W.push(te)}return{group:o,skyPlane:M,baseY:f,auroraMaterial:w,lakeMaterial:ne,skyStars:j,hazeMountains:H,farMountains:B,nearMountains:X,footHaze:re,horizonGlow:Ue,fallingStar:Be,fallStarCore:ue,fallStarGlow:Le,fallTrail:W,rippleA:ne.uniforms.uRippleA.value,rippleB:ne.uniforms.uRippleB.value,lastImpactCycle:-1}},vl=function(o,f,g=Je){let M=mt;if(!M||Je<=.002)return;M.auroraMaterial.uniforms.uTime.value=o,M.lakeMaterial.uniforms.uTime.value=o,M.auroraMaterial.uniforms.uFade.value=g,M.auroraMaterial.uniforms.uStrength.value=.72,M.lakeMaterial.uniforms.uFade.value=g,M.rippleA.z<6.5&&(M.rippleA.z+=f),M.rippleB.z<6.5&&(M.rippleB.z+=f);let w=14,y=(o-.8)/w,T=Math.floor(y),P=y-T,C=.15,L=3.65,A=T>=0&&P>=C&&P<=L+.08;if(M.fallingStar.visible=A&&g>.55,A){let R=St.clamp((P-C)/(L-C),0,1),j=Math.pow(R,1.55),H=T%2===0?-1:1,B=H*2.8,X=M.baseY+43,re=-76,ne=H*(tt?10.5:14),_e=M.baseY+.25,Ue=-22,Be=(W,he)=>{let te=Math.pow(he,1.55);W.position.set(St.lerp(B,ne,te),St.lerp(X,_e,te*te),St.lerp(re,Ue,te))},Le=j;M.fallStarCore.position.set(St.lerp(B,ne,Le),St.lerp(X,_e,Le*Le),St.lerp(re,Ue,Le)),M.fallStarGlow.position.copy(M.fallStarCore.position);let ue=St.smoothstep(R,.76,1);M.fallStarCore.scale.setScalar(1.8*(1-.34*R)),M.fallStarCore.material.opacity=(1-ue*.65)*g,M.fallStarGlow.scale.setScalar(6-1.5*R),M.fallStarGlow.material.opacity=.42*(1-ue*.5)*g,M.fallTrail.forEach((W,he)=>{let te=Math.max(0,j-he*.028);Be(W,te),W.visible=te>.015,W.scale.setScalar(Math.max(.55,(he<2?1.25:2.15)-he*.19)),W.material.opacity=Math.max(0,.4-he*.045)*(1-ue*.55)*g})}if(T>=0&&P>=L&&M.lastImpactCycle!==T){M.lastImpactCycle=T;let R=T%2===0?-1:1,j=R*(tt?10.5:14),H=-22;T%2===0?M.rippleA.set(j,H,0,1):M.rippleB.set(j,H,0,1)}},yl=function(){let o=new kt;o.name="WinterMemoriesBackground",E.add(o);let f=Dt(20261222),g=[],M=[],w=[],y=(B,X,re,ne,_e,Ue,Be)=>{let Le=new Zt(new qt({map:Ce,color:B,transparent:!0,opacity:ne,blending:ht,depthWrite:!1,depthTest:!0,toneMapped:!1,fog:!1}));Le.scale.set(X,re,1),Le.position.set(_e,Ue,Be),Le.renderOrder=-7,Le.userData.baseOpacity=ne,o.add(Le),w.push(Le)};y(16762485,34,9,.24,0,-10.8,-22),y(15266527,20,8,.12,0,2,-58),y(16767128,14,5,.16,-14,-7,-28),y(16767128,12,4.5,.14,15,-6.5,-27);let T=tt?34:82;for(let B=0;B<T;B++){let X=f(),re=X<.62,ne=X>=.62&&X<.83,_e=X>=.83&&X<.94,Ue=re?f()<.48?16758878:16765057:ne?16772294:_e?13625565:16777215,Be=new Zt(new qt({map:Ce,color:Ue,transparent:!0,opacity:.05+f()*.12,blending:ht,depthWrite:!1,depthTest:!0,toneMapped:!1,fog:!1})),Le=(f()-.5)*82,ue=-16+f()*46,W=-68+f()*46,he=1.1+Math.pow(f(),2.25)*6.4;Be.position.set(Le,ue,W),Be.scale.set(he,he,1),Be.renderOrder=-6,o.add(Be),g.push({sprite:Be,baseX:Le,baseY:ue,baseOpacity:Be.material.opacity,phase:f()*Math.PI*2,speed:.11+f()*.22,drift:.3+f()*.9,rise:.05+f()*.12})}let P=tt?70:220,C=new Float32Array(P*3),L=new Float32Array(P*3),A=new je;for(let B=0;B<P;B++){C[B*3]=(f()-.5)*118,C[B*3+1]=-16+f()*48,C[B*3+2]=-76+f()*55;let X=f();A.set(X<.38?16777215:X<.68?16772552:X<.86?13757151:16761975).multiplyScalar(.58+f()*.38),L[B*3]=A.r,L[B*3+1]=A.g,L[B*3+2]=A.b}let R=new ft;R.setAttribute("position",new it(C,3)),R.setAttribute("color",new it(L,3));let j=new hi(R,new fi({map:Ge,size:.86,vertexColors:!0,transparent:!0,opacity:.6,blending:ht,depthWrite:!1,sizeAttenuation:!0,toneMapped:!1,fog:!1}));j.renderOrder=-6,j.userData.baseOpacity=.6,o.add(j);let H=tt?20:58;for(let B=0;B<H;B++){let X=f()<.18,re=X?.72+f()*.52:.26+f()*.56,ne=new Zt(new qt({map:Xe,color:f()<.24?14216932:16777215,transparent:!0,opacity:X?.25+f()*.24:.18+f()*.3,blending:Ta,depthWrite:!1,depthTest:!0,toneMapped:!1,fog:!1})),_e=(f()-.5)*92,Ue=-16+f()*44,Be=-56+f()*45;ne.position.set(_e,Ue,Be),ne.scale.set(re,re,1),ne.material.rotation=(f()-.5)*.9,ne.renderOrder=-5,o.add(ne),M.push({sprite:ne,baseX:_e,phase:f()*Math.PI*2,vy:.45+f()*1.05,sway:.22+f()*.65,rot:(f()-.5)*.25,baseOpacity:ne.material.opacity})}qe={group:o,bokeh:g,snowflakes:M,dots:j,hazes:w}},xl=function(o,f){let g=qe;!g||!g.bokeh||(g.group.visible=gt>.01,g.group.visible&&(g.bokeh.forEach((M,w)=>{M.sprite.position.x=M.baseX+Math.sin(o*M.speed+M.phase)*M.drift,M.sprite.position.y=M.baseY+Math.sin(o*M.speed*.63+M.phase*1.7)*.42+M.rise*((o*.12+w*.37)%1-.5),M.sprite.material.opacity=M.baseOpacity*(.72+.28*Math.sin(o*(.7+M.speed)+M.phase*2.1))*gt}),g.snowflakes.forEach(M=>{M.sprite.position.y-=M.vy*f,M.sprite.position.x=M.baseX+Math.sin(o*.48+M.phase)*M.sway,M.sprite.material.rotation+=M.rot*f,M.sprite.material.opacity=M.baseOpacity*(.82+.18*Math.sin(o*.8+M.phase))*gt,M.sprite.position.y<-18&&(M.sprite.position.y=29+M.phase*.08)}),g.dots.material.opacity=g.dots.userData.baseOpacity*gt,g.hazes.forEach(M=>{M.material.opacity=M.userData.baseOpacity*gt})))},bl=function(){let o=new kt;o.name="CinematicMilkyWay",o.position.set(0,1.6,-22),o.visible=!1,D.add(o);let f=new Yt({transparent:!0,depthWrite:!1,depthTest:!1,blending:ht,toneMapped:!1,fog:!1,uniforms:{uTime:{value:0},uOpacity:{value:0}},vertexShader:"varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}",fragmentShader:`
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
                    }`}),g=new pt(new Ri(112,50),f);g.frustumCulled=!1,g.renderOrder=-20,o.add(g);let M=Dt(172501),w=[],y=document.createElement("canvas");y.width=128,y.height=128;let T=y.getContext("2d"),P=T.createRadialGradient(64,64,0,64,64,64);P.addColorStop(0,"rgba(255,255,255,1)"),P.addColorStop(.1,"rgba(244,249,255,.98)"),P.addColorStop(.25,"rgba(192,216,255,.58)"),P.addColorStop(.52,"rgba(112,148,232,.11)"),P.addColorStop(1,"rgba(80,120,220,0)"),T.fillStyle=P,T.fillRect(0,0,128,128);let C=new Sn(y);C.colorSpace=Qt,C.needsUpdate=!0;let L=()=>Math.sqrt(-2*Math.log(Math.max(1e-5,M())))*Math.cos(Math.PI*2*M()),A=(R,j,H,B)=>{let X=new Float32Array(j*3),re=new Float32Array(j*3),ne=new je;for(let Le=0;Le<j;Le++){let ue,W,he=0;if(R==="field")ue=(M()*2-1)*55,W=(M()*2-1)*24;else{ue=(M()*2-1)*55;let ot=Math.exp(-Math.pow((ue+13)/13,2)),st=(R==="bright"?1.9:2.35)+ot*(R==="bright"?2.7:3.65),He=L()*st*(R==="bright"?.66:1);M()<.17&&(He*=1.65),W=.0982*ue+He,he=(M()-.5)*2.5}X[Le*3]=ue,X[Le*3+1]=Math.max(-24.2,Math.min(24.2,W)),X[Le*3+2]=he;let te=M(),ke=Math.exp(-Math.pow((ue+13)/13,2)),rt;te<.48?rt=M()<.42?16777215:14477567:te<.67?rt=10402047:te<.81?rt=11970018:te<.89?rt=15185351:rt=ke>.28||M()<.38?16768945:13950716;let Oe=R==="bright"?.98+M()*.52:.52+M()*.55+ke*.1;ne.setHex(rt).multiplyScalar(Oe),re[Le*3]=ne.r,re[Le*3+1]=ne.g,re[Le*3+2]=ne.b}let _e=new ft;_e.setAttribute("position",new it(X,3)),_e.setAttribute("color",new it(re,3));let Ue=new fi({map:C,size:H,vertexColors:!0,transparent:!0,opacity:B,blending:ht,depthWrite:!1,depthTest:!1,sizeAttenuation:!0,toneMapped:!1,fog:!1}),Be=new hi(_e,Ue);Be.frustumCulled=!1,Be.renderOrder=-19+w.length*.01,o.add(Be),w.push({points:Be,baseOpacity:B,phase:M()*Math.PI*2})};tt?(A("tiny",4300,.145,.72),A("medium",430,.245,.88),A("bright",38,.44,1),A("field",150,.17,.7)):(A("tiny",9800,.1,.72),A("medium",1150,.17,.88),A("bright",98,.31,1),A("field",390,.12,.7)),nt={group:o,material:f,starLayers:w}},Is=function(){let o=new kt;o.name="CinematicMilkyWayParticles",o.position.set(0,7,-24),o.visible=!1;let f=new ma(-.035,.025,.085);o.rotation.copy(f),D.add(o);let g=Dt(172526),M=()=>Math.sqrt(-2*Math.log(Math.max(1e-5,g())))*Math.cos(Math.PI*2*g()),w=Math.PI*2,y=-5.8,T=St.clamp,P=De=>{let Q=document.createElement("canvas");Q.width=Q.height=128;let Se=Q.getContext("2d");De(Se);let Ee=new Sn(Q);return Ee.colorSpace=Qt,Ee.minFilter=Si,Ee.magFilter=Si,Ee.needsUpdate=!0,Ee},C=P(De=>{let Q=De.createRadialGradient(64,64,0,64,64,64);Q.addColorStop(0,"rgba(255,255,255,1)"),Q.addColorStop(.07,"rgba(255,255,255,.99)"),Q.addColorStop(.17,"rgba(255,255,255,.68)"),Q.addColorStop(.34,"rgba(255,255,255,.25)"),Q.addColorStop(.66,"rgba(255,255,255,.045)"),Q.addColorStop(1,"rgba(255,255,255,0)"),De.fillStyle=Q,De.fillRect(0,0,128,128),De.globalCompositeOperation="lighter";let Se=De.createLinearGradient(8,0,120,0);Se.addColorStop(0,"rgba(255,255,255,0)"),Se.addColorStop(.5,"rgba(255,255,255,.32)"),Se.addColorStop(1,"rgba(255,255,255,0)"),De.fillStyle=Se,De.fillRect(8,61,112,6);let Ee=De.createLinearGradient(0,8,0,120);Ee.addColorStop(0,"rgba(255,255,255,0)"),Ee.addColorStop(.5,"rgba(255,255,255,.26)"),Ee.addColorStop(1,"rgba(255,255,255,0)"),De.fillStyle=Ee,De.fillRect(61,8,6,112)}),L=P(De=>{let Q=De.createRadialGradient(64,64,0,64,64,64);Q.addColorStop(0,"rgba(255,255,255,1)"),Q.addColorStop(.08,"rgba(255,255,255,.94)"),Q.addColorStop(.2,"rgba(255,255,255,.34)"),Q.addColorStop(.56,"rgba(255,255,255,.045)"),Q.addColorStop(1,"rgba(255,255,255,0)"),De.fillStyle=Q,De.fillRect(0,0,128,128),De.globalCompositeOperation="lighter";let Se=De.createLinearGradient(0,0,128,0);Se.addColorStop(0,"rgba(255,255,255,0)"),Se.addColorStop(.38,"rgba(255,255,255,.06)"),Se.addColorStop(.5,"rgba(255,255,255,.78)"),Se.addColorStop(.62,"rgba(255,255,255,.06)"),Se.addColorStop(1,"rgba(255,255,255,0)"),De.fillStyle=Se,De.fillRect(0,61,128,6);let Ee=De.createLinearGradient(0,0,0,128);Ee.addColorStop(0,"rgba(255,255,255,0)"),Ee.addColorStop(.38,"rgba(255,255,255,.05)"),Ee.addColorStop(.5,"rgba(255,255,255,.55)"),Ee.addColorStop(.62,"rgba(255,255,255,.05)"),Ee.addColorStop(1,"rgba(255,255,255,0)"),De.fillStyle=Ee,De.fillRect(61,0,6,128)}),A=P(De=>{let Q=De.createRadialGradient(64,64,0,64,64,64);Q.addColorStop(0,"rgba(255,255,255,.94)"),Q.addColorStop(.14,"rgba(255,255,255,.68)"),Q.addColorStop(.34,"rgba(255,255,255,.32)"),Q.addColorStop(.64,"rgba(255,255,255,.09)"),Q.addColorStop(1,"rgba(255,255,255,0)"),De.fillStyle=Q,De.fillRect(0,0,128,128)}),R=`
                attribute float aSize;attribute float aPhase;attribute float aTwinkle;attribute vec3 aColor;
                uniform float uTime,uPixelScale,uSpin,uPointMax;uniform vec2 uOrbitCenter;
                varying vec3 vColor;varying float vPulse;varying float vFade;
                void main(){
                    vec3 p=position;vec2 rel=p.xy-uOrbitCenter;float radius=length(rel);
                    float angle=uTime*uSpin*(1.32/(0.78+radius*0.034));
                    float ca=cos(angle),sa=sin(angle);p.xy=uOrbitCenter+mat2(ca,-sa,sa,ca)*rel;
                    vec4 mv=modelViewMatrix*vec4(p,1.0);
                    float pulse=.76+aTwinkle*.24*sin(uTime*(.58+aPhase*.88)+aPhase*6.2831853);
                    vPulse=pulse;vColor=aColor;vFade=1.0;
                    gl_PointSize=clamp(aSize*uPixelScale/max(8.0,-mv.z),1.0,uPointMax);
                    gl_Position=projectionMatrix*mv;
                }`,j=`
                uniform sampler2D uMap;uniform float uOpacity;uniform vec3 uTint;
                varying vec3 vColor;varying float vPulse;varying float vFade;
                void main(){
                    vec4 tex=texture2D(uMap,gl_PointCoord);float alpha=tex.a*uOpacity*vFade*(.78+.22*vPulse);
                    if(alpha<.002)discard;
                    gl_FragColor=vec4(vColor*uTint*tex.rgb*(.72+.28*vPulse),alpha);
                }`,H=(De,Q,Se,Ee,Fe=16777215,$e=y)=>new Yt({transparent:!0,depthWrite:!1,depthTest:!1,blending:ht,toneMapped:!1,fog:!1,uniforms:{uTime:{value:0},uPixelScale:{value:1},uOpacity:{value:0},uSpin:{value:Se},uPointMax:{value:Ee*x.getPixelRatio()},uOrbitCenter:{value:new Ne($e,0)},uMap:{value:De},uTint:{value:new je(Fe)}},vertexShader:R,fragmentShader:j}),B=[],X=new je,re=(De,Q,Se,Ee,Fe,$e,Ve=o)=>{let Ke=new Float32Array(Q*3),We=new Float32Array(Q*3),Mt=new Float32Array(Q),Mi=new Float32Array(Q),Bi=new Float32Array(Q),Ft={x:0,y:0,z:0,size:0,hex:16777215,gain:1,twinkle:.5};for(let Wt=0;Wt<Q;Wt++)Se(Wt,Ft),Ke[Wt*3]=Ft.x,Ke[Wt*3+1]=Ft.y,Ke[Wt*3+2]=Ft.z,X.setHex(Ft.hex).multiplyScalar(Ft.gain),We[Wt*3]=X.r,We[Wt*3+1]=X.g,We[Wt*3+2]=X.b,Mt[Wt]=Ft.size,Mi[Wt]=g(),Bi[Wt]=T(Ft.twinkle,0,1);let Pi=new ft;Pi.setAttribute("position",new it(Ke,3)),Pi.setAttribute("aColor",new it(We,3)),Pi.setAttribute("aSize",new it(Mt,1)),Pi.setAttribute("aPhase",new it(Mi,1)),Pi.setAttribute("aTwinkle",new it(Bi,1));let bt=new hi(Pi,Ee);bt.frustumCulled=!1,bt.renderOrder=$e,Ve.add(bt);let vi={name:De,count:Q,points:bt,material:Ee,baseOpacity:Ee.userData.baseOpacity,pointMaxCss:Fe};return B.push(vi),vi},ne=(De,Q,Se,Ee,Fe=16777215,$e=y)=>{let Ve=H(De,Q,Se,Ee,Fe,$e);return Ve.userData.baseOpacity=Q,Ve},_e=De=>Math.exp(-Math.pow((De-y)/9.2,2)),Ue=De=>Math.sin((De+5)*.085+.4)*1.22+Math.sin(De*.205-.55)*.42,Be=[16251135,13360383,9349631,7440362,10783705,8085702,13864887,12939157,16765067,6930389],Le=Array.from({length:34},()=>{let De=Math.floor(g()*3),Q=11+Math.pow(g(),.74)*42,Se=De*w/3+Q*.105+M()*.06,Ee=T(Math.cos(Se)*Q,-50,50),Fe=T(Math.sin(Se)*Q*.29+Ue(Ee),-9,9),$e=M()*3.8;return{x:Ee,y:Fe,z:$e,spread:1.15+g()*2.2,hex:Be[Math.floor(g()*Be.length)]}}),ue=(De,Q)=>{let Se=Le[Math.floor(g()*Le.length)];if(Q==="bright"&&g()<.6||Q==="medium"&&g()<.18||Q==="flare"&&g()<.7){De.x=T(Se.x+M()*Se.spread,-59,59),De.y=T(Se.y+M()*Se.spread*.66,-13,13),De.z=T(Se.z+M()*1.55,-11,8);return}if(Q==="halo"){De.x=(g()*2-1)*57,De.y=M()*8.8,De.z=M()*6.2-1;return}let Ee=g()*2-1,Fe=Math.sign(Ee)*Math.pow(Math.abs(Ee),1.08)*58,$e=_e(Fe),Ve=Ue(Fe),Ke=1.62+$e*4.5+.66*(1-Math.abs(Fe)/58),We=Ve+M()*Ke*(Q==="bright"?.7:.68),Mt=M()*(.72+$e*2.3+.55*(1-Math.abs(Fe)/58))+Math.sin(Fe*.075+.5)*1.1,Mi=Ve+Math.sin((Fe+2)*.165)*.6;Math.abs(We-Mi)<.55&&g()<.63&&(We=Mi+(We>=Mi?1:-1)*(.72+g()*1.5)),De.x=T(Fe,-59,59),De.y=T(We,-13.5,13.5),De.z=T(Mt,-11,8)},W=(De,Q,Se)=>{let Ee=_e(Q),Fe=g(),$e;Ee>.46&&Fe<.63?$e=Fe<.21?16773842:Fe<.43?16766358:16758633:Fe<.31?$e=g()<.42?16251135:13623039:Fe<.53?$e=g()<.5?9349375:7440618:Fe<.69?$e=g()<.48?11046620:8085446:Fe<.83?$e=g()<.45?13996474:13004696:Fe<.92?$e=16765067:$e=7390423,De.hex=$e,De.gain=Se==="bright"?.98+g()*.42:Se==="flare"?1+g()*.32:Se==="medium"?.72+g()*.62+Ee*.13:.56+g()*.58+Ee*.11},he=(De,Q)=>{let Se=_e(Q),Ee=g(),Fe;Se>.4&&Ee<.57?Fe=Ee<.25?16773062:Ee<.56?16763776:16755041:Ee<.36?Fe=g()<.48?6256858:3624878:Ee<.58?Fe=g()<.5?8280773:5127836:Ee<.79?Fe=g()<.5?13200541:10178440:Ee<.92?Fe=5021624:Fe=16761466,De.hex=Fe,De.gain=.34+g()*.44+Se*.1},te=tt?{nebula:320,tiny:11e3,medium:2600,bright:110,flare:26,field:650,foreground:30,starOutline:760,starFill:180,starGlow:52}:{nebula:760,tiny:3e4,medium:7600,bright:360,flare:76,field:3200,foreground:110,starOutline:1800,starFill:520,starGlow:130};re("nebula",te.nebula,(De,Q)=>{ue(Q,"halo"),g()<.78&&ue(Q,"medium"),Q.size=2.7+Math.pow(g(),1.62)*9.2,Q.twinkle=.15+g()*.25,he(Q,Q.x)},ne(A,.128,.0045,150),150,-20),re("tinyStars",te.tiny,(De,Q)=>{ue(Q,g()<.1?"halo":"tiny"),Q.size=.032+Math.pow(g(),2.55)*.125,Q.twinkle=.35+g()*.65,W(Q,Q.x,"tiny")},ne(C,.8,.012,18),18,-19.8),re("mediumStars",te.medium,(De,Q)=>{ue(Q,"medium"),Q.size=.105+Math.pow(g(),1.86)*.38,Q.twinkle=.42+g()*.58,W(Q,Q.x,"medium")},ne(C,.74,.01,26),26,-19.6),re("brightStars",te.bright,(De,Q)=>{ue(Q,"bright"),Q.size=.44+Math.pow(g(),1.86)*1.72,Q.twinkle=.44+g()*.56,W(Q,Q.x,"bright")},ne(C,.86,.008,58),58,-19.4),re("flareStars",te.flare,(De,Q)=>{ue(Q,"flare"),Q.size=.82+Math.pow(g(),1.55)*1.95,Q.twinkle=.36+g()*.64,W(Q,Q.x,"flare"),g()<.22&&(Q.hex=g()<.62?16769709:16774108,Q.gain=1.08+g()*.28)},ne(L,.58,.007,76),76,-19.3),re("deepField",te.field,(De,Q)=>{Q.x=(g()*2-1)*68,Q.y=(g()*2-1)*18,Q.z=-17+g()*29,Q.size=.035+Math.pow(g(),2.75)*.19,Q.twinkle=.28+g()*.72;let Se=g();Q.hex=Se<.48?16054271:Se<.7?12440319:Se<.85?10850011:Se<.94?16765850:7390423,Q.gain=.54+g()*.58},ne(C,.54,.003,22),22,-19.2),re("foregroundBokeh",te.foreground,(De,Q)=>{Q.x=(g()*2-1)*34,Q.y=(g()*2-1)*13,Q.z=11+g()*13,Q.size=.22+Math.pow(g(),1.7)*.9,Q.twinkle=.12+g()*.22;let Se=g();Q.hex=Se<.55?12571647:Se<.82?16765850:12886498,Q.gain=.25+g()*.32},ne(C,.23,.002,42),42,-19.1);let ke=new kt;ke.name="ParticleConstellation",ke.position.set(tt?6:10.2,tt?3.6:5.7,6.2),ke.scale.setScalar(tt?.58:1.42),o.add(ke);let rt=Array.from({length:10},(De,Q)=>{let Se=-Math.PI/2+Q*Math.PI/5,Ee=Q%2===0?4.6:2.05;return[Math.cos(Se)*Ee,Math.sin(Se)*Ee]}),Oe=[];for(let De=0;De<10;De++){let Q=rt[De],Se=rt[(De+1)%10];Oe.push({a:Q,b:Se,len:Math.hypot(Se[0]-Q[0],Se[1]-Q[1])})}let ot=(De,Q)=>{let Se=!1;for(let Ee=0,Fe=9;Ee<10;Fe=Ee++){let $e=rt[Ee][0],Ve=rt[Ee][1],Ke=rt[Fe][0],We=rt[Fe][1];Ve>Q!=We>Q&&De<(Ke-$e)*(Q-Ve)/(We-Ve)+$e&&(Se=!Se)}return Se},st=(De,Q)=>{let Se=g()*Oe.reduce((Bi,Ft)=>Bi+Ft.len,0),Ee=Oe[0];for(let Bi of Oe)if(Se-=Bi.len,Se<=0){Ee=Bi;break}let Fe=g(),$e=Ee.b[0]-Ee.a[0],Ve=Ee.b[1]-Ee.a[1],Ke=Math.max(.001,Ee.len),We=-Ve/Ke,Mt=$e/Ke,Mi=(g()*2-1)*Q+(g()<.16?M()*Q*.75:0);De.x=Ee.a[0]+$e*Fe+We*Mi+M()*Q*.22,De.y=Ee.a[1]+Ve*Fe+Mt*Mi+M()*Q*.22};re("starGlow",te.starGlow,(De,Q)=>{st(Q,.34),Q.z=M()*.7,Q.size=.42+Math.pow(g(),1.5)*1.08,Q.twinkle=.18+g()*.35,Q.hex=g()<.7?16766086:16772029,Q.gain=.58+g()*.35},ne(A,.26,.0012,64,16777215,0),64,-19,ke),re("starInnerDust",te.starFill,(De,Q)=>{let Se=0,Ee=0,Fe=0;do Se=(g()*2-1)*4.65,Ee=(g()*2-1)*4.65,Fe++;while(!ot(Se,Ee)&&Fe<30);Q.x=Se,Q.y=Ee,Q.z=M()*.55,Q.size=.032+Math.pow(g(),2.4)*.12,Q.twinkle=.42+g()*.58,Q.hex=g()<.62?16766340:g()<.84?16773058:16777215,Q.gain=.52+g()*.68},ne(C,.68,0,20,16777215,0),20,-18.9,ke),re("starOutline",te.starOutline,(De,Q)=>{st(Q,.075),Q.z=M()*.48,Q.size=.042+Math.pow(g(),2.15)*.28,Q.twinkle=.4+g()*.6;let Se=g();Q.hex=Se<.54?16764530:Se<.82?16772013:Se<.94?16777215:16756564,Q.gain=.74+g()*.68},ne(C,.96,0,34,16777215,0),34,-18.8,ke);let He=B.filter(De=>De.points.parent===o).reduce((De,Q)=>De+Q.count,0),Lt=B.filter(De=>De.points.parent===ke).reduce((De,Q)=>De+Q.count,0);nt={group:o,layers:B,baseRotation:f,constellation:ke,constellationBasePos:ke.position.clone(),constellationBaseScale:ke.scale.x,particleCount:He+Lt,galaxyParticleCount:He,constellationParticleCount:Lt,depthRange:{min:-17,max:24}}},_l=function(){let o=new kt;o.name="CinematicScatterParticles",o.visible=!1,D.add(o);let f=Dt(172627),g=()=>Math.sqrt(-2*Math.log(Math.max(1e-6,f())))*Math.cos(Math.PI*2*f()),M=Math.PI*2,w=ue=>{let W=document.createElement("canvas");W.width=W.height=128;let he=W.getContext("2d");ue(he);let te=new Sn(W);return te.colorSpace=Qt,te.minFilter=Si,te.magFilter=Si,te.needsUpdate=!0,te},y=w(ue=>{let W=ue.createRadialGradient(64,64,0,64,64,64);W.addColorStop(0,"rgba(255,255,255,1)"),W.addColorStop(.07,"rgba(255,255,255,.99)"),W.addColorStop(.17,"rgba(255,255,255,.66)"),W.addColorStop(.34,"rgba(255,255,255,.24)"),W.addColorStop(.66,"rgba(255,255,255,.045)"),W.addColorStop(1,"rgba(255,255,255,0)"),ue.fillStyle=W,ue.fillRect(0,0,128,128)}),T=w(ue=>{let W=ue.createRadialGradient(64,64,0,64,64,64);W.addColorStop(0,"rgba(255,255,255,1)"),W.addColorStop(.08,"rgba(255,255,255,.94)"),W.addColorStop(.21,"rgba(255,255,255,.34)"),W.addColorStop(.58,"rgba(255,255,255,.04)"),W.addColorStop(1,"rgba(255,255,255,0)"),ue.fillStyle=W,ue.fillRect(0,0,128,128),ue.globalCompositeOperation="lighter";let he=ue.createLinearGradient(0,0,128,0);he.addColorStop(0,"rgba(255,255,255,0)"),he.addColorStop(.38,"rgba(255,255,255,.05)"),he.addColorStop(.5,"rgba(255,255,255,.78)"),he.addColorStop(.62,"rgba(255,255,255,.05)"),he.addColorStop(1,"rgba(255,255,255,0)"),ue.fillStyle=he,ue.fillRect(0,61,128,6);let te=ue.createLinearGradient(0,0,0,128);te.addColorStop(0,"rgba(255,255,255,0)"),te.addColorStop(.38,"rgba(255,255,255,.045)"),te.addColorStop(.5,"rgba(255,255,255,.58)"),te.addColorStop(.62,"rgba(255,255,255,.045)"),te.addColorStop(1,"rgba(255,255,255,0)"),ue.fillStyle=te,ue.fillRect(61,0,6,128)}),P=w(ue=>{let W=ue.createRadialGradient(64,64,0,64,64,64);W.addColorStop(0,"rgba(255,255,255,.92)"),W.addColorStop(.16,"rgba(255,255,255,.64)"),W.addColorStop(.38,"rgba(255,255,255,.28)"),W.addColorStop(.68,"rgba(255,255,255,.075)"),W.addColorStop(1,"rgba(255,255,255,0)"),ue.fillStyle=W,ue.fillRect(0,0,128,128)}),C=w(ue=>{let W=ue.createRadialGradient(64,64,0,64,64,64);W.addColorStop(0,"rgba(255,255,255,.88)"),W.addColorStop(.28,"rgba(255,255,255,.48)"),W.addColorStop(.58,"rgba(255,255,255,.14)"),W.addColorStop(1,"rgba(255,255,255,0)"),ue.fillStyle=W,ue.fillRect(0,0,128,128)}),L=new Yt({transparent:!1,depthWrite:!1,depthTest:!1,toneMapped:!1,fog:!1,uniforms:{uBlend:{value:0}},vertexShader:"varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}",fragmentShader:`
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
                    }`}),A=new pt(new Ri(210,125),L);A.position.set(0,0,-120),A.frustumCulled=!1,A.renderOrder=-101,A.visible=!1,E.add(A),yt=A;let R=`
                attribute float aSize;attribute float aPhase;attribute float aTwinkle;attribute vec3 aColor;
                attribute float aRadius;attribute float aAngle;attribute float aOmega;attribute float aRise;attribute float aBaseY;
                uniform float uTime,uPixelScale,uPointMax,uTrail,uZPush,uYOffset,uYSpan,uSizeScale;
                varying vec3 vColor;varying float vPulse;varying float vFade;
                void main(){
                    float t=uTime-uTrail;
                    float ang=aAngle+aOmega*t;
                    float r=aRadius*(1.0+.032*sin(uTime*.21+aPhase*6.2831853));
                    float y=uYOffset+mod(aBaseY+aRise*t,uYSpan)+.16*sin(t*.55+aPhase*6.2831853);
                    vec3 p=vec3(cos(ang)*r*1.06,y,sin(ang)*r*.94+uZPush);
                    vec4 mv=modelViewMatrix*vec4(p,1.0);
                    float pulse=.72+aTwinkle*.28*sin(uTime*(.55+aPhase*.92)+aPhase*6.2831853);
                    float yc=y-uYOffset;
                    vFade=smoothstep(0.0,4.5,yc)*(1.0-smoothstep(uYSpan-6.0,uYSpan,yc));
                    vPulse=pulse;vColor=aColor;
                    gl_PointSize=clamp(aSize*uSizeScale*uPixelScale/max(8.0,-mv.z),1.0,uPointMax);
                    gl_Position=projectionMatrix*mv;
                }`,j=`
                uniform sampler2D uMap;uniform float uOpacity;uniform vec3 uTint;
                varying vec3 vColor;varying float vPulse;varying float vFade;
                void main(){
                    vec4 tex=texture2D(uMap,gl_PointCoord);float alpha=tex.a*uOpacity*(.78+.22*vPulse);
                    if(alpha<.002)discard;
                    gl_FragColor=vec4(vColor*uTint*tex.rgb*(.72+.28*vPulse),alpha);
                }`,H=(ue,W,he,te=0,ke=0,rt=1,Oe=16777215)=>new Yt({transparent:!0,depthWrite:!1,depthTest:!1,blending:ht,toneMapped:!1,fog:!1,uniforms:{uTime:{value:0},uPixelScale:{value:1},uOpacity:{value:0},uPointMax:{value:he*x.getPixelRatio()},uTrail:{value:te},uZPush:{value:ke},uYOffset:{value:-23},uYSpan:{value:47},uSizeScale:{value:rt},uMap:{value:ue},uTint:{value:new je(Oe)}},vertexShader:R,fragmentShader:j}),B=[],X=new je,re=(ue,W,he,te,ke,rt,Oe=null)=>{let ot=Oe;if(!ot){let He=new Float32Array(W),Lt=new Float32Array(W),De=new Float32Array(W),Q=new Float32Array(W),Se=new Float32Array(W),Ee=new Float32Array(W*3),Fe=new Float32Array(W),$e=new Float32Array(W),Ve=new Float32Array(W),Ke={radius:12,angle:0,omega:-.2,rise:1,baseY:0,size:.2,hex:16777215,gain:1,twinkle:.5};for(let We=0;We<W;We++)he(We,Ke),He[We]=Ke.radius,Lt[We]=Ke.angle,De[We]=Ke.omega,Q[We]=Ke.rise,Se[We]=Ke.baseY,X.setHex(Ke.hex).multiplyScalar(Ke.gain),Ee[We*3]=X.r,Ee[We*3+1]=X.g,Ee[We*3+2]=X.b,Fe[We]=Ke.size,$e[We]=f(),Ve[We]=St.clamp(Ke.twinkle,0,1);ot=new ft,ot.setAttribute("position",new it(new Float32Array(W*3),3)),ot.setAttribute("aColor",new it(Ee,3)),ot.setAttribute("aSize",new it(Fe,1)),ot.setAttribute("aPhase",new it($e,1)),ot.setAttribute("aTwinkle",new it(Ve,1)),ot.setAttribute("aRadius",new it(He,1)),ot.setAttribute("aAngle",new it(Lt,1)),ot.setAttribute("aOmega",new it(De,1)),ot.setAttribute("aRise",new it(Q,1)),ot.setAttribute("aBaseY",new it(Se,1))}let st=new hi(ot,te);return st.frustumCulled=!1,st.renderOrder=rt,o.add(st),B.push({name:ue,count:W,points:st,material:te,baseOpacity:te.userData.baseOpacity,pointMaxCss:ke,geometry:ot}),st},ne=(ue,W)=>{let he=f()<(W==="dust"?.62:.78),te=f()<.5?0:Math.PI,ke=W==="bright"?8+Math.pow(f(),.72)*19:W==="dust"?6.8+Math.pow(f(),.82)*24:7.2+Math.pow(f(),.78)*23,rt=f()*47,Oe;he?Oe=te+(rt-23)*.052-ke*.048+g()*(W==="dust"?.72:.48):Oe=f()*M+g()*.4,ue.radius=ke,ue.angle=Oe,ue.baseY=rt,ue.omega=-((W==="dust"?.19:.22)+.16*Math.pow(7.2/Math.max(7.2,ke),.75)+f()*.055),ue.rise=W==="dust"?1+f()*1.3:1.7+f()*2,ue.twinkle=.3+f()*.62},_e=(ue,W)=>{let he=f();W==="dust"?(ue.hex=he<.3?10120408:he<.55?7557304:he<.78?12157912:he<.92?9410047:14264063,ue.gain=.24+f()*.3):W==="bright"?(ue.hex=he<.4?16775933:he<.66?16767476:he<.84?15324159:13228543,ue.gain=1.02+f()*.42):W==="glow"?(ue.hex=he<.45?13733848:he<.75?10450912:15775456,ue.gain=.16+f()*.18):W==="foreground"?(ue.hex=he<.5?16774911:he<.74?15915007:he<.9?16762598:13622527,ue.gain=.42+f()*.4):(ue.hex=he<.34?16775933:he<.54?15849727:he<.72?15111124:he<.86?11107839:he<.94?8811519:16760543,ue.gain=.58+f()*.54)},Ue=(ue,W,he,te=0,ke=0,rt=1,Oe=16777215)=>{let ot=H(ue,W,he,te,ke,rt,Oe);return ot.userData.baseOpacity=W,ot},Be=tt?{stars:9e3,dust:6e3,bright:260,streaks:3500,glow:90,foreground:180}:{stars:34e3,dust:22e3,bright:900,streaks:12e3,glow:300,foreground:700};re("stormStars",Be.stars,(ue,W)=>{ne(W,"star"),W.size=.16+Math.pow(f(),1.55)*.2,_e(W,"star")},Ue(y,.88,18),18,-19.6),re("stormDust",Be.dust,(ue,W)=>{ne(W,"dust"),W.size=.058+Math.pow(f(),1.7)*.085,_e(W,"dust")},Ue(y,.55,10),10,-19.4),re("brightStars",Be.bright,(ue,W)=>{ne(W,"bright"),W.size=.44+Math.pow(f(),1.6)*.42,_e(W,"bright")},Ue(T,.92,34),34,-19.2),re("stormStreaks",Be.streaks,(ue,W)=>{ne(W,"star"),W.size=.13+Math.pow(f(),1.5)*.17,W.twinkle=.2+f()*.4,_e(W,"star")},Ue(y,.3,14,.55,0,.78),14,-19),re("coreGlow",Be.glow,(ue,W)=>{W.radius=1.4+Math.pow(f(),.8)*7.2,W.angle=f()*M,W.baseY=f()*47,W.omega=-(.05+f()*.05),W.rise=.32+f()*.55,W.twinkle=.1+f()*.2,W.size=1.25+Math.pow(f(),1.35)*1.25,_e(W,"glow")},Ue(P,.05,92),92,-19.8),re("foregroundMotes",Be.foreground,(ue,W)=>{W.radius=3.5+Math.pow(f(),.8)*16,W.angle=f()*M,W.baseY=f()*47,W.omega=-(.16+f()*.14),W.rise=2+f()*2,W.twinkle=.18+f()*.4,W.size=.12+Math.pow(f(),1.6)*.15,_e(W,"foreground")},Ue(y,.28,26,0,12,1),26,12);let Le=B.reduce((ue,W)=>ue+W.count,0);xt={group:o,layers:B,particleCount:Le,fieldParticleCount:Le,depthRange:{min:-30,max:20},motion:{arms:2,omegaRadSec:.28,riseUnitsSec:2.4,rotation:"counter-clockwise"}}},Nt=function(o,f){Je+=((a.mode==="GALAXY"?1:0)-Je)*(1-Math.exp(-3.35*f)),Je<8e-4&&(Je=0);let g=a.mode==="SCATTER"||a.mode==="FOCUS"?1:0;mi+=(g-mi)*(1-Math.exp(-3.35*f)),mi<8e-4&&(mi=0);let M=St.smoothstep(Je,.1,.92),w=St.smoothstep(Je,.08,.8),y=St.smoothstep(Je,.04,.9),T=St.smoothstep(mi,.04,.9),P=St.smoothstep(Je,.16,.92),C=St.smoothstep(mi,.12,.82);gt=St.clamp(1-Math.max(P,C),0,1);let L=g===1||Je<.002&&mi>=Je,A=mt;if(A){let H=Je>.002&&w>.001;A.group.visible=H,A.skyPlane.visible=Je>.002,A.skyPlane.renderOrder=-100,Je>.002&&(A.skyPlane.position.copy(b.position),A.skyPlane.quaternion.copy(b.quaternion),A.skyPlane.translateZ(-120),A.skyPlane.material.uniforms.uBlend.value=M,A.skyStars.visible=!1,A.skyStars.material.opacity=0),H&&(A.footHaze.material.opacity=.22*w,A.horizonGlow.material.opacity=.34*w,[A.hazeMountains,A.farMountains,A.nearMountains].forEach(B=>B.children.forEach(X=>{let re=X.isMesh?X.material.userData.baseOpacity:X.userData.baseOpacity;if(re==null)return;let ne=re*w;X.material.opacity=ne,X.material.uniforms&&X.material.uniforms.uFade&&(X.material.uniforms.uFade.value=ne)})),vl(o,f,w))}if(yt){let H=mi>.002;yt.visible=H,yt.renderOrder=L?-99:-101,H&&(yt.position.copy(b.position),yt.quaternion.copy(b.quaternion),yt.translateZ(-120),yt.material.uniforms.uBlend.value=St.smoothstep(mi,.08,.78))}let R=nt;if(R){let H=Je>.002;if(R.group.visible=H,H){let B=Number.isFinite(a.camX)?a.camX:0,X=Number.isFinite(a.camY)?a.camY:0,re=x.getPixelRatio(),ne=re*window.innerHeight/(2*Math.tan(21*Math.PI/180));R.group.position.set(0,7,-24),R.group.rotation.set(R.baseRotation.x-X*.0038,R.baseRotation.y+B*.0042,R.baseRotation.z+Math.sin(o*.045)*.0024+B*.0018),R.layers.forEach((_e,Ue)=>{let Be=_e.material.uniforms;Be.uTime.value=o,Be.uPixelScale.value=ne,Be.uPointMax.value=_e.pointMaxCss*re,Be.uOpacity.value=_e.baseOpacity*y*(.965+.035*Math.sin(o*(.46+Ue*.07)+Ue*1.37))}),R.constellation&&(R.constellation.position.copy(R.constellationBasePos),R.constellation.position.y+=Math.sin(o*.42)*.12,R.constellation.scale.setScalar(R.constellationBaseScale*(1+.018*Math.sin(o*.82)+gi*.035)),R.constellation.rotation.z=Math.sin(o*.21)*.018-B*.003)}}let j=xt;if(j){let H=mi>.002;if(j.group.visible=H,H){let B=x.getPixelRatio(),X=B*window.innerHeight/(2*Math.tan(21*Math.PI/180));j.group.position.set(0,Math.sin(o*.15)*.14,0),j.group.rotation.x=-.04+Math.sin(o*.028)*.012,j.group.rotation.z=Math.sin(o*.043)*.02,j.layers.forEach((re,ne)=>{let _e=re.material.uniforms;_e.uTime.value=o,_e.uPixelScale.value=X,_e.uPointMax.value=re.pointMaxCss*B,_e.uOpacity.value=re.baseOpacity*T*(.965+.035*Math.sin(o*(.48+ne*.09)+ne*1.21))})}}pe.forEach(H=>{mi>.02?H.mesh.rotation.y+=.16*f*T:Math.abs(H.mesh.rotation.y)>1e-4&&(H.mesh.rotation.y*=Math.exp(-2.4*f),Math.abs(H.mesh.rotation.y)<1e-4&&(H.mesh.rotation.y=0))})},Bh=function(){let o=tt,f=o?{slots:2,rays:96,samples:6,size:.46}:{slots:4,rays:156,samples:8,size:.34},g=[14937599,9352703,11000008,16767395,15118533,12957164],M=new kt;M.name="TreeFireworks",M.visible=!1,M.renderOrder=-1,E.add(M);let w=[];for(let y=0;y<f.slots;y++){let T=new kt;T.visible=!1,M.add(T);let P=f.rays*(f.samples-1),C=new ft;C.setAttribute("position",new it(new Float32Array(P*6),3).setUsage(Jt)),C.setAttribute("color",new it(new Float32Array(P*6),3).setUsage(Jt));let L=new Mn({vertexColors:!0,transparent:!0,opacity:1,blending:ht,depthWrite:!1,depthTest:!0,toneMapped:!1,fog:!1}),A=new rr(C,L);A.frustumCulled=!1,A.renderOrder=-1,T.add(A);let R=new ft;R.setAttribute("position",new it(new Float32Array(f.rays*3),3).setUsage(Jt)),R.setAttribute("color",new it(new Float32Array(f.rays*3),3).setUsage(Jt));let j=new fi({map:Ge,size:f.size,vertexColors:!0,transparent:!0,opacity:1,blending:ht,depthWrite:!1,depthTest:!0,sizeAttenuation:!0,toneMapped:!1,fog:!1}),H=new hi(R,j);H.frustumCulled=!1,H.renderOrder=-1,T.add(H);let B=9,X=new ft;X.setAttribute("position",new it(new Float32Array(B*6),3).setUsage(Jt)),X.setAttribute("color",new it(new Float32Array(B*6),3).setUsage(Jt));let re=new rr(X,new Mn({vertexColors:!0,transparent:!0,opacity:1,blending:ht,depthWrite:!1,depthTest:!0,toneMapped:!1,fog:!1}));re.frustumCulled=!1,re.renderOrder=-1,T.add(re);let ne=new ft;ne.setAttribute("position",new it(new Float32Array(3),3).setUsage(Jt)),ne.setAttribute("color",new it(new Float32Array(3),3).setUsage(Jt));let _e=new hi(ne,new fi({map:Ge,size:f.size*1.05,vertexColors:!0,transparent:!0,opacity:1,blending:ht,depthWrite:!1,depthTest:!0,sizeAttenuation:!0,toneMapped:!1,fog:!1}));_e.frustumCulled=!1,_e.renderOrder=-1,T.add(_e);let Ue=new Zt(new qt({map:Ce,color:16777215,transparent:!0,opacity:0,blending:ht,depthWrite:!1,depthTest:!0,toneMapped:!1,fog:!1}));Ue.renderOrder=-1,T.add(Ue);let Be=Array.from({length:f.rays},()=>({dx:0,dy:1,dz:0,speed:0,drag:1,gravity:3.4,trail:.06,brightness:1,lifeScale:1,phase:0,crackle:!1,color:new je}));w.push({active:!1,phase:"",age:0,life:2.5,riseDur:.6,center:new N,start:new N,color:new je,innerColor:new je,white:new je(16777215),rays:Be,group:T,burstLines:A,burstTips:H,riseLine:re,riseTips:_e,flash:Ue,px:new Float32Array(f.samples),py:new Float32Array(f.samples),pz:new Float32Array(f.samples)})}lt={root:M,slots:w,cfg:f,palette:g,nextSpawn:0,lastSide:0,lastPalette:-1,wasVisible:!1,rnd:Dt(172525)}},Ci=function(o,f,g){let M=St.clamp((g-o)/(f-o),0,1);return M*M*(3-2*M)},Tn=function(o,f,g,M){let w=M.rnd,y=tt;o.active=!0,o.phase="rise",o.age=0,o.life=2.45+w()*.72,o.center.copy(f),o.start.set(f.x*.56+(w()-.5)*4.2,-16.4,f.z-3.4),o.riseDur=.42+w()*.34,o.color.setHex(g),o.innerColor.copy(o.color).lerp(o.white,.58);let T=y?9.2+w()*3.1:11.4+w()*4;for(let P=0;P<o.rays.length;P++){let C=o.rays[P],L=1-2*(P+.5)/o.rays.length,A=Math.sqrt(Math.max(0,1-L*L)),R=P*2.39996323;C.dx=Math.cos(R)*A,C.dy=L,C.dz=Math.sin(R)*A*.88;let j=w(),H=.76+w()*.34;j<.68?(C.speed=T*H,C.trail=.064+w()*.025,C.tipMix=w()<.14?.55:0):j<.9?(C.speed=T*(.41+w()*.2),C.trail=.05+w()*.022,C.tipMix=.34+w()*.2):(C.speed=T*(.16+w()*.19),C.trail=.036+w()*.018,C.tipMix=.64),C.drag=1.02+w()*.3,C.gravity=3+w()*.85,C.brightness=.82+w()*.42,C.lifeScale=.8+w()*.24,C.phase=w()*Math.PI*2,C.crackle=j>.9&&w()<.42||P%23===0,C.color.copy(o.color).lerp(o.innerColor,C.tipMix).multiplyScalar(C.brightness)}o.burstLines.visible=!1,o.burstTips.visible=!1,o.riseLine.visible=!0,o.riseTips.visible=!0,o.flash.visible=!1,o.group.visible=!0},Us=function(o,f){let g=o.rnd,M=-o.lastSide;M||(M=g()<.5?-1:1),o.lastSide=M;let w,y,T;g()<.16?(w=(g()-.5)*10,y=15+g()*3.2,T=-24-g()*7):tt?(w=M*(6.2+g()*2.9),y=4.6+g()*6.3,T=-15-g()*10):(w=M*(15.5+g()*7),y=3.8+g()*8.4,T=-15-g()*12);let C=(o.lastPalette+1+Math.floor(g()*(o.palette.length-1)))%o.palette.length;o.lastPalette=C,Tn(f,new N(w,y,T),o.palette[C],o)},or=function(o){o.phase="burst",o.age=0,o.riseLine.visible=!1,o.riseTips.visible=!1,o.burstLines.visible=!0,o.burstTips.visible=!0,o.flash.visible=!0,o.flash.position.copy(o.center),o.flash.material.color.copy(o.color).lerp(o.white,.35),o.flash.scale.setScalar(9),o.flash.material.opacity=.82},Fa=function(o,f,g){if(o.age+=f,o.phase==="rise"){let H=o.riseDur,B=St.clamp(o.age/H,0,1),X=Le=>{let ue=1-Math.pow(1-St.clamp(Le,0,1),1.85);return[St.lerp(o.start.x,o.center.x,ue)+Math.sin(ue*Math.PI)*.32,St.lerp(o.start.y,o.center.y,ue),St.lerp(o.start.z,o.center.z,ue)]},re=o.riseLine.geometry.attributes.position.array,ne=o.riseLine.geometry.attributes.color.array;for(let Le=0;Le<9;Le++){let ue=X(B-Le*.036/H),W=X(B-(Le+1)*.036/H),he=Le*6,te=Math.pow(1-Le/10,1.55)*1.05,ke=Math.pow(1-(Le+1)/10,1.55)*1.05;re[he]=ue[0],re[he+1]=ue[1],re[he+2]=ue[2],re[he+3]=W[0],re[he+4]=W[1],re[he+5]=W[2],ne[he]=o.color.r*.6*te+.35*te,ne[he+1]=o.color.g*.6*te+.32*te,ne[he+2]=o.color.b*.6*te+.27*te,ne[he+3]=o.color.r*.6*ke+.35*ke,ne[he+4]=o.color.g*.6*ke+.32*ke,ne[he+5]=o.color.b*.6*ke+.27*ke}o.riseLine.geometry.attributes.position.needsUpdate=!0,o.riseLine.geometry.attributes.color.needsUpdate=!0,o.riseLine.geometry.setDrawRange(0,18);let _e=X(B),Ue=o.riseTips.geometry.attributes.position.array,Be=o.riseTips.geometry.attributes.color.array;Ue[0]=_e[0],Ue[1]=_e[1],Ue[2]=_e[2],Be[0]=(o.color.r*.65+.35)*1.35,Be[1]=(o.color.g*.65+.33)*1.35,Be[2]=(o.color.b*.65+.3)*1.35,o.riseTips.geometry.attributes.position.needsUpdate=!0,o.riseTips.geometry.attributes.color.needsUpdate=!0,B>=1&&or(o);return}let M=o.age;if(M>=o.life){o.active=!1,o.group.visible=!1;return}let w=1-lr(o.life*.5,o.life,M),y=lr(0,.045,M),T=1+.36*Math.exp(-M*4.2),P=o.burstLines.geometry.attributes.position.array,C=o.burstLines.geometry.attributes.color.array,L=o.burstTips.geometry.attributes.position.array,A=o.burstTips.geometry.attributes.color.array,R=g.cfg.samples,j=0;for(let H=0;H<o.rays.length;H++){let B=o.rays[H],X=o.life*B.lifeScale,re=1-lr(X*.6,X,M),ne=B.crackle&&M>.42?.4+.6*(.5+.5*Math.sin(M*31+B.phase)):1,_e=.94+.06*Math.sin(M*10+B.phase),Ue=w*re*y*T*ne*_e,Be=Math.exp(-B.drag*M),Le=(1-Be)/B.drag,ue=o.center.x+B.dx*B.speed*Le,W=o.center.y+B.dy*B.speed*Le-B.gravity*(M-Le)/B.drag,he=o.center.z+B.dz*B.speed*Le;L[H*3]=ue,L[H*3+1]=W,L[H*3+2]=he,A[H*3]=B.color.r*Ue*1.48,A[H*3+1]=B.color.g*Ue*1.48,A[H*3+2]=B.color.b*Ue*1.48;for(let te=0;te<R;te++){let ke=Math.max(0,M-te*B.trail),rt=Math.exp(-B.drag*ke),Oe=(1-rt)/B.drag;o.px[te]=o.center.x+B.dx*B.speed*Oe,o.py[te]=o.center.y+B.dy*B.speed*Oe-B.gravity*(ke-Oe)/B.drag,o.pz[te]=o.center.z+B.dz*B.speed*Oe}for(let te=0;te<R-1;te++){let ke=te/(R-1),rt=(te+1)/(R-1),Oe=Math.pow(1-ke,1.55),ot=Math.pow(1-rt,1.55),st=Ue*1.26,He=j*6;P[He]=o.px[te],P[He+1]=o.py[te],P[He+2]=o.pz[te],P[He+3]=o.px[te+1],P[He+4]=o.py[te+1],P[He+5]=o.pz[te+1],C[He]=B.color.r*st*Oe,C[He+1]=B.color.g*st*Oe,C[He+2]=B.color.b*st*Oe,C[He+3]=B.color.r*st*ot,C[He+4]=B.color.g*st*ot,C[He+5]=B.color.b*st*ot,j++}}if(o.burstLines.geometry.attributes.position.needsUpdate=!0,o.burstLines.geometry.attributes.color.needsUpdate=!0,o.burstLines.geometry.setDrawRange(0,j*2),o.burstTips.geometry.attributes.position.needsUpdate=!0,o.burstTips.geometry.attributes.color.needsUpdate=!0,o.burstTips.geometry.setDrawRange(0,o.rays.length),M<.24){let H=1-M/.24;o.flash.material.opacity=.82*H*H,o.flash.scale.setScalar(9+23*(M/.24))}else if(M<o.life*.56){let H=1-(M-.24)/(o.life*.56-.24);o.flash.material.opacity=.045*H,o.flash.scale.setScalar(18+M*2.8)}else o.flash.material.opacity=0},_i=function(o,f){let g=lt;if(!g)return;if(!(a.mode==="TREE"&&Re>.72&&!et.active&&!un)){g.wasVisible&&(g.slots.forEach(w=>{w.active=!1,w.group.visible=!1}),g.root.visible=!1),g.wasVisible=!1,g.nextSpawn=0,g.lastSide=0;return}if(g.wasVisible||(g.wasVisible=!0,g.root.visible=!0,g.nextSpawn=o+.18,g.lastSide=0),o>=g.nextSpawn){let w=g.slots.find(y=>!y.active);w?(Us(g,w),g.nextSpawn=o+(tt?1.3:.78)+g.rnd()*(tt?.58:.62),g.rnd()<.26&&(g.nextSpawn=o+.14)):g.nextSpawn=o+.24}g.slots.forEach(w=>{w.active&&Fa(w,f,g)})},An=function(){let o=tt,f=o?{slots:3,rays:88,samples:8,size:.21,rise:7}:{slots:5,rays:124,samples:10,size:.15,rise:8},g=[16120063,10274047,16768688,12824319,15773385,11458559],M=new kt;M.name="TreeFireworks",M.visible=!1,E.add(M);let w=[],y={vertexColors:!0,transparent:!0,opacity:1,blending:ht,depthWrite:!1,depthTest:!0,toneMapped:!1,fog:!1};for(let T=0;T<f.slots;T++){let P=new kt;P.visible=!1,M.add(P);let C=f.rays*(f.samples-1),L=new ft;L.setAttribute("position",new it(new Float32Array(C*6),3).setUsage(Jt)),L.setAttribute("color",new it(new Float32Array(C*6),3).setUsage(Jt));let A=new rr(L,new Mn(y));A.frustumCulled=!1,P.add(A);let R=new ft;R.setAttribute("position",new it(new Float32Array(f.rays*3),3).setUsage(Jt)),R.setAttribute("color",new it(new Float32Array(f.rays*3),3).setUsage(Jt));let j=new hi(R,new fi({map:Ge,size:f.size,vertexColors:!0,transparent:!0,opacity:.96,blending:ht,depthWrite:!1,depthTest:!0,sizeAttenuation:!0,toneMapped:!1,fog:!1}));j.frustumCulled=!1,P.add(j);let H=new ft;H.setAttribute("position",new it(new Float32Array(f.rise*6),3).setUsage(Jt)),H.setAttribute("color",new it(new Float32Array(f.rise*6),3).setUsage(Jt));let B=new rr(H,new Mn(y));B.frustumCulled=!1,P.add(B);let X=new ft;X.setAttribute("position",new it(new Float32Array(3),3).setUsage(Jt)),X.setAttribute("color",new it(new Float32Array(3),3).setUsage(Jt));let re=new hi(X,new fi({map:Ge,size:f.size*1.15,vertexColors:!0,transparent:!0,opacity:.9,blending:ht,depthWrite:!1,depthTest:!0,sizeAttenuation:!0,toneMapped:!1,fog:!1}));re.frustumCulled=!1,P.add(re);let ne=new Zt(new qt({map:Ce,color:16777215,transparent:!0,opacity:0,blending:ht,depthWrite:!1,depthTest:!0,toneMapped:!1,fog:!1}));P.add(ne);let _e=Array.from({length:f.rays},()=>({dx:0,dy:1,dz:0,speed:0,drag:1,gravity:2,trail:.15,brightness:1,lifeScale:1,phase:0,crackle:!1,tipMix:0,color:new je}));w.push({active:!1,phase:"",age:0,life:3,riseDur:.4,center:new N,start:new N,curve:0,color:new je,innerColor:new je,white:new je(16777215),rays:_e,group:P,burstLines:A,burstTips:j,riseLine:B,riseTips:re,flash:ne,px:new Float32Array(f.samples),py:new Float32Array(f.samples),pz:new Float32Array(f.samples)})}lt={root:M,slots:w,cfg:f,palette:g,nextSpawn:0,lastSide:0,lastPalette:-1,wasVisible:!1,rnd:Dt(172525)}},lr=function(o,f,g){let M=St.clamp((g-o)/(f-o),0,1);return M*M*(3-2*M)},qi=function(o,f,g,M){let w=M.rnd,y=tt;o.active=!0,o.phase="rise",o.age=0,o.life=2.75+w()*.85,o.center.copy(f),o.start.set(f.x+(w()-.5)*2.2,Math.max(-12.2,f.y-(y?6.5:7.5+w()*2.2)),f.z-1.8),o.curve=(w()-.5)*1.4,o.riseDur=(y?.34:.3)+w()*.18,o.color.setHex(g),o.innerColor.copy(o.color).lerp(o.white,.62);let T=y?9.4+w()*3.2:12.4+w()*4.2;for(let P=0;P<o.rays.length;P++){let C=o.rays[P],L=1-2*(P+.5)/o.rays.length,A=Math.sqrt(Math.max(0,1-L*L)),R=P*2.39996323;C.dx=Math.cos(R)*A,C.dy=L*.96,C.dz=Math.sin(R)*A*.68;let j=w(),H=.78+w()*.3;j<.62?(C.speed=T*H,C.trail=.15+w()*.065,C.tipMix=w()<.1?.44:0):j<.89?(C.speed=T*(.45+w()*.22),C.trail=.13+w()*.055,C.tipMix=.28+w()*.26):(C.speed=T*(.16+w()*.2),C.trail=.1+w()*.045,C.tipMix=.58+w()*.18),C.drag=.72+w()*.3,C.gravity=1.45+w()*.72,C.brightness=.68+w()*.38,C.lifeScale=.8+w()*.22,C.phase=w()*Math.PI*2,C.crackle=j>.91&&w()<.34||P%31===0,C.color.copy(o.color).lerp(o.innerColor,C.tipMix).multiplyScalar(C.brightness)}o.burstLines.visible=!1,o.burstTips.visible=!1,o.riseLine.visible=!0,o.riseTips.visible=!0,o.flash.visible=!1,o.group.visible=!0},ki=function(o,f){let g=o.rnd,M=-o.lastSide;M||(M=g()<.5?-1:1),o.lastSide=M;let w,y,T;g()<.13?(w=(g()-.5)*11,y=17.2+g()*2.6,T=-25-g()*6):tt?(w=M*(7+g()*3.1),y=5.4+g()*5.8,T=-18-g()*8):(w=M*(23+g()*8.5),y=5+g()*8.4,T=-17-g()*10);let C=(o.lastPalette+1+Math.floor(g()*(o.palette.length-1)))%o.palette.length;o.lastPalette=C,qi(f,new N(w,y,T),o.palette[C],o)},Ni=function(o){o.phase="burst",o.age=0,o.riseLine.visible=!1,o.riseTips.visible=!1,o.burstLines.visible=!0,o.burstTips.visible=!0,o.flash.visible=!0,o.flash.position.copy(o.center),o.flash.material.color.copy(o.color).lerp(o.white,.55),o.flash.scale.setScalar(2.2),o.flash.material.opacity=.52},Ha=function(o,f,g){if(o.age+=f,o.phase==="rise"){let H=o.riseDur,B=St.clamp(o.age/H,0,1),X=g.cfg.rise,re=W=>{let he=1-Math.pow(1-St.clamp(W,0,1),1.55);return[St.lerp(o.start.x,o.center.x,he)+Math.sin(he*Math.PI)*o.curve,St.lerp(o.start.y,o.center.y,he)+Math.sin(he*Math.PI)*.25,St.lerp(o.start.z,o.center.z,he)]},ne=o.riseLine.geometry.attributes.position.array,_e=o.riseLine.geometry.attributes.color.array,Ue=.105/H;for(let W=0;W<X;W++){let he=re(B-W*Ue/X),te=re(B-(W+1)*Ue/X),ke=W*6,rt=Math.pow(1-W/(X+.8),1.55)*.62,Oe=Math.pow(1-(W+1)/(X+.8),1.55)*.62;ne[ke]=he[0],ne[ke+1]=he[1],ne[ke+2]=he[2],ne[ke+3]=te[0],ne[ke+4]=te[1],ne[ke+5]=te[2],_e[ke]=(o.color.r*.55+.4)*rt,_e[ke+1]=(o.color.g*.55+.37)*rt,_e[ke+2]=(o.color.b*.55+.31)*rt,_e[ke+3]=(o.color.r*.55+.4)*Oe,_e[ke+4]=(o.color.g*.55+.37)*Oe,_e[ke+5]=(o.color.b*.55+.31)*Oe}o.riseLine.geometry.attributes.position.needsUpdate=!0,o.riseLine.geometry.attributes.color.needsUpdate=!0,o.riseLine.geometry.setDrawRange(0,X*2);let Be=re(B),Le=o.riseTips.geometry.attributes.position.array,ue=o.riseTips.geometry.attributes.color.array;Le[0]=Be[0],Le[1]=Be[1],Le[2]=Be[2],ue[0]=(o.color.r*.58+.38)*1.02,ue[1]=(o.color.g*.58+.36)*1.02,ue[2]=(o.color.b*.58+.32)*1.02,o.riseTips.geometry.attributes.position.needsUpdate=!0,o.riseTips.geometry.attributes.color.needsUpdate=!0,B>=1&&Ni(o);return}let M=o.age;if(M>=o.life){o.active=!1,o.group.visible=!1;return}let w=1-Ci(o.life*.52,o.life,M),y=Ci(0,.035,M),T=1+.25*Math.exp(-M*5),P=o.burstLines.geometry.attributes.position.array,C=o.burstLines.geometry.attributes.color.array,L=o.burstTips.geometry.attributes.position.array,A=o.burstTips.geometry.attributes.color.array,R=g.cfg.samples,j=0;for(let H=0;H<o.rays.length;H++){let B=o.rays[H],X=o.life*B.lifeScale,re=1-Ci(X*.62,X,M),ne=B.crackle&&M>.38?.38+.62*(.5+.5*Math.sin(M*29+B.phase)):1,_e=.95+.05*Math.sin(M*9+B.phase),Ue=w*re*y*T*ne*_e,Be=Math.exp(-B.drag*M),Le=(1-Be)/B.drag,ue=o.center.x+B.dx*B.speed*Le,W=o.center.y+B.dy*B.speed*Le-B.gravity*(M-Le)/B.drag,he=o.center.z+B.dz*B.speed*Le;L[H*3]=ue,L[H*3+1]=W,L[H*3+2]=he,A[H*3]=B.color.r*Ue*1.02,A[H*3+1]=B.color.g*Ue*1.02,A[H*3+2]=B.color.b*Ue*1.02;for(let te=0;te<R;te++){let ke=Math.max(0,M-te*B.trail/Math.max(1,R-1)),rt=Math.exp(-B.drag*ke),Oe=(1-rt)/B.drag;o.px[te]=o.center.x+B.dx*B.speed*Oe,o.py[te]=o.center.y+B.dy*B.speed*Oe-B.gravity*(ke-Oe)/B.drag,o.pz[te]=o.center.z+B.dz*B.speed*Oe}for(let te=0;te<R-1;te++){let ke=te/(R-1),rt=(te+1)/(R-1),Oe=Math.pow(1-ke,1.42),ot=Math.pow(1-rt,1.42),st=Ue*.58,He=j*6;P[He]=o.px[te],P[He+1]=o.py[te],P[He+2]=o.pz[te],P[He+3]=o.px[te+1],P[He+4]=o.py[te+1],P[He+5]=o.pz[te+1],C[He]=B.color.r*st*Oe,C[He+1]=B.color.g*st*Oe,C[He+2]=B.color.b*st*Oe,C[He+3]=B.color.r*st*ot,C[He+4]=B.color.g*st*ot,C[He+5]=B.color.b*st*ot,j++}}if(o.burstLines.geometry.attributes.position.needsUpdate=!0,o.burstLines.geometry.attributes.color.needsUpdate=!0,o.burstLines.geometry.setDrawRange(0,j*2),o.burstTips.geometry.attributes.position.needsUpdate=!0,o.burstTips.geometry.attributes.color.needsUpdate=!0,o.burstTips.geometry.setDrawRange(0,o.rays.length),M<.1){let H=1-M/.1;o.flash.material.opacity=.52*H*H,o.flash.scale.setScalar(2.2+4.8*(M/.1))}else if(M<o.life*.32){let H=1-(M-.1)/(o.life*.32-.1);o.flash.material.opacity=.025*H,o.flash.scale.setScalar(5.2+M*1.8)}else o.flash.material.opacity=0},Ml=function(o,f){let g=lt;if(!g)return;if(!(a.mode==="TREE"&&Re>.72&&!et.active&&!un)){g.wasVisible&&(g.slots.forEach(w=>{w.active=!1,w.group.visible=!1}),g.root.visible=!1),g.wasVisible=!1,g.nextSpawn=0,g.lastSide=0;return}if(g.wasVisible||(g.wasVisible=!0,g.root.visible=!0,g.nextSpawn=o+.22,g.lastSide=0),o>=g.nextSpawn){let w=g.slots.find(y=>!y.active);w?(ki(g,w),g.nextSpawn=o+(tt?1.25:.72)+g.rnd()*(tt?.55:.58),g.rnd()<.24&&(g.nextSpawn=o+.17)):g.nextSpawn=o+.22}g.slots.forEach(w=>{w.active&&Ha(w,f,g)})},Ir=function(){if(K&&(E.remove(K),K.geometry.dispose(),K.material.dispose(),K=null,ie=[]),r.snow.count<=0)return;let o=new _s(r.snow.sizeBase,0),f=new li({color:14216703,transparent:!0,opacity:.72,blending:ht,depthWrite:!1,toneMapped:!1});K=new fs(o,f,r.snow.count),K.instanceMatrix.setUsage(Jt);for(let g=0;g<r.snow.count;g++){Y.position.set((Math.random()-.5)*r.snow.range,Math.random()*r.snow.range,(Math.random()-.5)*r.snow.range),Y.rotation.set(Math.random()*Math.PI,Math.random()*Math.PI,Math.random()*Math.PI);let M=.5+Math.random()*r.snow.sizeVar;Y.scale.set(M,M,M),Y.updateMatrix(),K.setMatrixAt(g,Y.matrix),ie.push({vy:Math.random()*.5+.8,rx:(Math.random()-.5)*2,ry:(Math.random()-.5)*2,rz:(Math.random()-.5)*2})}E.add(K)},Hh=function(o,f){let g=new Ri(1,1),M=new li({map:Ge,transparent:!0,opacity:f?.58:.76,depthWrite:!1,blending:ht,side:Hi,toneMapped:!1}),w=new fs(g,M,o);w.instanceMatrix.setUsage(Jt),w.frustumCulled=!1;let y={mesh:w,particles:[],isDust:f,baseOpacity:M.opacity};pe.push(y),D.add(w);let T=new je;for(let P=0;P<o;P++){let C=new si,L=new Fh(C,f?"DUST":"SPARK",f);L.batch=y,L.instanceIndex=P;let A=f?.024+Math.random()*.065:L.isRim?.065+Math.random()*.095:Math.random()<.19?.2+Math.random()*.13:.1+Math.random()*.11;C.scale.setScalar(A),L.baseScale=A,C.position.copy(f?L.posScatter:L.posTree),C.quaternion.copy(b.quaternion),C.updateMatrix(),w.setMatrixAt(P,C.matrix);let R=Math.random();f?T.set(R<.36?16770489:R<.61?14151395:R<.85?16777215:16762746):L.isRim?T.set(R<.3?16765820:R<.52?16770989:R<.72?16759904:R<.89?16774358:16751697):T.set(R<.17?1523503:R<.35?2119228:R<.53?2844743:R<.69?3700561:R<.82?4950364:R<.9?6919787:R<.96?14728310:16767377),T.multiplyScalar(f?.78:L.isRim?1.08:1),w.setColorAt(P,T),y.particles.push(L),U.push(L)}if(w.instanceColor){y.winterColors=new Float32Array(w.instanceColor.array);let P=new Float32Array(y.winterColors.length),C=new je;for(let R=0;R<y.particles.length;R++){let j=y.particles[R],H=j.seed,B=Math.exp(-Math.pow((j.posGalaxy.x+13)/13,2)),X;H<.48?X=H*31%1<.4?16777215:14477567:H<.67?X=10402047:H<.81?X=11970018:H<.89?X=15185351:X=B>.3||H*17%1<.4?16768945:13950716;let re=(f?.55:.68)+H*7.37%1*(f?.26:.46)+B*.08;C.setHex(X).multiplyScalar(re),P[R*3]=C.r,P[R*3+1]=C.g,P[R*3+2]=C.b}y.galaxyColors=P;let L=new Float32Array(y.winterColors.length),A=new je;for(let R=0;R<y.particles.length;R++){let j=y.particles[R],H=j.seed,B;H<.26?B=H*31%1<.45?16775423:16769522:H<.46?B=14468351:H<.64?B=15764680:H<.8?B=11041023:H<.91?B=8423679:B=14965416;let X=(f?.5:.64)+H*7.37%1*(f?.28:.5);A.setHex(B).multiplyScalar(X),L[R*3]=A.r,L[R*3+1]=A.g,L[R*3+2]=A.b}y.scatterColors=L}w.instanceMatrix.needsUpdate=!0,w.instanceColor&&(w.instanceColor.needsUpdate=!0)},Qm=function(){let o=r.particles.treeHeight,f=r.particles.treeRadius;[{phase:.45,turns:8.7,scale:.92,width:.055,core:14084351,coreOpacity:.55,dust:3400,size:.44,wave:.025,colors:[16777215,14084607,16774360]},{phase:2.5,turns:7.25,scale:.82,width:.04,core:16769704,coreOpacity:.48,dust:2200,size:.4,wave:.085,colors:[16773839,16777215,16766352]},{phase:4.38,turns:6.05,scale:.72,width:.03,core:10470655,coreOpacity:.42,dust:1900,size:.4,wave:.13,colors:[14281727,16777215,12178687]}].forEach((R,j)=>{let H=[];for(let te=0;te<=280;te++){let ke=te/280,rt=ke*Math.PI*2*R.turns+R.phase,Oe=Math.max(.1,f*Math.pow(1-ke,.87)*R.scale);H.push(new N(Math.cos(rt)*Oe,-o/2+.62+ke*(o-1.08)+Math.sin(rt*1.9+R.phase)*R.wave,Math.sin(rt)*Oe))}let B=new Er(H),X=new li({color:R.core,transparent:!0,opacity:R.coreOpacity,blending:ht,depthWrite:!1,toneMapped:!1,fog:!1}),re=new pt(new Ma(B,380,R.width,6,!1),X);re.userData.baseOpacity=R.coreOpacity,re.userData.introKind="core",D.add(re),we.push(re);let ne=tt?Math.floor(R.dust*.42):R.dust,_e=new Float32Array(ne*3),Ue=new Float32Array(ne*3),Be=new je,Le=new N;for(let te=0;te<ne;te++){let ke=te/(ne-1);B.getPoint(St.clamp(ke+(Math.random()-.5)*.002,0,1),Le);let rt=j===0?.13:.1;Le.x+=(Math.random()-.5)*rt,Le.y+=(Math.random()-.5)*rt*.8,Le.z+=(Math.random()-.5)*rt,_e.set([Le.x,Le.y,Le.z],te*3);let Oe=Math.random();Be.set(R.colors[Oe<.52?0:Oe<.84?1:2]).multiplyScalar(Oe<.84?1.08:1.2),Ue.set([Be.r,Be.g,Be.b],te*3)}let ue=new ft;ue.setAttribute("position",new it(_e,3)),ue.setAttribute("color",new it(Ue,3));let W=new fi({map:Ge,size:R.size,vertexColors:!0,transparent:!0,opacity:.7,blending:ht,depthWrite:!1,sizeAttenuation:!0,toneMapped:!1,fog:!1}),he=new hi(ue,W);he.userData.baseOpacity=.7,he.userData.introKind="dust",he.userData.count=ne,D.add(he),we.push(he)}),se=new kt,se.position.set(0,o/2+1.45,0);let M=(R,j,H,B,X,re=0,ne=0)=>{let _e=new Zt(new qt({map:R,color:j,transparent:!0,opacity:X,blending:ht,depthWrite:!1,depthTest:!1,toneMapped:!1,fog:!1,rotation:re}));return _e.scale.set(H,B,1),_e.position.z=ne,_e.renderOrder=9,se.add(_e),_e},w=M(Ce,10471679,11.5,11.5,.66,0,-.15),y=M(ce,16777215,5.3,5.3,1,0,.12),T=M(ge,15004415,34,6.8,.98,0,.18);M(ge,13033727,21,4.6,.88,Math.PI/2,.16),M(ge,11128063,13,3.4,.46,.72,.1),M(ge,11128063,12,3.2,.4,-.72,.1),se.userData={halo:w,star:y,flareH:T};let P=new ar(13624319,3.1,12);se.add(P),D.add(se);let C=Dt(17120),L=[8378111,16747716,10466559,16765578];for(let R=1;R<=8;R++){let j=R/8,H=-o/2+3.8+j*(o-4.5),B=4-j*1.1,X=f*Math.pow(1-j,.86)+.18,re=R>=7?6:R>=4?8:9,ne=R*.73;for(let _e=0;_e<re;_e++){let Ue=_e/re*Math.PI*2+ne+(C()-.5)*.32,Be=.88+.11*Math.sin(Ue*6+R*1.7)+.065*Math.sin(Ue*11-j),Le=X*Be*.95+.2,ue=H-B*(.55+.11*Math.sin(Ue*3+R)),W=C(),he,te=16777215,ke,rt=.97,Oe=!1;W<.3?(he=z,ke=1.42):W<.56?(he=Xe,te=15923455,ke=1.78,rt=.96):W<.78?(he=Me,te=16769696,ke=1.26,rt=.98,Oe=!0):W<.94?(he=F,te=L[Math.floor(C()*L.length)],ke=1.2,rt=.96):(he=Me,te=16777215,ke=.72,rt=.9,Oe=!0),ke*=.9+C()*.24;let ot=new qt({map:he,color:te,transparent:!0,opacity:rt,blending:Oe?ht:Ta,depthWrite:!1,depthTest:!0,toneMapped:!1,fog:!1,rotation:(C()-.5)*.22}),st=new Zt(ot);st.position.set(Math.cos(Ue)*Le,ue,Math.sin(Ue)*Le),st.scale.set(ke,ke,1),st.renderOrder=3,st.userData={baseOpacity:rt,baseY:ue,phase:C()*Math.PI*2,baseRotation:ot.rotation,spin:(C()-.5)*.08},D.add(st),O.push(st)}}let A=tt?7:11;for(let R=0;R<A;R++){let j=[16777215,12574975,16770216][R%3],H=new Zt(new qt({map:Me,color:j,transparent:!0,opacity:.9,blending:ht,depthWrite:!1,toneMapped:!1,fog:!1})),B=(R+.5)/A;H.userData={radius:(f*Math.pow(1-B,.86)+.18)*(1.14+Math.random()*.3),height:-o/2+3.4+B*(o-4.2),speed:(.3+Math.random()*.32)*(R%2?1:-1),phase:Math.random()*Math.PI*2,baseScale:.55+Math.random()*.4,tw:Math.random()*Math.PI*2},H.renderOrder=4,D.add(H),Ie.push(H)}createGiftAndGround(o)},$m=function(o){let f=-o/2-1.3;for(let[L,A,R,j]of[[3.6,.045,.34,12574975],[5.5,.055,.24,16769704],[7.8,.055,.16,9419007],[10.6,.05,.09,7312345]]){let H=new li({color:j,transparent:!0,opacity:R,blending:ht,depthWrite:!1,side:Hi,toneMapped:!1,fog:!1}),B=new pt(new _a(L,L+A,128),H);B.rotation.x=-Math.PI/2,B.position.y=f,B.userData.baseOpacity=R,D.add(B),be.push(B)}let g=(L,A,R,j,H,B,X)=>{let re=new Zt(new qt({map:Ce,color:L,transparent:!0,opacity:j,blending:ht,depthWrite:!1,toneMapped:!1,fog:!1}));re.scale.set(A,R,1),re.position.set(H,B,X),re.userData.baseOpacity=j,D.add(re),be.push(re)};g(9419007,21,3.2,.32,0,f+.12,-.5),g(16769704,9,1.35,.26,.4,f+.18,.4);let M=tt?560:1650,w=new Float32Array(M*3),y=new Float32Array(M*3),T=new je;for(let L=0;L<M;L++){let A=L%5,R=1.6+Math.pow(Math.random(),.72)*14.5,j=A/5*Math.PI*2+R*.57+(Math.random()-.5)*.62;w[L*3]=Math.cos(j)*R,w[L*3+1]=f+(Math.random()-.5)*.34+Math.sin(R*1.4)*.12,w[L*3+2]=Math.sin(j)*R;let H=Math.random();T.set(H<.48?11128063:H<.74?16777215:H<.9?16770216:16764805).multiplyScalar(.82+Math.random()*.36),y[L*3]=T.r,y[L*3+1]=T.g,y[L*3+2]=T.b}let P=new ft;P.setAttribute("position",new it(w,3)),P.setAttribute("color",new it(y,3));let C=new hi(P,new fi({map:Ge,size:.46,vertexColors:!0,transparent:!0,opacity:.8,blending:ht,depthWrite:!1,sizeAttenuation:!0,toneMapped:!1,fog:!1}));C.userData.baseOpacity=.8,C.userData.spin=.15,D.add(C),be.push(C),oe=null},Up=function(){let o=r.particles.treeHeight,f=r.particles.treeRadius,g=new li({map:q,color:9739917,transparent:!0,alphaTest:.12,side:Hi,depthWrite:!0,toneMapped:!1,fog:!1}),M=Dt(17177);for(let W=0;W<=8;W++){let he=W/8,te=-o/2+3.8+he*(o-4.5),ke=4-he*1.1,rt=f*Math.pow(1-he,.86)+.18,Oe=W===8?10:W<2?18:16;for(let ot=0;ot<Oe;ot++){let st=ot/Oe*Math.PI*2+W*.57+(M()-.5)*.22,He=.86+.12*Math.sin(st*6+W*1.7)+.06*Math.sin(st*11-he),Lt=rt*He*(.92+M()*.12)+.34,De=Math.max(2.15,Lt*(.48+M()*.07)),Q=new Ri(Lt,De);Q.translate(Lt/2,0,0);let Se=new pt(Q,g);Se.rotation.order="YXZ",Se.rotation.y=-st;let Ee=-.075-M()*.075-(1-he)*.03;Se.rotation.z=Ee,Se.position.set(0,te-ke*(.3+M()*.07),0),Se.renderOrder=-2,Se.userData={bough:!0,baseOpacity:.95,baseTilt:Ee,phase:M()*Math.PI*2},D.add(Se),we.push(Se)}}let w=[],y=4.6,T=.66;for(let W=0;W<=420;W++){let he=W/420,te=he*Math.PI*2*y+T,ke=Math.max(.42,f*Math.pow(1-he,.87)*.82+.34);w.push(new N(Math.cos(te)*ke,-o/2+1.25+he*(o-3.42)+Math.sin(te*1.85+T)*.16,Math.sin(te)*ke))}let P=new Er(w),C=460,L=new Float32Array((C+1)*6),A=new Float32Array((C+1)*4),R=[],j=.64;for(let W=0;W<=C;W++){let he=W/C,te=P.getPoint(he),ke=P.getTangent(he).normalize(),rt=new N(te.x,0,te.z).normalize(),Oe=new N().crossVectors(ke,rt);Oe.lengthSq()<1e-5?Oe.set(0,1,0):Oe.normalize(),Oe.y<0&&Oe.negate();let ot=te.clone().addScaledVector(rt,.27),st=ot.clone().addScaledVector(Oe,j*.5),He=ot.clone().addScaledVector(Oe,-j*.5);if(L.set([st.x,st.y,st.z,He.x,He.y,He.z],W*6),A.set([he*6.2,0,he*6.2,1],W*4),W<C){let Lt=W*2;R.push(Lt,Lt+1,Lt+2,Lt+1,Lt+3,Lt+2)}}let H=new ft;H.setAttribute("position",new it(L,3)),H.setAttribute("uv",new it(A,2)),H.setIndex(R),H.computeVertexNormals();let B=new pt(H,new li({map:ve,color:12103320,transparent:!0,opacity:.99,side:Hi,depthWrite:!0,alphaTest:.04,toneMapped:!1,fog:!1,blending:Ta}));B.renderOrder=1,B.userData={baseOpacity:.99,introKind:"core"},D.add(B),we.push(B),[{phase:1.12,turns:7.1,scale:.91,width:.018,core:16762478,coreOpacity:.1,dust:2800,size:.52,wave:.1,colors:[16765562,16772538,16759904,16775134]},{phase:3.46,turns:5.55,scale:.75,width:.016,core:16767114,coreOpacity:.08,dust:1900,size:.46,wave:.18,colors:[16769952,16774359,16761966,16777215]}].forEach((W,he)=>{let te=[];for(let Fe=0;Fe<=280;Fe++){let $e=Fe/280,Ve=$e*Math.PI*2*W.turns+W.phase,Ke=Math.max(.12,f*Math.pow(1-$e,.87)*W.scale+.25);te.push(new N(Math.cos(Ve)*Ke,-o/2+.62+$e*(o-1.08)+Math.sin(Ve*1.9+W.phase)*W.wave,Math.sin(Ve)*Ke))}let ke=new Er(te),rt=new li({color:W.core,transparent:!0,opacity:W.coreOpacity,blending:ht,depthWrite:!1,toneMapped:!1,fog:!1}),Oe=new pt(new Ma(ke,380,W.width,6,!1),rt);Oe.userData.baseOpacity=W.coreOpacity,Oe.userData.introKind="core",D.add(Oe),we.push(Oe);let ot=tt?Math.floor(W.dust*.42):W.dust,st=new Float32Array(ot*3),He=new Float32Array(ot*3),Lt=new je,De=new N;for(let Fe=0;Fe<ot;Fe++){let $e=Fe/(ot-1);ke.getPoint(St.clamp($e+(Math.random()-.5)*.002,0,1),De);let Ve=he===0?.095:.08;De.x+=(Math.random()-.5)*Ve,De.y+=(Math.random()-.5)*Ve*.8,De.z+=(Math.random()-.5)*Ve,st.set([De.x,De.y,De.z],Fe*3);let Ke=Math.random();Lt.set(W.colors[Math.floor(Ke*W.colors.length)]).multiplyScalar(.92+Math.random()*.24),He.set([Lt.r,Lt.g,Lt.b],Fe*3)}let Q=new ft;Q.setAttribute("position",new it(st,3)),Q.setAttribute("color",new it(He,3));let Se=new fi({map:Ge,size:W.size,vertexColors:!0,transparent:!0,opacity:.64,blending:ht,depthWrite:!1,sizeAttenuation:!0,toneMapped:!1,fog:!1}),Ee=new hi(Q,Se);Ee.userData.baseOpacity=.64,Ee.userData.introKind="dust",Ee.userData.count=ot,D.add(Ee),we.push(Ee)}),se=new kt,se.position.set(0,o/2+1.45,0);let re=(W,he,te,ke,rt,Oe=0,ot=0)=>{let st=new Zt(new qt({map:W,color:he,transparent:!0,opacity:rt,blending:ht,depthWrite:!1,depthTest:!1,toneMapped:!1,fog:!1,rotation:Oe}));return st.scale.set(te,ke,1),st.position.z=ot,st.renderOrder=9,se.add(st),st},ne=re(Ce,16762484,7.2,7.2,.25,0,-.15),_e=re(ce,13021563,4.5,4.5,1,0,.12),Ue=re(ge,16767377,11.2,2.5,.28,0,.18);re(ge,16762997,7.6,2,.2,Math.PI/2,.16),re(ge,16766086,5.4,1.55,.12,.72,.1),re(ge,16766086,5,1.45,.1,-.72,.1),se.userData={halo:ne,star:_e,flareH:Ue};let Be=new ar(16761966,2.2,13);se.add(Be),D.add(se);let Le=Dt(17120);for(let W=1;W<=8;W++){let he=W/8,te=-o/2+3.8+he*(o-4.5),ke=4-he*1.1,rt=f*Math.pow(1-he,.86)+.18,Oe=W>=7?8:W>=4?9:10,ot=W*.73;for(let st=0;st<Oe;st++){let He=st/Oe*Math.PI*2+ot+(Le()-.5)*.32,Lt=.88+.11*Math.sin(He*6+W*1.7)+.065*Math.sin(He*11-he),De=rt*Lt+.4,Q=te-ke*(.49+.11*Math.sin(He*3+W)),Se=Le(),Ee,Fe=16777215,$e,Ve=.97,Ke=!1;Se<.25?(Ee=Z,Fe=13185577,$e=1.34):Se<.47?(Ee=Z,Fe=15053895,$e=1.26):Se<.55?(Ee=Z,Fe=15783316,$e=1.22):Se<.6?(Ee=Z,Fe=2058312,$e=1.2):Se<.74?(Ee=fe,$e=1.48):Se<.83?(Ee=z,$e=1.58):Se<.92?(Ee=Me,Fe=16765562,$e=1.42,Ve=.98,Ke=!0):Se<.98?(Ee=F,Fe=16770738,$e=1.54,Ve=.97):(Ee=Xe,Fe=16774365,$e=1.75,Ve=.92),$e*=1.02+Le()*.24;let We=new qt({map:Ee,color:Fe,transparent:!0,opacity:Ve,blending:Ke?ht:Ta,depthWrite:!1,depthTest:!0,toneMapped:!1,fog:!1,rotation:(Le()-.5)*.22}),Mt=new Zt(We);Mt.position.set(Math.cos(He)*De,Q,Math.sin(He)*De),Mt.scale.set($e,$e,1),Mt.renderOrder=3,Mt.userData={baseOpacity:Ve,baseY:Q,phase:Le()*Math.PI*2,baseRotation:We.rotation,spin:(Le()-.5)*.08},D.add(Mt),O.push(Mt)}}let ue=tt?8:13;for(let W=0;W<ue;W++){let he=[16768928,16773063,16777215][W%3],te=new Zt(new qt({map:Me,color:he,transparent:!0,opacity:.9,blending:ht,depthWrite:!1,toneMapped:!1,fog:!1})),ke=(W+.5)/ue;te.userData={radius:(f*Math.pow(1-ke,.86)+.18)*(1.04+Math.random()*.24),height:-o/2+3.4+ke*(o-4.2),speed:(.26+Math.random()*.28)*(W%2?1:-1),phase:Math.random()*Math.PI*2,baseScale:.38+Math.random()*.3,tw:Math.random()*Math.PI*2},te.renderOrder=4,D.add(te),Ie.push(te)}Dp(o)},Dp=function(o){let f=-o/2-.55;for(let[A,R,j,H]of[[3.1,.035,.09,16769187],[5.4,.04,.065,16764808],[8.2,.045,.04,16771005]]){let B=new li({color:H,transparent:!0,opacity:j,blending:ht,depthWrite:!1,side:Hi,toneMapped:!1,fog:!1}),X=new pt(new _a(A,A+R,128),B);X.rotation.x=-Math.PI/2,X.position.y=f,X.userData.baseOpacity=j,D.add(X),be.push(X)}let g=(A,R,j,H,B,X,re)=>{let ne=new Zt(new qt({map:Ce,color:A,transparent:!0,opacity:H,blending:ht,depthWrite:!1,toneMapped:!1,fog:!1}));ne.scale.set(R,j,1),ne.position.set(B,X,re),ne.userData.baseOpacity=H,D.add(ne),be.push(ne)};g(16762228,25,4.6,.32,0,f+.15,-.8),g(16772559,11,2,.2,.2,f+.2,.3);let M=tt?480:1350,w=new Float32Array(M*3),y=new Float32Array(M*3),T=new je;for(let A=0;A<M;A++){let R=A%5,j=1.6+Math.pow(Math.random(),.72)*13.5,H=R/5*Math.PI*2+j*.57+(Math.random()-.5)*.62;w[A*3]=Math.cos(H)*j,w[A*3+1]=f+(Math.random()-.5)*.34+Math.sin(j*1.4)*.12,w[A*3+2]=Math.sin(H)*j;let B=Math.random();T.set(B<.52?16769704:B<.76?16774364:B<.91?16761709:16776693).multiplyScalar(.78+Math.random()*.34),y[A*3]=T.r,y[A*3+1]=T.g,y[A*3+2]=T.b}let P=new ft;P.setAttribute("position",new it(w,3)),P.setAttribute("color",new it(y,3));let C=new hi(P,new fi({map:Ge,size:.38,vertexColors:!0,transparent:!0,opacity:.58,blending:ht,depthWrite:!1,sizeAttenuation:!0,toneMapped:!1,fog:!1}));C.userData.baseOpacity=.58,C.userData.spin=.11,D.add(C),be.push(C),[{x:-8.15,z:7.65,s:1.98,c:10431524,rib:14267241,r:.14},{x:-6.35,z:8.72,s:1.62,c:14005100,rib:12136232,r:-.12},{x:-4.55,z:8.05,s:2.02,c:1858115,rib:13186089,r:.08},{x:-2.65,z:8.76,s:1.6,c:10234659,rib:14267241,r:-.16},{x:-.78,z:8.12,s:1.94,c:13580845,rib:14797470,r:.1},{x:1.05,z:8.76,s:1.62,c:13082715,rib:12137002,r:-.12},{x:2.92,z:8.05,s:1.98,c:1924421,rib:14267241,r:.08},{x:4.78,z:8.68,s:1.62,c:11679275,rib:14797470,r:-.15},{x:6.55,z:7.88,s:1.94,c:14004330,rib:11808552,r:.1},{x:8.12,z:7.2,s:1.72,c:1791297,rib:14267241,r:-.13},{x:.08,z:6.85,s:1.58,c:8332576,rib:14267241,r:.04}].forEach(A=>{let R=new kt,j=f+A.s/2-.05,H=new zn({color:A.c,roughness:.58,metalness:.05,envMapIntensity:.45,toneMapped:!1,fog:!1}),B=new pt(new ji(A.s,A.s,A.s),H);R.add(B);let X=new zn({color:new je(A.rib).multiplyScalar(.86),roughness:.38,metalness:.14,envMapIntensity:.55,toneMapped:!1,fog:!1}),re=A.s*.155;R.add(new pt(new ji(re,A.s+.025,A.s+.025),X)),R.add(new pt(new ji(A.s+.025,A.s+.025,re),X));let ne=new pt(new ji(A.s+.03,A.s*.12,A.s+.03),new zn({color:new je(A.rib).multiplyScalar(.86),roughness:.42,metalness:.12,toneMapped:!1,fog:!1}));ne.position.y=A.s*.44,R.add(ne);let _e=new Zt(new qt({map:Ae,color:new je(A.rib).multiplyScalar(.78),transparent:!0,toneMapped:!1,depthWrite:!1,fog:!1}));_e.scale.set(A.s*.72,A.s*.72,1),_e.position.y=A.s/2+A.s*.18,R.add(_e),R.position.set(A.x,j,A.z),R.rotation.y=A.r,R.userData.baseOpacity=1,D.add(R),be.push(R)}),oe=null},Sl=function(){if(Gt||!ye||!D)return;let o=r.particles.treeHeight,f=new kt;f.visible=!1,D.add(f);let g=[],M=[],w=Dt(172929),y=tt?40:64,T=tt?15:28,P=[16761562,16767464,16753608,16770288];for(let A=0;A<y;A++){let R=new Zt(new qt({map:ye,color:P[Math.floor(w()*P.length)],transparent:!0,opacity:0,depthWrite:!1,toneMapped:!1,fog:!1,rotation:w()*Math.PI*2}));R.userData={active:!1,progress:0,angle0:0,twist:0,riseSpeed:.21+w()*.11,radiusPad:1.13+w()*.22,flutterAmp:.16+w()*.3,flutterSpeed:.6+w()*.9,flutterPhase:w()*Math.PI*2,baseScale:.56+w()*.44,spinSpeed:(w()-.5)*1.8,twinkle:w()*Math.PI*2},R.visible=!1,R.renderOrder=5,f.add(R),M.push(R)}let C=[16774351,16769696,16777215,13625087];for(let A=0;A<T;A++){let R=new Zt(new qt({map:Me,color:C[A%C.length],transparent:!0,opacity:0,blending:ht,depthWrite:!1,toneMapped:!1,fog:!1}));R.userData={kind:"star",tHeight:w(),riseSpeed:(.09+w()*.07)*(A%2?1:-1),angle:w()*Math.PI*2,speed:.52+w()*.42,radiusPad:1.1+w()*.26,flutterAmp:.14+w()*.28,flutterSpeed:.8+w()*1.2,flutterPhase:w()*Math.PI*2,baseScale:.5+w()*.55,spinSpeed:0,twinkle:w()*Math.PI*2},R.renderOrder=6,f.add(R),g.push(R)}let L=new Zt(new qt({map:Ce,color:16767468,transparent:!0,opacity:0,blending:ht,depthWrite:!1,depthTest:!1,toneMapped:!1,fog:!1}));L.position.set(0,o/2+1.2,0),L.renderOrder=10,L.visible=!1,f.add(L),Gt={group:f,sprites:g,petalPool:M,flash:L,energy:0,spinBoost:0,direction:1,lastTriggerAt:-1e9,holdMs:7e3,streamAngle:0,lastStreamAngle:null,streamDirection:1,streamAlpha:0,emitAccum:0,activePetals:0,nextPetal:0}},Op=function(o){if(!o||!o.petalPool||!o.petalPool.length)return;let f=o.petalPool[o.nextPetal%o.petalPool.length];o.nextPetal=(o.nextPetal+1)%o.petalPool.length;let g=f.userData;g.active=!0,g.progress=0,g.angle0=o.streamAngle+(Math.random()-.5)*.12,g.twist=o.streamDirection*(.55+Math.random()*.7),f.visible=!0,f.material.opacity=0},zh=function(o,f){if(Sl(),!Gt)return;let g=Gt;g.lastTriggerAt=typeof f=="number"?f:performance.now(),g.direction=o&&o.direction<0?-1:1,g.spinBoost=Math.min(2.4,g.spinBoost+1.35),a.gestureNotice="🌸 花瓣随指尖从树底环绕到树顶",a.gestureNoticeUntil=performance.now()+1800,Kt()},Np=function(o,f){Gt||Sl();let g=Gt;if(!g)return;let M=performance.now(),w=a.mode==="TREE"&&Re>.3,y=M-g.lastTriggerAt<g.holdMs,T=w&&y?1:0,P=T>g.energy?1/.45:1/1.5;g.energy+=(T-g.energy)*(1-Math.exp(-P*f));let C=cr;g.streamAngle=C.streamAngle,g.lastStreamAngle==null&&(g.lastStreamAngle=g.streamAngle);let L=g.streamAngle-g.lastStreamAngle;Math.abs(L)>5e-4&&(g.streamDirection=L>0?1:-1),g.lastStreamAngle=g.streamAngle,g.emitting=w&&C.turning&&!a.dragging;let A=g.emitting?1:0;if(g.streamAlpha+=(A-g.streamAlpha)*(1-Math.exp(-(g.emitting?1/.3:1/.9)*f)),g.emitting)for(g.emitAccum+=St.clamp(Math.abs(C.turnRate)*2.2,3.4,10)*f;g.emitAccum>=1;)Op(g),g.emitAccum-=1;else g.emitAccum=0;g.activePetals=0;let R=r.particles.treeHeight;for(let B of g.petalPool){let X=B.userData;if(!X.active)continue;if(X.progress+=X.riseSpeed*f*(1+g.spinBoost*.3),X.progress>=1){X.active=!1,B.visible=!1,B.material.opacity=0;continue}g.activePetals++;let re=X.progress,ne=X.angle0+re*X.twist,Ue=(r.particles.treeRadius*Math.pow(1-re,.86)+.18)*X.radiusPad+Math.sin(o*X.flutterSpeed+X.flutterPhase)*X.flutterAmp,Be=-R/2+1.9+re*(R-3.2)+Math.sin(o*.9+X.twinkle)*.22;B.position.set(Math.cos(ne)*Ue,Be,Math.sin(ne)*Ue);let Le=Math.min(1,Math.min(re/.1,(1-re)/.16)),ue=.68+.32*Math.sin(o*2.1+X.twinkle);B.material.opacity=g.streamAlpha*.96*Le*ue;let W=1+.05*Math.sin(o*1.8+X.twinkle),he=X.baseScale*W*(.82+.18*g.streamAlpha);B.scale.set(he,he,1),B.material.rotation+=X.spinSpeed*f}if(g.group.visible=g.energy>.015||g.activePetals>0||g.streamAlpha>.02,!g.group.visible)return;g.spinBoost*=Math.exp(-f/1.1);let j=g.direction*(.55+g.spinBoost*1.6);for(let B of g.sprites){let X=B.userData;X.angle+=j*X.speed*f,X.tHeight+=X.riseSpeed*f*(1+g.spinBoost*.45),X.tHeight>1.06?X.tHeight-=1.12:X.tHeight<-.06&&(X.tHeight+=1.12);let re=St.clamp(X.tHeight,0,1),_e=(r.particles.treeRadius*Math.pow(1-re,.86)+.18)*X.radiusPad+Math.sin(o*X.flutterSpeed+X.flutterPhase)*X.flutterAmp,Ue=-R/2+2.2+re*(R-3.4)+Math.sin(o*.9+X.twinkle)*.3;B.position.set(Math.cos(X.angle)*_e,Ue,Math.sin(X.angle)*_e);let Be=Math.min(1,Math.min((X.tHeight+.06)/.22,(1.06-X.tHeight)/.22)),Le=.68+.32*Math.sin(o*(X.kind==="star"?3.2:2.1)+X.twinkle);B.material.opacity=g.energy*(X.kind==="petal"?.96:.88)*Be*Le;let ue=X.kind==="star"?1+.12*Math.sin(o*2.6+X.twinkle):1+.05*Math.sin(o*1.8+X.twinkle),W=X.baseScale*ue*(.85+.15*g.energy);B.scale.set(W,W,1),X.kind==="petal"&&(B.material.rotation+=X.spinSpeed*f)}let H=(M-g.lastTriggerAt)/1e3;if(H<.65&&g.energy>.05){g.flash.visible=!0;let B=St.clamp(H/.65,0,1);g.flash.material.opacity=(1-B)*.85*g.energy;let X=3.5+15*(1-Math.pow(1-B,2));g.flash.scale.set(X,X,1)}else g.flash.visible=!1},kh=function(){Hh(r.particles.count,!1),Up(),k.parent!==D&&D.add(k)},Gh=function(){Hh(r.particles.dustCount,!0)},Bp=function(){let o=(y,T,P,C,L,A)=>{let R=Dt(A);for(let j=0;j<C;j++){let H=R()*T,B=R()*P,X=3+Math.pow(R(),1.8)*Math.min(T,P)*.085,re=y.createRadialGradient(H,B,0,H,B,X);re.addColorStop(0,L[Math.floor(R()*L.length)]),re.addColorStop(.34,L[Math.floor(R()*L.length)]),re.addColorStop(1,"rgba(255,255,255,0)"),y.globalAlpha=.17+R()*.48,y.fillStyle=re,y.beginPath(),y.arc(H,B,X,0,Math.PI*2),y.fill()}y.globalAlpha=1},f=(y,T,P,C,L)=>{let A=Dt(L);for(let R=0;R<C;R++){let j=A()*T,H=A()*P,B=.8+A()*3.4;y.fillStyle=`rgba(255,255,255,${.28+A()*.6})`,y.beginPath(),y.arc(j,H,B,0,Math.PI*2),y.fill()}},g=(y,T,P,C,L)=>{y.fillStyle=L;for(let A=0;A<4;A++){let R=P-C*(A/4),j=C*(.46-A*.065);y.beginPath(),y.moveTo(T,R-C*.32),y.lineTo(T-j*.46,R+j*.23),y.lineTo(T+j*.46,R+j*.23),y.closePath(),y.fill()}y.fillStyle="#3a3028",y.fillRect(T-3,P-2,6,C*.15)},M=(y,T,P,C,L,A)=>{let R=116*C,j=62*C;y.fillStyle=L,y.fillRect(T-R/2,P-j,R,j),y.fillStyle="#4d2d24",y.beginPath(),y.moveTo(T-R*.58,P-j),y.lineTo(T,P-j-48*C),y.lineTo(T+R*.58,P-j),y.closePath(),y.fill(),y.fillStyle="rgba(250,252,251,.94)",y.beginPath(),y.moveTo(T-R*.59,P-j+3),y.lineTo(T,P-j-50*C),y.lineTo(T+R*.59,P-j+3),y.lineTo(T+R*.44,P-j-4),y.lineTo(T,P-j-34*C),y.lineTo(T-R*.44,P-j-4),y.closePath(),y.fill(),y.fillStyle=A,y.fillRect(T-9*C,P-j+8*C,18*C,j-8*C),y.fillRect(T-R*.42,P-j*.56,R*.84,8*C)},w=(y,T)=>{let P=document.createElement("canvas");P.width=512,P.height=384;let C=P.getContext("2d");T(C,512,384);let L=C.createRadialGradient(256,180,70,256,192,350);L.addColorStop(.5,"rgba(0,0,0,0)"),L.addColorStop(1,"rgba(8,18,16,.42)"),C.fillStyle=L,C.fillRect(0,0,512,384);let A=Dt(Number(y.slice(-2))||1);for(let R=0;R<1300;R++)C.fillStyle=A()<.5?`rgba(255,255,255,${.018+A()*.035})`:`rgba(0,0,0,${.018+A()*.03})`,C.fillRect(A()*512,A()*384,1+A()*1.3,1+A()*1.3);Ds(P.toDataURL("image/jpeg",.92),y)};w("memory-01",(y,T,P)=>{let C=y.createLinearGradient(0,0,0,P);C.addColorStop(0,"#29395f"),C.addColorStop(.46,"#805c65"),C.addColorStop(.65,"#e3aa7d"),C.addColorStop(1,"#e9e7df"),y.fillStyle=C,y.fillRect(0,0,T,P),y.fillStyle="#3a4055",y.beginPath(),y.moveTo(0,250),y.lineTo(85,168),y.lineTo(150,222),y.lineTo(242,146),y.lineTo(326,232),y.lineTo(414,174),y.lineTo(512,250),y.lineTo(512,310),y.lineTo(0,310),y.fill(),y.fillStyle="rgba(255,245,228,.76)",y.beginPath(),y.moveTo(242,146),y.lineTo(270,186),y.lineTo(244,199),y.lineTo(218,182),y.closePath(),y.fill(),y.beginPath(),y.moveTo(85,168),y.lineTo(112,199),y.lineTo(85,211),y.lineTo(60,194),y.closePath(),y.fill(),C=y.createLinearGradient(0,255,0,384),C.addColorStop(0,"#dce5e4"),C.addColorStop(1,"#f8f7f2"),y.fillStyle=C,y.beginPath(),y.moveTo(0,292),y.quadraticCurveTo(130,268,250,286),y.quadraticCurveTo(388,250,512,288),y.lineTo(512,384),y.lineTo(0,384),y.fill(),M(y,305,295,.68,"#6c3d2d","#d5a54d"),y.fillStyle="#ffd77f",y.fillRect(274,256,14,18),y.fillRect(324,256,14,18),g(y,64,308,126,"#263d34"),g(y,116,304,92,"#30483d"),g(y,446,305,116,"#273d35"),o(y,T,P,18,["rgba(255,215,142,.8)","rgba(255,246,218,.85)"],11),f(y,T,P,44,12)}),w("memory-02",(y,T,P)=>{let C=y.createLinearGradient(0,0,0,P);C.addColorStop(0,"#6f6045"),C.addColorStop(.5,"#c99a5e"),C.addColorStop(.72,"#e8c995"),C.addColorStop(1,"#f3e8d4"),y.fillStyle=C,y.fillRect(0,0,T,P),o(y,T,P,42,["rgba(255,229,154,.8)","rgba(255,248,212,.8)","rgba(255,188,94,.72)"],21);let L=Dt(22);for(let A=0;A<11;A++){let R=20+A*46+L()*18,j=6+L()*8;y.fillStyle="rgba(241,226,198,.88)",y.fillRect(R,86+L()*25,j,238);for(let H=0;H<5;H++)y.fillStyle="rgba(58,48,40,.46)",y.fillRect(R-2,110+L()*190,j+4,5+L()*6)}C=y.createLinearGradient(0,285,0,384),C.addColorStop(0,"rgba(246,235,213,.85)"),C.addColorStop(1,"#fbf7ed"),y.fillStyle=C,y.fillRect(0,300,T,84),f(y,T,P,36,23)}),w("memory-03",(y,T,P)=>{let C=y.createRadialGradient(252,170,16,252,180,285);C.addColorStop(0,"#315d4a"),C.addColorStop(.52,"#17382f"),C.addColorStop(1,"#081b19"),y.fillStyle=C,y.fillRect(0,0,T,P),y.strokeStyle="#1f4d36",y.lineCap="round";for(let L=0;L<20;L++)y.lineWidth=3+L*7%8,y.beginPath(),y.moveTo(L<10?-10:522,L<10?30+L*28:360-L*24),y.quadraticCurveTo(L%2?420:90,90+L%5*32,140+L*29%260,160+L*17%150),y.stroke();o(y,T,P,22,["rgba(255,206,115,.75)","rgba(255,246,215,.8)"],31),C=y.createRadialGradient(226,152,10,262,184,110),C.addColorStop(0,"#ffab91"),C.addColorStop(.26,"#e24332"),C.addColorStop(.72,"#a91f20"),C.addColorStop(1,"#5e1118"),y.fillStyle=C,y.beginPath(),y.arc(256,188,92,0,Math.PI*2),y.fill(),y.fillStyle="rgba(255,255,255,.38)",y.beginPath(),y.ellipse(222,149,29,15,-.55,0,Math.PI*2),y.fill(),y.fillStyle="#d8a64d",y.fillRect(237,82,38,24),y.fillStyle="#f4d58c",y.fillRect(244,76,24,8),f(y,T,P,28,32)}),w("memory-04",(y,T,P)=>{let C=y.createLinearGradient(0,0,0,P);C.addColorStop(0,"#ab3d31"),C.addColorStop(.5,"#7e2023"),C.addColorStop(1,"#2c0b10"),y.fillStyle=C,y.fillRect(0,0,T,P),o(y,T,P,26,["rgba(255,219,146,.72)","rgba(255,245,214,.68)"],41),y.save(),y.translate(256,214),y.rotate(-.07),y.fillStyle="#c9342b",y.fillRect(-124,-86,248,172),y.fillStyle="#e54a35",y.fillRect(-124,-86,248,18),y.fillStyle="#f3e4c5",y.fillRect(-18,-88,36,176),y.fillRect(-126,-10,252,34),y.fillStyle="#d9ad58",y.fillRect(-8,-88,5,176),y.fillRect(-126,-3,252,5),y.strokeStyle="#f3e4c5",y.lineWidth=18,y.lineCap="round",y.beginPath(),y.ellipse(-38,-103,31,22,-.38,0,Math.PI*2),y.stroke(),y.beginPath(),y.ellipse(38,-103,31,22,.38,0,Math.PI*2),y.stroke(),y.restore(),f(y,T,P,18,42)}),w("memory-05",(y,T,P)=>{let C=y.createLinearGradient(0,0,0,P);C.addColorStop(0,"#6d8390"),C.addColorStop(.56,"#b8c8ca"),C.addColorStop(1,"#f2f3ef"),y.fillStyle=C,y.fillRect(0,0,T,P),y.fillStyle="#eef2ef",y.beginPath(),y.moveTo(0,256),y.quadraticCurveTo(130,232,260,254),y.quadraticCurveTo(384,224,512,252),y.lineTo(512,384),y.lineTo(0,384),y.fill(),g(y,58,278,138,"#2a443b"),g(y,112,280,102,"#355045"),g(y,462,278,134,"#2c443d"),g(y,410,282,92,"#3c554b"),M(y,260,278,1,"#744938","#a8362d"),y.fillStyle="#ffd982",y.fillRect(220,234,24,25),y.fillRect(284,234,24,25),y.fillStyle="#f5efe0",y.fillRect(246,252,28,26),f(y,T,P,92,51)}),w("memory-06",(y,T,P)=>{let C=y.createLinearGradient(0,0,0,P);C.addColorStop(0,"#334962"),C.addColorStop(.45,"#b98167"),C.addColorStop(.68,"#edc391"),C.addColorStop(1,"#f0e9da"),y.fillStyle=C,y.fillRect(0,0,T,P),y.fillStyle="#364255",y.beginPath(),y.moveTo(0,238),y.lineTo(112,170),y.lineTo(208,226),y.lineTo(318,154),y.lineTo(400,222),y.lineTo(512,180),y.lineTo(512,296),y.lineTo(0,296),y.fill(),y.fillStyle="rgba(248,245,236,.84)",y.beginPath(),y.moveTo(0,292),y.quadraticCurveTo(120,260,260,286),y.quadraticCurveTo(400,260,512,290),y.lineTo(512,384),y.lineTo(0,384),y.fill(),M(y,142,306,1.08,"#a53c2d","#f1dec0"),y.fillStyle="#ffd884",y.fillRect(98,266,25,23),y.fillRect(164,266,25,23);for(let L=292;L<500;L+=38)y.fillStyle="#6f5543",y.fillRect(L,280,5,60),y.fillRect(L,290,38,5);g(y,458,312,120,"#293e37"),o(y,T,P,12,["rgba(255,221,153,.7)"],61),f(y,T,P,30,62)}),w("memory-07",(y,T,P)=>{let C=y.createRadialGradient(256,180,20,256,190,290);C.addColorStop(0,"#2d5b45"),C.addColorStop(.65,"#14372e"),C.addColorStop(1,"#061715"),y.fillStyle=C,y.fillRect(0,0,T,P),o(y,T,P,24,["rgba(255,216,135,.68)","rgba(246,249,232,.64)"],71);let L=Dt(72);for(let A=0;A<22;A++)y.save(),y.translate(40+L()*432,50+L()*280),y.rotate(L()*Math.PI*2),y.fillStyle=A%3?"#235b3d":"#37744d",y.beginPath(),y.ellipse(0,0,34+L()*16,11+L()*7,0,0,Math.PI*2),y.fill(),y.strokeStyle="rgba(170,203,156,.34)",y.lineWidth=2,y.beginPath(),y.moveTo(-24,0),y.lineTo(24,0),y.stroke(),y.restore();for(let A=0;A<36;A++){let R=48+L()*416,j=55+L()*270,H=7+L()*9,B=y.createRadialGradient(R-3,j-4,1,R,j,H);B.addColorStop(0,"#ff9c82"),B.addColorStop(.35,"#d93932"),B.addColorStop(1,"#76171d"),y.fillStyle=B,y.beginPath(),y.arc(R,j,H,0,Math.PI*2),y.fill()}f(y,T,P,42,73)}),w("memory-08",(y,T,P)=>{let C=y.createLinearGradient(0,0,0,P);C.addColorStop(0,"#1f4840"),C.addColorStop(.55,"#163a35"),C.addColorStop(1,"#0c2524"),y.fillStyle=C,y.fillRect(0,0,T,P),o(y,T,P,58,["rgba(255,211,121,.82)","rgba(255,245,207,.84)","rgba(255,180,86,.72)"],81),y.fillStyle="rgba(13,41,34,.8)";for(let A=0;A<6;A++){let R=250+A*21;y.beginPath(),y.moveTo(256,R-225),y.lineTo(256-(38+A*27),R),y.lineTo(256+(38+A*27),R),y.closePath(),y.fill()}let L=Dt(82);for(let A=0;A<48;A++){let R=256+(L()-.5)*(90+L()*90),j=100+L()*210,H=2+L()*7,B=y.createRadialGradient(R,j,0,R,j,H);B.addColorStop(0,"rgba(255,250,220,.95)"),B.addColorStop(.35,"rgba(255,211,115,.62)"),B.addColorStop(1,"rgba(255,180,80,0)"),y.fillStyle=B,y.beginPath(),y.arc(R,j,H,0,Math.PI*2),y.fill()}f(y,T,P,34,83)})},Ds=function(o,f){let g=new Image;g.decoding="async",g.onload=()=>{try{let w=g.naturalWidth||g.width||1,y=g.naturalHeight||g.height||1,T=Math.min(1,1024/Math.max(w,y)),P=Math.max(2,Math.round(w*T)),C=Math.max(2,Math.round(y*T)),L=document.createElement("canvas");L.width=P,L.height=C;let A=L.getContext("2d",{colorSpace:"srgb",alpha:!1,imageSmoothingQuality:"high"});A.imageSmoothingEnabled=!0,A.imageSmoothingQuality="high",A.fillStyle="#000",A.fillRect(0,0,P,C),A.drawImage(g,0,0,P,C);let R=new Sn(L);R.colorSpace=Qt,R.magFilter=Si,R.minFilter=ha,R.generateMipmaps=!0,R.anisotropy=Math.min(8,x&&x.capabilities?x.capabilities.getMaxAnisotropy():1),R.needsUpdate=!0,Vh(R,f,{width:P,height:C},o)}catch(M){console.warn("photo bake failed, fallback to raw texture",M);let w=new Fi(g);w.colorSpace=Qt,w.needsUpdate=!0,Vh(w,f,g,o)}},g.onerror=()=>console.warn("photo decode failed",f),g.src=o},eg=function(o){let f=document.createElement("canvas");f.width=384,f.height=384;let g=f.getContext("2d"),M=o.naturalWidth||o.width,w=o.naturalHeight||o.height,y=Math.min(M,w),T=(M-y)/2,P=(w-y)/2;g.beginPath(),g.arc(192,192,190,0,Math.PI*2),g.clip(),g.drawImage(o,T,P,y,y,0,0,384,384);let C=new Sn(f);return C.colorSpace=Qt,C.anisotropy=Math.min(8,x.capabilities.getMaxAnisotropy()),C},Vh=function(o,f,g,M){let w=g.width/g.height,y=4.9,T=4.9;w>1?T=y/w:y=T*w;let P=new kt,C=new kt,L=new kt,A=(j,H,B,X,re,ne)=>{let _e=new kt,Ue=j+B*2,Be=H+B+X,Le=new pt(new Ri(Ue,Be),new li({color:397839,transparent:!0,opacity:.34,depthWrite:!1,toneMapped:!1}));Le.renderOrder=6,Le.position.set(.055,-.06,-.03),_e.add(Le);let ue=new pt(new Ri(Ue,Be),new li({color:12827819,transparent:!0,opacity:1,depthWrite:!0,toneMapped:!1,side:Hi}));ue.renderOrder=8,_e.add(ue);let W=new pt(new Ri(j,H),new li({map:o,color:14209733,transparent:!0,opacity:1,depthWrite:!0,toneMapped:!1,side:Hi}));W.renderOrder=9,W.position.set(0,(X-B)/2,.02),_e.add(W);let he=new Zt(new qt({map:Ce,color:re,transparent:!0,opacity:ne,blending:ht,depthWrite:!1}));return he.scale.set(Ue*2.3,Be*2.3,1),he.position.z=-.12,he.renderOrder=5,_e.add(he),_e};C.add(A(y*.78,T*.78,y*.045,T*.2,16770749,.05)),L.add(A(y,T,y*.075,T*.22,16769966,.07)),L.visible=!1,P.add(C,L),P.userData={circle:C,focus:L,tilt:(Math.random()-.5)*.17},P.scale.setScalar(.9),k.add(P);let R=new Fh(P,"PHOTO",!1);R.photoId=f,R.texture=o,R.source=M,P.position.copy(R.posTree),U.push(R),Yi()},Fp=function(){ai="tree",pe.forEach(o=>{D.remove(o.mesh),o.mesh.geometry.dispose(),o.mesh.material.dispose()}),pe=[],we.forEach(o=>{D.remove(o),o.geometry.dispose(),o.material.dispose()}),we=[],be.forEach(o=>{D.remove(o),o.traverse?o.traverse(f=>{f.geometry?.dispose(),f.material?.dispose()}):(o.geometry?.dispose(),o.material?.dispose())}),be=[],O.forEach(o=>{D.remove(o),o.material?.dispose()}),O=[],Ie.forEach(o=>{D.remove(o),o.material?.dispose()}),Ie=[],se&&(D.remove(se),se.traverse(o=>{o.material&&o.material.dispose()}),se=null),oe&&(D.remove(oe),oe.traverse(o=>{o.geometry?.dispose(),o.material?.dispose()}),oe=null),U=U.filter(o=>o.type==="PHOTO")},Xh=function(){if(Zi==="live"){if(Gi==="loading")return" · "+(ka||"手势模型加载中…");if(Gi==="error")return" · 手势模型加载失败：点『重试』"}switch(Zi){case"live":return a.hand.detected?" · 手势识别中":" · 等待手势（20-30cm）";case"requesting":return" · 摄像头连接中…";case"denied":return" · 摄像头权限被拒：点『重试』";case"busy":return" · 摄像头被其他页面占用：关掉后用『重试』";case"no-device":return" · 没找到摄像头";case"ended":return" · 摄像头已断开：点『重试』";case"error":return" · 摄像头异常：点『重试』";default:return""}},pn=function(o,f){Zi=o,window.CAM_STATE=o;let g=document.getElementById("cam-status");if(g){g.classList.toggle("active",o==="live");let T=o==="live"?"#00ff00":o==="requesting"?"#ffcc00":"#ff3333";g.style.background=T,g.style.boxShadow="0 0 6px "+T}let M={idle:"摄像头未启动",requesting:"摄像头连接中…",live:"摄像头已连接",denied:"权限被拒",busy:"被其他页面占用","no-device":"未找到摄像头",ended:"摄像头已断开",error:"摄像头异常"},w=document.getElementById("cam-msg");if(w){let T=f?(M[o]||o)+" · "+f:M[o]||o;Gi==="loading"?T+=" · "+(ka||"模型加载中"):Gi==="error"?T+=" · 手势模型失败":Gi==="ready"&&o==="live"&&(T+=" · 手势就绪"),w.innerText=T}let y=document.getElementById("cam-retry");y&&y.classList.toggle("show",o!=="live"&&o!=="requesting"||Gi==="error"),Kt(),wl()},wl=function(){let o=document.getElementById("gesture-start");if(!o)return;let f=Zi!=="live"||Gi==="error"||Gi==="idle";o.classList.toggle("show",f),Zi!=="live"?o.innerText="✋ 开启手势识别":Gi==="error"&&(o.innerText="⟳ 重试手势模型")},Tl=function(){try{return JSON.parse(localStorage.getItem(jh)||"null")||{}}catch{return{}}},Al=function(o){try{localStorage.setItem(jh,JSON.stringify(Object.assign(Tl(),o)))}catch{}},Bs=function(o,f,g){let M=g&&g[f],w=M?o.findIndex(y=>y.key===M):-1;return w<=0?o.slice():[o[w],...o.slice(0,w),...o.slice(w+1)]},Rl=function(o,f,g){let M=null,w=new Promise((y,T)=>{M=setTimeout(()=>T(new Error((g||"操作")+"超时")),f)});return Promise.race([o,w]).finally(()=>{M&&clearTimeout(M)})},Vn=function(o){ka=o||"",Gi==="loading"&&(pn(Zi,""),Kt())},Fs=function(o,f){Gi=o,Wh=f||"",window.MODEL_STATE=o,pn(Zi,"")},Wp=function(){let o=document.getElementById("webcam-canvas"),f=o.getContext("2d",{willReadFrequently:!0});function g(){ae.readyState>=2&&f.drawImage(ae,0,0,o.width,o.height),requestAnimationFrame(g)}g()},Kh=function(o,f,g){let M=o.x-f.x,w=o.y-f.y,y=(o.z||0)-(f.z||0),T=g.x-f.x,P=g.y-f.y,C=(g.z||0)-(f.z||0),L=Math.hypot(M,w,y)||1e-6,A=Math.hypot(T,P,C)||1e-6,R=(M*T+w*P+y*C)/(L*A);return Math.acos(Math.max(-1,Math.min(1,R)))*180/Math.PI},jp=function(o){if(typeof o=="string")return o;let f=Array.isArray(o)?o[0]:o;return String(f&&(f.name||f.categoryName||f.label||f.displayName)||"")},Ul=function(o,f,g){if(!o||o.length<21)return f!=null&&(Ll[f]=null),null;let M=(Ke,We)=>Math.hypot(Ke.x-We.x,Ke.y-We.y,(Ke.z||0)-(We.z||0)),w=M(o[0],o[9]),y=M(o[5],o[17]),T=Math.max(w,y*.9,1e-4),P=Xp.map(Ke=>{let We=Kh(o[Ke.tip],o[Ke.pip],o[Ke.mcp]),Mt=M(o[Ke.tip],o[Ke.mcp])/T,Mi=M(o[Ke.tip],o[0])/Math.max(M(o[Ke.pip],o[0]),1e-4),Bi=Il((We-60)/105),Ft=Il((Mt-.4)/.85),Pi=Il((Mi-.95)/.55);return .5*Bi+.3*Ft+.2*Pi}),C=P;if(f!=null){let Ke=Ll[f];Ke&&(C=P.map((We,Mt)=>Ke[Mt]*.4+We*.6)),Ll[f]=C}let L=C.reduce((Ke,We)=>Ke+We,0)/C.length,A=C.filter(Ke=>Ke<Ut.foldedFinger).length,R=C.filter(Ke=>Ke>Ut.openFinger).length,j=M(o[4],o[8])/T,H=Kh(o[4],o[3],o[2]),B=M(o[4],o[5])/T,X=Math.min(M(o[4],o[7]),M(o[8],o[3]),M(o[4],o[8]))/T,re=[4,8,12,16,20],ne=0,_e=0,Ue=0;for(let Ke of re)ne+=o[Ke].x,_e+=o[Ke].y,Ue+=o[Ke].z||0;ne/=5,_e/=5,Ue/=5;let Be=0,Le=0,ue=0;for(let Ke=0;Ke<5;Ke++){let We=o[re[Ke]];Be+=Math.hypot(We.x-ne,We.y-_e,(We.z||0)-Ue),Le+=M(We,o[0]);for(let Mt=Ke+1;Mt<5;Mt++)ue=Math.max(ue,M(We,o[re[Mt]]))}let W=Be/5/T,he=Le/5/T,te=ue/T,ke=W<=Ut.fivePinchMaxSpread&&te<=Ut.fivePinchMaxPair&&he>=Ut.fivePinchMinReach,rt=o[5].x-o[0].x,Oe=o[5].y-o[0].y,ot=o[17].x-o[0].x,st=o[17].y-o[0].y,He=(rt*st-Oe*ot)/Math.max(1e-6,Math.hypot(rt,Oe)*Math.hypot(ot,st)),Lt=jp(g),De=Lt==="Right"&&He>Ut.palmFacingMin||Lt==="Left"&&He<-Ut.palmFacingMin,Q=!ke&&C[0]>.5&&C[1]<.68&&C[2]<.25&&C[3]<.3&&X<.72&&j<.95,Se=C.filter(Ke=>Ke>.78).length,Ee=H>Ut.thumbUpMinAngle&&B>Ut.thumbUpMinReach,Fe=A>=3&&Se===0&&C[0]<Ut.fistIndexMax&&!Q&&!ke&&!Ee&&he<Ut.fistMaxReach,$e=Fe&&A>=4&&L<.3,Ve=R>=3&&L>Ut.openAverage;return{fist:Fe,fistStrong:$e,fivePinch:ke,thumbUp:Ee,open:Ve,palmFacing:De,palmSin:He,handedness:Lt,tipSpread:W,tipReach:he,tipMaxPair:te,pinch:j<Ut.pinchStartRatio,fingerHeart:Q,pinchRatio:j,tipNear:X,thumbAngle:H,thumbReach:B,extension:C,extensions:C,curls:C,average:L}},Qh=function(){return{fistFrames:0,openFrames:0,pinchFrames:0,pinchReleaseFrames:0,pinchLatched:!1,heartFrames:0,galaxyFrames:0,lostFrames:0,lockedMode:null,holdCandidate:null,holdMs:0,lastT:0}},Va=function(o){o.fistFrames=0,o.openFrames=0,o.pinchFrames=0,o.pinchReleaseFrames=0,o.pinchLatched=!1,o.heartFrames=0,o.galaxyFrames=0,o.lostFrames=0,o.holdCandidate=null,o.holdMs=0,o.lastT=0},$h=function(o){if(!o||!o.extension)return!1;let f=o.extension;return f[0]>Ut.fistIndexMax&&f[1]<tn.otherFolded&&f[2]<tn.otherFolded&&f[3]<tn.otherFolded&&o.pinchRatio>tn.notPinching},ed=function(o){if(!o||!o.extension)return!1;let f=o.extension;return f[0]>Ut.fistIndexMax&&f[1]<.58&&f[2]<.58&&f[3]<.58&&!o.fist&&!o.fivePinch&&!o.fingerHeart},td=function(o,f){return a.mode!=="GALAXY"||a.dragging?!1:[o,f].filter(M=>M&&!M.fivePinch&&typeof M.pinchRatio=="number"&&M.pinchRatio<Ut.pinchEndRatio).length===1},Dl=function(){let o=()=>({active:!1,anchorX:0,anchorY:0,anchorT:0,lastSeen:0,moved:!1,triggered:!1,missed:0,lastDx:0});return{slots:[o(),o()],lastTrigger:-1e9,lastDirection:null,movingSlot:-1,poseActive:!1}},Yp=function(o){let f=Dl();o.slots=f.slots,o.lastTrigger=-1e9,o.lastDirection=null,o.movingSlot=-1,o.poseActive=!1},qp=function(o){return(o[0].x+o[5].x+o[9].x+o[13].x+o[17].x)/5},Zp=function(o){return(o[0].y+o[5].y+o[9].y+o[13].y+o[17].y)/5},Ol=function(o,f){return!!o&&!!f&&f.length>=21&&!!o.open&&!!o.palmFacing&&!o.fivePinch&&!(typeof o.pinchRatio=="number"&&o.pinchRatio<Ut.pinchEndRatio)},id=function(){return{active:!1,lastX:[null,null],lastY:[null,null],driver:-1,cands:[],moved:!1,lastMoveAt:-1e9}},nd=function(o){o.active=!1,o.lastX=[null,null],o.lastY=[null,null],o.driver=-1,o.cands=[],o.moved=!1,o.lastMoveAt=-1e9},rd=function(o,f,g,M,w,y){let T=!!f!=!!g,P=[];if(a.mode==="GALAXY"&&!a.dragging&&T&&(Ol(f,M)&&P.push(0),Ol(g,w)&&P.push(1)),!P.length)return nd(o),!1;let C=[null,null],L=[null,null];for(let _e of P){let Ue=_e===0?M:w;C[_e]=qp(Ue),L[_e]=Zp(Ue)}if(!(o.active&&o.cands.length===P.length&&o.cands.every((_e,Ue)=>_e===P[Ue])))return o.active=!0,o.cands=P.slice(),o.lastX=C.slice(),o.lastY=L.slice(),o.driver=P.length===1?P[0]:-1,o.moved=!1,!1;let R=P[0],j=C[R]-o.lastX[R],H=L[R]-o.lastY[R];if(o.moved=!1,Math.hypot(j,H)<fn.startDelta)return!1;if(Math.abs(j)>fn.maxStep||Math.abs(H)>fn.maxStep)return o.lastX=C.slice(),o.lastY=L.slice(),o.driver=-1,!1;o.lastX=C.slice(),o.lastY=L.slice(),o.driver=R;let B=Number.isFinite(a.camX)?a.camX:0,X=Number.isFinite(a.camY)?a.camY:0,re=Math.max(-fn.maxOffset,Math.min(fn.maxOffset,B+j*fn.gain)),ne=Math.max(-fn.maxOffset,Math.min(fn.maxOffset,X+H*fn.gain));return a.camX=re,a.camY=ne,o.moved=re!==B||ne!==X,o.moved&&(o.lastMoveAt=typeof y=="number"?y:performance.now()),o.moved},ad=function(){return{active:!1,spread:null,zone:"",moved:!1,lastMoveAt:-1e9}},Nl=function(o){o.active=!1,o.spread=null,o.zone="",o.moved=!1,o.lastMoveAt=-1e9},sd=function(o,f,g,M,w,y,T){let P=!!f!=!!g,C=P?f||g:null,L=P?f?M:w:null;if(!((a.mode==="SCATTER"||a.mode==="HEART")&&!a.dragging&&P&&!!C&&!!L&&L.length>=21))return Nl(o),!1;if(C.fist||C.fingerHeart)return o.active=!1,o.spread=null,o.zone="",o.moved=!1,!1;let R=typeof C.tipSpread=="number"&&Number.isFinite(C.tipSpread)?C.tipSpread:null;if(R==null)return Nl(o),!1;let j=Wn.smooth;o.spread=o.spread==null?R:o.spread*(1-j)+R*j;let H=Wn.openSpread-Wn.pinchSpread,B=(o.spread-Wn.pinchSpread)/H;B=Math.max(0,Math.min(1,B)),B=B*B*(3-2*B);let X=Wn.maxZ+(Wn.minZ-Wn.maxZ)*B,re=Number.isFinite(a.camZ)?a.camZ:Number.isFinite(y)?y:48;return o.zone=B<.35?"out":B>.65?"in":"mid",o.moved=Math.abs(X-re)>.3,o.active=o.zone!=="in"||o.moved||Number.isFinite(y)&&Math.abs(X-y)>.8,a.camZ=X,o.moved&&(o.lastMoveAt=typeof T=="number"?T:performance.now()),o.moved},od=function(){return{samples:[],angle:0,streamAngle:0,rateWin:[],turnRate:0,lastAngle:null,centerX:0,centerY:0,radius:0,missed:0,poseActive:!1,turning:!1,direction:0,lastTrigger:-1e9}},Jp=function(o){o.samples.length=0,o.angle=0,o.lastAngle=null,o.streamAngle=0,o.rateWin.length=0,o.turnRate=0,o.centerX=0,o.centerY=0,o.radius=0,o.missed=0,o.poseActive=!1,o.turning=!1,o.direction=0,o.lastTrigger=-1e9},ld=function(o,f,g,M,w,y){let T=typeof y=="number"?y:performance.now(),P=!!f!=!!g,C=P?f||g:null,L=P?f?M:w:null;if(!(a.mode==="TREE"&&!a.dragging&&P&&!!C&&!!L&&L.length>=21&&ed(C)))return o.missed++,o.turning=!1,o.missed>mn.gapFrames&&(o.samples.length=0,o.angle=0,o.lastAngle=null,o.centerX=0,o.centerY=0,o.radius=0,o.poseActive=!1),null;o.missed=0,o.poseActive=!0;let R=1-L[8].x,j=L[8].y,H=o.samples.length?o.samples[o.samples.length-1]:null;for(o.samples.push({x:R,y:j,t:T});o.samples.length&&T-o.samples[0].t>mn.windowMs;)o.samples.shift();if(H){let Be=R-H.x,Le=j-H.y;if(Math.hypot(Be,Le)>=.004){let ue=Math.atan2(Le,Be);if(o.lastAngle==null)o.lastAngle=ue;else{let W=ue-o.lastAngle;W>Math.PI?W-=Math.PI*2:W<-Math.PI&&(W+=Math.PI*2),o.angle+=W,o.streamAngle+=W,o.rateWin.push({t:T,d:W}),o.lastAngle=ue}}}for(;o.rateWin.length&&T-o.rateWin[0].t>700;)o.rateWin.shift();if(o.rateWin.length>1){let Be=0;for(let ue of o.rateWin)Be+=ue.d;let Le=(T-o.rateWin[0].t)/1e3;o.turnRate=Le>.2?Math.abs(Be)/Le:0}else o.turnRate=0;if(o.samples.length<mn.minSamples)return null;let B=0,X=0;for(let Be of o.samples)B+=Be.x,X+=Be.y;B/=o.samples.length,X/=o.samples.length;let re=0;for(let Be of o.samples)re+=Math.hypot(Be.x-B,Be.y-X);let ne=re/o.samples.length;if(o.centerX=B,o.centerY=X,o.radius=ne,ne<mn.minRadius||ne>mn.maxRadius)return o.angle*=.82,o.turning=!1,null;let _e=Math.max(.25,(T-o.samples[0].t)/1e3),Ue=Math.abs(o.angle)/_e;if(o.turning=o.turnRate>=mn.minTurnRate,Math.abs(o.angle)>=mn.triggerTurn){if(T-o.lastTrigger>=mn.cooldownMs)return o.direction=o.angle>0?1:-1,o.angle=0,o.lastTrigger=T,{direction:o.direction,radius:ne};o.angle=Math.sign(o.angle)*mn.triggerTurn*.92}return null},cd=function(o,f,g,M,w,y){let T=typeof y=="number"?y:performance.now(),P=a.mode==="FOCUS"||a.mode==="GALAXY",C=!!f!=!!g,L=!(typeof U<"u"&&Array.isArray(U))||U.some(j=>j.type==="PHOTO"),A=P&&C&&!a.dragging&&L,R=null;o.movingSlot=-1,o.poseActive=!1;for(let j=0;j<2;j++){let H=o.slots[j],B=j===0?f:g,X=j===0?M:w;if(!(A&&!!B&&!!X&&X.length>=21&&$h(B))){H.missed++,H.moved=!1,H.missed>=2&&(H.active=!1,H.triggered=!1,H.anchorT=0,H.lastSeen=0,H.lastDx=0);continue}H.missed=0,o.poseActive=!0;let ne=1-X[8].x,_e=X[8].y;if(H.triggered){H.lastSeen=T;continue}if(!H.active){H.active=!0,H.anchorX=ne,H.anchorY=_e,H.anchorT=T,H.lastSeen=T,H.moved=!1,H.lastDx=0;continue}if(T-H.lastSeen>tn.gapResetMs){H.anchorX=ne,H.anchorY=_e,H.anchorT=T,H.lastSeen=T,H.moved=!1,H.lastDx=0;continue}H.lastSeen=T;let Ue=ne-H.anchorX,Be=_e-H.anchorY,Le=T-H.anchorT;if(Le>tn.maxDurationMs||Math.abs(H.lastDx)>.03&&H.lastDx*Ue<0){H.anchorX=ne,H.anchorY=_e,H.anchorT=T,H.moved=!1,H.lastDx=0;continue}if(H.lastDx=Ue,Math.abs(Ue)>=tn.startDistance&&Math.abs(Ue)>=Math.abs(Be)*1.25&&(H.moved=!0),!!H.moved&&(o.movingSlot=j,Math.abs(Ue)>=tn.triggerDistance&&Math.abs(Ue)>=Math.abs(Be)*tn.horizontalRatio)){H.triggered=!0,H.moved=!1,H.lastDx=0;let ue=Ue<0?"NEXT":"PREV";T-o.lastTrigger>=tn.cooldownMs&&(o.lastTrigger=T,o.lastDirection=ue,R={direction:ue,slot:j,dx:Ue,dy:Be,dt:Le});break}}return R},Bl=function(o,f,g,M){let w=typeof M=="number"?M:performance.now(),y=o.lastT?Math.min(90,Math.max(0,w-o.lastT)):33;if(o.lastT=w,!f&&!g)return o.lostFrames++,o.lostFrames<Ut.lostFrames?(o.lockedMode&&o.holdMs>0&&(o.holdMs=Math.max(0,o.holdMs-y*.3),o.holdMs===0&&(o.holdCandidate=null)),null):(Va(o),o.lockedMode=a.gestureLock||o.lockedMode,"HANDS_LOST");o.lostFrames=0;let T=!!(f&&f.fivePinch||g&&g.fivePinch),P=!!(f&&f.fist&&!f.fivePinch&&f.average<.4||g&&g.fist&&!g.fivePinch&&g.average<.4),C=!P&&!!(f&&f.fingerHeart||g&&g.fingerHeart),L=!!(f&&g&&f.open&&g.open),A=!!(f&&f.open||g&&g.open),R=!!f!=!!g&&!!(f&&f.open&&f.palmFacing||g&&g.open&&g.palmFacing),j=[f&&f.pinchRatio,g&&g.pinchRatio].filter(ne=>typeof ne=="number"),H=j.some(ne=>ne<Ut.pinchStartRatio),B=j.some(ne=>ne<Ut.pinchEndRatio),X=(o.pinchLatched?B:H)&&!P&&!C&&!T;if(o.pinchLatched){if(X)o.pinchReleaseFrames=0;else if(o.pinchReleaseFrames++,o.pinchReleaseFrames>=Ut.pinchReleaseFrames)return o.pinchLatched=!1,o.pinchFrames=0,o.pinchReleaseFrames=0,o.holdCandidate=null,o.holdMs=0,"PINCH_END"}if(X&&!o.pinchLatched){if(o.pinchFrames++,o.pinchFrames>=Ut.pinchFrames)return o.pinchLatched=!0,o.pinchFrames=0,o.pinchReleaseFrames=0,o.holdCandidate=null,o.holdMs=0,"PINCH_START"}else X||(o.pinchFrames=0);if(o.lockedMode){let ne=null;if(P?ne="TREE":L?ne="GALAXY":C?ne="HEART":A&&a.mode!=="HEART"&&!(a.mode==="GALAXY"&&R)&&(ne="SCATTER"),X||o.pinchLatched||!P&&T||!ne||ne===o.lockedMode)return o.holdMs=Math.max(0,o.holdMs-y*1.8),o.holdMs===0&&(o.holdCandidate=null),null;if(o.holdCandidate!==ne&&(o.holdCandidate=ne,o.holdMs=0),o.holdMs=Math.min(Ut.switchHoldMs,o.holdMs+y),o.holdMs>=Ut.switchHoldMs){let _e=ne;return o.lockedMode=_e,a.gestureLock=_e,o.holdCandidate=null,o.holdMs=0,a.gestureNotice="已切换到“"+(Kp[_e]||_e)+"”",a.gestureNoticeUntil=performance.now()+1600,_e}return null}if(X||o.pinchLatched)return null;if(T&&!P)return o.fistFrames=Math.max(0,o.fistFrames-1),o.openFrames=0,o.heartFrames=0,o.galaxyFrames=0,null;let re=ne=>(o.lockedMode=ne,a.gestureLock=ne,o.holdCandidate=null,o.holdMs=0,a.gestureNotice="",a.gestureNoticeUntil=0,ne);if(P)return o.fistFrames=Math.min(Ut.fistFrames+1,o.fistFrames+1),o.openFrames=0,o.heartFrames=0,o.galaxyFrames=0,o.fistFrames>=Ut.fistFrames?re("TREE"):null;if(o.fistFrames=Math.max(0,o.fistFrames-1),C)return o.heartFrames++,o.openFrames=0,o.galaxyFrames=0,o.heartFrames>=Ut.heartFrames?(o.pinchLatched=!1,re("HEART")):null;if(o.heartFrames=0,L)return o.galaxyFrames++,o.openFrames=0,o.galaxyFrames>=Ut.galaxyFrames?re("GALAXY"):null;if(o.galaxyFrames=0,A&&a.mode==="HEART")return o.openFrames=0,null;if(A&&!(a.mode==="GALAXY"&&R)){if(o.openFrames++,o.openFrames>=Ut.openFrames)return o.pinchLatched=!1,re("SCATTER")}else o.openFrames=0;return null},dd=function(o,f){return hd.set(1-2*o.x,1-2*o.y,.5).unproject(b).sub(b.position).normalize(),f.copy(b.position).addScaledVector(hd,Ki.depth)},$p=function(o,f,g){let M,w,y;return o===2?(M=g?1:0,w=g?.86:0,y=g?.55:0):o===1?(M=g?1:.86,w=g?.72:.68,y=g?.3:.42):(M=g?.48:.42,w=g?.72:.66,y=g?1:.98),[M*f,w*f,y*f]},ef=function(){if(Ki.group)return;let o=new kt;for(let P of Qp){let C=new ft;C.setAttribute("position",new it(new Float32Array(Ki.max*3),3).setUsage(Jt)),C.setAttribute("color",new it(new Float32Array(Ki.max*3),3).setUsage(Jt)),C.setDrawRange(0,0);let L=new ms(C,new Mn({vertexColors:!0,transparent:!0,opacity:.55,blending:ht,depthTest:!1,depthWrite:!1,toneMapped:!1})),A=new hi(C,new fi({size:.3,map:Ce,vertexColors:!0,transparent:!0,blending:ht,depthTest:!1,depthWrite:!1,sizeAttenuation:!0,toneMapped:!1}));L.frustumCulled=A.frustumCulled=!1,L.renderOrder=901,A.renderOrder=901;let R=new Zt(new qt({map:Ce,color:12181247,transparent:!0,opacity:.8,blending:ht,depthTest:!1,depthWrite:!1,toneMapped:!1}));R.renderOrder=902,R.visible=!1,o.add(L,A,R),Ki.traces.push({tip:P,geo:C,line:L,dots:A,halo:R,pts:[]})}let f=new ft;f.setAttribute("position",new it(new Float32Array(Rn.length*6),3).setUsage(Jt)),f.setAttribute("color",new it(new Float32Array(Rn.length*6),3).setUsage(Jt));let g=new rr(f,new Mn({vertexColors:!0,transparent:!0,opacity:.3,blending:ht,depthTest:!1,depthWrite:!1,toneMapped:!1}));g.frustumCulled=!1,g.renderOrder=901,g.visible=!1,o.add(g);let M=new ft;M.setAttribute("position",new it(new Float32Array(Rn.length*Wa*3),3).setUsage(Jt)),M.setAttribute("color",new it(new Float32Array(Rn.length*Wa*3),3).setUsage(Jt));let w=new hi(M,new fi({size:.12,map:Ce,vertexColors:!0,transparent:!0,blending:ht,depthTest:!1,depthWrite:!1,sizeAttenuation:!0,toneMapped:!1}));w.frustumCulled=!1,w.renderOrder=902,w.visible=!1,o.add(w);let y=new ft;y.setAttribute("position",new it(new Float32Array(63),3).setUsage(Jt)),y.setAttribute("color",new it(new Float32Array(63),3).setUsage(Jt));let T=new hi(y,new fi({size:.24,map:Ce,vertexColors:!0,transparent:!0,blending:ht,depthTest:!1,depthWrite:!1,sizeAttenuation:!0,toneMapped:!1}));T.frustumCulled=!1,T.renderOrder=902,T.visible=!1,o.add(T),E.add(o),Ki.group=o,Ki.bones=g,Ki.beads=w,Ki.joints=T,window.LIGHT_PAINT=Ki},ud=function(o,f){let g=Ki;if(!g.group)return;if(!o){g.lastSeen=0;return}let M=performance.now();g.lastSeen=M,g.fingerHeart=!!(f&&f.fingerHeart),f&&f.extension&&(g.ext=f.extension);let w=Math.hypot((o[5].x-o[17].x)*2,(o[5].y-o[17].y)*2);g.palm=Math.max(.5,w*g.depth*Math.tan(b.fov*Math.PI/360));let y=g.joints.geometry.attributes.position.array;for(let T=0;T<21;T++)dd(o[T],hr),y[T*3]=hr.x,y[T*3+1]=hr.y,y[T*3+2]=hr.z;g.joints.geometry.attributes.position.needsUpdate=!0;for(let T of g.traces){dd(o[T.tip],hr);let P=T.pts[T.pts.length-1];(!P||P.p.distanceToSquared(hr)>.004)&&(T.pts.push({p:hr.clone(),t:M}),T.pts.length>g.max&&T.pts.shift())}},tf=function(){let o=Ki;if(!o.group)return;let f=performance.now(),g=f-o.lastSeen<160,M=o.life*1e3;for(let A of o.traces){for(;A.pts.length&&f-A.pts[0].t>M;)A.pts.shift();let R=A.pts.length,j=A.geo.attributes.position.array,H=A.geo.attributes.color.array;for(let X=0;X<R;X++){let re=A.pts[X],ne=Math.pow(Math.max(0,1-(f-re.t)/M),1.6);j[X*3]=re.p.x,j[X*3+1]=re.p.y,j[X*3+2]=re.p.z,H[X*3]=.52*ne,H[X*3+1]=.76*ne,H[X*3+2]=ne}A.geo.setDrawRange(0,R),A.geo.attributes.position.needsUpdate=!0,A.geo.attributes.color.needsUpdate=!0,A.dots.material.size=Math.max(.04,o.palm*.07);let B=A.pts[R-1];if(A.halo.visible=g&&!!B,B){A.halo.position.copy(B.p);let X=o.palm*.26;A.halo.scale.set(X,X,1)}}if(o.bones.visible=o.beads.visible=o.joints.visible=g,!g)return;let w=o.joints.geometry.attributes.position.array,y=o.bones.geometry.attributes.position.array,T=o.bones.geometry.attributes.color.array,P=o.beads.geometry.attributes.position.array,C=o.beads.geometry.attributes.color.array;for(let A=0;A<Rn.length;A++){let R=Rn[A][0],j=Rn[A][1],H=Rn[A][2],B=Rn[A][3],X=w[R*3],re=w[R*3+1],ne=w[R*3+2],_e=w[j*3],Ue=w[j*3+1],Be=w[j*3+2],Le=B>=0?.25+.75*Math.min(1,Math.max(0,o.ext[B]||0)):o.fingerHeart?1:.55,ue=$p(H,Le,o.fingerHeart);y[A*6]=X,y[A*6+1]=re,y[A*6+2]=ne,y[A*6+3]=_e,y[A*6+4]=Ue,y[A*6+5]=Be;for(let W=0;W<2;W++)T[A*6+W*3]=ue[0],T[A*6+W*3+1]=ue[1],T[A*6+W*3+2]=ue[2];for(let W=1;W<=Wa;W++){let he=W/(Wa+1),te=(A*Wa+(W-1))*3;P[te]=X+(_e-X)*he,P[te+1]=re+(Ue-re)*he,P[te+2]=ne+(Be-ne)*he,C[te]=ue[0],C[te+1]=ue[1],C[te+2]=ue[2]}}o.bones.geometry.attributes.position.needsUpdate=!0,o.bones.geometry.attributes.color.needsUpdate=!0,o.beads.geometry.attributes.position.needsUpdate=!0,o.beads.geometry.attributes.color.needsUpdate=!0;let L=o.joints.geometry.attributes.color.array;for(let A=0;A<21;A++){let R=A===4||A===8||A===12||A===16||A===20?1:.7;L[A*3]=R,L[A*3+1]=(o.fingerHeart?.74:.5)*R,L[A*3+2]=(o.fingerHeart?.36:.66)*R}o.joints.geometry.attributes.color.needsUpdate=!0,o.joints.material.size=Math.max(.05,o.palm*(o.fingerHeart?.1:.09)),o.beads.material.size=Math.max(.03,o.palm*.055)},pd=function(){let o=null,f=1/0,g=a.hand.detected?a.hand.sx:0,M=a.hand.detected?a.hand.sy:0;return U.filter(w=>w.type==="PHOTO").forEach(w=>{w.mesh.updateMatrixWorld();let y=new N;w.mesh.getWorldPosition(y);let T=y.project(b),P=Math.hypot(T.x-g,T.y+M);T.z>-1&&T.z<1&&P<f&&(f=P,o=w.mesh)}),o},nf=function(){if(a.dragging||a.mode!=="GALAXY")return!1;let o=pd();return o?(a.focusTarget===o&&(a.focusTarget=null),a.dragging=!0,a.dragMesh=o,a.dragStart=performance.now(),a.dragStartX=a.hand.sx,a.dragStartY=a.hand.sy,a.dragMoved=0,!0):!1},dr=function(o){if(!a.dragging)return;a.dragging=!1;let f=a.dragMesh;a.dragMesh=null;let M=performance.now()-a.dragStart<450||a.dragMoved<.12;o&&f&&M?(setMode("FOCUS"),a.focusType=0,a.focusTarget=f,Yi(),Kt()):f&&a.mode==="FOCUS"&&setMode("SCATTER")},fd=function(o,f){let g=document.getElementById("gesture-badge");if(!g)return;let M="未检测到手",w=Dr.movingSlot>=0,y=Dr.poseActive,T=o&&o.fingerHeart||f&&f.fingerHeart,P=a.mode==="GALAXY"&&zs.active&&performance.now()-zs.lastMoveAt<260,C=a.mode==="GALAXY"&&!!o!=!!f&&!!(o&&o.open&&o.palmFacing||f&&f.open&&f.palmFacing),L=a.mode==="SCATTER"||a.mode==="HEART"?ks.zone:"",A=a.mode==="TREE"&&cr.poseActive&&cr.turning,R=a.mode==="TREE"&&cr.poseActive;if(w?M="☝ 左右滑动换照片":(a.mode==="FOCUS"||a.mode==="GALAXY")&&y&&(!T||a.mode==="FOCUS")?M="☝ 食指左右滑":A?M="☝ 单指转圈 · 🌸":R?M="☝ 单指画圈 · 花瓣升腾":P?M="✋ 手心上下左右移画面":C?M="✋ 掌心朝镜头 · 上下左右移画面":L==="out"?M="🤏 五指捏合 · 缩小":L==="in"?M="🖐 五指张开 · 放大":L==="mid"?M="🤏 五指开合缩放":o&&o.fist||f&&f.fist?M="握拳":o&&f&&o.open&&f.open?M="双手张开":T?M="比心 🫰":o&&o.pinchRatio<Ut.pinchStartRatio||f&&f.pinchRatio<Ut.pinchStartRatio?M="捏合":o&&o.open||f&&f.open?M="张手":(o||f)&&(M="手掌"),a.gestureLock&&M!=="未检测到手"){let j=Ji,H="";j&&j.holdCandidate&&j.holdCandidate!==j.lockedMode&&j.holdMs>60&&(H=" "+Math.min(99,Math.round(j.holdMs/Ut.switchHoldMs*100))+"%"),M="🔒 "+M+H}g.innerText!==M&&(g.innerText=M),g.classList.toggle("show",Gi==="ready")},md=function(o){let f=o.landmarks&&o.landmarks[0],g=o.landmarks&&o.landmarks[1],M=Ul(f,0,o.handednesses&&o.handednesses[0]),w=Ul(g,1,o.handednesses&&o.handednesses[1]),y=performance.now();rd(zs,M,w,f,g,y),sd(ks,M,w,f,g,b.position.z,y);let T=cd(Dr,M,w,f,g,y),P=ld(cr,M,w,f,g,y);if(P&&zh(P,y),fd(M,w),T&&(T.direction==="NEXT"?focusNextPhoto():focusPrevPhoto())&&(a.gestureNotice=T.direction==="NEXT"?"☝ 已切换到下一张照片":"☝ 已切换到上一张照片",a.gestureNoticeUntil=performance.now()+1500,Va(Ji),Kt()),!M&&!w){Bl(Ji,null,null)==="HANDS_LOST"&&(a.hand.detected=!1,a.hand2.detected=!1,a.hand2.span=0,a.hand2.pinchSpan=0,a.hand.smoothInit=!1,dr(!1),ud(null));return}a.hand.detected=!0,a.hand2.detected=!!(M&&w);let C=a.dragging?Ut.pinchEndRatio:Ut.pinchStartRatio,L=M&&M.pinchRatio<C?f:w&&w.pinchRatio<C?g:null,A=L||f||g,R=L?L===f?M:w:M||w,j=L?{x:(A[4].x+A[8].x)/2,y:(A[4].y+A[8].y)/2}:A[9];if(a.hand.x=(j.x-.5)*2,a.hand.y=(j.y-.5)*2,a.hand.smoothInit||(a.hand.sx=a.hand.x,a.hand.sy=a.hand.y,a.hand.smoothInit=!0),a.hand.sx+=(a.hand.x-a.hand.sx)*.35,a.hand.sy+=(a.hand.y-a.hand.sy)*.35,a.mode==="HEART"&&!a.dragging&&kn.set(a.hand.sx*10,-a.hand.sy*6,0),a.dragging){let X=a.hand.sx-a.dragStartX,re=a.hand.sy-a.dragStartY;a.dragMoved=Math.max(a.dragMoved,Math.hypot(X,re))}let H=a.mode==="FOCUS"&&Dr.poseActive||a.mode==="GALAXY"&&(Dr.movingSlot>=0||!!(T&&T.direction));if(H){let X=Ji.lockedMode||a.gestureLock;Va(Ji),Ji.lockedMode=X}let B=H?null:Bl(Ji,M,w);if(window.__GESTURE_TRACE&&((window.__GESTURE_TRACE_LOG||(window.__GESTURE_TRACE_LOG=[])).push([Math.round(performance.now()),B||"-",M?[+M.average.toFixed(2),M.fist?1:0,M.open?1:0,M.fingerHeart?1:0]:null,w?[+w.average.toFixed(2),w.fist?1:0,w.open?1:0,w.fingerHeart?1:0]:null,Ji.fistFrames,Ji.openFrames,Math.round(Ji.holdMs),Ji.lostFrames,a.mode,a.gestureLock]),window.__GESTURE_TRACE_LOG.length>240&&window.__GESTURE_TRACE_LOG.shift()),B==="HANDS_LOST"?dr(!1):B==="TREE"?(dr(!1),a.mode!=="TREE"&&setMode("TREE",!0),a.lastSwitch=y,Kt()):B==="SCATTER"?(dr(!1),a.mode!=="SCATTER"&&setMode("SCATTER",!0),a.lastSwitch=y,Kt()):B==="HEART"?(dr(!1),a.mode!=="HEART"&&setMode("HEART",!0),a.lastSwitch=y,Kt()):B==="GALAXY"?(dr(!1),a.mode!=="GALAXY"&&setMode("GALAXY",!0),a.lastSwitch=y,Kt()):B==="PINCH_START"?td(M,w)&&nf():B==="PINCH_END"&&a.dragging&&dr(!0),M&&w&&(a.mode==="GALAXY"||a.mode==="HEART")){let X=Math.abs(f[0].x-g[0].x),re=M.pinchRatio<.58,ne=w.pinchRatio<.58,_e=a.mode==="HEART"&&tt?20:16,Ue=a.mode==="HEART"?tt?88:90:tt?88:80;if(re&&ne){a.hand2.span=0;let Be={x:(f[4].x+f[8].x)/2,y:(f[4].y+f[8].y)/2},Le={x:(g[4].x+g[8].x)/2,y:(g[4].y+g[8].y)/2},ue=Math.hypot(Be.x-Le.x,Be.y-Le.y);a.hand2.pinchSpan>0&&(a.camZ=Math.max(_e,Math.min(Ue,(a.camZ!=null?a.camZ:b.position.z)-(ue-a.hand2.pinchSpan)*60))),a.hand2.pinchSpan=ue}else if(a.mode==="GALAXY"&&M.open&&w.open){if(a.hand2.pinchSpan=0,a.hand2.span>0){let Be=X-a.hand2.span;a.camZ=Math.max(_e,Math.min(Ue,(a.camZ!=null?a.camZ:b.position.z)-Be*52))}a.hand2.span=X}else a.hand2.pinchSpan=0,a.hand2.span=0}else a.hand2.span=0,a.hand2.pinchSpan=0;ud(A,R)},gd=function(){requestAnimationFrame(gd);let o=Math.min(le.getDelta(),.05);if(un){ol();return}let f=le.getElapsedTime();if(ut(),ol(),Nt(f,o),xl(f,o),ii&&ee){ii.getByteFrequencyData(bi);let L=0;for(let R=2;R<14;R++)L+=bi[R];let A=Math.min(1,L/12/150);gi+=(A-gi)*Math.min(1,o*6)}else gi+=(0-gi)*Math.min(1,o*2.5);if(K&&a.mode==="TREE"){K.visible=!0;for(let L=0;L<r.snow.count;L++){K.getMatrixAt(L,Y.matrix),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale);let A=ie[L];Y.position.y-=A.vy*r.snow.speed*o,Y.position.x+=Math.sin(f*.5+L)*2.5*o,Y.position.z+=Math.cos(f*.3+L)*1.5*o,Y.rotation.x+=A.rx*o,Y.rotation.y+=A.ry*o,Y.rotation.z+=A.rz*o,Y.position.y<-25&&(Y.position.y=40,Y.position.x=(Math.random()-.5)*r.snow.range,Y.position.z=(Math.random()-.5)*r.snow.range),Y.updateMatrix(),K.setMatrixAt(L,Y.matrix)}K.instanceMatrix.needsUpdate=!0}else K&&(K.visible=!1);if(s.x!==0||s.y!==0){let L=r.interaction.rotationSpeed*2;a.rotation.x+=s.x*L*o,a.rotation.y+=s.y*L*o}else if(a.mode==="SCATTER"&&a.hand.detected&&!a.dragging&&!ks.active){let A=r.interaction.rotationSpeed;a.hand.x>.3?a.rotation.y-=A*o*(a.hand.x-.3):a.hand.x<-.3&&(a.rotation.y-=A*o*(a.hand.x+.3)),a.hand.y<-.3?a.rotation.x+=A*o*(-a.hand.y-.3):a.hand.y>.3&&(a.rotation.x-=A*o*(a.hand.y-.3))}else a.mode==="TREE"?(a.rotation.y+=.3*o,a.rotation.x+=(0-a.rotation.x)*2*o):a.mode==="GALAXY"?(a.rotation.y+=(0-a.rotation.y)*2.2*o,a.rotation.x+=(0-a.rotation.x)*2.2*o):a.rotation.y+=.1*o;a.mode==="HEART"&&Rr.lerp(kn,1-Math.exp(-4*o));let g=a.mode==="TREE"?"tree":a.mode==="HEART"?"heart":"glow";window.__particleBlendMode!==g&&(window.__particleBlendMode=g,pe.forEach(L=>{if(L.isDust)return;let A=L.mesh.material,R=g!=="glow";A.blending=R?Ta:ht,A.opacity=R?L.baseOpacity*(g==="heart"?.9:.96):L.baseOpacity,A.needsUpdate=!0}));let M=a.mode==="GALAXY"?"galaxy":a.mode==="SCATTER"||a.mode==="FOCUS"?"scatter":"tree";ai!==M&&(ai=M,pe.forEach(L=>{let A=M==="galaxy"?L.galaxyColors:M==="scatter"?L.scatterColors:L.winterColors;A&&L.mesh.instanceColor&&(L.mesh.instanceColor.array.set(A),L.mesh.instanceColor.needsUpdate=!0)}));let w=tt?68:48,y=w;a.mode==="GALAXY"&&(y=w*.88),a.camZ!=null&&(y=a.camZ),b.position.z+=(y-b.position.z)*(1-Math.exp(-2.4*o));let T=Number.isFinite(a.camX)?a.camX:0;b.position.x+=(T-b.position.x)*(1-Math.exp(-3.2*o));let P=(tt?1:2)+(Number.isFinite(a.camY)?a.camY:0);b.position.y+=(P-b.position.y)*(1-Math.exp(-3.2*o)),D.rotation.y=a.rotation.y,D.rotation.x=a.rotation.x,D.updateMatrixWorld(!0),b.updateMatrixWorld(),D.getWorldQuaternion(sr).invert(),xe.copy(sr).multiply(b.quaternion),Re=St.lerp(Re,a.mode==="TREE"?1:0,1-Math.exp(-5*o)),we.forEach(L=>{L.visible=Re>.01,L.material.opacity=L.userData.baseOpacity*Re*(1+gi*.25),L.userData.bough&&(L.rotation.z=L.userData.baseTilt+Math.sin(f*1.45+L.userData.phase)*.01+gi*(.022*Math.sin(f*3.1+L.userData.phase)+.01))}),be.forEach(L=>{L.visible=Re>.01&&et.ground>.01,L.material&&(L.material.opacity=L.userData.baseOpacity*Re*et.ground),L.userData.spin&&(L.rotation.y=f*L.userData.spin)}),se&&(se.visible=Re>.01&&et.heart>.01,se.scale.setScalar(Re*et.heart*(1+.05*Math.sin(f*2.2)))),O.forEach(L=>{let A=L.userData,R=Re>.01&&et.heart>.01;L.visible=R,R&&(L.material.opacity=A.baseOpacity*Re*et.heart*(.92+.08*Math.sin(f*1.8+A.phase)),L.position.y=A.baseY+Math.sin(f*1.15+A.phase)*.07,L.material.rotation=A.baseRotation+Math.sin(f*.75+A.phase)*.045)}),Ie.forEach(L=>{let A=L.userData,R=Re>.01&&et.heart>.01;if(L.visible=R,!R)return;let j=f*A.speed+A.phase;L.position.set(Math.cos(j)*A.radius,A.height+Math.sin(f*.9+A.tw)*.32,Math.sin(j)*A.radius);let H=.78+.22*Math.sin(f*2.6+A.tw)+gi*.3;L.scale.set(A.baseScale*H,A.baseScale*H,1),L.material.opacity=.9*Re*et.heart*(.72+.28*Math.sin(f*3.1+A.tw*2))}),oe&&(oe.visible=Re>.01,oe.scale.setScalar(1.05*Re)),Np(f,o);let C=a.mode==="SCATTER"&&!et.active&&!a.dragging;C&&!Ze&&(at+=o),C&&at>=2&&(Ze=!0),Ze&&a.mode==="SCATTER"?U.forEach(L=>{(L.type==="PHOTO"||a.dragMesh===L.mesh)&&L.update(o,a.mode,a.focusTarget)}):U.forEach(L=>L.update(o,a.mode,a.focusTarget)),pe.forEach(L=>{L.mesh.instanceMatrix.needsUpdate=!Ze||a.mode!=="SCATTER";let A=L.baseOpacity*(L.isDust?et.dust:1);a.mode==="TREE"&&!L.isDust?A*=1.06:a.mode==="HEART"&&!L.isDust?A*=.9:a.mode==="GALAXY"&&(A*=gt),L.mesh.material.opacity=A}),tf(),Ml(f,o),I.render()};window.__TREE_APP_BOOTED__=!0;let n=null,e=null,t="GrandTreeDB_v17_Clean",i=null,r={colors:{bg:1917756,champagneGold:16767114,deepGreen:2315582,accentRed:13189941},particles:{count:52e3,dustCount:2200,treeHeight:25.5,treeRadius:13},snow:{count:420,range:68,speed:2.6,sizeBase:.05,sizeVar:.11},camera:{z:46},interaction:{rotationSpeed:1.4,grabRadius:.25}},a={mode:"TREE",focusTarget:null,focusType:0,hand:{detected:!1,x:0,y:0,sx:0,sy:0,smoothInit:!1},hand2:{detected:!1,span:0,pinchSpan:0},rotation:{x:0,y:0},uiVisible:!0,cameraVisible:!0,dragging:!1,dragMesh:null,dragStart:0,dragStartX:0,dragStartY:0,dragMoved:0,camX:0,camY:0,camZ:null,lastSwitch:0,gestureLock:null,gestureNotice:"",gestureNoticeUntil:0},s={x:0,y:0},l={style1:{font:"'Ma Shan Zheng', 'STKaiti', 'KaiTi', cursive",spacing:"4px",shadow:"2px 2px 8px rgba(180,50,50,0.8)",transform:"none"},style2:{font:"'Cinzel', 'Times New Roman', serif",spacing:"6px",shadow:"0 0 20px rgba(255,215,0,0.5)",transform:"none"},style3:{font:"'Great Vibes', 'Snell Roundhand', cursive",spacing:"1px",shadow:"0 0 15px rgba(255,200,255,0.7)",transform:"none"},style4:{font:"'Monoton', 'Impact', cursive",spacing:"1px",shadow:"0 0 10px #fff",transform:"none"},style5:{font:"'Abril Fatface', 'Georgia', serif",spacing:"0px",shadow:"0 5px 15px rgba(0,0,0,0.8)",transform:"none"}},c,E,b,x,I,D,U=[],k=new kt,K,Y=new si,ie=[],le=new wa,V,ae,de,Ce,Ge,Me,ye,Ae,ce,ge,Xe,z,F,Z,fe,q,ve,J=new Audio;J.loop=!0;let ee=!1,pe=[],we=[],be=[],O=[],Ie=[],se,oe,Re=1,qe=null,Ze=!1,at=0,mt=null,nt=null,Je=0,gt=1,ai="tree",lt=null,xt=null,yt=null,mi=0,Gt=null,zi=null,ii=null,bi=null,gi=0,xe=new Xi,sr=new Xi,En=new N,di=new N,Ua=new N,Da=new N,Oa=new N,As=new N,Rr=new N,kn=new N,Rs=new N,Na=new N,et={active:!1,start:0,tree:1,ribbon:1,heart:1,ground:1,dust:1,photos:1,codeLines:[],codeTyped:-1,line1:"",line2:"",line2Opacity:.88},un=!1,Cr=!1;window.focusPhotoById=o=>{let f=U.find(g=>g.type==="PHOTO"&&String(g.photoId)===String(o));return f?(setMode("FOCUS"),a.focusType=0,a.focusTarget=f.mesh,Yi(),Kt(),!0):!1},window.focusNextPhoto=()=>{let o=U.filter(g=>g.type==="PHOTO");if(!o.length)return!1;let f=o.findIndex(g=>g.mesh===a.focusTarget);return focusPhotoById(o[(f+1)%o.length].photoId)},window.focusPrevPhoto=()=>{let o=U.filter(M=>M.type==="PHOTO");if(!o.length)return!1;let f=o.findIndex(M=>M.mesh===a.focusTarget),g=f<0?o.length-1:(f-1+o.length)%o.length;return focusPhotoById(o[g].photoId)};async function Cs(){i&&(document.body.classList.add("exported-mode"),r=i.config,setTimeout(()=>_t(i.text.fontKey,i.text.line1,i.text.line2,i.text.size,i.text.color),100)),Pr(),en(),wn(),$t(),Oi(),yl(),mt=gl(),mt.group.visible=!1,Is(),_l(),An(),ef(),kh(),Sl(),Gh(),Ir(),Bp(),oi(),setupEvents(),un=!1,gd(),un=!!Pp({isMobile:tt,onFinish:Qe,onReveal:Qe,getSkeleton:vt});let o=document.getElementById("loader");o&&(o.style.opacity=0,setTimeout(()=>o.remove(),500));try{await h(),i||Et();let f=await p();f?.length>0&&(k.clear(),U=U.filter(M=>M.type!=="PHOTO"),f.forEach(M=>Ds(M.data,M.id)));let g=await S();g&&(J.src=URL.createObjectURL(g),i&&document.body.addEventListener("click",()=>{ee||toggleMusicPlay()},{once:!0}),Vt(!1))}catch(f){console.warn(f)}tt?wl():un||(Cr=!0,setTimeout(()=>{Zi==="idle"&&Hs()},700)),Ps(),setMode("TREE"),ze(),window.__treeInitDone=!0}window.toggleUI=()=>{a.uiVisible=!a.uiVisible,document.getElementById("left-sidebar").classList.toggle("panel-hidden",!a.uiVisible),document.querySelector(".bottom-left-panel").classList.toggle("panel-hidden",!a.uiVisible),document.getElementById("toggle-ui-btn").textContent=a.uiVisible?"⚙ 收起设置":"⚙ 设置",document.getElementById("dock-settings").classList.toggle("active",a.uiVisible)},window.toggleCameraDisplay=()=>{a.cameraVisible=!a.cameraVisible,document.getElementById("webcam-wrapper").classList.toggle("camera-hidden",!a.cameraVisible)},window.toggleFullScreen=()=>{document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen()},window.finishCyberIntro=Pe,window.updateTextConfig=()=>{let o=document.getElementById("font-select").value,f=document.getElementById("input-line1").value,g=document.getElementById("input-line2").value,M=document.getElementById("slider-fontsize").value,w=document.getElementById("color-picker").value;localStorage.setItem("v16_text_config",JSON.stringify({fontKey:o,line1:f,line2:g,size:M,color:w})),_t(o,f,g,M,w)},window.toggleMusicPlay=()=>{if(!J.src)return alert("请先上传音乐");ee?(J.pause(),ee=!1):(wt(),J.play(),ee=!0),Vt(ee)},window.replayMusic=()=>{J.src&&(wt(),J.currentTime=0,J.play(),ee=!0,Vt(!0))},window.updateVolume=o=>{J.volume=o/100},window.updateRotationSpeed=o=>{r.interaction.rotationSpeed=parseFloat(o)},window.setMode=function(o,f=!1){if(et.active&&Pe(),!f){a.gestureLock=null,a.gestureNotice="",a.gestureNoticeUntil=0;let M=window.__treeDebug&&window.__treeDebug.gestureState;M&&(M.lockedMode=null,Va(M))}let g=a.mode;a.mode=o,a.focusTarget=null,a.camX=0,a.camY=0,a.camZ=null,a.hand2.span=0,a.hand2.pinchSpan=0,a.dragging=!1,a.dragMesh=null,o==="HEART"&&(Rr.set(0,0,0),kn.set(0,0,0),g!=="HEART"&&(a.rotation.x=0,a.rotation.y=0)),document.getElementById("dock-tree")?.classList.toggle("active",o==="TREE"),document.getElementById("dock-scatter")?.classList.toggle("active",o==="SCATTER"),document.getElementById("dock-heart")?.classList.toggle("active",o==="HEART"),document.getElementById("dock-galaxy")?.classList.toggle("active",o==="GALAXY"),document.getElementById("dock-photo")?.classList.toggle("active",o==="FOCUS"),Ze=!1,at=0,Yi(),Kt()},window.triggerPhotoGrab=()=>{et.active&&Pe(),a.focusType=Math.floor(Math.random()*4);let o=pd();return o?(setMode("FOCUS"),a.focusTarget=o,Yi(),!0):!1},window.startRotate=o=>{o==="up"&&(s.x=-1),o==="down"&&(s.x=1),o==="left"&&(s.y=-1),o==="right"&&(s.y=1)},window.stopRotate=()=>{s={x:0,y:0}},window.resetRotation=()=>{a.rotation={x:0,y:0},a.mode!=="TREE"&&setMode("TREE")},window.setupEvents=function(){window.addEventListener("resize",()=>{b.aspect=window.innerWidth/window.innerHeight,b.updateProjectionMatrix(),x.setSize(window.innerWidth,window.innerHeight),I.setSize(window.innerWidth,window.innerHeight)}),document.getElementById("file-input").addEventListener("change",o=>{let f=o.target.files;f.length&&Array.from(f).forEach(g=>{let M=new FileReader;M.onload=w=>{let y=w.target.result,T=d(y);Ds(y,T)},M.readAsDataURL(g)})}),document.getElementById("music-input").addEventListener("change",o=>{let f=o.target.files[0];f&&(_(f),J.src=URL.createObjectURL(f),wt(),J.play().then(()=>{ee=!0,Vt(!0)}).catch(console.error))}),window.addEventListener("keydown",o=>{if(o.target.tagName==="INPUT"||o.target.tagName==="TEXTAREA"||o.target.tagName==="SELECT")return;let f=o.key.toLowerCase(),g=o.code;f==="h"&&window.toggleUI(),g==="Space"&&(o.preventDefault(),setMode("TREE")),f==="z"&&setMode("SCATTER"),f==="x"&&triggerPhotoGrab(),f==="c"&&setMode("HEART"),f==="v"&&setMode("GALAXY"),g==="ArrowUp"&&(s.x=-1),g==="ArrowDown"&&(s.x=1),g==="ArrowLeft"&&(s.y=-1),g==="ArrowRight"&&(s.y=1)}),window.addEventListener("keyup",o=>{let f=o.code;["ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(f)&&(s={x:0,y:0})})},window.updateSnowSettings=()=>{r.snow.sizeBase=parseFloat(document.getElementById("slider-snow-size").value),r.snow.count=parseInt(document.getElementById("slider-snow-count").value),Ir()},window.updateSnowSpeed=o=>{r.snow.speed=parseFloat(o)};class Fh{constructor(f,g,M=!1){this.mesh=f,this.type=g,this.isDust=M,this.posTree=new N,this.posScatter=new N,this.posHeart=new N,this.posGalaxy=new N,this.baseScale=f.scale.x,this.photoId=null,this.batch=null,this.instanceIndex=-1,this.seed=Math.random(),this.twinkle=Math.random()*Math.PI*2;let w=g==="PHOTO"?.3:2;this.spinSpeed=new N((Math.random()-.5)*w,(Math.random()-.5)*w,(Math.random()-.5)*w),this.calcPos()}calcPos(){let f=r.particles.treeHeight;if(this.type==="PHOTO"){let M=U.filter(P=>P.type==="PHOTO").length,w=.12+M%8*.108,y=M*2.399+.58,T=r.particles.treeRadius*Math.pow(1-w,.82)+.95;this.posTree.set(Math.cos(y)*T,(w-.5)*f,Math.sin(y)*T)}else{let w=Array.from({length:9},(Le,ue)=>Math.pow(.12+.88*(1-ue/8),1.3)),y=w.reduce((Le,ue)=>Le+ue,0),T=this.seed*y,P=0;for(;P<8&&(T-=w[P])>0;)P++;let C=P/8,L=-f/2+3.8+C*(f-4.5),A=4-C*1.1,R=Math.random()<.36;this.isRim=R;let j=Math.random()*Math.PI*2,H=r.particles.treeRadius*Math.pow(1-C,.86)+.18,B=.86+.13*Math.sin(j*6+P*1.7)+.075*Math.sin(j*11-P),X=Math.random()<.62,re=R?.88+Math.random()*.16:X?.7+Math.random()*.28:Math.sqrt(Math.random())*.74,ne=H*re*B,_e=(Math.sin(j*6+P*1.7)*.3+Math.sin(j*11-P)*.13)*re,Ue=R?Math.abs(Math.sin(j*6+P*1.7))*A*.14:0,Be=R?L-A*(.94+Math.random()*.13)+_e-Ue:L-A*re*(.82+Math.random()*.18)+_e+(Math.random()-.5)*.1;if(this.posTree.set(Math.cos(j)*ne,Be,Math.sin(j)*ne),!R&&Math.random()<.24){let Le=Math.pow(Math.random(),1.35),ue=Math.random()*Math.PI*2,W=r.particles.treeRadius*Math.pow(1-Le,.86)*Math.sqrt(Math.random())*.82;this.posTree.set(Math.cos(ue)*W,-f/2+Le*f,Math.sin(ue)*W)}}let g=Dt(this.seed*4294967295>>>0);if(this.type==="PHOTO"){let M=U.filter(T=>T.type==="PHOTO").length,w=M*2.399+.82,y=11.5+Math.sqrt(M)*(tt?1.05:1.35);this.posScatter.set(Math.cos(w)*y,Math.sin(w*1.17)*8.5+1.6,Math.abs(Math.sin(w))*y*.55+2.6+M%3*.8)}else this.isDust?Pt(this.posScatter,g,"halo"):Pt(this.posScatter,g,"star");if(this.type==="PHOTO"){let w=U.filter(T=>T.type==="PHOTO").length*2.4+.6,y=r.particles.treeRadius*1.55+2.2;this.posHeart.set(Math.cos(w)*y,Math.sin(w*1.3)*3.2+1.6,Math.sin(w)*y)}else{let M=r.particles.treeHeight/3.35,w=(H,B,X)=>{let re=H*H+2.25*X*X+B*B-1;return re*re*re-H*H*B*B*B-.1125*X*X*B*B*B},y=0,T=0,P=0,C=0;do y=Math.random()*2-1,T=Math.random()*2-1,P=Math.random()*2-1,C=y*y+T*T+P*P;while(C>1||C<1e-6);let L=1/Math.sqrt(C);y*=L,T*=L,P*=L;let A=.02,R=2;for(let H=0;H<16;H++){let B=(A+R)*.5;w(y*B,T*B,P*B)<=0?A=B:R=B}let j=A*(.86+.14*Math.pow(Math.random(),.6));this.posHeart.set(y*j*M,T*j*M+2.2,P*j*M)}{let M=()=>{let w=Math.max(1e-5,Math.random()),y=Math.random();return Math.sqrt(-2*Math.log(w))*Math.cos(Math.PI*2*y)};if(this.isDust){let w=(Math.random()*2-1)*54,y=Math.exp(-Math.pow((w+13)/13,2));this.posGalaxy.set(w,w*.0982+1.6+M()*(2.5+y*3.3)+(Math.random()-.5)*5.5,-10+Math.random()*18)}else if(this.type==="PHOTO"){let w=U.filter(y=>y.type==="PHOTO").length;if(tt){let y=w%4-1.5,T=Math.floor(w/4)%2===0?1:-1;this.posGalaxy.set(y*3.9+Math.sin(w*1.7)*.18,T>0?13.2:-5.5+Math.cos(w*1.3)*.4,-1+w%3*.6-Math.abs(y)*.18)}else{let y=w%8-3.5;this.posGalaxy.set(y*6.05-1.4+Math.sin(w*1.7)*.25,-2.85+Math.cos(w*1.3)*.38+Math.floor(w/8)*.55,-1.2+w%3*.42-Math.abs(y)*.12)}}else{let w=(Math.random()*2-1)*53,y=Math.exp(-Math.pow((w+13)/13,2)),T=Math.random()<.2?1.75:1;this.posGalaxy.set(w,w*.0982+1.6+M()*(2.25+y*3.65)*T+(Math.random()-.5)*.7,-8+Math.random()*17)}}}update(f,g,M){let w=a.dragMesh===this.mesh,y=!w&&g==="FOCUS"&&this.mesh===M,T=1,P=this.posTree;if(this.isDust?P=g==="GALAXY"?this.posGalaxy:this.posScatter:w?(Ua.set(a.hand.sx,-a.hand.sy,.5).unproject(b).sub(b.position).normalize(),Da.copy(b.position).addScaledVector(Ua,tt?16:21),P=D.worldToLocal(Da)):g==="HEART"?P=Rs.copy(this.posHeart).add(Rr):g==="GALAXY"?P=this.posGalaxy:(g==="SCATTER"||g==="FOCUS"&&!y)&&(P=this.posScatter),y&&(En.set(0,.4,-13.5),b.localToWorld(En),P=D.worldToLocal(En)),g==="TREE"&&!et.active&&!this.isDust&&this.type!=="PHOTO"&&!w){let A=r.particles.treeHeight,R=St.clamp((this.posTree.y+A/2)/A,0,1),j=le.elapsedTime,H=(.05+gi*.5)*(.25+R*.75);Na.set(this.posTree.x+Math.sin(j*2.1+this.twinkle*4+R*3)*H,this.posTree.y+Math.sin(j*1.6+this.twinkle*2.6)*H*.35,this.posTree.z+Math.cos(j*1.7+this.twinkle*3+R*2.2)*H*.7),P=Na}if(et.active&&g==="TREE"&&!this.isDust&&this.type!=="PHOTO"){let A=r.particles.treeHeight,R=St.clamp((this.posTree.y+A/2)/A,0,1),j=-A/2-.95;T=me(R,R+.12,et.tree*1.12),di.set(this.posTree.x*T,j+(this.posTree.y-j)*T,this.posTree.z*T),P=di}if(this.type==="PHOTO"&&!w&&!y&&(g==="SCATTER"||g==="GALAXY"||g==="HEART")){let A=le.elapsedTime,R=g==="GALAXY"?.8:g==="SCATTER"?.78:1;Oa.set(Math.sin(A*.4*R+this.twinkle*3)*.95*R,Math.cos(A*.33*R+this.twinkle*2)*.75*R,Math.sin(A*.29*R+this.twinkle)*.6*R),P=As.copy(P).add(Oa)}let C=1-Math.exp(-(y?8:w?11:4.2)*f);this.mesh.position.lerp(P,C);let L=this.baseScale;this.isDust?L=this.baseScale*(.78+.3*Math.sin(le.elapsedTime*2.4+this.twinkle)):this.type==="PHOTO"?(this.mesh.userData.circle.visible=!y,this.mesh.userData.focus.visible=y,this.mesh.lookAt(b.position),this.mesh.rotateZ((this.mesh.userData.tilt||0)*(y?.3:1)),(g==="SCATTER"||g==="FOCUS")&&!y&&!w&&(this.mesh.rotateX(Math.sin(this.twinkle*.91+le.elapsedTime*.17)*.16),this.mesh.rotateY(Math.cos(this.twinkle*.73+le.elapsedTime*.14)*.2)),y?(L=tt?1.42:1.95,this.mesh.rotateZ(Math.sin(le.elapsedTime*.7)*.012)):w?(L=this.baseScale*1.28,this.mesh.rotateZ(Math.sin(le.elapsedTime*1.6)*.05)):g==="SCATTER"?L=this.baseScale*(tt?.78:.94):g==="GALAXY"?L=this.baseScale*(tt?.52:.66):g==="HEART"?L=this.baseScale*1.06:g==="FOCUS"?L=this.baseScale*.62:L=this.baseScale*(1+.035*Math.sin(le.elapsedTime*1.4+this.twinkle))):(this.mesh.quaternion.copy(xe),L=this.baseScale*(.86+.22*Math.sin(le.elapsedTime*3+this.twinkle)),g==="TREE"&&(L*=1+gi*.22*Math.sin(le.elapsedTime*3.2+this.twinkle*2)),g==="FOCUS"?L*=.6:g==="GALAXY"&&(L*=this.isDust?.72:.86)),et.active&&g==="TREE"&&(this.type==="PHOTO"?L*=et.photos:this.isDust||(L*=T)),this.mesh.scale.setScalar(St.lerp(this.mesh.scale.x,L,1-Math.exp(-7*f))),this.batch&&(this.mesh.updateMatrix(),this.batch.mesh.setMatrixAt(this.instanceIndex,this.mesh.matrix))}}window.applyParticleSettings=()=>{Fp(),r.particles.count=parseInt(document.getElementById("slider-tree").value),r.particles.dustCount=parseInt(document.getElementById("slider-dust").value),kh(),Gh(),Ir()};let Zi="idle",Gi="idle",Wh="",Ur=null,El=!1;async function Os(){if(El)return!1;if(!navigator.mediaDevices||!navigator.mediaDevices.getUserMedia)return pn("no-device"),!1;El=!0;try{Ur&&(Ur.getTracks().forEach(g=>{try{g.stop()}catch{}}),Ur=null),pn("requesting");let o=await navigator.mediaDevices.getUserMedia({video:{facingMode:"user",width:{ideal:640},height:{ideal:480},frameRate:{ideal:30}},audio:!1});Ur=o,ae=document.getElementById("webcam-video"),ae.srcObject=o,await ae.play().catch(()=>{}),Wp();let f=o.getVideoTracks()[0];return f&&f.addEventListener("ended",()=>pn("ended")),pn("live"),!0}catch(o){let f=o&&o.name||"";return f==="NotAllowedError"||f==="SecurityError"||f==="PermissionDeniedError"?pn("denied","在地址栏摄像头图标里允许"):f==="NotReadableError"||f==="TrackStartError"||f==="AbortError"?(pn("busy","关掉其他占用摄像头的标签页"),setTimeout(()=>{Zi==="busy"&&Os()},4e3)):f==="NotFoundError"||f==="DevicesNotFoundError"||f==="OverconstrainedError"?pn("no-device"):pn("error",f||String(o)),console.warn("camera unavailable",o),!1}finally{El=!1}}let jh="grand_tree_gesture_loader_v177",Hp=[{key:"jsdelivr",label:"jsDelivr",url:"https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.3/vision_bundle.mjs"},{key:"gcore",label:"Gcore",url:"https://gcore.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.3/vision_bundle.mjs"},{key:"local",label:"本站",url:"./vendor/tasks-vision/vision_bundle.mjs"},{key:"unpkg",label:"unpkg",url:"https://unpkg.com/@mediapipe/tasks-vision@0.10.3/vision_bundle.mjs"}],zp=[{key:"jsdelivr",label:"jsDelivr",url:"https://cdn.jsdelivr.net/gh/130-wei/christmas-tree-v17.6@main/vendor/hand_model.task"},{key:"gcore",label:"Gcore",url:"https://gcore.jsdelivr.net/gh/130-wei/christmas-tree-v17.6@main/vendor/hand_model.task"},{key:"local",label:"本站",url:"./vendor/hand_model.task"},{key:"storage",label:"Google",url:"https://storage.googleapis.com/mediapipe-models/hand_landmarker/hand_landmarker/float16/1/hand_landmarker.task"}],Yh=[{key:"jsdelivr",label:"jsDelivr",base:"https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.3/wasm"},{key:"gcore",label:"Gcore",base:"https://gcore.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.3/wasm"},{key:"local",label:"本站",base:new URL("./vendor/tasks-vision/wasm",location.href).href},{key:"unpkg",label:"unpkg",base:"https://unpkg.com/@mediapipe/tasks-vision@0.10.3/wasm"},{key:"local_fresh",label:"本站刷新",base:new URL("./vendor/tasks-vision/wasm",location.href).href,bust:"1777"}],Ns=null,za=null,ka="",kp=0;async function Gp(o,f,g){let M=new AbortController,w=null,y=()=>{w&&clearTimeout(w),w=setTimeout(()=>M.abort(),f||8e3)};y();try{let T=await fetch(o,{cache:"force-cache",signal:M.signal});if(!T.ok)throw new Error("HTTP "+T.status);if(T.body&&T.body.getReader){let C=T.body.getReader(),L=[],A=0,R=Number(T.headers.get("content-length"))||7819105,j=g?"（"+g+"）":"",H=-1;for(;;){y();let re=await C.read();if(re.done)break;L.push(re.value),A+=re.value.length;let ne=Math.min(99,Math.round(A/R*100));kp=ne,(ne===99||ne-H>=3)&&(H=ne,Vn("下载手部模型"+j+" "+ne+"%"))}if(A<1e6)throw new Error("模型文件不完整");let B=new Uint8Array(A),X=0;for(let re of L)B.set(re,X),X+=re.length;return B}let P=new Uint8Array(await T.arrayBuffer());if(P.length<1e6)throw new Error("模型文件不完整");return P}catch(T){throw T&&T.name==="AbortError"?new Error("下载超时"+(g?"（"+g+"）":"")):T}finally{w&&clearTimeout(w)}}async function qh(o,f){let g=new AbortController,M=null,w=()=>{M&&clearTimeout(M),M=setTimeout(()=>g.abort(),7e3)};w();try{let y=await fetch(o,{cache:"force-cache",signal:g.signal});if(!y.ok)return!1;let T=y.body&&y.body.getReader?y.body.getReader():null;if(!T)return!0;let P=Number(y.headers.get("content-length"))||0,C=0,L=-1;for(;;){w();let A=await T.read();if(A.done)break;if(C+=A.value.length,f&&P>0){let R=Math.min(99,Math.round(C/P*100));(R-L>=2||R===99)&&(L=R,f(R))}}return!0}catch{return!1}finally{M&&clearTimeout(M)}}async function Vp(o,f){try{let M=await n.isSimdSupported()?"wasm_internal":"wasm_nosimd_internal";await Promise.all([qh(o.base+"/vision_"+M+".js"),qh(o.base+"/vision_"+M+".wasm",f)])}catch{}}async function Cl(){if(V)return V;if(za)return za;Fs("loading"),za=(async()=>{let o=null,f=Tl();if(!e){let w=!1;for(let y of Bs(Hp,"bundle",f))try{Vn("加载识别组件（"+y.label+"）");let T=await Rl(import(y.url),15e3,"识别组件加载");if(!T.FilesetResolver||!T.HandLandmarker)throw new Error("识别组件内容异常");n=T.FilesetResolver,e=T.HandLandmarker,Al({bundle:y.key}),w=!0;break}catch(T){o=T,console.warn("vision bundle failed:",y.key,T)}if(!w)throw o||new Error("识别组件加载失败")}if(!Ns){let w=Bs(zp,"model",f),y=Bs(Yh,"wasm",f),T=!1,P=!1,C=0,L=Vp(y[0],R=>{C=R,T&&R<99&&Vn("预载识别引擎（"+y[0].label+"） "+R+"%")}).then(()=>{P=!0}),A=null;for(let R of w)try{if(Vn("下载手部模型（"+R.label+"）"),A=await Gp(R.url,8e3,R.label),A){Al({model:R.key});break}}catch(j){o=j,console.warn("hand model source failed:",R.key,j)}if(!A)throw L.catch(()=>{}),o||new Error("手部模型下载失败");T=!0,!P&&C<99&&Vn("预载识别引擎（"+y[0].label+"） "+C+"%"),await L,Ns=A}Vn("启动识别引擎");let g=w=>({baseOptions:{modelAssetBuffer:Ns.slice(),delegate:w},runningMode:"VIDEO",numHands:2,minHandDetectionConfidence:.5,minHandPresenceConfidence:.5,minTrackingConfidence:.5}),M=Bs(Yh,"wasm",Tl());for(let w of M)try{Vn("启动 GPU 识别引擎（"+w.label+"）");let y=await n.forVisionTasks(w.base);if(w.bust){let P="?v="+w.bust;y.wasmLoaderPath+=P,y.wasmBinaryPath+=P}let T=null;try{T=await Rl(e.createFromOptions(y,g("GPU")),9e3,"GPU 识别引擎")}catch(P){console.warn("GPU delegate failed/timeout, retry CPU:",w.key,P),Vn("切换 CPU 识别引擎（"+w.label+"）"),T=await Rl(e.createFromOptions(y,g("CPU")),12e3,"CPU 识别引擎")}return V=T,Al({wasm:w.key}),Fs("ready"),ka="",V}catch(y){o=y,console.warn("hand model load failed on:",w.key,y)}throw Fs("error",String(o&&o.message||o||"unknown")),o||new Error("hand model failed")})();try{return await za}finally{za=null,ka="",Kt()}}async function Hs(){if(!(!await Os()&&Zi!=="live"))try{await Cl(),Ga()}catch(f){console.warn("hand model failed",f)}}(function(){let f=document.getElementById("cam-retry");f&&f.addEventListener("click",async()=>{if(Zi!=="live"&&await Os(),!V)try{await Cl(),Ga()}catch{}})})(),(function(){let f=document.getElementById("gesture-start");f&&f.addEventListener("click",async()=>{f.innerText="正在开启…";try{await Hs()}catch(g){console.warn(g)}wl()})})(),window.addEventListener("pagehide",()=>{Ur&&Ur.getTracks().forEach(o=>{try{o.stop()}catch{}})});let Zh=-1,Jh=0,Pl=0;async function Ga(){if(Ga.running)return;Ga.running=!0;function o(){if(ae&&V&&ae.readyState>=2&&ae.currentTime!==Zh){let f=performance.now();if(f-Jh>=(tt?66:33)){Jh=f,Zh=ae.currentTime;try{let g=V.detectForVideo(ae,f);Pl=0,md(g),Kt(),document.getElementById("cam-status").classList.toggle("active",g.landmarks.length>0)}catch{++Pl>=8&&(Pl=0,V=null,Fs("error","detect"))}}}requestAnimationFrame(o)}o()}let Ut=Object.freeze({openFinger:.62,foldedFinger:.38,openAverage:.55,pinchStartRatio:.42,pinchEndRatio:.6,fistFrames:4,openFrames:4,pinchFrames:2,pinchReleaseFrames:3,heartFrames:4,galaxyFrames:4,lostFrames:8,switchHoldMs:900,fistIndexMax:.72,palmFacingMin:.22,fivePinchMaxSpread:.42,fivePinchMaxPair:1.05,fivePinchMinReach:1.08,fistMaxReach:1.05,thumbUpMinAngle:138,thumbUpMinReach:.72}),Xp=[{tip:8,pip:6,mcp:5},{tip:12,pip:10,mcp:9},{tip:16,pip:14,mcp:13},{tip:20,pip:18,mcp:17}],Ll=[null,null],Il=o=>o<0?0:o>1?1:o,tn=Object.freeze({otherFolded:.52,notPinching:.62,startDistance:.06,triggerDistance:.16,maxDurationMs:560,horizontalRatio:1.6,gapResetMs:220,cooldownMs:300}),Dr=Dl(),fn=Object.freeze({startDelta:.008,maxStep:.22,gain:14,maxOffset:6.5}),zs=id(),Wn=Object.freeze({pinchSpread:.3,openSpread:.52,minZ:24,maxZ:90,smooth:.5}),ks=ad(),mn=Object.freeze({minRadius:.055,maxRadius:.36,windowMs:1600,minSamples:8,triggerTurn:Math.PI*2,minTurnRate:.65,gapFrames:3,cooldownMs:850}),cr=od(),Kp={TREE:"圣诞树",SCATTER:"粒子风暴",HEART:"爱心",GALAXY:"星河"},Ji=Qh();window.__treeDebug={analyzeHand:Ul,processGestures:md,advanceGesture:Bl,createGestureState:Qh,resetGestureState:Va,refreshHint:Kt,updateGestureBadge:fd,GESTURE_TUNING:Ut,PHOTO_SWIPE_TUNING:tn,GALAXY_PAN_TUNING:fn,SCATTER_PINCH_ZOOM_TUNING:Wn,MAGIC_CIRCLE_TUNING:mn,STATE:a,getMusicBeat:()=>gi,gestureState:Ji,photoSwipeState:Dr,galaxyPanState:zs,scatterPinchZoomState:ks,magicCircleState:cr,createPhotoSwipeState:Dl,resetPhotoSwipeState:Yp,updatePhotoSwipe:cd,createGalaxyPanState:id,resetGalaxyPanState:nd,updateGalaxyPan:rd,isGalaxyPanHand:Ol,createScatterPinchZoomState:ad,resetScatterPinchZoomState:Nl,updateScatterPinchZoom:sd,isIndexOnlySwipePose:$h,isIndexOnlyMagicPose:ed,createMagicCircleState:od,resetMagicCircleState:Jp,updateMagicCircle:ld,triggerMagicOrbit:zh,canPinchGrabPhoto:td,focusNextPhoto,focusPrevPhoto,heartMoveTarget:kn,HandLandmarker:e,FilesetResolver:n,loadHandModel:Cl,startCamera:Os,initMediaPipe:Hs,predictWebcam:Ga,getMagicOrbitState:()=>Gt?{visible:Gt.group.visible,energy:+Gt.energy.toFixed(3),spriteCount:Gt.sprites.length+Gt.activePetals,petalCount:Gt.activePetals,petalPoolCount:Gt.petalPool.length,activePetals:Gt.activePetals,emitting:Gt.emitting,streamAlpha:+Gt.streamAlpha.toFixed(3),streamAngle:+Gt.streamAngle.toFixed(3),streamDirection:Gt.streamDirection,turnRate:+cr.turnRate.toFixed(3),petalSamples:Gt.petalPool.filter(o=>o.userData.active).slice(0,10).map(o=>({progress:+o.userData.progress.toFixed(3),x:+o.position.x.toFixed(2),y:+o.position.y.toFixed(2),z:+o.position.z.toFixed(2)})),starCount:Gt.sprites.length,direction:Gt.direction,spinBoost:+Gt.spinBoost.toFixed(2),lastTriggerAgoMs:Math.round(performance.now()-Gt.lastTriggerAt)}:null,get modelState(){return Gi},get modelError(){return Wh},get modelBytes(){return Ns},get cameraX(){return b?b.position.x:null},get cameraY(){return b?b.position.y:null},get cameraZ(){return b?b.position.z:null},snapGalaxyPreview:()=>{a.mode!=="GALAXY"&&setMode("GALAXY"),Je=1,gt=0,Re=0,U.forEach(o=>{o.mesh.position.copy(o.posGalaxy),o.type==="PHOTO"&&o.mesh.scale.setScalar(o.baseScale*(tt?.52:.66))})},snapScatterPreview:()=>{a.mode!=="SCATTER"&&setMode("SCATTER"),mi=1,gt=0,Re=0,U.forEach(o=>{o.mesh.position.copy(o.posScatter),o.type==="PHOTO"&&o.mesh.scale.setScalar(o.baseScale*(tt?.78:.94))})},getGalaxyBlend:()=>Je,getGalaxyParticleStats:()=>nt?{particleCount:nt.particleCount,galaxyParticleCount:nt.galaxyParticleCount,constellationParticleCount:nt.constellationParticleCount,depthRange:nt.depthRange,layers:nt.layers.map(o=>({name:o.name,count:o.count,renderOrder:o.points.renderOrder}))}:null,getScatterBlend:()=>mi,getScatterBatchRotation:()=>pe.reduce((o,f)=>o+Math.abs(f.mesh.rotation.y),0),getScatterParticleStats:()=>xt?{particleCount:xt.particleCount,fieldParticleCount:xt.fieldParticleCount,treeParticleCount:U.length,totalVisibleParticleCount:xt.fieldParticleCount+U.length,depthRange:xt.depthRange,motion:xt.motion,layers:xt.layers.map(o=>({name:o.name,count:o.count,renderOrder:o.points.renderOrder}))}:null,getFireworkSummary:()=>lt?{visible:lt.root.visible,active:lt.slots.filter(o=>o.active).map(o=>({phase:o.phase,age:+o.age.toFixed(2),x:+o.center.x.toFixed(1),y:+o.center.y.toFixed(1),life:+o.life.toFixed(2)}))}:null};let Ki={depth:11,life:1.25,max:48,group:null,traces:[],joints:null,bones:null,beads:null,lastSeen:0,palm:1.2,fingerHeart:!1,ext:[.8,.8,.8,.8]},Rn=[[1,2,0,-1],[2,3,0,-1],[3,4,0,-1],[5,6,1,0],[6,7,1,0],[7,8,1,0],[9,10,1,1],[10,11,1,1],[11,12,1,1],[13,14,0,2],[14,15,0,2],[15,16,0,2],[17,18,0,3],[18,19,0,3],[19,20,0,3],[8,4,2,-1]],Wa=4,Qp=[4,8,12,16,20],hd=new N,hr=new N;window.setupEvents=()=>{window.addEventListener("resize",()=>{b.aspect=window.innerWidth/window.innerHeight,b.updateProjectionMatrix(),x.setSize(window.innerWidth,window.innerHeight),I.setSize(window.innerWidth,window.innerHeight)});let o=f=>{if(a.mode!=="GALAXY"&&a.mode!=="HEART")return!1;let g=a.camZ!=null?a.camZ:b.position.z,M=a.mode==="HEART"&&tt?20:16;return a.camZ=Math.max(M,Math.min(tt?88:90,g+f)),!0};window.addEventListener("wheel",f=>{a.mode!=="GALAXY"&&a.mode!=="HEART"||f.target&&f.target.closest&&f.target.closest("#left-sidebar, #photo-panel, #delete-manager")||(f.preventDefault(),o(f.deltaY*.03))},{passive:!1}),window.addEventListener("pointerdown",()=>{et.active&&Pe()},{capture:!0}),document.getElementById("file-input").addEventListener("change",f=>{Ba(f.target.files),f.target.value=""}),document.getElementById("music-input").addEventListener("change",f=>{let g=f.target.files[0];g&&(_(g),J.src=URL.createObjectURL(g),wt(),J.play().then(()=>{ee=!0,Vt(!0)}).catch(console.error))}),window.addEventListener("keydown",f=>{if(f.target.tagName==="INPUT"||f.target.tagName==="TEXTAREA"||f.target.tagName==="SELECT")return;let g=f.code,M=f.key.toLowerCase();M==="h"&&window.toggleUI(),g==="Space"&&(f.preventDefault(),setMode("TREE")),M==="z"&&setMode("SCATTER"),M==="x"&&triggerPhotoGrab(),M==="c"&&setMode("HEART"),M==="v"&&setMode("GALAXY"),(M==="+"||M==="=")&&o(-5),(M==="-"||M==="_")&&o(5),g==="ArrowUp"&&(s.x=-1),g==="ArrowDown"&&(s.x=1),g==="ArrowLeft"&&(s.y=-1),g==="ArrowRight"&&(s.y=1)}),window.addEventListener("keyup",f=>{let g=f.code;["ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(g)&&(s={x:0,y:0})})},window.openDeleteManager=async()=>{document.getElementById("delete-manager").classList.remove("hidden");let o=document.getElementById("photo-grid");o.innerHTML="";let f=await p();!f||f.length===0?o.innerHTML='<div style="color:#888;">暂无照片</div>':f.forEach(g=>{let M=document.createElement("div");M.className="photo-item";let w=document.createElement("img");w.className="photo-thumb",w.src=g.data;let y=document.createElement("div");y.className="delete-x",y.innerText="X",y.onclick=T=>{T.stopPropagation(),confirmDelete(g.id,M)},M.appendChild(w),M.appendChild(y),o.appendChild(M)})},window.confirmDelete=(o,f)=>{u(o),f.remove();let g=U.find(M=>M.photoId===o);g&&(a.focusTarget===g.mesh&&setMode("TREE"),k.remove(g.mesh),U.splice(U.indexOf(g),1),Yi())},window.clearAllPhotos=()=>{confirm("确定要清空所有照片吗？")&&(m(),U.filter(o=>o.type==="PHOTO").forEach(o=>k.remove(o.mesh)),U=U.filter(o=>o.type!=="PHOTO"),setMode("TREE"),Yi(),window.openDeleteManager())},window.closeDeleteManager=()=>{document.getElementById("delete-manager").classList.add("hidden")};let tt=window.matchMedia&&(window.matchMedia("(max-width: 760px)").matches||window.matchMedia("(hover: none) and (pointer: coarse)").matches)||/Android|iPhone|iPad|iPod|HarmonyOS|Mobile/i.test(navigator.userAgent);if(window.IS_MOBILE=tt,tt){r.particles.count=9e3,r.particles.dustCount=1e3,r.snow.count=0;let o=(M,w,y)=>{let T=document.getElementById(M);T&&(y&&(T.max=y),T.value=w)};o("slider-tree",9e3,14e3),o("slider-dust",1e3,3e3),o("slider-snow-count",0,1500);let f=document.getElementById("left-sidebar"),g=document.querySelector(".bottom-left-panel");f&&g&&(f.appendChild(g),f.classList.remove("panel-hidden"),g.classList.remove("panel-hidden")),window.__sheet=function(M){let w=document.getElementById("left-sidebar");if(!w)return;w.style.transition="transform .35s cubic-bezier(.4,0,.2,1)",w.style.transform=M?"none":"translateY(calc(100% + 130px))",w.style.opacity=M?"1":"0",w.style.pointerEvents=M?"auto":"none",window.__sheetOpen=!!M,a.uiVisible=!!M;let y=document.getElementById("mb-settings");y&&(y.style.borderColor=M?"rgba(212,175,55,.95)":"rgba(212,175,55,.35)"),document.getElementById("toggle-ui-btn").textContent=M?"⚙ 收起设置":"⚙ 设置"},window.__sheet(!1),window.toggleUI=function(){window.__sheet(!window.__sheetOpen)},document.querySelectorAll("button.elegant-btn").forEach(M=>{/\((SPACE|Z|X)\)/i.test(M.textContent||"")&&(M.textContent=M.textContent.replace(/\s*\((SPACE|Z|X)\)/gi,"").trim())}),document.addEventListener("dblclick",M=>M.preventDefault(),{passive:!1})}window.toggleFullScreen=function(){let o=document.documentElement,f=o.requestFullscreen||o.webkitRequestFullscreen,g=document.exitFullscreen||document.webkitExitFullscreen;if(document.fullscreenElement||document.webkitFullscreenElement){if(g)try{g.call(document)}catch{}}else{if(!f){window.toggleUI();return}try{let w=f.call(o);w&&w.catch&&w.catch(()=>window.toggleUI())}catch{window.toggleUI()}}},(function(){let f=document.getElementById("canvas-container");if(f){f.style.touchAction="none";let w=new Map,y=0;f.addEventListener("pointerdown",P=>{w.set(P.pointerId,{x:P.clientX,y:P.clientY});try{f.setPointerCapture(P.pointerId)}catch{}}),f.addEventListener("pointermove",P=>{let C=w.get(P.pointerId);if(!C)return;let L=P.clientX-C.x,A=P.clientY-C.y;if(C.x=P.clientX,C.y=P.clientY,w.size===1)a.rotation.y+=L*.006,a.rotation.x=Math.max(-1,Math.min(1,a.rotation.x+A*.004)),s={x:0,y:0};else if(w.size===2){let R=[...w.values()],j=Math.hypot(R[0].x-R[1].x,R[0].y-R[1].y);if(y&&b){let H=a.mode==="HEART"?20:26;b.position.z=Math.max(H,Math.min(88,b.position.z-(j-y)*.22)),a.camZ=b.position.z}y=j}},{passive:!0});let T=P=>{w.delete(P.pointerId),w.size<2&&(y=0)};["pointerup","pointercancel","pointerleave"].forEach(P=>f.addEventListener(P,T))}document.querySelectorAll(".dir-btn[onmousedown]").forEach(w=>{let y=(w.getAttribute("onmousedown")||"").match(/startRotate\('(\w+)'\)/);if(!y)return;let T=y[1];w.onmousedown=null,w.onmouseup=null,w.onmouseleave=null,w.addEventListener("pointerdown",P=>{P.preventDefault(),window.startRotate(T)}),["pointerup","pointercancel","pointerleave"].forEach(P=>w.addEventListener(P,()=>window.stopRotate()))});let g=(w,y)=>{let T=document.getElementById(w);T&&T.addEventListener("click",y)};g("mb-tree",()=>window.setMode("TREE")),g("mb-scatter",()=>window.setMode("SCATTER")),g("mb-heart",()=>window.setMode("HEART")),g("mb-galaxy",()=>window.setMode("GALAXY")),g("mb-grab",()=>window.triggerPhotoGrab()),g("mb-cam",()=>window.toggleCameraDisplay()),g("mb-settings",()=>{window.__sheet&&window.__sheet(!window.__sheetOpen)});let M=()=>{J&&J.src&&J.play().then(()=>{ee=!0,Vt(!0)}).catch(()=>{}),document.removeEventListener("pointerdown",M)};document.addEventListener("pointerdown",M)})(),Cs()}})();
