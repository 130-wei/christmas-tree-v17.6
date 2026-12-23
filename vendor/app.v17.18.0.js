/*! Grand Luxury Tree v17.18.0 bundle (includes three.js, MIT License) */
"use strict";(()=>{var mu=1,sp=2,Di=3,$i=0,Mn=1,li=2;var gu=0,Ea=1,ft=2;var pr=100;var $l=204,ec=205;var vu=0,op=1,lp=2,Ki=0,cp=1,ih=2,hp=3,dp=4,up=5,pp=6;var yu=300,sa=301,oa=302,tc=303,nc=304,Vo=306,ns=1e3,Oi=1001,ic=1002,An=1003,Dh=1004;var ml=1005;var Hn=1006,fp=1007;var la=1008;var gr=1009;var rh=1012,_u=1013,qi=1014,Zi=1015,ai=1016,Mu=1017,bu=1018,vr=1020;var gi=1023;var yr=1026,ca=1027;var xu=1029;var Su=1031,Eu=1033,gl=33776,vl=33777,yl=33778,_l=33779,Nh=35840,Oh=35841,Bh=35842,Fh=35843,Tu=36196,zh=37492,Hh=37496,kh=37808,Gh=37809,Vh=37810,Wh=37811,Xh=37812,jh=37813,Yh=37814,qh=37815,Zh=37816,Jh=37817,Kh=37818,Qh=37819,$h=37820,ed=37821,Ml=36492,td=36494,nd=36495;var id=36284,rd=36285,ad=36286;var ho=2300,uo=2301,bl=2302,sd=2400,od=2401,ld=2402;var wu=3e3,_r=3001;var vi="",Vt="srgb",Bi="srgb-linear",ah="display-p3",Wo="display-p3-linear",po="linear",kt="srgb",fo="rec709",mo="p3";var Nr=7680;var rc=35044,ci=35048;var cd="300 es",ac=1035,ha=2e3,go=2001,er=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let i=this._listeners;return i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let i=this._listeners[e];if(i!==void 0){let r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let t=this._listeners[e.type];if(t!==void 0){e.target=this;let i=t.slice(0);for(let r=0,a=i.length;r<a;r++)i[r].call(this,e);e.target=null}}},yn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],hd=1234567,ia=Math.PI/180,da=180/Math.PI;function _i(){let n=4294967295*Math.random()|0,e=4294967295*Math.random()|0,t=4294967295*Math.random()|0,i=4294967295*Math.random()|0;return(yn[255&n]+yn[n>>8&255]+yn[n>>16&255]+yn[n>>24&255]+"-"+yn[255&e]+yn[e>>8&255]+"-"+yn[e>>16&15|64]+yn[e>>24&255]+"-"+yn[63&t|128]+yn[t>>8&255]+"-"+yn[t>>16&255]+yn[t>>24&255]+yn[255&i]+yn[i>>8&255]+yn[i>>16&255]+yn[i>>24&255]).toLowerCase()}function dn(n,e,t){return Math.max(e,Math.min(t,n))}function sc(n,e){return(n%e+e)%e}function Ja(n,e,t){return(1-t)*n+t*e}function oc(n){return(n&n-1)==0&&n!==0}function vo(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function yi(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Bt(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(4294967295*n);case Uint16Array:return Math.round(65535*n);case Uint8Array:return Math.round(255*n);case Int32Array:return Math.round(2147483647*n);case Int16Array:return Math.round(32767*n);case Int8Array:return Math.round(127*n);default:throw new Error("Invalid component type.")}}var tn={DEG2RAD:ia,RAD2DEG:da,generateUUID:_i,clamp:dn,euclideanModulo:sc,mapLinear:function(n,e,t,i,r){return i+(n-e)*(r-i)/(t-e)},inverseLerp:function(n,e,t){return n!==e?(t-n)/(e-n):0},lerp:Ja,damp:function(n,e,t,i){return Ja(n,e,1-Math.exp(-t*i))},pingpong:function(n,e=1){return e-Math.abs(sc(n,2*e)-e)},smoothstep:function(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e))*n*(3-2*n)},smootherstep:function(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e))*n*n*(n*(6*n-15)+10)},randInt:function(n,e){return n+Math.floor(Math.random()*(e-n+1))},randFloat:function(n,e){return n+Math.random()*(e-n)},randFloatSpread:function(n){return n*(.5-Math.random())},seededRandom:function(n){n!==void 0&&(hd=n);let e=hd+=1831565813;return e=Math.imul(e^e>>>15,1|e),e^=e+Math.imul(e^e>>>7,61|e),((e^e>>>14)>>>0)/4294967296},degToRad:function(n){return n*ia},radToDeg:function(n){return n*da},isPowerOfTwo:oc,ceilPowerOfTwo:function(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))},floorPowerOfTwo:vo,setQuaternionFromProperEuler:function(n,e,t,i,r){let a=Math.cos,s=Math.sin,o=a(t/2),l=s(t/2),c=a((e+i)/2),h=s((e+i)/2),p=a((e-i)/2),u=s((e-i)/2),f=a((i-e)/2),g=s((i-e)/2);switch(r){case"XYX":n.set(o*h,l*p,l*u,o*c);break;case"YZY":n.set(l*u,o*h,l*p,o*c);break;case"ZXZ":n.set(l*p,l*u,o*h,o*c);break;case"XZX":n.set(o*h,l*g,l*f,o*c);break;case"YXY":n.set(l*f,o*h,l*g,o*c);break;case"ZYZ":n.set(l*g,l*f,o*h,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}},normalize:Bt,denormalize:yi},Ee=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(dn(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),r=Math.sin(t),a=this.x-e.x,s=this.y-e.y;return this.x=a*i-s*r+e.x,this.y=a*r+s*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},wt=class n{constructor(e,t,i,r,a,s,o,l,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,a,s,o,l,c)}set(e,t,i,r,a,s,o,l,c){let h=this.elements;return h[0]=e,h[1]=r,h[2]=o,h[3]=t,h[4]=a,h[5]=l,h[6]=i,h[7]=s,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,a=this.elements,s=i[0],o=i[3],l=i[6],c=i[1],h=i[4],p=i[7],u=i[2],f=i[5],g=i[8],b=r[0],m=r[3],y=r[6],v=r[1],M=r[4],T=r[7],P=r[2],L=r[5],O=r[8];return a[0]=s*b+o*v+l*P,a[3]=s*m+o*M+l*L,a[6]=s*y+o*T+l*O,a[1]=c*b+h*v+p*P,a[4]=c*m+h*M+p*L,a[7]=c*y+h*T+p*O,a[2]=u*b+f*v+g*P,a[5]=u*m+f*M+g*L,a[8]=u*y+f*T+g*O,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],r=e[2],a=e[3],s=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*s*h-t*o*c-i*a*h+i*o*l+r*a*c-r*s*l}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],a=e[3],s=e[4],o=e[5],l=e[6],c=e[7],h=e[8],p=h*s-o*c,u=o*l-h*a,f=c*a-s*l,g=t*p+i*u+r*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let b=1/g;return e[0]=p*b,e[1]=(r*c-h*i)*b,e[2]=(o*i-r*s)*b,e[3]=u*b,e[4]=(h*t-r*l)*b,e[5]=(r*a-o*t)*b,e[6]=f*b,e[7]=(i*l-c*t)*b,e[8]=(s*t-i*a)*b,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,a,s,o){let l=Math.cos(a),c=Math.sin(a);return this.set(i*l,i*c,-i*(l*s+c*o)+s+e,-r*c,r*l,-r*(-c*s+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(xl.makeScale(e,t)),this}rotate(e){return this.premultiply(xl.makeRotation(-e)),this}translate(e,t){return this.premultiply(xl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},xl=new wt;function Au(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function yo(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function mp(){let n=yo("canvas");return n.style.display="block",n}var dd={};function Ka(n){n in dd||(dd[n]=!0,console.warn(n))}var ud=new wt().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),pd=new wt().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),Rs={[Bi]:{transfer:po,primaries:fo,toReference:n=>n,fromReference:n=>n},[Vt]:{transfer:kt,primaries:fo,toReference:n=>n.convertSRGBToLinear(),fromReference:n=>n.convertLinearToSRGB()},[Wo]:{transfer:po,primaries:mo,toReference:n=>n.applyMatrix3(pd),fromReference:n=>n.applyMatrix3(ud)},[ah]:{transfer:kt,primaries:mo,toReference:n=>n.convertSRGBToLinear().applyMatrix3(pd),fromReference:n=>n.applyMatrix3(ud).convertLinearToSRGB()}},gp=new Set([Bi,Wo]),Ft={enabled:!0,_workingColorSpace:Bi,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(n){if(!gp.has(n))throw new Error(`Unsupported working color space, "${n}".`);this._workingColorSpace=n},convert:function(n,e,t){if(this.enabled===!1||e===t||!e||!t)return n;let i=Rs[e].toReference;return(0,Rs[t].fromReference)(i(n))},fromWorkingColorSpace:function(n,e){return this.convert(n,this._workingColorSpace,e)},toWorkingColorSpace:function(n,e){return this.convert(n,e,this._workingColorSpace)},getPrimaries:function(n){return Rs[n].primaries},getTransfer:function(n){return n===vi?po:Rs[n].transfer}};function ra(n){return n<.04045?.0773993808*n:Math.pow(.9478672986*n+.0521327014,2.4)}function Sl(n){return n<.0031308?12.92*n:1.055*Math.pow(n,.41666)-.055}var Or,_o=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Or===void 0&&(Or=yo("canvas")),Or.width=e.width,Or.height=e.height;let i=Or.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=Or}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=yo("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let r=i.getImageData(0,0,e.width,e.height),a=r.data;for(let s=0;s<a.length;s++)a[s]=255*ra(a[s]/255);return i.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(255*ra(t[i]/255)):t[i]=ra(t[i]);return{data:t,width:e.width,height:e.height}}return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},vp=0,Mo=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:vp++}),this.uuid=_i(),this.data=e,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let a;if(Array.isArray(r)){a=[];for(let s=0,o=r.length;s<o;s++)r[s].isDataTexture?a.push(El(r[s].image)):a.push(El(r[s]))}else a=El(r);i.url=a}return t||(e.images[this.uuid]=i),i}};function El(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?_o.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var yp=0,In=class n extends er{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=1001,r=1001,a=1006,s=1008,o=1023,l=1009,c=n.DEFAULT_ANISOTROPY,h=""){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:yp++}),this.uuid=_i(),this.name="",this.source=new Mo(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=a,this.minFilter=s,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Ee(0,0),this.repeat=new Ee(1,1),this.center=new Ee(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new wt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof h=="string"?this.colorSpace=h:(Ka("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=h===_r?Vt:vi),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==yu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ns:e.x=e.x-Math.floor(e.x);break;case Oi:e.x=e.x<0?0:1;break;case ic:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case ns:e.y=e.y-Math.floor(e.y);break;case Oi:e.y=e.y<0?0:1;break;case ic:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return Ka("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===Vt?_r:wu}set encoding(e){Ka("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=e===_r?Vt:vi}};In.DEFAULT_IMAGE=null,In.DEFAULT_MAPPING=yu,In.DEFAULT_ANISOTROPY=1;var Ot=class n{constructor(e=0,t=0,i=0,r=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,a=this.w,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r+s[12]*a,this.y=s[1]*t+s[5]*i+s[9]*r+s[13]*a,this.z=s[2]*t+s[6]*i+s[10]*r+s[14]*a,this.w=s[3]*t+s[7]*i+s[11]*r+s[15]*a,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,a,l=e.elements,c=l[0],h=l[4],p=l[8],u=l[1],f=l[5],g=l[9],b=l[2],m=l[6],y=l[10];if(Math.abs(h-u)<.01&&Math.abs(p-b)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(p+b)<.1&&Math.abs(g+m)<.1&&Math.abs(c+f+y-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let M=(c+1)/2,T=(f+1)/2,P=(y+1)/2,L=(h+u)/4,O=(p+b)/4,X=(g+m)/4;return M>T&&M>P?M<.01?(i=0,r=.707106781,a=.707106781):(i=Math.sqrt(M),r=L/i,a=O/i):T>P?T<.01?(i=.707106781,r=0,a=.707106781):(r=Math.sqrt(T),i=L/r,a=X/r):P<.01?(i=.707106781,r=.707106781,a=0):(a=Math.sqrt(P),i=O/a,r=X/a),this.set(i,r,a,t),this}let v=Math.sqrt((m-g)*(m-g)+(p-b)*(p-b)+(u-h)*(u-h));return Math.abs(v)<.001&&(v=1),this.x=(m-g)/v,this.y=(p-b)/v,this.z=(u-h)/v,this.w=Math.acos((c+f+y-1)/2),this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},lc=class extends er{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Ot(0,0,e,t),this.scissorTest=!1,this.viewport=new Ot(0,0,e,t);let r={width:e,height:t,depth:1};i.encoding!==void 0&&(Ka("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),i.colorSpace=i.encoding===_r?Vt:vi),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Hn,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},i),this.texture=new In(r,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=i.generateMipmaps,this.texture.internalFormat=i.internalFormat,this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}setSize(e,t,i=1){this.width===e&&this.height===t&&this.depth===i||(this.width=e,this.height=t,this.depth=i,this.texture.image.width=e,this.texture.image.height=t,this.texture.image.depth=i,this.dispose()),this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.texture=e.texture.clone(),this.texture.isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new Mo(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Rn=class extends lc{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},bo=class extends In{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=An,this.minFilter=An,this.wrapR=Oi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var cc=class extends In{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=An,this.minFilter=An,this.wrapR=Oi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var kn=class{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,a,s,o){let l=i[r+0],c=i[r+1],h=i[r+2],p=i[r+3],u=a[s+0],f=a[s+1],g=a[s+2],b=a[s+3];if(o===0)return e[t+0]=l,e[t+1]=c,e[t+2]=h,void(e[t+3]=p);if(o===1)return e[t+0]=u,e[t+1]=f,e[t+2]=g,void(e[t+3]=b);if(p!==b||l!==u||c!==f||h!==g){let m=1-o,y=l*u+c*f+h*g+p*b,v=y>=0?1:-1,M=1-y*y;if(M>Number.EPSILON){let P=Math.sqrt(M),L=Math.atan2(P,y*v);m=Math.sin(m*L)/P,o=Math.sin(o*L)/P}let T=o*v;if(l=l*m+u*T,c=c*m+f*T,h=h*m+g*T,p=p*m+b*T,m===1-o){let P=1/Math.sqrt(l*l+c*c+h*h+p*p);l*=P,c*=P,h*=P,p*=P}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=p}static multiplyQuaternionsFlat(e,t,i,r,a,s){let o=i[r],l=i[r+1],c=i[r+2],h=i[r+3],p=a[s],u=a[s+1],f=a[s+2],g=a[s+3];return e[t]=o*g+h*p+l*f-c*u,e[t+1]=l*g+h*u+c*p-o*f,e[t+2]=c*g+h*f+o*u-l*p,e[t+3]=h*g-o*p-l*u-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,r=e._y,a=e._z,s=e._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(r/2),p=o(a/2),u=l(i/2),f=l(r/2),g=l(a/2);switch(s){case"XYZ":this._x=u*h*p+c*f*g,this._y=c*f*p-u*h*g,this._z=c*h*g+u*f*p,this._w=c*h*p-u*f*g;break;case"YXZ":this._x=u*h*p+c*f*g,this._y=c*f*p-u*h*g,this._z=c*h*g-u*f*p,this._w=c*h*p+u*f*g;break;case"ZXY":this._x=u*h*p-c*f*g,this._y=c*f*p+u*h*g,this._z=c*h*g+u*f*p,this._w=c*h*p-u*f*g;break;case"ZYX":this._x=u*h*p-c*f*g,this._y=c*f*p+u*h*g,this._z=c*h*g-u*f*p,this._w=c*h*p+u*f*g;break;case"YZX":this._x=u*h*p+c*f*g,this._y=c*f*p+u*h*g,this._z=c*h*g-u*f*p,this._w=c*h*p-u*f*g;break;case"XZY":this._x=u*h*p-c*f*g,this._y=c*f*p-u*h*g,this._z=c*h*g+u*f*p,this._w=c*h*p+u*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+s)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],r=t[4],a=t[8],s=t[1],o=t[5],l=t[9],c=t[2],h=t[6],p=t[10],u=i+o+p;if(u>0){let f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-l)*f,this._y=(a-c)*f,this._z=(s-r)*f}else if(i>o&&i>p){let f=2*Math.sqrt(1+i-o-p);this._w=(h-l)/f,this._x=.25*f,this._y=(r+s)/f,this._z=(a+c)/f}else if(o>p){let f=2*Math.sqrt(1+o-i-p);this._w=(a-c)/f,this._x=(r+s)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+p-i-o);this._w=(s-r)/f,this._x=(a+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(dn(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,r=e._y,a=e._z,s=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=i*h+s*o+r*c-a*l,this._y=r*h+s*l+a*o-i*c,this._z=a*h+s*c+i*l-r*o,this._w=s*h-i*o-r*l-a*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,r=this._y,a=this._z,s=this._w,o=s*e._w+i*e._x+r*e._y+a*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=s,this._x=i,this._y=r,this._z=a,this;let l=1-o*o;if(l<=Number.EPSILON){let f=1-t;return this._w=f*s+t*this._w,this._x=f*i+t*this._x,this._y=f*r+t*this._y,this._z=f*a+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,o),p=Math.sin((1-t)*h)/c,u=Math.sin(t*h)/c;return this._w=s*p+this._w*u,this._x=i*p+this._x*u,this._y=r*p+this._y*u,this._z=a*p+this._z*u,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=Math.random(),t=Math.sqrt(1-e),i=Math.sqrt(e),r=2*Math.PI*Math.random(),a=2*Math.PI*Math.random();return this.set(t*Math.cos(r),i*Math.sin(a),i*Math.cos(a),t*Math.sin(r))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},D=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(fd.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(fd.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,r=this.z,a=e.elements;return this.x=a[0]*t+a[3]*i+a[6]*r,this.y=a[1]*t+a[4]*i+a[7]*r,this.z=a[2]*t+a[5]*i+a[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,a=e.elements,s=1/(a[3]*t+a[7]*i+a[11]*r+a[15]);return this.x=(a[0]*t+a[4]*i+a[8]*r+a[12])*s,this.y=(a[1]*t+a[5]*i+a[9]*r+a[13])*s,this.z=(a[2]*t+a[6]*i+a[10]*r+a[14])*s,this}applyQuaternion(e){let t=this.x,i=this.y,r=this.z,a=e.x,s=e.y,o=e.z,l=e.w,c=2*(s*r-o*i),h=2*(o*t-a*r),p=2*(a*i-s*t);return this.x=t+l*c+s*p-o*h,this.y=i+l*h+o*c-a*p,this.z=r+l*p+a*h-s*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,r=this.z,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*r,this.y=a[1]*t+a[5]*i+a[9]*r,this.z=a[2]*t+a[6]*i+a[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,r=e.y,a=e.z,s=t.x,o=t.y,l=t.z;return this.x=r*l-a*o,this.y=a*s-i*l,this.z=i*o-r*s,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Tl.copy(this).projectOnVector(e),this.sub(Tl)}reflect(e){return this.sub(Tl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(dn(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,4*t)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,3*t)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=2*(Math.random()-.5),t=Math.random()*Math.PI*2,i=Math.sqrt(1-e**2);return this.x=i*Math.cos(t),this.y=i*Math.sin(t),this.z=e,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Tl=new D,fd=new kn,si=class{constructor(e=new D(1/0,1/0,1/0),t=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(ti.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(ti.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=ti.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let a=i.getAttribute("position");if(t===!0&&a!==void 0&&e.isInstancedMesh!==!0)for(let s=0,o=a.count;s<o;s++)e.isMesh===!0?e.getVertexPosition(s,ti):ti.fromBufferAttribute(a,s),ti.applyMatrix4(e.matrixWorld),this.expandByPoint(ti);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Cs.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Cs.copy(i.boundingBox)),Cs.applyMatrix4(e.matrixWorld),this.union(Cs)}let r=e.children;for(let a=0,s=r.length;a<s;a++)this.expandByObject(r[a],t);return this}containsPoint(e){return!(e.x<this.min.x||e.x>this.max.x||e.y<this.min.y||e.y>this.max.y||e.z<this.min.z||e.z>this.max.z)}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return!(e.max.x<this.min.x||e.min.x>this.max.x||e.max.y<this.min.y||e.min.y>this.max.y||e.max.z<this.min.z||e.min.z>this.max.z)}intersectsSphere(e){return this.clampPoint(e.center,ti),ti.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(za),Ps.subVectors(this.max,za),Br.subVectors(e.a,za),Fr.subVectors(e.b,za),zr.subVectors(e.c,za),Vi.subVectors(Fr,Br),Wi.subVectors(zr,Fr),lr.subVectors(Br,zr);let t=[0,-Vi.z,Vi.y,0,-Wi.z,Wi.y,0,-lr.z,lr.y,Vi.z,0,-Vi.x,Wi.z,0,-Wi.x,lr.z,0,-lr.x,-Vi.y,Vi.x,0,-Wi.y,Wi.x,0,-lr.y,lr.x,0];return!!wl(t,Br,Fr,zr,Ps)&&(t=[1,0,0,0,1,0,0,0,1],!!wl(t,Br,Fr,zr,Ps)&&(Ls.crossVectors(Vi,Wi),t=[Ls.x,Ls.y,Ls.z],wl(t,Br,Fr,zr,Ps)))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ti).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=.5*this.getSize(ti).length()),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(Ci[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ci[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ci[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ci[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ci[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ci[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ci[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ci[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ci)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},Ci=[new D,new D,new D,new D,new D,new D,new D,new D],ti=new D,Cs=new si,Br=new D,Fr=new D,zr=new D,Vi=new D,Wi=new D,lr=new D,za=new D,Ps=new D,Ls=new D,cr=new D;function wl(n,e,t,i,r){for(let a=0,s=n.length-3;a<=s;a+=3){cr.fromArray(n,a);let o=r.x*Math.abs(cr.x)+r.y*Math.abs(cr.y)+r.z*Math.abs(cr.z),l=e.dot(cr),c=t.dot(cr),h=i.dot(cr);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var _p=new si,Ha=new D,Al=new D,oi=class{constructor(e=new D,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):_p.setFromPoints(e).getCenter(i);let r=0;for(let a=0,s=e.length;a<s;a++)r=Math.max(r,i.distanceToSquared(e[a]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ha.subVectors(e,this.center);let t=Ha.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),r=.5*(i-this.radius);this.center.addScaledVector(Ha,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Al.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ha.copy(e.center).add(Al)),this.expandByPoint(Ha.copy(e.center).sub(Al))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},Pi=new D,Rl=new D,Is=new D,Xi=new D,Cl=new D,Us=new D,Pl=new D,ua=class{constructor(e=new D,t=new D(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Pi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Pi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Pi.copy(this.origin).addScaledVector(this.direction,t),Pi.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){Rl.copy(e).add(t).multiplyScalar(.5),Is.copy(t).sub(e).normalize(),Xi.copy(this.origin).sub(Rl);let a=.5*e.distanceTo(t),s=-this.direction.dot(Is),o=Xi.dot(this.direction),l=-Xi.dot(Is),c=Xi.lengthSq(),h=Math.abs(1-s*s),p,u,f,g;if(h>0)if(p=s*l-o,u=s*o-l,g=a*h,p>=0)if(u>=-g)if(u<=g){let b=1/h;p*=b,u*=b,f=p*(p+s*u+2*o)+u*(s*p+u+2*l)+c}else u=a,p=Math.max(0,-(s*u+o)),f=-p*p+u*(u+2*l)+c;else u=-a,p=Math.max(0,-(s*u+o)),f=-p*p+u*(u+2*l)+c;else u<=-g?(p=Math.max(0,-(-s*a+o)),u=p>0?-a:Math.min(Math.max(-a,-l),a),f=-p*p+u*(u+2*l)+c):u<=g?(p=0,u=Math.min(Math.max(-a,-l),a),f=u*(u+2*l)+c):(p=Math.max(0,-(s*a+o)),u=p>0?a:Math.min(Math.max(-a,-l),a),f=-p*p+u*(u+2*l)+c);else u=s>0?-a:a,p=Math.max(0,-(s*u+o)),f=-p*p+u*(u+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,p),r&&r.copy(Rl).addScaledVector(Is,u),f}intersectSphere(e,t){Pi.subVectors(e.center,this.origin);let i=Pi.dot(this.direction),r=Pi.dot(Pi)-i*i,a=e.radius*e.radius;if(r>a)return null;let s=Math.sqrt(a-r),o=i-s,l=i+s;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0?!0:e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,a,s,o,l,c=1/this.direction.x,h=1/this.direction.y,p=1/this.direction.z,u=this.origin;return c>=0?(i=(e.min.x-u.x)*c,r=(e.max.x-u.x)*c):(i=(e.max.x-u.x)*c,r=(e.min.x-u.x)*c),h>=0?(a=(e.min.y-u.y)*h,s=(e.max.y-u.y)*h):(a=(e.max.y-u.y)*h,s=(e.min.y-u.y)*h),i>s||a>r?null:((a>i||isNaN(i))&&(i=a),(s<r||isNaN(r))&&(r=s),p>=0?(o=(e.min.z-u.z)*p,l=(e.max.z-u.z)*p):(o=(e.max.z-u.z)*p,l=(e.min.z-u.z)*p),i>l||o>r?null:((o>i||i!=i)&&(i=o),(l<r||r!=r)&&(r=l),r<0?null:this.at(i>=0?i:r,t)))}intersectsBox(e){return this.intersectBox(e,Pi)!==null}intersectTriangle(e,t,i,r,a){Cl.subVectors(t,e),Us.subVectors(i,e),Pl.crossVectors(Cl,Us);let s,o=this.direction.dot(Pl);if(o>0){if(r)return null;s=1}else{if(!(o<0))return null;s=-1,o=-o}Xi.subVectors(this.origin,e);let l=s*this.direction.dot(Us.crossVectors(Xi,Us));if(l<0)return null;let c=s*this.direction.dot(Cl.cross(Xi));if(c<0||l+c>o)return null;let h=-s*Xi.dot(Pl);return h<0?null:this.at(h/o,a)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},bt=class n{constructor(e,t,i,r,a,s,o,l,c,h,p,u,f,g,b,m){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,a,s,o,l,c,h,p,u,f,g,b,m)}set(e,t,i,r,a,s,o,l,c,h,p,u,f,g,b,m){let y=this.elements;return y[0]=e,y[4]=t,y[8]=i,y[12]=r,y[1]=a,y[5]=s,y[9]=o,y[13]=l,y[2]=c,y[6]=h,y[10]=p,y[14]=u,y[3]=f,y[7]=g,y[11]=b,y[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,r=1/Hr.setFromMatrixColumn(e,0).length(),a=1/Hr.setFromMatrixColumn(e,1).length(),s=1/Hr.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*a,t[5]=i[5]*a,t[6]=i[6]*a,t[7]=0,t[8]=i[8]*s,t[9]=i[9]*s,t[10]=i[10]*s,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,r=e.y,a=e.z,s=Math.cos(i),o=Math.sin(i),l=Math.cos(r),c=Math.sin(r),h=Math.cos(a),p=Math.sin(a);if(e.order==="XYZ"){let u=s*h,f=s*p,g=o*h,b=o*p;t[0]=l*h,t[4]=-l*p,t[8]=c,t[1]=f+g*c,t[5]=u-b*c,t[9]=-o*l,t[2]=b-u*c,t[6]=g+f*c,t[10]=s*l}else if(e.order==="YXZ"){let u=l*h,f=l*p,g=c*h,b=c*p;t[0]=u+b*o,t[4]=g*o-f,t[8]=s*c,t[1]=s*p,t[5]=s*h,t[9]=-o,t[2]=f*o-g,t[6]=b+u*o,t[10]=s*l}else if(e.order==="ZXY"){let u=l*h,f=l*p,g=c*h,b=c*p;t[0]=u-b*o,t[4]=-s*p,t[8]=g+f*o,t[1]=f+g*o,t[5]=s*h,t[9]=b-u*o,t[2]=-s*c,t[6]=o,t[10]=s*l}else if(e.order==="ZYX"){let u=s*h,f=s*p,g=o*h,b=o*p;t[0]=l*h,t[4]=g*c-f,t[8]=u*c+b,t[1]=l*p,t[5]=b*c+u,t[9]=f*c-g,t[2]=-c,t[6]=o*l,t[10]=s*l}else if(e.order==="YZX"){let u=s*l,f=s*c,g=o*l,b=o*c;t[0]=l*h,t[4]=b-u*p,t[8]=g*p+f,t[1]=p,t[5]=s*h,t[9]=-o*h,t[2]=-c*h,t[6]=f*p+g,t[10]=u-b*p}else if(e.order==="XZY"){let u=s*l,f=s*c,g=o*l,b=o*c;t[0]=l*h,t[4]=-p,t[8]=c*h,t[1]=u*p+b,t[5]=s*h,t[9]=f*p-g,t[2]=g*p-f,t[6]=o*h,t[10]=b*p+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Mp,e,bp)}lookAt(e,t,i){let r=this.elements;return Fn.subVectors(e,t),Fn.lengthSq()===0&&(Fn.z=1),Fn.normalize(),ji.crossVectors(i,Fn),ji.lengthSq()===0&&(Math.abs(i.z)===1?Fn.x+=1e-4:Fn.z+=1e-4,Fn.normalize(),ji.crossVectors(i,Fn)),ji.normalize(),Ds.crossVectors(Fn,ji),r[0]=ji.x,r[4]=Ds.x,r[8]=Fn.x,r[1]=ji.y,r[5]=Ds.y,r[9]=Fn.y,r[2]=ji.z,r[6]=Ds.z,r[10]=Fn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,a=this.elements,s=i[0],o=i[4],l=i[8],c=i[12],h=i[1],p=i[5],u=i[9],f=i[13],g=i[2],b=i[6],m=i[10],y=i[14],v=i[3],M=i[7],T=i[11],P=i[15],L=r[0],O=r[4],X=r[8],H=r[12],q=r[1],ie=r[5],k=r[9],ee=r[13],ae=r[2],_e=r[6],Ce=r[10],ue=r[14],le=r[3],me=r[7],te=r[11],he=r[15];return a[0]=s*L+o*q+l*ae+c*le,a[4]=s*O+o*ie+l*_e+c*me,a[8]=s*X+o*k+l*Ce+c*te,a[12]=s*H+o*ee+l*ue+c*he,a[1]=h*L+p*q+u*ae+f*le,a[5]=h*O+p*ie+u*_e+f*me,a[9]=h*X+p*k+u*Ce+f*te,a[13]=h*H+p*ee+u*ue+f*he,a[2]=g*L+b*q+m*ae+y*le,a[6]=g*O+b*ie+m*_e+y*me,a[10]=g*X+b*k+m*Ce+y*te,a[14]=g*H+b*ee+m*ue+y*he,a[3]=v*L+M*q+T*ae+P*le,a[7]=v*O+M*ie+T*_e+P*me,a[11]=v*X+M*k+T*Ce+P*te,a[15]=v*H+M*ee+T*ue+P*he,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],r=e[8],a=e[12],s=e[1],o=e[5],l=e[9],c=e[13],h=e[2],p=e[6],u=e[10],f=e[14];return e[3]*(+a*l*p-r*c*p-a*o*u+i*c*u+r*o*f-i*l*f)+e[7]*(+t*l*f-t*c*u+a*s*u-r*s*f+r*c*h-a*l*h)+e[11]*(+t*c*p-t*o*f-a*s*p+i*s*f+a*o*h-i*c*h)+e[15]*(-r*o*h-t*l*p+t*o*u+r*s*p-i*s*u+i*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],a=e[3],s=e[4],o=e[5],l=e[6],c=e[7],h=e[8],p=e[9],u=e[10],f=e[11],g=e[12],b=e[13],m=e[14],y=e[15],v=p*m*c-b*u*c+b*l*f-o*m*f-p*l*y+o*u*y,M=g*u*c-h*m*c-g*l*f+s*m*f+h*l*y-s*u*y,T=h*b*c-g*p*c+g*o*f-s*b*f-h*o*y+s*p*y,P=g*p*l-h*b*l-g*o*u+s*b*u+h*o*m-s*p*m,L=t*v+i*M+r*T+a*P;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let O=1/L;return e[0]=v*O,e[1]=(b*u*a-p*m*a-b*r*f+i*m*f+p*r*y-i*u*y)*O,e[2]=(o*m*a-b*l*a+b*r*c-i*m*c-o*r*y+i*l*y)*O,e[3]=(p*l*a-o*u*a-p*r*c+i*u*c+o*r*f-i*l*f)*O,e[4]=M*O,e[5]=(h*m*a-g*u*a+g*r*f-t*m*f-h*r*y+t*u*y)*O,e[6]=(g*l*a-s*m*a-g*r*c+t*m*c+s*r*y-t*l*y)*O,e[7]=(s*u*a-h*l*a+h*r*c-t*u*c-s*r*f+t*l*f)*O,e[8]=T*O,e[9]=(g*p*a-h*b*a-g*i*f+t*b*f+h*i*y-t*p*y)*O,e[10]=(s*b*a-g*o*a+g*i*c-t*b*c-s*i*y+t*o*y)*O,e[11]=(h*o*a-s*p*a-h*i*c+t*p*c+s*i*f-t*o*f)*O,e[12]=P*O,e[13]=(h*b*r-g*p*r+g*i*u-t*b*u-h*i*m+t*p*m)*O,e[14]=(g*o*r-s*b*r-g*i*l+t*b*l+s*i*m-t*o*m)*O,e[15]=(s*p*r-h*o*r+h*i*l-t*p*l-s*i*u+t*o*u)*O,this}scale(e){let t=this.elements,i=e.x,r=e.y,a=e.z;return t[0]*=i,t[4]*=r,t[8]*=a,t[1]*=i,t[5]*=r,t[9]*=a,t[2]*=i,t[6]*=r,t[10]*=a,t[3]*=i,t[7]*=r,t[11]*=a,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),r=Math.sin(t),a=1-i,s=e.x,o=e.y,l=e.z,c=a*s,h=a*o;return this.set(c*s+i,c*o-r*l,c*l+r*o,0,c*o+r*l,h*o+i,h*l-r*s,0,c*l-r*o,h*l+r*s,a*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,a,s){return this.set(1,i,a,0,e,1,s,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){let r=this.elements,a=t._x,s=t._y,o=t._z,l=t._w,c=a+a,h=s+s,p=o+o,u=a*c,f=a*h,g=a*p,b=s*h,m=s*p,y=o*p,v=l*c,M=l*h,T=l*p,P=i.x,L=i.y,O=i.z;return r[0]=(1-(b+y))*P,r[1]=(f+T)*P,r[2]=(g-M)*P,r[3]=0,r[4]=(f-T)*L,r[5]=(1-(u+y))*L,r[6]=(m+v)*L,r[7]=0,r[8]=(g+M)*O,r[9]=(m-v)*O,r[10]=(1-(u+b))*O,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){let r=this.elements,a=Hr.set(r[0],r[1],r[2]).length(),s=Hr.set(r[4],r[5],r[6]).length(),o=Hr.set(r[8],r[9],r[10]).length();this.determinant()<0&&(a=-a),e.x=r[12],e.y=r[13],e.z=r[14],ni.copy(this);let l=1/a,c=1/s,h=1/o;return ni.elements[0]*=l,ni.elements[1]*=l,ni.elements[2]*=l,ni.elements[4]*=c,ni.elements[5]*=c,ni.elements[6]*=c,ni.elements[8]*=h,ni.elements[9]*=h,ni.elements[10]*=h,t.setFromRotationMatrix(ni),i.x=a,i.y=s,i.z=o,this}makePerspective(e,t,i,r,a,s,o=2e3){let l=this.elements,c=2*a/(t-e),h=2*a/(i-r),p=(t+e)/(t-e),u=(i+r)/(i-r),f,g;if(o===ha)f=-(s+a)/(s-a),g=-2*s*a/(s-a);else{if(o!==go)throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);f=-s/(s-a),g=-s*a/(s-a)}return l[0]=c,l[4]=0,l[8]=p,l[12]=0,l[1]=0,l[5]=h,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,r,a,s,o=2e3){let l=this.elements,c=1/(t-e),h=1/(i-r),p=1/(s-a),u=(t+e)*c,f=(i+r)*h,g,b;if(o===ha)g=(s+a)*p,b=-2*p;else{if(o!==go)throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);g=a*p,b=-1*p}return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-u,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=b,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},Hr=new D,ni=new bt,Mp=new D(0,0,0),bp=new D(1,1,1),ji=new D,Ds=new D,Fn=new D,md=new bt,gd=new kn,xo=class n{constructor(e=0,t=0,i=0,r=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let r=e.elements,a=r[0],s=r[4],o=r[8],l=r[1],c=r[5],h=r[9],p=r[2],u=r[6],f=r[10];switch(t){case"XYZ":this._y=Math.asin(dn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-s,a)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-dn(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-p,a),this._z=0);break;case"ZXY":this._x=Math.asin(dn(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-p,f),this._z=Math.atan2(-s,c)):(this._y=0,this._z=Math.atan2(l,a));break;case"ZYX":this._y=Math.asin(-dn(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,a)):(this._x=0,this._z=Math.atan2(-s,c));break;case"YZX":this._z=Math.asin(dn(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-p,a)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-dn(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,a)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return md.makeRotationFromQuaternion(e),this.setFromRotationMatrix(md,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return gd.setFromEuler(this),this.setFromQuaternion(gd,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};xo.DEFAULT_ORDER="XYZ";var So=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!=0}isEnabled(e){return(this.mask&(1<<e|0))!=0}},xp=0,vd=new D,kr=new kn,Li=new bt,Ns=new D,ka=new D,Sp=new D,Ep=new kn,yd=new D(1,0,0),_d=new D(0,1,0),Md=new D(0,0,1),Tp={type:"added"},wp={type:"removed"},jt=class n extends er{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:xp++}),this.uuid=_i(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new D,t=new xo,i=new kn,r=new D(1,1,1);t._onChange((function(){i.setFromEuler(t,!1)})),i._onChange((function(){t.setFromQuaternion(i,void 0,!1)})),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new bt},normalMatrix:{value:new wt}}),this.matrix=new bt,this.matrixWorld=new bt,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new So,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return kr.setFromAxisAngle(e,t),this.quaternion.multiply(kr),this}rotateOnWorldAxis(e,t){return kr.setFromAxisAngle(e,t),this.quaternion.premultiply(kr),this}rotateX(e){return this.rotateOnAxis(yd,e)}rotateY(e){return this.rotateOnAxis(_d,e)}rotateZ(e){return this.rotateOnAxis(Md,e)}translateOnAxis(e,t){return vd.copy(e).applyQuaternion(this.quaternion),this.position.add(vd.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(yd,e)}translateY(e){return this.translateOnAxis(_d,e)}translateZ(e){return this.translateOnAxis(Md,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Li.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Ns.copy(e):Ns.set(e,t,i);let r=this.parent;this.updateWorldMatrix(!0,!1),ka.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Li.lookAt(ka,Ns,this.up):Li.lookAt(Ns,ka,this.up),this.quaternion.setFromRotationMatrix(Li),r&&(Li.extractRotation(r.matrixWorld),kr.setFromRotationMatrix(Li),this.quaternion.premultiply(kr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.parent!==null&&e.parent.remove(e),e.parent=this,this.children.push(e),e.dispatchEvent(Tp)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(wp)),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Li.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Li.multiply(e.parent.matrixWorld)),e.applyMatrix4(Li),this.add(e),e.updateWorldMatrix(!1,!0),this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let r=this.children;for(let a=0,s=r.length;a<s;a++)r[a].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ka,e,Sp),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ka,Ep,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,r=t.length;i<r;i++){let a=t[i];a.matrixWorldAutoUpdate!==!0&&e!==!0||a.updateMatrixWorld(e)}}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.matrixWorldAutoUpdate===!0&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),t===!0){let r=this.children;for(let a=0,s=r.length;a<s;a++){let o=r[a];o.matrixWorldAutoUpdate===!0&&o.updateWorldMatrix(!1,!0)}}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let r={};function a(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.visibility=this._visibility,r.active=this._active,r.bounds=this._bounds.map((o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()}))),r.maxGeometryCount=this._maxGeometryCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.geometryCount=this._geometryCount,r.matricesTexture=this._matricesTexture.toJSON(e),this.boundingSphere!==null&&(r.boundingSphere={center:r.boundingSphere.center.toArray(),radius:r.boundingSphere.radius}),this.boundingBox!==null&&(r.boundingBox={min:r.boundingBox.min.toArray(),max:r.boundingBox.max.toArray()})),this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=a(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let p=l[c];a(e.shapes,p)}else a(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(a(e.materials,this.material[l]));r.material=o}else r.material=a(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];r.animations.push(a(e.animations,l))}}if(t){let o=s(e.geometries),l=s(e.materials),c=s(e.textures),h=s(e.images),p=s(e.shapes),u=s(e.skeletons),f=s(e.animations),g=s(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),p.length>0&&(i.shapes=p),u.length>0&&(i.skeletons=u),f.length>0&&(i.animations=f),g.length>0&&(i.nodes=g)}return i.object=r,i;function s(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let r=e.children[i];this.add(r.clone())}return this}};jt.DEFAULT_UP=new D(0,1,0),jt.DEFAULT_MATRIX_AUTO_UPDATE=!0,jt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ii=new D,Ii=new D,Ll=new D,Ui=new D,Gr=new D,Vr=new D,bd=new D,Il=new D,Ul=new D,Dl=new D,Os=!1,Ji=class n{constructor(e=new D,t=new D,i=new D){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),ii.subVectors(e,t),r.cross(ii);let a=r.lengthSq();return a>0?r.multiplyScalar(1/Math.sqrt(a)):r.set(0,0,0)}static getBarycoord(e,t,i,r,a){ii.subVectors(r,t),Ii.subVectors(i,t),Ll.subVectors(e,t);let s=ii.dot(ii),o=ii.dot(Ii),l=ii.dot(Ll),c=Ii.dot(Ii),h=Ii.dot(Ll),p=s*c-o*o;if(p===0)return a.set(0,0,0),null;let u=1/p,f=(c*l-o*h)*u,g=(s*h-o*l)*u;return a.set(1-f-g,g,f)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,Ui)!==null&&Ui.x>=0&&Ui.y>=0&&Ui.x+Ui.y<=1}static getUV(e,t,i,r,a,s,o,l){return Os===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),Os=!0),this.getInterpolation(e,t,i,r,a,s,o,l)}static getInterpolation(e,t,i,r,a,s,o,l){return this.getBarycoord(e,t,i,r,Ui)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(a,Ui.x),l.addScaledVector(s,Ui.y),l.addScaledVector(o,Ui.z),l)}static isFrontFacing(e,t,i,r){return ii.subVectors(i,t),Ii.subVectors(e,t),ii.cross(Ii).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ii.subVectors(this.c,this.b),Ii.subVectors(this.a,this.b),.5*ii.cross(Ii).length()}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getUV(e,t,i,r,a){return Os===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),Os=!0),n.getInterpolation(e,this.a,this.b,this.c,t,i,r,a)}getInterpolation(e,t,i,r,a){return n.getInterpolation(e,this.a,this.b,this.c,t,i,r,a)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,r=this.b,a=this.c,s,o;Gr.subVectors(r,i),Vr.subVectors(a,i),Il.subVectors(e,i);let l=Gr.dot(Il),c=Vr.dot(Il);if(l<=0&&c<=0)return t.copy(i);Ul.subVectors(e,r);let h=Gr.dot(Ul),p=Vr.dot(Ul);if(h>=0&&p<=h)return t.copy(r);let u=l*p-h*c;if(u<=0&&l>=0&&h<=0)return s=l/(l-h),t.copy(i).addScaledVector(Gr,s);Dl.subVectors(e,a);let f=Gr.dot(Dl),g=Vr.dot(Dl);if(g>=0&&f<=g)return t.copy(a);let b=f*c-l*g;if(b<=0&&c>=0&&g<=0)return o=c/(c-g),t.copy(i).addScaledVector(Vr,o);let m=h*g-f*p;if(m<=0&&p-h>=0&&f-g>=0)return bd.subVectors(a,r),o=(p-h)/(p-h+(f-g)),t.copy(r).addScaledVector(bd,o);let y=1/(m+b+u);return s=b*y,o=u*y,t.copy(i).addScaledVector(Gr,s).addScaledVector(Vr,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Ru={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Yi={h:0,s:0,l:0},Bs={h:0,s:0,l:0};function Nl(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+6*(e-n)*t:t<.5?e:t<2/3?n+6*(e-n)*(2/3-t):n}var qe=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Vt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(255&e)/255,Ft.toWorkingColorSpace(this,t),this}setRGB(e,t,i,r=Ft.workingColorSpace){return this.r=e,this.g=t,this.b=i,Ft.toWorkingColorSpace(this,r),this}setHSL(e,t,i,r=Ft.workingColorSpace){if(e=sc(e,1),t=dn(t,0,1),i=dn(i,0,1),t===0)this.r=this.g=this.b=i;else{let a=i<=.5?i*(1+t):i+t-i*t,s=2*i-a;this.r=Nl(s,a,e+1/3),this.g=Nl(s,a,e),this.b=Nl(s,a,e-1/3)}return Ft.toWorkingColorSpace(this,r),this}setStyle(e,t=Vt){function i(a){a!==void 0&&parseFloat(a)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let a,s=r[1],o=r[2];switch(s){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,t);if(a=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(a[4]),this.setRGB(Math.min(100,parseInt(a[1],10))/100,Math.min(100,parseInt(a[2],10))/100,Math.min(100,parseInt(a[3],10))/100,t);break;case"hsl":case"hsla":if(a=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let a=r[1],s=a.length;if(s===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,t);if(s===6)return this.setHex(parseInt(a,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Vt){let i=Ru[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ra(e.r),this.g=ra(e.g),this.b=ra(e.b),this}copyLinearToSRGB(e){return this.r=Sl(e.r),this.g=Sl(e.g),this.b=Sl(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Vt){return Ft.fromWorkingColorSpace(_n.copy(this),e),65536*Math.round(dn(255*_n.r,0,255))+256*Math.round(dn(255*_n.g,0,255))+Math.round(dn(255*_n.b,0,255))}getHexString(e=Vt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ft.workingColorSpace){Ft.fromWorkingColorSpace(_n.copy(this),t);let i=_n.r,r=_n.g,a=_n.b,s=Math.max(i,r,a),o=Math.min(i,r,a),l,c,h=(o+s)/2;if(o===s)l=0,c=0;else{let p=s-o;switch(c=h<=.5?p/(s+o):p/(2-s-o),s){case i:l=(r-a)/p+(r<a?6:0);break;case r:l=(a-i)/p+2;break;case a:l=(i-r)/p+4}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=Ft.workingColorSpace){return Ft.fromWorkingColorSpace(_n.copy(this),t),e.r=_n.r,e.g=_n.g,e.b=_n.b,e}getStyle(e=Vt){Ft.fromWorkingColorSpace(_n.copy(this),e);let t=_n.r,i=_n.g,r=_n.b;return e!==Vt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(255*t)},${Math.round(255*i)},${Math.round(255*r)})`}offsetHSL(e,t,i){return this.getHSL(Yi),this.setHSL(Yi.h+e,Yi.s+t,Yi.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Yi),e.getHSL(Bs);let i=Ja(Yi.h,Bs.h,t),r=Ja(Yi.s,Bs.s,t),a=Ja(Yi.l,Bs.l,t);return this.setHSL(i,r,a),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,r=this.b,a=e.elements;return this.r=a[0]*t+a[3]*i+a[6]*r,this.g=a[1]*t+a[4]*i+a[7]*r,this.b=a[2]*t+a[5]*i+a[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},_n=new qe;qe.NAMES=Ru;var Ap=0,Mi=class extends er{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ap++}),this.uuid=_i(),this.name="",this.type="Material",this.blending=1,this.side=$i,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=$l,this.blendDst=ec,this.blendEquation=pr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new qe(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Nr,this.stencilZFail=Nr,this.stencilZPass=Nr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r!==void 0?r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i:console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`)}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};function r(a){let s=[];for(let o in a){let l=a[o];delete l.metadata,s.push(l)}return s}if(i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==1&&(i.blending=this.blending),this.side!==$i&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==$l&&(i.blendSrc=this.blendSrc),this.blendDst!==ec&&(i.blendDst=this.blendDst),this.blendEquation!==pr&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==3&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==519&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Nr&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Nr&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Nr&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData),t){let a=r(e.textures),s=r(e.images);a.length>0&&(i.textures=a),s.length>0&&(i.images=s)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let r=t.length;i=new Array(r);for(let a=0;a!==r;++a)i[a]=t[a].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Qt=class extends Mi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new qe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=vu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},i0=Rp();function Rp(){let n=new ArrayBuffer(4),e=new Float32Array(n),t=new Uint32Array(n),i=new Uint32Array(512),r=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(i[l]=0,i[256|l]=32768,r[l]=24,r[256|l]=24):c<-14?(i[l]=1024>>-c-14,i[256|l]=1024>>-c-14|32768,r[l]=-c-1,r[256|l]=-c-1):c<=15?(i[l]=c+15<<10,i[256|l]=c+15<<10|32768,r[l]=13,r[256|l]=13):c<128?(i[l]=31744,i[256|l]=64512,r[l]=24,r[256|l]=24):(i[l]=31744,i[256|l]=64512,r[l]=13,r[256|l]=13)}let a=new Uint32Array(2048),s=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;(8388608&c)==0;)c<<=1,h-=8388608;c&=-8388609,h+=947912704,a[l]=c|h}for(let l=1024;l<2048;++l)a[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)s[l]=l<<23;s[31]=1199570944,s[32]=2147483648;for(let l=33;l<63;++l)s[l]=2147483648+(l-32<<23);s[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:e,uint32View:t,baseTable:i,shiftTable:r,mantissaTable:a,exponentTable:s,offsetTable:o}}var $t=new D,Fs=new Ee,xt=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=rc,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=Zi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return console.warn("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,a=this.itemSize;r<a;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Fs.fromBufferAttribute(this,t),Fs.applyMatrix3(e),this.setXY(t,Fs.x,Fs.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)$t.fromBufferAttribute(this,t),$t.applyMatrix3(e),this.setXYZ(t,$t.x,$t.y,$t.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)$t.fromBufferAttribute(this,t),$t.applyMatrix4(e),this.setXYZ(t,$t.x,$t.y,$t.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)$t.fromBufferAttribute(this,t),$t.applyNormalMatrix(e),this.setXYZ(t,$t.x,$t.y,$t.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)$t.fromBufferAttribute(this,t),$t.transformDirection(e),this.setXYZ(t,$t.x,$t.y,$t.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=yi(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Bt(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=yi(t,this.array)),t}setX(e,t){return this.normalized&&(t=Bt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=yi(t,this.array)),t}setY(e,t){return this.normalized&&(t=Bt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=yi(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Bt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=yi(t,this.array)),t}setW(e,t){return this.normalized&&(t=Bt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=Bt(t,this.array),i=Bt(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=Bt(t,this.array),i=Bt(i,this.array),r=Bt(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,a){return e*=this.itemSize,this.normalized&&(t=Bt(t,this.array),i=Bt(i,this.array),r=Bt(r,this.array),a=Bt(a,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=a,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==rc&&(e.usage=this.usage),e}};var Eo=class extends xt{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var To=class extends xt{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var $e=class extends xt{constructor(e,t,i){super(new Float32Array(e),t,i)}};var Cp=0,jn=new bt,Ol=new jt,Wr=new D,zn=new si,Ga=new si,hn=new D,St=class n extends er{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Cp++}),this.uuid=_i(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Au(e)?To:Eo)(e,1):this.index=e,this}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let a=new wt().getNormalMatrix(e);i.applyNormalMatrix(a),i.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return jn.makeRotationFromQuaternion(e),this.applyMatrix4(jn),this}rotateX(e){return jn.makeRotationX(e),this.applyMatrix4(jn),this}rotateY(e){return jn.makeRotationY(e),this.applyMatrix4(jn),this}rotateZ(e){return jn.makeRotationZ(e),this.applyMatrix4(jn),this}translate(e,t,i){return jn.makeTranslation(e,t,i),this.applyMatrix4(jn),this}scale(e,t,i){return jn.makeScale(e,t,i),this.applyMatrix4(jn),this}lookAt(e){return Ol.lookAt(e),Ol.updateMatrix(),this.applyMatrix4(Ol.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Wr).negate(),this.translate(Wr.x,Wr.y,Wr.z),this}setFromPoints(e){let t=[];for(let i=0,r=e.length;i<r;i++){let a=e[i];t.push(a.x,a.y,a.z||0)}return this.setAttribute("position",new $e(t,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new si);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),void this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){let a=t[i];zn.setFromBufferAttribute(a),this.morphTargetsRelative?(hn.addVectors(this.boundingBox.min,zn.min),this.boundingBox.expandByPoint(hn),hn.addVectors(this.boundingBox.max,zn.max),this.boundingBox.expandByPoint(hn)):(this.boundingBox.expandByPoint(zn.min),this.boundingBox.expandByPoint(zn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new oi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),void this.boundingSphere.set(new D,1/0);if(e){let i=this.boundingSphere.center;if(zn.setFromBufferAttribute(e),t)for(let a=0,s=t.length;a<s;a++){let o=t[a];Ga.setFromBufferAttribute(o),this.morphTargetsRelative?(hn.addVectors(zn.min,Ga.min),zn.expandByPoint(hn),hn.addVectors(zn.max,Ga.max),zn.expandByPoint(hn)):(zn.expandByPoint(Ga.min),zn.expandByPoint(Ga.max))}zn.getCenter(i);let r=0;for(let a=0,s=e.count;a<s;a++)hn.fromBufferAttribute(e,a),r=Math.max(r,i.distanceToSquared(hn));if(t)for(let a=0,s=t.length;a<s;a++){let o=t[a],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)hn.fromBufferAttribute(o,c),l&&(Wr.fromBufferAttribute(e,c),hn.add(Wr)),r=Math.max(r,i.distanceToSquared(hn))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0)return void console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");let i=e.array,r=t.position.array,a=t.normal.array,s=t.uv.array,o=r.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new xt(new Float32Array(4*o),4));let l=this.getAttribute("tangent").array,c=[],h=[];for(let q=0;q<o;q++)c[q]=new D,h[q]=new D;let p=new D,u=new D,f=new D,g=new Ee,b=new Ee,m=new Ee,y=new D,v=new D;function M(q,ie,k){p.fromArray(r,3*q),u.fromArray(r,3*ie),f.fromArray(r,3*k),g.fromArray(s,2*q),b.fromArray(s,2*ie),m.fromArray(s,2*k),u.sub(p),f.sub(p),b.sub(g),m.sub(g);let ee=1/(b.x*m.y-m.x*b.y);isFinite(ee)&&(y.copy(u).multiplyScalar(m.y).addScaledVector(f,-b.y).multiplyScalar(ee),v.copy(f).multiplyScalar(b.x).addScaledVector(u,-m.x).multiplyScalar(ee),c[q].add(y),c[ie].add(y),c[k].add(y),h[q].add(v),h[ie].add(v),h[k].add(v))}let T=this.groups;T.length===0&&(T=[{start:0,count:i.length}]);for(let q=0,ie=T.length;q<ie;++q){let k=T[q],ee=k.start;for(let ae=ee,_e=ee+k.count;ae<_e;ae+=3)M(i[ae+0],i[ae+1],i[ae+2])}let P=new D,L=new D,O=new D,X=new D;function H(q){O.fromArray(a,3*q),X.copy(O);let ie=c[q];P.copy(ie),P.sub(O.multiplyScalar(O.dot(ie))).normalize(),L.crossVectors(X,ie);let k=L.dot(h[q])<0?-1:1;l[4*q]=P.x,l[4*q+1]=P.y,l[4*q+2]=P.z,l[4*q+3]=k}for(let q=0,ie=T.length;q<ie;++q){let k=T[q],ee=k.start;for(let ae=ee,_e=ee+k.count;ae<_e;ae+=3)H(i[ae+0]),H(i[ae+1]),H(i[ae+2])}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new xt(new Float32Array(3*t.count),3),this.setAttribute("normal",i);else for(let u=0,f=i.count;u<f;u++)i.setXYZ(u,0,0,0);let r=new D,a=new D,s=new D,o=new D,l=new D,c=new D,h=new D,p=new D;if(e)for(let u=0,f=e.count;u<f;u+=3){let g=e.getX(u+0),b=e.getX(u+1),m=e.getX(u+2);r.fromBufferAttribute(t,g),a.fromBufferAttribute(t,b),s.fromBufferAttribute(t,m),h.subVectors(s,a),p.subVectors(r,a),h.cross(p),o.fromBufferAttribute(i,g),l.fromBufferAttribute(i,b),c.fromBufferAttribute(i,m),o.add(h),l.add(h),c.add(h),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(b,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,f=t.count;u<f;u+=3)r.fromBufferAttribute(t,u+0),a.fromBufferAttribute(t,u+1),s.fromBufferAttribute(t,u+2),h.subVectors(s,a),p.subVectors(r,a),h.cross(p),i.setXYZ(u+0,h.x,h.y,h.z),i.setXYZ(u+1,h.x,h.y,h.z),i.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)hn.fromBufferAttribute(e,t),hn.normalize(),e.setXYZ(t,hn.x,hn.y,hn.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,p=o.normalized,u=new c.constructor(l.length*h),f=0,g=0;for(let b=0,m=l.length;b<m;b++){f=o.isInterleavedBufferAttribute?l[b]*o.data.stride+o.offset:l[b]*h;for(let y=0;y<h;y++)u[g++]=c[f++]}return new xt(u,h,p)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,r=this.attributes;for(let o in r){let l=e(r[o],i);t.setAttribute(o,l)}let a=this.morphAttributes;for(let o in a){let l=[],c=a[o];for(let h=0,p=c.length;h<p;h++){let u=e(c[h],i);l.push(u)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let s=this.groups;for(let o=0,l=s.length;o<l;o++){let c=s[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let r={},a=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let p=0,u=c.length;p<u;p++){let f=c[p];h.push(f.toJSON(e.data))}h.length>0&&(r[l]=h,a=!0)}a&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let s=this.groups;s.length>0&&(e.data.groups=JSON.parse(JSON.stringify(s)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone(t));let r=e.attributes;for(let c in r){let h=r[c];this.setAttribute(c,h.clone(t))}let a=e.morphAttributes;for(let c in a){let h=[],p=a[c];for(let u=0,f=p.length;u<f;u++)h.push(p[u].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let s=e.groups;for(let c=0,h=s.length;c<h;c++){let p=s[c];this.addGroup(p.start,p.count,p.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},xd=new bt,hr=new ua,zs=new oi,Sd=new D,Xr=new D,jr=new D,Yr=new D,Bl=new D,Hs=new D,ks=new Ee,Gs=new Ee,Vs=new Ee,Ed=new D,Td=new D,wd=new D,Ws=new D,Xs=new D,st=class extends jt{constructor(e=new St,t=new Qt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let i=e[t[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let s=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[s]=r}}}}getVertexPosition(e,t){let i=this.geometry,r=i.attributes.position,a=i.morphAttributes.position,s=i.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(a&&o){Hs.set(0,0,0);for(let l=0,c=a.length;l<c;l++){let h=o[l],p=a[l];h!==0&&(Bl.fromBufferAttribute(p,e),s?Hs.addScaledVector(Bl,h):Hs.addScaledVector(Bl.sub(t),h))}t.add(Hs)}return t}raycast(e,t){let i=this.geometry,r=this.material,a=this.matrixWorld;if(r!==void 0){if(i.boundingSphere===null&&i.computeBoundingSphere(),zs.copy(i.boundingSphere),zs.applyMatrix4(a),hr.copy(e.ray).recast(e.near),zs.containsPoint(hr.origin)===!1&&(hr.intersectSphere(zs,Sd)===null||hr.origin.distanceToSquared(Sd)>(e.far-e.near)**2))return;xd.copy(a).invert(),hr.copy(e.ray).applyMatrix4(xd),i.boundingBox!==null&&hr.intersectsBox(i.boundingBox)===!1||this._computeIntersections(e,t,hr)}}_computeIntersections(e,t,i){let r,a=this.geometry,s=this.material,o=a.index,l=a.attributes.position,c=a.attributes.uv,h=a.attributes.uv1,p=a.attributes.normal,u=a.groups,f=a.drawRange;if(o!==null)if(Array.isArray(s))for(let g=0,b=u.length;g<b;g++){let m=u[g],y=s[m.materialIndex];for(let v=Math.max(m.start,f.start),M=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));v<M;v+=3)r=js(this,y,e,i,c,h,p,o.getX(v),o.getX(v+1),o.getX(v+2)),r&&(r.faceIndex=Math.floor(v/3),r.face.materialIndex=m.materialIndex,t.push(r))}else for(let g=Math.max(0,f.start),b=Math.min(o.count,f.start+f.count);g<b;g+=3)r=js(this,s,e,i,c,h,p,o.getX(g),o.getX(g+1),o.getX(g+2)),r&&(r.faceIndex=Math.floor(g/3),t.push(r));else if(l!==void 0)if(Array.isArray(s))for(let g=0,b=u.length;g<b;g++){let m=u[g],y=s[m.materialIndex];for(let v=Math.max(m.start,f.start),M=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));v<M;v+=3)r=js(this,y,e,i,c,h,p,v,v+1,v+2),r&&(r.faceIndex=Math.floor(v/3),r.face.materialIndex=m.materialIndex,t.push(r))}else for(let g=Math.max(0,f.start),b=Math.min(l.count,f.start+f.count);g<b;g+=3)r=js(this,s,e,i,c,h,p,g,g+1,g+2),r&&(r.faceIndex=Math.floor(g/3),t.push(r))}};function js(n,e,t,i,r,a,s,o,l,c){n.getVertexPosition(o,Xr),n.getVertexPosition(l,jr),n.getVertexPosition(c,Yr);let h=(function(p,u,f,g,b,m,y,v){let M;if(M=u.side===Mn?g.intersectTriangle(y,m,b,!0,v):g.intersectTriangle(b,m,y,u.side===$i,v),M===null)return null;Xs.copy(v),Xs.applyMatrix4(p.matrixWorld);let T=f.ray.origin.distanceTo(Xs);return T<f.near||T>f.far?null:{distance:T,point:Xs.clone(),object:p}})(n,e,t,i,Xr,jr,Yr,Ws);if(h){r&&(ks.fromBufferAttribute(r,o),Gs.fromBufferAttribute(r,l),Vs.fromBufferAttribute(r,c),h.uv=Ji.getInterpolation(Ws,Xr,jr,Yr,ks,Gs,Vs,new Ee)),a&&(ks.fromBufferAttribute(a,o),Gs.fromBufferAttribute(a,l),Vs.fromBufferAttribute(a,c),h.uv1=Ji.getInterpolation(Ws,Xr,jr,Yr,ks,Gs,Vs,new Ee),h.uv2=h.uv1),s&&(Ed.fromBufferAttribute(s,o),Td.fromBufferAttribute(s,l),wd.fromBufferAttribute(s,c),h.normal=Ji.getInterpolation(Ws,Xr,jr,Yr,Ed,Td,wd,new D),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let p={a:o,b:l,c,normal:new D,materialIndex:0};Ji.getNormal(Xr,jr,Yr,p.normal),h.face=p}return h}var Gn=class n extends St{constructor(e=1,t=1,i=1,r=1,a=1,s=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:a,depthSegments:s};let o=this;r=Math.floor(r),a=Math.floor(a),s=Math.floor(s);let l=[],c=[],h=[],p=[],u=0,f=0;function g(b,m,y,v,M,T,P,L,O,X,H){let q=T/O,ie=P/X,k=T/2,ee=P/2,ae=L/2,_e=O+1,Ce=X+1,ue=0,le=0,me=new D;for(let te=0;te<Ce;te++){let he=te*ie-ee;for(let pe=0;pe<_e;pe++){let C=pe*q-k;me[b]=C*v,me[m]=he*M,me[y]=ae,c.push(me.x,me.y,me.z),me[b]=0,me[m]=0,me[y]=L>0?1:-1,h.push(me.x,me.y,me.z),p.push(pe/O),p.push(1-te/X),ue+=1}}for(let te=0;te<X;te++)for(let he=0;he<O;he++){let pe=u+he+_e*te,C=u+he+_e*(te+1),R=u+(he+1)+_e*(te+1),W=u+(he+1)+_e*te;l.push(pe,C,W),l.push(C,R,W),le+=6}o.addGroup(f,le,H),f+=le,u+=ue}g("z","y","x",-1,-1,i,t,e,s,a,0),g("z","y","x",1,-1,i,t,-e,s,a,1),g("x","z","y",1,1,e,i,t,r,s,2),g("x","z","y",1,-1,e,i,-t,r,s,3),g("x","y","z",1,-1,e,t,i,r,a,4),g("x","y","z",-1,-1,e,t,-i,r,a,5),this.setIndex(l),this.setAttribute("position",new $e(c,3)),this.setAttribute("normal",new $e(h,3)),this.setAttribute("uv",new $e(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function pa(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let r=n[t][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone():Array.isArray(r)?e[t][i]=r.slice():e[t][i]=r}}return e}function wn(n){let e={};for(let t=0;t<n.length;t++){let i=pa(n[t]);for(let r in i)e[r]=i[r]}return e}function Cu(n){return n.getRenderTarget()===null?n.outputColorSpace:Ft.workingColorSpace}var Ta={clone:pa,merge:wn},en=class extends Mi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,this.fragmentShader=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=pa(e.uniforms),this.uniformsGroups=(function(t){let i=[];for(let r=0;r<t.length;r++)i.push(t[r].clone());return i})(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let a=this.uniforms[r].value;a&&a.isTexture?t.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[r]={type:"m4",value:a.toArray()}:t.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},is=class extends jt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new bt,this.projectionMatrix=new bt,this.projectionMatrixInverse=new bt,this.coordinateSystem=ha}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},mn=class extends is{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=2*da*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(.5*ia*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return 2*da*Math.atan(Math.tan(.5*ia*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(e,t,i,r,a,s){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=a,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(.5*ia*this.fov)/this.zoom,i=2*t,r=this.aspect*i,a=-.5*r,s=this.view;if(this.view!==null&&this.view.enabled){let l=s.fullWidth,c=s.fullHeight;a+=s.offsetX*r/l,t-=s.offsetY*i/c,r*=s.width/l,i*=s.height/c}let o=this.filmOffset;o!==0&&(a+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+r,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},qr=-90,hc=class extends jt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new mn(qr,1,e,t);r.layers=this.layers,this.add(r);let a=new mn(qr,1,e,t);a.layers=this.layers,this.add(a);let s=new mn(qr,1,e,t);s.layers=this.layers,this.add(s);let o=new mn(qr,1,e,t);o.layers=this.layers,this.add(o);let l=new mn(qr,1,e,t);l.layers=this.layers,this.add(l);let c=new mn(qr,1,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,r,a,s,o,l]=t;for(let c of t)this.remove(c);if(e===ha)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),s.up.set(0,0,1),s.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else{if(e!==go)throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),s.up.set(0,0,-1),s.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1)}for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[a,s,o,l,c,h]=this.children,p=e.getRenderTarget(),u=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let b=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,r),e.render(t,a),e.setRenderTarget(i,1,r),e.render(t,s),e.setRenderTarget(i,2,r),e.render(t,o),e.setRenderTarget(i,3,r),e.render(t,l),e.setRenderTarget(i,4,r),e.render(t,c),i.texture.generateMipmaps=b,e.setRenderTarget(i,5,r),e.render(t,h),e.setRenderTarget(p,u,f),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},wo=class extends In{constructor(e,t,i,r,a,s,o,l,c,h){super(e=e!==void 0?e:[],t=t!==void 0?t:sa,i,r,a,s,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},dc=class extends Rn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];t.encoding!==void 0&&(Ka("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),t.colorSpace=t.encoding===_r?Vt:vi),this.texture=new wo(r,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0&&t.generateMipmaps,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Hn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Gn(5,5,5),a=new en({name:"CubemapFromEquirect",uniforms:pa(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Mn,blending:0});a.uniforms.tEquirect.value=t;let s=new st(r,a),o=t.minFilter;return t.minFilter===la&&(t.minFilter=Hn),new hc(1,10,this).update(e,s),t.minFilter=o,s.geometry.dispose(),s.material.dispose(),this}clear(e,t,i,r){let a=e.getRenderTarget();for(let s=0;s<6;s++)e.setRenderTarget(this,s),e.clear(t,i,r);e.setRenderTarget(a)}},Fl=new D,Pp=new D,Lp=new wt,Ni=class{constructor(e=new D(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let r=Fl.subVectors(i,t).cross(Pp.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(Fl),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return a<0||a>1?null:t.copy(e.start).addScaledVector(i,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||Lp.getNormalMatrix(e),r=this.coplanarPoint(Fl).applyMatrix4(e),a=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(a),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},dr=new oi,Ys=new D,fa=class{constructor(e=new Ni,t=new Ni,i=new Ni,r=new Ni,a=new Ni,s=new Ni){this.planes=[e,t,i,r,a,s]}set(e,t,i,r,a,s){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(r),o[4].copy(a),o[5].copy(s),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=2e3){let i=this.planes,r=e.elements,a=r[0],s=r[1],o=r[2],l=r[3],c=r[4],h=r[5],p=r[6],u=r[7],f=r[8],g=r[9],b=r[10],m=r[11],y=r[12],v=r[13],M=r[14],T=r[15];if(i[0].setComponents(l-a,u-c,m-f,T-y).normalize(),i[1].setComponents(l+a,u+c,m+f,T+y).normalize(),i[2].setComponents(l+s,u+h,m+g,T+v).normalize(),i[3].setComponents(l-s,u-h,m-g,T-v).normalize(),i[4].setComponents(l-o,u-p,m-b,T-M).normalize(),t===ha)i[5].setComponents(l+o,u+p,m+b,T+M).normalize();else{if(t!==go)throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);i[5].setComponents(o,p,b,M).normalize()}return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),dr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),dr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(dr)}intersectsSprite(e){return dr.center.set(0,0,0),dr.radius=.7071067811865476,dr.applyMatrix4(e.matrixWorld),this.intersectsSphere(dr)}intersectsSphere(e){let t=this.planes,i=e.center,r=-e.radius;for(let a=0;a<6;a++)if(t[a].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let r=t[i];if(Ys.x=r.normal.x>0?e.max.x:e.min.x,Ys.y=r.normal.y>0?e.max.y:e.min.y,Ys.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Ys)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Pu(){let n=null,e=!1,t=null,i=null;function r(a,s){t(a,s),i=n.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(a){t=a},setContext:function(a){n=a}}}function Ip(n,e){let t=e.isWebGL2,i=new WeakMap;return{get:function(r){return r.isInterleavedBufferAttribute&&(r=r.data),i.get(r)},remove:function(r){r.isInterleavedBufferAttribute&&(r=r.data);let a=i.get(r);a&&(n.deleteBuffer(a.buffer),i.delete(r))},update:function(r,a){if(r.isGLBufferAttribute){let o=i.get(r);return void((!o||o.version<r.version)&&i.set(r,{buffer:r.buffer,type:r.type,bytesPerElement:r.elementSize,version:r.version}))}r.isInterleavedBufferAttribute&&(r=r.data);let s=i.get(r);if(s===void 0)i.set(r,(function(o,l){let c=o.array,h=o.usage,p=c.byteLength,u=n.createBuffer(),f;if(n.bindBuffer(l,u),n.bufferData(l,c,h),o.onUploadCallback(),c instanceof Float32Array)f=n.FLOAT;else if(c instanceof Uint16Array)if(o.isFloat16BufferAttribute){if(!t)throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");f=n.HALF_FLOAT}else f=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=n.SHORT;else if(c instanceof Uint32Array)f=n.UNSIGNED_INT;else if(c instanceof Int32Array)f=n.INT;else if(c instanceof Int8Array)f=n.BYTE;else if(c instanceof Uint8Array)f=n.UNSIGNED_BYTE;else{if(!(c instanceof Uint8ClampedArray))throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);f=n.UNSIGNED_BYTE}return{buffer:u,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:p}})(r,a));else if(s.version<r.version){if(s.size!==r.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");(function(o,l,c){let h=l.array,p=l._updateRange,u=l.updateRanges;if(n.bindBuffer(c,o),p.count===-1&&u.length===0&&n.bufferSubData(c,0,h),u.length!==0){for(let f=0,g=u.length;f<g;f++){let b=u[f];t?n.bufferSubData(c,b.start*h.BYTES_PER_ELEMENT,h,b.start,b.count):n.bufferSubData(c,b.start*h.BYTES_PER_ELEMENT,h.subarray(b.start,b.start+b.count))}l.clearUpdateRanges()}p.count!==-1&&(t?n.bufferSubData(c,p.offset*h.BYTES_PER_ELEMENT,h,p.offset,p.count):n.bufferSubData(c,p.offset*h.BYTES_PER_ELEMENT,h.subarray(p.offset,p.offset+p.count)),p.count=-1),l.onUploadCallback()})(s.buffer,r,a),s.version=r.version}}}}var Yn=class n extends St{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};let a=e/2,s=t/2,o=Math.floor(i),l=Math.floor(r),c=o+1,h=l+1,p=e/o,u=t/l,f=[],g=[],b=[],m=[];for(let y=0;y<h;y++){let v=y*u-s;for(let M=0;M<c;M++){let T=M*p-a;g.push(T,-v,0),b.push(0,0,1),m.push(M/o),m.push(1-y/l)}}for(let y=0;y<l;y++)for(let v=0;v<o;v++){let M=v+c*y,T=v+c*(y+1),P=v+1+c*(y+1),L=v+1+c*y;f.push(M,T,L),f.push(T,P,L)}this.setIndex(f),this.setAttribute("position",new $e(g,3)),this.setAttribute("normal",new $e(b,3)),this.setAttribute("uv",new $e(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},pt={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
}`},Oe={common:{diffuse:{value:new qe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new wt},alphaMap:{value:null},alphaMapTransform:{value:new wt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new wt}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new wt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new wt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new wt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new wt},normalScale:{value:new Ee(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new wt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new wt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new wt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new wt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new qe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new qe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new wt},alphaTest:{value:0},uvTransform:{value:new wt}},sprite:{diffuse:{value:new qe(16777215)},opacity:{value:1},center:{value:new Ee(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new wt},alphaMap:{value:null},alphaMapTransform:{value:new wt},alphaTest:{value:0}}},mi={basic:{uniforms:wn([Oe.common,Oe.specularmap,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.fog]),vertexShader:pt.meshbasic_vert,fragmentShader:pt.meshbasic_frag},lambert:{uniforms:wn([Oe.common,Oe.specularmap,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.fog,Oe.lights,{emissive:{value:new qe(0)}}]),vertexShader:pt.meshlambert_vert,fragmentShader:pt.meshlambert_frag},phong:{uniforms:wn([Oe.common,Oe.specularmap,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.fog,Oe.lights,{emissive:{value:new qe(0)},specular:{value:new qe(1118481)},shininess:{value:30}}]),vertexShader:pt.meshphong_vert,fragmentShader:pt.meshphong_frag},standard:{uniforms:wn([Oe.common,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.roughnessmap,Oe.metalnessmap,Oe.fog,Oe.lights,{emissive:{value:new qe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:pt.meshphysical_vert,fragmentShader:pt.meshphysical_frag},toon:{uniforms:wn([Oe.common,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.gradientmap,Oe.fog,Oe.lights,{emissive:{value:new qe(0)}}]),vertexShader:pt.meshtoon_vert,fragmentShader:pt.meshtoon_frag},matcap:{uniforms:wn([Oe.common,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.fog,{matcap:{value:null}}]),vertexShader:pt.meshmatcap_vert,fragmentShader:pt.meshmatcap_frag},points:{uniforms:wn([Oe.points,Oe.fog]),vertexShader:pt.points_vert,fragmentShader:pt.points_frag},dashed:{uniforms:wn([Oe.common,Oe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:pt.linedashed_vert,fragmentShader:pt.linedashed_frag},depth:{uniforms:wn([Oe.common,Oe.displacementmap]),vertexShader:pt.depth_vert,fragmentShader:pt.depth_frag},normal:{uniforms:wn([Oe.common,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,{opacity:{value:1}}]),vertexShader:pt.meshnormal_vert,fragmentShader:pt.meshnormal_frag},sprite:{uniforms:wn([Oe.sprite,Oe.fog]),vertexShader:pt.sprite_vert,fragmentShader:pt.sprite_frag},background:{uniforms:{uvTransform:{value:new wt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:pt.background_vert,fragmentShader:pt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:pt.backgroundCube_vert,fragmentShader:pt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:pt.cube_vert,fragmentShader:pt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:pt.equirect_vert,fragmentShader:pt.equirect_frag},distanceRGBA:{uniforms:wn([Oe.common,Oe.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:pt.distanceRGBA_vert,fragmentShader:pt.distanceRGBA_frag},shadow:{uniforms:wn([Oe.lights,Oe.fog,{color:{value:new qe(0)},opacity:{value:1}}]),vertexShader:pt.shadow_vert,fragmentShader:pt.shadow_frag}};mi.physical={uniforms:wn([mi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new wt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new wt},clearcoatNormalScale:{value:new Ee(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new wt},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new wt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new wt},sheen:{value:0},sheenColor:{value:new qe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new wt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new wt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new wt},transmissionSamplerSize:{value:new Ee},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new wt},attenuationDistance:{value:0},attenuationColor:{value:new qe(0)},specularColor:{value:new qe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new wt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new wt},anisotropyVector:{value:new Ee},anisotropyMap:{value:null},anisotropyMapTransform:{value:new wt}}]),vertexShader:pt.meshphysical_vert,fragmentShader:pt.meshphysical_frag};var qs={r:0,b:0,g:0};function Up(n,e,t,i,r,a,s){let o=new qe(0),l,c,h=a===!0?0:1,p=null,u=0,f=null;function g(b,m){b.getRGB(qs,Cu(n)),i.buffers.color.setClear(qs.r,qs.g,qs.b,m,s)}return{getClearColor:function(){return o},setClearColor:function(b,m=1){o.set(b),h=m,g(o,h)},getClearAlpha:function(){return h},setClearAlpha:function(b){h=b,g(o,h)},render:function(b,m){let y=!1,v=m.isScene===!0?m.background:null;v&&v.isTexture&&(v=(m.backgroundBlurriness>0?t:e).get(v)),v===null?g(o,h):v&&v.isColor&&(g(v,1),y=!0);let M=n.xr.getEnvironmentBlendMode();M==="additive"?i.buffers.color.setClear(0,0,0,1,s):M==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,s),(n.autoClear||y)&&n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil),v&&(v.isCubeTexture||v.mapping===Vo)?(c===void 0&&(c=new st(new Gn(1,1,1),new en({name:"BackgroundCubeMaterial",uniforms:pa(mi.backgroundCube.uniforms),vertexShader:mi.backgroundCube.vertexShader,fragmentShader:mi.backgroundCube.fragmentShader,side:Mn,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(T,P,L){this.matrixWorld.copyPosition(L.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(c)),c.material.uniforms.envMap.value=v,c.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,c.material.uniforms.backgroundBlurriness.value=m.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=m.backgroundIntensity,c.material.toneMapped=Ft.getTransfer(v.colorSpace)!==kt,p===v&&u===v.version&&f===n.toneMapping||(c.material.needsUpdate=!0,p=v,u=v.version,f=n.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new st(new Yn(2,2),new en({name:"BackgroundMaterial",uniforms:pa(mi.background.uniforms),vertexShader:mi.background.vertexShader,fragmentShader:mi.background.fragmentShader,side:$i,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=m.backgroundIntensity,l.material.toneMapped=Ft.getTransfer(v.colorSpace)!==kt,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),p===v&&u===v.version&&f===n.toneMapping||(l.material.needsUpdate=!0,p=v,u=v.version,f=n.toneMapping),l.layers.enableAll(),b.unshift(l,l.geometry,l.material,0,0,null))}}}function Dp(n,e,t,i){let r=n.getParameter(n.MAX_VERTEX_ATTRIBS),a=i.isWebGL2?null:e.get("OES_vertex_array_object"),s=i.isWebGL2||a!==null,o={},l=f(null),c=l,h=!1;function p(P){return i.isWebGL2?n.bindVertexArray(P):a.bindVertexArrayOES(P)}function u(P){return i.isWebGL2?n.deleteVertexArray(P):a.deleteVertexArrayOES(P)}function f(P){let L=[],O=[],X=[];for(let H=0;H<r;H++)L[H]=0,O[H]=0,X[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:O,attributeDivisors:X,object:P,attributes:{},index:null}}function g(){let P=c.newAttributes;for(let L=0,O=P.length;L<O;L++)P[L]=0}function b(P){m(P,0)}function m(P,L){let O=c.newAttributes,X=c.enabledAttributes,H=c.attributeDivisors;O[P]=1,X[P]===0&&(n.enableVertexAttribArray(P),X[P]=1),H[P]!==L&&((i.isWebGL2?n:e.get("ANGLE_instanced_arrays"))[i.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](P,L),H[P]=L)}function y(){let P=c.newAttributes,L=c.enabledAttributes;for(let O=0,X=L.length;O<X;O++)L[O]!==P[O]&&(n.disableVertexAttribArray(O),L[O]=0)}function v(P,L,O,X,H,q,ie){ie===!0?n.vertexAttribIPointer(P,L,O,H,q):n.vertexAttribPointer(P,L,O,X,H,q)}function M(){T(),h=!0,c!==l&&(c=l,p(c.object))}function T(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:function(P,L,O,X,H){let q=!1;if(s){let ie=(function(k,ee,ae){let _e=ae.wireframe===!0,Ce=o[k.id];Ce===void 0&&(Ce={},o[k.id]=Ce);let ue=Ce[ee.id];ue===void 0&&(ue={},Ce[ee.id]=ue);let le=ue[_e];return le===void 0&&(le=f(i.isWebGL2?n.createVertexArray():a.createVertexArrayOES()),ue[_e]=le),le})(X,O,L);c!==ie&&(c=ie,p(c.object)),q=(function(k,ee,ae,_e){let Ce=c.attributes,ue=ee.attributes,le=0,me=ae.getAttributes();for(let te in me)if(me[te].location>=0){let he=Ce[te],pe=ue[te];if(pe===void 0&&(te==="instanceMatrix"&&k.instanceMatrix&&(pe=k.instanceMatrix),te==="instanceColor"&&k.instanceColor&&(pe=k.instanceColor)),he===void 0||he.attribute!==pe||pe&&he.data!==pe.data)return!0;le++}return c.attributesNum!==le||c.index!==_e})(P,X,O,H),q&&(function(k,ee,ae,_e){let Ce={},ue=ee.attributes,le=0,me=ae.getAttributes();for(let te in me)if(me[te].location>=0){let he=ue[te];he===void 0&&(te==="instanceMatrix"&&k.instanceMatrix&&(he=k.instanceMatrix),te==="instanceColor"&&k.instanceColor&&(he=k.instanceColor));let pe={};pe.attribute=he,he&&he.data&&(pe.data=he.data),Ce[te]=pe,le++}c.attributes=Ce,c.attributesNum=le,c.index=_e})(P,X,O,H)}else{let ie=L.wireframe===!0;c.geometry===X.id&&c.program===O.id&&c.wireframe===ie||(c.geometry=X.id,c.program=O.id,c.wireframe=ie,q=!0)}H!==null&&t.update(H,n.ELEMENT_ARRAY_BUFFER),(q||h)&&(h=!1,(function(ie,k,ee,ae){if(i.isWebGL2===!1&&(ie.isInstancedMesh||ae.isInstancedBufferGeometry)&&e.get("ANGLE_instanced_arrays")===null)return;g();let _e=ae.attributes,Ce=ee.getAttributes(),ue=k.defaultAttributeValues;for(let le in Ce){let me=Ce[le];if(me.location>=0){let te=_e[le];if(te===void 0&&(le==="instanceMatrix"&&ie.instanceMatrix&&(te=ie.instanceMatrix),le==="instanceColor"&&ie.instanceColor&&(te=ie.instanceColor)),te!==void 0){let he=te.normalized,pe=te.itemSize,C=t.get(te);if(C===void 0)continue;let R=C.buffer,W=C.type,re=C.bytesPerElement,G=i.isWebGL2===!0&&(W===n.INT||W===n.UNSIGNED_INT||te.gpuType===_u);if(te.isInterleavedBufferAttribute){let K=te.data,j=K.stride,Y=te.offset;if(K.isInstancedInterleavedBuffer){for(let $=0;$<me.locationSize;$++)m(me.location+$,K.meshPerAttribute);ie.isInstancedMesh!==!0&&ae._maxInstanceCount===void 0&&(ae._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let $=0;$<me.locationSize;$++)b(me.location+$);n.bindBuffer(n.ARRAY_BUFFER,R);for(let $=0;$<me.locationSize;$++)v(me.location+$,pe/me.locationSize,W,he,j*re,(Y+pe/me.locationSize*$)*re,G)}else{if(te.isInstancedBufferAttribute){for(let K=0;K<me.locationSize;K++)m(me.location+K,te.meshPerAttribute);ie.isInstancedMesh!==!0&&ae._maxInstanceCount===void 0&&(ae._maxInstanceCount=te.meshPerAttribute*te.count)}else for(let K=0;K<me.locationSize;K++)b(me.location+K);n.bindBuffer(n.ARRAY_BUFFER,R);for(let K=0;K<me.locationSize;K++)v(me.location+K,pe/me.locationSize,W,he,pe*re,pe/me.locationSize*K*re,G)}}else if(ue!==void 0){let he=ue[le];if(he!==void 0)switch(he.length){case 2:n.vertexAttrib2fv(me.location,he);break;case 3:n.vertexAttrib3fv(me.location,he);break;case 4:n.vertexAttrib4fv(me.location,he);break;default:n.vertexAttrib1fv(me.location,he)}}}}y()})(P,L,O,X),H!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(H).buffer))},reset:M,resetDefaultState:T,dispose:function(){M();for(let P in o){let L=o[P];for(let O in L){let X=L[O];for(let H in X)u(X[H].object),delete X[H];delete L[O]}delete o[P]}},releaseStatesOfGeometry:function(P){if(o[P.id]===void 0)return;let L=o[P.id];for(let O in L){let X=L[O];for(let H in X)u(X[H].object),delete X[H];delete L[O]}delete o[P.id]},releaseStatesOfProgram:function(P){for(let L in o){let O=o[L];if(O[P.id]===void 0)continue;let X=O[P.id];for(let H in X)u(X[H].object),delete X[H];delete O[P.id]}},initAttributes:g,enableAttribute:b,disableUnusedAttributes:y}}function Np(n,e,t,i){let r=i.isWebGL2,a;this.setMode=function(s){a=s},this.render=function(s,o){n.drawArrays(a,s,o),t.update(o,a,1)},this.renderInstances=function(s,o,l){if(l===0)return;let c,h;if(r)c=n,h="drawArraysInstanced";else if(c=e.get("ANGLE_instanced_arrays"),h="drawArraysInstancedANGLE",c===null)return void console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");c[h](a,s,o,l),t.update(o,a,l)},this.renderMultiDraw=function(s,o,l){if(l===0)return;let c=e.get("WEBGL_multi_draw");if(c===null)for(let h=0;h<l;h++)this.render(s[h],o[h]);else{c.multiDrawArraysWEBGL(a,s,0,o,0,l);let h=0;for(let p=0;p<l;p++)h+=o[p];t.update(h,a,1)}}}function Op(n,e,t){let i;function r(T){if(T==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let a=typeof WebGL2RenderingContext<"u"&&n.constructor.name==="WebGL2RenderingContext",s=t.precision!==void 0?t.precision:"highp",o=r(s);o!==s&&(console.warn("THREE.WebGLRenderer:",s,"not supported, using",o,"instead."),s=o);let l=a||e.has("WEBGL_draw_buffers"),c=t.logarithmicDepthBuffer===!0,h=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),p=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),u=n.getParameter(n.MAX_TEXTURE_SIZE),f=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),g=n.getParameter(n.MAX_VERTEX_ATTRIBS),b=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),m=n.getParameter(n.MAX_VARYING_VECTORS),y=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),v=p>0,M=a||e.has("OES_texture_float");return{isWebGL2:a,drawBuffers:l,getMaxAnisotropy:function(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let T=e.get("EXT_texture_filter_anisotropic");i=n.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:r,precision:s,logarithmicDepthBuffer:c,maxTextures:h,maxVertexTextures:p,maxTextureSize:u,maxCubemapSize:f,maxAttributes:g,maxVertexUniforms:b,maxVaryings:m,maxFragmentUniforms:y,vertexTextures:v,floatFragmentTextures:M,floatVertexTextures:v&&M,maxSamples:a?n.getParameter(n.MAX_SAMPLES):0}}function Bp(n){let e=this,t=null,i=0,r=!1,a=!1,s=new Ni,o=new wt,l={value:null,needsUpdate:!1};function c(h,p,u,f){let g=h!==null?h.length:0,b=null;if(g!==0){if(b=l.value,f!==!0||b===null){let m=u+4*g,y=p.matrixWorldInverse;o.getNormalMatrix(y),(b===null||b.length<m)&&(b=new Float32Array(m));for(let v=0,M=u;v!==g;++v,M+=4)s.copy(h[v]).applyMatrix4(y,o),s.normal.toArray(b,M),b[M+3]=s.constant}l.value=b,l.needsUpdate=!0}return e.numPlanes=g,e.numIntersection=0,b}this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,p){let u=h.length!==0||p||i!==0||r;return r=p,i=h.length,u},this.beginShadows=function(){a=!0,c(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(h,p){t=c(h,p,0)},this.setState=function(h,p,u){let f=h.clippingPlanes,g=h.clipIntersection,b=h.clipShadows,m=n.get(h);if(!r||f===null||f.length===0||a&&!b)a?c(null):(function(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0})();else{let y=a?0:i,v=4*y,M=m.clippingState||null;l.value=M,M=c(f,p,v,u);for(let T=0;T!==v;++T)M[T]=t[T];m.clippingState=M,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=y}}}function Fp(n){let e=new WeakMap;function t(r,a){return a===tc?r.mapping=sa:a===nc&&(r.mapping=oa),r}function i(r){let a=r.target;a.removeEventListener("dispose",i);let s=e.get(a);s!==void 0&&(e.delete(a),s.dispose())}return{get:function(r){if(r&&r.isTexture){let a=r.mapping;if(a===tc||a===nc){if(e.has(r))return t(e.get(r).texture,r.mapping);{let s=r.image;if(s&&s.height>0){let o=new dc(s.height/2);return o.fromEquirectangularTexture(n,r),e.set(r,o),r.addEventListener("dispose",i),t(o.texture,r.mapping)}return null}}}return r},dispose:function(){e=new WeakMap}}}var ma=class extends is{constructor(e=-1,t=1,i=1,r=-1,a=.1,s=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=a,this.far=s,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,a,s){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=a,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,a=i-e,s=i+e,o=r+t,l=r-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=c*this.view.offsetX,s=a+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(a,s,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Ad=[.125,.215,.35,.446,.526,.582],Va=20,zl=new ma,Rd=new qe,Hl=null,kl=0,Gl=0,ur=(1+Math.sqrt(5))/2,Zr=1/ur,Cd=[new D(1,1,1),new D(-1,1,1),new D(1,1,-1),new D(-1,1,-1),new D(0,ur,Zr),new D(0,ur,-Zr),new D(Zr,0,ur),new D(-Zr,0,ur),new D(ur,Zr,0),new D(-ur,Zr,0)],ga=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,r=100){Hl=this._renderer.getRenderTarget(),kl=this._renderer.getActiveCubeFace(),Gl=this._renderer.getActiveMipmapLevel(),this._setSize(256);let a=this._allocateTargets();return a.depthBuffer=!0,this._sceneToCubeUV(e,i,r,a),t>0&&this._blur(a,0,0,t),this._applyPMREM(a),this._cleanup(a),a}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Id(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ld(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Hl,kl,Gl),e.scissorTest=!1,Zs(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===sa||e.mapping===oa?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Hl=this._renderer.getRenderTarget(),kl=this._renderer.getActiveCubeFace(),Gl=this._renderer.getActiveMipmapLevel();let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:Hn,minFilter:Hn,generateMipmaps:!1,type:ai,format:gi,colorSpace:Bi,depthBuffer:!1},r=Pd(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Pd(e,t,i);let{_lodMax:a}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=(function(s){let o=[],l=[],c=[],h=s,p=s-4+1+Ad.length;for(let u=0;u<p;u++){let f=Math.pow(2,h);l.push(f);let g=1/f;u>s-4?g=Ad[u-s+4-1]:u===0&&(g=0),c.push(g);let b=1/(f-2),m=-b,y=1+b,v=[m,m,y,m,y,y,m,m,y,y,m,y],M=6,T=6,P=3,L=2,O=1,X=new Float32Array(P*T*M),H=new Float32Array(L*T*M),q=new Float32Array(O*T*M);for(let k=0;k<M;k++){let ee=k%3*2/3-1,ae=k>2?0:-1,_e=[ee,ae,0,ee+2/3,ae,0,ee+2/3,ae+1,0,ee,ae,0,ee+2/3,ae+1,0,ee,ae+1,0];X.set(_e,P*T*k),H.set(v,L*T*k);let Ce=[k,k,k,k,k,k];q.set(Ce,O*T*k)}let ie=new St;ie.setAttribute("position",new xt(X,P)),ie.setAttribute("uv",new xt(H,L)),ie.setAttribute("faceIndex",new xt(q,O)),o.push(ie),h>4&&h--}return{lodPlanes:o,sizeLods:l,sigmas:c}})(a)),this._blurMaterial=(function(s,o,l){let c=new Float32Array(Va),h=new D(0,1,0);return new en({name:"SphericalGaussianBlur",defines:{n:Va,CUBEUV_TEXEL_WIDTH:1/o,CUBEUV_TEXEL_HEIGHT:1/l,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:c},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:h}},vertexShader:sh(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})})(a,e,t)}return r}_compileMaterial(e){let t=new st(this._lodPlanes[0],e);this._renderer.compile(t,zl)}_sceneToCubeUV(e,t,i,r){let a=new mn(90,1,t,i),s=[1,-1,1,1,1,1],o=[1,1,1,-1,-1,-1],l=this._renderer,c=l.autoClear,h=l.toneMapping;l.getClearColor(Rd),l.toneMapping=Ki,l.autoClear=!1;let p=new Qt({name:"PMREM.Background",side:Mn,depthWrite:!1,depthTest:!1}),u=new st(new Gn,p),f=!1,g=e.background;g?g.isColor&&(p.color.copy(g),e.background=null,f=!0):(p.color.copy(Rd),f=!0);for(let b=0;b<6;b++){let m=b%3;m===0?(a.up.set(0,s[b],0),a.lookAt(o[b],0,0)):m===1?(a.up.set(0,0,s[b]),a.lookAt(0,o[b],0)):(a.up.set(0,s[b],0),a.lookAt(0,0,o[b]));let y=this._cubeSize;Zs(r,m*y,b>2?y:0,y,y),l.setRenderTarget(r),f&&l.render(u,a),l.render(e,a)}u.geometry.dispose(),u.material.dispose(),l.toneMapping=h,l.autoClear=c,e.background=g}_textureToCubeUV(e,t){let i=this._renderer,r=e.mapping===sa||e.mapping===oa;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Id()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Ld());let a=r?this._cubemapMaterial:this._equirectMaterial,s=new st(this._lodPlanes[0],a);a.uniforms.envMap.value=e;let o=this._cubeSize;Zs(t,0,0,3*o,2*o),i.setRenderTarget(t),i.render(s,zl)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;for(let r=1;r<this._lodPlanes.length;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),s=Cd[(r-1)%Cd.length];this._blur(e,r-1,r,a,s)}t.autoClear=i}_blur(e,t,i,r,a){let s=this._pingPongRenderTarget;this._halfBlur(e,s,t,i,r,"latitudinal",a),this._halfBlur(s,e,i,i,r,"longitudinal",a)}_halfBlur(e,t,i,r,a,s,o){let l=this._renderer,c=this._blurMaterial;s!=="latitudinal"&&s!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=new st(this._lodPlanes[r],c),p=c.uniforms,u=this._sizeLods[i]-1,f=isFinite(a)?Math.PI/(2*u):2*Math.PI/39,g=a/f,b=isFinite(a)?1+Math.floor(3*g):Va;b>Va&&console.warn(`sigmaRadians, ${a}, is too large and will clip, as it requested ${b} samples when the maximum is set to 20`);let m=[],y=0;for(let T=0;T<Va;++T){let P=T/g,L=Math.exp(-P*P/2);m.push(L),T===0?y+=L:T<b&&(y+=2*L)}for(let T=0;T<m.length;T++)m[T]=m[T]/y;p.envMap.value=e.texture,p.samples.value=b,p.weights.value=m,p.latitudinal.value=s==="latitudinal",o&&(p.poleAxis.value=o);let{_lodMax:v}=this;p.dTheta.value=f,p.mipInt.value=v-i;let M=this._sizeLods[r];Zs(t,3*M*(r>v-4?r-v+4:0),4*(this._cubeSize-M),3*M,2*M),l.setRenderTarget(t),l.render(h,zl)}};function Pd(n,e,t){let i=new Rn(n,e,t);return i.texture.mapping=Vo,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Zs(n,e,t,i,r){n.viewport.set(e,t,i,r),n.scissor.set(e,t,i,r)}function Ld(){return new en({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:sh(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}function Id(){return new en({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:sh(),fragmentShader:`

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
	`}function zp(n){let e=new WeakMap,t=null;function i(r){let a=r.target;a.removeEventListener("dispose",i);let s=e.get(a);s!==void 0&&(e.delete(a),s.dispose())}return{get:function(r){if(r&&r.isTexture){let a=r.mapping,s=a===tc||a===nc,o=a===sa||a===oa;if(s||o){if(r.isRenderTargetTexture&&r.needsPMREMUpdate===!0){r.needsPMREMUpdate=!1;let l=e.get(r);return t===null&&(t=new ga(n)),l=s?t.fromEquirectangular(r,l):t.fromCubemap(r,l),e.set(r,l),l.texture}if(e.has(r))return e.get(r).texture;{let l=r.image;if(s&&l&&l.height>0||o&&l&&(function(c){let h=0,p=6;for(let u=0;u<p;u++)c[u]!==void 0&&h++;return h===p})(l)){t===null&&(t=new ga(n));let c=s?t.fromEquirectangular(r):t.fromCubemap(r);return e.set(r,c),r.addEventListener("dispose",i),c.texture}return null}}}return r},dispose:function(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}}}function Hp(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let r;switch(i){case"WEBGL_depth_texture":r=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=n.getExtension(i)}return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(i){i.isWebGL2?(t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance")):(t("WEBGL_depth_texture"),t("OES_texture_float"),t("OES_texture_half_float"),t("OES_texture_half_float_linear"),t("OES_standard_derivatives"),t("OES_element_index_uint"),t("OES_vertex_array_object"),t("ANGLE_instanced_arrays")),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture")},get:function(i){let r=t(i);return r===null&&console.warn("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function kp(n,e,t,i){let r={},a=new WeakMap;function s(l){let c=l.target;c.index!==null&&e.remove(c.index);for(let p in c.attributes)e.remove(c.attributes[p]);for(let p in c.morphAttributes){let u=c.morphAttributes[p];for(let f=0,g=u.length;f<g;f++)e.remove(u[f])}c.removeEventListener("dispose",s),delete r[c.id];let h=a.get(c);h&&(e.remove(h),a.delete(c)),i.releaseStatesOfGeometry(c),c.isInstancedBufferGeometry===!0&&delete c._maxInstanceCount,t.memory.geometries--}function o(l){let c=[],h=l.index,p=l.attributes.position,u=0;if(h!==null){let b=h.array;u=h.version;for(let m=0,y=b.length;m<y;m+=3){let v=b[m+0],M=b[m+1],T=b[m+2];c.push(v,M,M,T,T,v)}}else{if(p===void 0)return;{let b=p.array;u=p.version;for(let m=0,y=b.length/3-1;m<y;m+=3){let v=m+0,M=m+1,T=m+2;c.push(v,M,M,T,T,v)}}}let f=new(Au(c)?To:Eo)(c,1);f.version=u;let g=a.get(l);g&&e.remove(g),a.set(l,f)}return{get:function(l,c){return r[c.id]===!0||(c.addEventListener("dispose",s),r[c.id]=!0,t.memory.geometries++),c},update:function(l){let c=l.attributes;for(let p in c)e.update(c[p],n.ARRAY_BUFFER);let h=l.morphAttributes;for(let p in h){let u=h[p];for(let f=0,g=u.length;f<g;f++)e.update(u[f],n.ARRAY_BUFFER)}},getWireframeAttribute:function(l){let c=a.get(l);if(c){let h=l.index;h!==null&&c.version<h.version&&o(l)}else o(l);return a.get(l)}}}function Gp(n,e,t,i){let r=i.isWebGL2,a,s,o;this.setMode=function(l){a=l},this.setIndex=function(l){s=l.type,o=l.bytesPerElement},this.render=function(l,c){n.drawElements(a,c,s,l*o),t.update(c,a,1)},this.renderInstances=function(l,c,h){if(h===0)return;let p,u;if(r)p=n,u="drawElementsInstanced";else if(p=e.get("ANGLE_instanced_arrays"),u="drawElementsInstancedANGLE",p===null)return void console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");p[u](a,c,s,l*o,h),t.update(c,a,h)},this.renderMultiDraw=function(l,c,h){if(h===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let u=0;u<h;u++)this.render(l[u]/o,c[u]);else{p.multiDrawElementsWEBGL(a,c,0,s,l,0,h);let u=0;for(let f=0;f<h;f++)u+=c[f];t.update(u,a,1)}}}function Vp(n){let e={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:{geometries:0,textures:0},render:e,programs:null,autoReset:!0,reset:function(){e.calls=0,e.triangles=0,e.points=0,e.lines=0},update:function(t,i,r){switch(e.calls++,i){case n.TRIANGLES:e.triangles+=r*(t/3);break;case n.LINES:e.lines+=r*(t/2);break;case n.LINE_STRIP:e.lines+=r*(t-1);break;case n.LINE_LOOP:e.lines+=r*t;break;case n.POINTS:e.points+=r*t;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",i)}}}}function Wp(n,e){return n[0]-e[0]}function Xp(n,e){return Math.abs(e[1])-Math.abs(n[1])}function jp(n,e,t){let i={},r=new Float32Array(8),a=new WeakMap,s=new Ot,o=[];for(let l=0;l<8;l++)o[l]=[l,0];return{update:function(l,c,h){let p=l.morphTargetInfluences;if(e.isWebGL2===!0){let u=c.morphAttributes.position||c.morphAttributes.normal||c.morphAttributes.color,f=u!==void 0?u.length:0,g=a.get(c);if(g===void 0||g.count!==f){let ee=function(){ie.dispose(),a.delete(c),c.removeEventListener("dispose",ee)};g!==void 0&&g.texture.dispose();let y=c.morphAttributes.position!==void 0,v=c.morphAttributes.normal!==void 0,M=c.morphAttributes.color!==void 0,T=c.morphAttributes.position||[],P=c.morphAttributes.normal||[],L=c.morphAttributes.color||[],O=0;y===!0&&(O=1),v===!0&&(O=2),M===!0&&(O=3);let X=c.attributes.position.count*O,H=1;X>e.maxTextureSize&&(H=Math.ceil(X/e.maxTextureSize),X=e.maxTextureSize);let q=new Float32Array(X*H*4*f),ie=new bo(q,X,H,f);ie.type=Zi,ie.needsUpdate=!0;let k=4*O;for(let ae=0;ae<f;ae++){let _e=T[ae],Ce=P[ae],ue=L[ae],le=X*H*4*ae;for(let me=0;me<_e.count;me++){let te=me*k;y===!0&&(s.fromBufferAttribute(_e,me),q[le+te+0]=s.x,q[le+te+1]=s.y,q[le+te+2]=s.z,q[le+te+3]=0),v===!0&&(s.fromBufferAttribute(Ce,me),q[le+te+4]=s.x,q[le+te+5]=s.y,q[le+te+6]=s.z,q[le+te+7]=0),M===!0&&(s.fromBufferAttribute(ue,me),q[le+te+8]=s.x,q[le+te+9]=s.y,q[le+te+10]=s.z,q[le+te+11]=ue.itemSize===4?s.w:1)}}g={count:f,texture:ie,size:new Ee(X,H)},a.set(c,g),c.addEventListener("dispose",ee)}let b=0;for(let y=0;y<p.length;y++)b+=p[y];let m=c.morphTargetsRelative?1:1-b;h.getUniforms().setValue(n,"morphTargetBaseInfluence",m),h.getUniforms().setValue(n,"morphTargetInfluences",p),h.getUniforms().setValue(n,"morphTargetsTexture",g.texture,t),h.getUniforms().setValue(n,"morphTargetsTextureSize",g.size)}else{let u=p===void 0?0:p.length,f=i[c.id];if(f===void 0||f.length!==u){f=[];for(let v=0;v<u;v++)f[v]=[v,0];i[c.id]=f}for(let v=0;v<u;v++){let M=f[v];M[0]=v,M[1]=p[v]}f.sort(Xp);for(let v=0;v<8;v++)v<u&&f[v][1]?(o[v][0]=f[v][0],o[v][1]=f[v][1]):(o[v][0]=Number.MAX_SAFE_INTEGER,o[v][1]=0);o.sort(Wp);let g=c.morphAttributes.position,b=c.morphAttributes.normal,m=0;for(let v=0;v<8;v++){let M=o[v],T=M[0],P=M[1];T!==Number.MAX_SAFE_INTEGER&&P?(g&&c.getAttribute("morphTarget"+v)!==g[T]&&c.setAttribute("morphTarget"+v,g[T]),b&&c.getAttribute("morphNormal"+v)!==b[T]&&c.setAttribute("morphNormal"+v,b[T]),r[v]=P,m+=P):(g&&c.hasAttribute("morphTarget"+v)===!0&&c.deleteAttribute("morphTarget"+v),b&&c.hasAttribute("morphNormal"+v)===!0&&c.deleteAttribute("morphNormal"+v),r[v]=0)}let y=c.morphTargetsRelative?1:1-m;h.getUniforms().setValue(n,"morphTargetBaseInfluence",y),h.getUniforms().setValue(n,"morphTargetInfluences",r)}}}}function Yp(n,e,t,i){let r=new WeakMap;function a(s){let o=s.target;o.removeEventListener("dispose",a),t.remove(o.instanceMatrix),o.instanceColor!==null&&t.remove(o.instanceColor)}return{update:function(s){let o=i.render.frame,l=s.geometry,c=e.get(s,l);if(r.get(c)!==o&&(e.update(c),r.set(c,o)),s.isInstancedMesh&&(s.hasEventListener("dispose",a)===!1&&s.addEventListener("dispose",a),r.get(s)!==o&&(t.update(s.instanceMatrix,n.ARRAY_BUFFER),s.instanceColor!==null&&t.update(s.instanceColor,n.ARRAY_BUFFER),r.set(s,o))),s.isSkinnedMesh){let h=s.skeleton;r.get(h)!==o&&(h.update(),r.set(h,o))}return c},dispose:function(){r=new WeakMap}}}var Ao=class extends In{constructor(e,t,i,r,a,s,o,l,c,h){if((h=h!==void 0?h:yr)!==yr&&h!==ca)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===yr&&(i=qi),i===void 0&&h===ca&&(i=vr),super(null,r,a,s,o,l,h,i,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:An,this.minFilter=l!==void 0?l:An,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Lu=new In,Iu=new Ao(1,1);Iu.compareFunction=515;var Uu=new bo,Du=new cc,Nu=new wo,Ud=[],Dd=[],Nd=new Float32Array(16),Od=new Float32Array(9),Bd=new Float32Array(4);function wa(n,e,t){let i=n[0];if(i<=0||i>0)return n;let r=e*t,a=Ud[r];if(a===void 0&&(a=new Float32Array(r),Ud[r]=a),e!==0){i.toArray(a,0);for(let s=1,o=0;s!==e;++s)o+=t,n[s].toArray(a,o)}return a}function rn(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function an(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Xo(n,e){let t=Dd[e];t===void 0&&(t=new Int32Array(e),Dd[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function qp(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function Zp(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(rn(t,e))return;n.uniform2fv(this.addr,e),an(t,e)}}function Jp(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)t[0]===e.r&&t[1]===e.g&&t[2]===e.b||(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(rn(t,e))return;n.uniform3fv(this.addr,e),an(t,e)}}function Kp(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(rn(t,e))return;n.uniform4fv(this.addr,e),an(t,e)}}function Qp(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(rn(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),an(t,e)}else{if(rn(t,i))return;Bd.set(i),n.uniformMatrix2fv(this.addr,!1,Bd),an(t,i)}}function $p(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(rn(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),an(t,e)}else{if(rn(t,i))return;Od.set(i),n.uniformMatrix3fv(this.addr,!1,Od),an(t,i)}}function ef(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(rn(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),an(t,e)}else{if(rn(t,i))return;Nd.set(i),n.uniformMatrix4fv(this.addr,!1,Nd),an(t,i)}}function tf(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function nf(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(rn(t,e))return;n.uniform2iv(this.addr,e),an(t,e)}}function rf(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(rn(t,e))return;n.uniform3iv(this.addr,e),an(t,e)}}function af(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(rn(t,e))return;n.uniform4iv(this.addr,e),an(t,e)}}function sf(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function of(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(rn(t,e))return;n.uniform2uiv(this.addr,e),an(t,e)}}function lf(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(rn(t,e))return;n.uniform3uiv(this.addr,e),an(t,e)}}function cf(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(rn(t,e))return;n.uniform4uiv(this.addr,e),an(t,e)}}function hf(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let a=this.type===n.SAMPLER_2D_SHADOW?Iu:Lu;t.setTexture2D(e||a,r)}function df(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||Du,r)}function uf(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTextureCube(e||Nu,r)}function pf(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||Uu,r)}function ff(n,e){n.uniform1fv(this.addr,e)}function mf(n,e){let t=wa(e,this.size,2);n.uniform2fv(this.addr,t)}function gf(n,e){let t=wa(e,this.size,3);n.uniform3fv(this.addr,t)}function vf(n,e){let t=wa(e,this.size,4);n.uniform4fv(this.addr,t)}function yf(n,e){let t=wa(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function _f(n,e){let t=wa(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function Mf(n,e){let t=wa(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function bf(n,e){n.uniform1iv(this.addr,e)}function xf(n,e){n.uniform2iv(this.addr,e)}function Sf(n,e){n.uniform3iv(this.addr,e)}function Ef(n,e){n.uniform4iv(this.addr,e)}function Tf(n,e){n.uniform1uiv(this.addr,e)}function wf(n,e){n.uniform2uiv(this.addr,e)}function Af(n,e){n.uniform3uiv(this.addr,e)}function Rf(n,e){n.uniform4uiv(this.addr,e)}function Cf(n,e,t){let i=this.cache,r=e.length,a=Xo(t,r);rn(i,a)||(n.uniform1iv(this.addr,a),an(i,a));for(let s=0;s!==r;++s)t.setTexture2D(e[s]||Lu,a[s])}function Pf(n,e,t){let i=this.cache,r=e.length,a=Xo(t,r);rn(i,a)||(n.uniform1iv(this.addr,a),an(i,a));for(let s=0;s!==r;++s)t.setTexture3D(e[s]||Du,a[s])}function Lf(n,e,t){let i=this.cache,r=e.length,a=Xo(t,r);rn(i,a)||(n.uniform1iv(this.addr,a),an(i,a));for(let s=0;s!==r;++s)t.setTextureCube(e[s]||Nu,a[s])}function If(n,e,t){let i=this.cache,r=e.length,a=Xo(t,r);rn(i,a)||(n.uniform1iv(this.addr,a),an(i,a));for(let s=0;s!==r;++s)t.setTexture2DArray(e[s]||Uu,a[s])}var uc=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=(function(r){switch(r){case 5126:return qp;case 35664:return Zp;case 35665:return Jp;case 35666:return Kp;case 35674:return Qp;case 35675:return $p;case 35676:return ef;case 5124:case 35670:return tf;case 35667:case 35671:return nf;case 35668:case 35672:return rf;case 35669:case 35673:return af;case 5125:return sf;case 36294:return of;case 36295:return lf;case 36296:return cf;case 35678:case 36198:case 36298:case 36306:case 35682:return hf;case 35679:case 36299:case 36307:return df;case 35680:case 36300:case 36308:case 36293:return uf;case 36289:case 36303:case 36311:case 36292:return pf}})(t.type)}},pc=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=(function(r){switch(r){case 5126:return ff;case 35664:return mf;case 35665:return gf;case 35666:return vf;case 35674:return yf;case 35675:return _f;case 35676:return Mf;case 5124:case 35670:return bf;case 35667:case 35671:return xf;case 35668:case 35672:return Sf;case 35669:case 35673:return Ef;case 5125:return Tf;case 36294:return wf;case 36295:return Af;case 36296:return Rf;case 35678:case 36198:case 36298:case 36306:case 35682:return Cf;case 35679:case 36299:case 36307:return Pf;case 35680:case 36300:case 36308:case 36293:return Lf;case 36289:case 36303:case 36311:case 36292:return If}})(t.type)}},fc=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let r=this.seq;for(let a=0,s=r.length;a!==s;++a){let o=r[a];o.setValue(e,t[o.id],i)}}},Vl=/(\w+)(\])?(\[|\.)?/g;function Fd(n,e){n.seq.push(e),n.map[e.id]=e}function Uf(n,e,t){let i=n.name,r=i.length;for(Vl.lastIndex=0;;){let a=Vl.exec(i),s=Vl.lastIndex,o=a[1],l=a[2]==="]",c=a[3];if(l&&(o|=0),c===void 0||c==="["&&s+2===r){Fd(t,c===void 0?new uc(o,n,e):new pc(o,n,e));break}{let h=t.map[o];h===void 0&&(h=new fc(o),Fd(t,h)),t=h}}}var aa=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){let a=e.getActiveUniform(t,r);Uf(a,e.getUniformLocation(t,a.name),this)}}setValue(e,t,i,r){let a=this.map[t];a!==void 0&&a.setValue(e,i,r)}setOptional(e,t,i){let r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let a=0,s=t.length;a!==s;++a){let o=t[a],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,r)}}static seqWithValue(e,t){let i=[];for(let r=0,a=e.length;r!==a;++r){let s=e[r];s.id in t&&i.push(s)}return i}};function zd(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var Df=37297,Nf=0;function Hd(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=n.getShaderInfoLog(e).trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let s=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+(function(o,l){let c=o.split(`
`),h=[],p=Math.max(l-6,0),u=Math.min(l+6,c.length);for(let f=p;f<u;f++){let g=f+1;h.push(`${g===l?">":" "} ${g}: ${c[f]}`)}return h.join(`
`)})(n.getShaderSource(e),s)}return r}function Of(n,e){let t=(function(i){let r=Ft.getPrimaries(Ft.workingColorSpace),a=Ft.getPrimaries(i),s;switch(r===a?s="":r===mo&&a===fo?s="LinearDisplayP3ToLinearSRGB":r===fo&&a===mo&&(s="LinearSRGBToLinearDisplayP3"),i){case Bi:case Wo:return[s,"LinearTransferOETF"];case Vt:case ah:return[s,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",i),[s,"LinearTransferOETF"]}})(e);return`vec4 ${n}( vec4 value ) { return ${t[0]}( ${t[1]}( value ) ); }`}function Bf(n,e){let t;switch(e){case cp:t="Linear";break;case ih:t="Reinhard";break;case hp:t="OptimizedCineon";break;case dp:t="ACESFilmic";break;case pp:t="AgX";break;case up:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function Jr(n){return n!==""}function kd(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Gd(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Ff=/^[ \t]*#include +<([\w\d./]+)>/gm;function mc(n){return n.replace(Ff,Hf)}var zf=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function Hf(n,e){let t=pt[e];if(t===void 0){let i=zf.get(e);if(i===void 0)throw new Error("Can not resolve #include <"+e+">");t=pt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i)}return mc(t)}var kf=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Vd(n){return n.replace(kf,Gf)}function Gf(n,e,t,i){let r="";for(let a=parseInt(e);a<parseInt(t);a++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return r}function Wd(n){let e="precision "+n.precision+` float;
precision `+n.precision+" int;";return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function Vf(n,e,t,i){let r=n.getContext(),a=t.defines,s=t.vertexShader,o=t.fragmentShader,l=(function(k){let ee="SHADOWMAP_TYPE_BASIC";return k.shadowMapType===mu?ee="SHADOWMAP_TYPE_PCF":k.shadowMapType===sp?ee="SHADOWMAP_TYPE_PCF_SOFT":k.shadowMapType===Di&&(ee="SHADOWMAP_TYPE_VSM"),ee})(t),c=(function(k){let ee="ENVMAP_TYPE_CUBE";if(k.envMap)switch(k.envMapMode){case sa:case oa:ee="ENVMAP_TYPE_CUBE";break;case Vo:ee="ENVMAP_TYPE_CUBE_UV"}return ee})(t),h=(function(k){let ee="ENVMAP_MODE_REFLECTION";return k.envMap&&k.envMapMode===oa&&(ee="ENVMAP_MODE_REFRACTION"),ee})(t),p=(function(k){let ee="ENVMAP_BLENDING_NONE";if(k.envMap)switch(k.combine){case vu:ee="ENVMAP_BLENDING_MULTIPLY";break;case op:ee="ENVMAP_BLENDING_MIX";break;case lp:ee="ENVMAP_BLENDING_ADD"}return ee})(t),u=(function(k){let ee=k.envMapCubeUVHeight;if(ee===null)return null;let ae=Math.log2(ee)-2,_e=1/ee;return{texelWidth:1/(3*Math.max(Math.pow(2,ae),112)),texelHeight:_e,maxMip:ae}})(t),f=t.isWebGL2?"":(function(k){return[k.extensionDerivatives||k.envMapCubeUVHeight||k.bumpMap||k.normalMapTangentSpace||k.clearcoatNormalMap||k.flatShading||k.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(k.extensionFragDepth||k.logarithmicDepthBuffer)&&k.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",k.extensionDrawBuffers&&k.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(k.extensionShaderTextureLOD||k.envMap||k.transmission)&&k.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(Jr).join(`
`)})(t),g=(function(k){return[k.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":""].filter(Jr).join(`
`)})(t),b=(function(k){let ee=[];for(let ae in k){let _e=k[ae];_e!==!1&&ee.push("#define "+ae+" "+_e)}return ee.join(`
`)})(a),m=r.createProgram(),y,v,M=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(y=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,b].filter(Jr).join(`
`),y.length>0&&(y+=`
`),v=[f,"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,b].filter(Jr).join(`
`),v.length>0&&(v+=`
`)):(y=[Wd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,b,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors&&t.isWebGL2?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Jr).join(`
`),v=[f,Wd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,b,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+p:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ki?"#define TONE_MAPPING":"",t.toneMapping!==Ki?pt.tonemapping_pars_fragment:"",t.toneMapping!==Ki?Bf("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",pt.colorspace_pars_fragment,Of("linearToOutputTexel",t.outputColorSpace),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Jr).join(`
`)),s=mc(s),s=kd(s,t),s=Gd(s,t),o=mc(o),o=kd(o,t),o=Gd(o,t),s=Vd(s),o=Vd(o),t.isWebGL2&&t.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,y=[g,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,v=["precision mediump sampler2DArray;","#define varying in",t.glslVersion===cd?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===cd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+v);let T=M+y+s,P=M+v+o,L=zd(r,r.VERTEX_SHADER,T),O=zd(r,r.FRAGMENT_SHADER,P);function X(k){if(n.debug.checkShaderErrors){let ee=r.getProgramInfoLog(m).trim(),ae=r.getShaderInfoLog(L).trim(),_e=r.getShaderInfoLog(O).trim(),Ce=!0,ue=!0;if(r.getProgramParameter(m,r.LINK_STATUS)===!1)if(Ce=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,m,L,O);else{let le=Hd(r,L,"vertex"),me=Hd(r,O,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(m,r.VALIDATE_STATUS)+`

Program Info Log: `+ee+`
`+le+`
`+me)}else ee!==""?console.warn("THREE.WebGLProgram: Program Info Log:",ee):ae!==""&&_e!==""||(ue=!1);ue&&(k.diagnostics={runnable:Ce,programLog:ee,vertexShader:{log:ae,prefix:y},fragmentShader:{log:_e,prefix:v}})}r.deleteShader(L),r.deleteShader(O),H=new aa(r,m),q=(function(ee,ae){let _e={},Ce=ee.getProgramParameter(ae,ee.ACTIVE_ATTRIBUTES);for(let ue=0;ue<Ce;ue++){let le=ee.getActiveAttrib(ae,ue),me=le.name,te=1;le.type===ee.FLOAT_MAT2&&(te=2),le.type===ee.FLOAT_MAT3&&(te=3),le.type===ee.FLOAT_MAT4&&(te=4),_e[me]={type:le.type,location:ee.getAttribLocation(ae,me),locationSize:te}}return _e})(r,m)}let H,q;r.attachShader(m,L),r.attachShader(m,O),t.index0AttributeName!==void 0?r.bindAttribLocation(m,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(m,0,"position"),r.linkProgram(m),this.getUniforms=function(){return H===void 0&&X(this),H},this.getAttributes=function(){return q===void 0&&X(this),q};let ie=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return ie===!1&&(ie=r.getProgramParameter(m,Df)),ie},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Nf++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=L,this.fragmentShader=O,this}var Wf=0,gc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,r=this._getShaderStage(t),a=this._getShaderStage(i),s=this._getShaderCacheForMaterial(e);return s.has(r)===!1&&(s.add(r),r.usedTimes++),s.has(a)===!1&&(s.add(a),a.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new vc(e),t.set(e,i)),i}},vc=class{constructor(e){this.id=Wf++,this.code=e,this.usedTimes=0}};function Xf(n,e,t,i,r,a,s){let o=new So,l=new gc,c=[],h=r.isWebGL2,p=r.logarithmicDepthBuffer,u=r.vertexTextures,f=r.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function b(m){return m===0?"uv":`uv${m}`}return{getParameters:function(m,y,v,M,T){let P=M.fog,L=T.geometry,O=m.isMeshStandardMaterial?M.environment:null,X=(m.isMeshStandardMaterial?t:e).get(m.envMap||O),H=X&&X.mapping===Vo?X.image.height:null,q=g[m.type];m.precision!==null&&(f=r.getMaxPrecision(m.precision),f!==m.precision&&console.warn("THREE.WebGLProgram.getParameters:",m.precision,"not supported, using",f,"instead."));let ie=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,k=ie!==void 0?ie.length:0,ee,ae,_e,Ce,ue=0;if(L.morphAttributes.position!==void 0&&(ue=1),L.morphAttributes.normal!==void 0&&(ue=2),L.morphAttributes.color!==void 0&&(ue=3),q){let on=mi[q];ee=on.vertexShader,ae=on.fragmentShader}else ee=m.vertexShader,ae=m.fragmentShader,l.update(m),_e=l.getVertexShaderID(m),Ce=l.getFragmentShaderID(m);let le=n.getRenderTarget(),me=T.isInstancedMesh===!0,te=T.isBatchedMesh===!0,he=!!m.map,pe=!!m.matcap,C=!!X,R=!!m.aoMap,W=!!m.lightMap,re=!!m.bumpMap,G=!!m.normalMap,K=!!m.displacementMap,j=!!m.emissiveMap,Y=!!m.metalnessMap,$=!!m.roughnessMap,fe=m.anisotropy>0,ge=m.clearcoat>0,A=m.iridescence>0,oe=m.sheen>0,ne=m.transmission>0,J=fe&&!!m.anisotropyMap,ye=ge&&!!m.clearcoatMap,Re=ge&&!!m.clearcoatNormalMap,Ue=ge&&!!m.clearcoatRoughnessMap,Ge=A&&!!m.iridescenceMap,Je=A&&!!m.iridescenceThicknessMap,Ve=oe&&!!m.sheenColorMap,Xe=oe&&!!m.sheenRoughnessMap,ct=!!m.specularMap,qt=!!m.specularColorMap,Ke=!!m.specularIntensityMap,At=ne&&!!m.transmissionMap,mt=ne&&!!m.thicknessMap,Tr=!!m.gradientMap,di=!!m.alphaMap,bi=m.alphaTest>0,Cn=!!m.alphaHash,gn=!!m.extensions,He=!!L.attributes.uv1,ve=!!L.attributes.uv2,nr=!!L.attributes.uv3,Dn=Ki;return m.toneMapped&&(le!==null&&le.isXRRenderTarget!==!0||(Dn=n.toneMapping)),{isWebGL2:h,shaderID:q,shaderType:m.type,shaderName:m.name,vertexShader:ee,fragmentShader:ae,defines:m.defines,customVertexShaderID:_e,customFragmentShaderID:Ce,isRawShaderMaterial:m.isRawShaderMaterial===!0,glslVersion:m.glslVersion,precision:f,batching:te,instancing:me,instancingColor:me&&T.instanceColor!==null,supportsVertexTextures:u,outputColorSpace:le===null?n.outputColorSpace:le.isXRRenderTarget===!0?le.texture.colorSpace:Bi,map:he,matcap:pe,envMap:C,envMapMode:C&&X.mapping,envMapCubeUVHeight:H,aoMap:R,lightMap:W,bumpMap:re,normalMap:G,displacementMap:u&&K,emissiveMap:j,normalMapObjectSpace:G&&m.normalMapType===1,normalMapTangentSpace:G&&m.normalMapType===0,metalnessMap:Y,roughnessMap:$,anisotropy:fe,anisotropyMap:J,clearcoat:ge,clearcoatMap:ye,clearcoatNormalMap:Re,clearcoatRoughnessMap:Ue,iridescence:A,iridescenceMap:Ge,iridescenceThicknessMap:Je,sheen:oe,sheenColorMap:Ve,sheenRoughnessMap:Xe,specularMap:ct,specularColorMap:qt,specularIntensityMap:Ke,transmission:ne,transmissionMap:At,thicknessMap:mt,gradientMap:Tr,opaque:m.transparent===!1&&m.blending===1,alphaMap:di,alphaTest:bi,alphaHash:Cn,combine:m.combine,mapUv:he&&b(m.map.channel),aoMapUv:R&&b(m.aoMap.channel),lightMapUv:W&&b(m.lightMap.channel),bumpMapUv:re&&b(m.bumpMap.channel),normalMapUv:G&&b(m.normalMap.channel),displacementMapUv:K&&b(m.displacementMap.channel),emissiveMapUv:j&&b(m.emissiveMap.channel),metalnessMapUv:Y&&b(m.metalnessMap.channel),roughnessMapUv:$&&b(m.roughnessMap.channel),anisotropyMapUv:J&&b(m.anisotropyMap.channel),clearcoatMapUv:ye&&b(m.clearcoatMap.channel),clearcoatNormalMapUv:Re&&b(m.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ue&&b(m.clearcoatRoughnessMap.channel),iridescenceMapUv:Ge&&b(m.iridescenceMap.channel),iridescenceThicknessMapUv:Je&&b(m.iridescenceThicknessMap.channel),sheenColorMapUv:Ve&&b(m.sheenColorMap.channel),sheenRoughnessMapUv:Xe&&b(m.sheenRoughnessMap.channel),specularMapUv:ct&&b(m.specularMap.channel),specularColorMapUv:qt&&b(m.specularColorMap.channel),specularIntensityMapUv:Ke&&b(m.specularIntensityMap.channel),transmissionMapUv:At&&b(m.transmissionMap.channel),thicknessMapUv:mt&&b(m.thicknessMap.channel),alphaMapUv:di&&b(m.alphaMap.channel),vertexTangents:!!L.attributes.tangent&&(G||fe),vertexColors:m.vertexColors,vertexAlphas:m.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,vertexUv1s:He,vertexUv2s:ve,vertexUv3s:nr,pointsUvs:T.isPoints===!0&&!!L.attributes.uv&&(he||di),fog:!!P,useFog:m.fog===!0,fogExp2:P&&P.isFogExp2,flatShading:m.flatShading===!0,sizeAttenuation:m.sizeAttenuation===!0,logarithmicDepthBuffer:p,skinning:T.isSkinnedMesh===!0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:k,morphTextureStride:ue,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:m.dithering,shadowMapEnabled:n.shadowMap.enabled&&v.length>0,shadowMapType:n.shadowMap.type,toneMapping:Dn,useLegacyLights:n._useLegacyLights,decodeVideoTexture:he&&m.map.isVideoTexture===!0&&Ft.getTransfer(m.map.colorSpace)===kt,premultipliedAlpha:m.premultipliedAlpha,doubleSided:m.side===2,flipSided:m.side===Mn,useDepthPacking:m.depthPacking>=0,depthPacking:m.depthPacking||0,index0AttributeName:m.index0AttributeName,extensionDerivatives:gn&&m.extensions.derivatives===!0,extensionFragDepth:gn&&m.extensions.fragDepth===!0,extensionDrawBuffers:gn&&m.extensions.drawBuffers===!0,extensionShaderTextureLOD:gn&&m.extensions.shaderTextureLOD===!0,extensionClipCullDistance:gn&&m.extensions.clipCullDistance&&i.has("WEBGL_clip_cull_distance"),rendererExtensionFragDepth:h||i.has("EXT_frag_depth"),rendererExtensionDrawBuffers:h||i.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:h||i.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:m.customProgramCacheKey()}},getProgramCacheKey:function(m){let y=[];if(m.shaderID?y.push(m.shaderID):(y.push(m.customVertexShaderID),y.push(m.customFragmentShaderID)),m.defines!==void 0)for(let v in m.defines)y.push(v),y.push(m.defines[v]);return m.isRawShaderMaterial===!1&&((function(v,M){v.push(M.precision),v.push(M.outputColorSpace),v.push(M.envMapMode),v.push(M.envMapCubeUVHeight),v.push(M.mapUv),v.push(M.alphaMapUv),v.push(M.lightMapUv),v.push(M.aoMapUv),v.push(M.bumpMapUv),v.push(M.normalMapUv),v.push(M.displacementMapUv),v.push(M.emissiveMapUv),v.push(M.metalnessMapUv),v.push(M.roughnessMapUv),v.push(M.anisotropyMapUv),v.push(M.clearcoatMapUv),v.push(M.clearcoatNormalMapUv),v.push(M.clearcoatRoughnessMapUv),v.push(M.iridescenceMapUv),v.push(M.iridescenceThicknessMapUv),v.push(M.sheenColorMapUv),v.push(M.sheenRoughnessMapUv),v.push(M.specularMapUv),v.push(M.specularColorMapUv),v.push(M.specularIntensityMapUv),v.push(M.transmissionMapUv),v.push(M.thicknessMapUv),v.push(M.combine),v.push(M.fogExp2),v.push(M.sizeAttenuation),v.push(M.morphTargetsCount),v.push(M.morphAttributeCount),v.push(M.numDirLights),v.push(M.numPointLights),v.push(M.numSpotLights),v.push(M.numSpotLightMaps),v.push(M.numHemiLights),v.push(M.numRectAreaLights),v.push(M.numDirLightShadows),v.push(M.numPointLightShadows),v.push(M.numSpotLightShadows),v.push(M.numSpotLightShadowsWithMaps),v.push(M.numLightProbes),v.push(M.shadowMapType),v.push(M.toneMapping),v.push(M.numClippingPlanes),v.push(M.numClipIntersection),v.push(M.depthPacking)})(y,m),(function(v,M){o.disableAll(),M.isWebGL2&&o.enable(0),M.supportsVertexTextures&&o.enable(1),M.instancing&&o.enable(2),M.instancingColor&&o.enable(3),M.matcap&&o.enable(4),M.envMap&&o.enable(5),M.normalMapObjectSpace&&o.enable(6),M.normalMapTangentSpace&&o.enable(7),M.clearcoat&&o.enable(8),M.iridescence&&o.enable(9),M.alphaTest&&o.enable(10),M.vertexColors&&o.enable(11),M.vertexAlphas&&o.enable(12),M.vertexUv1s&&o.enable(13),M.vertexUv2s&&o.enable(14),M.vertexUv3s&&o.enable(15),M.vertexTangents&&o.enable(16),M.anisotropy&&o.enable(17),M.alphaHash&&o.enable(18),M.batching&&o.enable(19),v.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.skinning&&o.enable(4),M.morphTargets&&o.enable(5),M.morphNormals&&o.enable(6),M.morphColors&&o.enable(7),M.premultipliedAlpha&&o.enable(8),M.shadowMapEnabled&&o.enable(9),M.useLegacyLights&&o.enable(10),M.doubleSided&&o.enable(11),M.flipSided&&o.enable(12),M.useDepthPacking&&o.enable(13),M.dithering&&o.enable(14),M.transmission&&o.enable(15),M.sheen&&o.enable(16),M.opaque&&o.enable(17),M.pointsUvs&&o.enable(18),M.decodeVideoTexture&&o.enable(19),v.push(o.mask)})(y,m),y.push(n.outputColorSpace)),y.push(m.customProgramCacheKey),y.join()},getUniforms:function(m){let y=g[m.type],v;if(y){let M=mi[y];v=Ta.clone(M.uniforms)}else v=m.uniforms;return v},acquireProgram:function(m,y){let v;for(let M=0,T=c.length;M<T;M++){let P=c[M];if(P.cacheKey===y){v=P,++v.usedTimes;break}}return v===void 0&&(v=new Vf(n,y,m,a),c.push(v)),v},releaseProgram:function(m){if(--m.usedTimes==0){let y=c.indexOf(m);c[y]=c[c.length-1],c.pop(),m.destroy()}},releaseShaderCache:function(m){l.remove(m)},programs:c,dispose:function(){l.dispose()}}}function jf(){let n=new WeakMap;return{get:function(e){let t=n.get(e);return t===void 0&&(t={},n.set(e,t)),t},remove:function(e){n.delete(e)},update:function(e,t,i){n.get(e)[t]=i},dispose:function(){n=new WeakMap}}}function Yf(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function Xd(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function jd(){let n=[],e=0,t=[],i=[],r=[];function a(s,o,l,c,h,p){let u=n[e];return u===void 0?(u={id:s.id,object:s,geometry:o,material:l,groupOrder:c,renderOrder:s.renderOrder,z:h,group:p},n[e]=u):(u.id=s.id,u.object=s,u.geometry=o,u.material=l,u.groupOrder=c,u.renderOrder=s.renderOrder,u.z=h,u.group=p),e++,u}return{opaque:t,transmissive:i,transparent:r,init:function(){e=0,t.length=0,i.length=0,r.length=0},push:function(s,o,l,c,h,p){let u=a(s,o,l,c,h,p);l.transmission>0?i.push(u):l.transparent===!0?r.push(u):t.push(u)},unshift:function(s,o,l,c,h,p){let u=a(s,o,l,c,h,p);l.transmission>0?i.unshift(u):l.transparent===!0?r.unshift(u):t.unshift(u)},finish:function(){for(let s=e,o=n.length;s<o;s++){let l=n[s];if(l.id===null)break;l.id=null,l.object=null,l.geometry=null,l.material=null,l.group=null}},sort:function(s,o){t.length>1&&t.sort(s||Yf),i.length>1&&i.sort(o||Xd),r.length>1&&r.sort(o||Xd)}}}function qf(){let n=new WeakMap;return{get:function(e,t){let i=n.get(e),r;return i===void 0?(r=new jd,n.set(e,[r])):t>=i.length?(r=new jd,i.push(r)):r=i[t],r},dispose:function(){n=new WeakMap}}}function Zf(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new D,color:new qe};break;case"SpotLight":t={position:new D,direction:new D,color:new qe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new D,color:new qe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new D,skyColor:new qe,groundColor:new qe};break;case"RectAreaLight":t={color:new qe,position:new D,halfWidth:new D,halfHeight:new D}}return n[e.id]=t,t}}}var Jf=0;function Kf(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function Qf(n,e){let t=new Zf,i=(function(){let l={};return{get:function(c){if(l[c.id]!==void 0)return l[c.id];let h;switch(c.type){case"DirectionalLight":case"SpotLight":h={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ee};break;case"PointLight":h={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ee,shadowCameraNear:1,shadowCameraFar:1e3}}return l[c.id]=h,h}}})(),r={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)r.probe.push(new D);let a=new D,s=new bt,o=new bt;return{setup:function(l,c){let h=0,p=0,u=0;for(let q=0;q<9;q++)r.probe[q].set(0,0,0);let f=0,g=0,b=0,m=0,y=0,v=0,M=0,T=0,P=0,L=0,O=0;l.sort(Kf);let X=c===!0?Math.PI:1;for(let q=0,ie=l.length;q<ie;q++){let k=l[q],ee=k.color,ae=k.intensity,_e=k.distance,Ce=k.shadow&&k.shadow.map?k.shadow.map.texture:null;if(k.isAmbientLight)h+=ee.r*ae*X,p+=ee.g*ae*X,u+=ee.b*ae*X;else if(k.isLightProbe){for(let ue=0;ue<9;ue++)r.probe[ue].addScaledVector(k.sh.coefficients[ue],ae);O++}else if(k.isDirectionalLight){let ue=t.get(k);if(ue.color.copy(k.color).multiplyScalar(k.intensity*X),k.castShadow){let le=k.shadow,me=i.get(k);me.shadowBias=le.bias,me.shadowNormalBias=le.normalBias,me.shadowRadius=le.radius,me.shadowMapSize=le.mapSize,r.directionalShadow[f]=me,r.directionalShadowMap[f]=Ce,r.directionalShadowMatrix[f]=k.shadow.matrix,v++}r.directional[f]=ue,f++}else if(k.isSpotLight){let ue=t.get(k);ue.position.setFromMatrixPosition(k.matrixWorld),ue.color.copy(ee).multiplyScalar(ae*X),ue.distance=_e,ue.coneCos=Math.cos(k.angle),ue.penumbraCos=Math.cos(k.angle*(1-k.penumbra)),ue.decay=k.decay,r.spot[b]=ue;let le=k.shadow;if(k.map&&(r.spotLightMap[P]=k.map,P++,le.updateMatrices(k),k.castShadow&&L++),r.spotLightMatrix[b]=le.matrix,k.castShadow){let me=i.get(k);me.shadowBias=le.bias,me.shadowNormalBias=le.normalBias,me.shadowRadius=le.radius,me.shadowMapSize=le.mapSize,r.spotShadow[b]=me,r.spotShadowMap[b]=Ce,T++}b++}else if(k.isRectAreaLight){let ue=t.get(k);ue.color.copy(ee).multiplyScalar(ae),ue.halfWidth.set(.5*k.width,0,0),ue.halfHeight.set(0,.5*k.height,0),r.rectArea[m]=ue,m++}else if(k.isPointLight){let ue=t.get(k);if(ue.color.copy(k.color).multiplyScalar(k.intensity*X),ue.distance=k.distance,ue.decay=k.decay,k.castShadow){let le=k.shadow,me=i.get(k);me.shadowBias=le.bias,me.shadowNormalBias=le.normalBias,me.shadowRadius=le.radius,me.shadowMapSize=le.mapSize,me.shadowCameraNear=le.camera.near,me.shadowCameraFar=le.camera.far,r.pointShadow[g]=me,r.pointShadowMap[g]=Ce,r.pointShadowMatrix[g]=k.shadow.matrix,M++}r.point[g]=ue,g++}else if(k.isHemisphereLight){let ue=t.get(k);ue.skyColor.copy(k.color).multiplyScalar(ae*X),ue.groundColor.copy(k.groundColor).multiplyScalar(ae*X),r.hemi[y]=ue,y++}}m>0&&(e.isWebGL2?n.has("OES_texture_float_linear")===!0?(r.rectAreaLTC1=Oe.LTC_FLOAT_1,r.rectAreaLTC2=Oe.LTC_FLOAT_2):(r.rectAreaLTC1=Oe.LTC_HALF_1,r.rectAreaLTC2=Oe.LTC_HALF_2):n.has("OES_texture_float_linear")===!0?(r.rectAreaLTC1=Oe.LTC_FLOAT_1,r.rectAreaLTC2=Oe.LTC_FLOAT_2):n.has("OES_texture_half_float_linear")===!0?(r.rectAreaLTC1=Oe.LTC_HALF_1,r.rectAreaLTC2=Oe.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),r.ambient[0]=h,r.ambient[1]=p,r.ambient[2]=u;let H=r.hash;H.directionalLength===f&&H.pointLength===g&&H.spotLength===b&&H.rectAreaLength===m&&H.hemiLength===y&&H.numDirectionalShadows===v&&H.numPointShadows===M&&H.numSpotShadows===T&&H.numSpotMaps===P&&H.numLightProbes===O||(r.directional.length=f,r.spot.length=b,r.rectArea.length=m,r.point.length=g,r.hemi.length=y,r.directionalShadow.length=v,r.directionalShadowMap.length=v,r.pointShadow.length=M,r.pointShadowMap.length=M,r.spotShadow.length=T,r.spotShadowMap.length=T,r.directionalShadowMatrix.length=v,r.pointShadowMatrix.length=M,r.spotLightMatrix.length=T+P-L,r.spotLightMap.length=P,r.numSpotLightShadowsWithMaps=L,r.numLightProbes=O,H.directionalLength=f,H.pointLength=g,H.spotLength=b,H.rectAreaLength=m,H.hemiLength=y,H.numDirectionalShadows=v,H.numPointShadows=M,H.numSpotShadows=T,H.numSpotMaps=P,H.numLightProbes=O,r.version=Jf++)},setupView:function(l,c){let h=0,p=0,u=0,f=0,g=0,b=c.matrixWorldInverse;for(let m=0,y=l.length;m<y;m++){let v=l[m];if(v.isDirectionalLight){let M=r.directional[h];M.direction.setFromMatrixPosition(v.matrixWorld),a.setFromMatrixPosition(v.target.matrixWorld),M.direction.sub(a),M.direction.transformDirection(b),h++}else if(v.isSpotLight){let M=r.spot[u];M.position.setFromMatrixPosition(v.matrixWorld),M.position.applyMatrix4(b),M.direction.setFromMatrixPosition(v.matrixWorld),a.setFromMatrixPosition(v.target.matrixWorld),M.direction.sub(a),M.direction.transformDirection(b),u++}else if(v.isRectAreaLight){let M=r.rectArea[f];M.position.setFromMatrixPosition(v.matrixWorld),M.position.applyMatrix4(b),o.identity(),s.copy(v.matrixWorld),s.premultiply(b),o.extractRotation(s),M.halfWidth.set(.5*v.width,0,0),M.halfHeight.set(0,.5*v.height,0),M.halfWidth.applyMatrix4(o),M.halfHeight.applyMatrix4(o),f++}else if(v.isPointLight){let M=r.point[p];M.position.setFromMatrixPosition(v.matrixWorld),M.position.applyMatrix4(b),p++}else if(v.isHemisphereLight){let M=r.hemi[g];M.direction.setFromMatrixPosition(v.matrixWorld),M.direction.transformDirection(b),g++}}},state:r}}function Yd(n,e){let t=new Qf(n,e),i=[],r=[];return{init:function(){i.length=0,r.length=0},state:{lightsArray:i,shadowsArray:r,lights:t},setupLights:function(a){t.setup(i,a)},setupLightsView:function(a){t.setupView(i,a)},pushLight:function(a){i.push(a)},pushShadow:function(a){r.push(a)}}}function $f(n,e){let t=new WeakMap;return{get:function(i,r=0){let a=t.get(i),s;return a===void 0?(s=new Yd(n,e),t.set(i,[s])):r>=a.length?(s=new Yd(n,e),a.push(s)):s=a[r],s},dispose:function(){t=new WeakMap}}}var yc=class extends Mi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},_c=class extends Mi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function em(n,e,t){let i=new fa,r=new Ee,a=new Ee,s=new Ot,o=new yc({depthPacking:3201}),l=new _c,c={},h=t.maxTextureSize,p={[$i]:Mn,[Mn]:$i,2:2},u=new en({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ee},radius:{value:4}},vertexShader:`void main() {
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
}`}),f=u.clone();f.defines.HORIZONTAL_PASS=1;let g=new St;g.setAttribute("position",new xt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new st(g,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=mu;let y=this.type;function v(L,O){let X=e.update(b);u.defines.VSM_SAMPLES!==L.blurSamples&&(u.defines.VSM_SAMPLES=L.blurSamples,f.defines.VSM_SAMPLES=L.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),L.mapPass===null&&(L.mapPass=new Rn(r.x,r.y)),u.uniforms.shadow_pass.value=L.map.texture,u.uniforms.resolution.value=L.mapSize,u.uniforms.radius.value=L.radius,n.setRenderTarget(L.mapPass),n.clear(),n.renderBufferDirect(O,null,X,u,b,null),f.uniforms.shadow_pass.value=L.mapPass.texture,f.uniforms.resolution.value=L.mapSize,f.uniforms.radius.value=L.radius,n.setRenderTarget(L.map),n.clear(),n.renderBufferDirect(O,null,X,f,b,null)}function M(L,O,X,H){let q=null,ie=X.isPointLight===!0?L.customDistanceMaterial:L.customDepthMaterial;if(ie!==void 0)q=ie;else if(q=X.isPointLight===!0?l:o,n.localClippingEnabled&&O.clipShadows===!0&&Array.isArray(O.clippingPlanes)&&O.clippingPlanes.length!==0||O.displacementMap&&O.displacementScale!==0||O.alphaMap&&O.alphaTest>0||O.map&&O.alphaTest>0){let k=q.uuid,ee=O.uuid,ae=c[k];ae===void 0&&(ae={},c[k]=ae);let _e=ae[ee];_e===void 0&&(_e=q.clone(),ae[ee]=_e,O.addEventListener("dispose",P)),q=_e}return q.visible=O.visible,q.wireframe=O.wireframe,q.side=H===Di?O.shadowSide!==null?O.shadowSide:O.side:O.shadowSide!==null?O.shadowSide:p[O.side],q.alphaMap=O.alphaMap,q.alphaTest=O.alphaTest,q.map=O.map,q.clipShadows=O.clipShadows,q.clippingPlanes=O.clippingPlanes,q.clipIntersection=O.clipIntersection,q.displacementMap=O.displacementMap,q.displacementScale=O.displacementScale,q.displacementBias=O.displacementBias,q.wireframeLinewidth=O.wireframeLinewidth,q.linewidth=O.linewidth,X.isPointLight===!0&&q.isMeshDistanceMaterial===!0&&(n.properties.get(q).light=X),q}function T(L,O,X,H,q){if(L.visible===!1)return;if(L.layers.test(O.layers)&&(L.isMesh||L.isLine||L.isPoints)&&(L.castShadow||L.receiveShadow&&q===Di)&&(!L.frustumCulled||i.intersectsObject(L))){L.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,L.matrixWorld);let k=e.update(L),ee=L.material;if(Array.isArray(ee)){let ae=k.groups;for(let _e=0,Ce=ae.length;_e<Ce;_e++){let ue=ae[_e],le=ee[ue.materialIndex];if(le&&le.visible){let me=M(L,le,H,q);L.onBeforeShadow(n,L,O,X,k,me,ue),n.renderBufferDirect(X,null,k,me,L,ue),L.onAfterShadow(n,L,O,X,k,me,ue)}}}else if(ee.visible){let ae=M(L,ee,H,q);L.onBeforeShadow(n,L,O,X,k,ae,null),n.renderBufferDirect(X,null,k,ae,L,null),L.onAfterShadow(n,L,O,X,k,ae,null)}}let ie=L.children;for(let k=0,ee=ie.length;k<ee;k++)T(ie[k],O,X,H,q)}function P(L){L.target.removeEventListener("dispose",P);for(let O in c){let X=c[O],H=L.target.uuid;H in X&&(X[H].dispose(),delete X[H])}}this.render=function(L,O,X){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||L.length===0)return;let H=n.getRenderTarget(),q=n.getActiveCubeFace(),ie=n.getActiveMipmapLevel(),k=n.state;k.setBlending(0),k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);let ee=y!==Di&&this.type===Di,ae=y===Di&&this.type!==Di;for(let _e=0,Ce=L.length;_e<Ce;_e++){let ue=L[_e],le=ue.shadow;if(le===void 0){console.warn("THREE.WebGLShadowMap:",ue,"has no shadow.");continue}if(le.autoUpdate===!1&&le.needsUpdate===!1)continue;r.copy(le.mapSize);let me=le.getFrameExtents();if(r.multiply(me),a.copy(le.mapSize),(r.x>h||r.y>h)&&(r.x>h&&(a.x=Math.floor(h/me.x),r.x=a.x*me.x,le.mapSize.x=a.x),r.y>h&&(a.y=Math.floor(h/me.y),r.y=a.y*me.y,le.mapSize.y=a.y)),le.map===null||ee===!0||ae===!0){let he=this.type!==Di?{minFilter:An,magFilter:An}:{};le.map!==null&&le.map.dispose(),le.map=new Rn(r.x,r.y,he),le.map.texture.name=ue.name+".shadowMap",le.camera.updateProjectionMatrix()}n.setRenderTarget(le.map),n.clear();let te=le.getViewportCount();for(let he=0;he<te;he++){let pe=le.getViewport(he);s.set(a.x*pe.x,a.y*pe.y,a.x*pe.z,a.y*pe.w),k.viewport(s),le.updateMatrices(ue,he),i=le.getFrustum(),T(O,X,le.camera,ue,this.type)}le.isPointLightShadow!==!0&&this.type===Di&&v(le,X),le.needsUpdate=!1}y=this.type,m.needsUpdate=!1,n.setRenderTarget(H,q,ie)}}function tm(n,e,t){let i=t.isWebGL2,r=new function(){let A=!1,oe=new Ot,ne=null,J=new Ot(0,0,0,0);return{setMask:function(ye){ne===ye||A||(n.colorMask(ye,ye,ye,ye),ne=ye)},setLocked:function(ye){A=ye},setClear:function(ye,Re,Ue,Ge,Je){Je===!0&&(ye*=Ge,Re*=Ge,Ue*=Ge),oe.set(ye,Re,Ue,Ge),J.equals(oe)===!1&&(n.clearColor(ye,Re,Ue,Ge),J.copy(oe))},reset:function(){A=!1,ne=null,J.set(-1,0,0,0)}}},a=new function(){let A=!1,oe=null,ne=null,J=null;return{setTest:function(ye){ye?re(n.DEPTH_TEST):G(n.DEPTH_TEST)},setMask:function(ye){oe===ye||A||(n.depthMask(ye),oe=ye)},setFunc:function(ye){if(ne!==ye){switch(ye){case 0:n.depthFunc(n.NEVER);break;case 1:n.depthFunc(n.ALWAYS);break;case 2:n.depthFunc(n.LESS);break;case 3:default:n.depthFunc(n.LEQUAL);break;case 4:n.depthFunc(n.EQUAL);break;case 5:n.depthFunc(n.GEQUAL);break;case 6:n.depthFunc(n.GREATER);break;case 7:n.depthFunc(n.NOTEQUAL)}ne=ye}},setLocked:function(ye){A=ye},setClear:function(ye){J!==ye&&(n.clearDepth(ye),J=ye)},reset:function(){A=!1,oe=null,ne=null,J=null}}},s=new function(){let A=!1,oe=null,ne=null,J=null,ye=null,Re=null,Ue=null,Ge=null,Je=null;return{setTest:function(Ve){A||(Ve?re(n.STENCIL_TEST):G(n.STENCIL_TEST))},setMask:function(Ve){oe===Ve||A||(n.stencilMask(Ve),oe=Ve)},setFunc:function(Ve,Xe,ct){ne===Ve&&J===Xe&&ye===ct||(n.stencilFunc(Ve,Xe,ct),ne=Ve,J=Xe,ye=ct)},setOp:function(Ve,Xe,ct){Re===Ve&&Ue===Xe&&Ge===ct||(n.stencilOp(Ve,Xe,ct),Re=Ve,Ue=Xe,Ge=ct)},setLocked:function(Ve){A=Ve},setClear:function(Ve){Je!==Ve&&(n.clearStencil(Ve),Je=Ve)},reset:function(){A=!1,oe=null,ne=null,J=null,ye=null,Re=null,Ue=null,Ge=null,Je=null}}},o=new WeakMap,l=new WeakMap,c={},h={},p=new WeakMap,u=[],f=null,g=!1,b=null,m=null,y=null,v=null,M=null,T=null,P=null,L=new qe(0,0,0),O=0,X=!1,H=null,q=null,ie=null,k=null,ee=null,ae=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),_e=!1,Ce=0,ue=n.getParameter(n.VERSION);ue.indexOf("WebGL")!==-1?(Ce=parseFloat(/^WebGL (\d)/.exec(ue)[1]),_e=Ce>=1):ue.indexOf("OpenGL ES")!==-1&&(Ce=parseFloat(/^OpenGL ES (\d)/.exec(ue)[1]),_e=Ce>=2);let le=null,me={},te=n.getParameter(n.SCISSOR_BOX),he=n.getParameter(n.VIEWPORT),pe=new Ot().fromArray(te),C=new Ot().fromArray(he);function R(A,oe,ne,J){let ye=new Uint8Array(4),Re=n.createTexture();n.bindTexture(A,Re),n.texParameteri(A,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(A,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ue=0;Ue<ne;Ue++)!i||A!==n.TEXTURE_3D&&A!==n.TEXTURE_2D_ARRAY?n.texImage2D(oe+Ue,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ye):n.texImage3D(oe,0,n.RGBA,1,1,J,0,n.RGBA,n.UNSIGNED_BYTE,ye);return Re}let W={};function re(A){c[A]!==!0&&(n.enable(A),c[A]=!0)}function G(A){c[A]!==!1&&(n.disable(A),c[A]=!1)}W[n.TEXTURE_2D]=R(n.TEXTURE_2D,n.TEXTURE_2D,1),W[n.TEXTURE_CUBE_MAP]=R(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),i&&(W[n.TEXTURE_2D_ARRAY]=R(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),W[n.TEXTURE_3D]=R(n.TEXTURE_3D,n.TEXTURE_3D,1,1)),r.setClear(0,0,0,1),a.setClear(1),s.setClear(0),re(n.DEPTH_TEST),a.setFunc(3),$(!1),fe(1),re(n.CULL_FACE),Y(0);let K={[pr]:n.FUNC_ADD,101:n.FUNC_SUBTRACT,102:n.FUNC_REVERSE_SUBTRACT};if(i)K[103]=n.MIN,K[104]=n.MAX;else{let A=e.get("EXT_blend_minmax");A!==null&&(K[103]=A.MIN_EXT,K[104]=A.MAX_EXT)}let j={200:n.ZERO,201:n.ONE,202:n.SRC_COLOR,[$l]:n.SRC_ALPHA,210:n.SRC_ALPHA_SATURATE,208:n.DST_COLOR,206:n.DST_ALPHA,203:n.ONE_MINUS_SRC_COLOR,[ec]:n.ONE_MINUS_SRC_ALPHA,209:n.ONE_MINUS_DST_COLOR,207:n.ONE_MINUS_DST_ALPHA,211:n.CONSTANT_COLOR,212:n.ONE_MINUS_CONSTANT_COLOR,213:n.CONSTANT_ALPHA,214:n.ONE_MINUS_CONSTANT_ALPHA};function Y(A,oe,ne,J,ye,Re,Ue,Ge,Je,Ve){if(A!==0){if(g===!1&&(re(n.BLEND),g=!0),A===5)ye=ye||oe,Re=Re||ne,Ue=Ue||J,oe===m&&ye===M||(n.blendEquationSeparate(K[oe],K[ye]),m=oe,M=ye),ne===y&&J===v&&Re===T&&Ue===P||(n.blendFuncSeparate(j[ne],j[J],j[Re],j[Ue]),y=ne,v=J,T=Re,P=Ue),Ge.equals(L)!==!1&&Je===O||(n.blendColor(Ge.r,Ge.g,Ge.b,Je),L.copy(Ge),O=Je),b=A,X=!1;else if(A!==b||Ve!==X){if(m===pr&&M===pr||(n.blendEquation(n.FUNC_ADD),m=pr,M=pr),Ve)switch(A){case 1:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case 2:n.blendFunc(n.ONE,n.ONE);break;case 3:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case 4:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",A)}else switch(A){case 1:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case 2:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case 3:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case 4:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",A)}y=null,v=null,T=null,P=null,L.set(0,0,0),O=0,b=A,X=Ve}}else g===!0&&(G(n.BLEND),g=!1)}function $(A){H!==A&&(A?n.frontFace(n.CW):n.frontFace(n.CCW),H=A)}function fe(A){A!==0?(re(n.CULL_FACE),A!==q&&(A===1?n.cullFace(n.BACK):A===2?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):G(n.CULL_FACE),q=A}function ge(A,oe,ne){A?(re(n.POLYGON_OFFSET_FILL),k===oe&&ee===ne||(n.polygonOffset(oe,ne),k=oe,ee=ne)):G(n.POLYGON_OFFSET_FILL)}return{buffers:{color:r,depth:a,stencil:s},enable:re,disable:G,bindFramebuffer:function(A,oe){return h[A]!==oe&&(n.bindFramebuffer(A,oe),h[A]=oe,i&&(A===n.DRAW_FRAMEBUFFER&&(h[n.FRAMEBUFFER]=oe),A===n.FRAMEBUFFER&&(h[n.DRAW_FRAMEBUFFER]=oe)),!0)},drawBuffers:function(A,oe){let ne=u,J=!1;if(A)if(ne=p.get(oe),ne===void 0&&(ne=[],p.set(oe,ne)),A.isWebGLMultipleRenderTargets){let ye=A.texture;if(ne.length!==ye.length||ne[0]!==n.COLOR_ATTACHMENT0){for(let Re=0,Ue=ye.length;Re<Ue;Re++)ne[Re]=n.COLOR_ATTACHMENT0+Re;ne.length=ye.length,J=!0}}else ne[0]!==n.COLOR_ATTACHMENT0&&(ne[0]=n.COLOR_ATTACHMENT0,J=!0);else ne[0]!==n.BACK&&(ne[0]=n.BACK,J=!0);J&&(t.isWebGL2?n.drawBuffers(ne):e.get("WEBGL_draw_buffers").drawBuffersWEBGL(ne))},useProgram:function(A){return f!==A&&(n.useProgram(A),f=A,!0)},setBlending:Y,setMaterial:function(A,oe){A.side===2?G(n.CULL_FACE):re(n.CULL_FACE);let ne=A.side===Mn;oe&&(ne=!ne),$(ne),A.blending===1&&A.transparent===!1?Y(0):Y(A.blending,A.blendEquation,A.blendSrc,A.blendDst,A.blendEquationAlpha,A.blendSrcAlpha,A.blendDstAlpha,A.blendColor,A.blendAlpha,A.premultipliedAlpha),a.setFunc(A.depthFunc),a.setTest(A.depthTest),a.setMask(A.depthWrite),r.setMask(A.colorWrite);let J=A.stencilWrite;s.setTest(J),J&&(s.setMask(A.stencilWriteMask),s.setFunc(A.stencilFunc,A.stencilRef,A.stencilFuncMask),s.setOp(A.stencilFail,A.stencilZFail,A.stencilZPass)),ge(A.polygonOffset,A.polygonOffsetFactor,A.polygonOffsetUnits),A.alphaToCoverage===!0?re(n.SAMPLE_ALPHA_TO_COVERAGE):G(n.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:$,setCullFace:fe,setLineWidth:function(A){A!==ie&&(_e&&n.lineWidth(A),ie=A)},setPolygonOffset:ge,setScissorTest:function(A){A?re(n.SCISSOR_TEST):G(n.SCISSOR_TEST)},activeTexture:function(A){A===void 0&&(A=n.TEXTURE0+ae-1),le!==A&&(n.activeTexture(A),le=A)},bindTexture:function(A,oe,ne){ne===void 0&&(ne=le===null?n.TEXTURE0+ae-1:le);let J=me[ne];J===void 0&&(J={type:void 0,texture:void 0},me[ne]=J),J.type===A&&J.texture===oe||(le!==ne&&(n.activeTexture(ne),le=ne),n.bindTexture(A,oe||W[A]),J.type=A,J.texture=oe)},unbindTexture:function(){let A=me[le];A!==void 0&&A.type!==void 0&&(n.bindTexture(A.type,null),A.type=void 0,A.texture=void 0)},compressedTexImage2D:function(){try{n.compressedTexImage2D.apply(n,arguments)}catch(A){console.error("THREE.WebGLState:",A)}},compressedTexImage3D:function(){try{n.compressedTexImage3D.apply(n,arguments)}catch(A){console.error("THREE.WebGLState:",A)}},texImage2D:function(){try{n.texImage2D.apply(n,arguments)}catch(A){console.error("THREE.WebGLState:",A)}},texImage3D:function(){try{n.texImage3D.apply(n,arguments)}catch(A){console.error("THREE.WebGLState:",A)}},updateUBOMapping:function(A,oe){let ne=l.get(oe);ne===void 0&&(ne=new WeakMap,l.set(oe,ne));let J=ne.get(A);J===void 0&&(J=n.getUniformBlockIndex(oe,A.name),ne.set(A,J))},uniformBlockBinding:function(A,oe){let ne=l.get(oe).get(A);o.get(oe)!==ne&&(n.uniformBlockBinding(oe,ne,A.__bindingPointIndex),o.set(oe,ne))},texStorage2D:function(){try{n.texStorage2D.apply(n,arguments)}catch(A){console.error("THREE.WebGLState:",A)}},texStorage3D:function(){try{n.texStorage3D.apply(n,arguments)}catch(A){console.error("THREE.WebGLState:",A)}},texSubImage2D:function(){try{n.texSubImage2D.apply(n,arguments)}catch(A){console.error("THREE.WebGLState:",A)}},texSubImage3D:function(){try{n.texSubImage3D.apply(n,arguments)}catch(A){console.error("THREE.WebGLState:",A)}},compressedTexSubImage2D:function(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(A){console.error("THREE.WebGLState:",A)}},compressedTexSubImage3D:function(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(A){console.error("THREE.WebGLState:",A)}},scissor:function(A){pe.equals(A)===!1&&(n.scissor(A.x,A.y,A.z,A.w),pe.copy(A))},viewport:function(A){C.equals(A)===!1&&(n.viewport(A.x,A.y,A.z,A.w),C.copy(A))},reset:function(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),i===!0&&(n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null)),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),c={},le=null,me={},h={},p=new WeakMap,u=[],f=null,g=!1,b=null,m=null,y=null,v=null,M=null,T=null,P=null,L=new qe(0,0,0),O=0,X=!1,H=null,q=null,ie=null,k=null,ee=null,pe.set(0,0,n.canvas.width,n.canvas.height),C.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),s.reset()}}}function nm(n,e,t,i,r,a,s){let o=r.isWebGL2,l=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator<"u"&&/OculusBrowser/g.test(navigator.userAgent),h=new WeakMap,p,u=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(C,R){return f?new OffscreenCanvas(C,R):yo("canvas")}function b(C,R,W,re){let G=1;if((C.width>re||C.height>re)&&(G=re/Math.max(C.width,C.height)),G<1||R===!0){if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap){let K=R?vo:Math.floor,j=K(G*C.width),Y=K(G*C.height);p===void 0&&(p=g(j,Y));let $=W?g(j,Y):p;return $.width=j,$.height=Y,$.getContext("2d").drawImage(C,0,0,j,Y),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+C.width+"x"+C.height+") to ("+j+"x"+Y+")."),$}return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+C.width+"x"+C.height+")."),C}return C}function m(C){return oc(C.width)&&oc(C.height)}function y(C,R){return C.generateMipmaps&&R&&C.minFilter!==An&&C.minFilter!==Hn}function v(C){n.generateMipmap(C)}function M(C,R,W,re,G=!1){if(o===!1)return R;if(C!==null){if(n[C]!==void 0)return n[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let K=R;if(R===n.RED&&(W===n.FLOAT&&(K=n.R32F),W===n.HALF_FLOAT&&(K=n.R16F),W===n.UNSIGNED_BYTE&&(K=n.R8)),R===n.RED_INTEGER&&(W===n.UNSIGNED_BYTE&&(K=n.R8UI),W===n.UNSIGNED_SHORT&&(K=n.R16UI),W===n.UNSIGNED_INT&&(K=n.R32UI),W===n.BYTE&&(K=n.R8I),W===n.SHORT&&(K=n.R16I),W===n.INT&&(K=n.R32I)),R===n.RG&&(W===n.FLOAT&&(K=n.RG32F),W===n.HALF_FLOAT&&(K=n.RG16F),W===n.UNSIGNED_BYTE&&(K=n.RG8)),R===n.RGBA){let j=G?po:Ft.getTransfer(re);W===n.FLOAT&&(K=n.RGBA32F),W===n.HALF_FLOAT&&(K=n.RGBA16F),W===n.UNSIGNED_BYTE&&(K=j===kt?n.SRGB8_ALPHA8:n.RGBA8),W===n.UNSIGNED_SHORT_4_4_4_4&&(K=n.RGBA4),W===n.UNSIGNED_SHORT_5_5_5_1&&(K=n.RGB5_A1)}return K!==n.R16F&&K!==n.R32F&&K!==n.RG16F&&K!==n.RG32F&&K!==n.RGBA16F&&K!==n.RGBA32F||e.get("EXT_color_buffer_float"),K}function T(C,R,W){return y(C,W)===!0||C.isFramebufferTexture&&C.minFilter!==An&&C.minFilter!==Hn?Math.log2(Math.max(R.width,R.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?R.mipmaps.length:1}function P(C){return C===An||C===Dh||C===ml?n.NEAREST:n.LINEAR}function L(C){let R=C.target;R.removeEventListener("dispose",L),(function(W){let re=i.get(W);if(re.__webglInit===void 0)return;let G=W.source,K=u.get(G);if(K){let j=K[re.__cacheKey];j.usedTimes--,j.usedTimes===0&&X(W),Object.keys(K).length===0&&u.delete(G)}i.remove(W)})(R),R.isVideoTexture&&h.delete(R)}function O(C){let R=C.target;R.removeEventListener("dispose",O),(function(W){let re=W.texture,G=i.get(W),K=i.get(re);if(K.__webglTexture!==void 0&&(n.deleteTexture(K.__webglTexture),s.memory.textures--),W.depthTexture&&W.depthTexture.dispose(),W.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(G.__webglFramebuffer[j]))for(let Y=0;Y<G.__webglFramebuffer[j].length;Y++)n.deleteFramebuffer(G.__webglFramebuffer[j][Y]);else n.deleteFramebuffer(G.__webglFramebuffer[j]);G.__webglDepthbuffer&&n.deleteRenderbuffer(G.__webglDepthbuffer[j])}else{if(Array.isArray(G.__webglFramebuffer))for(let j=0;j<G.__webglFramebuffer.length;j++)n.deleteFramebuffer(G.__webglFramebuffer[j]);else n.deleteFramebuffer(G.__webglFramebuffer);if(G.__webglDepthbuffer&&n.deleteRenderbuffer(G.__webglDepthbuffer),G.__webglMultisampledFramebuffer&&n.deleteFramebuffer(G.__webglMultisampledFramebuffer),G.__webglColorRenderbuffer)for(let j=0;j<G.__webglColorRenderbuffer.length;j++)G.__webglColorRenderbuffer[j]&&n.deleteRenderbuffer(G.__webglColorRenderbuffer[j]);G.__webglDepthRenderbuffer&&n.deleteRenderbuffer(G.__webglDepthRenderbuffer)}if(W.isWebGLMultipleRenderTargets)for(let j=0,Y=re.length;j<Y;j++){let $=i.get(re[j]);$.__webglTexture&&(n.deleteTexture($.__webglTexture),s.memory.textures--),i.remove(re[j])}i.remove(re),i.remove(W)})(R)}function X(C){let R=i.get(C);n.deleteTexture(R.__webglTexture);let W=C.source;delete u.get(W)[R.__cacheKey],s.memory.textures--}let H=0;function q(C,R){let W=i.get(C);if(C.isVideoTexture&&(function(re){let G=s.render.frame;h.get(re)!==G&&(h.set(re,G),re.update())})(C),C.isRenderTargetTexture===!1&&C.version>0&&W.__version!==C.version){let re=C.image;if(re===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else{if(re.complete!==!1)return void Ce(W,C,R);console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete")}}t.bindTexture(n.TEXTURE_2D,W.__webglTexture,n.TEXTURE0+R)}let ie={[ns]:n.REPEAT,[Oi]:n.CLAMP_TO_EDGE,[ic]:n.MIRRORED_REPEAT},k={[An]:n.NEAREST,[Dh]:n.NEAREST_MIPMAP_NEAREST,[ml]:n.NEAREST_MIPMAP_LINEAR,[Hn]:n.LINEAR,[fp]:n.LINEAR_MIPMAP_NEAREST,[la]:n.LINEAR_MIPMAP_LINEAR},ee={512:n.NEVER,519:n.ALWAYS,513:n.LESS,515:n.LEQUAL,514:n.EQUAL,518:n.GEQUAL,516:n.GREATER,517:n.NOTEQUAL};function ae(C,R,W){if(W?(n.texParameteri(C,n.TEXTURE_WRAP_S,ie[R.wrapS]),n.texParameteri(C,n.TEXTURE_WRAP_T,ie[R.wrapT]),C!==n.TEXTURE_3D&&C!==n.TEXTURE_2D_ARRAY||n.texParameteri(C,n.TEXTURE_WRAP_R,ie[R.wrapR]),n.texParameteri(C,n.TEXTURE_MAG_FILTER,k[R.magFilter]),n.texParameteri(C,n.TEXTURE_MIN_FILTER,k[R.minFilter])):(n.texParameteri(C,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(C,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE),C!==n.TEXTURE_3D&&C!==n.TEXTURE_2D_ARRAY||n.texParameteri(C,n.TEXTURE_WRAP_R,n.CLAMP_TO_EDGE),R.wrapS===Oi&&R.wrapT===Oi||console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),n.texParameteri(C,n.TEXTURE_MAG_FILTER,P(R.magFilter)),n.texParameteri(C,n.TEXTURE_MIN_FILTER,P(R.minFilter)),R.minFilter!==An&&R.minFilter!==Hn&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),R.compareFunction&&(n.texParameteri(C,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(C,n.TEXTURE_COMPARE_FUNC,ee[R.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){let re=e.get("EXT_texture_filter_anisotropic");if(R.magFilter===An||R.minFilter!==ml&&R.minFilter!==la||R.type===Zi&&e.has("OES_texture_float_linear")===!1||o===!1&&R.type===ai&&e.has("OES_texture_half_float_linear")===!1)return;(R.anisotropy>1||i.get(R).__currentAnisotropy)&&(n.texParameterf(C,re.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(R.anisotropy,r.getMaxAnisotropy())),i.get(R).__currentAnisotropy=R.anisotropy)}}function _e(C,R){let W=!1;C.__webglInit===void 0&&(C.__webglInit=!0,R.addEventListener("dispose",L));let re=R.source,G=u.get(re);G===void 0&&(G={},u.set(re,G));let K=(function(j){let Y=[];return Y.push(j.wrapS),Y.push(j.wrapT),Y.push(j.wrapR||0),Y.push(j.magFilter),Y.push(j.minFilter),Y.push(j.anisotropy),Y.push(j.internalFormat),Y.push(j.format),Y.push(j.type),Y.push(j.generateMipmaps),Y.push(j.premultiplyAlpha),Y.push(j.flipY),Y.push(j.unpackAlignment),Y.push(j.colorSpace),Y.join()})(R);if(K!==C.__cacheKey){G[K]===void 0&&(G[K]={texture:n.createTexture(),usedTimes:0},s.memory.textures++,W=!0),G[K].usedTimes++;let j=G[C.__cacheKey];j!==void 0&&(G[C.__cacheKey].usedTimes--,j.usedTimes===0&&X(R)),C.__cacheKey=K,C.__webglTexture=G[K].texture}return W}function Ce(C,R,W){let re=n.TEXTURE_2D;(R.isDataArrayTexture||R.isCompressedArrayTexture)&&(re=n.TEXTURE_2D_ARRAY),R.isData3DTexture&&(re=n.TEXTURE_3D);let G=_e(C,R),K=R.source;t.bindTexture(re,C.__webglTexture,n.TEXTURE0+W);let j=i.get(K);if(K.version!==j.__version||G===!0){t.activeTexture(n.TEXTURE0+W);let Y=Ft.getPrimaries(Ft.workingColorSpace),$=R.colorSpace===vi?null:Ft.getPrimaries(R.colorSpace),fe=R.colorSpace===vi||Y===$?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,R.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,R.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,fe);let ge=(function(Xe){return!o&&(Xe.wrapS!==Oi||Xe.wrapT!==Oi||Xe.minFilter!==An&&Xe.minFilter!==Hn)})(R)&&m(R.image)===!1,A=b(R.image,ge,!1,r.maxTextureSize);A=pe(R,A);let oe=m(A)||o,ne=a.convert(R.format,R.colorSpace),J,ye=a.convert(R.type),Re=M(R.internalFormat,ne,ye,R.colorSpace,R.isVideoTexture);ae(re,R,oe);let Ue=R.mipmaps,Ge=o&&R.isVideoTexture!==!0&&Re!==Tu,Je=j.__version===void 0||G===!0,Ve=T(R,A,oe);if(R.isDepthTexture)Re=n.DEPTH_COMPONENT,o?Re=R.type===Zi?n.DEPTH_COMPONENT32F:R.type===qi?n.DEPTH_COMPONENT24:R.type===vr?n.DEPTH24_STENCIL8:n.DEPTH_COMPONENT16:R.type===Zi&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),R.format===yr&&Re===n.DEPTH_COMPONENT&&R.type!==rh&&R.type!==qi&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),R.type=qi,ye=a.convert(R.type)),R.format===ca&&Re===n.DEPTH_COMPONENT&&(Re=n.DEPTH_STENCIL,R.type!==vr&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),R.type=vr,ye=a.convert(R.type))),Je&&(Ge?t.texStorage2D(n.TEXTURE_2D,1,Re,A.width,A.height):t.texImage2D(n.TEXTURE_2D,0,Re,A.width,A.height,0,ne,ye,null));else if(R.isDataTexture)if(Ue.length>0&&oe){Ge&&Je&&t.texStorage2D(n.TEXTURE_2D,Ve,Re,Ue[0].width,Ue[0].height);for(let Xe=0,ct=Ue.length;Xe<ct;Xe++)J=Ue[Xe],Ge?t.texSubImage2D(n.TEXTURE_2D,Xe,0,0,J.width,J.height,ne,ye,J.data):t.texImage2D(n.TEXTURE_2D,Xe,Re,J.width,J.height,0,ne,ye,J.data);R.generateMipmaps=!1}else Ge?(Je&&t.texStorage2D(n.TEXTURE_2D,Ve,Re,A.width,A.height),t.texSubImage2D(n.TEXTURE_2D,0,0,0,A.width,A.height,ne,ye,A.data)):t.texImage2D(n.TEXTURE_2D,0,Re,A.width,A.height,0,ne,ye,A.data);else if(R.isCompressedTexture)if(R.isCompressedArrayTexture){Ge&&Je&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ve,Re,Ue[0].width,Ue[0].height,A.depth);for(let Xe=0,ct=Ue.length;Xe<ct;Xe++)J=Ue[Xe],R.format!==gi?ne!==null?Ge?t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Xe,0,0,0,J.width,J.height,A.depth,ne,J.data,0,0):t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,Xe,Re,J.width,J.height,A.depth,0,J.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ge?t.texSubImage3D(n.TEXTURE_2D_ARRAY,Xe,0,0,0,J.width,J.height,A.depth,ne,ye,J.data):t.texImage3D(n.TEXTURE_2D_ARRAY,Xe,Re,J.width,J.height,A.depth,0,ne,ye,J.data)}else{Ge&&Je&&t.texStorage2D(n.TEXTURE_2D,Ve,Re,Ue[0].width,Ue[0].height);for(let Xe=0,ct=Ue.length;Xe<ct;Xe++)J=Ue[Xe],R.format!==gi?ne!==null?Ge?t.compressedTexSubImage2D(n.TEXTURE_2D,Xe,0,0,J.width,J.height,ne,J.data):t.compressedTexImage2D(n.TEXTURE_2D,Xe,Re,J.width,J.height,0,J.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ge?t.texSubImage2D(n.TEXTURE_2D,Xe,0,0,J.width,J.height,ne,ye,J.data):t.texImage2D(n.TEXTURE_2D,Xe,Re,J.width,J.height,0,ne,ye,J.data)}else if(R.isDataArrayTexture)Ge?(Je&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ve,Re,A.width,A.height,A.depth),t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,A.width,A.height,A.depth,ne,ye,A.data)):t.texImage3D(n.TEXTURE_2D_ARRAY,0,Re,A.width,A.height,A.depth,0,ne,ye,A.data);else if(R.isData3DTexture)Ge?(Je&&t.texStorage3D(n.TEXTURE_3D,Ve,Re,A.width,A.height,A.depth),t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,A.width,A.height,A.depth,ne,ye,A.data)):t.texImage3D(n.TEXTURE_3D,0,Re,A.width,A.height,A.depth,0,ne,ye,A.data);else if(R.isFramebufferTexture){if(Je)if(Ge)t.texStorage2D(n.TEXTURE_2D,Ve,Re,A.width,A.height);else{let Xe=A.width,ct=A.height;for(let qt=0;qt<Ve;qt++)t.texImage2D(n.TEXTURE_2D,qt,Re,Xe,ct,0,ne,ye,null),Xe>>=1,ct>>=1}}else if(Ue.length>0&&oe){Ge&&Je&&t.texStorage2D(n.TEXTURE_2D,Ve,Re,Ue[0].width,Ue[0].height);for(let Xe=0,ct=Ue.length;Xe<ct;Xe++)J=Ue[Xe],Ge?t.texSubImage2D(n.TEXTURE_2D,Xe,0,0,ne,ye,J):t.texImage2D(n.TEXTURE_2D,Xe,Re,ne,ye,J);R.generateMipmaps=!1}else Ge?(Je&&t.texStorage2D(n.TEXTURE_2D,Ve,Re,A.width,A.height),t.texSubImage2D(n.TEXTURE_2D,0,0,0,ne,ye,A)):t.texImage2D(n.TEXTURE_2D,0,Re,ne,ye,A);y(R,oe)&&v(re),j.__version=K.version,R.onUpdate&&R.onUpdate(R)}C.__version=R.version}function ue(C,R,W,re,G,K){let j=a.convert(W.format,W.colorSpace),Y=a.convert(W.type),$=M(W.internalFormat,j,Y,W.colorSpace);if(!i.get(R).__hasExternalTextures){let fe=Math.max(1,R.width>>K),ge=Math.max(1,R.height>>K);G===n.TEXTURE_3D||G===n.TEXTURE_2D_ARRAY?t.texImage3D(G,K,$,fe,ge,R.depth,0,j,Y,null):t.texImage2D(G,K,$,fe,ge,0,j,Y,null)}t.bindFramebuffer(n.FRAMEBUFFER,C),he(R)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,re,G,i.get(W).__webglTexture,0,te(R)):(G===n.TEXTURE_2D||G>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&G<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,re,G,i.get(W).__webglTexture,K),t.bindFramebuffer(n.FRAMEBUFFER,null)}function le(C,R,W){if(n.bindRenderbuffer(n.RENDERBUFFER,C),R.depthBuffer&&!R.stencilBuffer){let re=o===!0?n.DEPTH_COMPONENT24:n.DEPTH_COMPONENT16;if(W||he(R)){let G=R.depthTexture;G&&G.isDepthTexture&&(G.type===Zi?re=n.DEPTH_COMPONENT32F:G.type===qi&&(re=n.DEPTH_COMPONENT24));let K=te(R);he(R)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,K,re,R.width,R.height):n.renderbufferStorageMultisample(n.RENDERBUFFER,K,re,R.width,R.height)}else n.renderbufferStorage(n.RENDERBUFFER,re,R.width,R.height);n.framebufferRenderbuffer(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.RENDERBUFFER,C)}else if(R.depthBuffer&&R.stencilBuffer){let re=te(R);W&&he(R)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,re,n.DEPTH24_STENCIL8,R.width,R.height):he(R)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,re,n.DEPTH24_STENCIL8,R.width,R.height):n.renderbufferStorage(n.RENDERBUFFER,n.DEPTH_STENCIL,R.width,R.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.RENDERBUFFER,C)}else{let re=R.isWebGLMultipleRenderTargets===!0?R.texture:[R.texture];for(let G=0;G<re.length;G++){let K=re[G],j=a.convert(K.format,K.colorSpace),Y=a.convert(K.type),$=M(K.internalFormat,j,Y,K.colorSpace),fe=te(R);W&&he(R)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,fe,$,R.width,R.height):he(R)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,fe,$,R.width,R.height):n.renderbufferStorage(n.RENDERBUFFER,$,R.width,R.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function me(C){let R=i.get(C),W=C.isWebGLCubeRenderTarget===!0;if(C.depthTexture&&!R.__autoAllocateDepthBuffer){if(W)throw new Error("target.depthTexture not supported in Cube render targets");(function(re,G){if(G&&G.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,re),!G.depthTexture||!G.depthTexture.isDepthTexture)throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");i.get(G.depthTexture).__webglTexture&&G.depthTexture.image.width===G.width&&G.depthTexture.image.height===G.height||(G.depthTexture.image.width=G.width,G.depthTexture.image.height=G.height,G.depthTexture.needsUpdate=!0),q(G.depthTexture,0);let K=i.get(G.depthTexture).__webglTexture,j=te(G);if(G.depthTexture.format===yr)he(G)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,K,0,j):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,K,0);else{if(G.depthTexture.format!==ca)throw new Error("Unknown depthTexture format");he(G)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,K,0,j):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,K,0)}})(R.__webglFramebuffer,C)}else if(W){R.__webglDepthbuffer=[];for(let re=0;re<6;re++)t.bindFramebuffer(n.FRAMEBUFFER,R.__webglFramebuffer[re]),R.__webglDepthbuffer[re]=n.createRenderbuffer(),le(R.__webglDepthbuffer[re],C,!1)}else t.bindFramebuffer(n.FRAMEBUFFER,R.__webglFramebuffer),R.__webglDepthbuffer=n.createRenderbuffer(),le(R.__webglDepthbuffer,C,!1);t.bindFramebuffer(n.FRAMEBUFFER,null)}function te(C){return Math.min(r.maxSamples,C.samples)}function he(C){let R=i.get(C);return o&&C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&R.__useRenderToTexture!==!1}function pe(C,R){let W=C.colorSpace,re=C.format,G=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||C.format===ac||W!==Bi&&W!==vi&&(Ft.getTransfer(W)===kt?o===!1?e.has("EXT_sRGB")===!0&&re===gi?(C.format=ac,C.minFilter=Hn,C.generateMipmaps=!1):R=_o.sRGBToLinear(R):re===gi&&G===gr||console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",W)),R}this.allocateTextureUnit=function(){let C=H;return C>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+r.maxTextures),H+=1,C},this.resetTextureUnits=function(){H=0},this.setTexture2D=q,this.setTexture2DArray=function(C,R){let W=i.get(C);C.version>0&&W.__version!==C.version?Ce(W,C,R):t.bindTexture(n.TEXTURE_2D_ARRAY,W.__webglTexture,n.TEXTURE0+R)},this.setTexture3D=function(C,R){let W=i.get(C);C.version>0&&W.__version!==C.version?Ce(W,C,R):t.bindTexture(n.TEXTURE_3D,W.__webglTexture,n.TEXTURE0+R)},this.setTextureCube=function(C,R){let W=i.get(C);C.version>0&&W.__version!==C.version?(function(re,G,K){if(G.image.length!==6)return;let j=_e(re,G),Y=G.source;t.bindTexture(n.TEXTURE_CUBE_MAP,re.__webglTexture,n.TEXTURE0+K);let $=i.get(Y);if(Y.version!==$.__version||j===!0){t.activeTexture(n.TEXTURE0+K);let fe=Ft.getPrimaries(Ft.workingColorSpace),ge=G.colorSpace===vi?null:Ft.getPrimaries(G.colorSpace),A=G.colorSpace===vi||fe===ge?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,G.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,G.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,A);let oe=G.isCompressedTexture||G.image[0].isCompressedTexture,ne=G.image[0]&&G.image[0].isDataTexture,J=[];for(let Ke=0;Ke<6;Ke++)J[Ke]=oe||ne?ne?G.image[Ke].image:G.image[Ke]:b(G.image[Ke],!1,!0,r.maxCubemapSize),J[Ke]=pe(G,J[Ke]);let ye=J[0],Re=m(ye)||o,Ue=a.convert(G.format,G.colorSpace),Ge=a.convert(G.type),Je=M(G.internalFormat,Ue,Ge,G.colorSpace),Ve=o&&G.isVideoTexture!==!0,Xe=$.__version===void 0||j===!0,ct,qt=T(G,ye,Re);if(ae(n.TEXTURE_CUBE_MAP,G,Re),oe){Ve&&Xe&&t.texStorage2D(n.TEXTURE_CUBE_MAP,qt,Je,ye.width,ye.height);for(let Ke=0;Ke<6;Ke++){ct=J[Ke].mipmaps;for(let At=0;At<ct.length;At++){let mt=ct[At];G.format!==gi?Ue!==null?Ve?t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ke,At,0,0,mt.width,mt.height,Ue,mt.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ke,At,Je,mt.width,mt.height,0,mt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ve?t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ke,At,0,0,mt.width,mt.height,Ue,Ge,mt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ke,At,Je,mt.width,mt.height,0,Ue,Ge,mt.data)}}}else{ct=G.mipmaps,Ve&&Xe&&(ct.length>0&&qt++,t.texStorage2D(n.TEXTURE_CUBE_MAP,qt,Je,J[0].width,J[0].height));for(let Ke=0;Ke<6;Ke++)if(ne){Ve?t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ke,0,0,0,J[Ke].width,J[Ke].height,Ue,Ge,J[Ke].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ke,0,Je,J[Ke].width,J[Ke].height,0,Ue,Ge,J[Ke].data);for(let At=0;At<ct.length;At++){let mt=ct[At].image[Ke].image;Ve?t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ke,At+1,0,0,mt.width,mt.height,Ue,Ge,mt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ke,At+1,Je,mt.width,mt.height,0,Ue,Ge,mt.data)}}else{Ve?t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ke,0,0,0,Ue,Ge,J[Ke]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ke,0,Je,Ue,Ge,J[Ke]);for(let At=0;At<ct.length;At++){let mt=ct[At];Ve?t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ke,At+1,0,0,Ue,Ge,mt.image[Ke]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ke,At+1,Je,Ue,Ge,mt.image[Ke])}}}y(G,Re)&&v(n.TEXTURE_CUBE_MAP),$.__version=Y.version,G.onUpdate&&G.onUpdate(G)}re.__version=G.version})(W,C,R):t.bindTexture(n.TEXTURE_CUBE_MAP,W.__webglTexture,n.TEXTURE0+R)},this.rebindTextures=function(C,R,W){let re=i.get(C);R!==void 0&&ue(re.__webglFramebuffer,C,C.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),W!==void 0&&me(C)},this.setupRenderTarget=function(C){let R=C.texture,W=i.get(C),re=i.get(R);C.addEventListener("dispose",O),C.isWebGLMultipleRenderTargets!==!0&&(re.__webglTexture===void 0&&(re.__webglTexture=n.createTexture()),re.__version=R.version,s.memory.textures++);let G=C.isWebGLCubeRenderTarget===!0,K=C.isWebGLMultipleRenderTargets===!0,j=m(C)||o;if(G){W.__webglFramebuffer=[];for(let Y=0;Y<6;Y++)if(o&&R.mipmaps&&R.mipmaps.length>0){W.__webglFramebuffer[Y]=[];for(let $=0;$<R.mipmaps.length;$++)W.__webglFramebuffer[Y][$]=n.createFramebuffer()}else W.__webglFramebuffer[Y]=n.createFramebuffer()}else{if(o&&R.mipmaps&&R.mipmaps.length>0){W.__webglFramebuffer=[];for(let Y=0;Y<R.mipmaps.length;Y++)W.__webglFramebuffer[Y]=n.createFramebuffer()}else W.__webglFramebuffer=n.createFramebuffer();if(K)if(r.drawBuffers){let Y=C.texture;for(let $=0,fe=Y.length;$<fe;$++){let ge=i.get(Y[$]);ge.__webglTexture===void 0&&(ge.__webglTexture=n.createTexture(),s.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(o&&C.samples>0&&he(C)===!1){let Y=K?R:[R];W.__webglMultisampledFramebuffer=n.createFramebuffer(),W.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let $=0;$<Y.length;$++){let fe=Y[$];W.__webglColorRenderbuffer[$]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,W.__webglColorRenderbuffer[$]);let ge=a.convert(fe.format,fe.colorSpace),A=a.convert(fe.type),oe=M(fe.internalFormat,ge,A,fe.colorSpace,C.isXRRenderTarget===!0),ne=te(C);n.renderbufferStorageMultisample(n.RENDERBUFFER,ne,oe,C.width,C.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+$,n.RENDERBUFFER,W.__webglColorRenderbuffer[$])}n.bindRenderbuffer(n.RENDERBUFFER,null),C.depthBuffer&&(W.__webglDepthRenderbuffer=n.createRenderbuffer(),le(W.__webglDepthRenderbuffer,C,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(G){t.bindTexture(n.TEXTURE_CUBE_MAP,re.__webglTexture),ae(n.TEXTURE_CUBE_MAP,R,j);for(let Y=0;Y<6;Y++)if(o&&R.mipmaps&&R.mipmaps.length>0)for(let $=0;$<R.mipmaps.length;$++)ue(W.__webglFramebuffer[Y][$],C,R,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Y,$);else ue(W.__webglFramebuffer[Y],C,R,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0);y(R,j)&&v(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(K){let Y=C.texture;for(let $=0,fe=Y.length;$<fe;$++){let ge=Y[$],A=i.get(ge);t.bindTexture(n.TEXTURE_2D,A.__webglTexture),ae(n.TEXTURE_2D,ge,j),ue(W.__webglFramebuffer,C,ge,n.COLOR_ATTACHMENT0+$,n.TEXTURE_2D,0),y(ge,j)&&v(n.TEXTURE_2D)}t.unbindTexture()}else{let Y=n.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(o?Y=C.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),t.bindTexture(Y,re.__webglTexture),ae(Y,R,j),o&&R.mipmaps&&R.mipmaps.length>0)for(let $=0;$<R.mipmaps.length;$++)ue(W.__webglFramebuffer[$],C,R,n.COLOR_ATTACHMENT0,Y,$);else ue(W.__webglFramebuffer,C,R,n.COLOR_ATTACHMENT0,Y,0);y(R,j)&&v(Y),t.unbindTexture()}C.depthBuffer&&me(C)},this.updateRenderTargetMipmap=function(C){let R=m(C)||o,W=C.isWebGLMultipleRenderTargets===!0?C.texture:[C.texture];for(let re=0,G=W.length;re<G;re++){let K=W[re];if(y(K,R)){let j=C.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:n.TEXTURE_2D,Y=i.get(K).__webglTexture;t.bindTexture(j,Y),v(j),t.unbindTexture()}}},this.updateMultisampleRenderTarget=function(C){if(o&&C.samples>0&&he(C)===!1){let R=C.isWebGLMultipleRenderTargets?C.texture:[C.texture],W=C.width,re=C.height,G=n.COLOR_BUFFER_BIT,K=[],j=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Y=i.get(C),$=C.isWebGLMultipleRenderTargets===!0;if($)for(let fe=0;fe<R.length;fe++)t.bindFramebuffer(n.FRAMEBUFFER,Y.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+fe,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Y.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+fe,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Y.__webglMultisampledFramebuffer),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Y.__webglFramebuffer);for(let fe=0;fe<R.length;fe++){K.push(n.COLOR_ATTACHMENT0+fe),C.depthBuffer&&K.push(j);let ge=Y.__ignoreDepthValues!==void 0&&Y.__ignoreDepthValues;if(ge===!1&&(C.depthBuffer&&(G|=n.DEPTH_BUFFER_BIT),C.stencilBuffer&&(G|=n.STENCIL_BUFFER_BIT)),$&&n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Y.__webglColorRenderbuffer[fe]),ge===!0&&(n.invalidateFramebuffer(n.READ_FRAMEBUFFER,[j]),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[j])),$){let A=i.get(R[fe]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,A,0)}n.blitFramebuffer(0,0,W,re,0,0,W,re,G,n.NEAREST),c&&n.invalidateFramebuffer(n.READ_FRAMEBUFFER,K)}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),$)for(let fe=0;fe<R.length;fe++){t.bindFramebuffer(n.FRAMEBUFFER,Y.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+fe,n.RENDERBUFFER,Y.__webglColorRenderbuffer[fe]);let ge=i.get(R[fe]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Y.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+fe,n.TEXTURE_2D,ge,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Y.__webglMultisampledFramebuffer)}},this.setupDepthRenderbuffer=me,this.setupFrameBufferTexture=ue,this.useMultisampledRTT=he}function im(n,e,t){let i=t.isWebGL2;return{convert:function(r,a=""){let s,o=Ft.getTransfer(a);if(r===gr)return n.UNSIGNED_BYTE;if(r===Mu)return n.UNSIGNED_SHORT_4_4_4_4;if(r===bu)return n.UNSIGNED_SHORT_5_5_5_1;if(r===1010)return n.BYTE;if(r===1011)return n.SHORT;if(r===rh)return n.UNSIGNED_SHORT;if(r===_u)return n.INT;if(r===qi)return n.UNSIGNED_INT;if(r===Zi)return n.FLOAT;if(r===ai)return i?n.HALF_FLOAT:(s=e.get("OES_texture_half_float"),s!==null?s.HALF_FLOAT_OES:null);if(r===1021)return n.ALPHA;if(r===gi)return n.RGBA;if(r===1024)return n.LUMINANCE;if(r===1025)return n.LUMINANCE_ALPHA;if(r===yr)return n.DEPTH_COMPONENT;if(r===ca)return n.DEPTH_STENCIL;if(r===ac)return s=e.get("EXT_sRGB"),s!==null?s.SRGB_ALPHA_EXT:null;if(r===1028)return n.RED;if(r===xu)return n.RED_INTEGER;if(r===1030)return n.RG;if(r===Su)return n.RG_INTEGER;if(r===Eu)return n.RGBA_INTEGER;if(r===gl||r===vl||r===yl||r===_l)if(o===kt){if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s===null)return null;if(r===gl)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===vl)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===yl)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===_l)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else{if(s=e.get("WEBGL_compressed_texture_s3tc"),s===null)return null;if(r===gl)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===vl)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===yl)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===_l)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}if(r===Nh||r===Oh||r===Bh||r===Fh){if(s=e.get("WEBGL_compressed_texture_pvrtc"),s===null)return null;if(r===Nh)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===Oh)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===Bh)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===Fh)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}if(r===Tu)return s=e.get("WEBGL_compressed_texture_etc1"),s!==null?s.COMPRESSED_RGB_ETC1_WEBGL:null;if(r===zh||r===Hh){if(s=e.get("WEBGL_compressed_texture_etc"),s===null)return null;if(r===zh)return o===kt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(r===Hh)return o===kt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}if(r===kh||r===Gh||r===Vh||r===Wh||r===Xh||r===jh||r===Yh||r===qh||r===Zh||r===Jh||r===Kh||r===Qh||r===$h||r===ed){if(s=e.get("WEBGL_compressed_texture_astc"),s===null)return null;if(r===kh)return o===kt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===Gh)return o===kt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===Vh)return o===kt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===Wh)return o===kt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===Xh)return o===kt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===jh)return o===kt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===Yh)return o===kt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===qh)return o===kt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===Zh)return o===kt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===Jh)return o===kt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===Kh)return o===kt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===Qh)return o===kt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===$h)return o===kt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===ed)return o===kt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}if(r===Ml||r===td||r===nd){if(s=e.get("EXT_texture_compression_bptc"),s===null)return null;if(r===Ml)return o===kt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===td)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===nd)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}if(r===36283||r===id||r===rd||r===ad){if(s=e.get("EXT_texture_compression_rgtc"),s===null)return null;if(r===Ml)return s.COMPRESSED_RED_RGTC1_EXT;if(r===id)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===rd)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===ad)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}return r===vr?i?n.UNSIGNED_INT_24_8:(s=e.get("WEBGL_depth_texture"),s!==null?s.UNSIGNED_INT_24_8_WEBGL:null):n[r]!==void 0?n[r]:null}}}var Mc=class extends mn{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},Kt=class extends jt{constructor(){super(),this.isGroup=!0,this.type="Group"}},rm={type:"move"},Qa=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Kt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Kt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Kt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,a=null,s=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){s=!0;for(let b of e.hand.values()){let m=t.getJointPose(b,i),y=this._getHandJoint(c,b);m!==null&&(y.matrix.fromArray(m.transform.matrix),y.matrix.decompose(y.position,y.rotation,y.scale),y.matrixWorldNeedsUpdate=!0,y.jointRadius=m.radius),y.visible=m!==null}let h=c.joints["index-finger-tip"],p=c.joints["thumb-tip"],u=h.position.distanceTo(p.position),f=.02,g=.005;c.inputState.pinching&&u>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(a=t.getPose(e.gripSpace,i),a!==null&&(l.matrix.fromArray(a.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,a.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(a.linearVelocity)):l.hasLinearVelocity=!1,a.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(a.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&a!==null&&(r=a),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(rm)))}return o!==null&&(o.visible=r!==null),l!==null&&(l.visible=a!==null),c!==null&&(c.visible=s!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Kt;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},bc=class extends er{constructor(e,t){super();let i=this,r=null,a=1,s=null,o="local-floor",l=1,c=null,h=null,p=null,u=null,f=null,g=null,b=t.getContextAttributes(),m=null,y=null,v=[],M=[],T=new Ee,P=null,L=new mn;L.layers.enable(1),L.viewport=new Ot;let O=new mn;O.layers.enable(2),O.viewport=new Ot;let X=[L,O],H=new Mc;H.layers.enable(1),H.layers.enable(2);let q=null,ie=null;function k(te){let he=M.indexOf(te.inputSource);if(he===-1)return;let pe=v[he];pe!==void 0&&(pe.update(te.inputSource,te.frame,c||s),pe.dispatchEvent({type:te.type,data:te.inputSource}))}function ee(){r.removeEventListener("select",k),r.removeEventListener("selectstart",k),r.removeEventListener("selectend",k),r.removeEventListener("squeeze",k),r.removeEventListener("squeezestart",k),r.removeEventListener("squeezeend",k),r.removeEventListener("end",ee),r.removeEventListener("inputsourceschange",ae);for(let te=0;te<v.length;te++){let he=M[te];he!==null&&(M[te]=null,v[te].disconnect(he))}q=null,ie=null,e.setRenderTarget(m),f=null,u=null,p=null,r=null,y=null,me.stop(),i.isPresenting=!1,e.setPixelRatio(P),e.setSize(T.width,T.height,!1),i.dispatchEvent({type:"sessionend"})}function ae(te){for(let he=0;he<te.removed.length;he++){let pe=te.removed[he],C=M.indexOf(pe);C>=0&&(M[C]=null,v[C].disconnect(pe))}for(let he=0;he<te.added.length;he++){let pe=te.added[he],C=M.indexOf(pe);if(C===-1){for(let W=0;W<v.length;W++){if(W>=M.length){M.push(pe),C=W;break}if(M[W]===null){M[W]=pe,C=W;break}}if(C===-1)break}let R=v[C];R&&R.connect(pe)}}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(te){let he=v[te];return he===void 0&&(he=new Qa,v[te]=he),he.getTargetRaySpace()},this.getControllerGrip=function(te){let he=v[te];return he===void 0&&(he=new Qa,v[te]=he),he.getGripSpace()},this.getHand=function(te){let he=v[te];return he===void 0&&(he=new Qa,v[te]=he),he.getHandSpace()},this.setFramebufferScaleFactor=function(te){a=te,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(te){o=te,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||s},this.setReferenceSpace=function(te){c=te},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return p},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(te){if(r=te,r!==null){if(m=e.getRenderTarget(),r.addEventListener("select",k),r.addEventListener("selectstart",k),r.addEventListener("selectend",k),r.addEventListener("squeeze",k),r.addEventListener("squeezestart",k),r.addEventListener("squeezeend",k),r.addEventListener("end",ee),r.addEventListener("inputsourceschange",ae),b.xrCompatible!==!0&&await t.makeXRCompatible(),P=e.getPixelRatio(),e.getSize(T),r.renderState.layers===void 0||e.capabilities.isWebGL2===!1){let he={antialias:r.renderState.layers!==void 0||b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:a};f=new XRWebGLLayer(r,t,he),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new Rn(f.framebufferWidth,f.framebufferHeight,{format:gi,type:gr,colorSpace:e.outputColorSpace,stencilBuffer:b.stencil})}else{let he=null,pe=null,C=null;b.depth&&(C=b.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,he=b.stencil?ca:yr,pe=b.stencil?vr:qi);let R={colorFormat:t.RGBA8,depthFormat:C,scaleFactor:a};p=new XRWebGLBinding(r,t),u=p.createProjectionLayer(R),r.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),y=new Rn(u.textureWidth,u.textureHeight,{format:gi,type:gr,depthTexture:new Ao(u.textureWidth,u.textureHeight,pe,void 0,void 0,void 0,void 0,void 0,void 0,he),stencilBuffer:b.stencil,colorSpace:e.outputColorSpace,samples:b.antialias?4:0}),e.properties.get(y).__ignoreDepthValues=u.ignoreDepthValues}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,s=await r.requestReferenceSpace(o),me.setContext(r),me.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode};let _e=new D,Ce=new D;function ue(te,he){he===null?te.matrixWorld.copy(te.matrix):te.matrixWorld.multiplyMatrices(he.matrixWorld,te.matrix),te.matrixWorldInverse.copy(te.matrixWorld).invert()}this.updateCamera=function(te){if(r===null)return;H.near=O.near=L.near=te.near,H.far=O.far=L.far=te.far,q===H.near&&ie===H.far||(r.updateRenderState({depthNear:H.near,depthFar:H.far}),q=H.near,ie=H.far);let he=te.parent,pe=H.cameras;ue(H,he);for(let C=0;C<pe.length;C++)ue(pe[C],he);pe.length===2?(function(C,R,W){_e.setFromMatrixPosition(R.matrixWorld),Ce.setFromMatrixPosition(W.matrixWorld);let re=_e.distanceTo(Ce),G=R.projectionMatrix.elements,K=W.projectionMatrix.elements,j=G[14]/(G[10]-1),Y=G[14]/(G[10]+1),$=(G[9]+1)/G[5],fe=(G[9]-1)/G[5],ge=(G[8]-1)/G[0],A=(K[8]+1)/K[0],oe=j*ge,ne=j*A,J=re/(-ge+A),ye=J*-ge;R.matrixWorld.decompose(C.position,C.quaternion,C.scale),C.translateX(ye),C.translateZ(J),C.matrixWorld.compose(C.position,C.quaternion,C.scale),C.matrixWorldInverse.copy(C.matrixWorld).invert();let Re=j+J,Ue=Y+J,Ge=oe-ye,Je=ne+(re-ye),Ve=$*Y/Ue*Re,Xe=fe*Y/Ue*Re;C.projectionMatrix.makePerspective(Ge,Je,Ve,Xe,Re,Ue),C.projectionMatrixInverse.copy(C.projectionMatrix).invert()})(H,L,O):H.projectionMatrix.copy(L.projectionMatrix),(function(C,R,W){W===null?C.matrix.copy(R.matrixWorld):(C.matrix.copy(W.matrixWorld),C.matrix.invert(),C.matrix.multiply(R.matrixWorld)),C.matrix.decompose(C.position,C.quaternion,C.scale),C.updateMatrixWorld(!0),C.projectionMatrix.copy(R.projectionMatrix),C.projectionMatrixInverse.copy(R.projectionMatrixInverse),C.isPerspectiveCamera&&(C.fov=2*da*Math.atan(1/C.projectionMatrix.elements[5]),C.zoom=1)})(te,H,he)},this.getCamera=function(){return H},this.getFoveation=function(){if(u!==null||f!==null)return l},this.setFoveation=function(te){l=te,u!==null&&(u.fixedFoveation=te),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=te)};let le=null,me=new Pu;me.setAnimationLoop((function(te,he){if(h=he.getViewerPose(c||s),g=he,h!==null){let pe=h.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let C=!1;pe.length!==H.cameras.length&&(H.cameras.length=0,C=!0);for(let R=0;R<pe.length;R++){let W=pe[R],re=null;if(f!==null)re=f.getViewport(W);else{let K=p.getViewSubImage(u,W);re=K.viewport,R===0&&(e.setRenderTargetTextures(y,K.colorTexture,u.ignoreDepthValues?void 0:K.depthStencilTexture),e.setRenderTarget(y))}let G=X[R];G===void 0&&(G=new mn,G.layers.enable(R),G.viewport=new Ot,X[R]=G),G.matrix.fromArray(W.transform.matrix),G.matrix.decompose(G.position,G.quaternion,G.scale),G.projectionMatrix.fromArray(W.projectionMatrix),G.projectionMatrixInverse.copy(G.projectionMatrix).invert(),G.viewport.set(re.x,re.y,re.width,re.height),R===0&&(H.matrix.copy(G.matrix),H.matrix.decompose(H.position,H.quaternion,H.scale)),C===!0&&H.cameras.push(G)}}for(let pe=0;pe<v.length;pe++){let C=M[pe],R=v[pe];C!==null&&R!==void 0&&R.update(C,he,c||s)}le&&le(te,he),he.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:he}),g=null})),this.setAnimationLoop=function(te){le=te},this.dispose=function(){}}};function am(n,e){function t(r,a){r.matrixAutoUpdate===!0&&r.updateMatrix(),a.value.copy(r.matrix)}function i(r,a){r.opacity.value=a.opacity,a.color&&r.diffuse.value.copy(a.color),a.emissive&&r.emissive.value.copy(a.emissive).multiplyScalar(a.emissiveIntensity),a.map&&(r.map.value=a.map,t(a.map,r.mapTransform)),a.alphaMap&&(r.alphaMap.value=a.alphaMap,t(a.alphaMap,r.alphaMapTransform)),a.bumpMap&&(r.bumpMap.value=a.bumpMap,t(a.bumpMap,r.bumpMapTransform),r.bumpScale.value=a.bumpScale,a.side===Mn&&(r.bumpScale.value*=-1)),a.normalMap&&(r.normalMap.value=a.normalMap,t(a.normalMap,r.normalMapTransform),r.normalScale.value.copy(a.normalScale),a.side===Mn&&r.normalScale.value.negate()),a.displacementMap&&(r.displacementMap.value=a.displacementMap,t(a.displacementMap,r.displacementMapTransform),r.displacementScale.value=a.displacementScale,r.displacementBias.value=a.displacementBias),a.emissiveMap&&(r.emissiveMap.value=a.emissiveMap,t(a.emissiveMap,r.emissiveMapTransform)),a.specularMap&&(r.specularMap.value=a.specularMap,t(a.specularMap,r.specularMapTransform)),a.alphaTest>0&&(r.alphaTest.value=a.alphaTest);let s=e.get(a).envMap;if(s&&(r.envMap.value=s,r.flipEnvMap.value=s.isCubeTexture&&s.isRenderTargetTexture===!1?-1:1,r.reflectivity.value=a.reflectivity,r.ior.value=a.ior,r.refractionRatio.value=a.refractionRatio),a.lightMap){r.lightMap.value=a.lightMap;let o=n._useLegacyLights===!0?Math.PI:1;r.lightMapIntensity.value=a.lightMapIntensity*o,t(a.lightMap,r.lightMapTransform)}a.aoMap&&(r.aoMap.value=a.aoMap,r.aoMapIntensity.value=a.aoMapIntensity,t(a.aoMap,r.aoMapTransform))}return{refreshFogUniforms:function(r,a){a.color.getRGB(r.fogColor.value,Cu(n)),a.isFog?(r.fogNear.value=a.near,r.fogFar.value=a.far):a.isFogExp2&&(r.fogDensity.value=a.density)},refreshMaterialUniforms:function(r,a,s,o,l){a.isMeshBasicMaterial||a.isMeshLambertMaterial?i(r,a):a.isMeshToonMaterial?(i(r,a),(function(c,h){h.gradientMap&&(c.gradientMap.value=h.gradientMap)})(r,a)):a.isMeshPhongMaterial?(i(r,a),(function(c,h){c.specular.value.copy(h.specular),c.shininess.value=Math.max(h.shininess,1e-4)})(r,a)):a.isMeshStandardMaterial?(i(r,a),(function(c,h){c.metalness.value=h.metalness,h.metalnessMap&&(c.metalnessMap.value=h.metalnessMap,t(h.metalnessMap,c.metalnessMapTransform)),c.roughness.value=h.roughness,h.roughnessMap&&(c.roughnessMap.value=h.roughnessMap,t(h.roughnessMap,c.roughnessMapTransform)),e.get(h).envMap&&(c.envMapIntensity.value=h.envMapIntensity)})(r,a),a.isMeshPhysicalMaterial&&(function(c,h,p){c.ior.value=h.ior,h.sheen>0&&(c.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),c.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(c.sheenColorMap.value=h.sheenColorMap,t(h.sheenColorMap,c.sheenColorMapTransform)),h.sheenRoughnessMap&&(c.sheenRoughnessMap.value=h.sheenRoughnessMap,t(h.sheenRoughnessMap,c.sheenRoughnessMapTransform))),h.clearcoat>0&&(c.clearcoat.value=h.clearcoat,c.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(c.clearcoatMap.value=h.clearcoatMap,t(h.clearcoatMap,c.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(c.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,t(h.clearcoatRoughnessMap,c.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(c.clearcoatNormalMap.value=h.clearcoatNormalMap,t(h.clearcoatNormalMap,c.clearcoatNormalMapTransform),c.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===Mn&&c.clearcoatNormalScale.value.negate())),h.iridescence>0&&(c.iridescence.value=h.iridescence,c.iridescenceIOR.value=h.iridescenceIOR,c.iridescenceThicknessMinimum.value=h.iridescenceThicknessRange[0],c.iridescenceThicknessMaximum.value=h.iridescenceThicknessRange[1],h.iridescenceMap&&(c.iridescenceMap.value=h.iridescenceMap,t(h.iridescenceMap,c.iridescenceMapTransform)),h.iridescenceThicknessMap&&(c.iridescenceThicknessMap.value=h.iridescenceThicknessMap,t(h.iridescenceThicknessMap,c.iridescenceThicknessMapTransform))),h.transmission>0&&(c.transmission.value=h.transmission,c.transmissionSamplerMap.value=p.texture,c.transmissionSamplerSize.value.set(p.width,p.height),h.transmissionMap&&(c.transmissionMap.value=h.transmissionMap,t(h.transmissionMap,c.transmissionMapTransform)),c.thickness.value=h.thickness,h.thicknessMap&&(c.thicknessMap.value=h.thicknessMap,t(h.thicknessMap,c.thicknessMapTransform)),c.attenuationDistance.value=h.attenuationDistance,c.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(c.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(c.anisotropyMap.value=h.anisotropyMap,t(h.anisotropyMap,c.anisotropyMapTransform))),c.specularIntensity.value=h.specularIntensity,c.specularColor.value.copy(h.specularColor),h.specularColorMap&&(c.specularColorMap.value=h.specularColorMap,t(h.specularColorMap,c.specularColorMapTransform)),h.specularIntensityMap&&(c.specularIntensityMap.value=h.specularIntensityMap,t(h.specularIntensityMap,c.specularIntensityMapTransform))})(r,a,l)):a.isMeshMatcapMaterial?(i(r,a),(function(c,h){h.matcap&&(c.matcap.value=h.matcap)})(r,a)):a.isMeshDepthMaterial?i(r,a):a.isMeshDistanceMaterial?(i(r,a),(function(c,h){let p=e.get(h).light;c.referencePosition.value.setFromMatrixPosition(p.matrixWorld),c.nearDistance.value=p.shadow.camera.near,c.farDistance.value=p.shadow.camera.far})(r,a)):a.isMeshNormalMaterial?i(r,a):a.isLineBasicMaterial?((function(c,h){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,h.map&&(c.map.value=h.map,t(h.map,c.mapTransform))})(r,a),a.isLineDashedMaterial&&(function(c,h){c.dashSize.value=h.dashSize,c.totalSize.value=h.dashSize+h.gapSize,c.scale.value=h.scale})(r,a)):a.isPointsMaterial?(function(c,h,p,u){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,c.size.value=h.size*p,c.scale.value=.5*u,h.map&&(c.map.value=h.map,t(h.map,c.uvTransform)),h.alphaMap&&(c.alphaMap.value=h.alphaMap,t(h.alphaMap,c.alphaMapTransform)),h.alphaTest>0&&(c.alphaTest.value=h.alphaTest)})(r,a,s,o):a.isSpriteMaterial?(function(c,h){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,c.rotation.value=h.rotation,h.map&&(c.map.value=h.map,t(h.map,c.mapTransform)),h.alphaMap&&(c.alphaMap.value=h.alphaMap,t(h.alphaMap,c.alphaMapTransform)),h.alphaTest>0&&(c.alphaTest.value=h.alphaTest)})(r,a):a.isShadowMaterial?(r.color.value.copy(a.color),r.opacity.value=a.opacity):a.isShaderMaterial&&(a.uniformsNeedUpdate=!1)}}}function sm(n,e,t,i){let r={},a={},s=[],o=t.isWebGL2?n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS):0;function l(p,u,f,g){let b=p.value,m=u+"_"+f;if(g[m]===void 0)return g[m]=typeof b=="number"||typeof b=="boolean"?b:b.clone(),!0;{let y=g[m];if(typeof b=="number"||typeof b=="boolean"){if(y!==b)return g[m]=b,!0}else if(y.equals(b)===!1)return y.copy(b),!0}return!1}function c(p){let u={boundary:0,storage:0};return typeof p=="number"||typeof p=="boolean"?(u.boundary=4,u.storage=4):p.isVector2?(u.boundary=8,u.storage=8):p.isVector3||p.isColor?(u.boundary=16,u.storage=12):p.isVector4?(u.boundary=16,u.storage=16):p.isMatrix3?(u.boundary=48,u.storage=48):p.isMatrix4?(u.boundary=64,u.storage=64):p.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",p),u}function h(p){let u=p.target;u.removeEventListener("dispose",h);let f=s.indexOf(u.__bindingPointIndex);s.splice(f,1),n.deleteBuffer(r[u.id]),delete r[u.id],delete a[u.id]}return{bind:function(p,u){let f=u.program;i.uniformBlockBinding(p,f)},update:function(p,u){let f=r[p.id];f===void 0&&((function(m){let y=m.uniforms,v=0,M=16;for(let P=0,L=y.length;P<L;P++){let O=Array.isArray(y[P])?y[P]:[y[P]];for(let X=0,H=O.length;X<H;X++){let q=O[X],ie=Array.isArray(q.value)?q.value:[q.value];for(let k=0,ee=ie.length;k<ee;k++){let ae=c(ie[k]),_e=v%M;_e!==0&&M-_e<ae.boundary&&(v+=M-_e),q.__data=new Float32Array(ae.storage/Float32Array.BYTES_PER_ELEMENT),q.__offset=v,v+=ae.storage}}}let T=v%M;T>0&&(v+=M-T),m.__size=v,m.__cache={}})(p),f=(function(m){let y=(function(){for(let P=0;P<o;P++)if(s.indexOf(P)===-1)return s.push(P),P;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0})();m.__bindingPointIndex=y;let v=n.createBuffer(),M=m.__size,T=m.usage;return n.bindBuffer(n.UNIFORM_BUFFER,v),n.bufferData(n.UNIFORM_BUFFER,M,T),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,y,v),v})(p),r[p.id]=f,p.addEventListener("dispose",h));let g=u.program;i.updateUBOMapping(p,g);let b=e.render.frame;a[p.id]!==b&&((function(m){let y=r[m.id],v=m.uniforms,M=m.__cache;n.bindBuffer(n.UNIFORM_BUFFER,y);for(let T=0,P=v.length;T<P;T++){let L=Array.isArray(v[T])?v[T]:[v[T]];for(let O=0,X=L.length;O<X;O++){let H=L[O];if(l(H,T,O,M)===!0){let q=H.__offset,ie=Array.isArray(H.value)?H.value:[H.value],k=0;for(let ee=0;ee<ie.length;ee++){let ae=ie[ee],_e=c(ae);typeof ae=="number"||typeof ae=="boolean"?(H.__data[0]=ae,n.bufferSubData(n.UNIFORM_BUFFER,q+k,H.__data)):ae.isMatrix3?(H.__data[0]=ae.elements[0],H.__data[1]=ae.elements[1],H.__data[2]=ae.elements[2],H.__data[3]=0,H.__data[4]=ae.elements[3],H.__data[5]=ae.elements[4],H.__data[6]=ae.elements[5],H.__data[7]=0,H.__data[8]=ae.elements[6],H.__data[9]=ae.elements[7],H.__data[10]=ae.elements[8],H.__data[11]=0):(ae.toArray(H.__data,k),k+=_e.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,q,H.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)})(p),a[p.id]=b)},dispose:function(){for(let p in r)n.deleteBuffer(r[p]);s=[],r={},a={}}}}var rs=class{constructor(e={}){let{canvas:t=mp(),context:i=null,depth:r=!0,stencil:a=!0,alpha:s=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:p=!1}=e,u;this.isWebGLRenderer=!0,u=i!==null?i.getContextAttributes().alpha:s;let f=new Uint32Array(4),g=new Int32Array(4),b=null,m=null,y=[],v=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Vt,this._useLegacyLights=!1,this.toneMapping=Ki,this.toneMappingExposure=1;let M=this,T=!1,P=0,L=0,O=null,X=-1,H=null,q=new Ot,ie=new Ot,k=null,ee=new qe(0),ae=0,_e=t.width,Ce=t.height,ue=1,le=null,me=null,te=new Ot(0,0,_e,Ce),he=new Ot(0,0,_e,Ce),pe=!1,C=new fa,R=!1,W=!1,re=null,G=new bt,K=new Ee,j=new D,Y={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function $(){return O===null?ue:1}let fe,ge,A,oe,ne,J,ye,Re,Ue,Ge,Je,Ve,Xe,ct,qt,Ke,At,mt,Tr,di,bi,Cn,gn,He,ve=i;function nr(F,de){for(let Me=0;Me<F.length;Me++){let xe=F[Me],be=t.getContext(xe,de);if(be!==null)return be}return null}try{let F={alpha:!0,depth:r,stencil:a,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:p};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r160"),t.addEventListener("webglcontextlost",gs,!1),t.addEventListener("webglcontextrestored",La,!1),t.addEventListener("webglcontextcreationerror",un,!1),ve===null){let de=["webgl2","webgl","experimental-webgl"];if(M.isWebGL1Renderer===!0&&de.shift(),ve=nr(de,F),ve===null)throw nr(de)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext<"u"&&ve instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),ve.getShaderPrecisionFormat===void 0&&(ve.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(F){throw console.error("THREE.WebGLRenderer: "+F.message),F}function Dn(){fe=new Hp(ve),ge=new Op(ve,fe,e),fe.init(ge),Cn=new im(ve,fe,ge),A=new tm(ve,fe,ge),oe=new Vp(ve),ne=new jf,J=new nm(ve,fe,A,ne,ge,Cn,oe),ye=new Fp(M),Re=new zp(M),Ue=new Ip(ve,ge),gn=new Dp(ve,fe,Ue,ge),Ge=new kp(ve,Ue,oe,gn),Je=new Yp(ve,Ge,Ue,oe),Tr=new jp(ve,ge,J),Ke=new Bp(ne),Ve=new Xf(M,ye,Re,fe,ge,gn,Ke),Xe=new am(M,ne),ct=new qf,qt=new $f(fe,ge),mt=new Up(M,ye,Re,A,Je,u,l),At=new em(M,Je,ge),He=new sm(ve,oe,ge,A),di=new Np(ve,fe,oe,ge),bi=new Gp(ve,fe,oe,ge),oe.programs=Ve.programs,M.capabilities=ge,M.extensions=fe,M.properties=ne,M.renderLists=ct,M.shadowMap=At,M.state=A,M.info=oe}Dn();let on=new bc(M,ve);function gs(F){F.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function La(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;let F=oe.autoReset,de=At.enabled,Me=At.autoUpdate,xe=At.needsUpdate,be=At.type;Dn(),oe.autoReset=F,At.enabled=de,At.autoUpdate=Me,At.needsUpdate=xe,At.type=be}function un(F){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",F.statusMessage)}function wr(F){let de=F.target;de.removeEventListener("dispose",wr),(function(Me){(function(xe){let be=ne.get(xe).programs;be!==void 0&&(be.forEach((function(Fe){Ve.releaseProgram(Fe)})),xe.isShaderMaterial&&Ve.releaseShaderCache(xe))})(Me),ne.remove(Me)})(de)}function vs(F,de,Me){F.transparent===!0&&F.side===2&&F.forceSinglePass===!1?(F.side=Mn,F.needsUpdate=!0,ln(F,de,Me),F.side=$i,F.needsUpdate=!0,ln(F,de,Me),F.side=2):ln(F,de,Me)}this.xr=on,this.getContext=function(){return ve},this.getContextAttributes=function(){return ve.getContextAttributes()},this.forceContextLoss=function(){let F=fe.get("WEBGL_lose_context");F&&F.loseContext()},this.forceContextRestore=function(){let F=fe.get("WEBGL_lose_context");F&&F.restoreContext()},this.getPixelRatio=function(){return ue},this.setPixelRatio=function(F){F!==void 0&&(ue=F,this.setSize(_e,Ce,!1))},this.getSize=function(F){return F.set(_e,Ce)},this.setSize=function(F,de,Me=!0){on.isPresenting?console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting."):(_e=F,Ce=de,t.width=Math.floor(F*ue),t.height=Math.floor(de*ue),Me===!0&&(t.style.width=F+"px",t.style.height=de+"px"),this.setViewport(0,0,F,de))},this.getDrawingBufferSize=function(F){return F.set(_e*ue,Ce*ue).floor()},this.setDrawingBufferSize=function(F,de,Me){_e=F,Ce=de,ue=Me,t.width=Math.floor(F*Me),t.height=Math.floor(de*Me),this.setViewport(0,0,F,de)},this.getCurrentViewport=function(F){return F.copy(q)},this.getViewport=function(F){return F.copy(te)},this.setViewport=function(F,de,Me,xe){F.isVector4?te.set(F.x,F.y,F.z,F.w):te.set(F,de,Me,xe),A.viewport(q.copy(te).multiplyScalar(ue).floor())},this.getScissor=function(F){return F.copy(he)},this.setScissor=function(F,de,Me,xe){F.isVector4?he.set(F.x,F.y,F.z,F.w):he.set(F,de,Me,xe),A.scissor(ie.copy(he).multiplyScalar(ue).floor())},this.getScissorTest=function(){return pe},this.setScissorTest=function(F){A.setScissorTest(pe=F)},this.setOpaqueSort=function(F){le=F},this.setTransparentSort=function(F){me=F},this.getClearColor=function(F){return F.copy(mt.getClearColor())},this.setClearColor=function(){mt.setClearColor.apply(mt,arguments)},this.getClearAlpha=function(){return mt.getClearAlpha()},this.setClearAlpha=function(){mt.setClearAlpha.apply(mt,arguments)},this.clear=function(F=!0,de=!0,Me=!0){let xe=0;if(F){let be=!1;if(O!==null){let Fe=O.texture.format;be=Fe===Eu||Fe===Su||Fe===xu}if(be){let Fe=O.texture.type,et=Fe===gr||Fe===qi||Fe===rh||Fe===vr||Fe===Mu||Fe===bu,rt=mt.getClearColor(),gt=mt.getClearAlpha(),vt=rt.r,Et=rt.g,yt=rt.b;et?(f[0]=vt,f[1]=Et,f[2]=yt,f[3]=gt,ve.clearBufferuiv(ve.COLOR,0,f)):(g[0]=vt,g[1]=Et,g[2]=yt,g[3]=gt,ve.clearBufferiv(ve.COLOR,0,g))}else xe|=ve.COLOR_BUFFER_BIT}de&&(xe|=ve.DEPTH_BUFFER_BIT),Me&&(xe|=ve.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),ve.clear(xe)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",gs,!1),t.removeEventListener("webglcontextrestored",La,!1),t.removeEventListener("webglcontextcreationerror",un,!1),ct.dispose(),qt.dispose(),ne.dispose(),ye.dispose(),Re.dispose(),Je.dispose(),gn.dispose(),He.dispose(),Ve.dispose(),on.dispose(),on.removeEventListener("sessionstart",ys),on.removeEventListener("sessionend",_s),re&&(re.dispose(),re=null),xi.stop()},this.renderBufferDirect=function(F,de,Me,xe,be,Fe){de===null&&(de=Y);let et=be.isMesh&&be.matrixWorld.determinant()<0,rt=(function(Zt,bn,pn,Rt,_t){bn.isScene!==!0&&(bn=Y),J.resetTextureUnits();let Ar=bn.fog,Rr=Rt.isMeshStandardMaterial?bn.environment:null,tl=O===null?M.outputColorSpace:O.isXRRenderTarget===!0?O.texture.colorSpace:Bi,vn=(Rt.isMeshStandardMaterial?Re:ye).get(Rt.envMap||Rr),xn=Rt.vertexColors===!0&&!!pn.attributes.color&&pn.attributes.color.itemSize===4,Ss=!!pn.attributes.tangent&&(!!Rt.normalMap||Rt.anisotropy>0),Hi=!!pn.morphAttributes.position,Ia=!!pn.morphAttributes.normal,Es=!!pn.morphAttributes.color,Nn=Ki;Rt.toneMapped&&(O!==null&&O.isXRRenderTarget!==!0||(Nn=M.toneMapping));let Cr=pn.morphAttributes.position||pn.morphAttributes.normal||pn.morphAttributes.color,Pr=Cr!==void 0?Cr.length:0,Lt=ne.get(Rt),nl=m.state.lights;if(R===!0&&(W===!0||Zt!==H)){let Ln=Zt===H&&Rt.id===X;Ke.setState(Rt,Zt,Ln)}let On=!1;Rt.version===Lt.__version?Lt.needsLights&&Lt.lightsStateVersion!==nl.state.version||Lt.outputColorSpace!==tl||_t.isBatchedMesh&&Lt.batching===!1?On=!0:_t.isBatchedMesh||Lt.batching!==!0?_t.isInstancedMesh&&Lt.instancing===!1?On=!0:_t.isInstancedMesh||Lt.instancing!==!0?_t.isSkinnedMesh&&Lt.skinning===!1?On=!0:_t.isSkinnedMesh||Lt.skinning!==!0?_t.isInstancedMesh&&Lt.instancingColor===!0&&_t.instanceColor===null||_t.isInstancedMesh&&Lt.instancingColor===!1&&_t.instanceColor!==null||Lt.envMap!==vn||Rt.fog===!0&&Lt.fog!==Ar?On=!0:Lt.numClippingPlanes===void 0||Lt.numClippingPlanes===Ke.numPlanes&&Lt.numIntersection===Ke.numIntersection?(Lt.vertexAlphas!==xn||Lt.vertexTangents!==Ss||Lt.morphTargets!==Hi||Lt.morphNormals!==Ia||Lt.morphColors!==Es||Lt.toneMapping!==Nn||ge.isWebGL2===!0&&Lt.morphTargetsCount!==Pr)&&(On=!0):On=!0:On=!0:On=!0:On=!0:(On=!0,Lt.__version=Rt.version);let pi=Lt.currentProgram;On===!0&&(pi=ln(Rt,bn,_t));let rr=!1,Kn=!1,Ti=!1,cn=pi.getUniforms(),Qn=Lt.uniforms;if(A.useProgram(pi.program)&&(rr=!0,Kn=!0,Ti=!0),Rt.id!==X&&(X=Rt.id,Kn=!0),rr||H!==Zt){cn.setValue(ve,"projectionMatrix",Zt.projectionMatrix),cn.setValue(ve,"viewMatrix",Zt.matrixWorldInverse);let Ln=cn.map.cameraPosition;Ln!==void 0&&Ln.setValue(ve,j.setFromMatrixPosition(Zt.matrixWorld)),ge.logarithmicDepthBuffer&&cn.setValue(ve,"logDepthBufFC",2/(Math.log(Zt.far+1)/Math.LN2)),(Rt.isMeshPhongMaterial||Rt.isMeshToonMaterial||Rt.isMeshLambertMaterial||Rt.isMeshBasicMaterial||Rt.isMeshStandardMaterial||Rt.isShaderMaterial)&&cn.setValue(ve,"isOrthographic",Zt.isOrthographicCamera===!0),H!==Zt&&(H=Zt,Kn=!0,Ti=!0)}if(_t.isSkinnedMesh){cn.setOptional(ve,_t,"bindMatrix"),cn.setOptional(ve,_t,"bindMatrixInverse");let Ln=_t.skeleton;Ln&&(ge.floatVertexTextures?(Ln.boneTexture===null&&Ln.computeBoneTexture(),cn.setValue(ve,"boneTexture",Ln.boneTexture,J)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}_t.isBatchedMesh&&(cn.setOptional(ve,_t,"batchingTexture"),cn.setValue(ve,"batchingTexture",_t._matricesTexture,J));let ar=pn.morphAttributes;(ar.position!==void 0||ar.normal!==void 0||ar.color!==void 0&&ge.isWebGL2===!0)&&Tr.update(_t,pn,pi),(Kn||Lt.receiveShadow!==_t.receiveShadow)&&(Lt.receiveShadow=_t.receiveShadow,cn.setValue(ve,"receiveShadow",_t.receiveShadow)),Rt.isMeshGouraudMaterial&&Rt.envMap!==null&&(Qn.envMap.value=vn,Qn.flipEnvMap.value=vn.isCubeTexture&&vn.isRenderTargetTexture===!1?-1:1),Kn&&(cn.setValue(ve,"toneMappingExposure",M.toneMappingExposure),Lt.needsLights&&(En=Ti,(Sn=Qn).ambientLightColor.needsUpdate=En,Sn.lightProbe.needsUpdate=En,Sn.directionalLights.needsUpdate=En,Sn.directionalLightShadows.needsUpdate=En,Sn.pointLights.needsUpdate=En,Sn.pointLightShadows.needsUpdate=En,Sn.spotLights.needsUpdate=En,Sn.spotLightShadows.needsUpdate=En,Sn.rectAreaLights.needsUpdate=En,Sn.hemisphereLights.needsUpdate=En),Ar&&Rt.fog===!0&&Xe.refreshFogUniforms(Qn,Ar),Xe.refreshMaterialUniforms(Qn,Rt,ue,Ce,re),aa.upload(ve,bs(Lt),Qn,J));var Sn,En;if(Rt.isShaderMaterial&&Rt.uniformsNeedUpdate===!0&&(aa.upload(ve,bs(Lt),Qn,J),Rt.uniformsNeedUpdate=!1),Rt.isSpriteMaterial&&cn.setValue(ve,"center",_t.center),cn.setValue(ve,"modelViewMatrix",_t.modelViewMatrix),cn.setValue(ve,"normalMatrix",_t.normalMatrix),cn.setValue(ve,"modelMatrix",_t.matrixWorld),Rt.isShaderMaterial||Rt.isRawShaderMaterial){let Ln=Rt.uniformsGroups;for(let Lr=0,il=Ln.length;Lr<il;Lr++)if(ge.isWebGL2){let $n=Ln[Lr];He.update($n,pi),He.bind($n,pi)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return pi})(F,de,Me,xe,be);A.setMaterial(xe,et);let gt=Me.index,vt=1;if(xe.wireframe===!0){if(gt=Ge.getWireframeAttribute(Me),gt===void 0)return;vt=2}let Et=Me.drawRange,yt=Me.attributes.position,zt=Et.start*vt,Pn=(Et.start+Et.count)*vt;Fe!==null&&(zt=Math.max(zt,Fe.start*vt),Pn=Math.min(Pn,(Fe.start+Fe.count)*vt)),gt!==null?(zt=Math.max(zt,0),Pn=Math.min(Pn,gt.count)):yt!=null&&(zt=Math.max(zt,0),Pn=Math.min(Pn,yt.count));let ui=Pn-zt;if(ui<0||ui===1/0)return;let zi;gn.setup(be,xe,rt,Me,gt);let Ht=di;if(gt!==null&&(zi=Ue.get(gt),Ht=bi,Ht.setIndex(zi)),be.isMesh)xe.wireframe===!0?(A.setLineWidth(xe.wireframeLinewidth*$()),Ht.setMode(ve.LINES)):Ht.setMode(ve.TRIANGLES);else if(be.isLine){let Zt=xe.linewidth;Zt===void 0&&(Zt=1),A.setLineWidth(Zt*$()),be.isLineSegments?Ht.setMode(ve.LINES):be.isLineLoop?Ht.setMode(ve.LINE_LOOP):Ht.setMode(ve.LINE_STRIP)}else be.isPoints?Ht.setMode(ve.POINTS):be.isSprite&&Ht.setMode(ve.TRIANGLES);if(be.isBatchedMesh)Ht.renderMultiDraw(be._multiDrawStarts,be._multiDrawCounts,be._multiDrawCount);else if(be.isInstancedMesh)Ht.renderInstances(zt,ui,be.count);else if(Me.isInstancedBufferGeometry){let Zt=Me._maxInstanceCount!==void 0?Me._maxInstanceCount:1/0,bn=Math.min(Me.instanceCount,Zt);Ht.renderInstances(zt,ui,bn)}else Ht.render(zt,ui)},this.compile=function(F,de,Me=null){Me===null&&(Me=F),m=qt.get(Me),m.init(),v.push(m),Me.traverseVisible((function(be){be.isLight&&be.layers.test(de.layers)&&(m.pushLight(be),be.castShadow&&m.pushShadow(be))})),F!==Me&&F.traverseVisible((function(be){be.isLight&&be.layers.test(de.layers)&&(m.pushLight(be),be.castShadow&&m.pushShadow(be))})),m.setupLights(M._useLegacyLights);let xe=new Set;return F.traverse((function(be){let Fe=be.material;if(Fe)if(Array.isArray(Fe))for(let et=0;et<Fe.length;et++){let rt=Fe[et];vs(rt,Me,be),xe.add(rt)}else vs(Fe,Me,be),xe.add(Fe)})),v.pop(),m=null,xe},this.compileAsync=function(F,de,Me=null){let xe=this.compile(F,de,Me);return new Promise((be=>{function Fe(){xe.forEach((function(et){ne.get(et).currentProgram.isReady()&&xe.delete(et)})),xe.size!==0?setTimeout(Fe,10):be(F)}fe.get("KHR_parallel_shader_compile")!==null?Fe():setTimeout(Fe,10)}))};let Jn=null;function ys(){xi.stop()}function _s(){xi.start()}let xi=new Pu;function ir(F,de,Me,xe){if(F.visible===!1)return;if(F.layers.test(de.layers)){if(F.isGroup)Me=F.renderOrder;else if(F.isLOD)F.autoUpdate===!0&&F.update(de);else if(F.isLight)m.pushLight(F),F.castShadow&&m.pushShadow(F);else if(F.isSprite){if(!F.frustumCulled||C.intersectsSprite(F)){xe&&j.setFromMatrixPosition(F.matrixWorld).applyMatrix4(G);let Fe=Je.update(F),et=F.material;et.visible&&b.push(F,Fe,et,Me,j.z,null)}}else if((F.isMesh||F.isLine||F.isPoints)&&(!F.frustumCulled||C.intersectsObject(F))){let Fe=Je.update(F),et=F.material;if(xe&&(F.boundingSphere!==void 0?(F.boundingSphere===null&&F.computeBoundingSphere(),j.copy(F.boundingSphere.center)):(Fe.boundingSphere===null&&Fe.computeBoundingSphere(),j.copy(Fe.boundingSphere.center)),j.applyMatrix4(F.matrixWorld).applyMatrix4(G)),Array.isArray(et)){let rt=Fe.groups;for(let gt=0,vt=rt.length;gt<vt;gt++){let Et=rt[gt],yt=et[Et.materialIndex];yt&&yt.visible&&b.push(F,Fe,yt,Me,j.z,Et)}}else et.visible&&b.push(F,Fe,et,Me,j.z,null)}}let be=F.children;for(let Fe=0,et=be.length;Fe<et;Fe++)ir(be[Fe],de,Me,xe)}function Ms(F,de,Me,xe){let be=F.opaque,Fe=F.transmissive,et=F.transparent;m.setupLightsView(Me),R===!0&&Ke.setGlobalState(M.clippingPlanes,Me),Fe.length>0&&(function(rt,gt,vt,Et){if((vt.isScene===!0?vt.overrideMaterial:null)!==null)return;let zt=ge.isWebGL2;re===null&&(re=new Rn(1,1,{generateMipmaps:!0,type:fe.has("EXT_color_buffer_half_float")?ai:gr,minFilter:la,samples:zt?4:0})),M.getDrawingBufferSize(K),zt?re.setSize(K.x,K.y):re.setSize(vo(K.x),vo(K.y));let Pn=M.getRenderTarget();M.setRenderTarget(re),M.getClearColor(ee),ae=M.getClearAlpha(),ae<1&&M.setClearColor(16777215,.5),M.clear();let ui=M.toneMapping;M.toneMapping=Ki,Si(rt,vt,Et),J.updateMultisampleRenderTarget(re),J.updateRenderTargetMipmap(re);let zi=!1;for(let Ht=0,Zt=gt.length;Ht<Zt;Ht++){let bn=gt[Ht],pn=bn.object,Rt=bn.geometry,_t=bn.material,Ar=bn.group;if(_t.side===2&&pn.layers.test(Et.layers)){let Rr=_t.side;_t.side=Mn,_t.needsUpdate=!0,Ei(pn,vt,Et,Rt,_t,Ar),_t.side=Rr,_t.needsUpdate=!0,zi=!0}}zi===!0&&(J.updateMultisampleRenderTarget(re),J.updateRenderTargetMipmap(re)),M.setRenderTarget(Pn),M.setClearColor(ee,ae),M.toneMapping=ui})(be,Fe,de,Me),xe&&A.viewport(q.copy(xe)),be.length>0&&Si(be,de,Me),Fe.length>0&&Si(Fe,de,Me),et.length>0&&Si(et,de,Me),A.buffers.depth.setTest(!0),A.buffers.depth.setMask(!0),A.buffers.color.setMask(!0),A.setPolygonOffset(!1)}function Si(F,de,Me){let xe=de.isScene===!0?de.overrideMaterial:null;for(let be=0,Fe=F.length;be<Fe;be++){let et=F[be],rt=et.object,gt=et.geometry,vt=xe===null?et.material:xe,Et=et.group;rt.layers.test(Me.layers)&&Ei(rt,de,Me,gt,vt,Et)}}function Ei(F,de,Me,xe,be,Fe){F.onBeforeRender(M,de,Me,xe,be,Fe),F.modelViewMatrix.multiplyMatrices(Me.matrixWorldInverse,F.matrixWorld),F.normalMatrix.getNormalMatrix(F.modelViewMatrix),be.onBeforeRender(M,de,Me,xe,F,Fe),be.transparent===!0&&be.side===2&&be.forceSinglePass===!1?(be.side=Mn,be.needsUpdate=!0,M.renderBufferDirect(Me,de,xe,be,F,Fe),be.side=$i,be.needsUpdate=!0,M.renderBufferDirect(Me,de,xe,be,F,Fe),be.side=2):M.renderBufferDirect(Me,de,xe,be,F,Fe),F.onAfterRender(M,de,Me,xe,be,Fe)}function ln(F,de,Me){de.isScene!==!0&&(de=Y);let xe=ne.get(F),be=m.state.lights,Fe=m.state.shadowsArray,et=be.state.version,rt=Ve.getParameters(F,be.state,Fe,de,Me),gt=Ve.getProgramCacheKey(rt),vt=xe.programs;xe.environment=F.isMeshStandardMaterial?de.environment:null,xe.fog=de.fog,xe.envMap=(F.isMeshStandardMaterial?Re:ye).get(F.envMap||xe.environment),vt===void 0&&(F.addEventListener("dispose",wr),vt=new Map,xe.programs=vt);let Et=vt.get(gt);if(Et!==void 0){if(xe.currentProgram===Et&&xe.lightsStateVersion===et)return xs(F,rt),Et}else rt.uniforms=Ve.getUniforms(F),F.onBuild(Me,rt,M),F.onBeforeCompile(rt,M),Et=Ve.acquireProgram(rt,gt),vt.set(gt,Et),xe.uniforms=rt.uniforms;let yt=xe.uniforms;return(F.isShaderMaterial||F.isRawShaderMaterial)&&F.clipping!==!0||(yt.clippingPlanes=Ke.uniform),xs(F,rt),xe.needsLights=(function(zt){return zt.isMeshLambertMaterial||zt.isMeshToonMaterial||zt.isMeshPhongMaterial||zt.isMeshStandardMaterial||zt.isShadowMaterial||zt.isShaderMaterial&&zt.lights===!0})(F),xe.lightsStateVersion=et,xe.needsLights&&(yt.ambientLightColor.value=be.state.ambient,yt.lightProbe.value=be.state.probe,yt.directionalLights.value=be.state.directional,yt.directionalLightShadows.value=be.state.directionalShadow,yt.spotLights.value=be.state.spot,yt.spotLightShadows.value=be.state.spotShadow,yt.rectAreaLights.value=be.state.rectArea,yt.ltc_1.value=be.state.rectAreaLTC1,yt.ltc_2.value=be.state.rectAreaLTC2,yt.pointLights.value=be.state.point,yt.pointLightShadows.value=be.state.pointShadow,yt.hemisphereLights.value=be.state.hemi,yt.directionalShadowMap.value=be.state.directionalShadowMap,yt.directionalShadowMatrix.value=be.state.directionalShadowMatrix,yt.spotShadowMap.value=be.state.spotShadowMap,yt.spotLightMatrix.value=be.state.spotLightMatrix,yt.spotLightMap.value=be.state.spotLightMap,yt.pointShadowMap.value=be.state.pointShadowMap,yt.pointShadowMatrix.value=be.state.pointShadowMatrix),xe.currentProgram=Et,xe.uniformsList=null,Et}function bs(F){if(F.uniformsList===null){let de=F.currentProgram.getUniforms();F.uniformsList=aa.seqWithValue(de.seq,F.uniforms)}return F.uniformsList}function xs(F,de){let Me=ne.get(F);Me.outputColorSpace=de.outputColorSpace,Me.batching=de.batching,Me.instancing=de.instancing,Me.instancingColor=de.instancingColor,Me.skinning=de.skinning,Me.morphTargets=de.morphTargets,Me.morphNormals=de.morphNormals,Me.morphColors=de.morphColors,Me.morphTargetsCount=de.morphTargetsCount,Me.numClippingPlanes=de.numClippingPlanes,Me.numIntersection=de.numClipIntersection,Me.vertexAlphas=de.vertexAlphas,Me.vertexTangents=de.vertexTangents,Me.toneMapping=de.toneMapping}xi.setAnimationLoop((function(F){Jn&&Jn(F)})),typeof self<"u"&&xi.setContext(self),this.setAnimationLoop=function(F){Jn=F,on.setAnimationLoop(F),F===null?xi.stop():xi.start()},on.addEventListener("sessionstart",ys),on.addEventListener("sessionend",_s),this.render=function(F,de){if(de!==void 0&&de.isCamera!==!0)return void console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");if(T===!0)return;F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),de.parent===null&&de.matrixWorldAutoUpdate===!0&&de.updateMatrixWorld(),on.enabled===!0&&on.isPresenting===!0&&(on.cameraAutoUpdate===!0&&on.updateCamera(de),de=on.getCamera()),F.isScene===!0&&F.onBeforeRender(M,F,de,O),m=qt.get(F,v.length),m.init(),v.push(m),G.multiplyMatrices(de.projectionMatrix,de.matrixWorldInverse),C.setFromProjectionMatrix(G),W=this.localClippingEnabled,R=Ke.init(this.clippingPlanes,W),b=ct.get(F,y.length),b.init(),y.push(b),ir(F,de,0,M.sortObjects),b.finish(),M.sortObjects===!0&&b.sort(le,me),this.info.render.frame++,R===!0&&Ke.beginShadows();let Me=m.state.shadowsArray;if(At.render(Me,F,de),R===!0&&Ke.endShadows(),this.info.autoReset===!0&&this.info.reset(),mt.render(b,F),m.setupLights(M._useLegacyLights),de.isArrayCamera){let xe=de.cameras;for(let be=0,Fe=xe.length;be<Fe;be++){let et=xe[be];Ms(b,F,et,et.viewport)}}else Ms(b,F,de);O!==null&&(J.updateMultisampleRenderTarget(O),J.updateRenderTargetMipmap(O)),F.isScene===!0&&F.onAfterRender(M,F,de),gn.resetDefaultState(),X=-1,H=null,v.pop(),m=v.length>0?v[v.length-1]:null,y.pop(),b=y.length>0?y[y.length-1]:null},this.getActiveCubeFace=function(){return P},this.getActiveMipmapLevel=function(){return L},this.getRenderTarget=function(){return O},this.setRenderTargetTextures=function(F,de,Me){ne.get(F.texture).__webglTexture=de,ne.get(F.depthTexture).__webglTexture=Me;let xe=ne.get(F);xe.__hasExternalTextures=!0,xe.__hasExternalTextures&&(xe.__autoAllocateDepthBuffer=Me===void 0,xe.__autoAllocateDepthBuffer||fe.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),xe.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(F,de){let Me=ne.get(F);Me.__webglFramebuffer=de,Me.__useDefaultFramebuffer=de===void 0},this.setRenderTarget=function(F,de=0,Me=0){O=F,P=de,L=Me;let xe=!0,be=null,Fe=!1,et=!1;if(F){let rt=ne.get(F);rt.__useDefaultFramebuffer!==void 0?(A.bindFramebuffer(ve.FRAMEBUFFER,null),xe=!1):rt.__webglFramebuffer===void 0?J.setupRenderTarget(F):rt.__hasExternalTextures&&J.rebindTextures(F,ne.get(F.texture).__webglTexture,ne.get(F.depthTexture).__webglTexture);let gt=F.texture;(gt.isData3DTexture||gt.isDataArrayTexture||gt.isCompressedArrayTexture)&&(et=!0);let vt=ne.get(F).__webglFramebuffer;F.isWebGLCubeRenderTarget?(be=Array.isArray(vt[de])?vt[de][Me]:vt[de],Fe=!0):be=ge.isWebGL2&&F.samples>0&&J.useMultisampledRTT(F)===!1?ne.get(F).__webglMultisampledFramebuffer:Array.isArray(vt)?vt[Me]:vt,q.copy(F.viewport),ie.copy(F.scissor),k=F.scissorTest}else q.copy(te).multiplyScalar(ue).floor(),ie.copy(he).multiplyScalar(ue).floor(),k=pe;if(A.bindFramebuffer(ve.FRAMEBUFFER,be)&&ge.drawBuffers&&xe&&A.drawBuffers(F,be),A.viewport(q),A.scissor(ie),A.setScissorTest(k),Fe){let rt=ne.get(F.texture);ve.framebufferTexture2D(ve.FRAMEBUFFER,ve.COLOR_ATTACHMENT0,ve.TEXTURE_CUBE_MAP_POSITIVE_X+de,rt.__webglTexture,Me)}else if(et){let rt=ne.get(F.texture),gt=de||0;ve.framebufferTextureLayer(ve.FRAMEBUFFER,ve.COLOR_ATTACHMENT0,rt.__webglTexture,Me||0,gt)}X=-1},this.readRenderTargetPixels=function(F,de,Me,xe,be,Fe,et){if(!F||!F.isWebGLRenderTarget)return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let rt=ne.get(F).__webglFramebuffer;if(F.isWebGLCubeRenderTarget&&et!==void 0&&(rt=rt[et]),rt){A.bindFramebuffer(ve.FRAMEBUFFER,rt);try{let gt=F.texture,vt=gt.format,Et=gt.type;if(vt!==gi&&Cn.convert(vt)!==ve.getParameter(ve.IMPLEMENTATION_COLOR_READ_FORMAT))return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");let yt=Et===ai&&(fe.has("EXT_color_buffer_half_float")||ge.isWebGL2&&fe.has("EXT_color_buffer_float"));if(!(Et===gr||Cn.convert(Et)===ve.getParameter(ve.IMPLEMENTATION_COLOR_READ_TYPE)||Et===Zi&&(ge.isWebGL2||fe.has("OES_texture_float")||fe.has("WEBGL_color_buffer_float"))||yt))return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");de>=0&&de<=F.width-xe&&Me>=0&&Me<=F.height-be&&ve.readPixels(de,Me,xe,be,Cn.convert(vt),Cn.convert(Et),Fe)}finally{let gt=O!==null?ne.get(O).__webglFramebuffer:null;A.bindFramebuffer(ve.FRAMEBUFFER,gt)}}},this.copyFramebufferToTexture=function(F,de,Me=0){let xe=Math.pow(2,-Me),be=Math.floor(de.image.width*xe),Fe=Math.floor(de.image.height*xe);J.setTexture2D(de,0),ve.copyTexSubImage2D(ve.TEXTURE_2D,Me,0,0,F.x,F.y,be,Fe),A.unbindTexture()},this.copyTextureToTexture=function(F,de,Me,xe=0){let be=de.image.width,Fe=de.image.height,et=Cn.convert(Me.format),rt=Cn.convert(Me.type);J.setTexture2D(Me,0),ve.pixelStorei(ve.UNPACK_FLIP_Y_WEBGL,Me.flipY),ve.pixelStorei(ve.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Me.premultiplyAlpha),ve.pixelStorei(ve.UNPACK_ALIGNMENT,Me.unpackAlignment),de.isDataTexture?ve.texSubImage2D(ve.TEXTURE_2D,xe,F.x,F.y,be,Fe,et,rt,de.image.data):de.isCompressedTexture?ve.compressedTexSubImage2D(ve.TEXTURE_2D,xe,F.x,F.y,de.mipmaps[0].width,de.mipmaps[0].height,et,de.mipmaps[0].data):ve.texSubImage2D(ve.TEXTURE_2D,xe,F.x,F.y,et,rt,de.image),xe===0&&Me.generateMipmaps&&ve.generateMipmap(ve.TEXTURE_2D),A.unbindTexture()},this.copyTextureToTexture3D=function(F,de,Me,xe,be=0){if(M.isWebGL1Renderer)return void console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");let Fe=F.max.x-F.min.x+1,et=F.max.y-F.min.y+1,rt=F.max.z-F.min.z+1,gt=Cn.convert(xe.format),vt=Cn.convert(xe.type),Et;if(xe.isData3DTexture)J.setTexture3D(xe,0),Et=ve.TEXTURE_3D;else{if(!xe.isDataArrayTexture&&!xe.isCompressedArrayTexture)return void console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");J.setTexture2DArray(xe,0),Et=ve.TEXTURE_2D_ARRAY}ve.pixelStorei(ve.UNPACK_FLIP_Y_WEBGL,xe.flipY),ve.pixelStorei(ve.UNPACK_PREMULTIPLY_ALPHA_WEBGL,xe.premultiplyAlpha),ve.pixelStorei(ve.UNPACK_ALIGNMENT,xe.unpackAlignment);let yt=ve.getParameter(ve.UNPACK_ROW_LENGTH),zt=ve.getParameter(ve.UNPACK_IMAGE_HEIGHT),Pn=ve.getParameter(ve.UNPACK_SKIP_PIXELS),ui=ve.getParameter(ve.UNPACK_SKIP_ROWS),zi=ve.getParameter(ve.UNPACK_SKIP_IMAGES),Ht=Me.isCompressedTexture?Me.mipmaps[be]:Me.image;ve.pixelStorei(ve.UNPACK_ROW_LENGTH,Ht.width),ve.pixelStorei(ve.UNPACK_IMAGE_HEIGHT,Ht.height),ve.pixelStorei(ve.UNPACK_SKIP_PIXELS,F.min.x),ve.pixelStorei(ve.UNPACK_SKIP_ROWS,F.min.y),ve.pixelStorei(ve.UNPACK_SKIP_IMAGES,F.min.z),Me.isDataTexture||Me.isData3DTexture?ve.texSubImage3D(Et,be,de.x,de.y,de.z,Fe,et,rt,gt,vt,Ht.data):Me.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),ve.compressedTexSubImage3D(Et,be,de.x,de.y,de.z,Fe,et,rt,gt,Ht.data)):ve.texSubImage3D(Et,be,de.x,de.y,de.z,Fe,et,rt,gt,vt,Ht),ve.pixelStorei(ve.UNPACK_ROW_LENGTH,yt),ve.pixelStorei(ve.UNPACK_IMAGE_HEIGHT,zt),ve.pixelStorei(ve.UNPACK_SKIP_PIXELS,Pn),ve.pixelStorei(ve.UNPACK_SKIP_ROWS,ui),ve.pixelStorei(ve.UNPACK_SKIP_IMAGES,zi),be===0&&xe.generateMipmaps&&ve.generateMipmap(Et),A.unbindTexture()},this.initTexture=function(F){F.isCubeTexture?J.setTextureCube(F,0):F.isData3DTexture?J.setTexture3D(F,0):F.isDataArrayTexture||F.isCompressedArrayTexture?J.setTexture2DArray(F,0):J.setTexture2D(F,0),A.unbindTexture()},this.resetState=function(){P=0,L=0,O=null,A.reset(),gn.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ha}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=e===ah?"display-p3":"srgb",t.unpackColorSpace=Ft.workingColorSpace===Wo?"display-p3":"srgb"}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===Vt?_r:wu}set outputEncoding(e){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=e===_r?Vt:Bi}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(e){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=e}},xc=class extends rs{};xc.prototype.isWebGL1Renderer=!0;var Ro=class n{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new qe(e),this.density=t}clone(){return new n(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var va=class extends jt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t}},Sc=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=rc,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.version=0,this.uuid=_i()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return console.warn("THREE.InterleavedBuffer: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let r=0,a=this.stride;r<a;r++)this.array[e+r]=t.array[i+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=_i()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(t,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=_i()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Tn=new D,Co=class n{constructor(e,t,i,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=r}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)Tn.fromBufferAttribute(this,t),Tn.applyMatrix4(e),this.setXYZ(t,Tn.x,Tn.y,Tn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Tn.fromBufferAttribute(this,t),Tn.applyNormalMatrix(e),this.setXYZ(t,Tn.x,Tn.y,Tn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Tn.fromBufferAttribute(this,t),Tn.transformDirection(e),this.setXYZ(t,Tn.x,Tn.y,Tn.z);return this}setX(e,t){return this.normalized&&(t=Bt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Bt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Bt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Bt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=yi(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=yi(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=yi(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=yi(t,this.array)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=Bt(t,this.array),i=Bt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=Bt(t,this.array),i=Bt(i,this.array),r=Bt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=r,this}setXYZW(e,t,i,r,a){return e=e*this.data.stride+this.offset,this.normalized&&(t=Bt(t,this.array),i=Bt(i,this.array),r=Bt(r,this.array),a=Bt(a,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=r,this.data.array[e+3]=a,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let r=i*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)t.push(this.data.array[r+a])}return new xt(new this.array.constructor(t),this.itemSize,this.normalized)}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new n(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let r=i*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)t.push(this.data.array[r+a])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Xt=class extends Mi{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new qe(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Kr,Wa=new D,Qr=new D,$r=new D,ea=new Ee,Xa=new Ee,Ou=new bt,Js=new D,ja=new D,Ks=new D,qd=new Ee,Wl=new Ee,Zd=new Ee,Yt=class extends jt{constructor(e=new Xt){if(super(),this.isSprite=!0,this.type="Sprite",Kr===void 0){Kr=new St;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Sc(t,5);Kr.setIndex([0,1,2,0,2,3]),Kr.setAttribute("position",new Co(i,3,0,!1)),Kr.setAttribute("uv",new Co(i,2,3,!1))}this.geometry=Kr,this.material=e,this.center=new Ee(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Qr.setFromMatrixScale(this.matrixWorld),Ou.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),$r.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Qr.multiplyScalar(-$r.z);let i=this.material.rotation,r,a;i!==0&&(a=Math.cos(i),r=Math.sin(i));let s=this.center;Qs(Js.set(-.5,-.5,0),$r,s,Qr,r,a),Qs(ja.set(.5,-.5,0),$r,s,Qr,r,a),Qs(Ks.set(.5,.5,0),$r,s,Qr,r,a),qd.set(0,0),Wl.set(1,0),Zd.set(1,1);let o=e.ray.intersectTriangle(Js,ja,Ks,!1,Wa);if(o===null&&(Qs(ja.set(-.5,.5,0),$r,s,Qr,r,a),Wl.set(0,1),o=e.ray.intersectTriangle(Js,Ks,ja,!1,Wa),o===null))return;let l=e.ray.origin.distanceTo(Wa);l<e.near||l>e.far||t.push({distance:l,point:Wa.clone(),uv:Ji.getInterpolation(Wa,Js,ja,Ks,qd,Wl,Zd,new Ee),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function Qs(n,e,t,i,r,a){ea.subVectors(n,t).addScalar(.5).multiply(i),r!==void 0?(Xa.x=a*ea.x-r*ea.y,Xa.y=r*ea.x+a*ea.y):Xa.copy(ea),n.copy(e),n.x+=Xa.x,n.y+=Xa.y,n.applyMatrix4(Ou)}var r0=new D,a0=new D;var s0=new D,o0=new Ot,l0=new Ot,c0=new D,h0=new bt,d0=new D,u0=new oi,p0=new bt,f0=new ua;var m0=new bt,g0=new bt;var Po=class extends xt{constructor(e,t,i,r=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},ta=new bt,Jd=new bt,$s=[],Kd=new si,om=new bt,Ya=new st,qa=new oi,as=class extends st{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Po(new Float32Array(16*i),16),this.instanceColor=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,om)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new si),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,ta),Kd.copy(e.boundingBox).applyMatrix4(ta),this.boundingBox.union(Kd)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new oi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,ta),qa.copy(e.boundingSphere).applyMatrix4(ta),this.boundingSphere.union(qa)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,3*e)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,16*e)}raycast(e,t){let i=this.matrixWorld,r=this.count;if(Ya.geometry=this.geometry,Ya.material=this.material,Ya.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),qa.copy(this.boundingSphere),qa.applyMatrix4(i),e.ray.intersectsSphere(qa)!==!1))for(let a=0;a<r;a++){this.getMatrixAt(a,ta),Jd.multiplyMatrices(i,ta),Ya.matrixWorld=Jd,Ya.raycast(e,$s);for(let s=0,o=$s.length;s<o;s++){let l=$s[s];l.instanceId=a,l.object=this,t.push(l)}$s.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Po(new Float32Array(3*this.instanceMatrix.count),3)),t.toArray(this.instanceColor.array,3*e)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,16*e)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"})}};var Ec=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(e,t){let i=this.pool,r=this.list;this.index>=i.length&&i.push({start:-1,count:-1,z:-1});let a=i[this.index];r.push(a),this.index++,a.start=e.start,a.count=e.count,a.z=t}reset(){this.list.length=0,this.index=0}};var v0=new bt,y0=new bt,_0=new bt,M0=new bt,b0=new fa,x0=new si,S0=new oi,E0=new D,T0=new Ec,w0=new st;var ya=class extends Mi{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new qe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Qd=new D,$d=new D,eu=new bt,Xl=new ua,eo=new oi,ss=class extends jt{constructor(e=new St,t=new ya){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let r=1,a=t.count;r<a;r++)Qd.fromBufferAttribute(t,r-1),$d.fromBufferAttribute(t,r),i[r]=i[r-1],i[r]+=Qd.distanceTo($d);e.setAttribute("lineDistance",new $e(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let i=this.geometry,r=this.matrixWorld,a=e.params.Line.threshold,s=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),eo.copy(i.boundingSphere),eo.applyMatrix4(r),eo.radius+=a,e.ray.intersectsSphere(eo)===!1)return;eu.copy(r).invert(),Xl.copy(e.ray).applyMatrix4(eu);let o=a/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=new D,h=new D,p=new D,u=new D,f=this.isLineSegments?2:1,g=i.index,b=i.attributes.position;if(g!==null)for(let m=Math.max(0,s.start),y=Math.min(g.count,s.start+s.count)-1;m<y;m+=f){let v=g.getX(m),M=g.getX(m+1);if(c.fromBufferAttribute(b,v),h.fromBufferAttribute(b,M),Xl.distanceSqToSegment(c,h,u,p)>l)continue;u.applyMatrix4(this.matrixWorld);let T=e.ray.origin.distanceTo(u);T<e.near||T>e.far||t.push({distance:T,point:p.clone().applyMatrix4(this.matrixWorld),index:m,face:null,faceIndex:null,object:this})}else for(let m=Math.max(0,s.start),y=Math.min(b.count,s.start+s.count)-1;m<y;m+=f){if(c.fromBufferAttribute(b,m),h.fromBufferAttribute(b,m+1),Xl.distanceSqToSegment(c,h,u,p)>l)continue;u.applyMatrix4(this.matrixWorld);let v=e.ray.origin.distanceTo(u);v<e.near||v>e.far||t.push({distance:v,point:p.clone().applyMatrix4(this.matrixWorld),index:m,face:null,faceIndex:null,object:this})}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let i=e[t[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let s=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[s]=r}}}}},tu=new D,nu=new D,Lo=class extends ss{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let r=0,a=t.count;r<a;r+=2)tu.fromBufferAttribute(t,r),nu.fromBufferAttribute(t,r+1),i[r]=r===0?0:i[r-1],i[r+1]=i[r]+tu.distanceTo(nu);e.setAttribute("lineDistance",new $e(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Un=class extends Mi{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new qe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},iu=new bt,Tc=new ua,to=new oi,no=new D,Vn=class extends jt{constructor(e=new St,t=new Un){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let i=this.geometry,r=this.matrixWorld,a=e.params.Points.threshold,s=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),to.copy(i.boundingSphere),to.applyMatrix4(r),to.radius+=a,e.ray.intersectsSphere(to)===!1)return;iu.copy(r).invert(),Tc.copy(e.ray).applyMatrix4(iu);let o=a/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=i.index,h=i.attributes.position;if(c!==null)for(let p=Math.max(0,s.start),u=Math.min(c.count,s.start+s.count);p<u;p++){let f=c.getX(p);no.fromBufferAttribute(h,f),ru(no,f,l,r,e,t,this)}else for(let p=Math.max(0,s.start),u=Math.min(h.count,s.start+s.count);p<u;p++)no.fromBufferAttribute(h,p),ru(no,p,l,r,e,t,this)}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let i=e[t[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let s=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[s]=r}}}}};function ru(n,e,t,i,r,a,s){let o=Tc.distanceSqToPoint(n);if(o<t){let l=new D;Tc.closestPointToPoint(n,l),l.applyMatrix4(i);let c=r.ray.origin.distanceTo(l);if(c<r.near||c>r.far)return;a.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,object:s})}}var Mr=class extends In{constructor(e,t,i,r,a,s,o,l,c){super(e,t,i,r,a,s,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},qn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,r=this.getPoint(0),a=0;t.push(0);for(let s=1;s<=e;s++)i=this.getPoint(s/e),a+=i.distanceTo(r),t.push(a),r=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let i=this.getLengths(),r=0,a=i.length,s;s=t||e*i[a-1];let o,l=0,c=a-1;for(;l<=c;)if(r=Math.floor(l+(c-l)/2),o=i[r]-s,o<0)l=r+1;else{if(!(o>0)){c=r;break}c=r-1}if(r=c,i[r]===s)return r/(a-1);let h=i[r];return(r+(s-h)/(i[r+1]-h))/(a-1)}getTangent(e,t){let r=e-1e-4,a=e+1e-4;r<0&&(r=0),a>1&&(a=1);let s=this.getPoint(r),o=this.getPoint(a),l=t||(s.isVector2?new Ee:new D);return l.copy(o).sub(s).normalize(),l}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t){let i=new D,r=[],a=[],s=[],o=new D,l=new bt;for(let f=0;f<=e;f++){let g=f/e;r[f]=this.getTangentAt(g,new D)}a[0]=new D,s[0]=new D;let c=Number.MAX_VALUE,h=Math.abs(r[0].x),p=Math.abs(r[0].y),u=Math.abs(r[0].z);h<=c&&(c=h,i.set(1,0,0)),p<=c&&(c=p,i.set(0,1,0)),u<=c&&i.set(0,0,1),o.crossVectors(r[0],i).normalize(),a[0].crossVectors(r[0],o),s[0].crossVectors(r[0],a[0]);for(let f=1;f<=e;f++){if(a[f]=a[f-1].clone(),s[f]=s[f-1].clone(),o.crossVectors(r[f-1],r[f]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(dn(r[f-1].dot(r[f]),-1,1));a[f].applyMatrix4(l.makeRotationAxis(o,g))}s[f].crossVectors(r[f],a[f])}if(t===!0){let f=Math.acos(dn(a[0].dot(a[e]),-1,1));f/=e,r[0].dot(o.crossVectors(a[0],a[e]))>0&&(f=-f);for(let g=1;g<=e;g++)a[g].applyMatrix4(l.makeRotationAxis(r[g],f*g)),s[g].crossVectors(r[g],a[g])}return{tangents:r,normals:a,binormals:s}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},os=class extends qn{constructor(e=0,t=0,i=1,r=1,a=0,s=2*Math.PI,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=r,this.aStartAngle=a,this.aEndAngle=s,this.aClockwise=o,this.aRotation=l}getPoint(e,t){let i=t||new Ee,r=2*Math.PI,a=this.aEndAngle-this.aStartAngle,s=Math.abs(a)<Number.EPSILON;for(;a<0;)a+=r;for(;a>r;)a-=r;a<Number.EPSILON&&(a=s?0:r),this.aClockwise!==!0||s||(a===r?a=-r:a-=r);let o=this.aStartAngle+e*a,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),p=Math.sin(this.aRotation),u=l-this.aX,f=c-this.aY;l=u*h-f*p+this.aX,c=u*p+f*h+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},wc=class extends os{constructor(e,t,i,r,a,s){super(e,t,i,i,r,a,s),this.isArcCurve=!0,this.type="ArcCurve"}};function oh(){let n=0,e=0,t=0,i=0;function r(a,s,o,l){n=a,e=o,t=-3*a+3*s-2*o-l,i=2*a-2*s+o+l}return{initCatmullRom:function(a,s,o,l,c){r(s,o,c*(o-a),c*(l-s))},initNonuniformCatmullRom:function(a,s,o,l,c,h,p){let u=(s-a)/c-(o-a)/(c+h)+(o-s)/h,f=(o-s)/h-(l-s)/(h+p)+(l-o)/p;u*=h,f*=h,r(s,o,u,f)},calc:function(a){let s=a*a;return n+e*a+t*s+i*(s*a)}}}var io=new D,jl=new oh,Yl=new oh,ql=new oh,br=class extends qn{constructor(e=[],t=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=r}getPoint(e,t=new D){let i=t,r=this.points,a=r.length,s=(a-(this.closed?0:1))*e,o,l,c=Math.floor(s),h=s-c;this.closed?c+=c>0?0:(Math.floor(Math.abs(c)/a)+1)*a:h===0&&c===a-1&&(c=a-2,h=1),this.closed||c>0?o=r[(c-1)%a]:(io.subVectors(r[0],r[1]).add(r[0]),o=io);let p=r[c%a],u=r[(c+1)%a];if(this.closed||c+2<a?l=r[(c+2)%a]:(io.subVectors(r[a-1],r[a-2]).add(r[a-1]),l=io),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,g=Math.pow(o.distanceToSquared(p),f),b=Math.pow(p.distanceToSquared(u),f),m=Math.pow(u.distanceToSquared(l),f);b<1e-4&&(b=1),g<1e-4&&(g=b),m<1e-4&&(m=b),jl.initNonuniformCatmullRom(o.x,p.x,u.x,l.x,g,b,m),Yl.initNonuniformCatmullRom(o.y,p.y,u.y,l.y,g,b,m),ql.initNonuniformCatmullRom(o.z,p.z,u.z,l.z,g,b,m)}else this.curveType==="catmullrom"&&(jl.initCatmullRom(o.x,p.x,u.x,l.x,this.tension),Yl.initCatmullRom(o.y,p.y,u.y,l.y,this.tension),ql.initCatmullRom(o.z,p.z,u.z,l.z,this.tension));return i.set(jl.calc(h),Yl.calc(h),ql.calc(h)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(new D().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function au(n,e,t,i,r){let a=.5*(i-e),s=.5*(r-t),o=n*n;return(2*t-2*i+a+s)*(n*o)+(-3*t+3*i-2*a-s)*o+a*n+t}function $a(n,e,t,i){return(function(r,a){let s=1-r;return s*s*a})(n,e)+(function(r,a){return 2*(1-r)*r*a})(n,t)+(function(r,a){return r*r*a})(n,i)}function es(n,e,t,i,r){return(function(a,s){let o=1-a;return o*o*o*s})(n,e)+(function(a,s){let o=1-a;return 3*o*o*a*s})(n,t)+(function(a,s){return 3*(1-a)*a*a*s})(n,i)+(function(a,s){return a*a*a*s})(n,r)}var Io=class extends qn{constructor(e=new Ee,t=new Ee,i=new Ee,r=new Ee){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new Ee){let i=t,r=this.v0,a=this.v1,s=this.v2,o=this.v3;return i.set(es(e,r.x,a.x,s.x,o.x),es(e,r.y,a.y,s.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ac=class extends qn{constructor(e=new D,t=new D,i=new D,r=new D){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new D){let i=t,r=this.v0,a=this.v1,s=this.v2,o=this.v3;return i.set(es(e,r.x,a.x,s.x,o.x),es(e,r.y,a.y,s.y,o.y),es(e,r.z,a.z,s.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Uo=class extends qn{constructor(e=new Ee,t=new Ee){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Ee){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Ee){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Rc=class extends qn{constructor(e=new D,t=new D){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new D){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new D){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Do=class extends qn{constructor(e=new Ee,t=new Ee,i=new Ee){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new Ee){let i=t,r=this.v0,a=this.v1,s=this.v2;return i.set($a(e,r.x,a.x,s.x),$a(e,r.y,a.y,s.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},No=class extends qn{constructor(e=new D,t=new D,i=new D){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new D){let i=t,r=this.v0,a=this.v1,s=this.v2;return i.set($a(e,r.x,a.x,s.x),$a(e,r.y,a.y,s.y),$a(e,r.z,a.z,s.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Oo=class extends qn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Ee){let i=t,r=this.points,a=(r.length-1)*e,s=Math.floor(a),o=a-s,l=r[s===0?s:s-1],c=r[s],h=r[s>r.length-2?r.length-1:s+1],p=r[s>r.length-3?r.length-1:s+2];return i.set(au(o,l.x,c.x,h.x,p.x),au(o,l.y,c.y,h.y,p.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(new Ee().fromArray(r))}return this}},Bo=Object.freeze({__proto__:null,ArcCurve:wc,CatmullRomCurve3:br,CubicBezierCurve:Io,CubicBezierCurve3:Ac,EllipseCurve:os,LineCurve:Uo,LineCurve3:Rc,QuadraticBezierCurve:Do,QuadraticBezierCurve3:No,SplineCurve:Oo}),Cc=class extends qn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Bo[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),r=this.getCurveLengths(),a=0;for(;a<r.length;){if(r[a]>=i){let s=r[a]-i,o=this.curves[a],l=o.getLength(),c=l===0?0:1-s/l;return o.getPointAt(c,t)}a++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,r=this.curves.length;i<r;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let r=0,a=this.curves;r<a.length;r++){let s=a[r],o=s.isEllipseCurve?2*e:s.isLineCurve||s.isLineCurve3?1:s.isSplineCurve?e*s.points.length:e,l=s.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(t.push(h),i=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let r=e.curves[t];this.curves.push(new Bo[r.type]().fromJSON(r))}return this}},ls=class extends Cc{constructor(e){super(),this.type="Path",this.currentPoint=new Ee,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new Uo(this.currentPoint.clone(),new Ee(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,r){let a=new Do(this.currentPoint.clone(),new Ee(e,t),new Ee(i,r));return this.curves.push(a),this.currentPoint.set(i,r),this}bezierCurveTo(e,t,i,r,a,s){let o=new Io(this.currentPoint.clone(),new Ee(e,t),new Ee(i,r),new Ee(a,s));return this.curves.push(o),this.currentPoint.set(a,s),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new Oo(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,r,a,s){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,i,r,a,s),this}absarc(e,t,i,r,a,s){return this.absellipse(e,t,i,i,r,a,s),this}ellipse(e,t,i,r,a,s,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,i,r,a,s,o,l),this}absellipse(e,t,i,r,a,s,o,l){let c=new os(e,t,i,r,a,s,o,l);if(this.curves.length>0){let p=c.getPoint(0);p.equals(this.currentPoint)||this.lineTo(p.x,p.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Fo=class n extends St{constructor(e=[new Ee(0,-.5),new Ee(.5,0),new Ee(0,.5)],t=12,i=0,r=2*Math.PI){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:r},t=Math.floor(t),r=dn(r,0,2*Math.PI);let a=[],s=[],o=[],l=[],c=[],h=1/t,p=new D,u=new Ee,f=new D,g=new D,b=new D,m=0,y=0;for(let v=0;v<=e.length-1;v++)switch(v){case 0:m=e[v+1].x-e[v].x,y=e[v+1].y-e[v].y,f.x=1*y,f.y=-m,f.z=0*y,b.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case e.length-1:l.push(b.x,b.y,b.z);break;default:m=e[v+1].x-e[v].x,y=e[v+1].y-e[v].y,f.x=1*y,f.y=-m,f.z=0*y,g.copy(f),f.x+=b.x,f.y+=b.y,f.z+=b.z,f.normalize(),l.push(f.x,f.y,f.z),b.copy(g)}for(let v=0;v<=t;v++){let M=i+v*h*r,T=Math.sin(M),P=Math.cos(M);for(let L=0;L<=e.length-1;L++){p.x=e[L].x*T,p.y=e[L].y,p.z=e[L].x*P,s.push(p.x,p.y,p.z),u.x=v/t,u.y=L/(e.length-1),o.push(u.x,u.y);let O=l[3*L+0]*T,X=l[3*L+1],H=l[3*L+0]*P;c.push(O,X,H)}}for(let v=0;v<t;v++)for(let M=0;M<e.length-1;M++){let T=M+v*e.length,P=T,L=T+e.length,O=T+e.length+1,X=T+1;a.push(P,L,X),a.push(O,X,L)}this.setIndex(a),this.setAttribute("position",new $e(s,3)),this.setAttribute("uv",new $e(o,2)),this.setAttribute("normal",new $e(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.points,e.segments,e.phiStart,e.phiLength)}},Pc=class n extends Fo{constructor(e=1,t=1,i=4,r=8){let a=new ls;a.absarc(0,-t/2,e,1.5*Math.PI,0),a.absarc(0,t/2,e,0,.5*Math.PI),super(a.getPoints(i),r),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:i,radialSegments:r}}static fromJSON(e){return new n(e.radius,e.length,e.capSegments,e.radialSegments)}},Lc=class n extends St{constructor(e=1,t=32,i=0,r=2*Math.PI){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:r},t=Math.max(3,t);let a=[],s=[],o=[],l=[],c=new D,h=new Ee;s.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let p=0,u=3;p<=t;p++,u+=3){let f=i+p/t*r;c.x=e*Math.cos(f),c.y=e*Math.sin(f),s.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(s[u]/e+1)/2,h.y=(s[u+1]/e+1)/2,l.push(h.x,h.y)}for(let p=1;p<=t;p++)a.push(p,p+1,0);this.setIndex(a),this.setAttribute("position",new $e(s,3)),this.setAttribute("normal",new $e(o,3)),this.setAttribute("uv",new $e(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}},zo=class n extends St{constructor(e=1,t=1,i=1,r=32,a=1,s=!1,o=0,l=2*Math.PI){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:r,heightSegments:a,openEnded:s,thetaStart:o,thetaLength:l};let c=this;r=Math.floor(r),a=Math.floor(a);let h=[],p=[],u=[],f=[],g=0,b=[],m=i/2,y=0;function v(M){let T=g,P=new Ee,L=new D,O=0,X=M===!0?e:t,H=M===!0?1:-1;for(let ie=1;ie<=r;ie++)p.push(0,m*H,0),u.push(0,H,0),f.push(.5,.5),g++;let q=g;for(let ie=0;ie<=r;ie++){let k=ie/r*l+o,ee=Math.cos(k),ae=Math.sin(k);L.x=X*ae,L.y=m*H,L.z=X*ee,p.push(L.x,L.y,L.z),u.push(0,H,0),P.x=.5*ee+.5,P.y=.5*ae*H+.5,f.push(P.x,P.y),g++}for(let ie=0;ie<r;ie++){let k=T+ie,ee=q+ie;M===!0?h.push(ee,ee+1,k):h.push(ee+1,ee,k),O+=3}c.addGroup(y,O,M===!0?1:2),y+=O}(function(){let M=new D,T=new D,P=0,L=(t-e)/i;for(let O=0;O<=a;O++){let X=[],H=O/a,q=H*(t-e)+e;for(let ie=0;ie<=r;ie++){let k=ie/r,ee=k*l+o,ae=Math.sin(ee),_e=Math.cos(ee);T.x=q*ae,T.y=-H*i+m,T.z=q*_e,p.push(T.x,T.y,T.z),M.set(ae,L,_e).normalize(),u.push(M.x,M.y,M.z),f.push(k,1-H),X.push(g++)}b.push(X)}for(let O=0;O<r;O++)for(let X=0;X<a;X++){let H=b[X][O],q=b[X+1][O],ie=b[X+1][O+1],k=b[X][O+1];h.push(H,q,k),h.push(q,ie,k),P+=6}c.addGroup(y,P,0),y+=P})(),s===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(h),this.setAttribute("position",new $e(p,3)),this.setAttribute("normal",new $e(u,3)),this.setAttribute("uv",new $e(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Ic=class n extends zo{constructor(e=1,t=1,i=32,r=1,a=!1,s=0,o=2*Math.PI){super(0,e,t,i,r,a,s,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:r,openEnded:a,thetaStart:s,thetaLength:o}}static fromJSON(e){return new n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},xr=class n extends St{constructor(e=[],t=[],i=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:r};let a=[],s=[];function o(u,f,g,b){let m=b+1,y=[];for(let v=0;v<=m;v++){y[v]=[];let M=u.clone().lerp(g,v/m),T=f.clone().lerp(g,v/m),P=m-v;for(let L=0;L<=P;L++)y[v][L]=L===0&&v===m?M:M.clone().lerp(T,L/P)}for(let v=0;v<m;v++)for(let M=0;M<2*(m-v)-1;M++){let T=Math.floor(M/2);M%2==0?(l(y[v][T+1]),l(y[v+1][T]),l(y[v][T])):(l(y[v][T+1]),l(y[v+1][T+1]),l(y[v+1][T]))}}function l(u){a.push(u.x,u.y,u.z)}function c(u,f){let g=3*u;f.x=e[g+0],f.y=e[g+1],f.z=e[g+2]}function h(u,f,g,b){b<0&&u.x===1&&(s[f]=u.x-1),g.x===0&&g.z===0&&(s[f]=b/2/Math.PI+.5)}function p(u){return Math.atan2(u.z,-u.x)}(function(u){let f=new D,g=new D,b=new D;for(let m=0;m<t.length;m+=3)c(t[m+0],f),c(t[m+1],g),c(t[m+2],b),o(f,g,b,u)})(r),(function(u){let f=new D;for(let g=0;g<a.length;g+=3)f.x=a[g+0],f.y=a[g+1],f.z=a[g+2],f.normalize().multiplyScalar(u),a[g+0]=f.x,a[g+1]=f.y,a[g+2]=f.z})(i),(function(){let u=new D;for(let g=0;g<a.length;g+=3){u.x=a[g+0],u.y=a[g+1],u.z=a[g+2];let b=p(u)/2/Math.PI+.5,m=(f=u,Math.atan2(-f.y,Math.sqrt(f.x*f.x+f.z*f.z))/Math.PI+.5);s.push(b,1-m)}var f;(function(){let g=new D,b=new D,m=new D,y=new D,v=new Ee,M=new Ee,T=new Ee;for(let P=0,L=0;P<a.length;P+=9,L+=6){g.set(a[P+0],a[P+1],a[P+2]),b.set(a[P+3],a[P+4],a[P+5]),m.set(a[P+6],a[P+7],a[P+8]),v.set(s[L+0],s[L+1]),M.set(s[L+2],s[L+3]),T.set(s[L+4],s[L+5]),y.copy(g).add(b).add(m).divideScalar(3);let O=p(y);h(v,L+0,g,O),h(M,L+2,b,O),h(T,L+4,m,O)}})(),(function(){for(let g=0;g<s.length;g+=6){let b=s[g+0],m=s[g+2],y=s[g+4],v=Math.max(b,m,y),M=Math.min(b,m,y);v>.9&&M<.1&&(b<.2&&(s[g+0]+=1),m<.2&&(s[g+2]+=1),y<.2&&(s[g+4]+=1))}})()})(),this.setAttribute("position",new $e(a,3)),this.setAttribute("normal",new $e(a.slice(),3)),this.setAttribute("uv",new $e(s,2)),r===0?this.computeVertexNormals():this.normalizeNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.details)}},Uc=class n extends xr{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,r=1/i;super([-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-r,-i,0,-r,i,0,r,-i,0,r,i,-r,-i,0,-r,i,0,r,-i,0,r,i,0,-i,0,-r,i,0,-r,-i,0,r,i,0,r],[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9],e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},ro=new D,ao=new D,Zl=new D,so=new Ji,Dc=class extends St{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let r=Math.pow(10,4),a=Math.cos(ia*t),s=e.getIndex(),o=e.getAttribute("position"),l=s?s.count:o.count,c=[0,0,0],h=["a","b","c"],p=new Array(3),u={},f=[];for(let g=0;g<l;g+=3){s?(c[0]=s.getX(g),c[1]=s.getX(g+1),c[2]=s.getX(g+2)):(c[0]=g,c[1]=g+1,c[2]=g+2);let{a:b,b:m,c:y}=so;if(b.fromBufferAttribute(o,c[0]),m.fromBufferAttribute(o,c[1]),y.fromBufferAttribute(o,c[2]),so.getNormal(Zl),p[0]=`${Math.round(b.x*r)},${Math.round(b.y*r)},${Math.round(b.z*r)}`,p[1]=`${Math.round(m.x*r)},${Math.round(m.y*r)},${Math.round(m.z*r)}`,p[2]=`${Math.round(y.x*r)},${Math.round(y.y*r)},${Math.round(y.z*r)}`,p[0]!==p[1]&&p[1]!==p[2]&&p[2]!==p[0])for(let v=0;v<3;v++){let M=(v+1)%3,T=p[v],P=p[M],L=so[h[v]],O=so[h[M]],X=`${T}_${P}`,H=`${P}_${T}`;H in u&&u[H]?(Zl.dot(u[H].normal)<=a&&(f.push(L.x,L.y,L.z),f.push(O.x,O.y,O.z)),u[H]=null):X in u||(u[X]={index0:c[v],index1:c[M],normal:Zl.clone()})}}for(let g in u)if(u[g]){let{index0:b,index1:m}=u[g];ro.fromBufferAttribute(o,b),ao.fromBufferAttribute(o,m),f.push(ro.x,ro.y,ro.z),f.push(ao.x,ao.y,ao.z)}this.setAttribute("position",new $e(f,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},Ho=class extends ls{constructor(e){super(e),this.uuid=_i(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,r=this.holes.length;i<r;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let r=e.holes[t];this.holes.push(new ls().fromJSON(r))}return this}},lm=function(n,e,t=2){let i=e&&e.length,r=i?e[0]*t:n.length,a=su(n,0,r,t,!0),s=[];if(!a||a.next===a.prev)return s;let o,l,c,h,p,u,f;if(i&&(a=(function(g,b,m,y){let v=[],M,T,P,L,O;for(M=0,T=b.length;M<T;M++)P=b[M]*y,L=M<T-1?b[M+1]*y:g.length,O=su(g,P,L,y,!1),O===O.next&&(O.steiner=!0),v.push(gm(O));for(v.sort(pm),M=0;M<v.length;M++)m=fm(v[M],m);return m})(n,e,a,t)),n.length>80*t){o=c=n[0],l=h=n[1];for(let g=t;g<r;g+=t)p=n[g],u=n[g+1],p<o&&(o=p),u<l&&(l=u),p>c&&(c=p),u>h&&(h=u);f=Math.max(c-o,h-l),f=f!==0?32767/f:0}return cs(a,s,t,o,l,f,0),s};function su(n,e,t,i,r){let a,s;if(r===(function(o,l,c,h){let p=0;for(let u=l,f=c-h;u<c;u+=h)p+=(o[f]-o[u])*(o[u+1]+o[f+1]),f=u;return p})(n,e,t,i)>0)for(a=e;a<t;a+=i)s=ou(a,n[a],n[a+1],s);else for(a=t-i;a>=e;a-=i)s=ou(a,n[a],n[a+1],s);return s&&jo(s,s.next)&&(ds(s),s=s.next),s}function Sr(n,e){if(!n)return n;e||(e=n);let t,i=n;do if(t=!1,i.steiner||!jo(i,i.next)&&Wt(i.prev,i,i.next)!==0)i=i.next;else{if(ds(i),i=e=i.prev,i===i.next)break;t=!0}while(t||i!==e);return e}function cs(n,e,t,i,r,a,s){if(!n)return;!s&&a&&(function(h,p,u,f){let g=h;do g.z===0&&(g.z=Nc(g.x,g.y,p,u,f)),g.prevZ=g.prev,g.nextZ=g.next,g=g.next;while(g!==h);g.prevZ.nextZ=null,g.prevZ=null,(function(b){let m,y,v,M,T,P,L,O,X=1;do{for(y=b,b=null,T=null,P=0;y;){for(P++,v=y,L=0,m=0;m<X&&(L++,v=v.nextZ,v);m++);for(O=X;L>0||O>0&&v;)L!==0&&(O===0||!v||y.z<=v.z)?(M=y,y=y.nextZ,L--):(M=v,v=v.nextZ,O--),T?T.nextZ=M:b=M,M.prevZ=T,T=M;y=v}T.nextZ=null,X*=2}while(P>1)})(g)})(n,i,r,a);let o,l,c=n;for(;n.prev!==n.next;)if(o=n.prev,l=n.next,a?hm(n,i,r,a):cm(n))e.push(o.i/t|0),e.push(n.i/t|0),e.push(l.i/t|0),ds(n),n=l.next,c=l.next;else if((n=l)===c){s?s===1?cs(n=dm(Sr(n),e,t),e,t,i,r,a,2):s===2&&um(n,e,t,i,r,a):cs(Sr(n),e,t,i,r,a,1);break}}function cm(n){let e=n.prev,t=n,i=n.next;if(Wt(e,t,i)>=0)return!1;let r=e.x,a=t.x,s=i.x,o=e.y,l=t.y,c=i.y,h=r<a?r<s?r:s:a<s?a:s,p=o<l?o<c?o:c:l<c?l:c,u=r>a?r>s?r:s:a>s?a:s,f=o>l?o>c?o:c:l>c?l:c,g=i.next;for(;g!==e;){if(g.x>=h&&g.x<=u&&g.y>=p&&g.y<=f&&na(r,o,a,l,s,c,g.x,g.y)&&Wt(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function hm(n,e,t,i){let r=n.prev,a=n,s=n.next;if(Wt(r,a,s)>=0)return!1;let o=r.x,l=a.x,c=s.x,h=r.y,p=a.y,u=s.y,f=o<l?o<c?o:c:l<c?l:c,g=h<p?h<u?h:u:p<u?p:u,b=o>l?o>c?o:c:l>c?l:c,m=h>p?h>u?h:u:p>u?p:u,y=Nc(f,g,e,t,i),v=Nc(b,m,e,t,i),M=n.prevZ,T=n.nextZ;for(;M&&M.z>=y&&T&&T.z<=v;){if(M.x>=f&&M.x<=b&&M.y>=g&&M.y<=m&&M!==r&&M!==s&&na(o,h,l,p,c,u,M.x,M.y)&&Wt(M.prev,M,M.next)>=0||(M=M.prevZ,T.x>=f&&T.x<=b&&T.y>=g&&T.y<=m&&T!==r&&T!==s&&na(o,h,l,p,c,u,T.x,T.y)&&Wt(T.prev,T,T.next)>=0))return!1;T=T.nextZ}for(;M&&M.z>=y;){if(M.x>=f&&M.x<=b&&M.y>=g&&M.y<=m&&M!==r&&M!==s&&na(o,h,l,p,c,u,M.x,M.y)&&Wt(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;T&&T.z<=v;){if(T.x>=f&&T.x<=b&&T.y>=g&&T.y<=m&&T!==r&&T!==s&&na(o,h,l,p,c,u,T.x,T.y)&&Wt(T.prev,T,T.next)>=0)return!1;T=T.nextZ}return!0}function dm(n,e,t){let i=n;do{let r=i.prev,a=i.next.next;!jo(r,a)&&Bu(r,i,i.next,a)&&hs(r,a)&&hs(a,r)&&(e.push(r.i/t|0),e.push(i.i/t|0),e.push(a.i/t|0),ds(i),ds(i.next),i=n=a),i=i.next}while(i!==n);return Sr(i)}function um(n,e,t,i,r,a){let s=n;do{let o=s.next.next;for(;o!==s.prev;){if(s.i!==o.i&&vm(s,o)){let l=Fu(s,o);return s=Sr(s,s.next),l=Sr(l,l.next),cs(s,e,t,i,r,a,0),void cs(l,e,t,i,r,a,0)}o=o.next}s=s.next}while(s!==n)}function pm(n,e){return n.x-e.x}function fm(n,e){let t=(function(r,a){let s,o=a,l=-1/0,c=r.x,h=r.y;do{if(h<=o.y&&h>=o.next.y&&o.next.y!==o.y){let m=o.x+(h-o.y)*(o.next.x-o.x)/(o.next.y-o.y);if(m<=c&&m>l&&(l=m,s=o.x<o.next.x?o:o.next,m===c))return s}o=o.next}while(o!==a);if(!s)return null;let p=s,u=s.x,f=s.y,g,b=1/0;o=s;do c>=o.x&&o.x>=u&&c!==o.x&&na(h<f?c:l,h,u,f,h<f?l:c,h,o.x,o.y)&&(g=Math.abs(h-o.y)/(c-o.x),hs(o,r)&&(g<b||g===b&&(o.x>s.x||o.x===s.x&&mm(s,o)))&&(s=o,b=g)),o=o.next;while(o!==p);return s})(n,e);if(!t)return e;let i=Fu(t,n);return Sr(i,i.next),Sr(t,t.next)}function mm(n,e){return Wt(n.prev,n,e.prev)<0&&Wt(e.next,n,n.next)<0}function Nc(n,e,t,i,r){return(n=1431655765&((n=858993459&((n=252645135&((n=16711935&((n=(n-t)*r|0)|n<<8))|n<<4))|n<<2))|n<<1))|(e=1431655765&((e=858993459&((e=252645135&((e=16711935&((e=(e-i)*r|0)|e<<8))|e<<4))|e<<2))|e<<1))<<1}function gm(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function na(n,e,t,i,r,a,s,o){return(r-s)*(e-o)>=(n-s)*(a-o)&&(n-s)*(i-o)>=(t-s)*(e-o)&&(t-s)*(a-o)>=(r-s)*(i-o)}function vm(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!(function(t,i){let r=t;do{if(r.i!==t.i&&r.next.i!==t.i&&r.i!==i.i&&r.next.i!==i.i&&Bu(r,r.next,t,i))return!0;r=r.next}while(r!==t);return!1})(n,e)&&(hs(n,e)&&hs(e,n)&&(function(t,i){let r=t,a=!1,s=(t.x+i.x)/2,o=(t.y+i.y)/2;do r.y>o!=r.next.y>o&&r.next.y!==r.y&&s<(r.next.x-r.x)*(o-r.y)/(r.next.y-r.y)+r.x&&(a=!a),r=r.next;while(r!==t);return a})(n,e)&&(Wt(n.prev,n,e.prev)||Wt(n,e.prev,e))||jo(n,e)&&Wt(n.prev,n,n.next)>0&&Wt(e.prev,e,e.next)>0)}function Wt(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function jo(n,e){return n.x===e.x&&n.y===e.y}function Bu(n,e,t,i){let r=lo(Wt(n,e,t)),a=lo(Wt(n,e,i)),s=lo(Wt(t,i,n)),o=lo(Wt(t,i,e));return r!==a&&s!==o||!(r!==0||!oo(n,t,e))||!(a!==0||!oo(n,i,e))||!(s!==0||!oo(t,n,i))||!(o!==0||!oo(t,e,i))}function oo(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function lo(n){return n>0?1:n<0?-1:0}function hs(n,e){return Wt(n.prev,n,n.next)<0?Wt(n,e,n.next)>=0&&Wt(n,n.prev,e)>=0:Wt(n,e,n.prev)<0||Wt(n,n.next,e)<0}function Fu(n,e){let t=new Oc(n.i,n.x,n.y),i=new Oc(e.i,e.x,e.y),r=n.next,a=e.prev;return n.next=e,e.prev=n,t.next=r,r.prev=t,i.next=t,t.prev=i,a.next=i,i.prev=a,i}function ou(n,e,t,i){let r=new Oc(n,e,t);return i?(r.next=i.next,r.prev=i,i.next.prev=r,i.next=r):(r.prev=r,r.next=r),r}function ds(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Oc(n,e,t){this.i=n,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}var Qi=class n{static area(e){let t=e.length,i=0;for(let r=t-1,a=0;a<t;r=a++)i+=e[r].x*e[a].y-e[a].x*e[r].y;return .5*i}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],r=[],a=[];lu(e),cu(i,e);let s=e.length;t.forEach(lu);for(let l=0;l<t.length;l++)r.push(s),s+=t[l].length,cu(i,t[l]);let o=lm(i,r);for(let l=0;l<o.length;l+=3)a.push(o.slice(l,l+3));return a}};function lu(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function cu(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}var Bc=class n extends St{constructor(e=new Ho([new Ee(.5,.5),new Ee(-.5,.5),new Ee(-.5,-.5),new Ee(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,r=[],a=[];for(let o=0,l=e.length;o<l;o++)s(e[o]);function s(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,p=t.depth!==void 0?t.depth:1,u=t.bevelEnabled===void 0||t.bevelEnabled,f=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:f-.1,b=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,y=t.extrudePath,v=t.UVGenerator!==void 0?t.UVGenerator:ym,M,T,P,L,O,X=!1;y&&(M=y.getSpacedPoints(h),X=!0,u=!1,T=y.computeFrenetFrames(h,!1),P=new D,L=new D,O=new D),u||(m=0,f=0,g=0,b=0);let H=o.extractPoints(c),q=H.shape,ie=H.holes;if(!Qi.isClockWise(q)){q=q.reverse();for(let j=0,Y=ie.length;j<Y;j++){let $=ie[j];Qi.isClockWise($)&&(ie[j]=$.reverse())}}let k=Qi.triangulateShape(q,ie),ee=q;for(let j=0,Y=ie.length;j<Y;j++){let $=ie[j];q=q.concat($)}function ae(j,Y,$){return Y||console.error("THREE.ExtrudeGeometry: vec does not exist"),j.clone().addScaledVector(Y,$)}let _e=q.length,Ce=k.length;function ue(j,Y,$){let fe,ge,A,oe=j.x-Y.x,ne=j.y-Y.y,J=$.x-j.x,ye=$.y-j.y,Re=oe*oe+ne*ne,Ue=oe*ye-ne*J;if(Math.abs(Ue)>Number.EPSILON){let Ge=Math.sqrt(Re),Je=Math.sqrt(J*J+ye*ye),Ve=Y.x-ne/Ge,Xe=Y.y+oe/Ge,ct=(($.x-ye/Je-Ve)*ye-($.y+J/Je-Xe)*J)/(oe*ye-ne*J);fe=Ve+oe*ct-j.x,ge=Xe+ne*ct-j.y;let qt=fe*fe+ge*ge;if(qt<=2)return new Ee(fe,ge);A=Math.sqrt(qt/2)}else{let Ge=!1;oe>Number.EPSILON?J>Number.EPSILON&&(Ge=!0):oe<-Number.EPSILON?J<-Number.EPSILON&&(Ge=!0):Math.sign(ne)===Math.sign(ye)&&(Ge=!0),Ge?(fe=-ne,ge=oe,A=Math.sqrt(Re)):(fe=oe,ge=ne,A=Math.sqrt(Re/2))}return new Ee(fe/A,ge/A)}let le=[];for(let j=0,Y=ee.length,$=Y-1,fe=j+1;j<Y;j++,$++,fe++)$===Y&&($=0),fe===Y&&(fe=0),le[j]=ue(ee[j],ee[$],ee[fe]);let me=[],te,he=le.concat();for(let j=0,Y=ie.length;j<Y;j++){let $=ie[j];te=[];for(let fe=0,ge=$.length,A=ge-1,oe=fe+1;fe<ge;fe++,A++,oe++)A===ge&&(A=0),oe===ge&&(oe=0),te[fe]=ue($[fe],$[A],$[oe]);me.push(te),he=he.concat(te)}for(let j=0;j<m;j++){let Y=j/m,$=f*Math.cos(Y*Math.PI/2),fe=g*Math.sin(Y*Math.PI/2)+b;for(let ge=0,A=ee.length;ge<A;ge++){let oe=ae(ee[ge],le[ge],fe);R(oe.x,oe.y,-$)}for(let ge=0,A=ie.length;ge<A;ge++){let oe=ie[ge];te=me[ge];for(let ne=0,J=oe.length;ne<J;ne++){let ye=ae(oe[ne],te[ne],fe);R(ye.x,ye.y,-$)}}}let pe=g+b;for(let j=0;j<_e;j++){let Y=u?ae(q[j],he[j],pe):q[j];X?(L.copy(T.normals[0]).multiplyScalar(Y.x),P.copy(T.binormals[0]).multiplyScalar(Y.y),O.copy(M[0]).add(L).add(P),R(O.x,O.y,O.z)):R(Y.x,Y.y,0)}for(let j=1;j<=h;j++)for(let Y=0;Y<_e;Y++){let $=u?ae(q[Y],he[Y],pe):q[Y];X?(L.copy(T.normals[j]).multiplyScalar($.x),P.copy(T.binormals[j]).multiplyScalar($.y),O.copy(M[j]).add(L).add(P),R(O.x,O.y,O.z)):R($.x,$.y,p/h*j)}for(let j=m-1;j>=0;j--){let Y=j/m,$=f*Math.cos(Y*Math.PI/2),fe=g*Math.sin(Y*Math.PI/2)+b;for(let ge=0,A=ee.length;ge<A;ge++){let oe=ae(ee[ge],le[ge],fe);R(oe.x,oe.y,p+$)}for(let ge=0,A=ie.length;ge<A;ge++){let oe=ie[ge];te=me[ge];for(let ne=0,J=oe.length;ne<J;ne++){let ye=ae(oe[ne],te[ne],fe);X?R(ye.x,ye.y+M[h-1].y,M[h-1].x+$):R(ye.x,ye.y,p+$)}}}function C(j,Y){let $=j.length;for(;--$>=0;){let fe=$,ge=$-1;ge<0&&(ge=j.length-1);for(let A=0,oe=h+2*m;A<oe;A++){let ne=_e*A,J=_e*(A+1);re(Y+fe+ne,Y+ge+ne,Y+ge+J,Y+fe+J)}}}function R(j,Y,$){l.push(j),l.push(Y),l.push($)}function W(j,Y,$){G(j),G(Y),G($);let fe=r.length/3,ge=v.generateTopUV(i,r,fe-3,fe-2,fe-1);K(ge[0]),K(ge[1]),K(ge[2])}function re(j,Y,$,fe){G(j),G(Y),G(fe),G(Y),G($),G(fe);let ge=r.length/3,A=v.generateSideWallUV(i,r,ge-6,ge-3,ge-2,ge-1);K(A[0]),K(A[1]),K(A[3]),K(A[1]),K(A[2]),K(A[3])}function G(j){r.push(l[3*j+0]),r.push(l[3*j+1]),r.push(l[3*j+2])}function K(j){a.push(j.x),a.push(j.y)}(function(){let j=r.length/3;if(u){let Y=0,$=_e*Y;for(let fe=0;fe<Ce;fe++){let ge=k[fe];W(ge[2]+$,ge[1]+$,ge[0]+$)}Y=h+2*m,$=_e*Y;for(let fe=0;fe<Ce;fe++){let ge=k[fe];W(ge[0]+$,ge[1]+$,ge[2]+$)}}else{for(let Y=0;Y<Ce;Y++){let $=k[Y];W($[2],$[1],$[0])}for(let Y=0;Y<Ce;Y++){let $=k[Y];W($[0]+_e*h,$[1]+_e*h,$[2]+_e*h)}}i.addGroup(j,r.length/3-j,0)})(),(function(){let j=r.length/3,Y=0;C(ee,Y),Y+=ee.length;for(let $=0,fe=ie.length;$<fe;$++){let ge=ie[$];C(ge,Y),Y+=ge.length}i.addGroup(j,r.length/3-j,1)})()}this.setAttribute("position",new $e(r,3)),this.setAttribute("uv",new $e(a,2)),this.computeVertexNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return(function(t,i,r){if(r.shapes=[],Array.isArray(t))for(let a=0,s=t.length;a<s;a++){let o=t[a];r.shapes.push(o.uuid)}else r.shapes.push(t.uuid);return r.options=Object.assign({},i),i.extrudePath!==void 0&&(r.options.extrudePath=i.extrudePath.toJSON()),r})(this.parameters.shapes,this.parameters.options,e)}static fromJSON(e,t){let i=[];for(let a=0,s=e.shapes.length;a<s;a++){let o=t[e.shapes[a]];i.push(o)}let r=e.options.extrudePath;return r!==void 0&&(e.options.extrudePath=new Bo[r.type]().fromJSON(r)),new n(i,e.options)}},ym={generateTopUV:function(n,e,t,i,r){let a=e[3*t],s=e[3*t+1],o=e[3*i],l=e[3*i+1],c=e[3*r],h=e[3*r+1];return[new Ee(a,s),new Ee(o,l),new Ee(c,h)]},generateSideWallUV:function(n,e,t,i,r,a){let s=e[3*t],o=e[3*t+1],l=e[3*t+2],c=e[3*i],h=e[3*i+1],p=e[3*i+2],u=e[3*r],f=e[3*r+1],g=e[3*r+2],b=e[3*a],m=e[3*a+1],y=e[3*a+2];return Math.abs(o-h)<Math.abs(s-c)?[new Ee(s,1-l),new Ee(c,1-p),new Ee(u,1-g),new Ee(b,1-y)]:[new Ee(o,1-l),new Ee(h,1-p),new Ee(f,1-g),new Ee(m,1-y)]}},us=class n extends xr{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2;super([-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},Fc=class n extends xr{constructor(e=1,t=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},_a=class n extends St{constructor(e=.5,t=1,i=32,r=1,a=0,s=2*Math.PI){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:r,thetaStart:a,thetaLength:s},i=Math.max(3,i);let o=[],l=[],c=[],h=[],p=e,u=(t-e)/(r=Math.max(1,r)),f=new D,g=new Ee;for(let b=0;b<=r;b++){for(let m=0;m<=i;m++){let y=a+m/i*s;f.x=p*Math.cos(y),f.y=p*Math.sin(y),l.push(f.x,f.y,f.z),c.push(0,0,1),g.x=(f.x/t+1)/2,g.y=(f.y/t+1)/2,h.push(g.x,g.y)}p+=u}for(let b=0;b<r;b++){let m=b*(i+1);for(let y=0;y<i;y++){let v=y+m,M=v,T=v+i+1,P=v+i+2,L=v+1;o.push(M,T,L),o.push(T,P,L)}}this.setIndex(o),this.setAttribute("position",new $e(l,3)),this.setAttribute("normal",new $e(c,3)),this.setAttribute("uv",new $e(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},zc=class n extends St{constructor(e=new Ho([new Ee(0,.5),new Ee(-.5,-.5),new Ee(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let i=[],r=[],a=[],s=[],o=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(o,l,h),o+=l,l=0;function c(h){let p=r.length/3,u=h.extractPoints(t),f=u.shape,g=u.holes;Qi.isClockWise(f)===!1&&(f=f.reverse());for(let m=0,y=g.length;m<y;m++){let v=g[m];Qi.isClockWise(v)===!0&&(g[m]=v.reverse())}let b=Qi.triangulateShape(f,g);for(let m=0,y=g.length;m<y;m++){let v=g[m];f=f.concat(v)}for(let m=0,y=f.length;m<y;m++){let v=f[m];r.push(v.x,v.y,0),a.push(0,0,1),s.push(v.x,v.y)}for(let m=0,y=b.length;m<y;m++){let v=b[m],M=v[0]+p,T=v[1]+p,P=v[2]+p;i.push(M,T,P),l+=3}}this.setIndex(i),this.setAttribute("position",new $e(r,3)),this.setAttribute("normal",new $e(a,3)),this.setAttribute("uv",new $e(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return(function(t,i){if(i.shapes=[],Array.isArray(t))for(let r=0,a=t.length;r<a;r++){let s=t[r];i.shapes.push(s.uuid)}else i.shapes.push(t.uuid);return i})(this.parameters.shapes,e)}static fromJSON(e,t){let i=[];for(let r=0,a=e.shapes.length;r<a;r++){let s=t[e.shapes[r]];i.push(s)}return new n(i,e.curveSegments)}},Hc=class n extends St{constructor(e=1,t=32,i=16,r=0,a=2*Math.PI,s=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:r,phiLength:a,thetaStart:s,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(s+o,Math.PI),c=0,h=[],p=new D,u=new D,f=[],g=[],b=[],m=[];for(let y=0;y<=i;y++){let v=[],M=y/i,T=0;y===0&&s===0?T=.5/t:y===i&&l===Math.PI&&(T=-.5/t);for(let P=0;P<=t;P++){let L=P/t;p.x=-e*Math.cos(r+L*a)*Math.sin(s+M*o),p.y=e*Math.cos(s+M*o),p.z=e*Math.sin(r+L*a)*Math.sin(s+M*o),g.push(p.x,p.y,p.z),u.copy(p).normalize(),b.push(u.x,u.y,u.z),m.push(L+T,1-M),v.push(c++)}h.push(v)}for(let y=0;y<i;y++)for(let v=0;v<t;v++){let M=h[y][v+1],T=h[y][v],P=h[y+1][v],L=h[y+1][v+1];(y!==0||s>0)&&f.push(M,T,L),(y!==i-1||l<Math.PI)&&f.push(T,P,L)}this.setIndex(f),this.setAttribute("position",new $e(g,3)),this.setAttribute("normal",new $e(b,3)),this.setAttribute("uv",new $e(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},kc=class n extends xr{constructor(e=1,t=0){super([1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],[2,1,0,0,3,2,1,3,0,2,3,1],e,t),this.type="TetrahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},Gc=class n extends St{constructor(e=1,t=.4,i=12,r=48,a=2*Math.PI){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:r,arc:a},i=Math.floor(i),r=Math.floor(r);let s=[],o=[],l=[],c=[],h=new D,p=new D,u=new D;for(let f=0;f<=i;f++)for(let g=0;g<=r;g++){let b=g/r*a,m=f/i*Math.PI*2;p.x=(e+t*Math.cos(m))*Math.cos(b),p.y=(e+t*Math.cos(m))*Math.sin(b),p.z=t*Math.sin(m),o.push(p.x,p.y,p.z),h.x=e*Math.cos(b),h.y=e*Math.sin(b),u.subVectors(p,h).normalize(),l.push(u.x,u.y,u.z),c.push(g/r),c.push(f/i)}for(let f=1;f<=i;f++)for(let g=1;g<=r;g++){let b=(r+1)*f+g-1,m=(r+1)*(f-1)+g-1,y=(r+1)*(f-1)+g,v=(r+1)*f+g;s.push(b,m,v),s.push(m,y,v)}this.setIndex(s),this.setAttribute("position",new $e(o,3)),this.setAttribute("normal",new $e(l,3)),this.setAttribute("uv",new $e(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}},Vc=class n extends St{constructor(e=1,t=.4,i=64,r=8,a=2,s=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:e,tube:t,tubularSegments:i,radialSegments:r,p:a,q:s},i=Math.floor(i),r=Math.floor(r);let o=[],l=[],c=[],h=[],p=new D,u=new D,f=new D,g=new D,b=new D,m=new D,y=new D;for(let M=0;M<=i;++M){let T=M/i*a*Math.PI*2;v(T,a,s,e,f),v(T+.01,a,s,e,g),m.subVectors(g,f),y.addVectors(g,f),b.crossVectors(m,y),y.crossVectors(b,m),b.normalize(),y.normalize();for(let P=0;P<=r;++P){let L=P/r*Math.PI*2,O=-t*Math.cos(L),X=t*Math.sin(L);p.x=f.x+(O*y.x+X*b.x),p.y=f.y+(O*y.y+X*b.y),p.z=f.z+(O*y.z+X*b.z),l.push(p.x,p.y,p.z),u.subVectors(p,f).normalize(),c.push(u.x,u.y,u.z),h.push(M/i),h.push(P/r)}}for(let M=1;M<=i;M++)for(let T=1;T<=r;T++){let P=(r+1)*(M-1)+(T-1),L=(r+1)*M+(T-1),O=(r+1)*M+T,X=(r+1)*(M-1)+T;o.push(P,L,X),o.push(L,O,X)}function v(M,T,P,L,O){let X=Math.cos(M),H=Math.sin(M),q=P/T*M,ie=Math.cos(q);O.x=L*(2+ie)*.5*X,O.y=L*(2+ie)*H*.5,O.z=L*Math.sin(q)*.5}this.setIndex(o),this.setAttribute("position",new $e(l,3)),this.setAttribute("normal",new $e(c,3)),this.setAttribute("uv",new $e(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.tubularSegments,e.radialSegments,e.p,e.q)}},Ma=class n extends St{constructor(e=new No(new D(-1,-1,0),new D(-1,1,0),new D(1,1,0)),t=64,i=1,r=8,a=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:r,closed:a};let s=e.computeFrenetFrames(t,a);this.tangents=s.tangents,this.normals=s.normals,this.binormals=s.binormals;let o=new D,l=new D,c=new Ee,h=new D,p=[],u=[],f=[],g=[];function b(m){h=e.getPointAt(m/t,h);let y=s.normals[m],v=s.binormals[m];for(let M=0;M<=r;M++){let T=M/r*Math.PI*2,P=Math.sin(T),L=-Math.cos(T);l.x=L*y.x+P*v.x,l.y=L*y.y+P*v.y,l.z=L*y.z+P*v.z,l.normalize(),u.push(l.x,l.y,l.z),o.x=h.x+i*l.x,o.y=h.y+i*l.y,o.z=h.z+i*l.z,p.push(o.x,o.y,o.z)}}(function(){for(let m=0;m<t;m++)b(m);b(a===!1?t:0),(function(){for(let m=0;m<=t;m++)for(let y=0;y<=r;y++)c.x=m/t,c.y=y/r,f.push(c.x,c.y)})(),(function(){for(let m=1;m<=t;m++)for(let y=1;y<=r;y++){let v=(r+1)*(m-1)+(y-1),M=(r+1)*m+(y-1),T=(r+1)*m+y,P=(r+1)*(m-1)+y;g.push(v,M,P),g.push(M,T,P)}})()})(),this.setIndex(g),this.setAttribute("position",new $e(p,3)),this.setAttribute("normal",new $e(u,3)),this.setAttribute("uv",new $e(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new n(new Bo[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}},Wc=class extends St{constructor(e=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:e},e!==null){let t=[],i=new Set,r=new D,a=new D;if(e.index!==null){let s=e.attributes.position,o=e.index,l=e.groups;l.length===0&&(l=[{start:0,count:o.count,materialIndex:0}]);for(let c=0,h=l.length;c<h;++c){let p=l[c],u=p.start;for(let f=u,g=u+p.count;f<g;f+=3)for(let b=0;b<3;b++){let m=o.getX(f+b),y=o.getX(f+(b+1)%3);r.fromBufferAttribute(s,m),a.fromBufferAttribute(s,y),hu(r,a,i)===!0&&(t.push(r.x,r.y,r.z),t.push(a.x,a.y,a.z))}}}else{let s=e.attributes.position;for(let o=0,l=s.count/3;o<l;o++)for(let c=0;c<3;c++){let h=3*o+c,p=3*o+(c+1)%3;r.fromBufferAttribute(s,h),a.fromBufferAttribute(s,p),hu(r,a,i)===!0&&(t.push(r.x,r.y,r.z),t.push(a.x,a.y,a.z))}}this.setAttribute("position",new $e(t,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};function hu(n,e,t){let i=`${n.x},${n.y},${n.z}-${e.x},${e.y},${e.z}`,r=`${e.x},${e.y},${e.z}-${n.x},${n.y},${n.z}`;return t.has(i)!==!0&&t.has(r)!==!0&&(t.add(i),t.add(r),!0)}var A0=Object.freeze({__proto__:null,BoxGeometry:Gn,CapsuleGeometry:Pc,CircleGeometry:Lc,ConeGeometry:Ic,CylinderGeometry:zo,DodecahedronGeometry:Uc,EdgesGeometry:Dc,ExtrudeGeometry:Bc,IcosahedronGeometry:us,LatheGeometry:Fo,OctahedronGeometry:Fc,PlaneGeometry:Yn,PolyhedronGeometry:xr,RingGeometry:_a,ShapeGeometry:zc,SphereGeometry:Hc,TetrahedronGeometry:kc,TorusGeometry:Gc,TorusKnotGeometry:Vc,TubeGeometry:Ma,WireframeGeometry:Wc});var Fi=class extends Mi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new qe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new qe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new Ee(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};function co(n,e,t){return!n||!t&&n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function _m(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var ba=class{constructor(e,t,i,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,r=t[i],a=t[i-1];t:{e:{let s;n:{i:if(!(e<r)){for(let o=i+2;;){if(r===void 0){if(e<a)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(a=r,r=t[++i],e<r)break e}s=t.length;break n}if(e>=a)break t;{let o=t[1];e<o&&(i=2,a=o);for(let l=i-2;;){if(a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(r=a,a=t[--i-1],e>=a)break e}s=i,i=0}}for(;i<s;){let o=i+s>>>1;e<t[o]?s=o:i=o+1}if(r=t[i],a=t[i-1],a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,a,r)}return this.interpolate_(i,a,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,r=this.valueSize,a=e*r;for(let s=0;s!==r;++s)t[s]=i[a+s];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Xc=class extends ba{constructor(e,t,i,r){super(e,t,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:sd,endingEnd:sd}}intervalChanged_(e,t,i){let r=this.parameterPositions,a=e-2,s=e+1,o=r[a],l=r[s];if(o===void 0)switch(this.getSettings_().endingStart){case od:a=e,o=2*t-i;break;case ld:a=r.length-2,o=t+r[a]-r[a+1];break;default:a=e,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case od:s=e,l=2*i-t;break;case ld:s=1,l=i+r[1]-r[0];break;default:s=e-1,l=t}let c=.5*(i-t),h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-i),this._offsetPrev=a*h,this._offsetNext=s*h}interpolate_(e,t,i,r){let a=this.resultBuffer,s=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,p=this._offsetNext,u=this._weightPrev,f=this._weightNext,g=(i-t)/(r-t),b=g*g,m=b*g,y=-u*m+2*u*b-u*g,v=(1+u)*m+(-1.5-2*u)*b+(-.5+u)*g+1,M=(-1-f)*m+(1.5+f)*b+.5*g,T=f*m-f*b;for(let P=0;P!==o;++P)a[P]=y*s[h+P]+v*s[c+P]+M*s[l+P]+T*s[p+P];return a}},jc=class extends ba{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let a=this.resultBuffer,s=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(i-t)/(r-t),p=1-h;for(let u=0;u!==o;++u)a[u]=s[c+u]*p+s[l+u]*h;return a}},Yc=class extends ba{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e){return this.copySampleValue_(e-1)}},ri=class{constructor(e,t,i,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=co(t,this.TimeBufferType),this.values=co(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:co(e.times,Array),values:co(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(i.interpolation=r)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Yc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new jc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Xc(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case ho:t=this.InterpolantFactoryMethodDiscrete;break;case uo:t=this.InterpolantFactoryMethodLinear;break;case bl:t=this.InterpolantFactoryMethodSmooth}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0){if(e===this.DefaultInterpolation)throw new Error(i);this.setInterpolation(this.DefaultInterpolation)}return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ho;case this.InterpolantFactoryMethodLinear:return uo;case this.InterpolantFactoryMethodSmooth:return bl}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]*=e}return this}trim(e,t){let i=this.times,r=i.length,a=0,s=r-1;for(;a!==r&&i[a]<e;)++a;for(;s!==-1&&i[s]>t;)--s;if(++s,a!==0||s!==r){a>=s&&(s=Math.max(s,1),a=s-1);let o=this.getValueSize();this.times=i.slice(a,s),this.values=this.values.slice(a*o,s*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!=0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,r=this.values,a=i.length;a===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let s=null;for(let o=0;o!==a;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(s!==null&&s>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,s),e=!1;break}s=l}if(r!==void 0&&_m(r))for(let o=0,l=r.length;o!==l;++o){let c=r[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===bl,a=e.length-1,s=1;for(let o=1;o<a;++o){let l=!1,c=e[o];if(c!==e[o+1]&&(o!==1||c!==e[0]))if(r)l=!0;else{let h=o*i,p=h-i,u=h+i;for(let f=0;f!==i;++f){let g=t[h+f];if(g!==t[p+f]||g!==t[u+f]){l=!0;break}}}if(l){if(o!==s){e[s]=e[o];let h=o*i,p=s*i;for(let u=0;u!==i;++u)t[p+u]=t[h+u]}++s}}if(a>0){e[s]=e[a];for(let o=a*i,l=s*i,c=0;c!==i;++c)t[l+c]=t[o+c];++s}return s!==e.length?(this.times=e.slice(0,s),this.values=t.slice(0,s*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=new this.constructor(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}};ri.prototype.TimeBufferType=Float32Array,ri.prototype.ValueBufferType=Float32Array,ri.prototype.DefaultInterpolation=uo;var fr=class extends ri{};fr.prototype.ValueTypeName="bool",fr.prototype.ValueBufferType=Array,fr.prototype.DefaultInterpolation=ho,fr.prototype.InterpolantFactoryMethodLinear=void 0,fr.prototype.InterpolantFactoryMethodSmooth=void 0;var qc=class extends ri{};qc.prototype.ValueTypeName="color";var Zc=class extends ri{};Zc.prototype.ValueTypeName="number";var Jc=class extends ba{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let a=this.resultBuffer,s=this.sampleValues,o=this.valueSize,l=(i-t)/(r-t),c=e*o;for(let h=c+o;c!==h;c+=4)kn.slerpFlat(a,0,s,c-o,s,c,l);return a}},ts=class extends ri{InterpolantFactoryMethodLinear(e){return new Jc(this.times,this.values,this.getValueSize(),e)}};ts.prototype.ValueTypeName="quaternion",ts.prototype.DefaultInterpolation=uo,ts.prototype.InterpolantFactoryMethodSmooth=void 0;var mr=class extends ri{};mr.prototype.ValueTypeName="string",mr.prototype.ValueBufferType=Array,mr.prototype.DefaultInterpolation=ho,mr.prototype.InterpolantFactoryMethodLinear=void 0,mr.prototype.InterpolantFactoryMethodSmooth=void 0;var Kc=class extends ri{};Kc.prototype.ValueTypeName="vector";var Qc=class{constructor(e,t,i){let r=this,a,s=!1,o=0,l=0,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.itemStart=function(h){l++,s===!1&&r.onStart!==void 0&&r.onStart(h,o,l),s=!0},this.itemEnd=function(h){o++,r.onProgress!==void 0&&r.onProgress(h,o,l),o===l&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(h){r.onError!==void 0&&r.onError(h)},this.resolveURL=function(h){return a?a(h):h},this.setURLModifier=function(h){return a=h,this},this.addHandler=function(h,p){return c.push(h,p),this},this.removeHandler=function(h){let p=c.indexOf(h);return p!==-1&&c.splice(p,2),this},this.getHandler=function(h){for(let p=0,u=c.length;p<u;p+=2){let f=c[p],g=c[p+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null}}},Mm=new Qc,$c=class{constructor(e){this.manager=e!==void 0?e:Mm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise((function(r,a){i.load(e,r,t,a)}))}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};$c.DEFAULT_MATERIAL_NAME="__DEFAULT";var xa=class extends jt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new qe(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),t}};var Jl=new bt,du=new D,uu=new D,ps=class{constructor(e){this.camera=e,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ee(512,512),this.map=null,this.mapPass=null,this.matrix=new bt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new fa,this._frameExtents=new Ee(1,1),this._viewportCount=1,this._viewports=[new Ot(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;du.setFromMatrixPosition(e.matrixWorld),t.position.copy(du),uu.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(uu),t.updateMatrixWorld(),Jl.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Jl),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Jl)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),this.mapSize.x===512&&this.mapSize.y===512||(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},eh=class extends ps{constructor(){super(new mn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){let t=this.camera,i=2*da*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height,a=e.distance||t.far;i===t.fov&&r===t.aspect&&a===t.far||(t.fov=i,t.aspect=r,t.far=a,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},fs=class extends xa{constructor(e,t,i=0,r=Math.PI/3,a=0,s=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(jt.DEFAULT_UP),this.updateMatrix(),this.target=new jt,this.distance=i,this.angle=r,this.penumbra=a,this.decay=s,this.map=null,this.shadow=new eh}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},pu=new bt,Za=new D,Kl=new D,th=class extends ps{constructor(){super(new mn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Ee(4,2),this._viewportCount=6,this._viewports=[new Ot(2,1,1,1),new Ot(0,1,1,1),new Ot(3,1,1,1),new Ot(1,1,1,1),new Ot(3,0,1,1),new Ot(1,0,1,1)],this._cubeDirections=[new D(1,0,0),new D(-1,0,0),new D(0,0,1),new D(0,0,-1),new D(0,1,0),new D(0,-1,0)],this._cubeUps=[new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,0,1),new D(0,0,-1)]}updateMatrices(e,t=0){let i=this.camera,r=this.matrix,a=e.distance||i.far;a!==i.far&&(i.far=a,i.updateProjectionMatrix()),Za.setFromMatrixPosition(e.matrixWorld),i.position.copy(Za),Kl.copy(i.position),Kl.add(this._cubeDirections[t]),i.up.copy(this._cubeUps[t]),i.lookAt(Kl),i.updateMatrixWorld(),r.makeTranslation(-Za.x,-Za.y,-Za.z),pu.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(pu)}},tr=class extends xa{constructor(e,t,i=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=r,this.shadow=new th}get power(){return 4*this.intensity*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},nh=class extends ps{constructor(){super(new ma(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ko=class extends xa{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(jt.DEFAULT_UP),this.updateMatrix(),this.target=new jt,this.shadow=new nh}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},Go=class extends xa{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}};var R0=new bt,C0=new bt,P0=new bt;var Sa=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=fu(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=fu();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}};function fu(){return(typeof performance>"u"?Date:performance).now()}var L0=new D,I0=new kn,U0=new D,D0=new D;var N0=new D,O0=new kn,B0=new D,F0=new D;var lh="\\[\\]\\.:\\/",bm=new RegExp("["+lh+"]","g"),Ql="[^"+lh+"]",xm="[^"+lh.replace("\\.","")+"]",Sm=new RegExp("^"+/((?:WC+[\/:])*)/.source.replace("WC",Ql)+/(WCOD+)?/.source.replace("WCOD",xm)+/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ql)+/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ql)+"$"),Em=["material","materials","bones","map"],Gt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(bm,"")}static parseTrackName(e){let t=Sm.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=i.nodeName&&i.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let a=i.nodeName.substring(r+1);Em.indexOf(a)!==-1&&(i.nodeName=i.nodeName.substring(0,r),i.objectName=a)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(a){for(let s=0;s<a.length;s++){let o=a[s];if(o.name===t||o.uuid===t)return o;let l=i(o.children);if(l)return l}return null},r=i(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let r=0,a=i.length;r!==a;++r)e[t++]=i[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let r=0,a=i.length;r!==a;++r)i[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,a=i.length;r!==a;++r)i[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,a=i.length;r!==a;++r)i[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,r=t.propertyName,a=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e)return void console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material)return void console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.materials)return void console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);e=e.material.materials;break;case"bones":if(!e.skeleton)return void console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material)return void console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.map)return void console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);e=e.material.map;break;default:if(e[i]===void 0)return void console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);e=e[i]}if(c!==void 0){if(e[c]===void 0)return void console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);e=e[c]}}let s=e[r];if(s===void 0){let c=t.nodeName;return void console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+r+" but it wasn't found.",e)}let o=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(a!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry)return void console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);if(!e.geometry.morphAttributes)return void console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);e.morphTargetDictionary[a]!==void 0&&(a=e.morphTargetDictionary[a])}l=this.BindingType.ArrayElement,this.resolvedProperty=s,this.propertyIndex=a}else s.fromArray!==void 0&&s.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=s):Array.isArray(s)?(l=this.BindingType.EntireArray,this.resolvedProperty=s):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Gt.Composite=class{constructor(n,e,t){let i=t||Gt.parseTrackName(e);this._targetGroup=n,this._bindings=n.subscribe_(e,i)}getValue(n,e){this.bind();let t=this._targetGroup.nCachedObjects_,i=this._bindings[t];i!==void 0&&i.getValue(n,e)}setValue(n,e){let t=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=t.length;i!==r;++i)t[i].setValue(n,e)}bind(){let n=this._bindings;for(let e=this._targetGroup.nCachedObjects_,t=n.length;e!==t;++e)n[e].bind()}unbind(){let n=this._bindings;for(let e=this._targetGroup.nCachedObjects_,t=n.length;e!==t;++e)n[e].unbind()}},Gt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},Gt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},Gt.prototype.GetterByBindingType=[Gt.prototype._getValue_direct,Gt.prototype._getValue_array,Gt.prototype._getValue_arrayElement,Gt.prototype._getValue_toArray],Gt.prototype.SetterByBindingTypeAndVersioning=[[Gt.prototype._setValue_direct,Gt.prototype._setValue_direct_setNeedsUpdate,Gt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Gt.prototype._setValue_array,Gt.prototype._setValue_array_setNeedsUpdate,Gt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Gt.prototype._setValue_arrayElement,Gt.prototype._setValue_arrayElement_setNeedsUpdate,Gt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Gt.prototype._setValue_fromArray,Gt.prototype._setValue_fromArray_setNeedsUpdate,Gt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var z0=new Float32Array(1);var H0=new Ee;var k0=new D,G0=new D;var V0=new D;var W0=new D,X0=new bt,j0=new bt;var Y0=new D,q0=new qe,Z0=new qe;var J0=new D,K0=new D,Q0=new D;var $0=new D,eg=new is;var tg=new si;var ng=new D;typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"160"}})),typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="160");var Q=null,Yo=["// noel.js - a rose for you","const tree = new Pine();","","const gift = Box.open();","const light = gift.spiral(4.25);","","const rose = light.bloom();","await rose.petals();","","const dust = rose.scatter();","await tree.fill(dust);"],We={codeEnd:4.35,lidStart:.55,lidEnd:.95,flash:.72,flashEnd:1.1,climbStart:.98,climbEnd:4.55,bloomStart:3.72,bloomEnd:5.34,roseOut:6.04,cloudFull:6.88,skelStart:6.24,skelEnd:7.04,fillStart:6.88,fillEnd:9.22,ribbonFillStart:7.08,ribbonFillEnd:9.12,revealStart:9.72,revealEnd:11.48,total:11.56},it=Math.PI*2,Hu=4.25,sn=(n,e,t)=>n<e?e:n>t?t:n,dt=(n,e,t)=>{let i=sn((t-n)/(e-n),0,1);return i*i*(3-2*i)},wm=n=>1-Math.pow(1-n,3),Am=n=>n<.5?4*n*n*n:1-Math.pow(-2*n+2,3)/2,Ct=(n,e)=>n+Math.random()*(e-n),Zn=(n,e,t)=>n+(e-n)*t,Aa=n=>"rgb("+(n[0]|0)+","+(n[1]|0)+","+(n[2]|0)+")";function qo(n,e,t,i,r,a){a=Math.min(a,i/2,r/2),n.beginPath(),n.moveTo(e+a,t),n.arcTo(e+i,t,e+i,t+r,a),n.arcTo(e+i,t+r,e,t+r,a),n.arcTo(e,t+r,e,t,a),n.arcTo(e,t,e+i,t,a),n.closePath()}function Rm(){let n=document.createElement("canvas");n.width=n.height=64;let e=n.getContext("2d"),t=e.createRadialGradient(32,32,0,32,32,32);return t.addColorStop(0,"rgba(255,255,255,1)"),t.addColorStop(.18,"rgba(255,240,214,0.92)"),t.addColorStop(.48,"rgba(255,204,138,0.30)"),t.addColorStop(1,"rgba(255,190,112,0)"),e.fillStyle=t,e.fillRect(0,0,64,64),n}function zu(n,e,t){let i=document.createElement("canvas");i.width=i.height=64;let r=i.getContext("2d"),a=r.createRadialGradient(23,20,1,32,34,31);return a.addColorStop(0,t),a.addColorStop(.22,n),a.addColorStop(.72,e),a.addColorStop(1,"rgba(28,2,8,0.95)"),r.fillStyle=a,r.beginPath(),r.arc(32,32,29,0,it),r.fill(),r.fillStyle="rgba(255,246,224,0.78)",r.beginPath(),r.ellipse(23,19,6.5,4.2,-.55,0,it),r.fill(),r.strokeStyle="rgba(255,218,152,0.82)",r.lineWidth=3.2,r.beginPath(),r.moveTo(26,7),r.lineTo(38,7),r.stroke(),i}function Cm(){let n=document.createElement("canvas");n.width=n.height=64;let e=n.getContext("2d");e.translate(32,32),e.strokeStyle="rgba(255,250,246,0.96)",e.lineCap="round",e.lineWidth=2.5;let t=e.createRadialGradient(0,0,0,0,0,26);t.addColorStop(0,"rgba(255,244,232,0.55)"),t.addColorStop(1,"rgba(255,226,214,0)"),e.fillStyle=t,e.beginPath(),e.arc(0,0,26,0,it),e.fill();for(let i=0;i<6;i++)e.save(),e.rotate(i*Math.PI/3),e.beginPath(),e.moveTo(0,0),e.lineTo(0,-24),e.moveTo(0,-14),e.lineTo(-6,-19),e.moveTo(0,-14),e.lineTo(6,-19),e.stroke(),e.restore();return e.fillStyle="#fffaf2",e.beginPath(),e.arc(0,0,3.4,0,it),e.fill(),n}function Pm(){let r=document.createElement("canvas");r.width=r.height=1024;let a=r.getContext("2d");a.translate(512,512),a.globalCompositeOperation="lighter";let s=["rgba(255,150,200,","rgba(214,170,255,","rgba(170,206,255,","rgba(255,206,170,"];for(let l=0;l<4;l++)for(let c=0;c<3;c++){a.beginPath();let h=1.55,p=l*it/4+c*.06,u=501.76*(.08+c*.05);for(let f=0;f<=90;f++){let g=f/90,b=p+g*it*h,m=u+(501.76*(.8+c*.05)-u)*Math.pow(g,.82),y=Math.cos(b)*m,v=Math.sin(b)*m;f===0?a.moveTo(y,v):a.lineTo(y,v)}a.strokeStyle=s[l]+(.05-c*.01)+")",a.lineWidth=501.76*(.2-c*.04),a.lineCap="round",a.stroke()}for(let l=0;l<5200;l++){let c=Math.floor(Math.random()*4),h=Math.pow(Math.random(),.72),p=c*it/4+h*it*1.55+(Math.random()-.5)*(.3+.5*h),u=501.76*(.06+.92*Math.pow(h,.84))*(.86+.22*Math.random()),f=Math.cos(p)*u,g=Math.sin(p)*u,b=.7+Math.random()*(1.4+h*1.5),m=Math.random();a.fillStyle=m<.5?"rgba(255,196,224,"+(.3+Math.random()*.55)+")":m<.76?"rgba(255,244,226,"+(.26+Math.random()*.5)+")":m<.9?"rgba(224,196,255,"+(.24+Math.random()*.45)+")":"rgba(255,220,170,"+(.26+Math.random()*.5)+")",a.beginPath(),a.arc(f,g,b,0,it),a.fill()}a.globalCompositeOperation="destination-in";let o=a.createRadialGradient(0,0,501.76*.18,0,0,501.76);return o.addColorStop(0,"rgba(0,0,0,1)"),o.addColorStop(.62,"rgba(0,0,0,0.9)"),o.addColorStop(.86,"rgba(0,0,0,0.32)"),o.addColorStop(1,"rgba(0,0,0,0)"),a.fillStyle=o,a.beginPath(),a.arc(0,0,501.76,0,it),a.fill(),r}function Lm(n){let a=document.createElement("canvas");a.width=a.height=1024;let s=a.getContext("2d");s.translate(512,512),s.globalCompositeOperation="lighter",s.filter="blur(18px)";let o=n?28:44;for(let p=0;p<o;p++){let u=Math.random()*it,f=Math.sqrt(Math.random())*501.76*.68,g=Math.cos(u)*f,b=Math.sin(u)*f*.74,m=501.76*Ct(.15,.31),y=s.createRadialGradient(g,b,0,g,b,m),v=Math.random(),M=v<.4?"255,174,214":v<.7?"255,208,232":v<.88?"240,164,226":"255,232,226";y.addColorStop(0,"rgba("+M+","+Ct(.12,.25).toFixed(3)+")"),y.addColorStop(.42,"rgba("+M+","+Ct(.06,.13).toFixed(3)+")"),y.addColorStop(1,"rgba("+M+",0)"),s.fillStyle=y,s.beginPath(),s.arc(g,b,m,0,it),s.fill()}s.filter="blur(10px)";for(let p=0;p<(n?12:20);p++){let u=-.2+Math.random()*(Math.PI+.4),f=501.76*Ct(.18,.6),g=Math.cos(u)*f,b=Math.sin(u)*f*.68,m=501.76*Ct(.055,.13),y=s.createRadialGradient(g,b,0,g,b,m);y.addColorStop(0,"rgba(255,235,246,"+Ct(.18,.32).toFixed(3)+")"),y.addColorStop(.52,"rgba(255,198,228,0.09)"),y.addColorStop(1,"rgba(255,178,216,0)"),s.fillStyle=y,s.beginPath(),s.arc(g,b,m,0,it),s.fill()}s.filter="none";let l=n?11e3:24e3;for(let p=0;p<l;p++){let u=Math.pow(Math.random(),.62),f=Math.random()*it,g=501.76*u,b=Math.cos(f)*g,m=Math.sin(f)*g,y=.55+.45*Math.pow(.5+.5*Math.sin(f*3+u*10),2),v=sn(1.05-u*.88,.12,1)*y,M=Math.random(),T=M<.56?"255,186,218":M<.8?"255,228,240":M<.93?"226,168,226":"255,236,206";s.fillStyle="rgba("+T+","+(Ct(.06,.28)*v).toFixed(3)+")";let P=Ct(.55,1.55);s.beginPath(),s.arc(b,m,P,0,it),s.fill()}for(let p=0;p<(n?180:320);p++){let u=Math.pow(Math.random(),.72)*.88,f=Math.random()*it,g=Math.cos(f)*501.76*u,b=Math.sin(f)*501.76*u,m=Ct(.8,2),y=s.createRadialGradient(g,b,0,g,b,m*3.2);y.addColorStop(0,"rgba(255,244,250,"+Ct(.55,.9).toFixed(2)+")"),y.addColorStop(.35,"rgba(255,206,234,"+Ct(.18,.32).toFixed(2)+")"),y.addColorStop(1,"rgba(255,170,214,0)"),s.fillStyle=y,s.beginPath(),s.arc(g,b,m*3.2,0,it),s.fill()}let c=s.createRadialGradient(0,0,501.76*.08,0,0,501.76*.82);c.addColorStop(0,"rgba(255,196,226,0.08)"),c.addColorStop(.54,"rgba(255,182,220,0.12)"),c.addColorStop(.82,"rgba(250,162,214,0.06)"),c.addColorStop(1,"rgba(255,150,200,0)"),s.fillStyle=c,s.beginPath(),s.arc(0,0,501.76,0,it),s.fill(),s.globalCompositeOperation="destination-in";let h=s.createRadialGradient(0,0,501.76*.24,0,0,501.76);return h.addColorStop(0,"rgba(0,0,0,1)"),h.addColorStop(.64,"rgba(0,0,0,0.96)"),h.addColorStop(.84,"rgba(0,0,0,0.48)"),h.addColorStop(1,"rgba(0,0,0,0)"),s.fillStyle=h,s.beginPath(),s.arc(0,0,501.76,0,it),s.fill(),a}function Im(n,e,t,i){let r=dt(We.lidStart,We.lidEnd,e),a=.9+.1*dt(0,.36,e)+.012*Math.sin(e*2.4),s=t.w,o=t.h,l=t.x,c=t.y,h=Q.minD,p=.35+.65*dt(.2,.7,e),u=n.createRadialGradient(l,c-o*.1,0,l,c-o*.1,s*1.95);u.addColorStop(0,"rgba(255,168,204,"+(.16+.18*r)*p+")"),u.addColorStop(.42,"rgba(255,120,176,"+(.07+.1*r)*p+")"),u.addColorStop(1,"rgba(255,110,170,0)"),n.fillStyle=u,n.beginPath(),n.arc(l,c-o*.1,s*1.95,0,it),n.fill();let f=(.1+.84*dt(We.lidStart-.12,We.lidStart+.22,e))*(1-dt(We.flashEnd,We.flashEnd+.5,e));if(f>.01){let J=c-o*.52-r*o*.22,ye=n.createLinearGradient(l-s*2.6,0,l+s*2.6,0);ye.addColorStop(0,"rgba(255,150,200,0)"),ye.addColorStop(.5,"rgba(255,222,238,"+.62*f+")"),ye.addColorStop(1,"rgba(255,150,200,0)"),n.fillStyle=ye,n.fillRect(l-s*2.6,J-Math.max(.8,o*.012),s*5.2,Math.max(1.6,o*.024))}n.save(),n.translate(l,c),n.scale(a,a);let g=s*.78,b=s*.2,m=s*.085,y=-s*.49,v=o*.48,M=o*.5,T=M-v,P=y+g;n.beginPath(),n.moveTo(y,T),n.lineTo(P,T),n.lineTo(P+b,T-m),n.lineTo(y+b,T-m),n.closePath();let L=n.createLinearGradient(0,T-m,0,T);if(L.addColorStop(0,"#5a2338"),L.addColorStop(1,"#8e3f5c"),n.fillStyle=L,n.fill(),r>.01){let J=y+g*.46,ye=T-m*.5;n.save(),n.translate(J,ye),n.scale(1,.66);let Re=n.createRadialGradient(0,0,0,0,0,s*1.05);Re.addColorStop(0,"rgba(255,247,251,"+.76*r+")"),Re.addColorStop(.3,"rgba(255,212,232,"+.48*r+")"),Re.addColorStop(.66,"rgba(255,150,200,"+.18*r+")"),Re.addColorStop(1,"rgba(255,130,190,0)"),n.fillStyle=Re,n.globalCompositeOperation="lighter",n.beginPath(),n.arc(0,0,s*1.05,0,it),n.fill(),n.restore()}let O=n.createLinearGradient(y,T,y+g,M);O.addColorStop(0,"#fbd2df"),O.addColorStop(.35,"#f6b7cc"),O.addColorStop(.72,"#ea9cb7"),O.addColorStop(1,"#d57f9d"),n.fillStyle=O,qo(n,y,T,g,v,s*.018),n.fill(),n.save(),qo(n,y,T,g,v,s*.018),n.clip();let X=n.createLinearGradient(y,M,y+g*.86,T);X.addColorStop(0,"rgba(255,255,255,0)"),X.addColorStop(.4,"rgba(255,248,252,0.03)"),X.addColorStop(.56,"rgba(255,252,254,0.30)"),X.addColorStop(.66,"rgba(255,240,247,0.07)"),X.addColorStop(1,"rgba(255,255,255,0)"),n.fillStyle=X,n.fillRect(y,T,g,v);let H=n.createLinearGradient(0,T+v*.62,0,M);H.addColorStop(0,"rgba(120,36,68,0)"),H.addColorStop(1,"rgba(110,32,62,0.26)"),n.fillStyle=H,n.fillRect(y,T,g,v),n.restore(),n.strokeStyle="rgba(255,240,246,0.55)",n.lineWidth=Math.max(1,s*.006),n.beginPath(),n.moveTo(y+s*.015,T+s*.008),n.lineTo(P-s*.015,T+s*.008),n.stroke(),n.strokeStyle="rgba(140,56,86,0.35)",n.beginPath(),n.moveTo(y+s*.015,M-s*.008),n.lineTo(P-s*.015,M-s*.008),n.stroke();let q=n.createLinearGradient(P,T-m,P+b,M);q.addColorStop(0,"#e999b5"),q.addColorStop(.5,"#cf7695"),q.addColorStop(1,"#b25f7d"),n.fillStyle=q,n.beginPath(),n.moveTo(P,T),n.lineTo(P+b,T-m),n.lineTo(P+b,M-m),n.lineTo(P,M),n.closePath(),n.fill();let ie=g*.14,k=y+g*.45,ee=n.createLinearGradient(k,0,k+ie,0);ee.addColorStop(0,"#f6c9da"),ee.addColorStop(.32,"#fff6fa"),ee.addColorStop(.62,"#ffe4ee"),ee.addColorStop(1,"#edb0c6"),n.fillStyle=ee,n.fillRect(k,T,ie,v),n.strokeStyle="rgba(222,148,176,0.55)",n.lineWidth=Math.max(.8,s*.004),n.strokeRect(k,T,ie,v);let ae=P+b*.08,_e=g*.115,Ce=n.createLinearGradient(ae,0,ae+_e,0);Ce.addColorStop(0,"#edb3c8"),Ce.addColorStop(.5,"#ffe4ee"),Ce.addColorStop(1,"#d891ac"),n.fillStyle=Ce,n.beginPath(),n.moveTo(ae,T-m*.08),n.lineTo(ae+_e,T-m*.1),n.lineTo(ae+_e,M-m*.9),n.lineTo(ae,M-m*.88),n.closePath(),n.fill();let ue=T+v*.4,le=v*.13,me=n.createLinearGradient(0,ue,0,ue+le);me.addColorStop(0,"#ffe7f0"),me.addColorStop(.5,"#fff6fa"),me.addColorStop(1,"#f2bcd1"),n.fillStyle=me,n.fillRect(y,ue,g,le),n.beginPath(),n.moveTo(P,ue),n.lineTo(P+b,ue-m),n.lineTo(P+b,ue+le-m),n.lineTo(P,ue+le),n.closePath(),n.fillStyle="rgba(236,168,194,0.9)",n.fill(),n.strokeStyle="rgba(214,140,168,0.5)",n.lineWidth=Math.max(.8,s*.004),n.beginPath(),n.moveTo(y,ue),n.lineTo(y+g,ue),n.moveTo(y,ue+le),n.lineTo(y+g,ue+le),n.stroke();let te=r*o*.33,he=s*.83,pe=s*.2,C=s*.088,R=o*.16,W=-he*.5,re=W+he,G=W+he*.48+pe*.3,K=he*.135,j=G-K*.5,Y=n.createLinearGradient(j,0,j+K,0);Y.addColorStop(0,"#f6c9da"),Y.addColorStop(.32,"#fff6fa"),Y.addColorStop(.62,"#ffe4ee"),Y.addColorStop(1,"#edb0c6"),n.save(),n.translate(0,T-m*.35-te),n.rotate(-r*.17),n.translate(0,(1-r)*R);let $=n.createLinearGradient(W,-R-C,re+pe,-R);$.addColorStop(0,"#ffe1ec"),$.addColorStop(.55,"#fbc4d8"),$.addColorStop(1,"#f0a4c0"),n.fillStyle=$,n.beginPath(),n.moveTo(W,-R),n.lineTo(re,-R),n.lineTo(re+pe,-R-C),n.lineTo(W+pe,-R-C),n.closePath(),n.fill(),n.fillStyle=Y,n.beginPath(),n.moveTo(j,-R),n.lineTo(j+K,-R),n.lineTo(j+K+pe,-R-C),n.lineTo(j+pe,-R-C),n.closePath(),n.fill();let fe=n.createLinearGradient(re,-R,re+pe,0);fe.addColorStop(0,"#e294b0"),fe.addColorStop(1,"#b96481"),n.fillStyle=fe,n.beginPath(),n.moveTo(re,-R),n.lineTo(re+pe,-R-C),n.lineTo(re+pe,-C),n.lineTo(re,0),n.closePath(),n.fill();let ge=n.createLinearGradient(W,-R,re,0);ge.addColorStop(0,"#ffe3ee"),ge.addColorStop(.38,"#fac0d5"),ge.addColorStop(1,"#e999b6"),n.fillStyle=ge,qo(n,W,-R,he,R,s*.016),n.fill(),n.fillStyle=Y,n.fillRect(j,-R,K,R),n.strokeStyle="rgba(228,156,184,0.55)",n.lineWidth=Math.max(.8,s*.004),n.strokeRect(j,-R,K,R),n.strokeStyle="rgba(255,244,249,0.6)",n.beginPath(),n.moveTo(W+s*.02,-R+s*.007),n.lineTo(re-s*.02,-R+s*.007),n.stroke(),n.save(),n.translate(G,-R-C*.62);let A=s*.2,oe=o*.115;for(let J of[-1,1]){let ye=n.createLinearGradient(0,0,J*A*.6,oe*1.9);ye.addColorStop(0,"#ffeaf2"),ye.addColorStop(.6,"#f9c2d6"),ye.addColorStop(1,"#eb9fbb"),n.fillStyle=ye,n.beginPath(),n.moveTo(J*A*.12,oe*.1),n.bezierCurveTo(J*A*.42,oe*.55,J*A*.58,oe*1.15,J*A*.72,oe*1.72),n.lineTo(J*A*.5,oe*1.52),n.lineTo(J*A*.38,oe*1.86),n.bezierCurveTo(J*A*.3,oe*1.22,J*A*.12,oe*.62,-J*A*.04,oe*.16),n.closePath(),n.fill(),n.strokeStyle="rgba(224,150,178,0.55)",n.lineWidth=Math.max(.8,s*.004),n.stroke()}for(let J of[-1,1]){n.save(),n.translate(J*A*.46,-oe*.62),n.rotate(J*.3);let ye=n.createRadialGradient(-J*A*.24,-oe*.18,0,0,0,A*.72);ye.addColorStop(0,"#fff8fb"),ye.addColorStop(.45,"#ffe1ec"),ye.addColorStop(.85,"#f7bdd3"),ye.addColorStop(1,"#e89bb8"),n.fillStyle=ye,n.beginPath(),n.ellipse(0,0,A*.6,oe*.78,0,0,it),n.fill(),n.strokeStyle="rgba(222,148,176,0.60)",n.lineWidth=Math.max(1,s*.005),n.stroke(),n.beginPath(),n.ellipse(J*A*.03,oe*.03,A*.3,oe*.43,J*-.12,0,it);let Re=n.createLinearGradient(0,-oe*.45,0,oe*.45);Re.addColorStop(0,"rgba(98,16,44,0.42)"),Re.addColorStop(.55,"rgba(132,34,66,0.25)"),Re.addColorStop(1,"rgba(255,226,238,0.22)"),n.fillStyle=Re,n.fill(),n.beginPath(),n.ellipse(J*A*.06,oe*.06,A*.27,oe*.34,0,.2,it*.86),n.strokeStyle="rgba(210,130,160,0.45)",n.lineWidth=Math.max(.8,s*.004),n.stroke(),n.beginPath(),n.ellipse(-J*A*.12,-oe*.2,A*.22,oe*.25,0,Math.PI*1.02,Math.PI*1.88),n.strokeStyle="rgba(255,255,255,0.62)",n.lineWidth=Math.max(.9,s*.005),n.stroke(),n.restore()}let ne=n.createRadialGradient(-A*.06,-oe*.1,0,0,0,A*.24);if(ne.addColorStop(0,"#ffffff"),ne.addColorStop(.55,"#ffe8f1"),ne.addColorStop(1,"#eaa5bf"),n.fillStyle=ne,n.beginPath(),n.ellipse(0,0,A*.22,oe*.42,0,0,it),n.fill(),n.strokeStyle="rgba(214,138,166,0.66)",n.lineWidth=Math.max(.9,s*.0045),n.stroke(),n.restore(),n.restore(),e>We.lidStart-.18&&e<We.flashEnd+.55){let J=dt(We.lidStart-.18,We.lidStart+.2,e)*(1-dt(We.flashEnd,We.flashEnd+.55,e));for(let ye=0;ye<16;ye++){let Re=ye*2.399,Ue=s*(.42+.55*(ye*37%10)/10),Ge=Math.cos(Re)*Ue,Je=-o*.45+Math.sin(Re)*Ue*.62,Ve=.4+.6*Math.sin(e*9+ye*1.7),Xe=Math.max(1,s*.012*(.6+.5*Ve));n.globalAlpha=J*(.35+.45*Ve),n.fillStyle=ye%3===0?"#ffe0ee":"#fff4fa",n.fillRect(Ge-Xe/2,Je-Xe/2,Xe,Xe)}n.globalAlpha=1}n.restore()}var ch=[{delay:0,tilt:-.05,center:[0,0],petals:[[-150,82,1.03,.69,.92,.6],[-91,74,.985,.64,1.04,2.3],[-31,88,1.055,.7,.88,4.1],[30,78,.975,.62,1.06,5.7],[91,76,1.015,.66,.95,1.3],[151,84,.995,.635,1.01,3.4]]},{delay:.1,tilt:.065,center:[-.01,.006],petals:[[-166,110,.81,.51,.9,1.8],[-94,102,.835,.525,1.05,3.7],[-21,116,.795,.5,.87,5.4],[51,106,.825,.52,.98,.9],[123,112,.805,.51,1.07,2.6]]},{delay:.2,tilt:-.08,center:[-.028,-.004],petals:[[-140,134,.64,.4,.89,2.2],[-68,128,.662,.412,1.02,4.3],[6,140,.628,.39,.94,.5],[79,132,.654,.405,1.06,3],[152,136,.636,.398,.97,5.5]]},{delay:.3,tilt:.09,center:[-.048,-.012],petals:[[-124,158,.485,.3,.9,3.6],[-30,150,.503,.311,1.04,1.4],[64,162,.474,.293,.94,5],[158,154,.495,.305,1.08,2.1]]},{delay:.4,tilt:-.07,center:[-.068,-.017],petals:[[-106,178,.362,.225,.91,1.1],[-12,170,.378,.234,1.03,3.2],[82,182,.352,.22,.94,5.3],[176,174,.372,.23,1.05,.7]]},{delay:.52,tilt:0,center:[-.088,-.022],core:!0,bright:!0,petals:[[-86,236,.29,.18,.92,4.6],[40,224,.302,.188,1.04,2],[166,240,.282,.175,.94,.2]]}];function ku(n,e,t,i,r){let a=i*.168,s=n.createRadialGradient(e-a*.22,t-a*.28,a*.04,e,t,a);s.addColorStop(0,"#ffe4b8"),s.addColorStop(.22,"#f6a19f"),s.addColorStop(.52,"#d15c77"),s.addColorStop(.8,"#a13256"),s.addColorStop(1,"#761c40"),n.fillStyle=s,n.beginPath(),n.arc(e,t,a,0,it),n.fill(),n.save(),n.lineCap="round";for(let o=0;o<4;o++){n.beginPath();for(let l=0;l<=52;l++){let c=l/52,h=-1.18+o*.68+c*it*(1.48+o*.13),p=a*(.035+(.3+o*.18)*c),u=e+Math.cos(h)*p,f=t+Math.sin(h)*p;l===0?n.moveTo(u,f):n.lineTo(u,f)}n.strokeStyle=o===0?"rgba(255,233,192,0.88)":o===1?"rgba(255,194,168,0.56)":o===2?"rgba(91,12,44,0.42)":"rgba(255,185,164,0.36)",n.lineWidth=r*(o===0?.0048:o===2?.0084:.0036),n.stroke()}n.restore()}function Um(n){let e=n?384:512,t=document.createElement("canvas");t.width=e,t.height=e;let i=t.getContext("2d"),r=e*.46,a=ch[ch.length-1],s=e*.5+a.center[0]*r,o=e*.5+a.center[1]*r;return ku(i,s,o,r,e),t}function Dm(n,e,t){let i=t?384:512,r=document.createElement("canvas");r.width=i,r.height=i;let a=r.getContext("2d"),s=i*.46,o=i*.5+n.center[0]*s,l=i*.5+n.center[1]*s,c=58,h=9,p=0;for(let u of n.petals)h=Math.min(h,u[2]-u[3]),p=Math.max(p,u[2]);n.core&&ku(a,o,l,s,i);for(let u=0;u<n.petals.length;u++){let f=n.petals[u],g=f[0],b=f[1],m=f[2],y=f[3],v=f[4],M=f[5],T=new Array(c+1),P=new Array(c+1),L=new Array(c+1);for(let W=0;W<=c;W++){let re=W/c,G=(g+b*re-90)*Math.PI/180,K=1+.03*Math.sin(re*9+M*2.3)+.015*Math.sin(re*19+M),j=Math.pow(Math.max(0,Math.sin(Math.PI*Math.pow(re,v))),.68)*(.9+.1*Math.sin(re*12+M*1.7)),Y=Math.pow(Math.max(0,Math.sin(Math.PI*Math.pow(re,v))),.72),$=m*(.72+.28*Y)*K,fe=$-y*j,ge=Math.cos(G),A=Math.sin(G);T[W]=[o+ge*$*s,l+A*$*s],P[W]=[o+ge*fe*s,l+A*fe*s],L[W]=[j,G,$-fe*0+0]}let O=()=>{a.beginPath(),a.moveTo(T[0][0],T[0][1]);for(let W=1;W<=c;W++)a.lineTo(T[W][0],T[W][1]);for(let W=c;W>=0;W--)a.lineTo(P[W][0],P[W][1]);a.closePath()},X=(W,re)=>{let G=W/c,K=(g+b*G-90)*Math.PI/180,j=1+.03*Math.sin(G*9+M*2.3)+.015*Math.sin(G*19+M),Y=Math.pow(Math.max(0,Math.sin(Math.PI*Math.pow(G,v))),.68)*(.9+.1*Math.sin(G*12+M*1.7)),$=Math.pow(Math.max(0,Math.sin(Math.PI*Math.pow(G,v))),.72),fe=m*(.72+.28*$)*j,ge=fe-y*Y,A=ge+(fe-ge)*re;return[o+Math.cos(K)*A*s,l+Math.sin(K)*A*s]};a.save(),a.shadowColor="rgba(8,0,6,0.72)",a.shadowBlur=i*(.017+e*5e-4),a.shadowOffsetX=i*.008,a.shadowOffsetY=i*.014,a.fillStyle="rgb(30,4,18)",O(),a.fill(),a.restore();let H=a.createRadialGradient(o-s*.06,l-s*.09,s*h*.72,o,l,s*p*1.045);n.bright?(H.addColorStop(0,"#7e1d42"),H.addColorStop(.32,"#aa2d53"),H.addColorStop(.6,"#d25973"),H.addColorStop(.83,"#f09a9c"),H.addColorStop(.95,"#ffc9a2"),H.addColorStop(1,"#ffe0aa")):(H.addColorStop(0,"#120109"),H.addColorStop(.36,"#300414"),H.addColorStop(.65,"#6b092b"),H.addColorStop(.84,"#a81042"),H.addColorStop(.95,"#dc3d61"),H.addColorStop(1,"#ffd08a")),O(),a.fillStyle=H,a.globalAlpha=.975,a.fill(),a.globalAlpha=1,a.save(),O(),a.clip();let q=X(Math.round(c*.5),.95),ie=X(Math.round(c*.5),.1),k=a.createLinearGradient(ie[0],ie[1],q[0],q[1]);k.addColorStop(0,n.bright?"rgba(40,3,20,0.28)":"rgba(12,0,8,0.60)"),k.addColorStop(.34,n.bright?"rgba(24,0,13,0.08)":"rgba(24,0,13,0.24)"),k.addColorStop(.62,"rgba(255,140,155,0.02)"),k.addColorStop(.88,"rgba(255,185,170,0.045)"),k.addColorStop(1,"rgba(255,226,174,0.16)"),a.fillStyle=k,a.fillRect(0,0,i,i);let ee=a.createRadialGradient(o-s*.15,l-s*.18,0,o,l,s*p*.94);ee.addColorStop(0,"rgba(76,45,128,0.05)"),ee.addColorStop(.45,"rgba(78,42,126,0.025)"),ee.addColorStop(1,"rgba(78,42,126,0)"),a.fillStyle=ee,a.fillRect(0,0,i,i);let ae=(g+b*.5-90)*Math.PI/180,_e=.5+.5*Math.cos(ae+2.28);a.fillStyle="rgba(22,1,17,"+(.05+.22*(1-_e)).toFixed(3)+")",a.fillRect(0,0,i,i);let Ce=o+Math.cos(ae)*s*m,ue=l+Math.sin(ae)*s*m,le=a.createRadialGradient(o,l,s*Math.max(.02,m-y),Ce,ue,s*m*1.04);le.addColorStop(0,"rgba(255,166,130,0)"),le.addColorStop(.58,"rgba(255,150,132,"+(.004+.022*_e).toFixed(3)+")"),le.addColorStop(.86,"rgba(255,174,138,"+(.015+.055*_e).toFixed(3)+")"),le.addColorStop(1,"rgba(255,208,156,"+(.04+.13*_e).toFixed(3)+")"),a.fillStyle=le,a.fillRect(0,0,i,i);let me=(W,re,G,K,j)=>{let Y=a.createLinearGradient(T[0][0],T[0][1],T[c][0],T[c][1]);return Y.addColorStop(0,W),Y.addColorStop(.22,re),Y.addColorStop(.5,G),Y.addColorStop(.78,K),Y.addColorStop(1,j),Y},te=a.createLinearGradient(T[0][0],T[0][1],T[c][0],T[c][1]);te.addColorStop(0,"rgba(255,142,164,0)"),te.addColorStop(.28,"rgba(255,150,166,0.016)"),te.addColorStop(.47,"rgba(255,188,196,0.065)"),te.addColorStop(.62,"rgba(255,166,180,0.030)"),te.addColorStop(.82,"rgba(255,160,170,0.016)"),te.addColorStop(1,"rgba(255,142,164,0)"),a.fillStyle=te,a.fillRect(0,0,i,i);for(let W of[.24,.42,.59,.75]){a.beginPath();for(let re=4;re<=c-4;re++){let G=X(re,W);re===4?a.moveTo(G[0],G[1]):a.lineTo(G[0],G[1])}a.lineWidth=i*(W===.59?.003:.002),a.strokeStyle=W>.5?me("rgba(255,225,196,0)","rgba(255,226,192,0.18)","rgba(255,238,210,0.34)","rgba(255,214,166,0.17)","rgba(255,210,160,0)"):me("rgba(26,0,14,0)","rgba(28,0,16,0.24)","rgba(30,0,17,0.34)","rgba(30,0,17,0.18)","rgba(26,0,14,0)"),a.lineCap="round",a.stroke()}let he=Math.round((M+7)*1e3)+e*511+u*977>>>0,pe=()=>(he=he*1664525+1013904223>>>0)/4294967296;for(let W=0;W<9;W++){let re=.09+pe()*.8,G=(pe()-.5)*.1;a.beginPath();for(let K=0;K<=10;K++){let j=.08+K*.086,Y=Math.min(c-1,Math.max(1,Math.round((re+G*K*.1+.025*Math.sin(K*.9+W))*c))),$=X(Y,j);K===0?a.moveTo($[0],$[1]):a.lineTo($[0],$[1])}a.strokeStyle=W%3===0?"rgba(30,0,16,0.17)":"rgba(255,226,214,0.082)",a.lineWidth=Math.max(.65,i*.0015),a.stroke()}for(let W=0;W<7;W++){let re=Math.round((.2+pe()*.62)*c),G=X(re,.22+pe()*.62);a.fillStyle="rgba(255,232,222,"+(.055+pe()*.1).toFixed(3)+")",a.beginPath(),a.arc(G[0],G[1],i*(8e-4+pe()*8e-4),0,it),a.fill()}((W,re)=>{a.beginPath();for(let G=4;G<=c-4;G++){let K=X(G,W);G===4?a.moveTo(K[0],K[1]):a.lineTo(K[0],K[1])}for(let G=c-4;G>=4;G--){let K=X(G,re);a.lineTo(K[0],K[1])}a.closePath()})(.88,1),a.fillStyle=me("rgba(255,180,126,0)","rgba(255,186,128,0.07)","rgba(255,214,154,0.26)","rgba(255,208,146,0.19)","rgba(255,180,126,0)"),a.fill(),a.restore(),a.beginPath();for(let W=5;W<=c-5;W++)W===5?a.moveTo(P[W][0],P[W][1]):a.lineTo(P[W][0],P[W][1]);a.strokeStyle="rgba(20,0,11,0.34)",a.lineWidth=i*.0075,a.lineCap="round",a.stroke(),a.strokeStyle=me("rgba(255,205,190,0)","rgba(255,205,190,0.10)","rgba(255,220,202,0.22)","rgba(255,205,190,0.11)","rgba(255,205,190,0)"),a.lineWidth=i*.0026,a.stroke(),a.save(),a.lineCap="round",a.lineJoin="round";let R=(W,re)=>{a.beginPath();for(let G=3;G<=c-3;G++)G===3?a.moveTo(T[G][0],T[G][1]):a.lineTo(T[G][0],T[G][1]);a.lineWidth=W,a.strokeStyle=re,a.stroke()};a.globalCompositeOperation="lighter",R(i*.018,me("rgba(255,142,86,0)","rgba(255,150,90,0.09)","rgba(255,176,104,0.22)","rgba(255,164,92,0.11)","rgba(255,142,86,0)")),R(i*.0064,me("rgba(255,180,100,0.06)","rgba(255,192,110,0.54)","rgba(255,214,136,0.95)","rgba(255,192,108,0.58)","rgba(255,180,100,0.06)")),a.globalCompositeOperation="source-over",R(i*.0021,me("rgba(255,236,204,0.10)","rgba(255,242,216,0.54)","rgba(255,249,232,0.86)","rgba(255,240,212,0.56)","rgba(255,236,204,0.10)")),a.restore()}return r}function Nm(n){let e=ch.map((t,i)=>{let r=Dm(t,i,n);return{row:t,img:r,W:r.width}});return e.coreImg=Um(n),e}function Om(n,e,t,i,r,a){let s=Q.roseRows||[],l=e*t*2.12;if(s.coreImg){let c=dt(.35,.85,i),h=Zn(1.55,1,c);n.save(),n.rotate(r),n.scale(h*.96,h),n.drawImage(s.coreImg,-l*.5,-l*.5,l,l),n.restore()}for(let c=0;c<s.length;c++){let h=s[c],p=h.row,u=c===0?.32+.68*dt(0,.32,i):dt(p.delay,Math.min(1,p.delay+.3),i);if(u<=.004)continue;let f=Zn(.54,1,u),g=Zn(.86,1,u),b=r+p.tilt*(1-u),m=Zn(.9,1,u);n.save(),n.translate(0,0),n.rotate(b),n.scale(f*m,g*m),n.drawImage(h.img,-l*.5,-l*.5,l,l),n.restore()}}function Bm(n,e,t,i,r,a,s,o){if(o<=.01)return;let l=.24+.76*sn(r,0,1);n.save(),n.translate(e,t);let c=n.createRadialGradient(0,0,i*.18,0,0,i*2.06);c.addColorStop(0,"rgba(238,80,122,"+.17*o+")"),c.addColorStop(.42,"rgba(196,38,88,"+.095*o+")"),c.addColorStop(.74,"rgba(148,22,72,"+.035*o+")"),c.addColorStop(1,"rgba(116,12,58,0)"),n.fillStyle=c,n.beginPath(),n.arc(0,0,i*2.06,0,it),n.fill(),n.globalAlpha=o,Om(n,i*(.95+.05*a),l,a,s,o),n.globalAlpha=1,n.restore()}function Fm(n,e,t,i,r){let a=r?11:12.5,s=r?15:18,o=13,l=11,c=20,h=1-dt(5.35,5.95,e);if(h<=.01)return;let p=Math.min(318,t*.42),u=c+Yo.length*s+l*2;n.save(),n.globalAlpha=h*.92,n.fillStyle="rgba(6,10,18,0.70)",qo(n,22,22,p,u,9),n.fill(),n.strokeStyle="rgba(150,190,235,0.16)",n.lineWidth=1,n.stroke(),n.textAlign="left",n.textBaseline="top",n.font="700 "+(a+1)+"px Consolas,Menlo,monospace",n.fillStyle="#e7c98e",n.fillText("noel.js",22+o,22+l),n.font=a+"px Consolas,Menlo,monospace";let f=Yo.reduce((y,v)=>y+v.length,0),b=Math.floor(dt(.25,We.codeEnd,e)*f),m=null;for(let y=0;y<Yo.length;y++){let v=Yo[y],M=v.slice(0,Math.max(0,Math.min(v.length,b)));b-=v.length,M&&(n.fillStyle=v.trim().indexOf("//")===0?"#6d87a5":"#cfe5fb",n.fillText(M,22+o,22+l+c+y*s)),b<0&&!m&&(m={x:22+o+(M?n.measureText(M).width:0),y:22+l+c+y*s}),b===0&&!m&&(m={x:22+o+(M?n.measureText(M).width:0),y:22+l+c+y*s})}m&&Math.floor(e*2.2)%2===0&&(n.fillStyle="#e8f4ff",n.fillText("|",m.x,m.y)),n.restore()}function zm(n,e){let t=n*.5,i=e*.095,r=e*.83,a=n*.215,s=[];for(let o=0;o<9;o++){let l=o/8,c=r-(r-e*.29)*Math.pow(l,1.05),h=e*(.105*(1-l*.55));s.push({cy:c,top:c-h,hw:a*(1-l*.86)*(o===8?.5:1),t:l})}return{cx:t,topY:i,bottomY:r,tiers:s,w:n,h:e}}function Hm(n,e,t,i,r){let a=e.bottomY+i*.028,s=e.topY+i*.03,o=Math.max(e.baseHW*1.045,r*.16),l=a-(a-s)*Math.pow(sn(n,0,1),.9),c=o*Math.pow(1-sn(n,0,1),.86)+r*.005,h=-Math.PI/2+n*it*Hu;return[e.cx+Math.cos(h)*c,l+Math.sin(h)*c*.215,c]}function hh(n,e,t){let i=Q.skel,r=Q.minD,[a,s]=Hm(n,i,e,t,r),o=Q.gift,l=o.x,c=o.y-o.h*.5,h=dt(0,.075,n);return[l+(a-l)*h,c+(s-c)*h]}function Gu(n,e){let t=n.tiers.slice().sort((i,r)=>r.cy-i.cy);if(e>=t[0].cy)return t[0].hw;if(e<=t[t.length-1].cy)return Math.max(2,t[t.length-1].hw);for(let i=0;i<t.length-1;i++){let r=t[i],a=t[i+1];if(e<=r.cy&&e>=a.cy){let s=(r.cy-e)/Math.max(1,r.cy-a.cy),o=s*s*(3-2*s);return Math.max(2,Zn(r.hw,a.hw,o))}}return Math.max(2,t[t.length-1].hw)}function km(n){let e=[],t=Q.isMobile?300:460,i=n.bottomY+(n.topY-n.bottomY)*.015,r=n.topY+(n.bottomY-n.topY)*.075,a=3.35;for(let s=0;s<=t;s++){let o=s/t,l=Zn(i,r,Math.pow(o,.94)),c=Gu(n,l)*.925,h=-Math.PI*.62+o*it*a;e.push([n.cx+Math.cos(h)*c,l+Math.sin(h)*c*.165])}return e}function Vu(){let n=Math.random();return n<.42?[255,154,200]:n<.68?[255,196,222]:n<.84?[240,110,162]:n<.94?[255,232,242]:[255,214,170]}function Gm(n){let e=Math.random();return n===0?e<.4?[48,96,70]:e<.75?[66,118,88]:e<.92?[36,78,58]:[96,142,108]:n===1?e<.45?[255,216,132]:e<.78?[255,192,92]:[255,238,184]:n===2?e<.5?[214,46,52]:e<.8?[186,28,40]:[238,72,62]:n===3?e<.6?[244,226,192]:e<.85?[255,240,216]:[200,44,50]:n===5?e<.5?[236,184,76]:e<.82?[255,214,112]:[202,142,46]:n===6?[255,248,238]:e<.4?[255,238,214]:e<.7?[255,210,230]:[255,242,186]}function Vm(n,e,t){let i=Q.skel,r=dt(We.skelStart,We.skelEnd,e);if(r<=.01||t<=.01)return;let a=Q.sc,s=i.tiers.slice().sort((o,l)=>l.cy-o.cy);n.save(),n.lineCap="round",n.lineJoin="round";for(let o=0;o<s.length;o++){let l=s[o],c=dt(0,.56,r*1.52-o*.055);if(c<=.01)continue;let h=c*t,p=Math.max(2,l.hw),u=Math.max(1.5,l.hw*.155);n.strokeStyle="rgba(255,152,198,"+.11*h+")",n.lineWidth=5*a,n.beginPath(),n.ellipse(i.cx,l.cy,p,u,0,0,Math.PI),n.stroke(),n.strokeStyle="rgba(255,226,224,"+.72*h+")",n.lineWidth=1.15*a,n.beginPath(),n.ellipse(i.cx,l.cy,p,u,0,0,Math.PI),n.stroke(),n.strokeStyle="rgba(255,192,216,"+.28*h+")",n.lineWidth=.85*a,n.beginPath(),n.ellipse(i.cx,l.cy,p,u,0,Math.PI,it),n.stroke(),n.strokeStyle="rgba(255,204,222,"+.2*h*c+")",n.lineWidth=.8*a;for(let g of[-.72,-.38,.38,.72]){let b=i.cx+p*g,m=l.cy+u*Math.sqrt(Math.max(0,1-g*g));n.beginPath(),n.moveTo(i.cx+p*g*.08,l.cy-u*.8),n.lineTo(b,m),n.stroke()}let f=s[o+1];if(f){let g=Math.max(2,f.hw),b=Math.max(1.5,f.hw*.155),m=.64+.36*dt(.28,.82,r);for(let y of[-1,1]){let v=i.cx+y*p,M=l.cy,T=i.cx+y*g,P=f.cy,L=i.cx+y*(p*.88+g*.12),O=Zn(M,P,.56);n.strokeStyle="rgba(255,146,194,"+.13*h*m+")",n.lineWidth=5.2*a,n.beginPath(),n.moveTo(v,M),n.quadraticCurveTo(L,O,T,P),n.stroke(),n.strokeStyle="rgba(255,224,226,"+.76*h*m+")",n.lineWidth=1.25*a,n.beginPath(),n.moveTo(v,M),n.quadraticCurveTo(L,O,T,P),n.stroke(),y>0&&(n.beginPath(),n.moveTo(T,P-b*.55),n.lineTo(T,P+b*.55))}}}if(r>.34){let o=dt(.34,.92,r)*t,l=n.createLinearGradient(0,i.topY+10,0,i.bottomY);l.addColorStop(0,"rgba(255,224,174,"+.42*o+")"),l.addColorStop(.55,"rgba(255,190,214,"+.2*o+")"),l.addColorStop(1,"rgba(255,190,214,0.03)"),n.strokeStyle=l,n.lineWidth=1.15*a,n.beginPath(),n.moveTo(i.cx,i.topY+16),n.lineTo(i.cx,i.bottomY),n.stroke()}n.restore()}function Wm(n,e,t){let i=dt(We.ribbonFillStart,We.ribbonFillEnd,e);if(i<=.002||t<=.01)return;let r=Q.treeRibbonPts;if(!r||r.length<2)return;let a=Math.max(2,Math.floor((r.length-1)*i)+1),s=Q.sc*.92,o=()=>{n.beginPath(),n.moveTo(r[0][0],r[0][1]);for(let c=1;c<a;c++)n.lineTo(r[c][0],r[c][1])};n.save(),n.lineCap="round",n.lineJoin="round";let l=n.globalAlpha;o(),n.strokeStyle="rgba(255,140,190,"+.11*t*l+")",n.lineWidth=14*s,n.stroke(),o(),n.strokeStyle="rgba(198,42,50,"+.96*t*l+")",n.lineWidth=8.6*s,n.stroke(),o(),n.strokeStyle="rgba(247,232,204,"+.98*t*l+")",n.lineWidth=5.7*s,n.stroke(),o(),n.strokeStyle="rgba(255,252,240,"+.55*t*l+")",n.lineWidth=1.05*s,n.stroke(),n.restore()}function Xm(n,e,t){let i=Math.max(24,Math.floor(460*t)),r=[];for(let a=0;a<=i;a++)r.push(hh(t*a/i,n,e));return r}function jm(n,e,t,i,r,a){if(t<=5e-4||a<=.01)return;let s=Xm(i,r,t),o=Q.sc;n.save(),n.lineCap="round",n.lineJoin="round";let l=(h,p)=>{n.lineWidth=h*o,n.strokeStyle=p,n.beginPath(),n.moveTo(s[0][0],s[0][1]);for(let u=1;u<s.length-1;u++){let f=(s[u][0]+s[u+1][0])*.5,g=(s[u][1]+s[u+1][1])*.5;n.quadraticCurveTo(s[u][0],s[u][1],f,g)}n.lineTo(s[s.length-1][0],s[s.length-1][1]),n.stroke()};l(17.5,"rgba(255,126,186,"+.06*a+")"),l(9.5,"rgba(255,180,216,"+.105*a+")"),l(7.3,"rgba(186,30,46,"+.96*a+")"),l(4.55,"rgba(249,235,210,"+.99*a+")"),l(.95,"rgba(255,253,242,"+.72*a+")");let c=Math.floor((Q.isMobile?54:104)*Math.min(1,t*1.25));n.globalCompositeOperation="lighter";for(let h=0;h<c;h++){let p=(h+.5)/c,u=Math.max(0,t-.34)+p*.34,f=Math.min(s.length-1,Math.floor(sn(u/Math.max(t,1e-4),0,1)*(s.length-1))),g=s[f],b=h*2.17,m=.35+.65*Math.sin(e*4.1+b);if(m<=.02)continue;let y=Math.sin(b*2.9)*10*o,v=(.8+1.9*(.5+.5*Math.sin(b*1.3)))*o;n.globalAlpha=sn(a*m,0,1)*.85,n.fillStyle=h%4===0?"#ffc3df":h%4===1?"#fff1f8":h%4===2?"#ff8fc4":"#ffe6c8",n.fillRect(g[0]+y,g[1]+Math.cos(b*1.7)*7,v,v)}n.restore()}function Ym(n,e,t,i,r,a){if(r<=.01)return;let s=25*a,o=n.createRadialGradient(e,t,0,e,t,s);o.addColorStop(0,"rgba(255,255,255,"+.98*r+")"),o.addColorStop(.2,"rgba(255,232,244,"+.92*r+")"),o.addColorStop(.5,"rgba(255,160,206,"+.42*r+")"),o.addColorStop(1,"rgba(255,130,190,0)"),n.fillStyle=o,n.beginPath(),n.arc(e,t,s,0,it),n.fill();let l=r*(.62+.18*Math.sin(i*9)),c=n.createLinearGradient(e-s*3.4,0,e+s*3.4,0);c.addColorStop(0,"rgba(255,160,210,0)"),c.addColorStop(.5,"rgba(255,232,244,"+l+")"),c.addColorStop(1,"rgba(255,160,210,0)"),n.fillStyle=c,n.fillRect(e-s*3.4,t-1.1*a,s*6.8,2.2*a),n.globalAlpha=l,n.fillStyle="#fff0f6",n.fillRect(e-.9*a,t-s*1.3,1.8*a,s*2.6),n.globalAlpha=1}function qm(n,e,t){let i=dt(We.roseOut-.34,We.cloudFull,e)*t;if(i<=.01)return;let r=Q.cloud,a=Q.w,s=Q.h,o=.042*e;n.save(),n.translate(r.x,r.y),n.scale(1,r.sq);let l=n.createRadialGradient(0,0,r.R*.1,0,0,r.R*1.16);l.addColorStop(0,"rgba(255,192,224,"+.17*i+")"),l.addColorStop(.5,"rgba(255,164,212,"+.1*i+")"),l.addColorStop(.82,"rgba(240,136,200,"+.035*i+")"),l.addColorStop(1,"rgba(240,136,200,0)"),n.fillStyle=l,n.beginPath(),n.arc(0,0,r.R*1.16,0,it),n.fill(),n.rotate(o),n.globalCompositeOperation="lighter",n.globalAlpha=i*.8;let c=r.R*2;n.drawImage(Q.cloudTex,-r.R,-r.R,c,c),n.rotate(.8-o*1.5),n.globalAlpha=i*.3,n.drawImage(Q.cloudTex,-r.R*.88,-r.R*.88,c*.88,c*.88),n.rotate(-2.1+o*.8),n.globalAlpha=i*.13;let h=c*1.08;n.drawImage(Q.cloudTex,-h/2,-h/2,h,h),n.restore()}function Er(n,e){return 1}function Zm(n,e,t,i,r){if(i<=.001)return;let a=30*r*(.55+.45*i),s=.94+.06*Math.sin(performance.now()*.0022),o=n.createRadialGradient(e,t,0,e,t,a*3.3);o.addColorStop(0,"rgba(255,247,214,"+.68*i+")"),o.addColorStop(.26,"rgba(255,218,146,"+.34*i+")"),o.addColorStop(.62,"rgba(255,192,108,"+.11*i+")"),o.addColorStop(1,"rgba(255,178,90,0)"),n.fillStyle=o,n.beginPath(),n.arc(e,t,a*3.3,0,it),n.fill();let l=(u,f,g,b)=>{n.beginPath();for(let m=0;m<u*2;m++){let y=-Math.PI/2+b+m*Math.PI/u,v=m%2===0?f:g,M=e+Math.cos(y)*v,T=t+Math.sin(y)*v;m===0?n.moveTo(M,T):n.lineTo(M,T)}n.closePath()};n.save(),n.globalCompositeOperation="lighter",(u=>{let f=n.createLinearGradient(e-u,0,e+u,0);f.addColorStop(0,"rgba(255,214,140,0)"),f.addColorStop(.5,"rgba(255,246,214,"+.66*i+")"),f.addColorStop(1,"rgba(255,214,140,0)"),n.fillStyle=f,n.fillRect(e-u,t-.9*r,u*2,1.8*r),n.save(),n.translate(e,t),n.rotate(Math.PI/2),n.fillStyle=f,n.fillRect(-u*1.15,-.8*r,u*2.3,1.6*r),n.restore()})(a*2.6),n.restore(),n.save(),n.shadowColor="rgba(255,188,84,0.88)",n.shadowBlur=a*.62;let h=n.createLinearGradient(e,t-a,e,t+a);h.addColorStop(0,"rgba(255,242,178,"+.96*i+")"),h.addColorStop(.48,"rgba(255,205,98,"+.96*i+")"),h.addColorStop(1,"rgba(224,146,48,"+.92*i+")"),n.fillStyle=h,l(5,a*s,a*.43*s,0),n.fill(),n.restore();let p=n.createRadialGradient(e,t,0,e,t,a);p.addColorStop(0,"rgba(255,255,250,"+i+")"),p.addColorStop(.42,"rgba(255,246,204,"+i+")"),p.addColorStop(1,"rgba(255,216,130,"+.94*i+")"),n.fillStyle=p,l(5,a*.72*s,a*.3*s,0),n.fill(),n.fillStyle="rgba(255,255,248,"+.96*i+")",n.beginPath(),n.arc(e,t,a*.13,0,it),n.fill()}function Jm(){let e=Q.isMobile?3600:9e3,t=[];for(let i=0;i<e;i++){let r=Math.random(),a=r<.54?0:r<.79?1:r<.83?2:r<.91?3:r<.965?4:r<.985?5:6,s=a===2?Ct(3.2,5.4):a===5?Ct(3,5.1):a===6?Ct(2.3,4.3):a===1?Ct(1.35,2.45):a===4?Ct(1.05,2.5):a===0?Ct(2,4.8):Ct(1.05,2.1);t.push({idx:i,kind:a,size:s,color:Gm(a),pink:Vu(),delay:Math.random(),cloudAngle:Math.random()*it,cloudR:Math.sqrt(Math.random())*.98,cloudSpin:Ct(-.8,.8),burstAngle:Math.random()*it,burstDist:.14+.86*Math.random(),burstSpin:Ct(-1.4,1.4),swirl:Ct(-1,1),lift:Ct(.5,1),tw:Math.random()*it,twSpeed:Ct(1.8,4.2),order:.5,tx:0,ty:0,tnx:0,tny:0,sprite:0})}return t}function Km(){let n=Q.skel,e=Q.treeRibbonPts,t=Q.minD,i=n.bottomY+(n.topY-n.bottomY)*.012,r=n.topY+(n.bottomY-n.topY)*.072;for(let a of Q.parts){if((a.kind===1||a.kind===4||a.kind===6)&&a.idx%23===0){let p=Math.random()*it,u=Q.roseR*(.1+.42*Math.sqrt(Math.random()));a.tx=n.cx+Math.cos(p)*u,a.ty=n.topY+Math.sin(p)*u*.48,a.tnx=0,a.tny=1,a.order=.86+.1*Math.random(),a.sprite=1;continue}let s=Math.pow(Math.random(),.94),o=Zn(i,r,s),l=Gu(n,o)*(.91+.075*Math.random()),c=Math.random()*2-1;(a.kind===2||a.kind===3||a.kind===5||a.kind===6)&&Math.random()<.62&&(c=(c<0?-1:1)*(.52+.45*Math.random()));let h=n.cx+c*l;if(a.tx=h,a.ty=o,a.tnx=c,a.tny=s,a.sprite=a.kind===2||a.kind===5?.92+.36*Math.random():a.kind===6?.85+.35*Math.random():1,a.order=sn(.43*s+.33*(1-Math.abs(c))+.24*Math.random(),0,1),(a.kind===1||a.kind===3)&&e&&e.length&&Math.random()<.34){let p=Math.floor(Math.random()*e.length),u=e[p];a.tx=u[0]+Ct(-2.2,2.2),a.ty=u[1]+Ct(-2.2,2.2),a.tnx=(u[0]-n.cx)/Math.max(1,n.baseHW||t*.2),a.tny=.6,a.order=sn(.1+.66*(p/e.length)+.12*Math.random(),0,1),a.sprite=3}}}function Qm(n,e){if(e<We.bloomStart)return;let t=Q.skel,i=Q.w,r=Q.h,a=Q.minD,s=Q.cloud,o=Q.sc,l=s.x,c=s.y,h=s.R,p=s.R*s.sq,u=Q.roseHoldX,f=Q.roseHoldY,g=Math.max(1,t.bottomY-t.topY),b=Q.isMobile?1200:2800;n.save(),n.globalCompositeOperation="lighter";for(let m=0;m<Q.parts.length;m++){if(m>=b&&e<We.roseOut)continue;let y=Q.parts[m],v=y.cloudAngle+y.cloudSpin*e,M=y.cloudR,T=l+Math.cos(v)*h*M,P=c+Math.sin(v)*p*M,L=wm(sn((e-We.bloomStart-y.delay*.25)/1.1,0,1)),O=y.burstAngle+e*(.22+.34*(1-y.burstDist))*(y.burstSpin>0?1:-1),X=(.045+.245*y.burstDist)*a*L*(.9+.1*Math.sin(e*1.4+y.tw)),H=u+Math.cos(O)*X*1.05,q=f+Math.sin(O)*X*.56-L*.015*a,ie=dt(We.bloomStart,We.bloomStart+.4,e)*(.44+.34*L)*(.58+.42*Math.sin(e*y.twSpeed+y.tw));ie<0&&(ie=0);let k=y.pink[0],ee=y.pink[1],ae=y.pink[2],_e=k,Ce=ee,ue=ae,le=dt(We.roseOut+y.delay*.22,We.cloudFull+y.delay*.16,e);if(le>0){let pe=Math.sin(le*Math.PI)*a*.022*y.swirl;H+=(T-H)*le+pe,q+=(P-q)*le+Math.sin(le*Math.PI)*a*.03,ie=Math.max(ie*(1-le),le*(.4+.45*Math.sin(y.twSpeed?e*y.twSpeed+y.tw:e+y.tw)))}let me=0;if(e>=We.fillStart){let pe=We.fillStart+y.order*1.38,C=dt(pe,pe+.95,e);if(me=C,C>0){let R=1-C,W=(y.tx-t.cx)/Math.max(1,t.baseHW),re=a*.042*y.lift,G=l+sn(W,-1.5,1.5)*h*(.22+.3*y.cloudR)+y.swirl*a*.012,K=c+(y.cloudR-.46)*p*.85,j=y.tx,Y=y.ty,$=Zn(G,j,.32)+y.swirl*a*.05,fe=Zn(K,Y,.3)-re,ge=j+(W>=0?1:-1)*a*.03*(.3+.7*(1-y.tny)),A=Y+a*.02,oe=R*R*R*G+3*R*R*C*$+3*R*C*C*ge+C*C*C*j,ne=R*R*R*K+3*R*R*C*fe+3*R*C*C*A+C*C*C*Y;H=oe,q=ne;let J=dt(.16,.82,C);_e=k+(y.color[0]-k)*J,Ce=ee+(y.color[1]-ee)*J,ue=ae+(y.color[2]-ae)*J,C>=1?(H=y.tx+Math.sin(e*.8+y.tw)*1.1,q=y.ty+Math.sin(e*1.15+y.tw)*.9,ie=.78+.22*Math.sin(e*y.twSpeed+y.tw)):ie=(.6+.4*Math.sin(e*y.twSpeed+y.tw))*dt(0,.14,C)}}if(ie<=.015)continue;if(m>=b&&(ie*=dt(We.roseOut,We.roseOut+.36,e)),e<We.roseOut&&Q.roseCurX!=null){let pe=H-Q.roseCurX,C=q-Q.roseCurY;if(pe*pe+C*C<Q.roseR*Q.roseR*1.06)continue}let te=Er(H,q);if(te<=.015)continue;ie*=te,ie>1&&(ie=1);let he=me>=.9;if(n.globalCompositeOperation=he&&(y.kind===0||y.kind===2||y.kind===3||y.kind===5||y.kind===6)?"source-over":"lighter",n.globalAlpha=ie*(he?1:.82),he&&y.kind===1){let pe=y.size*3.7*o;n.globalAlpha=ie*.86,n.drawImage(Q.lightSprite,H-pe/2,q-pe/2,pe,pe),n.globalAlpha=ie,n.fillStyle=Aa([Math.min(255,_e+18),Math.min(255,Ce+18),Math.min(255,ue+18)]);let C=y.size*1.05*o;n.fillRect(H-C/2,q-C/2,C,C)}else if(he&&(y.kind===2||y.kind===5)){let pe=y.size*1.14*o*y.sprite;n.drawImage(y.kind===2?Q.redBauble:Q.goldBauble,H-pe,q-pe,pe*2,pe*2)}else if(he&&y.kind===6){let pe=y.size*1.35*o*y.sprite;n.globalAlpha=ie*.92,n.drawImage(Q.snowSprite,H-pe,q-pe,pe*2,pe*2)}else if(he&&y.kind===4){let pe=y.size*1.05*o;n.fillStyle=Aa([_e,Ce,ue]),n.fillRect(H-pe*.16,q-pe*1.35,pe*.32,pe*2.7),n.fillRect(H-pe*1.35,q-pe*.16,pe*2.7,pe*.32)}else if(he&&y.kind===0){let pe=y.size*o;n.fillStyle=Aa([_e,Ce,ue]),n.fillRect(H-pe*.62,q-pe*.32,pe*1.24,pe*.64),n.fillStyle="rgba(106,154,116,"+.55*ie+")",n.fillRect(H-pe*.2,q-pe*.58,pe*.4,pe*1.16)}else{let pe=y.size*o*(he?1:.66);n.fillStyle=Aa([_e,Ce,ue]),n.fillRect(H-pe/2,q-pe/2,pe,pe)}}n.restore()}function $m(n,e,t,i){let r=Q.fallers,a=Q.isMobile?300:640;if(e>=We.climbStart&&e<=We.climbEnd+.05&&n>0){Q.emitAcc+=n*(Q.isMobile?170:330);let o=Q.sNow;for(;Q.emitAcc>=1;){if(Q.emitAcc-=1,o<=.01)continue;let l=Math.max(0,o-Math.pow(Math.random(),1.6)*.07),c=hh(l,t,i),h=Math.sin(l*it*Hu-Math.PI/2),p={x:c[0]+Ct(-13,13),y:c[1]+Ct(-11,11),vx:Ct(-24,28)-h*10,vy:Ct(10,38),g:Ct(10,24),life:0,max:Ct(2.8,5),size:Ct(1.75,3.45),ph:Ct(0,it),col:Vu(),swirl:Ct(-1,1)};r.length>=a?r[Q.emitIdx++%a]=p:r.push(p)}}e0(n,e)}function e0(n,e){let t=Q.fallers;if(t.length){Q.ctx.save(),Q.ctx.globalCompositeOperation="lighter";for(let i=t.length-1;i>=0;i--){let r=t[i];if(r.life+=n,r.life>=r.max||r.y>Q.h+20){t.splice(i,1);continue}r.vy+=r.g*n,r.x+=(r.vx+Math.sin(e*2.2+r.ph)*16*r.swirl)*n,r.y+=r.vy*n;let a=r.life/r.max,s=Math.pow(1-a,1.05)*(.68+.32*Math.sin(e*5+r.ph));if(s<=.02)continue;let o=Er(r.x,r.y);if(o<=.01)continue;s*=o*dt(0,.12,a);let l=r.size*Q.sc;if(Q.ctx.globalAlpha=s,r.size>2.35){let c=l*5.6;Q.ctx.globalAlpha=s*.55,Q.ctx.drawImage(Q.lightSprite,r.x-c/2,r.y-c/2,c,c),Q.ctx.globalAlpha=s}Q.ctx.fillStyle=Aa(r.col),Q.ctx.beginPath(),Q.ctx.arc(r.x,r.y,l*.62,0,it),Q.ctx.fill(),r.size>2&&(Q.ctx.globalAlpha=s*.5,Q.ctx.fillRect(r.x-l*1.5,r.y-l*.16,l*3,l*.32),Q.ctx.fillRect(r.x-l*.16,r.y-l*1.5,l*.32,l*3))}Q.ctx.restore()}}function Wu(){let n=window.innerWidth,e=window.innerHeight,t=Math.min(n,e),i=null;try{i=Q.getSkeleton&&Q.getSkeleton()}catch{}(!i||!i.tiers||!i.tiers.length)&&(i=zm(n,e)),i.baseHW=i.tiers[0].hw,Q.w=n,Q.h=e,Q.minD=t,Q.skel=i,Q.sc=sn(t/900,.72,1.22);let r=sn(t*.225,142,238)*(Q.isMobile?.88:1),a=r*.88;Q.gift={w:r,h:a,x:i.cx,y:Math.min(e-a*.95,i.bottomY-a*.44)},Q.roseR=sn(t*.166,88,176),Q.roseHoldX=i.cx,Q.roseHoldY=Math.max(i.topY+Q.roseR*.96,Q.roseR*.86+e*.03),Q.cloud={x:n*.5,y:Math.min(e*.93,i.bottomY+e*.095),R:n*.575,sq:Q.isMobile?.265:.205},Q.revealCx=i.cx,Q.revealCy=i.topY+(i.bottomY-i.topY)*.52,Q.feather=Math.max(150,t*.34),Q.maxR=Math.hypot(Math.max(Q.revealCx,n-Q.revealCx),Math.max(Q.revealCy,e-Q.revealCy))+Q.feather*.72,Q.treeRibbonPts=km(i),Km()}function Xu(n){if(Q||window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches)return;let e=!!(n&&n.isMobile),t=document.createElement("div");t.id="noel-intro",t.setAttribute("aria-hidden","true"),Object.assign(t.style,{position:"fixed",inset:"0",zIndex:"9999",cursor:"pointer",overflow:"hidden",background:"transparent"});let i=document.createElement("div");Object.assign(i.style,{position:"absolute",inset:"0",willChange:"mask-image, -webkit-mask-image"});let r=document.createElement("div");Object.assign(r.style,{position:"absolute",inset:"0",background:"radial-gradient(125% 95% at 50% 60%, #090812 0%, #04050d 54%, #02030a 100%)"});let a=document.createElement("canvas");Object.assign(a.style,{position:"absolute",inset:"0",width:"100%",height:"100%"}),i.appendChild(r),i.appendChild(a),t.appendChild(i),document.body.appendChild(t);let s=a.getContext("2d"),o=Math.min(window.devicePixelRatio||1,2),l=()=>{a.width=Math.max(1,Math.floor(window.innerWidth*o)),a.height=Math.max(1,Math.floor(window.innerHeight*o)),Q&&Wu()};Q={active:!0,start:performance.now(),stage:t,veil:i,dark:r,canvas:a,ctx:s,dpr:o,isMobile:e,getSkeleton:n&&n.getSkeleton||null,onFinish:n&&n.onFinish||null,onReveal:n&&n.onReveal||null,revealed:!1,revealK:0,holeR:0,feather:160,lastT:null,emitAcc:0,emitIdx:0,sNow:0,fallers:[],resize:l},Q.cloudTex=Lm(e),Q.galaxyTex=Pm(),Q.lightSprite=Rm(),Q.redBauble=zu("#ff6b5d","#a41622","#ffd4b2"),Q.goldBauble=zu("#ffe28a","#b7781e","#fff9dd"),Q.snowSprite=Cm(),Q.roseRows=Nm(e);let c=[],h=e?55:95;for(let p=0;p<h;p++){let u=Math.random()*it,f=1.04+Math.random()*.42;c.push({a:u,r:f,sz:Ct(.68,1.35),ph:Ct(0,it),sp:Ct(1.5,3.8),col:Math.random()<.58?[255,214,232]:Math.random()<.55?[255,240,224]:[255,208,164]})}Q.roseSparkles=c,Q.parts=Jm(),window.__NOEL_DEBUG__&&(window.__noelDebug=()=>({sk:Q.skel,roseHoldY:Q.roseHoldY,roseHoldX:Q.roseHoldX,roseR:Q.roseR,cloud:Q.cloud,gift:Q.gift,parts:Q.parts.length})),Q.bgStars=[];for(let p=0;p<90;p++)Q.bgStars.push({x:Math.random(),y:Math.random()*.86,r:Math.random()*1.2+.3,a:Math.random()*.34+.05,ph:Math.random()*it});l(),window.addEventListener("resize",l),t.addEventListener("pointerdown",()=>ju(),{once:!0}),dh()}function dh(){if(!Q||!Q.active)return;let n=Math.max(0,(performance.now()-Q.start)/1e3),e=Q.lastT==null?0:sn(n-Q.lastT,0,.05);Q.lastT=n;let{ctx:t,dpr:i,isMobile:r}=Q,a=window.innerWidth,s=window.innerHeight;(a!==Q.w||s!==Q.h)&&Wu();let o=Q.minD,l=Q.sc,c=Q.skel;if(t.setTransform(i,0,0,i,0,0),t.clearRect(0,0,a,s),n>=We.revealStart){if(!Q.revealed){Q.revealed=!0;try{Q.onReveal&&Q.onReveal()}catch{}}Q.revealK=dt(We.revealStart,We.revealEnd,n),Q.holeR=(Q.maxR+Q.feather*.45)*Math.pow(Q.revealK,1.12);let O=Math.max(0,Q.holeR-Q.feather*.32),X=Q.holeR+Q.feather,H="radial-gradient(circle at "+Q.revealCx.toFixed(1)+"px "+Q.revealCy.toFixed(1)+"px, rgba(0,0,0,0) "+O.toFixed(1)+"px, rgba(0,0,0,1) "+X.toFixed(1)+"px)";Q.veil.style.webkitMaskImage=H,Q.veil.style.maskImage=H}if(Q.revealK<1){t.save(),t.globalCompositeOperation="lighter";for(let O=0;O<Q.bgStars.length;O++){let X=Q.bgStars[O],H=X.x*a,q=X.y*s,ie=Er(H,q);ie<=.01||(t.globalAlpha=X.a*ie*(.65+.35*Math.sin(n*1.7+X.ph)),t.fillStyle="#a9c0dd",t.fillRect(H,q,X.r,X.r))}t.restore()}let h=Er(Math.max(0,c.cx-a*.5),s*.5)*1;Fm(t,n,a,s,r);let p=sn((n-We.climbStart)/(We.climbEnd-We.climbStart),0,1),u=n<We.climbStart?0:n>=We.climbEnd?1:Am(p);Q.sNow=u;let f=dt(We.bloomStart,We.bloomEnd,n),g=dt(.34,1,u),b=Math.max(g,dt(We.climbEnd-.1,We.bloomStart+.28,n)),m=dt(.3,.42,u)*(1-dt(We.roseOut,We.roseOut+.32,n)),y=hh(u,a,s),v=dt(We.climbEnd-.16,We.climbEnd+.24,n),M=Zn(y[0],Q.roseHoldX,v),T=Zn(y[1],Q.roseHoldY,v);Q.roseCurX=M,Q.roseCurY=T;let P=1,L=1-dt(1.6,2.42,n);if(L>.01&&(t.save(),t.globalCompositeOperation="lighter",t.globalAlpha=L,t.globalCompositeOperation="source-over",Im(t,n,Q.gift,l),t.restore()),n>We.roseOut-.34&&qm(t,n,1),m>.01){let O=(dt(.52,.86,u)*.52+f*.22)*(1-dt(We.roseOut,We.roseOut+.42,n)),X=Er(M,T);if(O>.01&&X>.01){let H=Q.roseR*(1.55+.95*f+.35*b);t.save(),t.globalCompositeOperation="lighter",t.translate(M,T),t.rotate(n*.14+.6),t.globalAlpha=O*X,t.drawImage(Q.galaxyTex,-H,-H,H*2,H*2),t.restore()}}if(n>=We.climbStart){let O=1-.86*dt(We.bloomStart,We.bloomStart+.32,n)*(1-dt(We.skelStart-.25,We.skelStart+.25,n)),X=1-dt(We.ribbonFillStart+.1,We.ribbonFillStart+.75,n),H=O*X*Er(c.cx,s*.5);jm(t,n,u,a,s,H);let q=(1-dt(.4,.64,u))*dt(We.flash-.08,We.flash+.12,n);if(q>.01&&(t.save(),t.globalCompositeOperation="lighter",Ym(t,y[0],y[1],n,q,l),t.restore()),n>=We.flash-.08&&n<=We.flashEnd){let ie=Math.sin(sn((n-We.flash)/.36,0,1)*Math.PI),k=Q.gift.y-Q.gift.h*.5;t.save(),t.globalCompositeOperation="lighter";let ee=t.createRadialGradient(Q.gift.x,k,0,Q.gift.x,k,Q.gift.w*1.45);ee.addColorStop(0,"rgba(255,255,255,"+.94*ie+")"),ee.addColorStop(.34,"rgba(255,206,232,"+.56*ie+")"),ee.addColorStop(1,"rgba(255,150,200,0)"),t.fillStyle=ee,t.beginPath(),t.arc(Q.gift.x,k,Q.gift.w*1.45,0,it),t.fill(),t.restore()}}if($m(e,n,a,s),m>.01){let O=Er(M,T),X=m*O;if(X>.01){let H=-.024+.032*Math.sin(n*.92-.5);t.save(),t.globalCompositeOperation="lighter";let q=.3+.7*sn(b,0,1),ie=Q.roseR*q*(.72+.42*f),k=Q.roseSparkles.length;for(let ee=0;ee<k;ee++){let ae=Q.roseSparkles[ee],_e=ae.a+H*.55,Ce=ae.r*ie,ue=M+Math.cos(_e)*Ce,le=T+Math.sin(_e)*Ce,me=.35+.65*Math.sin(n*ae.sp+ae.ph);if(me<=.05)continue;t.globalAlpha=sn(X*me*.42,0,1);let te=ae.sz*l*(.7+.5*me);t.fillStyle=Aa(ae.col),t.beginPath(),t.arc(ue,le,te*.48,0,it),t.fill()}t.restore(),Bm(t,M,T,Q.roseR,b,f,H,X)}}Vm(t,n,P),Wm(t,n,P),Qm(t,n),Zm(t,c.cx,c.topY,dt(We.fillEnd-.1,We.fillEnd+.54,n)*P,l),n>=We.total&&ju()}function ju(){if(!Q||!Q.active)return;Q.active=!1;try{Q.resize&&window.removeEventListener("resize",Q.resize)}catch{}let n=Q.stage;if(n){n.style.pointerEvents="none";try{n.remove()}catch{}}let e=Q.onFinish;if(Q.onFinish=null,Q.onReveal=null,e)try{e()}catch{}}var Zo={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var hi=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},t0=new ma(-1,1,1,-1,0,1),uh=class extends St{constructor(){super(),this.setAttribute("position",new $e([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new $e([0,2,0,0,2,0],2))}},n0=new uh,Ra=class{constructor(e){this._mesh=new st(n0,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,t0)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var Jo=class extends hi{constructor(e,t){super(),this.textureID=t!==void 0?t:"tDiffuse",e instanceof en?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Ta.clone(e.uniforms),this.material=new en({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this.fsQuad=new Ra(this.material)}render(e,t,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this.fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var ms=class extends hi{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,i){let r=e.getContext(),a=e.state;a.buffers.color.setMask(!1),a.buffers.depth.setMask(!1),a.buffers.color.setLocked(!0),a.buffers.depth.setLocked(!0);let s,o;this.inverse?(s=0,o=1):(s=1,o=0),a.buffers.stencil.setTest(!0),a.buffers.stencil.setOp(r.REPLACE,r.REPLACE,r.REPLACE),a.buffers.stencil.setFunc(r.ALWAYS,s,4294967295),a.buffers.stencil.setClear(o),a.buffers.stencil.setLocked(!0),e.setRenderTarget(i),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),a.buffers.color.setLocked(!1),a.buffers.depth.setLocked(!1),a.buffers.color.setMask(!0),a.buffers.depth.setMask(!0),a.buffers.stencil.setLocked(!1),a.buffers.stencil.setFunc(r.EQUAL,1,4294967295),a.buffers.stencil.setOp(r.KEEP,r.KEEP,r.KEEP),a.buffers.stencil.setLocked(!0)}},Ko=class extends hi{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var Qo=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let i=e.getSize(new Ee);this._width=i.width,this._height=i.height,t=new Rn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:ai}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Jo(Zo),this.copyPass.material.blending=gu,this.clock=new Sa}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());let t=this.renderer.getRenderTarget(),i=!1;for(let r=0,a=this.passes.length;r<a;r++){let s=this.passes[r];if(s.enabled!==!1){if(s.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(r),s.render(this.renderer,this.writeBuffer,this.readBuffer,e,i),s.needsSwap){if(i){let o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}ms!==void 0&&(s instanceof ms?i=!0:s instanceof Ko&&(i=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new Ee);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let i=this._width*this._pixelRatio,r=this._height*this._pixelRatio;this.renderTarget1.setSize(i,r),this.renderTarget2.setSize(i,r);for(let a=0;a<this.passes.length;a++)this.passes[a].setSize(i,r)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var $o=class extends hi{constructor(e,t,i=null,r=null,a=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=i,this.clearColor=r,this.clearAlpha=a,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new qe}render(e,t,i){let r=e.autoClear;e.autoClear=!1;let a,s;this.overrideMaterial!==null&&(s=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor)),this.clearAlpha!==null&&(a=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(a),this.overrideMaterial!==null&&(this.scene.overrideMaterial=s),e.autoClear=r}};var Yu={name:"LuminosityHighPassShader",shaderID:"luminosityHighPass",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new qe(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var Ca=class n extends hi{constructor(e,t,i,r){super(),this.strength=t!==void 0?t:1,this.radius=i,this.threshold=r,this.resolution=e!==void 0?new Ee(e.x,e.y):new Ee(256,256),this.clearColor=new qe(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let a=Math.round(this.resolution.x/2),s=Math.round(this.resolution.y/2);this.renderTargetBright=new Rn(a,s,{type:ai}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let p=0;p<this.nMips;p++){let u=new Rn(a,s,{type:ai});u.texture.name="UnrealBloomPass.h"+p,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);let f=new Rn(a,s,{type:ai});f.texture.name="UnrealBloomPass.v"+p,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),a=Math.round(a/2),s=Math.round(s/2)}let o=Yu;this.highPassUniforms=Ta.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=r,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new en({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let l=[3,5,7,9,11];a=Math.round(this.resolution.x/2),s=Math.round(this.resolution.y/2);for(let p=0;p<this.nMips;p++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(l[p])),this.separableBlurMaterials[p].uniforms.invSize.value=new Ee(1/a,1/s),a=Math.round(a/2),s=Math.round(s/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new D(1,1,1),new D(1,1,1),new D(1,1,1),new D(1,1,1),new D(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;let h=Zo;this.copyUniforms=Ta.clone(h.uniforms),this.blendMaterial=new en({uniforms:this.copyUniforms,vertexShader:h.vertexShader,fragmentShader:h.fragmentShader,blending:ft,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new qe,this.oldClearAlpha=1,this.basic=new Qt,this.fsQuad=new Ra(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(e,t){let i=Math.round(e/2),r=Math.round(t/2);this.renderTargetBright.setSize(i,r);for(let a=0;a<this.nMips;a++)this.renderTargetsHorizontal[a].setSize(i,r),this.renderTargetsVertical[a].setSize(i,r),this.separableBlurMaterials[a].uniforms.invSize.value=new Ee(1/i,1/r),i=Math.round(i/2),r=Math.round(r/2)}render(e,t,i,r,a){e.getClearColor(this._oldClearColor),this.oldClearAlpha=e.getClearAlpha();let s=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),a&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=i.texture,e.setRenderTarget(null),e.clear(),this.fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this.fsQuad.render(e);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=n.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this.fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=n.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this.fsQuad.render(e),o=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this.fsQuad.render(e),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,a&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(i),this.fsQuad.render(e)),e.setClearColor(this._oldClearColor,this.oldClearAlpha),e.autoClear=s}getSeperableBlurMaterial(e){let t=[];for(let i=0;i<e;i++)t.push(.39894*Math.exp(-.5*i*i/(e*e))/e);return new en({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new Ee(.5,.5)},direction:{value:new Ee(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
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
				}`})}getCompositeMaterial(e){return new en({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}};Ca.BlurDirectionX=new Ee(1,0);Ca.BlurDirectionY=new Ee(0,1);var el=class extends va{constructor(e=null){super();let t=new Gn;t.deleteAttribute("uv");let i=new Fi({side:Mn}),r=new Fi,a=5;e!==null&&e._useLegacyLights===!1&&(a=900);let s=new tr(16777215,a,28,2);s.position.set(.418,16.199,.3),this.add(s);let o=new st(t,i);o.position.set(-.757,13.219,.717),o.scale.set(31.713,28.305,28.591),this.add(o);let l=new st(t,r);l.position.set(-10.906,2.009,1.846),l.rotation.set(0,-.195,0),l.scale.set(2.328,7.905,4.651),this.add(l);let c=new st(t,r);c.position.set(-5.607,-.754,-.758),c.rotation.set(0,.994,0),c.scale.set(1.97,1.534,3.955),this.add(c);let h=new st(t,r);h.position.set(6.167,.857,7.803),h.rotation.set(0,.561,0),h.scale.set(3.927,6.285,3.687),this.add(h);let p=new st(t,r);p.position.set(-2.017,.018,6.124),p.rotation.set(0,.333,0),p.scale.set(2.002,4.566,2.064),this.add(p);let u=new st(t,r);u.position.set(2.291,-.756,-2.621),u.rotation.set(0,-.286,0),u.scale.set(1.546,1.552,1.496),this.add(u);let f=new st(t,r);f.position.set(-2.193,-.369,-5.547),f.rotation.set(0,.516,0),f.scale.set(3.875,3.487,2.986),this.add(f);let g=new st(t,Pa(50));g.position.set(-16.116,14.37,8.208),g.scale.set(.1,2.428,2.739),this.add(g);let b=new st(t,Pa(50));b.position.set(-16.109,18.021,-8.207),b.scale.set(.1,2.425,2.751),this.add(b);let m=new st(t,Pa(17));m.position.set(14.904,12.198,-1.832),m.scale.set(.15,4.265,6.331),this.add(m);let y=new st(t,Pa(43));y.position.set(-.462,8.89,14.52),y.scale.set(4.38,5.441,.088),this.add(y);let v=new st(t,Pa(20));v.position.set(3.235,11.486,-12.541),v.scale.set(2.5,2,.1),this.add(v);let M=new st(t,Pa(100));M.position.set(0,20,0),M.scale.set(1,.1,1),this.add(M)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function Pa(n){let e=new Qt;return e.color.setScalar(n),e}if(!window.__TREE_APP_BOOTED__){let c=function(){return i?Promise.resolve(null):new Promise(d=>{let x=indexedDB.open(t,1);x.onupgradeneeded=S=>{let E=S.target.result;E.objectStoreNames.contains("photos")||E.createObjectStore("photos",{keyPath:"id"}),E.objectStoreNames.contains("music")||E.createObjectStore("music",{keyPath:"id"})},x.onsuccess=S=>{l=S.target.result,d(l)},x.onerror=()=>d(null)})},h=function(d){if(!l)return null;let x=l.transaction("photos","readwrite"),S=Date.now()+Math.random().toString();return x.objectStore("photos").add({id:S,data:d}),S},p=function(){return i?Promise.resolve(i.photos||[]):l?new Promise(d=>{l.transaction("photos","readonly").objectStore("photos").getAll().onsuccess=x=>d(x.target.result)}):Promise.resolve([])},u=function(d){l&&l.transaction("photos","readwrite").objectStore("photos").delete(d)},f=function(){l&&l.transaction("photos","readwrite").objectStore("photos").clear()},g=function(d){if(!l)return;l.transaction("music","readwrite").objectStore("music").put({id:"bgm",data:d})},b=function(){return i&&i.music?Promise.resolve(m(i.music)):l?new Promise(d=>{l.transaction("music","readonly").objectStore("music").get("bgm").onsuccess=x=>d(x.target.result?x.target.result.data:null)}):Promise.resolve(null)},m=function(d){for(var x=d.split(","),S=x[0].match(/:(.*?);/)[1],E=atob(x[1]),I=E.length,_=new Uint8Array(I);I--;)_[I]=E.charCodeAt(I);return new Blob([_],{type:S})},ve=function(){document.body.classList.add("cyber-theme"),document.getElementById("slider-tree").max=nt?14e3:6e4,document.getElementById("slider-tree").value=r.particles.count,document.getElementById("slider-dust").value=r.particles.dustCount,document.getElementById("slider-snow-count").value=r.snow.count,document.getElementById("slider-snow-size").value=r.snow.sizeBase;let d=document.getElementById("input-line2");if(d.tagName==="INPUT"){let _=document.createElement("textarea");_.id="input-line2",_.className="input-glass",_.placeholder="第二行文字，可输入多行",_.setAttribute("oninput","updateTextConfig()"),d.replaceWith(_)}let x=document.getElementById("font-select");if(!x.querySelector('option[value="cyber"]')){let _=document.createElement("option");_.value="cyber",_.textContent="赛博浪漫",x.appendChild(_)}if(!document.getElementById("cyber-code")){let _=document.createElement("div");_.id="cyber-code",_.setAttribute("aria-hidden","true"),_.innerHTML='<div class="winter-brand">冬夜拾光</div><div class="winter-brand-sub">WINTER MEMORIES</div><div class="winter-brand-rule"></div><div class="winter-brand-caption">把回忆，藏进一树星光。</div>',document.getElementById("canvas-container").after(_)}let S=La();localStorage.getItem("v16_text_config")||(document.getElementById("display-line1").innerText=S.line1,document.getElementById("display-line2").innerText=S.line2),document.getElementById("toggle-ui-btn").textContent="⚙ 设置";let E=document.querySelector('button[onclick="triggerPhotoGrab()"]');E&&(E.textContent="放大照片 (X)");let I=document.querySelector("#mb-grab span");I&&(I.textContent="照片"),document.getElementById("dock-tree").addEventListener("click",()=>setMode("TREE")),document.getElementById("dock-scatter").addEventListener("click",()=>setMode("SCATTER")),document.getElementById("dock-heart").addEventListener("click",()=>setMode("HEART")),document.getElementById("dock-galaxy").addEventListener("click",()=>setMode("GALAXY")),document.getElementById("dock-photo").addEventListener("click",()=>focusNextPhoto()),document.getElementById("dock-settings").addEventListener("click",()=>toggleUI()),document.getElementById("photo-panel-manage").addEventListener("click",()=>openDeleteManager()),document.getElementById("photo-panel-input").addEventListener("change",_=>{nr(_.target.files),_.target.value=""}),nt||(a.uiVisible=!1,document.getElementById("left-sidebar").classList.add("panel-hidden"),document.querySelector(".bottom-left-panel").classList.add("panel-hidden"))},nr=function(d){Array.from(d||[]).forEach(x=>{if(!x.type.startsWith("image/"))return;let S=new FileReader;S.onload=E=>{let I=h(E.target.result);_t(E.target.result,I)},S.readAsDataURL(x)})},Dn=function(){let d=document.getElementById("photo-panel-list");if(!d)return;let x=L.filter(S=>S.type==="PHOTO");document.getElementById("photo-panel-count").textContent=x.length+" 张",d.innerHTML="",x.forEach((S,E)=>{let I=document.createElement("button");I.className="photo-list-button"+(a.focusTarget===S.mesh?" active":"");let _=document.createElement("img");_.alt="",_.src=S.source||S.roundTexture?.image?.toDataURL()||"";let U=document.createElement("span");U.textContent="回忆 "+String(E+1).padStart(2,"0"),I.append(_,U),I.addEventListener("click",()=>focusPhotoById(S.photoId)),d.appendChild(I)})},gs=function(){let d=document.getElementById("title-container"),x=!1,S=0,E=0,I=U=>{let w=d.getBoundingClientRect();x=!0,S=U.clientX-w.left,E=U.clientY-w.top,d.style.transform="none",d.style.right="auto",d.style.left=w.left+"px",d.style.top=w.top+"px"},_=U=>{if(!x)return;let w=window.innerWidth,N=window.innerHeight;d.style.left=Math.max(-30,Math.min(w-60,Math.round(U.clientX-S)))+"px",d.style.top=Math.max(0,Math.min(N-70,Math.round(U.clientY-E)))+"px"};d.addEventListener("pointerdown",U=>{try{d.setPointerCapture(U.pointerId)}catch{}I(U)}),d.addEventListener("pointermove",_),["pointerup","pointercancel","pointerleave"].forEach(U=>d.addEventListener(U,()=>{x=!1}))},La=function(){return{line1:"Merry Christmas",line2:nt?`TO: 特别的你
这个冬天希望你吃饱穿暖，
平平安安。
Merry Christmas。`:`TO: 特别的你

这个冬天希望你吃饱穿暖，
平平安安，
把回忆藏进这一树星光里。
Merry Christmas，冬夜快乐。`}},un=function(d,x,S){let E=tn.clamp((S-d)/(x-d),0,1);return E*E*(3-2*E)},wr=function(d){$.forEach(x=>{let S=x.userData.introKind==="core"?x.geometry.index?.count||x.geometry.attributes.position.count:x.userData.count;if(!S)return;let E=Math.floor(S*d);x.geometry.setDrawRange(0,x.userData.introKind==="core"?Math.floor(E/3)*3:E)})},vs=function(){window.matchMedia?.("(prefers-reduced-motion: reduce)").matches||(He.active=!0,He.start=performance.now(),He.tree=0,He.ribbon=0,He.heart=0,He.ground=0,He.dust=0,He.photos=0,He.codeTyped=-1,He.codeLines=Array.from(document.querySelectorAll("#cyber-code li")).map(d=>({element:d,html:d.innerHTML,text:d.textContent})),He.codeTotal=He.codeLines.reduce((d,x)=>d+x.text.length,0),He.line1=document.getElementById("display-line1").innerText,He.line2=document.getElementById("display-line2").innerText,He.line2Opacity=parseFloat(document.getElementById("display-line2").style.opacity)||1,document.getElementById("display-line1").textContent="",document.getElementById("display-line2").textContent="",wr(0))},Jn=function(){He.active&&(He.active=!1,He.tree=1,He.ribbon=1,He.heart=1,He.ground=1,He.dust=1,He.photos=1,He.codeLines.forEach(d=>{d.element.innerHTML=d.html}),document.getElementById("display-line1").innerText=He.line1,document.getElementById("display-line2").innerText=He.line2,document.getElementById("display-line2").style.opacity=He.line2Opacity,ne?.userData.lidGroup&&(ne.userData.lidGroup.position.y=0),ne?.userData.light&&(ne.userData.light.intensity=.6),wr(1))},ys=function(){if(!He.active)return;let d=(performance.now()-He.start)/1e3;if(d>=10){Jn();return}He.tree=un(2.2,7,d),He.ribbon=un(.6,3.8,d),He.heart=un(6.7,7.7,d),He.ground=un(2.6,4.4,d),He.dust=un(3.8,7.8,d),He.photos=un(4.8,6.5,d);let x=Math.floor(un(0,6.4,d)*He.codeTotal);if(x!==He.codeTyped){He.codeTyped=x;let S=x,E=-1;He.codeLines.forEach((_,U)=>{let w=Math.max(0,Math.min(_.text.length,S));_.element.textContent=_.text.slice(0,w),S-=w,w<_.text.length&&E<0&&(E=U)}),E<0&&(E=He.codeLines.length-1);let I=He.codeLines[E];if(I){let _=document.createElement("span");_.className="code-cursor",_.textContent=I.element.textContent,I.element.replaceChildren(_)}}document.getElementById("display-line1").textContent=He.line1.slice(0,Math.floor(un(7,8.7,d)*He.line1.length)),document.getElementById("display-line2").textContent=He.line2.slice(0,Math.floor(un(8.1,9.8,d)*He.line2.length)),ne?.userData.lidGroup&&(ne.userData.lidGroup.position.y=.65*un(.2,1.1,d)*(1-un(3.8,5.4,d))),ne?.userData.light&&(ne.userData.light.intensity=.6+4*un(.4,1.4,d)*(1-un(4.5,7,d))),wr(He.ribbon)},_s=function(){let d=window.innerWidth,x=window.innerHeight;if(!P||!v||!r||!r.particles)return null;P.updateMatrixWorld(!0),v.updateMatrixWorld(!0);let S=r.particles.treeHeight,E=r.particles.treeRadius,I=(N,V,z=0)=>{let B=new D(N,V,z).applyMatrix4(P.matrixWorld).project(v);return[(B.x*.5+.5)*d,(1-(B.y*.5+.5))*x]},_=[];for(let N=0;N<=8;N++){let V=N/8,z=-S/2+3.8+V*(S-4.5),B=4-V*1.1,se=E*Math.pow(1-V,.86)+.18,Z=z-B*.52,ce=I(0,Z),we=I(se*1.02,Z),Te=I(0,z);_.push({cy:ce[1],top:Te[1],hw:Math.abs(we[0]-ce[0]),t:V})}_.sort((N,V)=>V.cy-N.cy);let U=I(0,S/2+1.45,0),w=I(0,-S/2+3.8-4*.52,0);return{cx:I(0,0,0)[0],topY:U[1],bottomY:w[1],tiers:_,w:d,h:x}},xi=function(){let d=JSON.parse(localStorage.getItem("v16_text_config")),x=La(),S=d&&d.line1==="把回忆，"&&d.line2==="藏进一树星光。"&&(d.fontKey||"style1")==="style1"||d&&d.line1==="Merry Christmas"&&typeof d.line2=="string"&&(d.line2.includes("折成一棵粉色的树")||d.line2.includes("极光与星海")||d.line2.includes("发光的树"));d&&!S?(document.getElementById("input-line1").value=d.line1||"",document.getElementById("input-line2").value=d.line2||"",document.getElementById("font-select").value=d.fontKey||"cyber",document.getElementById("slider-fontsize").value=d.size||100,document.getElementById("color-picker").value=d.color||"#ffd5ea",ir(d.fontKey,d.line1,d.line2,d.size,d.color)):(S&&localStorage.removeItem("v16_text_config"),document.getElementById("input-line1").value=x.line1,document.getElementById("input-line2").value=x.line2,document.getElementById("font-select").value="cyber",document.getElementById("color-picker").value="#e8f3ff",ir("cyber",x.line1,x.line2,100,"#e8f3ff"))},ir=function(d,x,S,E,I){let _=o[d]||o.style1,U=document.getElementById("display-line1"),w=document.getElementById("display-line2"),N=document.getElementById("title-container"),V=Number(E)||100;if(N.classList.toggle("cyber-copy",d==="cyber"),U.innerText=x,w.innerText=S,U.style.color=I,w.style.color=I,U.style.textTransform=_.transform,w.style.textTransform=_.transform,d==="cyber"){N.style.fontFamily="'Great Vibes','Snell Roundhand',cursive",U.style.fontFamily="'Great Vibes','Snell Roundhand',cursive",w.style.fontFamily="'Ma Shan Zheng','STKaiti','KaiTi',cursive",U.style.fontSize=(nt?.37:.52)*V+"px",w.style.fontSize=(nt?.17:.185)*V+"px",U.style.letterSpacing="1px",w.style.letterSpacing=nt?"2px":"3px",U.style.lineHeight="1.15",w.style.lineHeight=nt?"1.55":"1.75",U.style.whiteSpace="nowrap",w.style.whiteSpace="pre-line",w.style.marginTop=nt?"8px":"20px",w.style.opacity=".88",U.style.textShadow="0 0 20px rgba(124,190,255,.34), 0 0 42px rgba(255,221,157,.12)",w.style.textShadow="0 0 12px rgba(138,199,255,.24), 0 1px 2px rgba(1,6,18,.85)";return}N.style.fontFamily=_.font,U.style.fontFamily="inherit",w.style.fontFamily="inherit",U.style.letterSpacing=_.spacing,w.style.letterSpacing=_.spacing,U.style.textShadow=_.shadow,w.style.textShadow=_.shadow,U.style.lineHeight="1.45",w.style.lineHeight="1.45",U.style.whiteSpace="nowrap",w.style.whiteSpace="pre-line",w.style.marginTop="2px",w.style.opacity="1";let z=nt?.34:.48;U.style.fontSize=z*V+"px",w.style.fontSize=z*V+"px"},Ms=function(){if(!(Ue||!K.src))try{Re||(Re=new(window.AudioContext||window.webkitAudioContext));let d=Re.createMediaElementSource(K);Ue=Re.createAnalyser(),Ue.fftSize=256,Ue.smoothingTimeConstant=.78,d.connect(Ue),Ue.connect(Re.destination),Ge=new Uint8Array(Ue.frequencyBinCount)}catch(d){console.warn("audio analyser unavailable",d),Ue=null}},Si=function(){Ms(),Re&&Re.state==="suspended"&&Re.resume()},Ei=function(d){document.getElementById("play-btn").innerText=d?"⏸":"⏯"},ln=function(){let d=document.getElementById("gesture-hint");if(!d)return;let S={TREE:"聚合 (圣诞树)",SCATTER:"散开 (星云)",HEART:"心愿 (爱心)",GALAXY:"星河 (漫游)",FOCUS:"放大照片"}[a.mode]||a.mode,E=typeof nt<"u"&&nt,I=window.__treeDebug&&window.__treeDebug.gestureState,_={TREE:"握拳",SCATTER:"张手",HEART:"比心🫰",GALAXY:"双手张开"},U={TREE:"圣诞树",SCATTER:"星云",HEART:"爱心",GALAXY:"星河"},w;if(a.gestureNotice&&performance.now()<a.gestureNoticeUntil)w=" · "+a.gestureNotice;else if(a.gestureLock){let z=I&&I.holdCandidate&&I.holdCandidate!==I.lockedMode&&I.holdMs>60?I.holdCandidate:null;if(z){let B=Math.min(99,Math.round(I.holdMs/Pt.switchHoldMs*100)),se=Math.max(0,(Pt.switchHoldMs-I.holdMs)/1e3);w=E?" · 🔒 保持"+_[z]+" "+B+"% → "+U[z]:" · 🔒 保持「"+_[z]+"」"+B+"%（再保持 "+se.toFixed(1)+" 秒 → "+U[z]+"）"}else{let B=a.mode==="GALAXY"?"，单手掌心✋朝向镜头，上下左右移动画面 · 双手左右开合缩放 · 单手捏合抓照片 · ☝ 食指左右滑换照片":a.mode==="SCATTER"?"，五指捏合缩小 / 五指张开放大":a.mode==="HEART"?"，移动手可移动爱心，五指捏合缩小 / 五指张开放大 / 滚轮或双手捏合缩放":"";w=E?a.mode==="GALAXY"?" · 🔒 星河 · 上下左右移动画面 / 捏合抓照片 / ☝ 换照片":a.mode==="SCATTER"?" · 🔒 星云 · 五指捏合缩小 / 张开放大":a.mode==="HEART"?" · 🔒 爱心 · 五指捏合缩小 / 张开放大":" · 🔒 已锁定 · 保持下一个手势约 1 秒可切换":" · 🔒 已锁定："+S+B+" / 保持另一个手势约 1 秒直接切换"}}else a.mode==="FOCUS"?w=E?" · ☝ 食指左右滑换照片":" · ☝ 食指左右滑：左滑下一张 / 右滑上一张 · 握拳或张手可离开相框":a.mode==="GALAXY"?w=E?" · 上下左右移动画面 / 捏合抓照片 / ☝ 换照片":" · 单手掌心✋朝镜头，上下左右移画面 / 单手捏合抓照片 / ☝ 食指左右滑换照片 / 双手左右开合缩放":a.mode==="SCATTER"?w=E?" · 五指捏合缩小 / 张开放大":" · 五指捏合缩小 / 五指张开放大":a.mode==="HEART"?w=E?" · 五指捏合缩小 / 张开放大 / 移动手移爱心":" · 五指捏合缩小 / 五指张开放大 / 移动手可移动爱心":w=E?" · 可做手势选择":" · 未锁定，可做手势选择";let N=typeof Es=="function"?Es():"",V="状态: "+S+w+N;d.innerText!==V&&(d.innerText=V)},bs=function(){let d=document.getElementById("canvas-container");y=new va;let x=document.createElement("canvas");x.width=768,x.height=768;let S=x.getContext("2d"),E=S.createRadialGradient(414,300,22,384,384,590);E.addColorStop(0,"#3d695e"),E.addColorStop(.28,"#335f55"),E.addColorStop(.55,"#2b5149"),E.addColorStop(.8,"#22413b"),E.addColorStop(1,"#17322e"),S.fillStyle=E,S.fillRect(0,0,768,768);let I=xe(17170);for(let U=0;U<8200;U++){let w=I()*768,N=I()*768,V=.012+I()*.024;S.fillStyle=I()<.54?`rgba(214,238,226,${V})`:`rgba(8,30,27,${V})`,S.fillRect(w,N,1+I()*1.6,1+I()*1.6)}let _=new Mr(x);_.colorSpace=Vt,y.background=_,y.fog=new Ro(1982779,.00125),v=new mn(42,window.innerWidth/window.innerHeight,.1,1e3),v.position.set(0,nt?1:2,nt?68:48),M=new rs({antialias:!nt,alpha:!1,powerPreference:"high-performance"}),M.setSize(window.innerWidth,window.innerHeight),M.setPixelRatio(Math.min(window.devicePixelRatio,nt?1.25:1.5)),M.toneMapping=ih,M.toneMappingExposure=1.06,d.appendChild(M.domElement),P=new Kt,P.position.set(0,nt?-2.2:2.35,0),y.add(P)},xs=function(){let d=new ga(M);y.environment=d.fromScene(new el,.04).texture},F=function(){y.add(new Go(16773338,.88));let d=new tr(16763257,2.2,26);d.position.set(0,4,7),P.add(d);let x=new fs(16770227,720);x.position.set(26,36,42),x.angle=.52,x.penumbra=.55,y.add(x);let S=new fs(10999237,380);S.position.set(-28,16,22),y.add(S);let E=new ko(16773595,.82);E.position.set(0,0,50),y.add(E)},de=function(){let d=new $o(y,v),x=new Ca(new Ee(window.innerWidth,window.innerHeight),1.5,.4,.85);x.threshold=.66,x.strength=nt?.46:.6,x.radius=.58,T=new Qo(M),T.addPass(d),T.addPass(x)},Me=function(){let d=(ut,fn=!1)=>{let nn=new Mr(ut);return nn.colorSpace=Vt,nn.needsUpdate=!0,fn&&(nn.wrapS=nn.wrapT=ns),nn},x=document.createElement("canvas");x.width=128,x.height=128;let S=x.getContext("2d");S.fillStyle="#ffffff",S.fillRect(0,0,128,128),S.fillStyle="#880000",S.beginPath();for(let ut=-128;ut<256;ut+=32)S.moveTo(ut,0),S.lineTo(ut+32,128),S.lineTo(ut+16,128),S.lineTo(ut-16,0);S.fill(),ae=d(x,!0),ae.repeat.set(3,3);let E=document.createElement("canvas");E.width=256,E.height=256;let I=E.getContext("2d"),_=I.createRadialGradient(128,128,0,128,128,128);_.addColorStop(0,"rgba(255,255,255,1)"),_.addColorStop(.15,"rgba(255,246,220,.68)"),_.addColorStop(.42,"rgba(255,205,125,.18)"),_.addColorStop(1,"rgba(255,177,82,0)"),I.fillStyle=_,I.fillRect(0,0,256,256),_e=d(E);let U=document.createElement("canvas");U.width=128,U.height=128;let w=U.getContext("2d"),N=w.createRadialGradient(64,64,0,64,64,64);N.addColorStop(0,"rgba(255,255,255,1)"),N.addColorStop(.12,"rgba(255,247,226,.95)"),N.addColorStop(.34,"rgba(255,216,140,.30)"),N.addColorStop(1,"rgba(255,188,94,0)"),w.fillStyle=N,w.fillRect(0,0,128,128),Ce=d(U);let V=(ut,fn,nn,Bn,Ai,Ri,Oa)=>{ut.beginPath();for(let Gi=0;Gi<10;Gi++){let Ur=-Math.PI/2+Gi*Math.PI/5,Dr=Gi%2===0?Bn:Ai,Ba=fn+Math.cos(Ur)*Dr,Fa=nn+Math.sin(Ur)*Dr;Gi===0?ut.moveTo(Ba,Fa):ut.lineTo(Ba,Fa)}ut.closePath(),ut.fillStyle=Ri,Oa&&(ut.strokeStyle=Oa,ut.lineWidth=Math.max(2,Bn*.045),ut.stroke()),ut.fill()},z=document.createElement("canvas");z.width=256,z.height=256;let B=z.getContext("2d");B.drawImage(E,32,32,192,192),B.save(),B.shadowColor="#ffd47c",B.shadowBlur=26,V(B,128,128,78,32,"#fff1bd","#ffd37a"),B.restore(),V(B,128,128,43,18,"#ffffff",null),ue=d(z);let se=document.createElement("canvas");se.width=512,se.height=512;let Z=se.getContext("2d"),ce=Z.createRadialGradient(256,256,0,256,256,256);ce.addColorStop(0,"rgba(255,249,224,.96)"),ce.addColorStop(.17,"rgba(255,214,120,.52)"),ce.addColorStop(.48,"rgba(255,170,60,.13)"),ce.addColorStop(1,"rgba(255,150,40,0)"),Z.fillStyle=ce,Z.fillRect(0,0,512,512),Z.save(),Z.shadowColor="#ffce5a",Z.shadowBlur=42;let we=Z.createRadialGradient(256,248,6,256,256,175);we.addColorStop(0,"#fffbe8"),we.addColorStop(.42,"#ffedaa"),we.addColorStop(.74,"#f4c348"),we.addColorStop(1,"#d3931d"),V(Z,256,256,176,61,we,"#ffe9a0"),Z.restore(),Z.save(),Z.shadowColor="#fff6d0",Z.shadowBlur=16,V(Z,256,256,92,34,"rgba(255,250,226,.92)",null),Z.restore(),me=d(se);let Te=document.createElement("canvas");Te.width=512,Te.height=128;let Ae=Te.getContext("2d"),Ie=Ae.createLinearGradient(0,0,512,0);Ie.addColorStop(0,"rgba(255,196,96,0)"),Ie.addColorStop(.28,"rgba(255,211,126,.14)"),Ie.addColorStop(.465,"rgba(255,239,197,.86)"),Ie.addColorStop(.5,"rgba(255,255,255,1)"),Ie.addColorStop(.535,"rgba(255,239,197,.86)"),Ie.addColorStop(.72,"rgba(255,211,126,.14)"),Ie.addColorStop(1,"rgba(255,196,96,0)"),Ae.fillStyle=Ie,Ae.fillRect(0,58,512,12);let ze=Ae.createLinearGradient(0,0,0,128);ze.addColorStop(0,"rgba(0,0,0,0)"),ze.addColorStop(.43,"rgba(0,0,0,.16)"),ze.addColorStop(.5,"rgba(0,0,0,1)"),ze.addColorStop(.57,"rgba(0,0,0,.16)"),ze.addColorStop(1,"rgba(0,0,0,0)"),Ae.globalCompositeOperation="destination-in",Ae.fillStyle=ze,Ae.fillRect(0,0,512,128),te=d(Te);let Qe=document.createElement("canvas");Qe.width=256,Qe.height=256;let Ne=Qe.getContext("2d"),je=(ut,fn,nn)=>{Ne.save(),Ne.translate(128,128),Ne.strokeStyle=ut,Ne.lineWidth=fn,Ne.lineCap="round",Ne.shadowColor="#cfe9df",Ne.shadowBlur=nn;for(let Bn=0;Bn<6;Bn++)Ne.save(),Ne.rotate(Bn*Math.PI/3),Ne.beginPath(),Ne.moveTo(0,-106),Ne.lineTo(0,106),Ne.moveTo(0,-68),Ne.lineTo(-22,-88),Ne.moveTo(0,-68),Ne.lineTo(22,-88),Ne.moveTo(0,-40),Ne.lineTo(-17,-56),Ne.moveTo(0,-40),Ne.lineTo(17,-56),Ne.stroke(),Ne.restore();Ne.restore()};je("#b9dfd1",12,16),je("#ffffff",6,8),Ne.fillStyle="#ffffff",Ne.beginPath(),Ne.arc(128,128,11,0,Math.PI*2),Ne.fill(),he=d(Qe);let Se=document.createElement("canvas");Se.width=256,Se.height=256;let Le=Se.getContext("2d");Le.save(),Le.shadowColor="#ffd77d",Le.shadowBlur=20;let ke=Le.createLinearGradient(66,75,190,210);ke.addColorStop(0,"#fff3bd"),ke.addColorStop(.38,"#e9b954"),ke.addColorStop(.72,"#c7892d"),ke.addColorStop(1,"#ffe29a"),Le.strokeStyle="#ffe4a0",Le.lineWidth=13,Le.beginPath(),Le.arc(128,66,21,Math.PI*1.02,Math.PI*1.98),Le.stroke(),Le.fillStyle=ke,Le.beginPath(),Le.moveTo(102,92),Le.bezierCurveTo(89,110,90,143,74,173),Le.quadraticCurveTo(60,185,52,185),Le.quadraticCurveTo(128,203,204,185),Le.quadraticCurveTo(196,185,182,173),Le.bezierCurveTo(166,143,167,110,154,92),Le.quadraticCurveTo(128,75,102,92),Le.closePath(),Le.fill(),Le.strokeStyle="rgba(255,244,197,.72)",Le.lineWidth=5,Le.beginPath(),Le.moveTo(88,170),Le.quadraticCurveTo(128,184,168,170),Le.stroke(),Le.restore(),Le.fillStyle="#f3bf5b",Le.beginPath(),Le.arc(128,199,13,0,Math.PI*2),Le.fill(),pe=d(Se);let ht=document.createElement("canvas");ht.width=256,ht.height=256;let Be=ht.getContext("2d");Be.save(),Be.shadowColor="rgba(255,228,176,.82)",Be.shadowBlur=20;let lt=Be.createLinearGradient(70,45,190,225);lt.addColorStop(0,"#fffdf5"),lt.addColorStop(.38,"#fff2d6"),lt.addColorStop(.72,"#e2c285"),lt.addColorStop(1,"#a9864e"),Be.fillStyle=lt,Be.beginPath(),Be.moveTo(128,26),Be.bezierCurveTo(154,70,198,112,193,164),Be.bezierCurveTo(188,214,159,232,128,232),Be.bezierCurveTo(97,232,68,214,63,164),Be.bezierCurveTo(58,112,102,70,128,26),Be.closePath(),Be.fill(),Be.restore(),Be.fillStyle="rgba(255,255,255,.48)",Be.beginPath(),Be.moveTo(128,43),Be.lineTo(151,112),Be.lineTo(128,194),Be.lineTo(108,112),Be.closePath(),Be.fill(),Be.fillStyle="rgba(255,255,255,.22)",Be.beginPath(),Be.moveTo(75,151),Be.lineTo(108,112),Be.lineTo(128,194),Be.lineTo(83,197),Be.closePath(),Be.fill(),Be.fillStyle="rgba(86,61,28,.16)",Be.beginPath(),Be.moveTo(181,151),Be.lineTo(151,112),Be.lineTo(128,194),Be.lineTo(173,197),Be.closePath(),Be.fill(),Be.strokeStyle="rgba(255,255,255,.78)",Be.lineWidth=5,Be.beginPath(),Be.moveTo(128,31),Be.bezierCurveTo(154,72,194,114,190,164),Be.stroke(),C=d(ht);let It=document.createElement("canvas");It.width=256,It.height=256;let Ye=It.getContext("2d");Ye.save(),Ye.shadowColor="rgba(255,255,255,.65)",Ye.shadowBlur=14;let Nt=Ye.createRadialGradient(102,92,10,128,132,102);Nt.addColorStop(0,"#ffffff"),Nt.addColorStop(.28,"#f2f2f2"),Nt.addColorStop(.62,"#b9b9b9"),Nt.addColorStop(1,"#6e6e6e"),Ye.fillStyle=Nt,Ye.beginPath(),Ye.arc(128,136,94,0,Math.PI*2),Ye.fill(),Ye.restore(),Ye.fillStyle="rgba(255,255,255,.85)",Ye.beginPath(),Ye.ellipse(98,98,26,16,-.6,0,Math.PI*2),Ye.fill(),Ye.fillStyle="rgba(255,255,255,.3)",Ye.beginPath(),Ye.ellipse(158,178,20,11,-.5,0,Math.PI*2),Ye.fill(),Ye.fillStyle="#d8d8d8",Ye.fillRect(116,30,24,16),Ye.strokeStyle="#a8a8a8",Ye.lineWidth=3,Ye.strokeRect(116,30,24,16),Ye.strokeStyle="#e8e8e8",Ye.lineWidth=5,Ye.beginPath(),Ye.arc(128,26,10,Math.PI,Math.PI*2),Ye.stroke(),R=d(It);let Ut=document.createElement("canvas");Ut.width=256,Ut.height=256;let Tt=Ut.getContext("2d");Tt.save(),Tt.translate(148,128),Tt.shadowColor="rgba(255,220,220,.55)",Tt.shadowBlur=10,Tt.strokeStyle="#fdfdfd",Tt.lineWidth=32,Tt.lineCap="round",Tt.beginPath(),Tt.moveTo(0,96),Tt.lineTo(0,-52),Tt.arc(-44,-52,44,0,Math.PI,!0),Tt.stroke(),Tt.strokeStyle="#d92b1f",Tt.lineWidth=32,Tt.setLineDash([24,20]),Tt.beginPath(),Tt.moveTo(0,96),Tt.lineTo(0,-52),Tt.arc(-44,-52,44,0,Math.PI,!0),Tt.stroke(),Tt.restore(),W=d(Ut);let tt=document.createElement("canvas");tt.width=128,tt.height=128;let Pe=tt.getContext("2d");Pe.fillStyle="#ffffff",Pe.strokeStyle="#b8b8b8",Pe.lineWidth=3,Pe.beginPath(),Pe.moveTo(64,58),Pe.bezierCurveTo(30,26,10,40,18,64),Pe.bezierCurveTo(22,82,44,84,64,62),Pe.closePath(),Pe.fill(),Pe.stroke(),Pe.beginPath(),Pe.moveTo(64,58),Pe.bezierCurveTo(98,26,118,40,110,64),Pe.bezierCurveTo(106,82,84,84,64,62),Pe.closePath(),Pe.fill(),Pe.stroke(),Pe.beginPath(),Pe.moveTo(58,66),Pe.lineTo(44,104),Pe.lineTo(56,100),Pe.lineTo(62,74),Pe.closePath(),Pe.fill(),Pe.stroke(),Pe.beginPath(),Pe.moveTo(70,66),Pe.lineTo(84,104),Pe.lineTo(72,100),Pe.lineTo(66,74),Pe.closePath(),Pe.fill(),Pe.stroke(),Pe.beginPath(),Pe.arc(64,60,10,0,Math.PI*2),Pe.fillStyle="#f4f4f4",Pe.fill(),Pe.stroke(),le=d(tt);let ot=document.createElement("canvas");ot.width=512,ot.height=256;let De=ot.getContext("2d");De.clearRect(0,0,512,256);let Ze=xe(17171);De.lineCap="round",De.lineJoin="round",De.strokeStyle="#263b2b",De.lineWidth=7,De.beginPath(),De.moveTo(7,130),De.bezierCurveTo(150,116,340,142,503,127),De.stroke(),De.strokeStyle="#61734a",De.lineWidth=2,De.beginPath(),De.moveTo(10,126),De.bezierCurveTo(154,112,340,137,500,123),De.stroke();let Dt=["#143b2d","#1c4c37","#255d42","#326f4d","#477f59","#628e63"];for(let ut=.03;ut<1;ut+=.032){let fn=20+ut*455,nn=130+Math.sin(ut*4.1)*12,Bn=(22+Math.pow(Math.sin(Math.PI*Math.min(1,ut*1.02)),.68)*88)*(.76+Ze()*.28);for(let Ai of[-1,1]){if(Ze()<.14)continue;let Ri=Bn*(.62+Ze()*.38),Oa=fn+Ri*(.36+Ze()*.24),Gi=nn+Ai*Ri*(.68+Ze()*.2);De.strokeStyle=Ze()<.5?"#314a31":"#4a5d39",De.lineWidth=2.1+Ze()*1.3,De.beginPath(),De.moveTo(fn,nn),De.quadraticCurveTo(fn+Ri*.24,nn+Ai*Ri*.35,Oa,Gi),De.stroke();for(let Ur=0;Ur<11;Ur++){let Dr=Ur/10,Ba=fn+(Oa-fn)*Dr,Fa=nn+(Gi-nn)*Dr+Ai*Math.sin(Dr*Math.PI)*5;for(let fl=0;fl<2;fl++){let Ih=(fl?.5:-.5)+(Ze()-.5)*.36,Uh=7+Ze()*15;De.strokeStyle=Dt[Math.min(Dt.length-1,Math.floor(Ze()*Dt.length))],De.globalAlpha=.72+Ze()*.25,De.lineWidth=1.1+Ze()*1.85,De.beginPath(),De.moveTo(Ba,Fa),De.lineTo(Ba+Math.cos(Ih)*Uh+(Ze()-.5)*3,Fa+Math.sin(Ih)*Uh+Ai*2.5),De.stroke()}}De.globalAlpha=1}}for(let ut=0;ut<720;ut++){let fn=10+Ze()*496,nn=Math.sin(Math.PI*Math.min(1,fn/512))*.68+.28,Bn=130+(Ze()-.5)*170*nn,Ai=-Math.PI*.5+(Ze()-.5)*2.75,Ri=10+Ze()*20;De.strokeStyle=Dt[Math.floor(Ze()*Dt.length)],De.globalAlpha=.42+Ze()*.42,De.lineWidth=1.2+Ze()*2.1,De.beginPath(),De.moveTo(fn,Bn),De.lineTo(fn+Math.cos(Ai)*Ri,Bn+Math.sin(Ai)*Ri),De.stroke()}De.globalAlpha=1,re=d(ot);let at=document.createElement("canvas");at.width=512,at.height=96;let Mt=at.getContext("2d"),Jt=Mt.createLinearGradient(0,0,0,96);Jt.addColorStop(0,"#d9ccb0"),Jt.addColorStop(.14,"#f7efdc"),Jt.addColorStop(.5,"#f3ead5"),Jt.addColorStop(.86,"#f7efdc"),Jt.addColorStop(1,"#d2c3a6"),Mt.fillStyle=Jt,Mt.fillRect(0,0,512,96);for(let ut=16;ut<82;ut+=5)Mt.fillStyle=ut%10===1?"rgba(255,255,255,.20)":"rgba(159,132,91,.10)",Mt.fillRect(0,ut,512,1);Mt.fillStyle="#b82e28",Mt.fillRect(0,0,512,13),Mt.fillRect(0,83,512,13),Mt.fillStyle="#8d1f1d",Mt.fillRect(0,0,512,3),Mt.fillRect(0,93,512,3),Mt.fillStyle="#d7aa58",Mt.fillRect(0,15,512,3),Mt.fillRect(0,78,512,3),Mt.fillStyle="rgba(255,255,255,.28)",Mt.fillRect(0,22,512,2);for(let ut=32;ut<512;ut+=64)Mt.fillStyle="rgba(115,89,56,.15)",Mt.fillRect(ut,20,1,56),Mt.fillStyle="rgba(255,255,255,.2)",Mt.fillRect(ut+2,20,1,56);G=d(at,!0)},xe=function(d){let x=d>>>0;return()=>(x=Math.imul(x,1664525)+1013904223>>>0,x/4294967296)},be=function(){return new en({transparent:!0,depthWrite:!1,blending:ft,side:li,toneMapped:!1,uniforms:{uTime:{value:0}},vertexShader:"varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}",fragmentShader:`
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
                    }`})},Fe=function({z:d,baseY:x,width:S,maxPeak:E,seed:I,bottomColor:_,midColor:U,topColor:w,opacity:N}){let V=xe(I),z=nt?88:148,B=S/(z-1),se=-S/2,Z=[];for(let tt of[-1,1])for(let Pe=0;Pe<6;Pe++){let ot=tt*S*(.075+V()*.39),De=Pe===0?1:Pe===1?.82:.36+V()*.34;Z.push({x:ot,h:E*De*(.76+V()*.25),w:E*(Pe<2?1.55+V()*.55:.88+V()*.5)})}Z.push({x:-S*.035,h:E*.23,w:E*1.25},{x:S*.07,h:E*.19,w:E*1.05});let ce=[];for(let tt=0;tt<z;tt++){let Pe=se+tt*B,ot=Math.abs(Pe)/(S*.5),De=E*(.065+.045*Math.min(1,ot));for(let Ze of Z){let Dt=Ze.h*Math.max(0,1-Math.abs(Pe-Ze.x)/Ze.w);Dt>De&&(De=Dt)}De*=.93+.055*Math.sin(Pe*1.17+I*.13)+.035*Math.sin(Pe*2.83+I*.07),De+=Math.abs(Math.sin(Pe*1.62+I))*E*.032*(.22+ot),tt%3===0&&(De*=1.04+V()*.055),ce.push(Math.max(E*.025,De))}let we=[0,.3,.62,.86,1],Te=[],Ae=[],Ie=[],ze=new qe,Qe=new qe(_),Ne=new qe(U),je=new qe(w);for(let tt=0;tt<z;tt++){let Pe=se+tt*B,ot=ce[tt],De=tn.clamp((ot/E-.18)/.58,0,1);for(let Ze=0;Ze<we.length;Ze++){let Dt=we[Ze],at=Ze===3?Math.sin(Pe*2.1+I)*.22:Math.sin(Pe*1.13+I*.7+Ze)*.1;Te.push(Pe+Math.sin(Pe*1.7+Ze)*.18,x+ot*Dt+at,d),Ze===0?ze.copy(Qe):Ze===1?ze.copy(Qe).lerp(Ne,.5):Ze===2?ze.copy(Ne).lerp(je,.18):ze.copy(Ne).lerp(je,.5+De*.38),ze.offsetHSL(0,0,(V()-.5)*.035),Ae.push(ze.r,ze.g,ze.b)}}for(let tt=0;tt<z-1;tt++)for(let Pe=0;Pe<we.length-1;Pe++){let ot=tt*5+Pe,De=(tt+1)*5+Pe,Ze=tt*5+Pe+1,Dt=(tt+1)*5+Pe+1;(tt+Pe)%2===0?Ie.push(ot,De,Ze,De,Dt,Ze):Ie.push(ot,De,Dt,ot,Dt,Ze)}let Se=new St;Se.setAttribute("position",new $e(Te,3)),Se.setAttribute("color",new $e(Ae,3)),Se.setIndex(Ie);let Le=Se.toNonIndexed();Se.dispose();let ke=Le.attributes.color;for(let tt=0;tt<ke.count;tt+=3){let Pe=.85+V()*.22;for(let ot=0;ot<3;ot++){let De=(tt+ot)*3;ke.array[De]*=Pe,ke.array[De+1]*=Pe,ke.array[De+2]*=Math.min(1.25,Pe*1.04)}}ke.needsUpdate=!0;let ht=new st(Le,new Qt({vertexColors:!0,transparent:N<1,opacity:N,depthWrite:!0,toneMapped:!1,fog:!1,side:li})),Be=new Kt;Be.add(ht);let lt=nt?90:210,It=new Float32Array(lt*3),Ye=new Float32Array(lt*3),Nt=new qe;for(let tt=0;tt<lt;tt++){let Pe=Math.floor(V()*(z-1)),ot=.28+V()*.72,De=ce[Pe]*ot,Ze=se+Pe*B+(V()-.5)*B;It[tt*3]=Ze,It[tt*3+1]=x+De+.25,It[tt*3+2]=d+.55+V()*.3,Nt.set(V()<.34?15398143:10274047).multiplyScalar(.58+V()*.34),Ye[tt*3]=Nt.r,Ye[tt*3+1]=Nt.g,Ye[tt*3+2]=Nt.b}let Ut=new St;Ut.setAttribute("position",new xt(It,3)),Ut.setAttribute("color",new xt(Ye,3));let Tt=new Vn(Ut,new Un({map:Ce,size:.6,vertexColors:!0,transparent:!0,opacity:.34,blending:ft,depthWrite:!1,sizeAttenuation:!0,toneMapped:!1,fog:!1}));return Be.add(Tt),Be},et=function(){return new en({depthWrite:!0,toneMapped:!1,side:li,uniforms:{uTime:{value:0},uRippleA:{value:new Ot(0,0,9,0)},uRippleB:{value:new Ot(0,0,9,0)}},vertexShader:"varying vec3 vWorld;void main(){vec4 world=modelMatrix*vec4(position,1.0);vWorld=world.xyz;gl_Position=projectionMatrix*viewMatrix*world;}",fragmentShader:`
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
                    }`})},rt=function(){let d=new Kt;d.name="ReferenceWinterScene",y.add(d);let x=nt?-16:-13.65,S=be(),E=new st(new Yn(nt?270:235,96),S);E.position.set(0,nt?26:25,-121),E.renderOrder=-8,d.add(E);let I=nt?720:1750,_=new Float32Array(I*3),U=new Float32Array(I*3),w=new qe,N=xe(771877);for(let je=0;je<I;je++){_[je*3]=(N()-.5)*240,_[je*3+1]=x+12+Math.pow(N(),.72)*78,_[je*3+2]=-112+N()*4;let Se=N();w.set(Se<.5?14477823:Se<.78?16777215:Se<.92?10469618:16770736),w.multiplyScalar(.42+N()*.55),U[je*3]=w.r,U[je*3+1]=w.g,U[je*3+2]=w.b}let V=new St;V.setAttribute("position",new xt(_,3)),V.setAttribute("color",new xt(U,3));let z=new Vn(V,new Un({map:Ce,size:nt?.95:1.18,vertexColors:!0,transparent:!0,opacity:.92,blending:ft,depthWrite:!1,sizeAttenuation:!0,toneMapped:!1,fog:!1}));z.renderOrder=-7,d.add(z);let B=Fe({z:-126,baseY:x,width:340,maxPeak:23,seed:337,bottomColor:661300,midColor:1255500,topColor:4022166,opacity:.46});d.add(B);let se=Fe({z:-109,baseY:x,width:305,maxPeak:26,seed:4207,bottomColor:595248,midColor:1190484,topColor:6984396,opacity:.92});d.add(se);let Z=Fe({z:-89,baseY:x,width:255,maxPeak:19.5,seed:9913,bottomColor:462886,midColor:926018,topColor:4878248,opacity:1});d.add(Z);let ce=new Yt(new Xt({map:_e,color:3102096,transparent:!0,opacity:.22,blending:ft,depthWrite:!1,depthTest:!0,toneMapped:!1,fog:!1}));ce.scale.set(300,7,1),ce.position.set(0,x+3.2,-104),ce.renderOrder=-5,d.add(ce);let we=et(),Te=new st(new Yn(320,210),we);Te.rotation.x=-Math.PI/2,Te.position.set(0,x,-35),Te.renderOrder=-2,d.add(Te);let Ae=new Yt(new Xt({map:_e,color:4157365,transparent:!0,opacity:.34,blending:ft,depthWrite:!1,depthTest:!0,toneMapped:!1,fog:!1}));Ae.scale.set(190,8,1),Ae.position.set(0,x+2.2,-112),d.add(Ae);let Ie=new Kt;Ie.visible=!1,d.add(Ie);let ze=new Yt(new Xt({map:_e,color:7913471,transparent:!0,opacity:.6,blending:ft,depthWrite:!1,depthTest:!1,toneMapped:!1,fog:!1}));ze.scale.set(10,10,1),Ie.add(ze);let Qe=new Yt(new Xt({map:me,color:16777215,transparent:!0,opacity:1,blending:ft,depthWrite:!1,depthTest:!1,toneMapped:!1,fog:!1}));Qe.scale.set(4.2,4.2,1),Qe.renderOrder=4,Ie.add(Qe);let Ne=[];for(let je=0;je<8;je++){let Se=new Yt(new Xt({map:je<2?ue:_e,color:je<2?16770222:8043007,transparent:!0,opacity:0,blending:ft,depthWrite:!1,depthTest:!1,toneMapped:!1,fog:!1}));Se.renderOrder=3,Ie.add(Se),Ne.push(Se)}return{group:d,baseY:x,auroraMaterial:S,lakeMaterial:we,fallingStar:Ie,fallStarCore:Qe,fallStarGlow:ze,fallTrail:Ne,rippleA:we.uniforms.uRippleA.value,rippleB:we.uniforms.uRippleB.value,lastImpactCycle:-1}},gt=function(d,x){let S=ye;if(!S)return;S.auroraMaterial.uniforms.uTime.value=d,S.lakeMaterial.uniforms.uTime.value=d,S.rippleA.z<6.5&&(S.rippleA.z+=x),S.rippleB.z<6.5&&(S.rippleB.z+=x);let E=14,I=(d-.8)/E,_=Math.floor(I),U=I-_,w=.15,N=3.65,V=_>=0&&U>=w&&U<=N+.08;if(S.fallingStar.visible=V,V){let z=tn.clamp((U-w)/(N-w),0,1),B=Math.pow(z,1.55),se=_%2===0?-1:1,Z=se*2.8,ce=S.baseY+43,we=-76,Te=se*(nt?10.5:14),Ae=S.baseY+.25,Ie=-22,ze=(je,Se,Le)=>{let ke=Math.pow(Se,1.55);je.position.set(tn.lerp(Z,Te,ke),tn.lerp(ce,Ae,ke*ke),tn.lerp(we,Ie,ke));let ht=Math.sin(Math.min(1,Se*1.15)*Math.PI);je.visible=je===S.fallStarCore||je===S.fallStarGlow?je!==S.fallStarGlow||Se<.99:Se>.015},Qe=B;S.fallStarCore.position.set(tn.lerp(Z,Te,Qe),tn.lerp(ce,Ae,Qe*Qe),tn.lerp(we,Ie,Qe)),S.fallStarGlow.position.copy(S.fallStarCore.position);let Ne=tn.smoothstep(z,.76,1);S.fallStarCore.scale.setScalar(4.2*(1-.34*z)),S.fallStarCore.material.opacity=1-Ne*.65,S.fallStarGlow.scale.setScalar(10-2.5*z),S.fallStarGlow.material.opacity=.6*(1-Ne*.5),S.fallTrail.forEach((je,Se)=>{let Le=Math.max(0,B-Se*.028);ze(je,Le,Se);let ke=Math.pow(Le,1.55);je.position.set(tn.lerp(Z,Te,ke),tn.lerp(ce,Ae,ke*ke),tn.lerp(we,Ie,ke)),je.scale.setScalar((Se<2?2.2:4.2)-Se*.38),je.material.opacity=Math.max(0,.55-Se*.062)*(1-Ne*.55)})}if(_>=0&&U>=N&&S.lastImpactCycle!==_){S.lastImpactCycle=_;let z=_%2===0?-1:1,B=z*(nt?10.5:14),se=-22;_%2===0?S.rippleA.set(B,se,0,1):S.rippleB.set(B,se,0,1)}},vt=function(){let d=new Kt;d.name="WinterMemoriesBackground",y.add(d);let x=xe(20261222),S=[],E=[],I=(Z,ce,we,Te,Ae,Ie,ze)=>{let Qe=new Yt(new Xt({map:_e,color:Z,transparent:!0,opacity:Te,blending:ft,depthWrite:!1,depthTest:!0,toneMapped:!1,fog:!1}));Qe.scale.set(ce,we,1),Qe.position.set(Ae,Ie,ze),Qe.renderOrder=-7,d.add(Qe)};I(16762485,34,9,.24,0,-10.8,-22),I(15266527,20,8,.12,0,2,-58),I(16767128,14,5,.16,-14,-7,-28),I(16767128,12,4.5,.14,15,-6.5,-27);let _=nt?34:82;for(let Z=0;Z<_;Z++){let ce=x(),we=ce<.62,Te=ce>=.62&&ce<.83,Ae=ce>=.83&&ce<.94,Ie=we?x()<.48?16758878:16765057:Te?16772294:Ae?13625565:16777215,ze=new Yt(new Xt({map:_e,color:Ie,transparent:!0,opacity:.05+x()*.12,blending:ft,depthWrite:!1,depthTest:!0,toneMapped:!1,fog:!1})),Qe=(x()-.5)*82,Ne=-16+x()*46,je=-68+x()*46,Se=1.1+Math.pow(x(),2.25)*6.4;ze.position.set(Qe,Ne,je),ze.scale.set(Se,Se,1),ze.renderOrder=-6,d.add(ze),S.push({sprite:ze,baseX:Qe,baseY:Ne,baseOpacity:ze.material.opacity,phase:x()*Math.PI*2,speed:.11+x()*.22,drift:.3+x()*.9,rise:.05+x()*.12})}let U=nt?70:220,w=new Float32Array(U*3),N=new Float32Array(U*3),V=new qe;for(let Z=0;Z<U;Z++){w[Z*3]=(x()-.5)*118,w[Z*3+1]=-16+x()*48,w[Z*3+2]=-76+x()*55;let ce=x();V.set(ce<.38?16777215:ce<.68?16772552:ce<.86?13757151:16761975).multiplyScalar(.58+x()*.38),N[Z*3]=V.r,N[Z*3+1]=V.g,N[Z*3+2]=V.b}let z=new St;z.setAttribute("position",new xt(w,3)),z.setAttribute("color",new xt(N,3));let B=new Vn(z,new Un({map:Ce,size:.86,vertexColors:!0,transparent:!0,opacity:.6,blending:ft,depthWrite:!1,sizeAttenuation:!0,toneMapped:!1,fog:!1}));B.renderOrder=-6,d.add(B);let se=nt?20:58;for(let Z=0;Z<se;Z++){let ce=x()<.18,we=ce?.72+x()*.52:.26+x()*.56,Te=new Yt(new Xt({map:he,color:x()<.24?14216932:16777215,transparent:!0,opacity:ce?.25+x()*.24:.18+x()*.3,blending:Ea,depthWrite:!1,depthTest:!0,toneMapped:!1,fog:!1})),Ae=(x()-.5)*92,Ie=-16+x()*44,ze=-56+x()*45;Te.position.set(Ae,Ie,ze),Te.scale.set(we,we,1),Te.material.rotation=(x()-.5)*.9,Te.renderOrder=-5,d.add(Te),E.push({sprite:Te,baseX:Ae,phase:x()*Math.PI*2,vy:.45+x()*1.05,sway:.22+x()*.65,rot:(x()-.5)*.25,baseOpacity:Te.material.opacity})}ye={group:d,bokeh:S,snowflakes:E,dots:B}},Et=function(d,x){let S=ye;!S||!S.bokeh||(S.bokeh.forEach((E,I)=>{E.sprite.position.x=E.baseX+Math.sin(d*E.speed+E.phase)*E.drift,E.sprite.position.y=E.baseY+Math.sin(d*E.speed*.63+E.phase*1.7)*.42+E.rise*((d*.12+I*.37)%1-.5),E.sprite.material.opacity=E.baseOpacity*(.72+.28*Math.sin(d*(.7+E.speed)+E.phase*2.1))}),S.snowflakes.forEach(E=>{E.sprite.position.y-=E.vy*x,E.sprite.position.x=E.baseX+Math.sin(d*.48+E.phase)*E.sway,E.sprite.material.rotation+=E.rot*x,E.sprite.material.opacity=E.baseOpacity*(.82+.18*Math.sin(d*.8+E.phase)),E.sprite.position.y<-18&&(E.sprite.position.y=29+E.phase*.08)}))},yt=function(){if(X&&(y.remove(X),X.geometry.dispose(),X.material.dispose(),X=null,q=[]),r.snow.count<=0)return;let d=new us(r.snow.sizeBase,0),x=new Qt({color:14216703,transparent:!0,opacity:.72,blending:ft,depthWrite:!1,toneMapped:!1});X=new as(d,x,r.snow.count),X.instanceMatrix.setUsage(ci);for(let S=0;S<r.snow.count;S++){H.position.set((Math.random()-.5)*r.snow.range,Math.random()*r.snow.range,(Math.random()-.5)*r.snow.range),H.rotation.set(Math.random()*Math.PI,Math.random()*Math.PI,Math.random()*Math.PI);let E=.5+Math.random()*r.snow.sizeVar;H.scale.set(E,E,E),H.updateMatrix(),X.setMatrixAt(S,H.matrix),q.push({vy:Math.random()*.5+.8,rx:(Math.random()-.5)*2,ry:(Math.random()-.5)*2,rz:(Math.random()-.5)*2})}y.add(X)},Pn=function(d,x){let S=new Yn(1,1),E=new Qt({map:Ce,transparent:!0,opacity:x?.58:.76,depthWrite:!1,blending:ft,side:li,toneMapped:!1}),I=new as(S,E,d);I.instanceMatrix.setUsage(ci),I.frustumCulled=!1;let _={mesh:I,particles:[],isDust:x,baseOpacity:E.opacity};Y.push(_),P.add(I);let U=new qe;for(let w=0;w<d;w++){let N=new jt,V=new zt(N,x?"DUST":"SPARK",x);V.batch=_,V.instanceIndex=w;let z=x?.024+Math.random()*.065:V.isRim?.065+Math.random()*.095:Math.random()<.19?.2+Math.random()*.13:.1+Math.random()*.11;N.scale.setScalar(z),V.baseScale=z,N.position.copy(x?V.posScatter:V.posTree),N.quaternion.copy(v.quaternion),N.updateMatrix(),I.setMatrixAt(w,N.matrix);let B=Math.random();x?U.set(B<.36?16770489:B<.61?14151395:B<.85?16777215:16762746):V.isRim?U.set(B<.3?16765820:B<.52?16770989:B<.72?16759904:B<.89?16774358:16751697):U.set(B<.17?1523503:B<.35?2119228:B<.53?2844743:B<.69?3700561:B<.82?4950364:B<.9?6919787:B<.96?14728310:16767377),U.multiplyScalar(x?.78:V.isRim?1.08:1),I.setColorAt(w,U),_.particles.push(V),L.push(V)}I.instanceMatrix.needsUpdate=!0,I.instanceColor&&(I.instanceColor.needsUpdate=!0)},ui=function(){let d=r.particles.treeHeight,x=r.particles.treeRadius;[{phase:.45,turns:8.7,scale:.92,width:.055,core:14084351,coreOpacity:.55,dust:3400,size:.44,wave:.025,colors:[16777215,14084607,16774360]},{phase:2.5,turns:7.25,scale:.82,width:.04,core:16769704,coreOpacity:.48,dust:2200,size:.4,wave:.085,colors:[16773839,16777215,16766352]},{phase:4.38,turns:6.05,scale:.72,width:.03,core:10470655,coreOpacity:.42,dust:1900,size:.4,wave:.13,colors:[14281727,16777215,12178687]}].forEach((B,se)=>{let Z=[];for(let ke=0;ke<=280;ke++){let ht=ke/280,Be=ht*Math.PI*2*B.turns+B.phase,lt=Math.max(.1,x*Math.pow(1-ht,.87)*B.scale);Z.push(new D(Math.cos(Be)*lt,-d/2+.62+ht*(d-1.08)+Math.sin(Be*1.9+B.phase)*B.wave,Math.sin(Be)*lt))}let ce=new br(Z),we=new Qt({color:B.core,transparent:!0,opacity:B.coreOpacity,blending:ft,depthWrite:!1,toneMapped:!1,fog:!1}),Te=new st(new Ma(ce,380,B.width,6,!1),we);Te.userData.baseOpacity=B.coreOpacity,Te.userData.introKind="core",P.add(Te),$.push(Te);let Ae=nt?Math.floor(B.dust*.42):B.dust,Ie=new Float32Array(Ae*3),ze=new Float32Array(Ae*3),Qe=new qe,Ne=new D;for(let ke=0;ke<Ae;ke++){let ht=ke/(Ae-1);ce.getPoint(tn.clamp(ht+(Math.random()-.5)*.002,0,1),Ne);let Be=se===0?.13:.1;Ne.x+=(Math.random()-.5)*Be,Ne.y+=(Math.random()-.5)*Be*.8,Ne.z+=(Math.random()-.5)*Be,Ie.set([Ne.x,Ne.y,Ne.z],ke*3);let lt=Math.random();Qe.set(B.colors[lt<.52?0:lt<.84?1:2]).multiplyScalar(lt<.84?1.08:1.2),ze.set([Qe.r,Qe.g,Qe.b],ke*3)}let je=new St;je.setAttribute("position",new xt(Ie,3)),je.setAttribute("color",new xt(ze,3));let Se=new Un({map:Ce,size:B.size,vertexColors:!0,transparent:!0,opacity:.7,blending:ft,depthWrite:!1,sizeAttenuation:!0,toneMapped:!1,fog:!1}),Le=new Vn(je,Se);Le.userData.baseOpacity=.7,Le.userData.introKind="dust",Le.userData.count=Ae,P.add(Le),$.push(Le)}),oe=new Kt,oe.position.set(0,d/2+1.45,0);let E=(B,se,Z,ce,we,Te=0,Ae=0)=>{let Ie=new Yt(new Xt({map:B,color:se,transparent:!0,opacity:we,blending:ft,depthWrite:!1,depthTest:!1,toneMapped:!1,fog:!1,rotation:Te}));return Ie.scale.set(Z,ce,1),Ie.position.z=Ae,Ie.renderOrder=9,oe.add(Ie),Ie},I=E(_e,10471679,11.5,11.5,.66,0,-.15),_=E(me,16777215,5.3,5.3,1,0,.12),U=E(te,15004415,34,6.8,.98,0,.18);E(te,13033727,21,4.6,.88,Math.PI/2,.16),E(te,11128063,13,3.4,.46,.72,.1),E(te,11128063,12,3.2,.4,-.72,.1),oe.userData={halo:I,star:_,flareH:U};let w=new tr(13624319,3.1,12);oe.add(w),P.add(oe);let N=xe(17120),V=[8378111,16747716,10466559,16765578];for(let B=1;B<=8;B++){let se=B/8,Z=-d/2+3.8+se*(d-4.5),ce=4-se*1.1,we=x*Math.pow(1-se,.86)+.18,Te=B>=7?6:B>=4?8:9,Ae=B*.73;for(let Ie=0;Ie<Te;Ie++){let ze=Ie/Te*Math.PI*2+Ae+(N()-.5)*.32,Qe=.88+.11*Math.sin(ze*6+B*1.7)+.065*Math.sin(ze*11-se),Ne=we*Qe*.95+.2,je=Z-ce*(.55+.11*Math.sin(ze*3+B)),Se=N(),Le,ke=16777215,ht,Be=.97,lt=!1;Se<.3?(Le=pe,ht=1.42):Se<.56?(Le=he,ke=15923455,ht=1.78,Be=.96):Se<.78?(Le=ue,ke=16769696,ht=1.26,Be=.98,lt=!0):Se<.94?(Le=C,ke=V[Math.floor(N()*V.length)],ht=1.2,Be=.96):(Le=ue,ke=16777215,ht=.72,Be=.9,lt=!0),ht*=.9+N()*.24;let It=new Xt({map:Le,color:ke,transparent:!0,opacity:Be,blending:lt?ft:Ea,depthWrite:!1,depthTest:!0,toneMapped:!1,fog:!1,rotation:(N()-.5)*.22}),Ye=new Yt(It);Ye.position.set(Math.cos(ze)*Ne,je,Math.sin(ze)*Ne),Ye.scale.set(ht,ht,1),Ye.renderOrder=3,Ye.userData={baseOpacity:Be,baseY:je,phase:N()*Math.PI*2,baseRotation:It.rotation,spin:(N()-.5)*.08},P.add(Ye),ge.push(Ye)}}let z=nt?7:11;for(let B=0;B<z;B++){let se=[16777215,12574975,16770216][B%3],Z=new Yt(new Xt({map:ue,color:se,transparent:!0,opacity:.9,blending:ft,depthWrite:!1,toneMapped:!1,fog:!1})),ce=(B+.5)/z;Z.userData={radius:(x*Math.pow(1-ce,.86)+.18)*(1.14+Math.random()*.3),height:-d/2+3.4+ce*(d-4.2),speed:(.3+Math.random()*.32)*(B%2?1:-1),phase:Math.random()*Math.PI*2,baseScale:.55+Math.random()*.4,tw:Math.random()*Math.PI*2},Z.renderOrder=4,P.add(Z),A.push(Z)}createGiftAndGround(d)},zi=function(d){let x=-d/2-1.3;for(let[V,z,B,se]of[[3.6,.045,.34,12574975],[5.5,.055,.24,16769704],[7.8,.055,.16,9419007],[10.6,.05,.09,7312345]]){let Z=new Qt({color:se,transparent:!0,opacity:B,blending:ft,depthWrite:!1,side:li,toneMapped:!1,fog:!1}),ce=new st(new _a(V,V+z,128),Z);ce.rotation.x=-Math.PI/2,ce.position.y=x,ce.userData.baseOpacity=B,P.add(ce),fe.push(ce)}let S=(V,z,B,se,Z,ce,we)=>{let Te=new Yt(new Xt({map:_e,color:V,transparent:!0,opacity:se,blending:ft,depthWrite:!1,toneMapped:!1,fog:!1}));Te.scale.set(z,B,1),Te.position.set(Z,ce,we),Te.userData.baseOpacity=se,P.add(Te),fe.push(Te)};S(9419007,21,3.2,.32,0,x+.12,-.5),S(16769704,9,1.35,.26,.4,x+.18,.4);let E=nt?560:1650,I=new Float32Array(E*3),_=new Float32Array(E*3),U=new qe;for(let V=0;V<E;V++){let z=V%5,B=1.6+Math.pow(Math.random(),.72)*14.5,se=z/5*Math.PI*2+B*.57+(Math.random()-.5)*.62;I[V*3]=Math.cos(se)*B,I[V*3+1]=x+(Math.random()-.5)*.34+Math.sin(B*1.4)*.12,I[V*3+2]=Math.sin(se)*B;let Z=Math.random();U.set(Z<.48?11128063:Z<.74?16777215:Z<.9?16770216:16764805).multiplyScalar(.82+Math.random()*.36),_[V*3]=U.r,_[V*3+1]=U.g,_[V*3+2]=U.b}let w=new St;w.setAttribute("position",new xt(I,3)),w.setAttribute("color",new xt(_,3));let N=new Vn(w,new Un({map:Ce,size:.46,vertexColors:!0,transparent:!0,opacity:.8,blending:ft,depthWrite:!1,sizeAttenuation:!0,toneMapped:!1,fog:!1}));N.userData.baseOpacity=.8,N.userData.spin=.15,P.add(N),fe.push(N),ne=null},Ht=function(){let d=r.particles.treeHeight,x=r.particles.treeRadius,S=new Qt({map:re,color:9739917,transparent:!0,alphaTest:.12,side:li,depthWrite:!0,toneMapped:!1,fog:!1}),E=xe(17177);for(let Se=0;Se<=8;Se++){let Le=Se/8,ke=-d/2+3.8+Le*(d-4.5),ht=4-Le*1.1,Be=x*Math.pow(1-Le,.86)+.18,lt=Se===8?10:Se<2?18:16;for(let It=0;It<lt;It++){let Ye=It/lt*Math.PI*2+Se*.57+(E()-.5)*.22,Nt=.86+.12*Math.sin(Ye*6+Se*1.7)+.06*Math.sin(Ye*11-Le),Ut=Be*Nt*(.92+E()*.12)+.34,Tt=Math.max(2.15,Ut*(.48+E()*.07)),tt=new Yn(Ut,Tt);tt.translate(Ut/2,0,0);let Pe=new st(tt,S);Pe.rotation.order="YXZ",Pe.rotation.y=-Ye;let ot=-.075-E()*.075-(1-Le)*.03;Pe.rotation.z=ot,Pe.position.set(0,ke-ht*(.3+E()*.07),0),Pe.renderOrder=-2,Pe.userData={bough:!0,baseOpacity:.95,baseTilt:ot,phase:E()*Math.PI*2},P.add(Pe),$.push(Pe)}}let I=[],_=4.6,U=.66;for(let Se=0;Se<=420;Se++){let Le=Se/420,ke=Le*Math.PI*2*_+U,ht=Math.max(.42,x*Math.pow(1-Le,.87)*.82+.34);I.push(new D(Math.cos(ke)*ht,-d/2+1.25+Le*(d-3.42)+Math.sin(ke*1.85+U)*.16,Math.sin(ke)*ht))}let w=new br(I),N=460,V=new Float32Array((N+1)*6),z=new Float32Array((N+1)*4),B=[],se=.64;for(let Se=0;Se<=N;Se++){let Le=Se/N,ke=w.getPoint(Le),ht=w.getTangent(Le).normalize(),Be=new D(ke.x,0,ke.z).normalize(),lt=new D().crossVectors(ht,Be);lt.lengthSq()<1e-5?lt.set(0,1,0):lt.normalize(),lt.y<0&&lt.negate();let It=ke.clone().addScaledVector(Be,.27),Ye=It.clone().addScaledVector(lt,se*.5),Nt=It.clone().addScaledVector(lt,-se*.5);if(V.set([Ye.x,Ye.y,Ye.z,Nt.x,Nt.y,Nt.z],Se*6),z.set([Le*6.2,0,Le*6.2,1],Se*4),Se<N){let Ut=Se*2;B.push(Ut,Ut+1,Ut+2,Ut+1,Ut+3,Ut+2)}}let Z=new St;Z.setAttribute("position",new xt(V,3)),Z.setAttribute("uv",new xt(z,2)),Z.setIndex(B),Z.computeVertexNormals();let ce=new st(Z,new Qt({map:G,color:12103320,transparent:!0,opacity:.99,side:li,depthWrite:!0,alphaTest:.04,toneMapped:!1,fog:!1,blending:Ea}));ce.renderOrder=1,ce.userData={baseOpacity:.99,introKind:"core"},P.add(ce),$.push(ce),[{phase:1.12,turns:7.1,scale:.91,width:.018,core:16762478,coreOpacity:.1,dust:2800,size:.52,wave:.1,colors:[16765562,16772538,16759904,16775134]},{phase:3.46,turns:5.55,scale:.75,width:.016,core:16767114,coreOpacity:.08,dust:1900,size:.46,wave:.18,colors:[16769952,16774359,16761966,16777215]}].forEach((Se,Le)=>{let ke=[];for(let De=0;De<=280;De++){let Ze=De/280,Dt=Ze*Math.PI*2*Se.turns+Se.phase,at=Math.max(.12,x*Math.pow(1-Ze,.87)*Se.scale+.25);ke.push(new D(Math.cos(Dt)*at,-d/2+.62+Ze*(d-1.08)+Math.sin(Dt*1.9+Se.phase)*Se.wave,Math.sin(Dt)*at))}let ht=new br(ke),Be=new Qt({color:Se.core,transparent:!0,opacity:Se.coreOpacity,blending:ft,depthWrite:!1,toneMapped:!1,fog:!1}),lt=new st(new Ma(ht,380,Se.width,6,!1),Be);lt.userData.baseOpacity=Se.coreOpacity,lt.userData.introKind="core",P.add(lt),$.push(lt);let It=nt?Math.floor(Se.dust*.42):Se.dust,Ye=new Float32Array(It*3),Nt=new Float32Array(It*3),Ut=new qe,Tt=new D;for(let De=0;De<It;De++){let Ze=De/(It-1);ht.getPoint(tn.clamp(Ze+(Math.random()-.5)*.002,0,1),Tt);let Dt=Le===0?.095:.08;Tt.x+=(Math.random()-.5)*Dt,Tt.y+=(Math.random()-.5)*Dt*.8,Tt.z+=(Math.random()-.5)*Dt,Ye.set([Tt.x,Tt.y,Tt.z],De*3);let at=Math.random();Ut.set(Se.colors[Math.floor(at*Se.colors.length)]).multiplyScalar(.92+Math.random()*.24),Nt.set([Ut.r,Ut.g,Ut.b],De*3)}let tt=new St;tt.setAttribute("position",new xt(Ye,3)),tt.setAttribute("color",new xt(Nt,3));let Pe=new Un({map:Ce,size:Se.size,vertexColors:!0,transparent:!0,opacity:.64,blending:ft,depthWrite:!1,sizeAttenuation:!0,toneMapped:!1,fog:!1}),ot=new Vn(tt,Pe);ot.userData.baseOpacity=.64,ot.userData.introKind="dust",ot.userData.count=It,P.add(ot),$.push(ot)}),oe=new Kt,oe.position.set(0,d/2+1.45,0);let Te=(Se,Le,ke,ht,Be,lt=0,It=0)=>{let Ye=new Yt(new Xt({map:Se,color:Le,transparent:!0,opacity:Be,blending:ft,depthWrite:!1,depthTest:!1,toneMapped:!1,fog:!1,rotation:lt}));return Ye.scale.set(ke,ht,1),Ye.position.z=It,Ye.renderOrder=9,oe.add(Ye),Ye},Ae=Te(_e,16762484,7.2,7.2,.25,0,-.15),Ie=Te(me,13021563,4.5,4.5,1,0,.12),ze=Te(te,16767377,11.2,2.5,.28,0,.18);Te(te,16762997,7.6,2,.2,Math.PI/2,.16),Te(te,16766086,5.4,1.55,.12,.72,.1),Te(te,16766086,5,1.45,.1,-.72,.1),oe.userData={halo:Ae,star:Ie,flareH:ze};let Qe=new tr(16761966,2.2,13);oe.add(Qe),P.add(oe);let Ne=xe(17120);for(let Se=1;Se<=8;Se++){let Le=Se/8,ke=-d/2+3.8+Le*(d-4.5),ht=4-Le*1.1,Be=x*Math.pow(1-Le,.86)+.18,lt=Se>=7?8:Se>=4?9:10,It=Se*.73;for(let Ye=0;Ye<lt;Ye++){let Nt=Ye/lt*Math.PI*2+It+(Ne()-.5)*.32,Ut=.88+.11*Math.sin(Nt*6+Se*1.7)+.065*Math.sin(Nt*11-Le),Tt=Be*Ut+.4,tt=ke-ht*(.49+.11*Math.sin(Nt*3+Se)),Pe=Ne(),ot,De=16777215,Ze,Dt=.97,at=!1;Pe<.25?(ot=R,De=13185577,Ze=1.34):Pe<.47?(ot=R,De=15053895,Ze=1.26):Pe<.55?(ot=R,De=15783316,Ze=1.22):Pe<.6?(ot=R,De=2058312,Ze=1.2):Pe<.74?(ot=W,Ze=1.48):Pe<.83?(ot=pe,Ze=1.58):Pe<.92?(ot=ue,De=16765562,Ze=1.42,Dt=.98,at=!0):Pe<.98?(ot=C,De=16770738,Ze=1.54,Dt=.97):(ot=he,De=16774365,Ze=1.75,Dt=.92),Ze*=1.02+Ne()*.24;let Mt=new Xt({map:ot,color:De,transparent:!0,opacity:Dt,blending:at?ft:Ea,depthWrite:!1,depthTest:!0,toneMapped:!1,fog:!1,rotation:(Ne()-.5)*.22}),Jt=new Yt(Mt);Jt.position.set(Math.cos(Nt)*Tt,tt,Math.sin(Nt)*Tt),Jt.scale.set(Ze,Ze,1),Jt.renderOrder=3,Jt.userData={baseOpacity:Dt,baseY:tt,phase:Ne()*Math.PI*2,baseRotation:Mt.rotation,spin:(Ne()-.5)*.08},P.add(Jt),ge.push(Jt)}}let je=nt?8:13;for(let Se=0;Se<je;Se++){let Le=[16768928,16773063,16777215][Se%3],ke=new Yt(new Xt({map:ue,color:Le,transparent:!0,opacity:.9,blending:ft,depthWrite:!1,toneMapped:!1,fog:!1})),ht=(Se+.5)/je;ke.userData={radius:(x*Math.pow(1-ht,.86)+.18)*(1.04+Math.random()*.24),height:-d/2+3.4+ht*(d-4.2),speed:(.26+Math.random()*.28)*(Se%2?1:-1),phase:Math.random()*Math.PI*2,baseScale:.38+Math.random()*.3,tw:Math.random()*Math.PI*2},ke.renderOrder=4,P.add(ke),A.push(ke)}Zt(d)},Zt=function(d){let x=-d/2-.55;for(let[z,B,se,Z]of[[3.1,.035,.09,16769187],[5.4,.04,.065,16764808],[8.2,.045,.04,16771005]]){let ce=new Qt({color:Z,transparent:!0,opacity:se,blending:ft,depthWrite:!1,side:li,toneMapped:!1,fog:!1}),we=new st(new _a(z,z+B,128),ce);we.rotation.x=-Math.PI/2,we.position.y=x,we.userData.baseOpacity=se,P.add(we),fe.push(we)}let S=(z,B,se,Z,ce,we,Te)=>{let Ae=new Yt(new Xt({map:_e,color:z,transparent:!0,opacity:Z,blending:ft,depthWrite:!1,toneMapped:!1,fog:!1}));Ae.scale.set(B,se,1),Ae.position.set(ce,we,Te),Ae.userData.baseOpacity=Z,P.add(Ae),fe.push(Ae)};S(16762228,25,4.6,.32,0,x+.15,-.8),S(16772559,11,2,.2,.2,x+.2,.3);let E=nt?480:1350,I=new Float32Array(E*3),_=new Float32Array(E*3),U=new qe;for(let z=0;z<E;z++){let B=z%5,se=1.6+Math.pow(Math.random(),.72)*13.5,Z=B/5*Math.PI*2+se*.57+(Math.random()-.5)*.62;I[z*3]=Math.cos(Z)*se,I[z*3+1]=x+(Math.random()-.5)*.34+Math.sin(se*1.4)*.12,I[z*3+2]=Math.sin(Z)*se;let ce=Math.random();U.set(ce<.52?16769704:ce<.76?16774364:ce<.91?16761709:16776693).multiplyScalar(.78+Math.random()*.34),_[z*3]=U.r,_[z*3+1]=U.g,_[z*3+2]=U.b}let w=new St;w.setAttribute("position",new xt(I,3)),w.setAttribute("color",new xt(_,3));let N=new Vn(w,new Un({map:Ce,size:.38,vertexColors:!0,transparent:!0,opacity:.58,blending:ft,depthWrite:!1,sizeAttenuation:!0,toneMapped:!1,fog:!1}));N.userData.baseOpacity=.58,N.userData.spin=.11,P.add(N),fe.push(N),[{x:-8.15,z:7.65,s:1.98,c:10431524,rib:14267241,r:.14},{x:-6.35,z:8.72,s:1.62,c:14005100,rib:12136232,r:-.12},{x:-4.55,z:8.05,s:2.02,c:1858115,rib:13186089,r:.08},{x:-2.65,z:8.76,s:1.6,c:10234659,rib:14267241,r:-.16},{x:-.78,z:8.12,s:1.94,c:13580845,rib:14797470,r:.1},{x:1.05,z:8.76,s:1.62,c:13082715,rib:12137002,r:-.12},{x:2.92,z:8.05,s:1.98,c:1924421,rib:14267241,r:.08},{x:4.78,z:8.68,s:1.62,c:11679275,rib:14797470,r:-.15},{x:6.55,z:7.88,s:1.94,c:14004330,rib:11808552,r:.1},{x:8.12,z:7.2,s:1.72,c:1791297,rib:14267241,r:-.13},{x:.08,z:6.85,s:1.58,c:8332576,rib:14267241,r:.04}].forEach(z=>{let B=new Kt,se=x+z.s/2-.05,Z=new Fi({color:z.c,roughness:.58,metalness:.05,envMapIntensity:.45,toneMapped:!1,fog:!1}),ce=new st(new Gn(z.s,z.s,z.s),Z);B.add(ce);let we=new Fi({color:new qe(z.rib).multiplyScalar(.86),roughness:.38,metalness:.14,envMapIntensity:.55,toneMapped:!1,fog:!1}),Te=z.s*.155;B.add(new st(new Gn(Te,z.s+.025,z.s+.025),we)),B.add(new st(new Gn(z.s+.025,z.s+.025,Te),we));let Ae=new st(new Gn(z.s+.03,z.s*.12,z.s+.03),new Fi({color:new qe(z.rib).multiplyScalar(.86),roughness:.42,metalness:.12,toneMapped:!1,fog:!1}));Ae.position.y=z.s*.44,B.add(Ae);let Ie=new Yt(new Xt({map:le,color:new qe(z.rib).multiplyScalar(.78),transparent:!0,toneMapped:!1,depthWrite:!1,fog:!1}));Ie.scale.set(z.s*.72,z.s*.72,1),Ie.position.y=z.s/2+z.s*.18,B.add(Ie),B.position.set(z.x,se,z.z),B.rotation.y=z.r,B.userData.baseOpacity=1,P.add(B),fe.push(B)}),ne=null},bn=function(){Pn(r.particles.count,!1),Ht(),O.parent!==P&&P.add(O)},pn=function(){Pn(r.particles.dustCount,!0)},Rt=function(){let d=(_,U,w,N,V,z)=>{let B=xe(z);for(let se=0;se<N;se++){let Z=B()*U,ce=B()*w,we=3+Math.pow(B(),1.8)*Math.min(U,w)*.085,Te=_.createRadialGradient(Z,ce,0,Z,ce,we);Te.addColorStop(0,V[Math.floor(B()*V.length)]),Te.addColorStop(.34,V[Math.floor(B()*V.length)]),Te.addColorStop(1,"rgba(255,255,255,0)"),_.globalAlpha=.17+B()*.48,_.fillStyle=Te,_.beginPath(),_.arc(Z,ce,we,0,Math.PI*2),_.fill()}_.globalAlpha=1},x=(_,U,w,N,V)=>{let z=xe(V);for(let B=0;B<N;B++){let se=z()*U,Z=z()*w,ce=.8+z()*3.4;_.fillStyle=`rgba(255,255,255,${.28+z()*.6})`,_.beginPath(),_.arc(se,Z,ce,0,Math.PI*2),_.fill()}},S=(_,U,w,N,V)=>{_.fillStyle=V;for(let z=0;z<4;z++){let B=w-N*(z/4),se=N*(.46-z*.065);_.beginPath(),_.moveTo(U,B-N*.32),_.lineTo(U-se*.46,B+se*.23),_.lineTo(U+se*.46,B+se*.23),_.closePath(),_.fill()}_.fillStyle="#3a3028",_.fillRect(U-3,w-2,6,N*.15)},E=(_,U,w,N,V,z)=>{let B=116*N,se=62*N;_.fillStyle=V,_.fillRect(U-B/2,w-se,B,se),_.fillStyle="#4d2d24",_.beginPath(),_.moveTo(U-B*.58,w-se),_.lineTo(U,w-se-48*N),_.lineTo(U+B*.58,w-se),_.closePath(),_.fill(),_.fillStyle="rgba(250,252,251,.94)",_.beginPath(),_.moveTo(U-B*.59,w-se+3),_.lineTo(U,w-se-50*N),_.lineTo(U+B*.59,w-se+3),_.lineTo(U+B*.44,w-se-4),_.lineTo(U,w-se-34*N),_.lineTo(U-B*.44,w-se-4),_.closePath(),_.fill(),_.fillStyle=z,_.fillRect(U-9*N,w-se+8*N,18*N,se-8*N),_.fillRect(U-B*.42,w-se*.56,B*.84,8*N)},I=(_,U)=>{let w=document.createElement("canvas");w.width=512,w.height=384;let N=w.getContext("2d");U(N,512,384);let V=N.createRadialGradient(256,180,70,256,192,350);V.addColorStop(.5,"rgba(0,0,0,0)"),V.addColorStop(1,"rgba(8,18,16,.42)"),N.fillStyle=V,N.fillRect(0,0,512,384);let z=xe(Number(_.slice(-2))||1);for(let B=0;B<1300;B++)N.fillStyle=z()<.5?`rgba(255,255,255,${.018+z()*.035})`:`rgba(0,0,0,${.018+z()*.03})`,N.fillRect(z()*512,z()*384,1+z()*1.3,1+z()*1.3);_t(w.toDataURL("image/jpeg",.92),_)};I("memory-01",(_,U,w)=>{let N=_.createLinearGradient(0,0,0,w);N.addColorStop(0,"#29395f"),N.addColorStop(.46,"#805c65"),N.addColorStop(.65,"#e3aa7d"),N.addColorStop(1,"#e9e7df"),_.fillStyle=N,_.fillRect(0,0,U,w),_.fillStyle="#3a4055",_.beginPath(),_.moveTo(0,250),_.lineTo(85,168),_.lineTo(150,222),_.lineTo(242,146),_.lineTo(326,232),_.lineTo(414,174),_.lineTo(512,250),_.lineTo(512,310),_.lineTo(0,310),_.fill(),_.fillStyle="rgba(255,245,228,.76)",_.beginPath(),_.moveTo(242,146),_.lineTo(270,186),_.lineTo(244,199),_.lineTo(218,182),_.closePath(),_.fill(),_.beginPath(),_.moveTo(85,168),_.lineTo(112,199),_.lineTo(85,211),_.lineTo(60,194),_.closePath(),_.fill(),N=_.createLinearGradient(0,255,0,384),N.addColorStop(0,"#dce5e4"),N.addColorStop(1,"#f8f7f2"),_.fillStyle=N,_.beginPath(),_.moveTo(0,292),_.quadraticCurveTo(130,268,250,286),_.quadraticCurveTo(388,250,512,288),_.lineTo(512,384),_.lineTo(0,384),_.fill(),E(_,305,295,.68,"#6c3d2d","#d5a54d"),_.fillStyle="#ffd77f",_.fillRect(274,256,14,18),_.fillRect(324,256,14,18),S(_,64,308,126,"#263d34"),S(_,116,304,92,"#30483d"),S(_,446,305,116,"#273d35"),d(_,U,w,18,["rgba(255,215,142,.8)","rgba(255,246,218,.85)"],11),x(_,U,w,44,12)}),I("memory-02",(_,U,w)=>{let N=_.createLinearGradient(0,0,0,w);N.addColorStop(0,"#6f6045"),N.addColorStop(.5,"#c99a5e"),N.addColorStop(.72,"#e8c995"),N.addColorStop(1,"#f3e8d4"),_.fillStyle=N,_.fillRect(0,0,U,w),d(_,U,w,42,["rgba(255,229,154,.8)","rgba(255,248,212,.8)","rgba(255,188,94,.72)"],21);let V=xe(22);for(let z=0;z<11;z++){let B=20+z*46+V()*18,se=6+V()*8;_.fillStyle="rgba(241,226,198,.88)",_.fillRect(B,86+V()*25,se,238);for(let Z=0;Z<5;Z++)_.fillStyle="rgba(58,48,40,.46)",_.fillRect(B-2,110+V()*190,se+4,5+V()*6)}N=_.createLinearGradient(0,285,0,384),N.addColorStop(0,"rgba(246,235,213,.85)"),N.addColorStop(1,"#fbf7ed"),_.fillStyle=N,_.fillRect(0,300,U,84),x(_,U,w,36,23)}),I("memory-03",(_,U,w)=>{let N=_.createRadialGradient(252,170,16,252,180,285);N.addColorStop(0,"#315d4a"),N.addColorStop(.52,"#17382f"),N.addColorStop(1,"#081b19"),_.fillStyle=N,_.fillRect(0,0,U,w),_.strokeStyle="#1f4d36",_.lineCap="round";for(let V=0;V<20;V++)_.lineWidth=3+V*7%8,_.beginPath(),_.moveTo(V<10?-10:522,V<10?30+V*28:360-V*24),_.quadraticCurveTo(V%2?420:90,90+V%5*32,140+V*29%260,160+V*17%150),_.stroke();d(_,U,w,22,["rgba(255,206,115,.75)","rgba(255,246,215,.8)"],31),N=_.createRadialGradient(226,152,10,262,184,110),N.addColorStop(0,"#ffab91"),N.addColorStop(.26,"#e24332"),N.addColorStop(.72,"#a91f20"),N.addColorStop(1,"#5e1118"),_.fillStyle=N,_.beginPath(),_.arc(256,188,92,0,Math.PI*2),_.fill(),_.fillStyle="rgba(255,255,255,.38)",_.beginPath(),_.ellipse(222,149,29,15,-.55,0,Math.PI*2),_.fill(),_.fillStyle="#d8a64d",_.fillRect(237,82,38,24),_.fillStyle="#f4d58c",_.fillRect(244,76,24,8),x(_,U,w,28,32)}),I("memory-04",(_,U,w)=>{let N=_.createLinearGradient(0,0,0,w);N.addColorStop(0,"#ab3d31"),N.addColorStop(.5,"#7e2023"),N.addColorStop(1,"#2c0b10"),_.fillStyle=N,_.fillRect(0,0,U,w),d(_,U,w,26,["rgba(255,219,146,.72)","rgba(255,245,214,.68)"],41),_.save(),_.translate(256,214),_.rotate(-.07),_.fillStyle="#c9342b",_.fillRect(-124,-86,248,172),_.fillStyle="#e54a35",_.fillRect(-124,-86,248,18),_.fillStyle="#f3e4c5",_.fillRect(-18,-88,36,176),_.fillRect(-126,-10,252,34),_.fillStyle="#d9ad58",_.fillRect(-8,-88,5,176),_.fillRect(-126,-3,252,5),_.strokeStyle="#f3e4c5",_.lineWidth=18,_.lineCap="round",_.beginPath(),_.ellipse(-38,-103,31,22,-.38,0,Math.PI*2),_.stroke(),_.beginPath(),_.ellipse(38,-103,31,22,.38,0,Math.PI*2),_.stroke(),_.restore(),x(_,U,w,18,42)}),I("memory-05",(_,U,w)=>{let N=_.createLinearGradient(0,0,0,w);N.addColorStop(0,"#6d8390"),N.addColorStop(.56,"#b8c8ca"),N.addColorStop(1,"#f2f3ef"),_.fillStyle=N,_.fillRect(0,0,U,w),_.fillStyle="#eef2ef",_.beginPath(),_.moveTo(0,256),_.quadraticCurveTo(130,232,260,254),_.quadraticCurveTo(384,224,512,252),_.lineTo(512,384),_.lineTo(0,384),_.fill(),S(_,58,278,138,"#2a443b"),S(_,112,280,102,"#355045"),S(_,462,278,134,"#2c443d"),S(_,410,282,92,"#3c554b"),E(_,260,278,1,"#744938","#a8362d"),_.fillStyle="#ffd982",_.fillRect(220,234,24,25),_.fillRect(284,234,24,25),_.fillStyle="#f5efe0",_.fillRect(246,252,28,26),x(_,U,w,92,51)}),I("memory-06",(_,U,w)=>{let N=_.createLinearGradient(0,0,0,w);N.addColorStop(0,"#334962"),N.addColorStop(.45,"#b98167"),N.addColorStop(.68,"#edc391"),N.addColorStop(1,"#f0e9da"),_.fillStyle=N,_.fillRect(0,0,U,w),_.fillStyle="#364255",_.beginPath(),_.moveTo(0,238),_.lineTo(112,170),_.lineTo(208,226),_.lineTo(318,154),_.lineTo(400,222),_.lineTo(512,180),_.lineTo(512,296),_.lineTo(0,296),_.fill(),_.fillStyle="rgba(248,245,236,.84)",_.beginPath(),_.moveTo(0,292),_.quadraticCurveTo(120,260,260,286),_.quadraticCurveTo(400,260,512,290),_.lineTo(512,384),_.lineTo(0,384),_.fill(),E(_,142,306,1.08,"#a53c2d","#f1dec0"),_.fillStyle="#ffd884",_.fillRect(98,266,25,23),_.fillRect(164,266,25,23);for(let V=292;V<500;V+=38)_.fillStyle="#6f5543",_.fillRect(V,280,5,60),_.fillRect(V,290,38,5);S(_,458,312,120,"#293e37"),d(_,U,w,12,["rgba(255,221,153,.7)"],61),x(_,U,w,30,62)}),I("memory-07",(_,U,w)=>{let N=_.createRadialGradient(256,180,20,256,190,290);N.addColorStop(0,"#2d5b45"),N.addColorStop(.65,"#14372e"),N.addColorStop(1,"#061715"),_.fillStyle=N,_.fillRect(0,0,U,w),d(_,U,w,24,["rgba(255,216,135,.68)","rgba(246,249,232,.64)"],71);let V=xe(72);for(let z=0;z<22;z++)_.save(),_.translate(40+V()*432,50+V()*280),_.rotate(V()*Math.PI*2),_.fillStyle=z%3?"#235b3d":"#37744d",_.beginPath(),_.ellipse(0,0,34+V()*16,11+V()*7,0,0,Math.PI*2),_.fill(),_.strokeStyle="rgba(170,203,156,.34)",_.lineWidth=2,_.beginPath(),_.moveTo(-24,0),_.lineTo(24,0),_.stroke(),_.restore();for(let z=0;z<36;z++){let B=48+V()*416,se=55+V()*270,Z=7+V()*9,ce=_.createRadialGradient(B-3,se-4,1,B,se,Z);ce.addColorStop(0,"#ff9c82"),ce.addColorStop(.35,"#d93932"),ce.addColorStop(1,"#76171d"),_.fillStyle=ce,_.beginPath(),_.arc(B,se,Z,0,Math.PI*2),_.fill()}x(_,U,w,42,73)}),I("memory-08",(_,U,w)=>{let N=_.createLinearGradient(0,0,0,w);N.addColorStop(0,"#1f4840"),N.addColorStop(.55,"#163a35"),N.addColorStop(1,"#0c2524"),_.fillStyle=N,_.fillRect(0,0,U,w),d(_,U,w,58,["rgba(255,211,121,.82)","rgba(255,245,207,.84)","rgba(255,180,86,.72)"],81),_.fillStyle="rgba(13,41,34,.8)";for(let z=0;z<6;z++){let B=250+z*21;_.beginPath(),_.moveTo(256,B-225),_.lineTo(256-(38+z*27),B),_.lineTo(256+(38+z*27),B),_.closePath(),_.fill()}let V=xe(82);for(let z=0;z<48;z++){let B=256+(V()-.5)*(90+V()*90),se=100+V()*210,Z=2+V()*7,ce=_.createRadialGradient(B,se,0,B,se,Z);ce.addColorStop(0,"rgba(255,250,220,.95)"),ce.addColorStop(.35,"rgba(255,211,115,.62)"),ce.addColorStop(1,"rgba(255,180,80,0)"),_.fillStyle=ce,_.beginPath(),_.arc(B,se,Z,0,Math.PI*2),_.fill()}x(_,U,w,34,83)})},_t=function(d,x){let S=new Image;S.decoding="async",S.onload=()=>{try{let I=S.naturalWidth||S.width||1,_=S.naturalHeight||S.height||1,U=Math.min(1,1024/Math.max(I,_)),w=Math.max(2,Math.round(I*U)),N=Math.max(2,Math.round(_*U)),V=document.createElement("canvas");V.width=w,V.height=N;let z=V.getContext("2d",{colorSpace:"srgb",alpha:!1,imageSmoothingQuality:"high"});z.imageSmoothingEnabled=!0,z.imageSmoothingQuality="high",z.fillStyle="#000",z.fillRect(0,0,w,N),z.drawImage(S,0,0,w,N);let B=new Mr(V);B.colorSpace=Vt,B.magFilter=Hn,B.minFilter=la,B.generateMipmaps=!0,B.anisotropy=Math.min(8,M&&M.capabilities?M.capabilities.getMaxAnisotropy():1),B.needsUpdate=!0,Rr(B,x,{width:w,height:N},d)}catch(E){console.warn("photo bake failed, fallback to raw texture",E);let I=new In(S);I.colorSpace=Vt,I.needsUpdate=!0,Rr(I,x,S,d)}},S.onerror=()=>console.warn("photo decode failed",x),S.src=d},Ar=function(d){let x=document.createElement("canvas");x.width=384,x.height=384;let S=x.getContext("2d"),E=d.naturalWidth||d.width,I=d.naturalHeight||d.height,_=Math.min(E,I),U=(E-_)/2,w=(I-_)/2;S.beginPath(),S.arc(192,192,190,0,Math.PI*2),S.clip(),S.drawImage(d,U,w,_,_,0,0,384,384);let N=new Mr(x);return N.colorSpace=Vt,N.anisotropy=Math.min(8,M.capabilities.getMaxAnisotropy()),N},Rr=function(d,x,S,E){let I=S.width/S.height,_=4.9,U=4.9;I>1?U=_/I:_=U*I;let w=new Kt,N=new Kt,V=new Kt,z=(se,Z,ce,we,Te,Ae)=>{let Ie=new Kt,ze=se+ce*2,Qe=Z+ce+we,Ne=new st(new Yn(ze,Qe),new Qt({color:397839,transparent:!0,opacity:.34,depthWrite:!1,toneMapped:!1}));Ne.position.set(.055,-.06,-.03),Ie.add(Ne);let je=new st(new Yn(ze,Qe),new Qt({color:12827819,toneMapped:!1,side:li}));Ie.add(je);let Se=new st(new Yn(se,Z),new Qt({map:d,color:14209733,toneMapped:!1,side:li}));Se.position.set(0,(we-ce)/2,.02),Ie.add(Se);let Le=new Yt(new Xt({map:_e,color:Te,transparent:!0,opacity:Ae,blending:ft,depthWrite:!1}));return Le.scale.set(ze*2.3,Qe*2.3,1),Le.position.z=-.12,Ie.add(Le),Ie};N.add(z(_*.78,U*.78,_*.045,U*.2,16770749,.05)),V.add(z(_,U,_*.075,U*.22,16769966,.07)),V.visible=!1,w.add(N,V),w.userData={circle:N,focus:V,tilt:(Math.random()-.5)*.17},w.scale.setScalar(.9),O.add(w);let B=new zt(w,"PHOTO",!1);B.photoId=x,B.texture=d,B.source=E,w.position.copy(B.posTree),L.push(B),Dn()},tl=function(){Y.forEach(d=>{P.remove(d.mesh),d.mesh.geometry.dispose(),d.mesh.material.dispose()}),Y=[],$.forEach(d=>{P.remove(d),d.geometry.dispose(),d.material.dispose()}),$=[],fe.forEach(d=>{P.remove(d),d.traverse?d.traverse(x=>{x.geometry?.dispose(),x.material?.dispose()}):(d.geometry?.dispose(),d.material?.dispose())}),fe=[],ge.forEach(d=>{P.remove(d),d.material?.dispose()}),ge=[],A.forEach(d=>{P.remove(d),d.material?.dispose()}),A=[],oe&&(P.remove(oe),oe.traverse(d=>{d.material&&d.material.dispose()}),oe=null),ne&&(P.remove(ne),ne.traverse(d=>{d.geometry?.dispose(),d.material?.dispose()}),ne=null),L=L.filter(d=>d.type==="PHOTO")},Es=function(){if(vn==="live"){if(xn==="loading")return" · "+(Ti||"手势模型加载中…");if(xn==="error")return" · 手势模型加载失败：点『重试』"}switch(vn){case"live":return a.hand.detected?" · 手势识别中":" · 等待手势（20-30cm）";case"requesting":return" · 摄像头连接中…";case"denied":return" · 摄像头权限被拒：点『重试』";case"busy":return" · 摄像头被其他页面占用：关掉后用『重试』";case"no-device":return" · 没找到摄像头";case"ended":return" · 摄像头已断开：点『重试』";case"error":return" · 摄像头异常：点『重试』";default:return""}},Nn=function(d,x){vn=d,window.CAM_STATE=d;let S=document.getElementById("cam-status");if(S){S.classList.toggle("active",d==="live");let U=d==="live"?"#00ff00":d==="requesting"?"#ffcc00":"#ff3333";S.style.background=U,S.style.boxShadow="0 0 6px "+U}let E={idle:"摄像头未启动",requesting:"摄像头连接中…",live:"摄像头已连接",denied:"权限被拒",busy:"被其他页面占用","no-device":"未找到摄像头",ended:"摄像头已断开",error:"摄像头异常"},I=document.getElementById("cam-msg");if(I){let U=x?(E[d]||d)+" · "+x:E[d]||d;xn==="loading"?U+=" · "+(Ti||"模型加载中"):xn==="error"?U+=" · 手势模型失败":xn==="ready"&&d==="live"&&(U+=" · 手势就绪"),I.innerText=U}let _=document.getElementById("cam-retry");_&&_.classList.toggle("show",d!=="live"&&d!=="requesting"||xn==="error"),ln(),Cr()},Cr=function(){let d=document.getElementById("gesture-start");if(!d)return;let x=vn!=="live"||xn==="error"||xn==="idle";d.classList.toggle("show",x),vn!=="live"?d.innerText="✋ 开启手势识别":xn==="error"&&(d.innerText="⟳ 重试手势模型")},Qn=function(){try{return JSON.parse(localStorage.getItem(Lt)||"null")||{}}catch{return{}}},ar=function(d){try{localStorage.setItem(Lt,JSON.stringify(Object.assign(Qn(),d)))}catch{}},Sn=function(d,x,S){let E=S&&S[x],I=E?d.findIndex(_=>_.key===E):-1;return I<=0?d.slice():[d[I],...d.slice(0,I),...d.slice(I+1)]},En=function(d,x,S){let E=null,I=new Promise((_,U)=>{E=setTimeout(()=>U(new Error((S||"操作")+"超时")),x)});return Promise.race([d,I]).finally(()=>{E&&clearTimeout(E)})},$n=function(d){Ti=d||"",xn==="loading"&&(Nn(vn,""),ln())},Ts=function(d,x){xn=d,Ss=x||"",window.MODEL_STATE=d,Nn(vn,"")},qu=function(){let d=document.getElementById("webcam-canvas"),x=d.getContext("2d",{willReadFrequently:!0});function S(){ee.readyState>=2&&x.drawImage(ee,0,0,d.width,d.height),requestAnimationFrame(S)}S()},mh=function(d,x,S){let E=d.x-x.x,I=d.y-x.y,_=(d.z||0)-(x.z||0),U=S.x-x.x,w=S.y-x.y,N=(S.z||0)-(x.z||0),V=Math.hypot(E,I,_)||1e-6,z=Math.hypot(U,w,N)||1e-6,B=(E*U+I*w+_*N)/(V*z);return Math.acos(Math.max(-1,Math.min(1,B)))*180/Math.PI},Ju=function(d){if(typeof d=="string")return d;let x=Array.isArray(d)?d[0]:d;return String(x&&(x.name||x.categoryName||x.label||x.displayName)||"")},cl=function(d,x,S){if(!d||d.length<21)return x!=null&&(ol[x]=null),null;let E=(at,Mt)=>Math.hypot(at.x-Mt.x,at.y-Mt.y,(at.z||0)-(Mt.z||0)),I=E(d[0],d[9]),_=E(d[5],d[17]),U=Math.max(I,_*.9,1e-4),w=Zu.map(at=>{let Mt=mh(d[at.tip],d[at.pip],d[at.mcp]),Jt=E(d[at.tip],d[at.mcp])/U,ut=E(d[at.tip],d[0])/Math.max(E(d[at.pip],d[0]),1e-4),fn=ll((Mt-60)/105),nn=ll((Jt-.4)/.85),Bn=ll((ut-.95)/.55);return .5*fn+.3*nn+.2*Bn}),N=w;if(x!=null){let at=ol[x];at&&(N=w.map((Mt,Jt)=>at[Jt]*.4+Mt*.6)),ol[x]=N}let V=N.reduce((at,Mt)=>at+Mt,0)/N.length,z=N.filter(at=>at<Pt.foldedFinger).length,B=N.filter(at=>at>Pt.openFinger).length,se=E(d[4],d[8])/U,Z=mh(d[4],d[3],d[2]),ce=E(d[4],d[5])/U,we=Math.min(E(d[4],d[7]),E(d[8],d[3]),E(d[4],d[8]))/U,Te=[4,8,12,16,20],Ae=0,Ie=0,ze=0;for(let at of Te)Ae+=d[at].x,Ie+=d[at].y,ze+=d[at].z||0;Ae/=5,Ie/=5,ze/=5;let Qe=0,Ne=0,je=0;for(let at=0;at<5;at++){let Mt=d[Te[at]];Qe+=Math.hypot(Mt.x-Ae,Mt.y-Ie,(Mt.z||0)-ze),Ne+=E(Mt,d[0]);for(let Jt=at+1;Jt<5;Jt++)je=Math.max(je,E(Mt,d[Te[Jt]]))}let Se=Qe/5/U,Le=Ne/5/U,ke=je/U,ht=Se<=Pt.fivePinchMaxSpread&&ke<=Pt.fivePinchMaxPair&&Le>=Pt.fivePinchMinReach,Be=d[5].x-d[0].x,lt=d[5].y-d[0].y,It=d[17].x-d[0].x,Ye=d[17].y-d[0].y,Nt=(Be*Ye-lt*It)/Math.max(1e-6,Math.hypot(Be,lt)*Math.hypot(It,Ye)),Ut=Ju(S),Tt=Ut==="Right"&&Nt>Pt.palmFacingMin||Ut==="Left"&&Nt<-Pt.palmFacingMin,tt=!ht&&N[0]>.5&&N[1]<.68&&N[2]<.25&&N[3]<.3&&we<.72&&se<.95,Pe=N.filter(at=>at>.78).length,ot=Z>Pt.thumbUpMinAngle&&ce>Pt.thumbUpMinReach,De=z>=3&&Pe===0&&N[0]<Pt.fistIndexMax&&!tt&&!ht&&!ot&&Le<Pt.fistMaxReach,Ze=De&&z>=4&&V<.3,Dt=B>=3&&V>Pt.openAverage;return{fist:De,fistStrong:Ze,fivePinch:ht,thumbUp:ot,open:Dt,palmFacing:Tt,palmSin:Nt,handedness:Ut,tipSpread:Se,tipReach:Le,tipMaxPair:ke,pinch:se<Pt.pinchStartRatio,fingerHeart:tt,pinchRatio:se,tipNear:we,thumbAngle:Z,thumbReach:ce,extension:N,extensions:N,curls:N,average:V}},gh=function(){return{fistFrames:0,openFrames:0,pinchFrames:0,pinchReleaseFrames:0,pinchLatched:!1,heartFrames:0,galaxyFrames:0,lostFrames:0,lockedMode:null,holdCandidate:null,holdMs:0,lastT:0}},Da=function(d){d.fistFrames=0,d.openFrames=0,d.pinchFrames=0,d.pinchReleaseFrames=0,d.pinchLatched=!1,d.heartFrames=0,d.galaxyFrames=0,d.lostFrames=0,d.holdCandidate=null,d.holdMs=0,d.lastT=0},vh=function(d){if(!d||!d.extension)return!1;let x=d.extension;return x[0]>Pt.fistIndexMax&&x[1]<ei.otherFolded&&x[2]<ei.otherFolded&&x[3]<ei.otherFolded&&d.pinchRatio>ei.notPinching},yh=function(d,x){return a.mode!=="GALAXY"||a.dragging?!1:[d,x].filter(E=>E&&!E.fivePinch&&typeof E.pinchRatio=="number"&&E.pinchRatio<Pt.pinchEndRatio).length===1},hl=function(){let d=()=>({active:!1,anchorX:0,anchorY:0,anchorT:0,lastSeen:0,moved:!1,triggered:!1,missed:0,lastDx:0});return{slots:[d(),d()],lastTrigger:-1e9,lastDirection:null,movingSlot:-1,poseActive:!1}},Ku=function(d){let x=hl();d.slots=x.slots,d.lastTrigger=-1e9,d.lastDirection=null,d.movingSlot=-1,d.poseActive=!1},Qu=function(d){return(d[0].x+d[5].x+d[9].x+d[13].x+d[17].x)/5},$u=function(d){return(d[0].y+d[5].y+d[9].y+d[13].y+d[17].y)/5},dl=function(d,x){return!!d&&!!x&&x.length>=21&&!!d.open&&!!d.palmFacing&&!d.fivePinch&&!(typeof d.pinchRatio=="number"&&d.pinchRatio<Pt.pinchEndRatio)},_h=function(){return{active:!1,lastX:[null,null],lastY:[null,null],driver:-1,cands:[],moved:!1,lastMoveAt:-1e9}},Mh=function(d){d.active=!1,d.lastX=[null,null],d.lastY=[null,null],d.driver=-1,d.cands=[],d.moved=!1,d.lastMoveAt=-1e9},bh=function(d,x,S,E,I,_){let U=!!x!=!!S,w=[];if(a.mode==="GALAXY"&&!a.dragging&&U&&(dl(x,E)&&w.push(0),dl(S,I)&&w.push(1)),!w.length)return Mh(d),!1;let N=[null,null],V=[null,null];for(let Ie of w){let ze=Ie===0?E:I;N[Ie]=Qu(ze),V[Ie]=$u(ze)}if(!(d.active&&d.cands.length===w.length&&d.cands.every((Ie,ze)=>Ie===w[ze])))return d.active=!0,d.cands=w.slice(),d.lastX=N.slice(),d.lastY=V.slice(),d.driver=w.length===1?w[0]:-1,d.moved=!1,!1;let B=w[0],se=N[B]-d.lastX[B],Z=V[B]-d.lastY[B];if(d.moved=!1,Math.hypot(se,Z)<fi.startDelta)return!1;if(Math.abs(se)>fi.maxStep||Math.abs(Z)>fi.maxStep)return d.lastX=N.slice(),d.lastY=V.slice(),d.driver=-1,!1;d.lastX=N.slice(),d.lastY=V.slice(),d.driver=B;let ce=Number.isFinite(a.camX)?a.camX:0,we=Number.isFinite(a.camY)?a.camY:0,Te=Math.max(-fi.maxOffset,Math.min(fi.maxOffset,ce+se*fi.gain)),Ae=Math.max(-fi.maxOffset,Math.min(fi.maxOffset,we+Z*fi.gain));return a.camX=Te,a.camY=Ae,d.moved=Te!==ce||Ae!==we,d.moved&&(d.lastMoveAt=typeof _=="number"?_:performance.now()),d.moved},xh=function(){return{active:!1,spread:null,zone:"",moved:!1,lastMoveAt:-1e9}},ul=function(d){d.active=!1,d.spread=null,d.zone="",d.moved=!1,d.lastMoveAt=-1e9},Sh=function(d,x,S,E,I,_,U){let w=!!x!=!!S,N=w?x||S:null,V=w?x?E:I:null;if(!((a.mode==="SCATTER"||a.mode==="HEART")&&!a.dragging&&w&&!!N&&!!V&&V.length>=21))return ul(d),!1;if(N.fist||N.fingerHeart)return d.active=!1,d.spread=null,d.zone="",d.moved=!1,!1;let B=typeof N.tipSpread=="number"&&Number.isFinite(N.tipSpread)?N.tipSpread:null;if(B==null)return ul(d),!1;let se=ki.smooth;d.spread=d.spread==null?B:d.spread*(1-se)+B*se;let Z=ki.openSpread-ki.pinchSpread,ce=(d.spread-ki.pinchSpread)/Z;ce=Math.max(0,Math.min(1,ce)),ce=ce*ce*(3-2*ce);let we=ki.maxZ+(ki.minZ-ki.maxZ)*ce,Te=Number.isFinite(a.camZ)?a.camZ:Number.isFinite(_)?_:48;return d.zone=ce<.35?"out":ce>.65?"in":"mid",d.moved=Math.abs(we-Te)>.3,d.active=d.zone!=="in"||d.moved||Number.isFinite(_)&&Math.abs(we-_)>.8,a.camZ=we,d.moved&&(d.lastMoveAt=typeof U=="number"?U:performance.now()),d.moved},Eh=function(d,x,S,E,I,_){let U=typeof _=="number"?_:performance.now(),w=a.mode==="FOCUS"||a.mode==="GALAXY",N=!!x!=!!S,V=!(typeof L<"u"&&Array.isArray(L))||L.some(se=>se.type==="PHOTO"),z=w&&N&&!a.dragging&&V,B=null;d.movingSlot=-1,d.poseActive=!1;for(let se=0;se<2;se++){let Z=d.slots[se],ce=se===0?x:S,we=se===0?E:I;if(!(z&&!!ce&&!!we&&we.length>=21&&vh(ce))){Z.missed++,Z.moved=!1,Z.missed>=2&&(Z.active=!1,Z.triggered=!1,Z.anchorT=0,Z.lastSeen=0,Z.lastDx=0);continue}Z.missed=0,d.poseActive=!0;let Ae=1-we[8].x,Ie=we[8].y;if(Z.triggered){Z.lastSeen=U;continue}if(!Z.active){Z.active=!0,Z.anchorX=Ae,Z.anchorY=Ie,Z.anchorT=U,Z.lastSeen=U,Z.moved=!1,Z.lastDx=0;continue}if(U-Z.lastSeen>ei.gapResetMs){Z.anchorX=Ae,Z.anchorY=Ie,Z.anchorT=U,Z.lastSeen=U,Z.moved=!1,Z.lastDx=0;continue}Z.lastSeen=U;let ze=Ae-Z.anchorX,Qe=Ie-Z.anchorY,Ne=U-Z.anchorT;if(Ne>ei.maxDurationMs||Math.abs(Z.lastDx)>.03&&Z.lastDx*ze<0){Z.anchorX=Ae,Z.anchorY=Ie,Z.anchorT=U,Z.moved=!1,Z.lastDx=0;continue}if(Z.lastDx=ze,Math.abs(ze)>=ei.startDistance&&Math.abs(ze)>=Math.abs(Qe)*1.25&&(Z.moved=!0),!!Z.moved&&(d.movingSlot=se,Math.abs(ze)>=ei.triggerDistance&&Math.abs(ze)>=Math.abs(Qe)*ei.horizontalRatio)){Z.triggered=!0,Z.moved=!1,Z.lastDx=0;let je=ze<0?"NEXT":"PREV";U-d.lastTrigger>=ei.cooldownMs&&(d.lastTrigger=U,d.lastDirection=je,B={direction:je,slot:se,dx:ze,dy:Qe,dt:Ne});break}}return B},pl=function(d,x,S,E){let I=typeof E=="number"?E:performance.now(),_=d.lastT?Math.min(90,Math.max(0,I-d.lastT)):33;if(d.lastT=I,!x&&!S)return d.lostFrames++,d.lostFrames<Pt.lostFrames?(d.lockedMode&&d.holdMs>0&&(d.holdMs=Math.max(0,d.holdMs-_*.3),d.holdMs===0&&(d.holdCandidate=null)),null):(Da(d),d.lockedMode=a.gestureLock||d.lockedMode,"HANDS_LOST");d.lostFrames=0;let U=!!(x&&x.fivePinch||S&&S.fivePinch),w=!!(x&&x.fist&&!x.fivePinch&&x.average<.4||S&&S.fist&&!S.fivePinch&&S.average<.4),N=!w&&!!(x&&x.fingerHeart||S&&S.fingerHeart),V=!!(x&&S&&x.open&&S.open),z=!!(x&&x.open||S&&S.open),B=!!x!=!!S&&!!(x&&x.open&&x.palmFacing||S&&S.open&&S.palmFacing),se=[x&&x.pinchRatio,S&&S.pinchRatio].filter(Ae=>typeof Ae=="number"),Z=se.some(Ae=>Ae<Pt.pinchStartRatio),ce=se.some(Ae=>Ae<Pt.pinchEndRatio),we=(d.pinchLatched?ce:Z)&&!w&&!N&&!U;if(d.pinchLatched){if(we)d.pinchReleaseFrames=0;else if(d.pinchReleaseFrames++,d.pinchReleaseFrames>=Pt.pinchReleaseFrames)return d.pinchLatched=!1,d.pinchFrames=0,d.pinchReleaseFrames=0,d.holdCandidate=null,d.holdMs=0,"PINCH_END"}if(we&&!d.pinchLatched){if(d.pinchFrames++,d.pinchFrames>=Pt.pinchFrames)return d.pinchLatched=!0,d.pinchFrames=0,d.pinchReleaseFrames=0,d.holdCandidate=null,d.holdMs=0,"PINCH_START"}else we||(d.pinchFrames=0);if(d.lockedMode){let Ae=null;if(w?Ae="TREE":V?Ae="GALAXY":N?Ae="HEART":z&&a.mode!=="HEART"&&!(a.mode==="GALAXY"&&B)&&(Ae="SCATTER"),we||d.pinchLatched||!w&&U||!Ae||Ae===d.lockedMode)return d.holdMs=Math.max(0,d.holdMs-_*1.8),d.holdMs===0&&(d.holdCandidate=null),null;if(d.holdCandidate!==Ae&&(d.holdCandidate=Ae,d.holdMs=0),d.holdMs=Math.min(Pt.switchHoldMs,d.holdMs+_),d.holdMs>=Pt.switchHoldMs){let Ie=Ae;return d.lockedMode=Ie,a.gestureLock=Ie,d.holdCandidate=null,d.holdMs=0,a.gestureNotice="已切换到“"+(ep[Ie]||Ie)+"”",a.gestureNoticeUntil=performance.now()+1600,Ie}return null}if(we||d.pinchLatched)return null;if(U&&!w)return d.fistFrames=Math.max(0,d.fistFrames-1),d.openFrames=0,d.heartFrames=0,d.galaxyFrames=0,null;let Te=Ae=>(d.lockedMode=Ae,a.gestureLock=Ae,d.holdCandidate=null,d.holdMs=0,a.gestureNotice="",a.gestureNoticeUntil=0,Ae);if(w)return d.fistFrames=Math.min(Pt.fistFrames+1,d.fistFrames+1),d.openFrames=0,d.heartFrames=0,d.galaxyFrames=0,d.fistFrames>=Pt.fistFrames?Te("TREE"):null;if(d.fistFrames=Math.max(0,d.fistFrames-1),N)return d.heartFrames++,d.openFrames=0,d.galaxyFrames=0,d.heartFrames>=Pt.heartFrames?(d.pinchLatched=!1,Te("HEART")):null;if(d.heartFrames=0,V)return d.galaxyFrames++,d.openFrames=0,d.galaxyFrames>=Pt.galaxyFrames?Te("GALAXY"):null;if(d.galaxyFrames=0,z&&a.mode==="HEART")return d.openFrames=0,null;if(z&&!(a.mode==="GALAXY"&&B)){if(d.openFrames++,d.openFrames>=Pt.openFrames)return d.pinchLatched=!1,Te("SCATTER")}else d.openFrames=0;return null},wh=function(d,x){return Th.set(1-2*d.x,1-2*d.y,.5).unproject(v).sub(v.position).normalize(),x.copy(v.position).addScaledVector(Th,Xn.depth)},np=function(d,x,S){let E,I,_;return d===2?(E=S?1:0,I=S?.86:0,_=S?.55:0):d===1?(E=S?1:.86,I=S?.72:.68,_=S?.3:.42):(E=S?.48:.42,I=S?.72:.66,_=S?1:.98),[E*x,I*x,_*x]},ip=function(){if(Xn.group)return;let d=new Kt;for(let w of tp){let N=new St;N.setAttribute("position",new xt(new Float32Array(Xn.max*3),3).setUsage(ci)),N.setAttribute("color",new xt(new Float32Array(Xn.max*3),3).setUsage(ci)),N.setDrawRange(0,0);let V=new ss(N,new ya({vertexColors:!0,transparent:!0,opacity:.55,blending:ft,depthTest:!1,depthWrite:!1,toneMapped:!1})),z=new Vn(N,new Un({size:.3,map:_e,vertexColors:!0,transparent:!0,blending:ft,depthTest:!1,depthWrite:!1,sizeAttenuation:!0,toneMapped:!1}));V.frustumCulled=z.frustumCulled=!1,V.renderOrder=901,z.renderOrder=901;let B=new Yt(new Xt({map:_e,color:12181247,transparent:!0,opacity:.8,blending:ft,depthTest:!1,depthWrite:!1,toneMapped:!1}));B.renderOrder=902,B.visible=!1,d.add(V,z,B),Xn.traces.push({tip:w,geo:N,line:V,dots:z,halo:B,pts:[]})}let x=new St;x.setAttribute("position",new xt(new Float32Array(wi.length*6),3).setUsage(ci)),x.setAttribute("color",new xt(new Float32Array(wi.length*6),3).setUsage(ci));let S=new Lo(x,new ya({vertexColors:!0,transparent:!0,opacity:.3,blending:ft,depthTest:!1,depthWrite:!1,toneMapped:!1}));S.frustumCulled=!1,S.renderOrder=901,S.visible=!1,d.add(S);let E=new St;E.setAttribute("position",new xt(new Float32Array(wi.length*Na*3),3).setUsage(ci)),E.setAttribute("color",new xt(new Float32Array(wi.length*Na*3),3).setUsage(ci));let I=new Vn(E,new Un({size:.12,map:_e,vertexColors:!0,transparent:!0,blending:ft,depthTest:!1,depthWrite:!1,sizeAttenuation:!0,toneMapped:!1}));I.frustumCulled=!1,I.renderOrder=902,I.visible=!1,d.add(I);let _=new St;_.setAttribute("position",new xt(new Float32Array(63),3).setUsage(ci)),_.setAttribute("color",new xt(new Float32Array(63),3).setUsage(ci));let U=new Vn(_,new Un({size:.24,map:_e,vertexColors:!0,transparent:!0,blending:ft,depthTest:!1,depthWrite:!1,sizeAttenuation:!0,toneMapped:!1}));U.frustumCulled=!1,U.renderOrder=902,U.visible=!1,d.add(U),y.add(d),Xn.group=d,Xn.bones=S,Xn.beads=I,Xn.joints=U,window.LIGHT_PAINT=Xn},Ah=function(d,x){let S=Xn;if(!S.group)return;if(!d){S.lastSeen=0;return}let E=performance.now();S.lastSeen=E,S.fingerHeart=!!(x&&x.fingerHeart),x&&x.extension&&(S.ext=x.extension);let I=Math.hypot((d[5].x-d[17].x)*2,(d[5].y-d[17].y)*2);S.palm=Math.max(.5,I*S.depth*Math.tan(v.fov*Math.PI/360));let _=S.joints.geometry.attributes.position.array;for(let U=0;U<21;U++)wh(d[U],sr),_[U*3]=sr.x,_[U*3+1]=sr.y,_[U*3+2]=sr.z;S.joints.geometry.attributes.position.needsUpdate=!0;for(let U of S.traces){wh(d[U.tip],sr);let w=U.pts[U.pts.length-1];(!w||w.p.distanceToSquared(sr)>.004)&&(U.pts.push({p:sr.clone(),t:E}),U.pts.length>S.max&&U.pts.shift())}},rp=function(){let d=Xn;if(!d.group)return;let x=performance.now(),S=x-d.lastSeen<160,E=d.life*1e3;for(let z of d.traces){for(;z.pts.length&&x-z.pts[0].t>E;)z.pts.shift();let B=z.pts.length,se=z.geo.attributes.position.array,Z=z.geo.attributes.color.array;for(let we=0;we<B;we++){let Te=z.pts[we],Ae=Math.pow(Math.max(0,1-(x-Te.t)/E),1.6);se[we*3]=Te.p.x,se[we*3+1]=Te.p.y,se[we*3+2]=Te.p.z,Z[we*3]=.52*Ae,Z[we*3+1]=.76*Ae,Z[we*3+2]=Ae}z.geo.setDrawRange(0,B),z.geo.attributes.position.needsUpdate=!0,z.geo.attributes.color.needsUpdate=!0,z.dots.material.size=Math.max(.04,d.palm*.07);let ce=z.pts[B-1];if(z.halo.visible=S&&!!ce,ce){z.halo.position.copy(ce.p);let we=d.palm*.26;z.halo.scale.set(we,we,1)}}if(d.bones.visible=d.beads.visible=d.joints.visible=S,!S)return;let I=d.joints.geometry.attributes.position.array,_=d.bones.geometry.attributes.position.array,U=d.bones.geometry.attributes.color.array,w=d.beads.geometry.attributes.position.array,N=d.beads.geometry.attributes.color.array;for(let z=0;z<wi.length;z++){let B=wi[z][0],se=wi[z][1],Z=wi[z][2],ce=wi[z][3],we=I[B*3],Te=I[B*3+1],Ae=I[B*3+2],Ie=I[se*3],ze=I[se*3+1],Qe=I[se*3+2],Ne=ce>=0?.25+.75*Math.min(1,Math.max(0,d.ext[ce]||0)):d.fingerHeart?1:.55,je=np(Z,Ne,d.fingerHeart);_[z*6]=we,_[z*6+1]=Te,_[z*6+2]=Ae,_[z*6+3]=Ie,_[z*6+4]=ze,_[z*6+5]=Qe;for(let Se=0;Se<2;Se++)U[z*6+Se*3]=je[0],U[z*6+Se*3+1]=je[1],U[z*6+Se*3+2]=je[2];for(let Se=1;Se<=Na;Se++){let Le=Se/(Na+1),ke=(z*Na+(Se-1))*3;w[ke]=we+(Ie-we)*Le,w[ke+1]=Te+(ze-Te)*Le,w[ke+2]=Ae+(Qe-Ae)*Le,N[ke]=je[0],N[ke+1]=je[1],N[ke+2]=je[2]}}d.bones.geometry.attributes.position.needsUpdate=!0,d.bones.geometry.attributes.color.needsUpdate=!0,d.beads.geometry.attributes.position.needsUpdate=!0,d.beads.geometry.attributes.color.needsUpdate=!0;let V=d.joints.geometry.attributes.color.array;for(let z=0;z<21;z++){let B=z===4||z===8||z===12||z===16||z===20?1:.7;V[z*3]=B,V[z*3+1]=(d.fingerHeart?.74:.5)*B,V[z*3+2]=(d.fingerHeart?.36:.66)*B}d.joints.geometry.attributes.color.needsUpdate=!0,d.joints.material.size=Math.max(.05,d.palm*(d.fingerHeart?.1:.09)),d.beads.material.size=Math.max(.03,d.palm*.055)},Rh=function(){let d=null,x=1/0,S=a.hand.detected?a.hand.sx:0,E=a.hand.detected?a.hand.sy:0;return L.filter(I=>I.type==="PHOTO").forEach(I=>{I.mesh.updateMatrixWorld();let _=new D;I.mesh.getWorldPosition(_);let U=_.project(v),w=Math.hypot(U.x-S,U.y+E);U.z>-1&&U.z<1&&w<x&&(x=w,d=I.mesh)}),d},ap=function(){if(a.dragging||a.mode!=="GALAXY")return!1;let d=Rh();return d?(a.focusTarget===d&&(a.focusTarget=null),a.dragging=!0,a.dragMesh=d,a.dragStart=performance.now(),a.dragStartX=a.hand.sx,a.dragStartY=a.hand.sy,a.dragMoved=0,!0):!1},or=function(d){if(!a.dragging)return;a.dragging=!1;let x=a.dragMesh;a.dragMesh=null;let E=performance.now()-a.dragStart<450||a.dragMoved<.12;d&&x&&E?(setMode("FOCUS"),a.focusType=0,a.focusTarget=x,Dn(),ln()):x&&a.mode==="FOCUS"&&setMode("SCATTER")},Ch=function(d,x){let S=document.getElementById("gesture-badge");if(!S)return;let E="未检测到手",I=Ir.movingSlot>=0,_=Ir.poseActive,U=d&&d.fingerHeart||x&&x.fingerHeart,w=a.mode==="GALAXY"&&ws.active&&performance.now()-ws.lastMoveAt<260,N=a.mode==="GALAXY"&&!!d!=!!x&&!!(d&&d.open&&d.palmFacing||x&&x.open&&x.palmFacing),V=a.mode==="SCATTER"||a.mode==="HEART"?As.zone:"";if(I?E="☝ 左右滑动换照片":(a.mode==="FOCUS"||a.mode==="GALAXY")&&_&&(!U||a.mode==="FOCUS")?E="☝ 食指左右滑":w?E="✋ 手心上下左右移画面":N?E="✋ 掌心朝镜头 · 上下左右移画面":V==="out"?E="🤏 五指捏合 · 缩小":V==="in"?E="🖐 五指张开 · 放大":V==="mid"?E="🤏 五指开合缩放":d&&d.fist||x&&x.fist?E="握拳":d&&x&&d.open&&x.open?E="双手张开":U?E="比心 🫰":d&&d.pinchRatio<Pt.pinchStartRatio||x&&x.pinchRatio<Pt.pinchStartRatio?E="捏合":d&&d.open||x&&x.open?E="张手":(d||x)&&(E="手掌"),a.gestureLock&&E!=="未检测到手"){let z=Wn,B="";z&&z.holdCandidate&&z.holdCandidate!==z.lockedMode&&z.holdMs>60&&(B=" "+Math.min(99,Math.round(z.holdMs/Pt.switchHoldMs*100))+"%"),E="🔒 "+E+B}S.innerText!==E&&(S.innerText=E),S.classList.toggle("show",xn==="ready")},Ph=function(d){let x=d.landmarks&&d.landmarks[0],S=d.landmarks&&d.landmarks[1],E=cl(x,0,d.handednesses&&d.handednesses[0]),I=cl(S,1,d.handednesses&&d.handednesses[1]),_=performance.now();bh(ws,E,I,x,S,_),Sh(As,E,I,x,S,v.position.z,_);let U=Eh(Ir,E,I,x,S,_);if(Ch(E,I),U&&(U.direction==="NEXT"?focusNextPhoto():focusPrevPhoto())&&(a.gestureNotice=U.direction==="NEXT"?"☝ 已切换到下一张照片":"☝ 已切换到上一张照片",a.gestureNoticeUntil=performance.now()+1500,Da(Wn),ln()),!E&&!I){pl(Wn,null,null)==="HANDS_LOST"&&(a.hand.detected=!1,a.hand2.detected=!1,a.hand2.span=0,a.hand2.pinchSpan=0,a.hand.smoothInit=!1,or(!1),Ah(null));return}a.hand.detected=!0,a.hand2.detected=!!(E&&I);let w=a.dragging?Pt.pinchEndRatio:Pt.pinchStartRatio,N=E&&E.pinchRatio<w?x:I&&I.pinchRatio<w?S:null,V=N||x||S,z=N?N===x?E:I:E||I,B=N?{x:(V[4].x+V[8].x)/2,y:(V[4].y+V[8].y)/2}:V[9];if(a.hand.x=(B.x-.5)*2,a.hand.y=(B.y-.5)*2,a.hand.smoothInit||(a.hand.sx=a.hand.x,a.hand.sy=a.hand.y,a.hand.smoothInit=!0),a.hand.sx+=(a.hand.x-a.hand.sx)*.35,a.hand.sy+=(a.hand.y-a.hand.sy)*.35,a.mode==="HEART"&&!a.dragging&&bi.set(a.hand.sx*10,-a.hand.sy*6,0),a.dragging){let ce=a.hand.sx-a.dragStartX,we=a.hand.sy-a.dragStartY;a.dragMoved=Math.max(a.dragMoved,Math.hypot(ce,we))}let se=a.mode==="FOCUS"&&Ir.poseActive||a.mode==="GALAXY"&&(Ir.movingSlot>=0||!!(U&&U.direction));if(se){let ce=Wn.lockedMode||a.gestureLock;Da(Wn),Wn.lockedMode=ce}let Z=se?null:pl(Wn,E,I);if(window.__GESTURE_TRACE&&((window.__GESTURE_TRACE_LOG||(window.__GESTURE_TRACE_LOG=[])).push([Math.round(performance.now()),Z||"-",E?[+E.average.toFixed(2),E.fist?1:0,E.open?1:0,E.fingerHeart?1:0]:null,I?[+I.average.toFixed(2),I.fist?1:0,I.open?1:0,I.fingerHeart?1:0]:null,Wn.fistFrames,Wn.openFrames,Math.round(Wn.holdMs),Wn.lostFrames,a.mode,a.gestureLock]),window.__GESTURE_TRACE_LOG.length>240&&window.__GESTURE_TRACE_LOG.shift()),Z==="HANDS_LOST"?or(!1):Z==="TREE"?(or(!1),a.mode!=="TREE"&&setMode("TREE",!0),a.lastSwitch=_,ln()):Z==="SCATTER"?(or(!1),a.mode!=="SCATTER"&&setMode("SCATTER",!0),a.lastSwitch=_,ln()):Z==="HEART"?(or(!1),a.mode!=="HEART"&&setMode("HEART",!0),a.lastSwitch=_,ln()):Z==="GALAXY"?(or(!1),a.mode!=="GALAXY"&&setMode("GALAXY",!0),a.lastSwitch=_,ln()):Z==="PINCH_START"?yh(E,I)&&ap():Z==="PINCH_END"&&a.dragging&&or(!0),E&&I&&(a.mode==="GALAXY"||a.mode==="HEART")){let ce=Math.abs(x[0].x-S[0].x),we=E.pinchRatio<.58,Te=I.pinchRatio<.58,Ae=a.mode==="HEART"&&nt?20:16,Ie=a.mode==="HEART"?nt?88:90:nt?88:80;if(we&&Te){a.hand2.span=0;let ze={x:(x[4].x+x[8].x)/2,y:(x[4].y+x[8].y)/2},Qe={x:(S[4].x+S[8].x)/2,y:(S[4].y+S[8].y)/2},Ne=Math.hypot(ze.x-Qe.x,ze.y-Qe.y);a.hand2.pinchSpan>0&&(a.camZ=Math.max(Ae,Math.min(Ie,(a.camZ!=null?a.camZ:v.position.z)-(Ne-a.hand2.pinchSpan)*60))),a.hand2.pinchSpan=Ne}else if(a.mode==="GALAXY"&&E.open&&I.open){if(a.hand2.pinchSpan=0,a.hand2.span>0){let ze=ce-a.hand2.span;a.camZ=Math.max(Ae,Math.min(Ie,(a.camZ!=null?a.camZ:v.position.z)-ze*52))}a.hand2.span=ce}else a.hand2.pinchSpan=0,a.hand2.span=0}else a.hand2.span=0,a.hand2.pinchSpan=0;Ah(V,z)},Lh=function(){requestAnimationFrame(Lh);let d=Math.min(ie.getDelta(),.05),x=ie.getElapsedTime();if(ys(),dh(),Et(x,d),Ue&&j){Ue.getByteFrequencyData(Ge);let w=0;for(let V=2;V<14;V++)w+=Ge[V];let N=Math.min(1,w/12/150);Je+=(N-Je)*Math.min(1,d*6)}else Je+=(0-Je)*Math.min(1,d*2.5);if(X&&a.mode==="TREE"){X.visible=!0;for(let w=0;w<r.snow.count;w++){X.getMatrixAt(w,H.matrix),H.matrix.decompose(H.position,H.quaternion,H.scale);let N=q[w];H.position.y-=N.vy*r.snow.speed*d,H.position.x+=Math.sin(x*.5+w)*2.5*d,H.position.z+=Math.cos(x*.3+w)*1.5*d,H.rotation.x+=N.rx*d,H.rotation.y+=N.ry*d,H.rotation.z+=N.rz*d,H.position.y<-25&&(H.position.y=40,H.position.x=(Math.random()-.5)*r.snow.range,H.position.z=(Math.random()-.5)*r.snow.range),H.updateMatrix(),X.setMatrixAt(w,H.matrix)}X.instanceMatrix.needsUpdate=!0}else X&&(X.visible=!1);if(s.x!==0||s.y!==0){let w=r.interaction.rotationSpeed*2;a.rotation.x+=s.x*w*d,a.rotation.y+=s.y*w*d}else if(a.mode==="SCATTER"&&a.hand.detected&&!a.dragging&&!As.active){let N=r.interaction.rotationSpeed;a.hand.x>.3?a.rotation.y-=N*d*(a.hand.x-.3):a.hand.x<-.3&&(a.rotation.y-=N*d*(a.hand.x+.3)),a.hand.y<-.3?a.rotation.x+=N*d*(-a.hand.y-.3):a.hand.y>.3&&(a.rotation.x-=N*d*(a.hand.y-.3))}else a.mode==="TREE"?(a.rotation.y+=.3*d,a.rotation.x+=(0-a.rotation.x)*2*d):a.mode==="GALAXY"?a.rotation.y+=.06*d:a.rotation.y+=.1*d;a.mode==="HEART"&&di.lerp(bi,1-Math.exp(-4*d));let S=a.mode==="TREE"?"tree":a.mode==="HEART"?"heart":"glow";window.__particleBlendMode!==S&&(window.__particleBlendMode=S,Y.forEach(w=>{if(w.isDust)return;let N=w.mesh.material,V=S!=="glow";N.blending=V?Ea:ft,N.opacity=V?w.baseOpacity*(S==="heart"?.9:.96):w.baseOpacity,N.needsUpdate=!0}));let E=nt?68:48,I=E;a.mode==="GALAXY"&&(I=E*.62),a.camZ!=null&&(I=a.camZ),v.position.z+=(I-v.position.z)*(1-Math.exp(-2.4*d));let _=Number.isFinite(a.camX)?a.camX:0;v.position.x+=(_-v.position.x)*(1-Math.exp(-3.2*d));let U=(nt?1:2)+(Number.isFinite(a.camY)?a.camY:0);v.position.y+=(U-v.position.y)*(1-Math.exp(-3.2*d)),P.rotation.y=a.rotation.y,P.rotation.x=a.rotation.x,P.updateMatrixWorld(!0),v.updateMatrixWorld(),P.getWorldQuaternion(Xe).invert(),Ve.copy(Xe).multiply(v.quaternion),J=tn.lerp(J,a.mode==="TREE"?1:0,1-Math.exp(-5*d)),$.forEach(w=>{w.visible=J>.01,w.material.opacity=w.userData.baseOpacity*J*(1+Je*.25),w.userData.bough&&(w.rotation.z=w.userData.baseTilt+Math.sin(x*1.45+w.userData.phase)*.01+Je*(.022*Math.sin(x*3.1+w.userData.phase)+.01))}),fe.forEach(w=>{w.visible=J>.01&&He.ground>.01,w.material&&(w.material.opacity=w.userData.baseOpacity*J*He.ground),w.userData.spin&&(w.rotation.y=x*w.userData.spin)}),oe&&(oe.visible=J>.01&&He.heart>.01,oe.scale.setScalar(J*He.heart*(1+.05*Math.sin(x*2.2)))),ge.forEach(w=>{let N=w.userData,V=J>.01&&He.heart>.01;w.visible=V,V&&(w.material.opacity=N.baseOpacity*J*He.heart*(.92+.08*Math.sin(x*1.8+N.phase)),w.position.y=N.baseY+Math.sin(x*1.15+N.phase)*.07,w.material.rotation=N.baseRotation+Math.sin(x*.75+N.phase)*.045)}),A.forEach(w=>{let N=w.userData,V=J>.01&&He.heart>.01;if(w.visible=V,!V)return;let z=x*N.speed+N.phase;w.position.set(Math.cos(z)*N.radius,N.height+Math.sin(x*.9+N.tw)*.32,Math.sin(z)*N.radius);let B=.78+.22*Math.sin(x*2.6+N.tw)+Je*.3;w.scale.set(N.baseScale*B,N.baseScale*B,1),w.material.opacity=.9*J*He.heart*(.72+.28*Math.sin(x*3.1+N.tw*2))}),ne&&(ne.visible=J>.01,ne.scale.setScalar(1.05*J)),L.forEach(w=>w.update(d,a.mode,a.focusTarget)),Y.forEach(w=>{w.mesh.instanceMatrix.needsUpdate=!0,w.mesh.material.opacity=w.baseOpacity*(w.isDust?He.dust:1)*(a.mode==="TREE"&&!w.isDust?1.06:a.mode==="HEART"&&!w.isDust?.9:1)}),rp(),T.render()};window.__TREE_APP_BOOTED__=!0;let n=null,e=null,t="GrandTreeDB_v17_Clean",i=null,r={colors:{bg:1917756,champagneGold:16767114,deepGreen:2315582,accentRed:13189941},particles:{count:52e3,dustCount:2200,treeHeight:25.5,treeRadius:13},snow:{count:420,range:68,speed:2.6,sizeBase:.05,sizeVar:.11},camera:{z:46},interaction:{rotationSpeed:1.4,grabRadius:.25}},a={mode:"TREE",focusTarget:null,focusType:0,hand:{detected:!1,x:0,y:0,sx:0,sy:0,smoothInit:!1},hand2:{detected:!1,span:0,pinchSpan:0},rotation:{x:0,y:0},uiVisible:!0,cameraVisible:!0,dragging:!1,dragMesh:null,dragStart:0,dragStartX:0,dragStartY:0,dragMoved:0,camX:0,camY:0,camZ:null,lastSwitch:0,gestureLock:null,gestureNotice:"",gestureNoticeUntil:0},s={x:0,y:0},o={style1:{font:"'Ma Shan Zheng', 'STKaiti', 'KaiTi', cursive",spacing:"4px",shadow:"2px 2px 8px rgba(180,50,50,0.8)",transform:"none"},style2:{font:"'Cinzel', 'Times New Roman', serif",spacing:"6px",shadow:"0 0 20px rgba(255,215,0,0.5)",transform:"none"},style3:{font:"'Great Vibes', 'Snell Roundhand', cursive",spacing:"1px",shadow:"0 0 15px rgba(255,200,255,0.7)",transform:"none"},style4:{font:"'Monoton', 'Impact', cursive",spacing:"1px",shadow:"0 0 10px #fff",transform:"none"},style5:{font:"'Abril Fatface', 'Georgia', serif",spacing:"0px",shadow:"0 5px 15px rgba(0,0,0,0.8)",transform:"none"}},l,y,v,M,T,P,L=[],O=new Kt,X,H=new jt,q=[],ie=new Sa,k,ee,ae,_e,Ce,ue,le,me,te,he,pe,C,R,W,re,G,K=new Audio;K.loop=!0;let j=!1,Y=[],$=[],fe=[],ge=[],A=[],oe,ne,J=1,ye=null,Re=null,Ue=null,Ge=null,Je=0,Ve=new kn,Xe=new kn,ct=new D,qt=new D,Ke=new D,At=new D,mt=new D,Tr=new D,di=new D,bi=new D,Cn=new D,gn=new D,He={active:!1,start:0,tree:1,ribbon:1,heart:1,ground:1,dust:1,photos:1,codeLines:[],codeTyped:-1,line1:"",line2:"",line2Opacity:.88};window.focusPhotoById=d=>{let x=L.find(S=>S.type==="PHOTO"&&String(S.photoId)===String(d));return x?(setMode("FOCUS"),a.focusType=0,a.focusTarget=x.mesh,Dn(),ln(),!0):!1},window.focusNextPhoto=()=>{let d=L.filter(S=>S.type==="PHOTO");if(!d.length)return!1;let x=d.findIndex(S=>S.mesh===a.focusTarget);return focusPhotoById(d[(x+1)%d.length].photoId)},window.focusPrevPhoto=()=>{let d=L.filter(E=>E.type==="PHOTO");if(!d.length)return!1;let x=d.findIndex(E=>E.mesh===a.focusTarget),S=x<0?d.length-1:(x-1+d.length)%d.length;return focusPhotoById(d[S].photoId)};async function on(){i&&(document.body.classList.add("exported-mode"),r=i.config,setTimeout(()=>ir(i.text.fontKey,i.text.line1,i.text.line2,i.text.size,i.text.color),100)),ve(),bs(),xs(),F(),Me(),vt(),ip(),bn(),pn(),yt(),Rt(),de(),setupEvents(),Lh(),Xu({isMobile:nt,onFinish:Jn,onReveal:Jn,getSkeleton:_s});let d=document.getElementById("loader");d&&(d.style.opacity=0,setTimeout(()=>d.remove(),500));try{await c(),i||xi();let x=await p();x?.length>0&&(O.clear(),L=L.filter(E=>E.type!=="PHOTO"),x.forEach(E=>_t(E.data,E.id)));let S=await b();S&&(K.src=URL.createObjectURL(S),i&&document.body.addEventListener("click",()=>{j||toggleMusicPlay()},{once:!0}),Ei(!1))}catch(x){console.warn(x)}nt?Cr():setTimeout(()=>{vn==="idle"&&al()},700),gs(),setMode("TREE"),vs()}window.toggleUI=()=>{a.uiVisible=!a.uiVisible,document.getElementById("left-sidebar").classList.toggle("panel-hidden",!a.uiVisible),document.querySelector(".bottom-left-panel").classList.toggle("panel-hidden",!a.uiVisible),document.getElementById("toggle-ui-btn").textContent=a.uiVisible?"⚙ 收起设置":"⚙ 设置",document.getElementById("dock-settings").classList.toggle("active",a.uiVisible)},window.toggleCameraDisplay=()=>{a.cameraVisible=!a.cameraVisible,document.getElementById("webcam-wrapper").classList.toggle("camera-hidden",!a.cameraVisible)},window.toggleFullScreen=()=>{document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen()},window.finishCyberIntro=Jn,window.updateTextConfig=()=>{let d=document.getElementById("font-select").value,x=document.getElementById("input-line1").value,S=document.getElementById("input-line2").value,E=document.getElementById("slider-fontsize").value,I=document.getElementById("color-picker").value;localStorage.setItem("v16_text_config",JSON.stringify({fontKey:d,line1:x,line2:S,size:E,color:I})),ir(d,x,S,E,I)},window.toggleMusicPlay=()=>{if(!K.src)return alert("请先上传音乐");j?(K.pause(),j=!1):(Si(),K.play(),j=!0),Ei(j)},window.replayMusic=()=>{K.src&&(Si(),K.currentTime=0,K.play(),j=!0,Ei(!0))},window.updateVolume=d=>{K.volume=d/100},window.updateRotationSpeed=d=>{r.interaction.rotationSpeed=parseFloat(d)},window.setMode=function(d,x=!1){if(He.active&&Jn(),!x){a.gestureLock=null,a.gestureNotice="",a.gestureNoticeUntil=0;let E=window.__treeDebug&&window.__treeDebug.gestureState;E&&(E.lockedMode=null,Da(E))}let S=a.mode;a.mode=d,a.focusTarget=null,a.camX=0,a.camY=0,a.camZ=null,a.hand2.span=0,a.hand2.pinchSpan=0,a.dragging=!1,a.dragMesh=null,d==="HEART"&&(di.set(0,0,0),bi.set(0,0,0),S!=="HEART"&&(a.rotation.x=0,a.rotation.y=0)),document.getElementById("dock-tree")?.classList.toggle("active",d==="TREE"),document.getElementById("dock-scatter")?.classList.toggle("active",d==="SCATTER"),document.getElementById("dock-heart")?.classList.toggle("active",d==="HEART"),document.getElementById("dock-galaxy")?.classList.toggle("active",d==="GALAXY"),document.getElementById("dock-photo")?.classList.toggle("active",d==="FOCUS"),Dn(),ln()},window.triggerPhotoGrab=()=>{He.active&&Jn(),a.focusType=Math.floor(Math.random()*4);let d=Rh();return d?(setMode("FOCUS"),a.focusTarget=d,Dn(),!0):!1},window.startRotate=d=>{d==="up"&&(s.x=-1),d==="down"&&(s.x=1),d==="left"&&(s.y=-1),d==="right"&&(s.y=1)},window.stopRotate=()=>{s={x:0,y:0}},window.resetRotation=()=>{a.rotation={x:0,y:0},a.mode!=="TREE"&&setMode("TREE")},window.setupEvents=function(){window.addEventListener("resize",()=>{v.aspect=window.innerWidth/window.innerHeight,v.updateProjectionMatrix(),M.setSize(window.innerWidth,window.innerHeight),T.setSize(window.innerWidth,window.innerHeight)}),document.getElementById("file-input").addEventListener("change",d=>{let x=d.target.files;x.length&&Array.from(x).forEach(S=>{let E=new FileReader;E.onload=I=>{let _=I.target.result,U=h(_);_t(_,U)},E.readAsDataURL(S)})}),document.getElementById("music-input").addEventListener("change",d=>{let x=d.target.files[0];x&&(g(x),K.src=URL.createObjectURL(x),Si(),K.play().then(()=>{j=!0,Ei(!0)}).catch(console.error))}),window.addEventListener("keydown",d=>{if(d.target.tagName==="INPUT"||d.target.tagName==="TEXTAREA"||d.target.tagName==="SELECT")return;let x=d.key.toLowerCase(),S=d.code;x==="h"&&window.toggleUI(),S==="Space"&&(d.preventDefault(),setMode("TREE")),x==="z"&&setMode("SCATTER"),x==="x"&&triggerPhotoGrab(),x==="c"&&setMode("HEART"),x==="v"&&setMode("GALAXY"),S==="ArrowUp"&&(s.x=-1),S==="ArrowDown"&&(s.x=1),S==="ArrowLeft"&&(s.y=-1),S==="ArrowRight"&&(s.y=1)}),window.addEventListener("keyup",d=>{let x=d.code;["ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(x)&&(s={x:0,y:0})})},window.updateSnowSettings=()=>{r.snow.sizeBase=parseFloat(document.getElementById("slider-snow-size").value),r.snow.count=parseInt(document.getElementById("slider-snow-count").value),yt()},window.updateSnowSpeed=d=>{r.snow.speed=parseFloat(d)};class zt{constructor(x,S,E=!1){this.mesh=x,this.type=S,this.isDust=E,this.posTree=new D,this.posScatter=new D,this.posHeart=new D,this.posGalaxy=new D,this.baseScale=x.scale.x,this.photoId=null,this.batch=null,this.instanceIndex=-1,this.seed=Math.random(),this.twinkle=Math.random()*Math.PI*2;let I=S==="PHOTO"?.3:2;this.spinSpeed=new D((Math.random()-.5)*I,(Math.random()-.5)*I,(Math.random()-.5)*I),this.calcPos()}calcPos(){let x=r.particles.treeHeight;if(this.type==="PHOTO"){let E=L.filter(w=>w.type==="PHOTO").length,I=.12+E%8*.108,_=E*2.399+.58,U=r.particles.treeRadius*Math.pow(1-I,.82)+.95;this.posTree.set(Math.cos(_)*U,(I-.5)*x,Math.sin(_)*U)}else{let I=Array.from({length:9},(Ne,je)=>Math.pow(.12+.88*(1-je/8),1.3)),_=I.reduce((Ne,je)=>Ne+je,0),U=this.seed*_,w=0;for(;w<8&&(U-=I[w])>0;)w++;let N=w/8,V=-x/2+3.8+N*(x-4.5),z=4-N*1.1,B=Math.random()<.36;this.isRim=B;let se=Math.random()*Math.PI*2,Z=r.particles.treeRadius*Math.pow(1-N,.86)+.18,ce=.86+.13*Math.sin(se*6+w*1.7)+.075*Math.sin(se*11-w),we=Math.random()<.62,Te=B?.88+Math.random()*.16:we?.7+Math.random()*.28:Math.sqrt(Math.random())*.74,Ae=Z*Te*ce,Ie=(Math.sin(se*6+w*1.7)*.3+Math.sin(se*11-w)*.13)*Te,ze=B?Math.abs(Math.sin(se*6+w*1.7))*z*.14:0,Qe=B?V-z*(.94+Math.random()*.13)+Ie-ze:V-z*Te*(.82+Math.random()*.18)+Ie+(Math.random()-.5)*.1;if(this.posTree.set(Math.cos(se)*Ae,Qe,Math.sin(se)*Ae),!B&&Math.random()<.24){let Ne=Math.pow(Math.random(),1.35),je=Math.random()*Math.PI*2,Se=r.particles.treeRadius*Math.pow(1-Ne,.86)*Math.sqrt(Math.random())*.82;this.posTree.set(Math.cos(je)*Se,-x/2+Ne*x,Math.sin(je)*Se)}}let S=Math.random()*Math.PI*2;if(this.isDust){let E=24+Math.random()*38;this.posScatter.set(Math.cos(S)*E,Math.sin(S)*E*.68,-12-Math.random()*48)}else{let E=9+Math.random()*13,I=Math.acos(2*Math.random()-1);this.posScatter.set(E*Math.sin(I)*Math.cos(S),E*Math.sin(I)*Math.sin(S),E*Math.cos(I))}if(this.type==="PHOTO"){let I=L.filter(U=>U.type==="PHOTO").length*2.4+.6,_=r.particles.treeRadius*1.55+2.2;this.posHeart.set(Math.cos(I)*_,Math.sin(I*1.3)*3.2+1.6,Math.sin(I)*_)}else{let E=r.particles.treeHeight/3.35,I=(Z,ce,we)=>{let Te=Z*Z+2.25*we*we+ce*ce-1;return Te*Te*Te-Z*Z*ce*ce*ce-.1125*we*we*ce*ce*ce},_=0,U=0,w=0,N=0;do _=Math.random()*2-1,U=Math.random()*2-1,w=Math.random()*2-1,N=_*_+U*U+w*w;while(N>1||N<1e-6);let V=1/Math.sqrt(N);_*=V,U*=V,w*=V;let z=.02,B=2;for(let Z=0;Z<16;Z++){let ce=(z+B)*.5;I(_*ce,U*ce,w*ce)<=0?z=ce:B=ce}let se=z*(.86+.14*Math.pow(Math.random(),.6));this.posHeart.set(_*se*E,U*se*E+2.2,w*se*E)}{let E=Math.random()*Math.PI*2;if(this.isDust){let I=30+Math.random()*46;this.posGalaxy.set(Math.cos(E)*I,(Math.random()-.5)*24,Math.sin(E)*I*.6-8)}else if(this.type==="PHOTO"){let I=19+Math.random()*22;this.posGalaxy.set(Math.cos(E)*I,(Math.random()-.5)*15,Math.sin(E)*I*.72-4)}else{let I=15+Math.pow(Math.random(),.72)*42;this.posGalaxy.set(Math.cos(E)*I,(Math.random()-.5)*11+Math.sin(E*3)*1.8,Math.sin(E)*I*.8-6)}}}update(x,S,E){let I=a.dragMesh===this.mesh,_=!I&&S==="FOCUS"&&this.mesh===E,U=1,w=this.posTree;if(this.isDust?w=S==="GALAXY"?this.posGalaxy:this.posScatter:I?(Ke.set(a.hand.sx,-a.hand.sy,.5).unproject(v).sub(v.position).normalize(),At.copy(v.position).addScaledVector(Ke,nt?16:21),w=P.worldToLocal(At)):S==="HEART"?w=Cn.copy(this.posHeart).add(di):S==="GALAXY"?w=this.posGalaxy:(S==="SCATTER"||S==="FOCUS"&&!_)&&(w=this.posScatter),_&&(ct.set(0,.4,-13.5),v.localToWorld(ct),w=P.worldToLocal(ct)),S==="TREE"&&!He.active&&!this.isDust&&this.type!=="PHOTO"&&!I){let z=r.particles.treeHeight,B=tn.clamp((this.posTree.y+z/2)/z,0,1),se=ie.elapsedTime,Z=(.05+Je*.5)*(.25+B*.75);gn.set(this.posTree.x+Math.sin(se*2.1+this.twinkle*4+B*3)*Z,this.posTree.y+Math.sin(se*1.6+this.twinkle*2.6)*Z*.35,this.posTree.z+Math.cos(se*1.7+this.twinkle*3+B*2.2)*Z*.7),w=gn}if(He.active&&S==="TREE"&&!this.isDust&&this.type!=="PHOTO"){let z=r.particles.treeHeight,B=tn.clamp((this.posTree.y+z/2)/z,0,1),se=-z/2-.95;U=un(B,B+.12,He.tree*1.12),qt.set(this.posTree.x*U,se+(this.posTree.y-se)*U,this.posTree.z*U),w=qt}if(this.type==="PHOTO"&&!I&&!_&&(S==="SCATTER"||S==="GALAXY"||S==="HEART")){let z=ie.elapsedTime,B=S==="GALAXY"?1.6:1;mt.set(Math.sin(z*.4*B+this.twinkle*3)*.95*B,Math.cos(z*.33*B+this.twinkle*2)*.75*B,Math.sin(z*.29*B+this.twinkle)*.6*B),w=Tr.copy(w).add(mt)}let N=1-Math.exp(-(_?8:I?11:4.2)*x);this.mesh.position.lerp(w,N);let V=this.baseScale;this.isDust?V=this.baseScale*(.78+.3*Math.sin(ie.elapsedTime*2.4+this.twinkle)):this.type==="PHOTO"?(this.mesh.userData.circle.visible=!_,this.mesh.userData.focus.visible=_,this.mesh.lookAt(v.position),this.mesh.rotateZ((this.mesh.userData.tilt||0)*(_?.3:1)),_?(V=nt?1.42:1.95,this.mesh.rotateZ(Math.sin(ie.elapsedTime*.7)*.012)):I?(V=this.baseScale*1.28,this.mesh.rotateZ(Math.sin(ie.elapsedTime*1.6)*.05)):S==="SCATTER"?V=this.baseScale*1.28:S==="GALAXY"?V=this.baseScale*1.18:S==="HEART"?V=this.baseScale*1.06:S==="FOCUS"?V=this.baseScale*.62:V=this.baseScale*(1+.035*Math.sin(ie.elapsedTime*1.4+this.twinkle))):(this.mesh.quaternion.copy(Ve),V=this.baseScale*(.86+.22*Math.sin(ie.elapsedTime*3+this.twinkle)),S==="TREE"&&(V*=1+Je*.22*Math.sin(ie.elapsedTime*3.2+this.twinkle*2)),S==="FOCUS"?V*=.6:S==="GALAXY"&&(V*=1.15)),He.active&&S==="TREE"&&(this.type==="PHOTO"?V*=He.photos:this.isDust||(V*=U)),this.mesh.scale.setScalar(tn.lerp(this.mesh.scale.x,V,1-Math.exp(-7*x))),this.batch&&(this.mesh.updateMatrix(),this.batch.mesh.setMatrixAt(this.instanceIndex,this.mesh.matrix))}}window.applyParticleSettings=()=>{tl(),r.particles.count=parseInt(document.getElementById("slider-tree").value),r.particles.dustCount=parseInt(document.getElementById("slider-dust").value),bn(),pn(),yt()};let vn="idle",xn="idle",Ss="",Hi=null,Ia=!1;async function Pr(){if(Ia)return!1;if(!navigator.mediaDevices||!navigator.mediaDevices.getUserMedia)return Nn("no-device"),!1;Ia=!0;try{Hi&&(Hi.getTracks().forEach(S=>{try{S.stop()}catch{}}),Hi=null),Nn("requesting");let d=await navigator.mediaDevices.getUserMedia({video:{facingMode:"user",width:{ideal:640},height:{ideal:480},frameRate:{ideal:30}},audio:!1});Hi=d,ee=document.getElementById("webcam-video"),ee.srcObject=d,await ee.play().catch(()=>{}),qu();let x=d.getVideoTracks()[0];return x&&x.addEventListener("ended",()=>Nn("ended")),Nn("live"),!0}catch(d){let x=d&&d.name||"";return x==="NotAllowedError"||x==="SecurityError"||x==="PermissionDeniedError"?Nn("denied","在地址栏摄像头图标里允许"):x==="NotReadableError"||x==="TrackStartError"||x==="AbortError"?(Nn("busy","关掉其他占用摄像头的标签页"),setTimeout(()=>{vn==="busy"&&Pr()},4e3)):x==="NotFoundError"||x==="DevicesNotFoundError"||x==="OverconstrainedError"?Nn("no-device"):Nn("error",x||String(d)),console.warn("camera unavailable",d),!1}finally{Ia=!1}}let Lt="grand_tree_gesture_loader_v177",nl=[{key:"jsdelivr",label:"jsDelivr",url:"https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.3/vision_bundle.mjs"},{key:"gcore",label:"Gcore",url:"https://gcore.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.3/vision_bundle.mjs"},{key:"local",label:"本站",url:"./vendor/tasks-vision/vision_bundle.mjs"},{key:"unpkg",label:"unpkg",url:"https://unpkg.com/@mediapipe/tasks-vision@0.10.3/vision_bundle.mjs"}],On=[{key:"jsdelivr",label:"jsDelivr",url:"https://cdn.jsdelivr.net/gh/130-wei/christmas-tree-v17.6@main/vendor/hand_model.task"},{key:"gcore",label:"Gcore",url:"https://gcore.jsdelivr.net/gh/130-wei/christmas-tree-v17.6@main/vendor/hand_model.task"},{key:"local",label:"本站",url:"./vendor/hand_model.task"},{key:"storage",label:"Google",url:"https://storage.googleapis.com/mediapipe-models/hand_landmarker/hand_landmarker/float16/1/hand_landmarker.task"}],pi=[{key:"jsdelivr",label:"jsDelivr",base:"https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.3/wasm"},{key:"gcore",label:"Gcore",base:"https://gcore.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.3/wasm"},{key:"local",label:"本站",base:new URL("./vendor/tasks-vision/wasm",location.href).href},{key:"unpkg",label:"unpkg",base:"https://unpkg.com/@mediapipe/tasks-vision@0.10.3/wasm"},{key:"local_fresh",label:"本站刷新",base:new URL("./vendor/tasks-vision/wasm",location.href).href,bust:"1777"}],rr=null,Kn=null,Ti="",cn=0;async function Ln(d,x,S){let E=new AbortController,I=null,_=()=>{I&&clearTimeout(I),I=setTimeout(()=>E.abort(),x||8e3)};_();try{let U=await fetch(d,{cache:"force-cache",signal:E.signal});if(!U.ok)throw new Error("HTTP "+U.status);if(U.body&&U.body.getReader){let N=U.body.getReader(),V=[],z=0,B=Number(U.headers.get("content-length"))||7819105,se=S?"（"+S+"）":"",Z=-1;for(;;){_();let Te=await N.read();if(Te.done)break;V.push(Te.value),z+=Te.value.length;let Ae=Math.min(99,Math.round(z/B*100));cn=Ae,(Ae===99||Ae-Z>=3)&&(Z=Ae,$n("下载手部模型"+se+" "+Ae+"%"))}if(z<1e6)throw new Error("模型文件不完整");let ce=new Uint8Array(z),we=0;for(let Te of V)ce.set(Te,we),we+=Te.length;return ce}let w=new Uint8Array(await U.arrayBuffer());if(w.length<1e6)throw new Error("模型文件不完整");return w}catch(U){throw U&&U.name==="AbortError"?new Error("下载超时"+(S?"（"+S+"）":"")):U}finally{I&&clearTimeout(I)}}async function Lr(d,x){let S=new AbortController,E=null,I=()=>{E&&clearTimeout(E),E=setTimeout(()=>S.abort(),7e3)};I();try{let _=await fetch(d,{cache:"force-cache",signal:S.signal});if(!_.ok)return!1;let U=_.body&&_.body.getReader?_.body.getReader():null;if(!U)return!0;let w=Number(_.headers.get("content-length"))||0,N=0,V=-1;for(;;){I();let z=await U.read();if(z.done)break;if(N+=z.value.length,x&&w>0){let B=Math.min(99,Math.round(N/w*100));(B-V>=2||B===99)&&(V=B,x(B))}}return!0}catch{return!1}finally{E&&clearTimeout(E)}}async function il(d,x){try{let E=await n.isSimdSupported()?"wasm_internal":"wasm_nosimd_internal";await Promise.all([Lr(d.base+"/vision_"+E+".js"),Lr(d.base+"/vision_"+E+".wasm",x)])}catch{}}async function rl(){if(k)return k;if(Kn)return Kn;Ts("loading"),Kn=(async()=>{let d=null,x=Qn();if(!e){let I=!1;for(let _ of Sn(nl,"bundle",x))try{$n("加载识别组件（"+_.label+"）");let U=await En(import(_.url),15e3,"识别组件加载");if(!U.FilesetResolver||!U.HandLandmarker)throw new Error("识别组件内容异常");n=U.FilesetResolver,e=U.HandLandmarker,ar({bundle:_.key}),I=!0;break}catch(U){d=U,console.warn("vision bundle failed:",_.key,U)}if(!I)throw d||new Error("识别组件加载失败")}if(!rr){let I=Sn(On,"model",x),_=Sn(pi,"wasm",x),U=!1,w=!1,N=0,V=il(_[0],B=>{N=B,U&&B<99&&$n("预载识别引擎（"+_[0].label+"） "+B+"%")}).then(()=>{w=!0}),z=null;for(let B of I)try{if($n("下载手部模型（"+B.label+"）"),z=await Ln(B.url,8e3,B.label),z){ar({model:B.key});break}}catch(se){d=se,console.warn("hand model source failed:",B.key,se)}if(!z)throw V.catch(()=>{}),d||new Error("手部模型下载失败");U=!0,!w&&N<99&&$n("预载识别引擎（"+_[0].label+"） "+N+"%"),await V,rr=z}$n("启动识别引擎");let S=I=>({baseOptions:{modelAssetBuffer:rr.slice(),delegate:I},runningMode:"VIDEO",numHands:2,minHandDetectionConfidence:.5,minHandPresenceConfidence:.5,minTrackingConfidence:.5}),E=Sn(pi,"wasm",Qn());for(let I of E)try{$n("启动 GPU 识别引擎（"+I.label+"）");let _=await n.forVisionTasks(I.base);if(I.bust){let w="?v="+I.bust;_.wasmLoaderPath+=w,_.wasmBinaryPath+=w}let U=null;try{U=await En(e.createFromOptions(_,S("GPU")),9e3,"GPU 识别引擎")}catch(w){console.warn("GPU delegate failed/timeout, retry CPU:",I.key,w),$n("切换 CPU 识别引擎（"+I.label+"）"),U=await En(e.createFromOptions(_,S("CPU")),12e3,"CPU 识别引擎")}return k=U,ar({wasm:I.key}),Ts("ready"),Ti="",k}catch(_){d=_,console.warn("hand model load failed on:",I.key,_)}throw Ts("error",String(d&&d.message||d||"unknown")),d||new Error("hand model failed")})();try{return await Kn}finally{Kn=null,Ti="",ln()}}async function al(){if(!(!await Pr()&&vn!=="live"))try{await rl(),Ua()}catch(x){console.warn("hand model failed",x)}}(function(){let x=document.getElementById("cam-retry");x&&x.addEventListener("click",async()=>{if(vn!=="live"&&await Pr(),!k)try{await rl(),Ua()}catch{}})})(),(function(){let x=document.getElementById("gesture-start");x&&x.addEventListener("click",async()=>{x.innerText="正在开启…";try{await al()}catch(S){console.warn(S)}Cr()})})(),window.addEventListener("pagehide",()=>{Hi&&Hi.getTracks().forEach(d=>{try{d.stop()}catch{}})});let ph=-1,fh=0,sl=0;async function Ua(){if(Ua.running)return;Ua.running=!0;function d(){if(ee&&k&&ee.readyState>=2&&ee.currentTime!==ph){let x=performance.now();if(x-fh>=(nt?66:33)){fh=x,ph=ee.currentTime;try{let S=k.detectForVideo(ee,x);sl=0,Ph(S),ln(),document.getElementById("cam-status").classList.toggle("active",S.landmarks.length>0)}catch{++sl>=8&&(sl=0,k=null,Ts("error","detect"))}}}requestAnimationFrame(d)}d()}let Pt=Object.freeze({openFinger:.62,foldedFinger:.38,openAverage:.55,pinchStartRatio:.42,pinchEndRatio:.6,fistFrames:4,openFrames:4,pinchFrames:2,pinchReleaseFrames:3,heartFrames:4,galaxyFrames:4,lostFrames:8,switchHoldMs:900,fistIndexMax:.72,palmFacingMin:.22,fivePinchMaxSpread:.42,fivePinchMaxPair:1.05,fivePinchMinReach:1.08,fistMaxReach:1.05,thumbUpMinAngle:138,thumbUpMinReach:.72}),Zu=[{tip:8,pip:6,mcp:5},{tip:12,pip:10,mcp:9},{tip:16,pip:14,mcp:13},{tip:20,pip:18,mcp:17}],ol=[null,null],ll=d=>d<0?0:d>1?1:d,ei=Object.freeze({otherFolded:.52,notPinching:.62,startDistance:.06,triggerDistance:.16,maxDurationMs:560,horizontalRatio:1.6,gapResetMs:220,cooldownMs:300}),Ir=hl(),fi=Object.freeze({startDelta:.008,maxStep:.22,gain:14,maxOffset:6.5}),ws=_h(),ki=Object.freeze({pinchSpread:.3,openSpread:.52,minZ:24,maxZ:90,smooth:.5}),As=xh(),ep={TREE:"圣诞树",SCATTER:"星云",HEART:"爱心",GALAXY:"星河"},Wn=gh();window.__treeDebug={analyzeHand:cl,processGestures:Ph,advanceGesture:pl,createGestureState:gh,resetGestureState:Da,refreshHint:ln,updateGestureBadge:Ch,GESTURE_TUNING:Pt,PHOTO_SWIPE_TUNING:ei,GALAXY_PAN_TUNING:fi,SCATTER_PINCH_ZOOM_TUNING:ki,STATE:a,getMusicBeat:()=>Je,gestureState:Wn,photoSwipeState:Ir,galaxyPanState:ws,scatterPinchZoomState:As,createPhotoSwipeState:hl,resetPhotoSwipeState:Ku,updatePhotoSwipe:Eh,createGalaxyPanState:_h,resetGalaxyPanState:Mh,updateGalaxyPan:bh,isGalaxyPanHand:dl,createScatterPinchZoomState:xh,resetScatterPinchZoomState:ul,updateScatterPinchZoom:Sh,isIndexOnlySwipePose:vh,canPinchGrabPhoto:yh,focusNextPhoto,focusPrevPhoto,heartMoveTarget:bi,HandLandmarker:e,FilesetResolver:n,loadHandModel:rl,startCamera:Pr,initMediaPipe:al,predictWebcam:Ua,get modelState(){return xn},get modelError(){return Ss},get modelBytes(){return rr},get cameraX(){return v?v.position.x:null},get cameraY(){return v?v.position.y:null},get cameraZ(){return v?v.position.z:null}};let Xn={depth:11,life:1.25,max:48,group:null,traces:[],joints:null,bones:null,beads:null,lastSeen:0,palm:1.2,fingerHeart:!1,ext:[.8,.8,.8,.8]},wi=[[1,2,0,-1],[2,3,0,-1],[3,4,0,-1],[5,6,1,0],[6,7,1,0],[7,8,1,0],[9,10,1,1],[10,11,1,1],[11,12,1,1],[13,14,0,2],[14,15,0,2],[15,16,0,2],[17,18,0,3],[18,19,0,3],[19,20,0,3],[8,4,2,-1]],Na=4,tp=[4,8,12,16,20],Th=new D,sr=new D;window.setupEvents=()=>{window.addEventListener("resize",()=>{v.aspect=window.innerWidth/window.innerHeight,v.updateProjectionMatrix(),M.setSize(window.innerWidth,window.innerHeight),T.setSize(window.innerWidth,window.innerHeight)});let d=x=>{if(a.mode!=="GALAXY"&&a.mode!=="HEART")return!1;let S=a.camZ!=null?a.camZ:v.position.z,E=a.mode==="HEART"&&nt?20:16;return a.camZ=Math.max(E,Math.min(nt?88:90,S+x)),!0};window.addEventListener("wheel",x=>{a.mode!=="GALAXY"&&a.mode!=="HEART"||x.target&&x.target.closest&&x.target.closest("#left-sidebar, #photo-panel, #delete-manager")||(x.preventDefault(),d(x.deltaY*.03))},{passive:!1}),window.addEventListener("pointerdown",()=>{He.active&&Jn()},{capture:!0}),document.getElementById("file-input").addEventListener("change",x=>{nr(x.target.files),x.target.value=""}),document.getElementById("music-input").addEventListener("change",x=>{let S=x.target.files[0];S&&(g(S),K.src=URL.createObjectURL(S),Si(),K.play().then(()=>{j=!0,Ei(!0)}).catch(console.error))}),window.addEventListener("keydown",x=>{if(x.target.tagName==="INPUT"||x.target.tagName==="TEXTAREA"||x.target.tagName==="SELECT")return;let S=x.code,E=x.key.toLowerCase();E==="h"&&window.toggleUI(),S==="Space"&&(x.preventDefault(),setMode("TREE")),E==="z"&&setMode("SCATTER"),E==="x"&&triggerPhotoGrab(),E==="c"&&setMode("HEART"),E==="v"&&setMode("GALAXY"),(E==="+"||E==="=")&&d(-5),(E==="-"||E==="_")&&d(5),S==="ArrowUp"&&(s.x=-1),S==="ArrowDown"&&(s.x=1),S==="ArrowLeft"&&(s.y=-1),S==="ArrowRight"&&(s.y=1)}),window.addEventListener("keyup",x=>{let S=x.code;["ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(S)&&(s={x:0,y:0})})},window.openDeleteManager=async()=>{document.getElementById("delete-manager").classList.remove("hidden");let d=document.getElementById("photo-grid");d.innerHTML="";let x=await p();!x||x.length===0?d.innerHTML='<div style="color:#888;">暂无照片</div>':x.forEach(S=>{let E=document.createElement("div");E.className="photo-item";let I=document.createElement("img");I.className="photo-thumb",I.src=S.data;let _=document.createElement("div");_.className="delete-x",_.innerText="X",_.onclick=U=>{U.stopPropagation(),confirmDelete(S.id,E)},E.appendChild(I),E.appendChild(_),d.appendChild(E)})},window.confirmDelete=(d,x)=>{u(d),x.remove();let S=L.find(E=>E.photoId===d);S&&(a.focusTarget===S.mesh&&setMode("TREE"),O.remove(S.mesh),L.splice(L.indexOf(S),1),Dn())},window.clearAllPhotos=()=>{confirm("确定要清空所有照片吗？")&&(f(),L.filter(d=>d.type==="PHOTO").forEach(d=>O.remove(d.mesh)),L=L.filter(d=>d.type!=="PHOTO"),setMode("TREE"),Dn(),window.openDeleteManager())},window.closeDeleteManager=()=>{document.getElementById("delete-manager").classList.add("hidden")};let nt=window.matchMedia&&(window.matchMedia("(max-width: 760px)").matches||window.matchMedia("(hover: none) and (pointer: coarse)").matches)||/Android|iPhone|iPad|iPod|HarmonyOS|Mobile/i.test(navigator.userAgent);if(window.IS_MOBILE=nt,nt){r.particles.count=9e3,r.particles.dustCount=1e3,r.snow.count=0;let d=(E,I,_)=>{let U=document.getElementById(E);U&&(_&&(U.max=_),U.value=I)};d("slider-tree",9e3,14e3),d("slider-dust",1e3,3e3),d("slider-snow-count",0,1500);let x=document.getElementById("left-sidebar"),S=document.querySelector(".bottom-left-panel");x&&S&&(x.appendChild(S),x.classList.remove("panel-hidden"),S.classList.remove("panel-hidden")),window.__sheet=function(E){let I=document.getElementById("left-sidebar");if(!I)return;I.style.transition="transform .35s cubic-bezier(.4,0,.2,1)",I.style.transform=E?"none":"translateY(calc(100% + 130px))",I.style.opacity=E?"1":"0",I.style.pointerEvents=E?"auto":"none",window.__sheetOpen=!!E,a.uiVisible=!!E;let _=document.getElementById("mb-settings");_&&(_.style.borderColor=E?"rgba(212,175,55,.95)":"rgba(212,175,55,.35)"),document.getElementById("toggle-ui-btn").textContent=E?"⚙ 收起设置":"⚙ 设置"},window.__sheet(!1),window.toggleUI=function(){window.__sheet(!window.__sheetOpen)},document.querySelectorAll("button.elegant-btn").forEach(E=>{/\((SPACE|Z|X)\)/i.test(E.textContent||"")&&(E.textContent=E.textContent.replace(/\s*\((SPACE|Z|X)\)/gi,"").trim())}),document.addEventListener("dblclick",E=>E.preventDefault(),{passive:!1})}window.toggleFullScreen=function(){let d=document.documentElement,x=d.requestFullscreen||d.webkitRequestFullscreen,S=document.exitFullscreen||document.webkitExitFullscreen;if(document.fullscreenElement||document.webkitFullscreenElement){if(S)try{S.call(document)}catch{}}else{if(!x){window.toggleUI();return}try{let I=x.call(d);I&&I.catch&&I.catch(()=>window.toggleUI())}catch{window.toggleUI()}}},(function(){let x=document.getElementById("canvas-container");if(x){x.style.touchAction="none";let I=new Map,_=0;x.addEventListener("pointerdown",w=>{I.set(w.pointerId,{x:w.clientX,y:w.clientY});try{x.setPointerCapture(w.pointerId)}catch{}}),x.addEventListener("pointermove",w=>{let N=I.get(w.pointerId);if(!N)return;let V=w.clientX-N.x,z=w.clientY-N.y;if(N.x=w.clientX,N.y=w.clientY,I.size===1)a.rotation.y+=V*.006,a.rotation.x=Math.max(-1,Math.min(1,a.rotation.x+z*.004)),s={x:0,y:0};else if(I.size===2){let B=[...I.values()],se=Math.hypot(B[0].x-B[1].x,B[0].y-B[1].y);if(_&&v){let Z=a.mode==="HEART"?20:26;v.position.z=Math.max(Z,Math.min(88,v.position.z-(se-_)*.22)),a.camZ=v.position.z}_=se}},{passive:!0});let U=w=>{I.delete(w.pointerId),I.size<2&&(_=0)};["pointerup","pointercancel","pointerleave"].forEach(w=>x.addEventListener(w,U))}document.querySelectorAll(".dir-btn[onmousedown]").forEach(I=>{let _=(I.getAttribute("onmousedown")||"").match(/startRotate\('(\w+)'\)/);if(!_)return;let U=_[1];I.onmousedown=null,I.onmouseup=null,I.onmouseleave=null,I.addEventListener("pointerdown",w=>{w.preventDefault(),window.startRotate(U)}),["pointerup","pointercancel","pointerleave"].forEach(w=>I.addEventListener(w,()=>window.stopRotate()))});let S=(I,_)=>{let U=document.getElementById(I);U&&U.addEventListener("click",_)};S("mb-tree",()=>window.setMode("TREE")),S("mb-scatter",()=>window.setMode("SCATTER")),S("mb-heart",()=>window.setMode("HEART")),S("mb-galaxy",()=>window.setMode("GALAXY")),S("mb-grab",()=>window.triggerPhotoGrab()),S("mb-cam",()=>window.toggleCameraDisplay()),S("mb-settings",()=>{window.__sheet&&window.__sheet(!window.__sheetOpen)});let E=()=>{K&&K.src&&K.play().then(()=>{j=!0,Ei(!0)}).catch(()=>{}),document.removeEventListener("pointerdown",E)};document.addEventListener("pointerdown",E)})(),on()}})();
