var gm=Object.defineProperty;var vm=(i,t,e)=>t in i?gm(i,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):i[t]=e;var q=(i,t,e)=>vm(i,typeof t!="symbol"?t+"":t,e);var Bh="170";var xm=0,Wu=1,ym=2;var $f=1,_m=2,Ui=3,os=0,Sn=1,Hn=2,ss=0,lr=1,qu=2,Xu=3,Yu=4,Va=5,Rs=100,bm=101,Mm=102,wm=103,Sm=104,Ga=200,Ha=201,kh=202,Tm=203,ao=204,co=205,Am=206,Em=207,Vh=208,Rm=209,Cm=210,Pm=211,Im=212,Lm=213,Dm=214,_l=0,bl=1,Ml=2,dr=3,wl=4,Sl=5,Tl=6,Al=7,Kf=0,Um=1,Nm=2,gi=0,zm=1,Fm=2,Om=3,Bm=4,km=5,Vm=6,Gm=7;var Jf=300,pr=301,mr=302,El=303,Rl=304,Wa=306,as=1e3,Is=1001,Cl=1002,fn=1003,Hm=1004;var Bo=1005;var qe=1006,Vc=1007;var pi=1008;var In=1009,Qf=1010,jf=1011,lo=1012,Gh=1013,Oi=1014,mi=1015,xo=1016,Hh=1017,Wh=1018,gr=1020,td=35902,ed=1021,nd=1022,gn=1023,id=1024,sd=1025,hr=1026,vr=1027,qh=1028,Xh=1029,rd=1030,Yh=1031;var Zh=1033,ua=33776,fa=33777,da=33778,pa=33779,Pl=35840,Il=35841,Ll=35842,Dl=35843,Ul=36196,Nl=37492,zl=37496,Fl=37808,Ol=37809,Bl=37810,kl=37811,Vl=37812,Gl=37813,Hl=37814,Wl=37815,ql=37816,Xl=37817,Yl=37818,Zl=37819,$l=37820,Kl=37821,ma=36492,Jl=36494,Ql=36495,od=36283,jl=36284,th=36285,eh=36286;var ga=2300,nh=2301,Gc=2302,Zu=2400,$u=2401,Ku=2402;var Wm=3200,qm=3201;var Xm=0,Ym=1,ii="",Gn="srgb",ls="srgb-linear",qa="linear",Ce="srgb";var Ys=7680;var Ju=519,Zm=512,$m=513,Km=514,Xa=515,Jm=516,Qm=517,jm=518,t0=519,ih=35044,Xn=35048;var va="300 es",zi=2e3,xa=2001,cs=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},ln=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Hc=Math.PI/180,sh=180/Math.PI;function rs(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(ln[i&255]+ln[i>>8&255]+ln[i>>16&255]+ln[i>>24&255]+"-"+ln[t&255]+ln[t>>8&255]+"-"+ln[t>>16&15|64]+ln[t>>24&255]+"-"+ln[e&63|128]+ln[e>>8&255]+"-"+ln[e>>16&255]+ln[e>>24&255]+ln[n&255]+ln[n>>8&255]+ln[n>>16&255]+ln[n>>24&255]).toLowerCase()}function en(i,t,e){return Math.max(t,Math.min(e,i))}function e0(i,t){return(i%t+t)%t}function Wc(i,t,e){return(1-e)*i+e*t}function di(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Pe(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Ct=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(en(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},te=class i{constructor(t,e,n,s,r,a,o,c,h){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,c,h)}set(t,e,n,s,r,a,o,c,h){let f=this.elements;return f[0]=t,f[1]=s,f[2]=o,f[3]=e,f[4]=r,f[5]=c,f[6]=n,f[7]=a,f[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],c=n[6],h=n[1],f=n[4],u=n[7],l=n[2],d=n[5],v=n[8],x=s[0],p=s[3],g=s[6],T=s[1],b=s[4],y=s[7],C=s[2],S=s[5],A=s[8];return r[0]=a*x+o*T+c*C,r[3]=a*p+o*b+c*S,r[6]=a*g+o*y+c*A,r[1]=h*x+f*T+u*C,r[4]=h*p+f*b+u*S,r[7]=h*g+f*y+u*A,r[2]=l*x+d*T+v*C,r[5]=l*p+d*b+v*S,r[8]=l*g+d*y+v*A,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],h=t[7],f=t[8];return e*a*f-e*o*h-n*r*f+n*o*c+s*r*h-s*a*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],h=t[7],f=t[8],u=f*a-o*h,l=o*c-f*r,d=h*r-a*c,v=e*u+n*l+s*d;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/v;return t[0]=u*x,t[1]=(s*h-f*n)*x,t[2]=(o*n-s*a)*x,t[3]=l*x,t[4]=(f*e-s*c)*x,t[5]=(s*r-o*e)*x,t[6]=d*x,t[7]=(n*c-h*e)*x,t[8]=(a*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let c=Math.cos(r),h=Math.sin(r);return this.set(n*c,n*h,-n*(c*a+h*o)+a+t,-s*h,s*c,-s*(-h*a+c*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(qc.makeScale(t,e)),this}rotate(t){return this.premultiply(qc.makeRotation(-t)),this}translate(t,e){return this.premultiply(qc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},qc=new te;function ad(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function ya(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function n0(){let i=ya("canvas");return i.style.display="block",i}var Qu={};function no(i){i in Qu||(Qu[i]=!0,console.warn(i))}function i0(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function s0(i){let t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function r0(i){let t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var ge={enabled:!0,workingColorSpace:ls,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===Ce&&(i.r=Fi(i.r),i.g=Fi(i.g),i.b=Fi(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===Ce&&(i.r=ur(i.r),i.g=ur(i.g),i.b=ur(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===ii?qa:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function Fi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ur(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var ju=[.64,.33,.3,.6,.15,.06],tf=[.2126,.7152,.0722],ef=[.3127,.329],nf=new te().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),sf=new te().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);ge.define({[ls]:{primaries:ju,whitePoint:ef,transfer:qa,toXYZ:nf,fromXYZ:sf,luminanceCoefficients:tf,workingColorSpaceConfig:{unpackColorSpace:Gn},outputColorSpaceConfig:{drawingBufferColorSpace:Gn}},[Gn]:{primaries:ju,whitePoint:ef,transfer:Ce,toXYZ:nf,fromXYZ:sf,luminanceCoefficients:tf,outputColorSpaceConfig:{drawingBufferColorSpace:Gn}}});var Zs,rh=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Zs===void 0&&(Zs=ya("canvas")),Zs.width=t.width,Zs.height=t.height;let n=Zs.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Zs}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=ya("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Fi(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Fi(e[n]/255)*255):e[n]=Fi(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},o0=0,_a=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:o0++}),this.uuid=rs(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Xc(s[a].image)):r.push(Xc(s[a]))}else r=Xc(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Xc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?rh.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var a0=0,vn=class i extends cs{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Is,s=Is,r=qe,a=pi,o=gn,c=In,h=i.DEFAULT_ANISOTROPY,f=ii){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:a0++}),this.uuid=rs(),this.name="",this.source=new _a(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=h,this.format=o,this.internalFormat=null,this.type=c,this.offset=new Ct(0,0),this.repeat=new Ct(1,1),this.center=new Ct(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new te,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Jf)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case as:t.x=t.x-Math.floor(t.x);break;case Is:t.x=t.x<0?0:1;break;case Cl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case as:t.y=t.y-Math.floor(t.y);break;case Is:t.y=t.y<0?0:1;break;case Cl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};vn.DEFAULT_IMAGE=null;vn.DEFAULT_MAPPING=Jf;vn.DEFAULT_ANISOTROPY=1;var Me=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,h=c[0],f=c[4],u=c[8],l=c[1],d=c[5],v=c[9],x=c[2],p=c[6],g=c[10];if(Math.abs(f-l)<.01&&Math.abs(u-x)<.01&&Math.abs(v-p)<.01){if(Math.abs(f+l)<.1&&Math.abs(u+x)<.1&&Math.abs(v+p)<.1&&Math.abs(h+d+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let b=(h+1)/2,y=(d+1)/2,C=(g+1)/2,S=(f+l)/4,A=(u+x)/4,L=(v+p)/4;return b>y&&b>C?b<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(b),s=S/n,r=A/n):y>C?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=S/s,r=L/s):C<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(C),n=A/r,s=L/r),this.set(n,s,r,e),this}let T=Math.sqrt((p-v)*(p-v)+(u-x)*(u-x)+(l-f)*(l-f));return Math.abs(T)<.001&&(T=1),this.x=(p-v)/T,this.y=(u-x)/T,this.z=(l-f)/T,this.w=Math.acos((h+d+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},oh=class extends cs{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Me(0,0,t,e),this.scissorTest=!1,this.viewport=new Me(0,0,t,e);let s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:qe,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new vn(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new _a(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ln=class extends oh{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},ho=class extends vn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=fn,this.minFilter=fn,this.wrapR=Is,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}},ba=class extends Ln{constructor(t=1,e=1,n=1,s={}){super(t,e,s),this.isWebGLArrayRenderTarget=!0,this.depth=n,this.texture=new ho(null,t,e,n),this.texture.isRenderTargetTexture=!0}},uo=class extends vn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=fn,this.minFilter=fn,this.wrapR=Is,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var we=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let c=n[s+0],h=n[s+1],f=n[s+2],u=n[s+3],l=r[a+0],d=r[a+1],v=r[a+2],x=r[a+3];if(o===0){t[e+0]=c,t[e+1]=h,t[e+2]=f,t[e+3]=u;return}if(o===1){t[e+0]=l,t[e+1]=d,t[e+2]=v,t[e+3]=x;return}if(u!==x||c!==l||h!==d||f!==v){let p=1-o,g=c*l+h*d+f*v+u*x,T=g>=0?1:-1,b=1-g*g;if(b>Number.EPSILON){let C=Math.sqrt(b),S=Math.atan2(C,g*T);p=Math.sin(p*S)/C,o=Math.sin(o*S)/C}let y=o*T;if(c=c*p+l*y,h=h*p+d*y,f=f*p+v*y,u=u*p+x*y,p===1-o){let C=1/Math.sqrt(c*c+h*h+f*f+u*u);c*=C,h*=C,f*=C,u*=C}}t[e]=c,t[e+1]=h,t[e+2]=f,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],c=n[s+1],h=n[s+2],f=n[s+3],u=r[a],l=r[a+1],d=r[a+2],v=r[a+3];return t[e]=o*v+f*u+c*d-h*l,t[e+1]=c*v+f*l+h*u-o*d,t[e+2]=h*v+f*d+o*l-c*u,t[e+3]=f*v-o*u-c*l-h*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,c=Math.sin,h=o(n/2),f=o(s/2),u=o(r/2),l=c(n/2),d=c(s/2),v=c(r/2);switch(a){case"XYZ":this._x=l*f*u+h*d*v,this._y=h*d*u-l*f*v,this._z=h*f*v+l*d*u,this._w=h*f*u-l*d*v;break;case"YXZ":this._x=l*f*u+h*d*v,this._y=h*d*u-l*f*v,this._z=h*f*v-l*d*u,this._w=h*f*u+l*d*v;break;case"ZXY":this._x=l*f*u-h*d*v,this._y=h*d*u+l*f*v,this._z=h*f*v+l*d*u,this._w=h*f*u-l*d*v;break;case"ZYX":this._x=l*f*u-h*d*v,this._y=h*d*u+l*f*v,this._z=h*f*v-l*d*u,this._w=h*f*u+l*d*v;break;case"YZX":this._x=l*f*u+h*d*v,this._y=h*d*u+l*f*v,this._z=h*f*v-l*d*u,this._w=h*f*u-l*d*v;break;case"XZY":this._x=l*f*u-h*d*v,this._y=h*d*u-l*f*v,this._z=h*f*v+l*d*u,this._w=h*f*u+l*d*v;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],c=e[9],h=e[2],f=e[6],u=e[10],l=n+o+u;if(l>0){let d=.5/Math.sqrt(l+1);this._w=.25/d,this._x=(f-c)*d,this._y=(r-h)*d,this._z=(a-s)*d}else if(n>o&&n>u){let d=2*Math.sqrt(1+n-o-u);this._w=(f-c)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+h)/d}else if(o>u){let d=2*Math.sqrt(1+o-n-u);this._w=(r-h)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(c+f)/d}else{let d=2*Math.sqrt(1+u-n-o);this._w=(a-s)/d,this._x=(r+h)/d,this._y=(c+f)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(en(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,c=e._y,h=e._z,f=e._w;return this._x=n*f+a*o+s*h-r*c,this._y=s*f+a*c+r*o-n*h,this._z=r*f+a*h+n*c-s*o,this._w=a*f-n*o-s*c-r*h,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,a=this._w,o=a*t._w+n*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;let c=1-o*o;if(c<=Number.EPSILON){let d=1-e;return this._w=d*a+e*this._w,this._x=d*n+e*this._x,this._y=d*s+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}let h=Math.sqrt(c),f=Math.atan2(h,o),u=Math.sin((1-e)*f)/h,l=Math.sin(e*f)/h;return this._w=a*u+this._w*l,this._x=n*u+this._x*l,this._y=s*u+this._y*l,this._z=r*u+this._z*l,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},N=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(rf.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(rf.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,c=t.w,h=2*(a*s-o*n),f=2*(o*e-r*s),u=2*(r*n-a*e);return this.x=e+c*h+a*u-o*f,this.y=n+c*f+o*h-r*u,this.z=s+c*u+r*f-a*h,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,c=e.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Yc.copy(this).projectOnVector(t),this.sub(Yc)}reflect(t){return this.sub(Yc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(en(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Yc=new N,rf=new we,si=class{constructor(t=new N(1/0,1/0,1/0),e=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(ti.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(ti.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=ti.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,ti):ti.fromBufferAttribute(r,a),ti.applyMatrix4(t.matrixWorld),this.expandByPoint(ti);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ko.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ko.copy(n.boundingBox)),ko.applyMatrix4(t.matrixWorld),this.union(ko)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,ti),ti.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Kr),Vo.subVectors(this.max,Kr),$s.subVectors(t.a,Kr),Ks.subVectors(t.b,Kr),Js.subVectors(t.c,Kr),Qi.subVectors(Ks,$s),ji.subVectors(Js,Ks),bs.subVectors($s,Js);let e=[0,-Qi.z,Qi.y,0,-ji.z,ji.y,0,-bs.z,bs.y,Qi.z,0,-Qi.x,ji.z,0,-ji.x,bs.z,0,-bs.x,-Qi.y,Qi.x,0,-ji.y,ji.x,0,-bs.y,bs.x,0];return!Zc(e,$s,Ks,Js,Vo)||(e=[1,0,0,0,1,0,0,0,1],!Zc(e,$s,Ks,Js,Vo))?!1:(Go.crossVectors(Qi,ji),e=[Go.x,Go.y,Go.z],Zc(e,$s,Ks,Js,Vo))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ti).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ti).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ci[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ci[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ci[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ci[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ci[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ci[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ci[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ci[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ci),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},Ci=[new N,new N,new N,new N,new N,new N,new N,new N],ti=new N,ko=new si,$s=new N,Ks=new N,Js=new N,Qi=new N,ji=new N,bs=new N,Kr=new N,Vo=new N,Go=new N,Ms=new N;function Zc(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Ms.fromArray(i,r);let o=s.x*Math.abs(Ms.x)+s.y*Math.abs(Ms.y)+s.z*Math.abs(Ms.z),c=t.dot(Ms),h=e.dot(Ms),f=n.dot(Ms);if(Math.max(-Math.max(c,h,f),Math.min(c,h,f))>o)return!1}return!0}var c0=new si,Jr=new N,$c=new N,vi=class{constructor(t=new N,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):c0.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Jr.subVectors(t,this.center);let e=Jr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Jr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):($c.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Jr.copy(t.center).add($c)),this.expandByPoint(Jr.copy(t.center).sub($c))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},Pi=new N,Kc=new N,Ho=new N,ts=new N,Jc=new N,Wo=new N,Qc=new N,Ma=class{constructor(t=new N,e=new N(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Pi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Pi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Pi.copy(this.origin).addScaledVector(this.direction,e),Pi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Kc.copy(t).add(e).multiplyScalar(.5),Ho.copy(e).sub(t).normalize(),ts.copy(this.origin).sub(Kc);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Ho),o=ts.dot(this.direction),c=-ts.dot(Ho),h=ts.lengthSq(),f=Math.abs(1-a*a),u,l,d,v;if(f>0)if(u=a*c-o,l=a*o-c,v=r*f,u>=0)if(l>=-v)if(l<=v){let x=1/f;u*=x,l*=x,d=u*(u+a*l+2*o)+l*(a*u+l+2*c)+h}else l=r,u=Math.max(0,-(a*l+o)),d=-u*u+l*(l+2*c)+h;else l=-r,u=Math.max(0,-(a*l+o)),d=-u*u+l*(l+2*c)+h;else l<=-v?(u=Math.max(0,-(-a*r+o)),l=u>0?-r:Math.min(Math.max(-r,-c),r),d=-u*u+l*(l+2*c)+h):l<=v?(u=0,l=Math.min(Math.max(-r,-c),r),d=l*(l+2*c)+h):(u=Math.max(0,-(a*r+o)),l=u>0?r:Math.min(Math.max(-r,-c),r),d=-u*u+l*(l+2*c)+h);else l=a>0?-r:r,u=Math.max(0,-(a*l+o)),d=-u*u+l*(l+2*c)+h;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Kc).addScaledVector(Ho,l),d}intersectSphere(t,e){Pi.subVectors(t.center,this.origin);let n=Pi.dot(this.direction),s=Pi.dot(Pi)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,c,h=1/this.direction.x,f=1/this.direction.y,u=1/this.direction.z,l=this.origin;return h>=0?(n=(t.min.x-l.x)*h,s=(t.max.x-l.x)*h):(n=(t.max.x-l.x)*h,s=(t.min.x-l.x)*h),f>=0?(r=(t.min.y-l.y)*f,a=(t.max.y-l.y)*f):(r=(t.max.y-l.y)*f,a=(t.min.y-l.y)*f),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(t.min.z-l.z)*u,c=(t.max.z-l.z)*u):(o=(t.max.z-l.z)*u,c=(t.min.z-l.z)*u),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Pi)!==null}intersectTriangle(t,e,n,s,r){Jc.subVectors(e,t),Wo.subVectors(n,t),Qc.crossVectors(Jc,Wo);let a=this.direction.dot(Qc),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;ts.subVectors(this.origin,t);let c=o*this.direction.dot(Wo.crossVectors(ts,Wo));if(c<0)return null;let h=o*this.direction.dot(Jc.cross(ts));if(h<0||c+h>a)return null;let f=-o*ts.dot(Qc);return f<0?null:this.at(f/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},re=class i{constructor(t,e,n,s,r,a,o,c,h,f,u,l,d,v,x,p){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,c,h,f,u,l,d,v,x,p)}set(t,e,n,s,r,a,o,c,h,f,u,l,d,v,x,p){let g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=c,g[2]=h,g[6]=f,g[10]=u,g[14]=l,g[3]=d,g[7]=v,g[11]=x,g[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/Qs.setFromMatrixColumn(t,0).length(),r=1/Qs.setFromMatrixColumn(t,1).length(),a=1/Qs.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),h=Math.sin(s),f=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let l=a*f,d=a*u,v=o*f,x=o*u;e[0]=c*f,e[4]=-c*u,e[8]=h,e[1]=d+v*h,e[5]=l-x*h,e[9]=-o*c,e[2]=x-l*h,e[6]=v+d*h,e[10]=a*c}else if(t.order==="YXZ"){let l=c*f,d=c*u,v=h*f,x=h*u;e[0]=l+x*o,e[4]=v*o-d,e[8]=a*h,e[1]=a*u,e[5]=a*f,e[9]=-o,e[2]=d*o-v,e[6]=x+l*o,e[10]=a*c}else if(t.order==="ZXY"){let l=c*f,d=c*u,v=h*f,x=h*u;e[0]=l-x*o,e[4]=-a*u,e[8]=v+d*o,e[1]=d+v*o,e[5]=a*f,e[9]=x-l*o,e[2]=-a*h,e[6]=o,e[10]=a*c}else if(t.order==="ZYX"){let l=a*f,d=a*u,v=o*f,x=o*u;e[0]=c*f,e[4]=v*h-d,e[8]=l*h+x,e[1]=c*u,e[5]=x*h+l,e[9]=d*h-v,e[2]=-h,e[6]=o*c,e[10]=a*c}else if(t.order==="YZX"){let l=a*c,d=a*h,v=o*c,x=o*h;e[0]=c*f,e[4]=x-l*u,e[8]=v*u+d,e[1]=u,e[5]=a*f,e[9]=-o*f,e[2]=-h*f,e[6]=d*u+v,e[10]=l-x*u}else if(t.order==="XZY"){let l=a*c,d=a*h,v=o*c,x=o*h;e[0]=c*f,e[4]=-u,e[8]=h*f,e[1]=l*u+x,e[5]=a*f,e[9]=d*u-v,e[2]=v*u-d,e[6]=o*f,e[10]=x*u+l}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(l0,t,h0)}lookAt(t,e,n){let s=this.elements;return Cn.subVectors(t,e),Cn.lengthSq()===0&&(Cn.z=1),Cn.normalize(),es.crossVectors(n,Cn),es.lengthSq()===0&&(Math.abs(n.z)===1?Cn.x+=1e-4:Cn.z+=1e-4,Cn.normalize(),es.crossVectors(n,Cn)),es.normalize(),qo.crossVectors(Cn,es),s[0]=es.x,s[4]=qo.x,s[8]=Cn.x,s[1]=es.y,s[5]=qo.y,s[9]=Cn.y,s[2]=es.z,s[6]=qo.z,s[10]=Cn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],c=n[8],h=n[12],f=n[1],u=n[5],l=n[9],d=n[13],v=n[2],x=n[6],p=n[10],g=n[14],T=n[3],b=n[7],y=n[11],C=n[15],S=s[0],A=s[4],L=s[8],M=s[12],_=s[1],w=s[5],I=s[9],P=s[13],F=s[2],O=s[6],U=s[10],X=s[14],B=s[3],st=s[7],ct=s[11],gt=s[15];return r[0]=a*S+o*_+c*F+h*B,r[4]=a*A+o*w+c*O+h*st,r[8]=a*L+o*I+c*U+h*ct,r[12]=a*M+o*P+c*X+h*gt,r[1]=f*S+u*_+l*F+d*B,r[5]=f*A+u*w+l*O+d*st,r[9]=f*L+u*I+l*U+d*ct,r[13]=f*M+u*P+l*X+d*gt,r[2]=v*S+x*_+p*F+g*B,r[6]=v*A+x*w+p*O+g*st,r[10]=v*L+x*I+p*U+g*ct,r[14]=v*M+x*P+p*X+g*gt,r[3]=T*S+b*_+y*F+C*B,r[7]=T*A+b*w+y*O+C*st,r[11]=T*L+b*I+y*U+C*ct,r[15]=T*M+b*P+y*X+C*gt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],c=t[9],h=t[13],f=t[2],u=t[6],l=t[10],d=t[14],v=t[3],x=t[7],p=t[11],g=t[15];return v*(+r*c*u-s*h*u-r*o*l+n*h*l+s*o*d-n*c*d)+x*(+e*c*d-e*h*l+r*a*l-s*a*d+s*h*f-r*c*f)+p*(+e*h*u-e*o*d-r*a*u+n*a*d+r*o*f-n*h*f)+g*(-s*o*f-e*c*u+e*o*l+s*a*u-n*a*l+n*c*f)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],h=t[7],f=t[8],u=t[9],l=t[10],d=t[11],v=t[12],x=t[13],p=t[14],g=t[15],T=u*p*h-x*l*h+x*c*d-o*p*d-u*c*g+o*l*g,b=v*l*h-f*p*h-v*c*d+a*p*d+f*c*g-a*l*g,y=f*x*h-v*u*h+v*o*d-a*x*d-f*o*g+a*u*g,C=v*u*c-f*x*c-v*o*l+a*x*l+f*o*p-a*u*p,S=e*T+n*b+s*y+r*C;if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/S;return t[0]=T*A,t[1]=(x*l*r-u*p*r-x*s*d+n*p*d+u*s*g-n*l*g)*A,t[2]=(o*p*r-x*c*r+x*s*h-n*p*h-o*s*g+n*c*g)*A,t[3]=(u*c*r-o*l*r-u*s*h+n*l*h+o*s*d-n*c*d)*A,t[4]=b*A,t[5]=(f*p*r-v*l*r+v*s*d-e*p*d-f*s*g+e*l*g)*A,t[6]=(v*c*r-a*p*r-v*s*h+e*p*h+a*s*g-e*c*g)*A,t[7]=(a*l*r-f*c*r+f*s*h-e*l*h-a*s*d+e*c*d)*A,t[8]=y*A,t[9]=(v*u*r-f*x*r-v*n*d+e*x*d+f*n*g-e*u*g)*A,t[10]=(a*x*r-v*o*r+v*n*h-e*x*h-a*n*g+e*o*g)*A,t[11]=(f*o*r-a*u*r-f*n*h+e*u*h+a*n*d-e*o*d)*A,t[12]=C*A,t[13]=(f*x*s-v*u*s+v*n*l-e*x*l-f*n*p+e*u*p)*A,t[14]=(v*o*s-a*x*s-v*n*c+e*x*c+a*n*p-e*o*p)*A,t[15]=(a*u*s-f*o*s+f*n*c-e*u*c-a*n*l+e*o*l)*A,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,c=t.z,h=r*a,f=r*o;return this.set(h*a+n,h*o-s*c,h*c+s*o,0,h*o+s*c,f*o+n,f*c-s*a,0,h*c-s*o,f*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,c=e._w,h=r+r,f=a+a,u=o+o,l=r*h,d=r*f,v=r*u,x=a*f,p=a*u,g=o*u,T=c*h,b=c*f,y=c*u,C=n.x,S=n.y,A=n.z;return s[0]=(1-(x+g))*C,s[1]=(d+y)*C,s[2]=(v-b)*C,s[3]=0,s[4]=(d-y)*S,s[5]=(1-(l+g))*S,s[6]=(p+T)*S,s[7]=0,s[8]=(v+b)*A,s[9]=(p-T)*A,s[10]=(1-(l+x))*A,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=Qs.set(s[0],s[1],s[2]).length(),a=Qs.set(s[4],s[5],s[6]).length(),o=Qs.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],ei.copy(this);let h=1/r,f=1/a,u=1/o;return ei.elements[0]*=h,ei.elements[1]*=h,ei.elements[2]*=h,ei.elements[4]*=f,ei.elements[5]*=f,ei.elements[6]*=f,ei.elements[8]*=u,ei.elements[9]*=u,ei.elements[10]*=u,e.setFromRotationMatrix(ei),n.x=r,n.y=a,n.z=o,this}makePerspective(t,e,n,s,r,a,o=zi){let c=this.elements,h=2*r/(e-t),f=2*r/(n-s),u=(e+t)/(e-t),l=(n+s)/(n-s),d,v;if(o===zi)d=-(a+r)/(a-r),v=-2*a*r/(a-r);else if(o===xa)d=-a/(a-r),v=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=f,c[9]=l,c[13]=0,c[2]=0,c[6]=0,c[10]=d,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=zi){let c=this.elements,h=1/(e-t),f=1/(n-s),u=1/(a-r),l=(e+t)*h,d=(n+s)*f,v,x;if(o===zi)v=(a+r)*u,x=-2*u;else if(o===xa)v=r*u,x=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=2*h,c[4]=0,c[8]=0,c[12]=-l,c[1]=0,c[5]=2*f,c[9]=0,c[13]=-d,c[2]=0,c[6]=0,c[10]=x,c[14]=-v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Qs=new N,ei=new re,l0=new N(0,0,0),h0=new N(1,1,1),es=new N,qo=new N,Cn=new N,of=new re,af=new we,Tn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],c=s[1],h=s[5],f=s[9],u=s[2],l=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(en(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-f,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(l,h),this._z=0);break;case"YXZ":this._x=Math.asin(-en(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(c,h)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(en(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-a,h)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-en(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(l,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,h));break;case"YZX":this._z=Math.asin(en(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-f,h),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-en(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(l,h),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-f,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return of.makeRotationFromQuaternion(t),this.setFromRotationMatrix(of,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return af.setFromEuler(this),this.setFromQuaternion(af,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Tn.DEFAULT_ORDER="XYZ";var wa=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},u0=0,cf=new N,js=new we,Ii=new re,Xo=new N,Qr=new N,f0=new N,d0=new we,lf=new N(1,0,0),hf=new N(0,1,0),uf=new N(0,0,1),ff={type:"added"},p0={type:"removed"},tr={type:"childadded",child:null},jc={type:"childremoved",child:null},Wn=class i extends cs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:u0++}),this.uuid=rs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new N,e=new Tn,n=new we,s=new N(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new re},normalMatrix:{value:new te}}),this.matrix=new re,this.matrixWorld=new re,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new wa,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return js.setFromAxisAngle(t,e),this.quaternion.multiply(js),this}rotateOnWorldAxis(t,e){return js.setFromAxisAngle(t,e),this.quaternion.premultiply(js),this}rotateX(t){return this.rotateOnAxis(lf,t)}rotateY(t){return this.rotateOnAxis(hf,t)}rotateZ(t){return this.rotateOnAxis(uf,t)}translateOnAxis(t,e){return cf.copy(t).applyQuaternion(this.quaternion),this.position.add(cf.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(lf,t)}translateY(t){return this.translateOnAxis(hf,t)}translateZ(t){return this.translateOnAxis(uf,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ii.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Xo.copy(t):Xo.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Qr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ii.lookAt(Qr,Xo,this.up):Ii.lookAt(Xo,Qr,this.up),this.quaternion.setFromRotationMatrix(Ii),s&&(Ii.extractRotation(s.matrixWorld),js.setFromRotationMatrix(Ii),this.quaternion.premultiply(js.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(ff),tr.child=t,this.dispatchEvent(tr),tr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(p0),jc.child=t,this.dispatchEvent(jc),jc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ii.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ii.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ii),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(ff),tr.child=t,this.dispatchEvent(tr),tr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Qr,t,f0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Qr,d0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let h=0,f=c.length;h<f;h++){let u=c[h];r(t.shapes,u)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,h=this.material.length;c<h;c++)o.push(r(t.materials,this.material[c]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(t.animations,c))}}if(e){let o=a(t.geometries),c=a(t.materials),h=a(t.textures),f=a(t.images),u=a(t.shapes),l=a(t.skeletons),d=a(t.animations),v=a(t.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),h.length>0&&(n.textures=h),f.length>0&&(n.images=f),u.length>0&&(n.shapes=u),l.length>0&&(n.skeletons=l),d.length>0&&(n.animations=d),v.length>0&&(n.nodes=v)}return n.object=s,n;function a(o){let c=[];for(let h in o){let f=o[h];delete f.metadata,c.push(f)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};Wn.DEFAULT_UP=new N(0,1,0);Wn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Wn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ni=new N,Li=new N,tl=new N,Di=new N,er=new N,nr=new N,df=new N,el=new N,nl=new N,il=new N,sl=new Me,rl=new Me,ol=new Me,Cs=class i{constructor(t=new N,e=new N,n=new N){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),ni.subVectors(t,e),s.cross(ni);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){ni.subVectors(s,e),Li.subVectors(n,e),tl.subVectors(t,e);let a=ni.dot(ni),o=ni.dot(Li),c=ni.dot(tl),h=Li.dot(Li),f=Li.dot(tl),u=a*h-o*o;if(u===0)return r.set(0,0,0),null;let l=1/u,d=(h*c-o*f)*l,v=(a*f-o*c)*l;return r.set(1-d-v,v,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Di)===null?!1:Di.x>=0&&Di.y>=0&&Di.x+Di.y<=1}static getInterpolation(t,e,n,s,r,a,o,c){return this.getBarycoord(t,e,n,s,Di)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Di.x),c.addScaledVector(a,Di.y),c.addScaledVector(o,Di.z),c)}static getInterpolatedAttribute(t,e,n,s,r,a){return sl.setScalar(0),rl.setScalar(0),ol.setScalar(0),sl.fromBufferAttribute(t,e),rl.fromBufferAttribute(t,n),ol.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(sl,r.x),a.addScaledVector(rl,r.y),a.addScaledVector(ol,r.z),a}static isFrontFacing(t,e,n,s){return ni.subVectors(n,e),Li.subVectors(t,e),ni.cross(Li).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ni.subVectors(this.c,this.b),Li.subVectors(this.a,this.b),ni.cross(Li).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;er.subVectors(s,n),nr.subVectors(r,n),el.subVectors(t,n);let c=er.dot(el),h=nr.dot(el);if(c<=0&&h<=0)return e.copy(n);nl.subVectors(t,s);let f=er.dot(nl),u=nr.dot(nl);if(f>=0&&u<=f)return e.copy(s);let l=c*u-f*h;if(l<=0&&c>=0&&f<=0)return a=c/(c-f),e.copy(n).addScaledVector(er,a);il.subVectors(t,r);let d=er.dot(il),v=nr.dot(il);if(v>=0&&d<=v)return e.copy(r);let x=d*h-c*v;if(x<=0&&h>=0&&v<=0)return o=h/(h-v),e.copy(n).addScaledVector(nr,o);let p=f*v-d*u;if(p<=0&&u-f>=0&&d-v>=0)return df.subVectors(r,s),o=(u-f)/(u-f+(d-v)),e.copy(s).addScaledVector(df,o);let g=1/(p+x+l);return a=x*g,o=l*g,e.copy(n).addScaledVector(er,a).addScaledVector(nr,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},cd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ns={h:0,s:0,l:0},Yo={h:0,s:0,l:0};function al(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var ye=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Gn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ge.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=ge.workingColorSpace){return this.r=t,this.g=e,this.b=n,ge.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=ge.workingColorSpace){if(t=e0(t,1),e=en(e,0,1),n=en(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=al(a,r,t+1/3),this.g=al(a,r,t),this.b=al(a,r,t-1/3)}return ge.toWorkingColorSpace(this,s),this}setStyle(t,e=Gn){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Gn){let n=cd[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Fi(t.r),this.g=Fi(t.g),this.b=Fi(t.b),this}copyLinearToSRGB(t){return this.r=ur(t.r),this.g=ur(t.g),this.b=ur(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Gn){return ge.fromWorkingColorSpace(hn.copy(this),t),Math.round(en(hn.r*255,0,255))*65536+Math.round(en(hn.g*255,0,255))*256+Math.round(en(hn.b*255,0,255))}getHexString(t=Gn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ge.workingColorSpace){ge.fromWorkingColorSpace(hn.copy(this),e);let n=hn.r,s=hn.g,r=hn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),c,h,f=(o+a)/2;if(o===a)c=0,h=0;else{let u=a-o;switch(h=f<=.5?u/(a+o):u/(2-a-o),a){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return t.h=c,t.s=h,t.l=f,t}getRGB(t,e=ge.workingColorSpace){return ge.fromWorkingColorSpace(hn.copy(this),e),t.r=hn.r,t.g=hn.g,t.b=hn.b,t}getStyle(t=Gn){ge.fromWorkingColorSpace(hn.copy(this),t);let e=hn.r,n=hn.g,s=hn.b;return t!==Gn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(ns),this.setHSL(ns.h+t,ns.s+e,ns.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(ns),t.getHSL(Yo);let n=Wc(ns.h,Yo.h,e),s=Wc(ns.s,Yo.s,e),r=Wc(ns.l,Yo.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},hn=new ye;ye.NAMES=cd;var m0=0,Ls=class extends cs{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:m0++}),this.uuid=rs(),this.name="",this.blending=lr,this.side=os,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ao,this.blendDst=co,this.blendEquation=Rs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ye(0,0,0),this.blendAlpha=0,this.depthFunc=dr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ju,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ys,this.stencilZFail=Ys,this.stencilZPass=Ys,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==lr&&(n.blending=this.blending),this.side!==os&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==ao&&(n.blendSrc=this.blendSrc),this.blendDst!==co&&(n.blendDst=this.blendDst),this.blendEquation!==Rs&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==dr&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Ju&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ys&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ys&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ys&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Sa=class extends Ls{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new ye(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Tn,this.combine=Kf,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Ge=new N,Zo=new Ct,kt=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=ih,this.updateRanges=[],this.gpuType=mi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Zo.fromBufferAttribute(this,e),Zo.applyMatrix3(t),this.setXY(e,Zo.x,Zo.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ge.fromBufferAttribute(this,e),Ge.applyMatrix3(t),this.setXYZ(e,Ge.x,Ge.y,Ge.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ge.fromBufferAttribute(this,e),Ge.applyMatrix4(t),this.setXYZ(e,Ge.x,Ge.y,Ge.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ge.fromBufferAttribute(this,e),Ge.applyNormalMatrix(t),this.setXYZ(e,Ge.x,Ge.y,Ge.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ge.fromBufferAttribute(this,e),Ge.transformDirection(t),this.setXYZ(e,Ge.x,Ge.y,Ge.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=di(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Pe(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=di(e,this.array)),e}setX(t,e){return this.normalized&&(e=Pe(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=di(e,this.array)),e}setY(t,e){return this.normalized&&(e=Pe(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=di(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Pe(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=di(e,this.array)),e}setW(t,e){return this.normalized&&(e=Pe(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Pe(e,this.array),n=Pe(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=Pe(e,this.array),n=Pe(n,this.array),s=Pe(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=Pe(e,this.array),n=Pe(n,this.array),s=Pe(s,this.array),r=Pe(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==ih&&(t.usage=this.usage),t}};var Ta=class extends kt{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Aa=class extends kt{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var ce=class extends kt{constructor(t,e,n){super(new Float32Array(t),e,n)}},g0=0,Vn=new re,cl=new Wn,ir=new N,Pn=new si,jr=new si,$e=new N,se=class i extends cs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:g0++}),this.uuid=rs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(ad(t)?Aa:Ta)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new te().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Vn.makeRotationFromQuaternion(t),this.applyMatrix4(Vn),this}rotateX(t){return Vn.makeRotationX(t),this.applyMatrix4(Vn),this}rotateY(t){return Vn.makeRotationY(t),this.applyMatrix4(Vn),this}rotateZ(t){return Vn.makeRotationZ(t),this.applyMatrix4(Vn),this}translate(t,e,n){return Vn.makeTranslation(t,e,n),this.applyMatrix4(Vn),this}scale(t,e,n){return Vn.makeScale(t,e,n),this.applyMatrix4(Vn),this}lookAt(t){return cl.lookAt(t),cl.updateMatrix(),this.applyMatrix4(cl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ir).negate(),this.translate(ir.x,ir.y,ir.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ce(n,3))}else{for(let n=0,s=e.count;n<s;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new si);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Pn.setFromBufferAttribute(r),this.morphTargetsRelative?($e.addVectors(this.boundingBox.min,Pn.min),this.boundingBox.expandByPoint($e),$e.addVectors(this.boundingBox.max,Pn.max),this.boundingBox.expandByPoint($e)):(this.boundingBox.expandByPoint(Pn.min),this.boundingBox.expandByPoint(Pn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new vi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(t){let n=this.boundingSphere.center;if(Pn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];jr.setFromBufferAttribute(o),this.morphTargetsRelative?($e.addVectors(Pn.min,jr.min),Pn.expandByPoint($e),$e.addVectors(Pn.max,jr.max),Pn.expandByPoint($e)):(Pn.expandByPoint(jr.min),Pn.expandByPoint(jr.max))}Pn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)$e.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared($e));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],c=this.morphTargetsRelative;for(let h=0,f=o.count;h<f;h++)$e.fromBufferAttribute(o,h),c&&(ir.fromBufferAttribute(t,h),$e.add(ir)),s=Math.max(s,n.distanceToSquared($e))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new kt(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],c=[];for(let L=0;L<n.count;L++)o[L]=new N,c[L]=new N;let h=new N,f=new N,u=new N,l=new Ct,d=new Ct,v=new Ct,x=new N,p=new N;function g(L,M,_){h.fromBufferAttribute(n,L),f.fromBufferAttribute(n,M),u.fromBufferAttribute(n,_),l.fromBufferAttribute(r,L),d.fromBufferAttribute(r,M),v.fromBufferAttribute(r,_),f.sub(h),u.sub(h),d.sub(l),v.sub(l);let w=1/(d.x*v.y-v.x*d.y);isFinite(w)&&(x.copy(f).multiplyScalar(v.y).addScaledVector(u,-d.y).multiplyScalar(w),p.copy(u).multiplyScalar(d.x).addScaledVector(f,-v.x).multiplyScalar(w),o[L].add(x),o[M].add(x),o[_].add(x),c[L].add(p),c[M].add(p),c[_].add(p))}let T=this.groups;T.length===0&&(T=[{start:0,count:t.count}]);for(let L=0,M=T.length;L<M;++L){let _=T[L],w=_.start,I=_.count;for(let P=w,F=w+I;P<F;P+=3)g(t.getX(P+0),t.getX(P+1),t.getX(P+2))}let b=new N,y=new N,C=new N,S=new N;function A(L){C.fromBufferAttribute(s,L),S.copy(C);let M=o[L];b.copy(M),b.sub(C.multiplyScalar(C.dot(M))).normalize(),y.crossVectors(S,M);let w=y.dot(c[L])<0?-1:1;a.setXYZW(L,b.x,b.y,b.z,w)}for(let L=0,M=T.length;L<M;++L){let _=T[L],w=_.start,I=_.count;for(let P=w,F=w+I;P<F;P+=3)A(t.getX(P+0)),A(t.getX(P+1)),A(t.getX(P+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new kt(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let l=0,d=n.count;l<d;l++)n.setXYZ(l,0,0,0);let s=new N,r=new N,a=new N,o=new N,c=new N,h=new N,f=new N,u=new N;if(t)for(let l=0,d=t.count;l<d;l+=3){let v=t.getX(l+0),x=t.getX(l+1),p=t.getX(l+2);s.fromBufferAttribute(e,v),r.fromBufferAttribute(e,x),a.fromBufferAttribute(e,p),f.subVectors(a,r),u.subVectors(s,r),f.cross(u),o.fromBufferAttribute(n,v),c.fromBufferAttribute(n,x),h.fromBufferAttribute(n,p),o.add(f),c.add(f),h.add(f),n.setXYZ(v,o.x,o.y,o.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(p,h.x,h.y,h.z)}else for(let l=0,d=e.count;l<d;l+=3)s.fromBufferAttribute(e,l+0),r.fromBufferAttribute(e,l+1),a.fromBufferAttribute(e,l+2),f.subVectors(a,r),u.subVectors(s,r),f.cross(u),n.setXYZ(l+0,f.x,f.y,f.z),n.setXYZ(l+1,f.x,f.y,f.z),n.setXYZ(l+2,f.x,f.y,f.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)$e.fromBufferAttribute(t,e),$e.normalize(),t.setXYZ(e,$e.x,$e.y,$e.z)}toNonIndexed(){function t(o,c){let h=o.array,f=o.itemSize,u=o.normalized,l=new h.constructor(c.length*f),d=0,v=0;for(let x=0,p=c.length;x<p;x++){o.isInterleavedBufferAttribute?d=c[x]*o.data.stride+o.offset:d=c[x]*f;for(let g=0;g<f;g++)l[v++]=h[d++]}return new kt(l,f,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let c=s[o],h=t(c,n);e.setAttribute(o,h)}let r=this.morphAttributes;for(let o in r){let c=[],h=r[o];for(let f=0,u=h.length;f<u;f++){let l=h[f],d=t(l,n);c.push(d)}e.morphAttributes[o]=c}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let h=a[o];e.addGroup(h.start,h.count,h.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let h in c)c[h]!==void 0&&(t[h]=c[h]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let h=n[c];t.data.attributes[c]=h.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let h=this.morphAttributes[c],f=[];for(let u=0,l=h.length;u<l;u++){let d=h[u];f.push(d.toJSON(t.data))}f.length>0&&(s[c]=f,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let s=t.attributes;for(let h in s){let f=s[h];this.setAttribute(h,f.clone(e))}let r=t.morphAttributes;for(let h in r){let f=[],u=r[h];for(let l=0,d=u.length;l<d;l++)f.push(u[l].clone(e));this.morphAttributes[h]=f}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let h=0,f=a.length;h<f;h++){let u=a[h];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},pf=new re,ws=new Ma,$o=new vi,mf=new N,Ko=new N,Jo=new N,Qo=new N,ll=new N,jo=new N,gf=new N,ta=new N,Ee=class extends Wn{constructor(t=new se,e=new Sa){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){jo.set(0,0,0);for(let c=0,h=r.length;c<h;c++){let f=o[c],u=r[c];f!==0&&(ll.fromBufferAttribute(u,t),a?jo.addScaledVector(ll,f):jo.addScaledVector(ll.sub(e),f))}e.add(jo)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),$o.copy(n.boundingSphere),$o.applyMatrix4(r),ws.copy(t.ray).recast(t.near),!($o.containsPoint(ws.origin)===!1&&(ws.intersectSphere($o,mf)===null||ws.origin.distanceToSquared(mf)>(t.far-t.near)**2))&&(pf.copy(r).invert(),ws.copy(t.ray).applyMatrix4(pf),!(n.boundingBox!==null&&ws.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ws)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,h=r.attributes.uv,f=r.attributes.uv1,u=r.attributes.normal,l=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let v=0,x=l.length;v<x;v++){let p=l[v],g=a[p.materialIndex],T=Math.max(p.start,d.start),b=Math.min(o.count,Math.min(p.start+p.count,d.start+d.count));for(let y=T,C=b;y<C;y+=3){let S=o.getX(y),A=o.getX(y+1),L=o.getX(y+2);s=ea(this,g,t,n,h,f,u,S,A,L),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let v=Math.max(0,d.start),x=Math.min(o.count,d.start+d.count);for(let p=v,g=x;p<g;p+=3){let T=o.getX(p),b=o.getX(p+1),y=o.getX(p+2);s=ea(this,a,t,n,h,f,u,T,b,y),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let v=0,x=l.length;v<x;v++){let p=l[v],g=a[p.materialIndex],T=Math.max(p.start,d.start),b=Math.min(c.count,Math.min(p.start+p.count,d.start+d.count));for(let y=T,C=b;y<C;y+=3){let S=y,A=y+1,L=y+2;s=ea(this,g,t,n,h,f,u,S,A,L),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let v=Math.max(0,d.start),x=Math.min(c.count,d.start+d.count);for(let p=v,g=x;p<g;p+=3){let T=p,b=p+1,y=p+2;s=ea(this,a,t,n,h,f,u,T,b,y),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}};function v0(i,t,e,n,s,r,a,o){let c;if(t.side===Sn?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,t.side===os,o),c===null)return null;ta.copy(o),ta.applyMatrix4(i.matrixWorld);let h=e.ray.origin.distanceTo(ta);return h<e.near||h>e.far?null:{distance:h,point:ta.clone(),object:i}}function ea(i,t,e,n,s,r,a,o,c,h){i.getVertexPosition(o,Ko),i.getVertexPosition(c,Jo),i.getVertexPosition(h,Qo);let f=v0(i,t,e,n,Ko,Jo,Qo,gf);if(f){let u=new N;Cs.getBarycoord(gf,Ko,Jo,Qo,u),s&&(f.uv=Cs.getInterpolatedAttribute(s,o,c,h,u,new Ct)),r&&(f.uv1=Cs.getInterpolatedAttribute(r,o,c,h,u,new Ct)),a&&(f.normal=Cs.getInterpolatedAttribute(a,o,c,h,u,new N),f.normal.dot(n.direction)>0&&f.normal.multiplyScalar(-1));let l={a:o,b:c,c:h,normal:new N,materialIndex:0};Cs.getNormal(Ko,Jo,Qo,l.normal),f.face=l,f.barycoord=u}return f}var Ds=class i extends se{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],h=[],f=[],u=[],l=0,d=0;v("z","y","x",-1,-1,n,e,t,a,r,0),v("z","y","x",1,-1,n,e,-t,a,r,1),v("x","z","y",1,1,t,n,e,s,a,2),v("x","z","y",1,-1,t,n,-e,s,a,3),v("x","y","z",1,-1,t,e,n,s,r,4),v("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new ce(h,3)),this.setAttribute("normal",new ce(f,3)),this.setAttribute("uv",new ce(u,2));function v(x,p,g,T,b,y,C,S,A,L,M){let _=y/A,w=C/L,I=y/2,P=C/2,F=S/2,O=A+1,U=L+1,X=0,B=0,st=new N;for(let ct=0;ct<U;ct++){let gt=ct*w-P;for(let At=0;At<O;At++){let Ft=At*_-I;st[x]=Ft*T,st[p]=gt*b,st[g]=F,h.push(st.x,st.y,st.z),st[x]=0,st[p]=0,st[g]=S>0?1:-1,f.push(st.x,st.y,st.z),u.push(At/A),u.push(1-ct/L),X+=1}}for(let ct=0;ct<L;ct++)for(let gt=0;gt<A;gt++){let At=l+gt+O*ct,Ft=l+gt+O*(ct+1),tt=l+(gt+1)+O*(ct+1),K=l+(gt+1)+O*ct;c.push(At,Ft,K),c.push(Ft,tt,K),B+=6}o.addGroup(d,B,M),d+=B,l+=X}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function xr(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function mn(i){let t={};for(let e=0;e<i.length;e++){let n=xr(i[e]);for(let s in n)t[s]=n[s]}return t}function x0(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function ld(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ge.workingColorSpace}var y0={clone:xr,merge:mn},_0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,b0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ri=class extends Ls{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=_0,this.fragmentShader=b0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=xr(t.uniforms),this.uniformsGroups=x0(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},yr=class extends Wn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new re,this.projectionMatrix=new re,this.projectionMatrixInverse=new re,this.coordinateSystem=zi}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},is=new N,vf=new Ct,xf=new Ct,un=class extends yr{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=sh*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Hc*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return sh*2*Math.atan(Math.tan(Hc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){is.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(is.x,is.y).multiplyScalar(-t/is.z),is.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(is.x,is.y).multiplyScalar(-t/is.z)}getViewSize(t,e){return this.getViewBounds(t,vf,xf),e.subVectors(xf,vf)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Hc*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,h=a.fullHeight;r+=a.offsetX*s/c,e-=a.offsetY*n/h,s*=a.width/c,n*=a.height/h}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},sr=-90,rr=1,ah=class extends Wn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new un(sr,rr,t,e);s.layers=this.layers,this.add(s);let r=new un(sr,rr,t,e);r.layers=this.layers,this.add(r);let a=new un(sr,rr,t,e);a.layers=this.layers,this.add(a);let o=new un(sr,rr,t,e);o.layers=this.layers,this.add(o);let c=new un(sr,rr,t,e);c.layers=this.layers,this.add(c);let h=new un(sr,rr,t,e);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,c]=e;for(let h of e)this.remove(h);if(t===zi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===xa)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let h of e)this.add(h),h.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,h,f]=this.children,u=t.getRenderTarget(),l=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),v=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,a),t.setRenderTarget(n,2,s),t.render(e,o),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,h),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,s),t.render(e,f),t.setRenderTarget(u,l,d),t.xr.enabled=v,n.texture.needsPMREMUpdate=!0}},Ea=class extends vn{constructor(t,e,n,s,r,a,o,c,h,f){t=t!==void 0?t:[],e=e!==void 0?e:pr,super(t,e,n,s,r,a,o,c,h,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},ch=class extends Ln{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Ea(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:qe}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ds(5,5,5),r=new ri({name:"CubemapFromEquirect",uniforms:xr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Sn,blending:ss});r.uniforms.tEquirect.value=e;let a=new Ee(s,r),o=e.minFilter;return e.minFilter===pi&&(e.minFilter=qe),new ah(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,n,s){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},hl=new N,M0=new N,w0=new te,Ni=class{constructor(t=new N(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=hl.subVectors(n,e).cross(M0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(hl),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||w0.getNormalMatrix(t),s=this.coplanarPoint(hl).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ss=new vi,na=new N,Ra=class{constructor(t=new Ni,e=new Ni,n=new Ni,s=new Ni,r=new Ni,a=new Ni){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=zi){let n=this.planes,s=t.elements,r=s[0],a=s[1],o=s[2],c=s[3],h=s[4],f=s[5],u=s[6],l=s[7],d=s[8],v=s[9],x=s[10],p=s[11],g=s[12],T=s[13],b=s[14],y=s[15];if(n[0].setComponents(c-r,l-h,p-d,y-g).normalize(),n[1].setComponents(c+r,l+h,p+d,y+g).normalize(),n[2].setComponents(c+a,l+f,p+v,y+T).normalize(),n[3].setComponents(c-a,l-f,p-v,y-T).normalize(),n[4].setComponents(c-o,l-u,p-x,y-b).normalize(),e===zi)n[5].setComponents(c+o,l+u,p+x,y+b).normalize();else if(e===xa)n[5].setComponents(o,u,x,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ss.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ss.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ss)}intersectsSprite(t){return Ss.center.set(0,0,0),Ss.radius=.7071067811865476,Ss.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ss)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(na.x=s.normal.x>0?t.max.x:t.min.x,na.y=s.normal.y>0?t.max.y:t.min.y,na.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(na)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function hd(){let i=null,t=!1,e=null,n=null;function s(r,a){e(r,a),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function S0(i){let t=new WeakMap;function e(o,c){let h=o.array,f=o.usage,u=h.byteLength,l=i.createBuffer();i.bindBuffer(c,l),i.bufferData(c,h,f),o.onUploadCallback();let d;if(h instanceof Float32Array)d=i.FLOAT;else if(h instanceof Uint16Array)o.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)d=i.SHORT;else if(h instanceof Uint32Array)d=i.UNSIGNED_INT;else if(h instanceof Int32Array)d=i.INT;else if(h instanceof Int8Array)d=i.BYTE;else if(h instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:l,type:d,bytesPerElement:h.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,c,h){let f=c.array,u=c.updateRanges;if(i.bindBuffer(h,o),u.length===0)i.bufferSubData(h,0,f);else{u.sort((d,v)=>d.start-v.start);let l=0;for(let d=1;d<u.length;d++){let v=u[l],x=u[d];x.start<=v.start+v.count+1?v.count=Math.max(v.count,x.start+x.count-v.start):(++l,u[l]=x)}u.length=l+1;for(let d=0,v=u.length;d<v;d++){let x=u[d];i.bufferSubData(h,x.start*f.BYTES_PER_ELEMENT,f,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=t.get(o);c&&(i.deleteBuffer(c.buffer),t.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let f=t.get(o);(!f||f.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let h=t.get(o);if(h===void 0)t.set(o,e(o,c));else if(h.version<o.version){if(h.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,o,c),h.version=o.version}}return{get:s,remove:r,update:a}}var fo=class i extends se{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),c=Math.floor(s),h=o+1,f=c+1,u=t/o,l=e/c,d=[],v=[],x=[],p=[];for(let g=0;g<f;g++){let T=g*l-a;for(let b=0;b<h;b++){let y=b*u-r;v.push(y,-T,0),x.push(0,0,1),p.push(b/o),p.push(1-g/c)}}for(let g=0;g<c;g++)for(let T=0;T<o;T++){let b=T+h*g,y=T+h*(g+1),C=T+1+h*(g+1),S=T+1+h*g;d.push(b,y,S),d.push(y,C,S)}this.setIndex(d),this.setAttribute("position",new ce(v,3)),this.setAttribute("normal",new ce(x,3)),this.setAttribute("uv",new ce(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},T0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,A0=`#ifdef USE_ALPHAHASH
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
#endif`,E0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,R0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,C0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,P0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,I0=`#ifdef USE_AOMAP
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
#endif`,L0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,D0=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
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
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,U0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,N0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,z0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,F0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,O0=`#ifdef USE_IRIDESCENCE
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
#endif`,B0=`#ifdef USE_BUMPMAP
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
#endif`,k0=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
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
	#endif
#endif`,V0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,G0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,H0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,W0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,q0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,X0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Y0=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,Z0=`#define PI 3.141592653589793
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
} // validated`,$0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,K0=`vec3 transformedNormal = objectNormal;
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
#endif`,J0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Q0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,j0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,t1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,e1="gl_FragColor = linearToOutputTexel( gl_FragColor );",n1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,i1=`#ifdef USE_ENVMAP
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
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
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
#endif`,s1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,r1=`#ifdef USE_ENVMAP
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
#endif`,o1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,a1=`#ifdef USE_ENVMAP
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
#endif`,c1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,l1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,h1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,u1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,f1=`#ifdef USE_GRADIENTMAP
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
}`,d1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,p1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,m1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,g1=`uniform bool receiveShadow;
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
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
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
#endif`,v1=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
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
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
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
#endif`,x1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,y1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,_1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,b1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,M1=`PhysicalMaterial material;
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
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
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
#endif`,w1=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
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
}`,S1=`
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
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
#endif`,T1=`#if defined( RE_IndirectDiffuse )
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
#endif`,A1=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,E1=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,R1=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,C1=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,P1=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,I1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,L1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,D1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,U1=`#if defined( USE_POINTS_UV )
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
#endif`,N1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,z1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,F1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,O1=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,B1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,k1=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,V1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,G1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,H1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,W1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,q1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,X1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Y1=`#ifdef USE_NORMALMAP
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
#endif`,Z1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,$1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,K1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,J1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Q1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,j1=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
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
}`,tg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,eg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,ng=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,ig=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,sg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,rg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,og=`#if NUM_SPOT_LIGHT_COORDS > 0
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
			float shadowIntensity;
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
			float shadowIntensity;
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
			float shadowIntensity;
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
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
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
		return mix( 1.0, shadow, shadowIntensity );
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
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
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
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,ag=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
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
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,cg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,lg=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,hg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ug=`#ifdef USE_SKINNING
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
#endif`,fg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,dg=`#ifdef USE_SKINNING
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
#endif`,pg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,mg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,gg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,vg=`#ifndef saturate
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
vec3 CineonToneMapping( vec3 color ) {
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
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,xg=`#ifdef USE_TRANSMISSION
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
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,yg=`#ifdef USE_TRANSMISSION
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
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
		
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
		
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		
		#else
		
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,_g=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,bg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Mg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,wg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Sg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Tg=`uniform sampler2D t2D;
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
}`,Ag=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Eg=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Rg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Cg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Pg=`#include <common>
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
	#include <morphinstance_vertex>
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
}`,Ig=`#if DEPTH_PACKING == 3200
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
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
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
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Lg=`#define DISTANCE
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
	#include <morphinstance_vertex>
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
}`,Dg=`#define DISTANCE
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
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,Ug=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Ng=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,zg=`uniform float scale;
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
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Fg=`uniform vec3 diffuse;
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
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Og=`#include <common>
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
	#include <morphinstance_vertex>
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
}`,Bg=`uniform vec3 diffuse;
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
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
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
}`,kg=`#define LAMBERT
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
	#include <morphinstance_vertex>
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
}`,Vg=`#define LAMBERT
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
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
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
}`,Gg=`#define MATCAP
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
	#include <morphinstance_vertex>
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
}`,Hg=`#define MATCAP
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
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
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
}`,Wg=`#define NORMAL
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
	#include <morphinstance_vertex>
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
}`,qg=`#define NORMAL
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
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Xg=`#define PHONG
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
	#include <morphinstance_vertex>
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
}`,Yg=`#define PHONG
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
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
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
}`,Zg=`#define STANDARD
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
	#include <morphinstance_vertex>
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
}`,$g=`#define STANDARD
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
#ifdef USE_DISPERSION
	uniform float dispersion;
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
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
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
}`,Kg=`#define TOON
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
	#include <morphinstance_vertex>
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
}`,Jg=`#define TOON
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
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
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
}`,Qg=`uniform float size;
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
	#include <morphinstance_vertex>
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
}`,jg=`uniform vec3 diffuse;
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
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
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
}`,tv=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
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
}`,ev=`uniform vec3 color;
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
}`,nv=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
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
}`,iv=`uniform vec3 diffuse;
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
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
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
}`,ie={alphahash_fragment:T0,alphahash_pars_fragment:A0,alphamap_fragment:E0,alphamap_pars_fragment:R0,alphatest_fragment:C0,alphatest_pars_fragment:P0,aomap_fragment:I0,aomap_pars_fragment:L0,batching_pars_vertex:D0,batching_vertex:U0,begin_vertex:N0,beginnormal_vertex:z0,bsdfs:F0,iridescence_fragment:O0,bumpmap_pars_fragment:B0,clipping_planes_fragment:k0,clipping_planes_pars_fragment:V0,clipping_planes_pars_vertex:G0,clipping_planes_vertex:H0,color_fragment:W0,color_pars_fragment:q0,color_pars_vertex:X0,color_vertex:Y0,common:Z0,cube_uv_reflection_fragment:$0,defaultnormal_vertex:K0,displacementmap_pars_vertex:J0,displacementmap_vertex:Q0,emissivemap_fragment:j0,emissivemap_pars_fragment:t1,colorspace_fragment:e1,colorspace_pars_fragment:n1,envmap_fragment:i1,envmap_common_pars_fragment:s1,envmap_pars_fragment:r1,envmap_pars_vertex:o1,envmap_physical_pars_fragment:v1,envmap_vertex:a1,fog_vertex:c1,fog_pars_vertex:l1,fog_fragment:h1,fog_pars_fragment:u1,gradientmap_pars_fragment:f1,lightmap_pars_fragment:d1,lights_lambert_fragment:p1,lights_lambert_pars_fragment:m1,lights_pars_begin:g1,lights_toon_fragment:x1,lights_toon_pars_fragment:y1,lights_phong_fragment:_1,lights_phong_pars_fragment:b1,lights_physical_fragment:M1,lights_physical_pars_fragment:w1,lights_fragment_begin:S1,lights_fragment_maps:T1,lights_fragment_end:A1,logdepthbuf_fragment:E1,logdepthbuf_pars_fragment:R1,logdepthbuf_pars_vertex:C1,logdepthbuf_vertex:P1,map_fragment:I1,map_pars_fragment:L1,map_particle_fragment:D1,map_particle_pars_fragment:U1,metalnessmap_fragment:N1,metalnessmap_pars_fragment:z1,morphinstance_vertex:F1,morphcolor_vertex:O1,morphnormal_vertex:B1,morphtarget_pars_vertex:k1,morphtarget_vertex:V1,normal_fragment_begin:G1,normal_fragment_maps:H1,normal_pars_fragment:W1,normal_pars_vertex:q1,normal_vertex:X1,normalmap_pars_fragment:Y1,clearcoat_normal_fragment_begin:Z1,clearcoat_normal_fragment_maps:$1,clearcoat_pars_fragment:K1,iridescence_pars_fragment:J1,opaque_fragment:Q1,packing:j1,premultiplied_alpha_fragment:tg,project_vertex:eg,dithering_fragment:ng,dithering_pars_fragment:ig,roughnessmap_fragment:sg,roughnessmap_pars_fragment:rg,shadowmap_pars_fragment:og,shadowmap_pars_vertex:ag,shadowmap_vertex:cg,shadowmask_pars_fragment:lg,skinbase_vertex:hg,skinning_pars_vertex:ug,skinning_vertex:fg,skinnormal_vertex:dg,specularmap_fragment:pg,specularmap_pars_fragment:mg,tonemapping_fragment:gg,tonemapping_pars_fragment:vg,transmission_fragment:xg,transmission_pars_fragment:yg,uv_pars_fragment:_g,uv_pars_vertex:bg,uv_vertex:Mg,worldpos_vertex:wg,background_vert:Sg,background_frag:Tg,backgroundCube_vert:Ag,backgroundCube_frag:Eg,cube_vert:Rg,cube_frag:Cg,depth_vert:Pg,depth_frag:Ig,distanceRGBA_vert:Lg,distanceRGBA_frag:Dg,equirect_vert:Ug,equirect_frag:Ng,linedashed_vert:zg,linedashed_frag:Fg,meshbasic_vert:Og,meshbasic_frag:Bg,meshlambert_vert:kg,meshlambert_frag:Vg,meshmatcap_vert:Gg,meshmatcap_frag:Hg,meshnormal_vert:Wg,meshnormal_frag:qg,meshphong_vert:Xg,meshphong_frag:Yg,meshphysical_vert:Zg,meshphysical_frag:$g,meshtoon_vert:Kg,meshtoon_frag:Jg,points_vert:Qg,points_frag:jg,shadow_vert:tv,shadow_frag:ev,sprite_vert:nv,sprite_frag:iv},St={common:{diffuse:{value:new ye(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new te},alphaMap:{value:null},alphaMapTransform:{value:new te},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new te}},envmap:{envMap:{value:null},envMapRotation:{value:new te},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new te}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new te}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new te},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new te},normalScale:{value:new Ct(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new te},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new te}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new te}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new te}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ye(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ye(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new te},alphaTest:{value:0},uvTransform:{value:new te}},sprite:{diffuse:{value:new ye(16777215)},opacity:{value:1},center:{value:new Ct(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new te},alphaMap:{value:null},alphaMapTransform:{value:new te},alphaTest:{value:0}}},fi={basic:{uniforms:mn([St.common,St.specularmap,St.envmap,St.aomap,St.lightmap,St.fog]),vertexShader:ie.meshbasic_vert,fragmentShader:ie.meshbasic_frag},lambert:{uniforms:mn([St.common,St.specularmap,St.envmap,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.fog,St.lights,{emissive:{value:new ye(0)}}]),vertexShader:ie.meshlambert_vert,fragmentShader:ie.meshlambert_frag},phong:{uniforms:mn([St.common,St.specularmap,St.envmap,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.fog,St.lights,{emissive:{value:new ye(0)},specular:{value:new ye(1118481)},shininess:{value:30}}]),vertexShader:ie.meshphong_vert,fragmentShader:ie.meshphong_frag},standard:{uniforms:mn([St.common,St.envmap,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.roughnessmap,St.metalnessmap,St.fog,St.lights,{emissive:{value:new ye(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ie.meshphysical_vert,fragmentShader:ie.meshphysical_frag},toon:{uniforms:mn([St.common,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.gradientmap,St.fog,St.lights,{emissive:{value:new ye(0)}}]),vertexShader:ie.meshtoon_vert,fragmentShader:ie.meshtoon_frag},matcap:{uniforms:mn([St.common,St.bumpmap,St.normalmap,St.displacementmap,St.fog,{matcap:{value:null}}]),vertexShader:ie.meshmatcap_vert,fragmentShader:ie.meshmatcap_frag},points:{uniforms:mn([St.points,St.fog]),vertexShader:ie.points_vert,fragmentShader:ie.points_frag},dashed:{uniforms:mn([St.common,St.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ie.linedashed_vert,fragmentShader:ie.linedashed_frag},depth:{uniforms:mn([St.common,St.displacementmap]),vertexShader:ie.depth_vert,fragmentShader:ie.depth_frag},normal:{uniforms:mn([St.common,St.bumpmap,St.normalmap,St.displacementmap,{opacity:{value:1}}]),vertexShader:ie.meshnormal_vert,fragmentShader:ie.meshnormal_frag},sprite:{uniforms:mn([St.sprite,St.fog]),vertexShader:ie.sprite_vert,fragmentShader:ie.sprite_frag},background:{uniforms:{uvTransform:{value:new te},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ie.background_vert,fragmentShader:ie.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new te}},vertexShader:ie.backgroundCube_vert,fragmentShader:ie.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ie.cube_vert,fragmentShader:ie.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ie.equirect_vert,fragmentShader:ie.equirect_frag},distanceRGBA:{uniforms:mn([St.common,St.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ie.distanceRGBA_vert,fragmentShader:ie.distanceRGBA_frag},shadow:{uniforms:mn([St.lights,St.fog,{color:{value:new ye(0)},opacity:{value:1}}]),vertexShader:ie.shadow_vert,fragmentShader:ie.shadow_frag}};fi.physical={uniforms:mn([fi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new te},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new te},clearcoatNormalScale:{value:new Ct(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new te},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new te},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new te},sheen:{value:0},sheenColor:{value:new ye(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new te},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new te},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new te},transmissionSamplerSize:{value:new Ct},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new te},attenuationDistance:{value:0},attenuationColor:{value:new ye(0)},specularColor:{value:new ye(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new te},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new te},anisotropyVector:{value:new Ct},anisotropyMap:{value:null},anisotropyMapTransform:{value:new te}}]),vertexShader:ie.meshphysical_vert,fragmentShader:ie.meshphysical_frag};var ia={r:0,b:0,g:0},Ts=new Tn,sv=new re;function rv(i,t,e,n,s,r,a){let o=new ye(0),c=r===!0?0:1,h,f,u=null,l=0,d=null;function v(T){let b=T.isScene===!0?T.background:null;return b&&b.isTexture&&(b=(T.backgroundBlurriness>0?e:t).get(b)),b}function x(T){let b=!1,y=v(T);y===null?g(o,c):y&&y.isColor&&(g(y,1),b=!0);let C=i.xr.getEnvironmentBlendMode();C==="additive"?n.buffers.color.setClear(0,0,0,1,a):C==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||b)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function p(T,b){let y=v(b);y&&(y.isCubeTexture||y.mapping===Wa)?(f===void 0&&(f=new Ee(new Ds(1,1,1),new ri({name:"BackgroundCubeMaterial",uniforms:xr(fi.backgroundCube.uniforms),vertexShader:fi.backgroundCube.vertexShader,fragmentShader:fi.backgroundCube.fragmentShader,side:Sn,depthTest:!1,depthWrite:!1,fog:!1})),f.geometry.deleteAttribute("normal"),f.geometry.deleteAttribute("uv"),f.onBeforeRender=function(C,S,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(f.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(f)),Ts.copy(b.backgroundRotation),Ts.x*=-1,Ts.y*=-1,Ts.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Ts.y*=-1,Ts.z*=-1),f.material.uniforms.envMap.value=y,f.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,f.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,f.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,f.material.uniforms.backgroundRotation.value.setFromMatrix4(sv.makeRotationFromEuler(Ts)),f.material.toneMapped=ge.getTransfer(y.colorSpace)!==Ce,(u!==y||l!==y.version||d!==i.toneMapping)&&(f.material.needsUpdate=!0,u=y,l=y.version,d=i.toneMapping),f.layers.enableAll(),T.unshift(f,f.geometry,f.material,0,0,null)):y&&y.isTexture&&(h===void 0&&(h=new Ee(new fo(2,2),new ri({name:"BackgroundMaterial",uniforms:xr(fi.background.uniforms),vertexShader:fi.background.vertexShader,fragmentShader:fi.background.fragmentShader,side:os,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),Object.defineProperty(h.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(h)),h.material.uniforms.t2D.value=y,h.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,h.material.toneMapped=ge.getTransfer(y.colorSpace)!==Ce,y.matrixAutoUpdate===!0&&y.updateMatrix(),h.material.uniforms.uvTransform.value.copy(y.matrix),(u!==y||l!==y.version||d!==i.toneMapping)&&(h.material.needsUpdate=!0,u=y,l=y.version,d=i.toneMapping),h.layers.enableAll(),T.unshift(h,h.geometry,h.material,0,0,null))}function g(T,b){T.getRGB(ia,ld(i)),n.buffers.color.setClear(ia.r,ia.g,ia.b,b,a)}return{getClearColor:function(){return o},setClearColor:function(T,b=1){o.set(T),c=b,g(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(T){c=T,g(o,c)},render:x,addToRenderList:p}}function ov(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=l(null),r=s,a=!1;function o(_,w,I,P,F){let O=!1,U=u(P,I,w);r!==U&&(r=U,h(r.object)),O=d(_,P,I,F),O&&v(_,P,I,F),F!==null&&t.update(F,i.ELEMENT_ARRAY_BUFFER),(O||a)&&(a=!1,y(_,w,I,P),F!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(F).buffer))}function c(){return i.createVertexArray()}function h(_){return i.bindVertexArray(_)}function f(_){return i.deleteVertexArray(_)}function u(_,w,I){let P=I.wireframe===!0,F=n[_.id];F===void 0&&(F={},n[_.id]=F);let O=F[w.id];O===void 0&&(O={},F[w.id]=O);let U=O[P];return U===void 0&&(U=l(c()),O[P]=U),U}function l(_){let w=[],I=[],P=[];for(let F=0;F<e;F++)w[F]=0,I[F]=0,P[F]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:w,enabledAttributes:I,attributeDivisors:P,object:_,attributes:{},index:null}}function d(_,w,I,P){let F=r.attributes,O=w.attributes,U=0,X=I.getAttributes();for(let B in X)if(X[B].location>=0){let ct=F[B],gt=O[B];if(gt===void 0&&(B==="instanceMatrix"&&_.instanceMatrix&&(gt=_.instanceMatrix),B==="instanceColor"&&_.instanceColor&&(gt=_.instanceColor)),ct===void 0||ct.attribute!==gt||gt&&ct.data!==gt.data)return!0;U++}return r.attributesNum!==U||r.index!==P}function v(_,w,I,P){let F={},O=w.attributes,U=0,X=I.getAttributes();for(let B in X)if(X[B].location>=0){let ct=O[B];ct===void 0&&(B==="instanceMatrix"&&_.instanceMatrix&&(ct=_.instanceMatrix),B==="instanceColor"&&_.instanceColor&&(ct=_.instanceColor));let gt={};gt.attribute=ct,ct&&ct.data&&(gt.data=ct.data),F[B]=gt,U++}r.attributes=F,r.attributesNum=U,r.index=P}function x(){let _=r.newAttributes;for(let w=0,I=_.length;w<I;w++)_[w]=0}function p(_){g(_,0)}function g(_,w){let I=r.newAttributes,P=r.enabledAttributes,F=r.attributeDivisors;I[_]=1,P[_]===0&&(i.enableVertexAttribArray(_),P[_]=1),F[_]!==w&&(i.vertexAttribDivisor(_,w),F[_]=w)}function T(){let _=r.newAttributes,w=r.enabledAttributes;for(let I=0,P=w.length;I<P;I++)w[I]!==_[I]&&(i.disableVertexAttribArray(I),w[I]=0)}function b(_,w,I,P,F,O,U){U===!0?i.vertexAttribIPointer(_,w,I,F,O):i.vertexAttribPointer(_,w,I,P,F,O)}function y(_,w,I,P){x();let F=P.attributes,O=I.getAttributes(),U=w.defaultAttributeValues;for(let X in O){let B=O[X];if(B.location>=0){let st=F[X];if(st===void 0&&(X==="instanceMatrix"&&_.instanceMatrix&&(st=_.instanceMatrix),X==="instanceColor"&&_.instanceColor&&(st=_.instanceColor)),st!==void 0){let ct=st.normalized,gt=st.itemSize,At=t.get(st);if(At===void 0)continue;let Ft=At.buffer,tt=At.type,K=At.bytesPerElement,dt=tt===i.INT||tt===i.UNSIGNED_INT||st.gpuType===Gh;if(st.isInterleavedBufferAttribute){let it=st.data,Mt=it.stride,Ot=st.offset;if(it.isInstancedInterleavedBuffer){for(let Nt=0;Nt<B.locationSize;Nt++)g(B.location+Nt,it.meshPerAttribute);_.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=it.meshPerAttribute*it.count)}else for(let Nt=0;Nt<B.locationSize;Nt++)p(B.location+Nt);i.bindBuffer(i.ARRAY_BUFFER,Ft);for(let Nt=0;Nt<B.locationSize;Nt++)b(B.location+Nt,gt/B.locationSize,tt,ct,Mt*K,(Ot+gt/B.locationSize*Nt)*K,dt)}else{if(st.isInstancedBufferAttribute){for(let it=0;it<B.locationSize;it++)g(B.location+it,st.meshPerAttribute);_.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=st.meshPerAttribute*st.count)}else for(let it=0;it<B.locationSize;it++)p(B.location+it);i.bindBuffer(i.ARRAY_BUFFER,Ft);for(let it=0;it<B.locationSize;it++)b(B.location+it,gt/B.locationSize,tt,ct,gt*K,gt/B.locationSize*it*K,dt)}}else if(U!==void 0){let ct=U[X];if(ct!==void 0)switch(ct.length){case 2:i.vertexAttrib2fv(B.location,ct);break;case 3:i.vertexAttrib3fv(B.location,ct);break;case 4:i.vertexAttrib4fv(B.location,ct);break;default:i.vertexAttrib1fv(B.location,ct)}}}}T()}function C(){L();for(let _ in n){let w=n[_];for(let I in w){let P=w[I];for(let F in P)f(P[F].object),delete P[F];delete w[I]}delete n[_]}}function S(_){if(n[_.id]===void 0)return;let w=n[_.id];for(let I in w){let P=w[I];for(let F in P)f(P[F].object),delete P[F];delete w[I]}delete n[_.id]}function A(_){for(let w in n){let I=n[w];if(I[_.id]===void 0)continue;let P=I[_.id];for(let F in P)f(P[F].object),delete P[F];delete I[_.id]}}function L(){M(),a=!0,r!==s&&(r=s,h(r.object))}function M(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:L,resetDefaultState:M,dispose:C,releaseStatesOfGeometry:S,releaseStatesOfProgram:A,initAttributes:x,enableAttribute:p,disableUnusedAttributes:T}}function av(i,t,e){let n;function s(h){n=h}function r(h,f){i.drawArrays(n,h,f),e.update(f,n,1)}function a(h,f,u){u!==0&&(i.drawArraysInstanced(n,h,f,u),e.update(f,n,u))}function o(h,f,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,h,0,f,0,u);let d=0;for(let v=0;v<u;v++)d+=f[v];e.update(d,n,1)}function c(h,f,u,l){if(u===0)return;let d=t.get("WEBGL_multi_draw");if(d===null)for(let v=0;v<h.length;v++)a(h[v],f[v],l[v]);else{d.multiDrawArraysInstancedWEBGL(n,h,0,f,0,l,0,u);let v=0;for(let x=0;x<u;x++)v+=f[x]*l[x];e.update(v,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function cv(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let A=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(A){return!(A!==gn&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(A){let L=A===xo&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(A!==In&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==mi&&!L)}function c(A){if(A==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=e.precision!==void 0?e.precision:"highp",f=c(h);f!==h&&(console.warn("THREE.WebGLRenderer:",h,"not supported, using",f,"instead."),h=f);let u=e.logarithmicDepthBuffer===!0,l=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),T=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),b=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),C=v>0,S=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:h,logarithmicDepthBuffer:u,reverseDepthBuffer:l,maxTextures:d,maxVertexTextures:v,maxTextureSize:x,maxCubemapSize:p,maxAttributes:g,maxVertexUniforms:T,maxVaryings:b,maxFragmentUniforms:y,vertexTextures:C,maxSamples:S}}function lv(i){let t=this,e=null,n=0,s=!1,r=!1,a=new Ni,o=new te,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,l){let d=u.length!==0||l||n!==0||s;return s=l,n=u.length,d},this.beginShadows=function(){r=!0,f(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,l){e=f(u,l,0)},this.setState=function(u,l,d){let v=u.clippingPlanes,x=u.clipIntersection,p=u.clipShadows,g=i.get(u);if(!s||v===null||v.length===0||r&&!p)r?f(null):h();else{let T=r?0:n,b=T*4,y=g.clippingState||null;c.value=y,y=f(v,l,b,d);for(let C=0;C!==b;++C)y[C]=e[C];g.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=T}};function h(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function f(u,l,d,v){let x=u!==null?u.length:0,p=null;if(x!==0){if(p=c.value,v!==!0||p===null){let g=d+x*4,T=l.matrixWorldInverse;o.getNormalMatrix(T),(p===null||p.length<g)&&(p=new Float32Array(g));for(let b=0,y=d;b!==x;++b,y+=4)a.copy(u[b]).applyMatrix4(T,o),a.normal.toArray(p,y),p[y+3]=a.constant}c.value=p,c.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,p}}function hv(i){let t=new WeakMap;function e(a,o){return o===El?a.mapping=pr:o===Rl&&(a.mapping=mr),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===El||o===Rl)if(t.has(a)){let c=t.get(a).texture;return e(c,a.mapping)}else{let c=a.image;if(c&&c.height>0){let h=new ch(c.height);return h.fromEquirectangularTexture(i,a),t.set(a,h),a.addEventListener("dispose",s),e(h.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let c=t.get(o);c!==void 0&&(t.delete(o),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var po=class extends yr{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let h=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=h*this.view.offsetX,a=r+h*this.view.width,o-=f*this.view.offsetY,c=o-f*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},cr=4,yf=[.125,.215,.35,.446,.526,.582],Ps=20,ul=new po,_f=new ye,fl=null,dl=0,pl=0,ml=!1,Es=(1+Math.sqrt(5))/2,or=1/Es,bf=[new N(-Es,or,0),new N(Es,or,0),new N(-or,0,Es),new N(or,0,Es),new N(0,Es,-or),new N(0,Es,or),new N(-1,1,-1),new N(1,1,-1),new N(-1,1,1),new N(1,1,1)],Ca=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){fl=this._renderer.getRenderTarget(),dl=this._renderer.getActiveCubeFace(),pl=this._renderer.getActiveMipmapLevel(),ml=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Sf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=wf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(fl,dl,pl),this._renderer.xr.enabled=ml,t.scissorTest=!1,sa(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===pr||t.mapping===mr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),fl=this._renderer.getRenderTarget(),dl=this._renderer.getActiveCubeFace(),pl=this._renderer.getActiveMipmapLevel(),ml=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:qe,minFilter:qe,generateMipmaps:!1,type:xo,format:gn,colorSpace:ls,depthBuffer:!1},s=Mf(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Mf(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=uv(r)),this._blurMaterial=fv(r,t,e)}return s}_compileMaterial(t){let e=new Ee(this._lodPlanes[0],t);this._renderer.compile(e,ul)}_sceneToCubeUV(t,e,n,s){let o=new un(90,1,e,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],f=this._renderer,u=f.autoClear,l=f.toneMapping;f.getClearColor(_f),f.toneMapping=gi,f.autoClear=!1;let d=new Sa({name:"PMREM.Background",side:Sn,depthWrite:!1,depthTest:!1}),v=new Ee(new Ds,d),x=!1,p=t.background;p?p.isColor&&(d.color.copy(p),t.background=null,x=!0):(d.color.copy(_f),x=!0);for(let g=0;g<6;g++){let T=g%3;T===0?(o.up.set(0,c[g],0),o.lookAt(h[g],0,0)):T===1?(o.up.set(0,0,c[g]),o.lookAt(0,h[g],0)):(o.up.set(0,c[g],0),o.lookAt(0,0,h[g]));let b=this._cubeSize;sa(s,T*b,g>2?b:0,b,b),f.setRenderTarget(s),x&&f.render(v,o),f.render(t,o)}v.geometry.dispose(),v.material.dispose(),f.toneMapping=l,f.autoClear=u,t.background=p}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===pr||t.mapping===mr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Sf()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=wf());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new Ee(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;let c=this._cubeSize;sa(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(a,ul)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=bf[(s-r-1)%bf.length];this._blur(t,r-1,r,a,o)}e.autoClear=n}_blur(t,e,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,s,"latitudinal",r),this._halfBlur(a,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,a,o){let c=this._renderer,h=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let f=3,u=new Ee(this._lodPlanes[s],h),l=h.uniforms,d=this._sizeLods[n]-1,v=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Ps-1),x=r/v,p=isFinite(r)?1+Math.floor(f*x):Ps;p>Ps&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${Ps}`);let g=[],T=0;for(let A=0;A<Ps;++A){let L=A/x,M=Math.exp(-L*L/2);g.push(M),A===0?T+=M:A<p&&(T+=2*M)}for(let A=0;A<g.length;A++)g[A]=g[A]/T;l.envMap.value=t.texture,l.samples.value=p,l.weights.value=g,l.latitudinal.value=a==="latitudinal",o&&(l.poleAxis.value=o);let{_lodMax:b}=this;l.dTheta.value=v,l.mipInt.value=b-n;let y=this._sizeLods[s],C=3*y*(s>b-cr?s-b+cr:0),S=4*(this._cubeSize-y);sa(e,C,S,3*y,2*y),c.setRenderTarget(e),c.render(u,ul)}};function uv(i){let t=[],e=[],n=[],s=i,r=i-cr+1+yf.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);e.push(o);let c=1/o;a>i-cr?c=yf[a-i+cr-1]:a===0&&(c=0),n.push(c);let h=1/(o-2),f=-h,u=1+h,l=[f,f,u,f,u,u,f,f,u,u,f,u],d=6,v=6,x=3,p=2,g=1,T=new Float32Array(x*v*d),b=new Float32Array(p*v*d),y=new Float32Array(g*v*d);for(let S=0;S<d;S++){let A=S%3*2/3-1,L=S>2?0:-1,M=[A,L,0,A+2/3,L,0,A+2/3,L+1,0,A,L,0,A+2/3,L+1,0,A,L+1,0];T.set(M,x*v*S),b.set(l,p*v*S);let _=[S,S,S,S,S,S];y.set(_,g*v*S)}let C=new se;C.setAttribute("position",new kt(T,x)),C.setAttribute("uv",new kt(b,p)),C.setAttribute("faceIndex",new kt(y,g)),t.push(C),s>cr&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Mf(i,t,e){let n=new Ln(i,t,e);return n.texture.mapping=Wa,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function sa(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function fv(i,t,e){let n=new Float32Array(Ps),s=new N(0,1,0);return new ri({name:"SphericalGaussianBlur",defines:{n:Ps,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:$h(),fragmentShader:`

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
		`,blending:ss,depthTest:!1,depthWrite:!1})}function wf(){return new ri({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:$h(),fragmentShader:`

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
		`,blending:ss,depthTest:!1,depthWrite:!1})}function Sf(){return new ri({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:$h(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ss,depthTest:!1,depthWrite:!1})}function $h(){return`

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
	`}function dv(i){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){let c=o.mapping,h=c===El||c===Rl,f=c===pr||c===mr;if(h||f){let u=t.get(o),l=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==l)return e===null&&(e=new Ca(i)),u=h?e.fromEquirectangular(o,u):e.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),u.texture;if(u!==void 0)return u.texture;{let d=o.image;return h&&d&&d.height>0||f&&d&&s(d)?(e===null&&(e=new Ca(i)),u=h?e.fromEquirectangular(o):e.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),o.addEventListener("dispose",r),u.texture):null}}}return o}function s(o){let c=0,h=6;for(let f=0;f<h;f++)o[f]!==void 0&&c++;return c===h}function r(o){let c=o.target;c.removeEventListener("dispose",r);let h=t.get(c);h!==void 0&&(t.delete(c),h.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function pv(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&no("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function mv(i,t,e,n){let s={},r=new WeakMap;function a(u){let l=u.target;l.index!==null&&t.remove(l.index);for(let v in l.attributes)t.remove(l.attributes[v]);for(let v in l.morphAttributes){let x=l.morphAttributes[v];for(let p=0,g=x.length;p<g;p++)t.remove(x[p])}l.removeEventListener("dispose",a),delete s[l.id];let d=r.get(l);d&&(t.remove(d),r.delete(l)),n.releaseStatesOfGeometry(l),l.isInstancedBufferGeometry===!0&&delete l._maxInstanceCount,e.memory.geometries--}function o(u,l){return s[l.id]===!0||(l.addEventListener("dispose",a),s[l.id]=!0,e.memory.geometries++),l}function c(u){let l=u.attributes;for(let v in l)t.update(l[v],i.ARRAY_BUFFER);let d=u.morphAttributes;for(let v in d){let x=d[v];for(let p=0,g=x.length;p<g;p++)t.update(x[p],i.ARRAY_BUFFER)}}function h(u){let l=[],d=u.index,v=u.attributes.position,x=0;if(d!==null){let T=d.array;x=d.version;for(let b=0,y=T.length;b<y;b+=3){let C=T[b+0],S=T[b+1],A=T[b+2];l.push(C,S,S,A,A,C)}}else if(v!==void 0){let T=v.array;x=v.version;for(let b=0,y=T.length/3-1;b<y;b+=3){let C=b+0,S=b+1,A=b+2;l.push(C,S,S,A,A,C)}}else return;let p=new(ad(l)?Aa:Ta)(l,1);p.version=x;let g=r.get(u);g&&t.remove(g),r.set(u,p)}function f(u){let l=r.get(u);if(l){let d=u.index;d!==null&&l.version<d.version&&h(u)}else h(u);return r.get(u)}return{get:o,update:c,getWireframeAttribute:f}}function gv(i,t,e){let n;function s(l){n=l}let r,a;function o(l){r=l.type,a=l.bytesPerElement}function c(l,d){i.drawElements(n,d,r,l*a),e.update(d,n,1)}function h(l,d,v){v!==0&&(i.drawElementsInstanced(n,d,r,l*a,v),e.update(d,n,v))}function f(l,d,v){if(v===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,l,0,v);let p=0;for(let g=0;g<v;g++)p+=d[g];e.update(p,n,1)}function u(l,d,v,x){if(v===0)return;let p=t.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<l.length;g++)h(l[g]/a,d[g],x[g]);else{p.multiDrawElementsInstancedWEBGL(n,d,0,r,l,0,x,0,v);let g=0;for(let T=0;T<v;T++)g+=d[T]*x[T];e.update(g,n,1)}}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=h,this.renderMultiDraw=f,this.renderMultiDrawInstances=u}function vv(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function xv(i,t,e){let n=new WeakMap,s=new Me;function r(a,o,c){let h=a.morphTargetInfluences,f=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=f!==void 0?f.length:0,l=n.get(o);if(l===void 0||l.count!==u){let M=function(){A.dispose(),n.delete(o),o.removeEventListener("dispose",M)};l!==void 0&&l.texture.dispose();let d=o.morphAttributes.position!==void 0,v=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],T=o.morphAttributes.color||[],b=0;d===!0&&(b=1),v===!0&&(b=2),x===!0&&(b=3);let y=o.attributes.position.count*b,C=1;y>t.maxTextureSize&&(C=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let S=new Float32Array(y*C*4*u),A=new ho(S,y,C,u);A.type=mi,A.needsUpdate=!0;let L=b*4;for(let _=0;_<u;_++){let w=p[_],I=g[_],P=T[_],F=y*C*4*_;for(let O=0;O<w.count;O++){let U=O*L;d===!0&&(s.fromBufferAttribute(w,O),S[F+U+0]=s.x,S[F+U+1]=s.y,S[F+U+2]=s.z,S[F+U+3]=0),v===!0&&(s.fromBufferAttribute(I,O),S[F+U+4]=s.x,S[F+U+5]=s.y,S[F+U+6]=s.z,S[F+U+7]=0),x===!0&&(s.fromBufferAttribute(P,O),S[F+U+8]=s.x,S[F+U+9]=s.y,S[F+U+10]=s.z,S[F+U+11]=P.itemSize===4?s.w:1)}}l={count:u,texture:A,size:new Ct(y,C)},n.set(o,l),o.addEventListener("dispose",M)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let d=0;for(let x=0;x<h.length;x++)d+=h[x];let v=o.morphTargetsRelative?1:1-d;c.getUniforms().setValue(i,"morphTargetBaseInfluence",v),c.getUniforms().setValue(i,"morphTargetInfluences",h)}c.getUniforms().setValue(i,"morphTargetsTexture",l.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",l.size)}return{update:r}}function yv(i,t,e,n){let s=new WeakMap;function r(c){let h=n.render.frame,f=c.geometry,u=t.get(c,f);if(s.get(u)!==h&&(t.update(u),s.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),s.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,h))),c.isSkinnedMesh){let l=c.skeleton;s.get(l)!==h&&(l.update(),s.set(l,h))}return u}function a(){s=new WeakMap}function o(c){let h=c.target;h.removeEventListener("dispose",o),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:r,dispose:a}}var _r=class extends vn{constructor(t,e,n,s,r,a,o,c,h,f=hr){if(f!==hr&&f!==vr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&f===hr&&(n=Oi),n===void 0&&f===vr&&(n=gr),super(null,s,r,a,o,c,f,n,h),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:fn,this.minFilter=c!==void 0?c:fn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},ud=new vn,Tf=new _r(1,1),fd=new ho,dd=new uo,pd=new Ea,Af=[],Ef=[],Rf=new Float32Array(16),Cf=new Float32Array(9),Pf=new Float32Array(4);function Sr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Af[s];if(r===void 0&&(r=new Float32Array(s),Af[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function Xe(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Ye(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Ya(i,t){let e=Ef[t];e===void 0&&(e=new Int32Array(t),Ef[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function _v(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function bv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Xe(e,t))return;i.uniform2fv(this.addr,t),Ye(e,t)}}function Mv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Xe(e,t))return;i.uniform3fv(this.addr,t),Ye(e,t)}}function wv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Xe(e,t))return;i.uniform4fv(this.addr,t),Ye(e,t)}}function Sv(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Xe(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Ye(e,t)}else{if(Xe(e,n))return;Pf.set(n),i.uniformMatrix2fv(this.addr,!1,Pf),Ye(e,n)}}function Tv(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Xe(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Ye(e,t)}else{if(Xe(e,n))return;Cf.set(n),i.uniformMatrix3fv(this.addr,!1,Cf),Ye(e,n)}}function Av(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Xe(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Ye(e,t)}else{if(Xe(e,n))return;Rf.set(n),i.uniformMatrix4fv(this.addr,!1,Rf),Ye(e,n)}}function Ev(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Rv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Xe(e,t))return;i.uniform2iv(this.addr,t),Ye(e,t)}}function Cv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Xe(e,t))return;i.uniform3iv(this.addr,t),Ye(e,t)}}function Pv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Xe(e,t))return;i.uniform4iv(this.addr,t),Ye(e,t)}}function Iv(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Lv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Xe(e,t))return;i.uniform2uiv(this.addr,t),Ye(e,t)}}function Dv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Xe(e,t))return;i.uniform3uiv(this.addr,t),Ye(e,t)}}function Uv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Xe(e,t))return;i.uniform4uiv(this.addr,t),Ye(e,t)}}function Nv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Tf.compareFunction=Xa,r=Tf):r=ud,e.setTexture2D(t||r,s)}function zv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||dd,s)}function Fv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||pd,s)}function Ov(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||fd,s)}function Bv(i){switch(i){case 5126:return _v;case 35664:return bv;case 35665:return Mv;case 35666:return wv;case 35674:return Sv;case 35675:return Tv;case 35676:return Av;case 5124:case 35670:return Ev;case 35667:case 35671:return Rv;case 35668:case 35672:return Cv;case 35669:case 35673:return Pv;case 5125:return Iv;case 36294:return Lv;case 36295:return Dv;case 36296:return Uv;case 35678:case 36198:case 36298:case 36306:case 35682:return Nv;case 35679:case 36299:case 36307:return zv;case 35680:case 36300:case 36308:case 36293:return Fv;case 36289:case 36303:case 36311:case 36292:return Ov}}function kv(i,t){i.uniform1fv(this.addr,t)}function Vv(i,t){let e=Sr(t,this.size,2);i.uniform2fv(this.addr,e)}function Gv(i,t){let e=Sr(t,this.size,3);i.uniform3fv(this.addr,e)}function Hv(i,t){let e=Sr(t,this.size,4);i.uniform4fv(this.addr,e)}function Wv(i,t){let e=Sr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function qv(i,t){let e=Sr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Xv(i,t){let e=Sr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Yv(i,t){i.uniform1iv(this.addr,t)}function Zv(i,t){i.uniform2iv(this.addr,t)}function $v(i,t){i.uniform3iv(this.addr,t)}function Kv(i,t){i.uniform4iv(this.addr,t)}function Jv(i,t){i.uniform1uiv(this.addr,t)}function Qv(i,t){i.uniform2uiv(this.addr,t)}function jv(i,t){i.uniform3uiv(this.addr,t)}function tx(i,t){i.uniform4uiv(this.addr,t)}function ex(i,t,e){let n=this.cache,s=t.length,r=Ya(e,s);Xe(n,r)||(i.uniform1iv(this.addr,r),Ye(n,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||ud,r[a])}function nx(i,t,e){let n=this.cache,s=t.length,r=Ya(e,s);Xe(n,r)||(i.uniform1iv(this.addr,r),Ye(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||dd,r[a])}function ix(i,t,e){let n=this.cache,s=t.length,r=Ya(e,s);Xe(n,r)||(i.uniform1iv(this.addr,r),Ye(n,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||pd,r[a])}function sx(i,t,e){let n=this.cache,s=t.length,r=Ya(e,s);Xe(n,r)||(i.uniform1iv(this.addr,r),Ye(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||fd,r[a])}function rx(i){switch(i){case 5126:return kv;case 35664:return Vv;case 35665:return Gv;case 35666:return Hv;case 35674:return Wv;case 35675:return qv;case 35676:return Xv;case 5124:case 35670:return Yv;case 35667:case 35671:return Zv;case 35668:case 35672:return $v;case 35669:case 35673:return Kv;case 5125:return Jv;case 36294:return Qv;case 36295:return jv;case 36296:return tx;case 35678:case 36198:case 36298:case 36306:case 35682:return ex;case 35679:case 36299:case 36307:return nx;case 35680:case 36300:case 36308:case 36293:return ix;case 36289:case 36303:case 36311:case 36292:return sx}}var lh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Bv(e.type)}},hh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=rx(e.type)}},uh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},gl=/(\w+)(\])?(\[|\.)?/g;function If(i,t){i.seq.push(t),i.map[t.id]=t}function ox(i,t,e){let n=i.name,s=n.length;for(gl.lastIndex=0;;){let r=gl.exec(n),a=gl.lastIndex,o=r[1],c=r[2]==="]",h=r[3];if(c&&(o=o|0),h===void 0||h==="["&&a+2===s){If(e,h===void 0?new lh(o,i,t):new hh(o,i,t));break}else{let u=e.map[o];u===void 0&&(u=new uh(o),If(e,u)),e=u}}}var fr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);ox(r,a,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function Lf(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var ax=37297,cx=0;function lx(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var Df=new te;function hx(i){ge._getMatrix(Df,ge.workingColorSpace,i);let t=`mat3( ${Df.elements.map(e=>e.toFixed(4))} )`;switch(ge.getTransfer(i)){case qa:return[t,"LinearTransferOETF"];case Ce:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Uf(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+lx(i.getShaderSource(t),a)}else return s}function ux(i,t){let e=hx(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function fx(i,t){let e;switch(t){case zm:e="Linear";break;case Fm:e="Reinhard";break;case Om:e="Cineon";break;case Bm:e="ACESFilmic";break;case Vm:e="AgX";break;case Gm:e="Neutral";break;case km:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var ra=new N;function dx(){ge.getLuminanceCoefficients(ra);let i=ra.x.toFixed(4),t=ra.y.toFixed(4),e=ra.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function px(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(io).join(`
`)}function mx(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function gx(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function io(i){return i!==""}function Nf(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function zf(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var vx=/^[ \t]*#include +<([\w\d./]+)>/gm;function fh(i){return i.replace(vx,yx)}var xx=new Map;function yx(i,t){let e=ie[t];if(e===void 0){let n=xx.get(t);if(n!==void 0)e=ie[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return fh(e)}var _x=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ff(i){return i.replace(_x,bx)}function bx(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Of(i){let t=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function Mx(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===$f?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===_m?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Ui&&(t="SHADOWMAP_TYPE_VSM"),t}function wx(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case pr:case mr:t="ENVMAP_TYPE_CUBE";break;case Wa:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Sx(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case mr:t="ENVMAP_MODE_REFRACTION";break}return t}function Tx(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Kf:t="ENVMAP_BLENDING_MULTIPLY";break;case Um:t="ENVMAP_BLENDING_MIX";break;case Nm:t="ENVMAP_BLENDING_ADD";break}return t}function Ax(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:n,maxMip:e}}function Ex(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,c=Mx(e),h=wx(e),f=Sx(e),u=Tx(e),l=Ax(e),d=px(e),v=mx(r),x=s.createProgram(),p,g,T=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v].filter(io).join(`
`),p.length>0&&(p+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v].filter(io).join(`
`),g.length>0&&(g+=`
`)):(p=[Of(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+f:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(io).join(`
`),g=[Of(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",e.envMap?"#define "+u:"",l?"#define CUBEUV_TEXEL_WIDTH "+l.texelWidth:"",l?"#define CUBEUV_TEXEL_HEIGHT "+l.texelHeight:"",l?"#define CUBEUV_MAX_MIP "+l.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==gi?"#define TONE_MAPPING":"",e.toneMapping!==gi?ie.tonemapping_pars_fragment:"",e.toneMapping!==gi?fx("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ie.colorspace_pars_fragment,ux("linearToOutputTexel",e.outputColorSpace),dx(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(io).join(`
`)),a=fh(a),a=Nf(a,e),a=zf(a,e),o=fh(o),o=Nf(o,e),o=zf(o,e),a=Ff(a),o=Ff(o),e.isRawShaderMaterial!==!0&&(T=`#version 300 es
`,p=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,g=["#define varying in",e.glslVersion===va?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===va?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let b=T+p+a,y=T+g+o,C=Lf(s,s.VERTEX_SHADER,b),S=Lf(s,s.FRAGMENT_SHADER,y);s.attachShader(x,C),s.attachShader(x,S),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function A(w){if(i.debug.checkShaderErrors){let I=s.getProgramInfoLog(x).trim(),P=s.getShaderInfoLog(C).trim(),F=s.getShaderInfoLog(S).trim(),O=!0,U=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(O=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,C,S);else{let X=Uf(s,C,"vertex"),B=Uf(s,S,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+w.name+`
Material Type: `+w.type+`

Program Info Log: `+I+`
`+X+`
`+B)}else I!==""?console.warn("THREE.WebGLProgram: Program Info Log:",I):(P===""||F==="")&&(U=!1);U&&(w.diagnostics={runnable:O,programLog:I,vertexShader:{log:P,prefix:p},fragmentShader:{log:F,prefix:g}})}s.deleteShader(C),s.deleteShader(S),L=new fr(s,x),M=gx(s,x)}let L;this.getUniforms=function(){return L===void 0&&A(this),L};let M;this.getAttributes=function(){return M===void 0&&A(this),M};let _=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return _===!1&&(_=s.getProgramParameter(x,ax)),_},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=cx++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=C,this.fragmentShader=S,this}var Rx=0,dh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new ph(t),e.set(t,n)),n}},ph=class{constructor(t){this.id=Rx++,this.code=t,this.usedTimes=0}};function Cx(i,t,e,n,s,r,a){let o=new wa,c=new dh,h=new Set,f=[],u=s.logarithmicDepthBuffer,l=s.vertexTextures,d=s.precision,v={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(M){return h.add(M),M===0?"uv":`uv${M}`}function p(M,_,w,I,P){let F=I.fog,O=P.geometry,U=M.isMeshStandardMaterial?I.environment:null,X=(M.isMeshStandardMaterial?e:t).get(M.envMap||U),B=X&&X.mapping===Wa?X.image.height:null,st=v[M.type];M.precision!==null&&(d=s.getMaxPrecision(M.precision),d!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",d,"instead."));let ct=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,gt=ct!==void 0?ct.length:0,At=0;O.morphAttributes.position!==void 0&&(At=1),O.morphAttributes.normal!==void 0&&(At=2),O.morphAttributes.color!==void 0&&(At=3);let Ft,tt,K,dt;if(st){let Kt=fi[st];Ft=Kt.vertexShader,tt=Kt.fragmentShader}else Ft=M.vertexShader,tt=M.fragmentShader,c.update(M),K=c.getVertexShaderID(M),dt=c.getFragmentShaderID(M);let it=i.getRenderTarget(),Mt=i.state.buffers.depth.getReversed(),Ot=P.isInstancedMesh===!0,Nt=P.isBatchedMesh===!0,ue=!!M.map,Zt=!!M.matcap,pt=!!X,V=!!M.aoMap,Ve=!!M.lightMap,jt=!!M.bumpMap,ee=!!M.normalMap,Bt=!!M.displacementMap,fe=!!M.emissiveMap,zt=!!M.metalnessMap,D=!!M.roughnessMap,E=M.anisotropy>0,Z=M.clearcoat>0,rt=M.dispersion>0,z=M.iridescence>0,k=M.sheen>0,et=M.transmission>0,j=E&&!!M.anisotropyMap,ot=Z&&!!M.clearcoatMap,Et=Z&&!!M.clearcoatNormalMap,at=Z&&!!M.clearcoatRoughnessMap,ft=z&&!!M.iridescenceMap,Rt=z&&!!M.iridescenceThicknessMap,yt=k&&!!M.sheenColorMap,wt=k&&!!M.sheenRoughnessMap,$t=!!M.specularMap,Ht=!!M.specularColorMap,le=!!M.specularIntensityMap,H=et&&!!M.transmissionMap,vt=et&&!!M.thicknessMap,Y=!!M.gradientMap,nt=!!M.alphaMap,ht=M.alphaTest>0,lt=!!M.alphaHash,Ut=!!M.extensions,ae=gi;M.toneMapped&&(it===null||it.isXRRenderTarget===!0)&&(ae=i.toneMapping);let oe={shaderID:st,shaderType:M.type,shaderName:M.name,vertexShader:Ft,fragmentShader:tt,defines:M.defines,customVertexShaderID:K,customFragmentShaderID:dt,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:d,batching:Nt,batchingColor:Nt&&P._colorsTexture!==null,instancing:Ot,instancingColor:Ot&&P.instanceColor!==null,instancingMorph:Ot&&P.morphTexture!==null,supportsVertexTextures:l,outputColorSpace:it===null?i.outputColorSpace:it.isXRRenderTarget===!0?it.texture.colorSpace:ls,alphaToCoverage:!!M.alphaToCoverage,map:ue,matcap:Zt,envMap:pt,envMapMode:pt&&X.mapping,envMapCubeUVHeight:B,aoMap:V,lightMap:Ve,bumpMap:jt,normalMap:ee,displacementMap:l&&Bt,emissiveMap:fe,normalMapObjectSpace:ee&&M.normalMapType===Ym,normalMapTangentSpace:ee&&M.normalMapType===Xm,metalnessMap:zt,roughnessMap:D,anisotropy:E,anisotropyMap:j,clearcoat:Z,clearcoatMap:ot,clearcoatNormalMap:Et,clearcoatRoughnessMap:at,dispersion:rt,iridescence:z,iridescenceMap:ft,iridescenceThicknessMap:Rt,sheen:k,sheenColorMap:yt,sheenRoughnessMap:wt,specularMap:$t,specularColorMap:Ht,specularIntensityMap:le,transmission:et,transmissionMap:H,thicknessMap:vt,gradientMap:Y,opaque:M.transparent===!1&&M.blending===lr&&M.alphaToCoverage===!1,alphaMap:nt,alphaTest:ht,alphaHash:lt,combine:M.combine,mapUv:ue&&x(M.map.channel),aoMapUv:V&&x(M.aoMap.channel),lightMapUv:Ve&&x(M.lightMap.channel),bumpMapUv:jt&&x(M.bumpMap.channel),normalMapUv:ee&&x(M.normalMap.channel),displacementMapUv:Bt&&x(M.displacementMap.channel),emissiveMapUv:fe&&x(M.emissiveMap.channel),metalnessMapUv:zt&&x(M.metalnessMap.channel),roughnessMapUv:D&&x(M.roughnessMap.channel),anisotropyMapUv:j&&x(M.anisotropyMap.channel),clearcoatMapUv:ot&&x(M.clearcoatMap.channel),clearcoatNormalMapUv:Et&&x(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:at&&x(M.clearcoatRoughnessMap.channel),iridescenceMapUv:ft&&x(M.iridescenceMap.channel),iridescenceThicknessMapUv:Rt&&x(M.iridescenceThicknessMap.channel),sheenColorMapUv:yt&&x(M.sheenColorMap.channel),sheenRoughnessMapUv:wt&&x(M.sheenRoughnessMap.channel),specularMapUv:$t&&x(M.specularMap.channel),specularColorMapUv:Ht&&x(M.specularColorMap.channel),specularIntensityMapUv:le&&x(M.specularIntensityMap.channel),transmissionMapUv:H&&x(M.transmissionMap.channel),thicknessMapUv:vt&&x(M.thicknessMap.channel),alphaMapUv:nt&&x(M.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&(ee||E),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!O.attributes.uv&&(ue||nt),fog:!!F,useFog:M.fog===!0,fogExp2:!!F&&F.isFogExp2,flatShading:M.flatShading===!0,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:Mt,skinning:P.isSkinnedMesh===!0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:gt,morphTextureStride:At,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbes:_.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:M.dithering,shadowMapEnabled:i.shadowMap.enabled&&w.length>0,shadowMapType:i.shadowMap.type,toneMapping:ae,decodeVideoTexture:ue&&M.map.isVideoTexture===!0&&ge.getTransfer(M.map.colorSpace)===Ce,decodeVideoTextureEmissive:fe&&M.emissiveMap.isVideoTexture===!0&&ge.getTransfer(M.emissiveMap.colorSpace)===Ce,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===Hn,flipSided:M.side===Sn,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:Ut&&M.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ut&&M.extensions.multiDraw===!0||Nt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return oe.vertexUv1s=h.has(1),oe.vertexUv2s=h.has(2),oe.vertexUv3s=h.has(3),h.clear(),oe}function g(M){let _=[];if(M.shaderID?_.push(M.shaderID):(_.push(M.customVertexShaderID),_.push(M.customFragmentShaderID)),M.defines!==void 0)for(let w in M.defines)_.push(w),_.push(M.defines[w]);return M.isRawShaderMaterial===!1&&(T(_,M),b(_,M),_.push(i.outputColorSpace)),_.push(M.customProgramCacheKey),_.join()}function T(M,_){M.push(_.precision),M.push(_.outputColorSpace),M.push(_.envMapMode),M.push(_.envMapCubeUVHeight),M.push(_.mapUv),M.push(_.alphaMapUv),M.push(_.lightMapUv),M.push(_.aoMapUv),M.push(_.bumpMapUv),M.push(_.normalMapUv),M.push(_.displacementMapUv),M.push(_.emissiveMapUv),M.push(_.metalnessMapUv),M.push(_.roughnessMapUv),M.push(_.anisotropyMapUv),M.push(_.clearcoatMapUv),M.push(_.clearcoatNormalMapUv),M.push(_.clearcoatRoughnessMapUv),M.push(_.iridescenceMapUv),M.push(_.iridescenceThicknessMapUv),M.push(_.sheenColorMapUv),M.push(_.sheenRoughnessMapUv),M.push(_.specularMapUv),M.push(_.specularColorMapUv),M.push(_.specularIntensityMapUv),M.push(_.transmissionMapUv),M.push(_.thicknessMapUv),M.push(_.combine),M.push(_.fogExp2),M.push(_.sizeAttenuation),M.push(_.morphTargetsCount),M.push(_.morphAttributeCount),M.push(_.numDirLights),M.push(_.numPointLights),M.push(_.numSpotLights),M.push(_.numSpotLightMaps),M.push(_.numHemiLights),M.push(_.numRectAreaLights),M.push(_.numDirLightShadows),M.push(_.numPointLightShadows),M.push(_.numSpotLightShadows),M.push(_.numSpotLightShadowsWithMaps),M.push(_.numLightProbes),M.push(_.shadowMapType),M.push(_.toneMapping),M.push(_.numClippingPlanes),M.push(_.numClipIntersection),M.push(_.depthPacking)}function b(M,_){o.disableAll(),_.supportsVertexTextures&&o.enable(0),_.instancing&&o.enable(1),_.instancingColor&&o.enable(2),_.instancingMorph&&o.enable(3),_.matcap&&o.enable(4),_.envMap&&o.enable(5),_.normalMapObjectSpace&&o.enable(6),_.normalMapTangentSpace&&o.enable(7),_.clearcoat&&o.enable(8),_.iridescence&&o.enable(9),_.alphaTest&&o.enable(10),_.vertexColors&&o.enable(11),_.vertexAlphas&&o.enable(12),_.vertexUv1s&&o.enable(13),_.vertexUv2s&&o.enable(14),_.vertexUv3s&&o.enable(15),_.vertexTangents&&o.enable(16),_.anisotropy&&o.enable(17),_.alphaHash&&o.enable(18),_.batching&&o.enable(19),_.dispersion&&o.enable(20),_.batchingColor&&o.enable(21),M.push(o.mask),o.disableAll(),_.fog&&o.enable(0),_.useFog&&o.enable(1),_.flatShading&&o.enable(2),_.logarithmicDepthBuffer&&o.enable(3),_.reverseDepthBuffer&&o.enable(4),_.skinning&&o.enable(5),_.morphTargets&&o.enable(6),_.morphNormals&&o.enable(7),_.morphColors&&o.enable(8),_.premultipliedAlpha&&o.enable(9),_.shadowMapEnabled&&o.enable(10),_.doubleSided&&o.enable(11),_.flipSided&&o.enable(12),_.useDepthPacking&&o.enable(13),_.dithering&&o.enable(14),_.transmission&&o.enable(15),_.sheen&&o.enable(16),_.opaque&&o.enable(17),_.pointsUvs&&o.enable(18),_.decodeVideoTexture&&o.enable(19),_.decodeVideoTextureEmissive&&o.enable(20),_.alphaToCoverage&&o.enable(21),M.push(o.mask)}function y(M){let _=v[M.type],w;if(_){let I=fi[_];w=y0.clone(I.uniforms)}else w=M.uniforms;return w}function C(M,_){let w;for(let I=0,P=f.length;I<P;I++){let F=f[I];if(F.cacheKey===_){w=F,++w.usedTimes;break}}return w===void 0&&(w=new Ex(i,_,M,r),f.push(w)),w}function S(M){if(--M.usedTimes===0){let _=f.indexOf(M);f[_]=f[f.length-1],f.pop(),M.destroy()}}function A(M){c.remove(M)}function L(){c.dispose()}return{getParameters:p,getProgramCacheKey:g,getUniforms:y,acquireProgram:C,releaseProgram:S,releaseShaderCache:A,programs:f,dispose:L}}function Px(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,c){i.get(a)[o]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Ix(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Bf(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function kf(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(u,l,d,v,x,p){let g=i[t];return g===void 0?(g={id:u.id,object:u,geometry:l,material:d,groupOrder:v,renderOrder:u.renderOrder,z:x,group:p},i[t]=g):(g.id=u.id,g.object=u,g.geometry=l,g.material=d,g.groupOrder=v,g.renderOrder=u.renderOrder,g.z=x,g.group=p),t++,g}function o(u,l,d,v,x,p){let g=a(u,l,d,v,x,p);d.transmission>0?n.push(g):d.transparent===!0?s.push(g):e.push(g)}function c(u,l,d,v,x,p){let g=a(u,l,d,v,x,p);d.transmission>0?n.unshift(g):d.transparent===!0?s.unshift(g):e.unshift(g)}function h(u,l){e.length>1&&e.sort(u||Ix),n.length>1&&n.sort(l||Bf),s.length>1&&s.sort(l||Bf)}function f(){for(let u=t,l=i.length;u<l;u++){let d=i[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:o,unshift:c,finish:f,sort:h}}function Lx(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new kf,i.set(n,[a])):s>=r.length?(a=new kf,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function Dx(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new N,color:new ye};break;case"SpotLight":e={position:new N,direction:new N,color:new ye,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new N,color:new ye,distance:0,decay:0};break;case"HemisphereLight":e={direction:new N,skyColor:new ye,groundColor:new ye};break;case"RectAreaLight":e={color:new ye,position:new N,halfWidth:new N,halfHeight:new N};break}return i[t.id]=e,e}}}function Ux(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ct};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ct};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ct,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Nx=0;function zx(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Fx(i){let t=new Dx,e=Ux(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)n.probe.push(new N);let s=new N,r=new re,a=new re;function o(h){let f=0,u=0,l=0;for(let M=0;M<9;M++)n.probe[M].set(0,0,0);let d=0,v=0,x=0,p=0,g=0,T=0,b=0,y=0,C=0,S=0,A=0;h.sort(zx);for(let M=0,_=h.length;M<_;M++){let w=h[M],I=w.color,P=w.intensity,F=w.distance,O=w.shadow&&w.shadow.map?w.shadow.map.texture:null;if(w.isAmbientLight)f+=I.r*P,u+=I.g*P,l+=I.b*P;else if(w.isLightProbe){for(let U=0;U<9;U++)n.probe[U].addScaledVector(w.sh.coefficients[U],P);A++}else if(w.isDirectionalLight){let U=t.get(w);if(U.color.copy(w.color).multiplyScalar(w.intensity),w.castShadow){let X=w.shadow,B=e.get(w);B.shadowIntensity=X.intensity,B.shadowBias=X.bias,B.shadowNormalBias=X.normalBias,B.shadowRadius=X.radius,B.shadowMapSize=X.mapSize,n.directionalShadow[d]=B,n.directionalShadowMap[d]=O,n.directionalShadowMatrix[d]=w.shadow.matrix,T++}n.directional[d]=U,d++}else if(w.isSpotLight){let U=t.get(w);U.position.setFromMatrixPosition(w.matrixWorld),U.color.copy(I).multiplyScalar(P),U.distance=F,U.coneCos=Math.cos(w.angle),U.penumbraCos=Math.cos(w.angle*(1-w.penumbra)),U.decay=w.decay,n.spot[x]=U;let X=w.shadow;if(w.map&&(n.spotLightMap[C]=w.map,C++,X.updateMatrices(w),w.castShadow&&S++),n.spotLightMatrix[x]=X.matrix,w.castShadow){let B=e.get(w);B.shadowIntensity=X.intensity,B.shadowBias=X.bias,B.shadowNormalBias=X.normalBias,B.shadowRadius=X.radius,B.shadowMapSize=X.mapSize,n.spotShadow[x]=B,n.spotShadowMap[x]=O,y++}x++}else if(w.isRectAreaLight){let U=t.get(w);U.color.copy(I).multiplyScalar(P),U.halfWidth.set(w.width*.5,0,0),U.halfHeight.set(0,w.height*.5,0),n.rectArea[p]=U,p++}else if(w.isPointLight){let U=t.get(w);if(U.color.copy(w.color).multiplyScalar(w.intensity),U.distance=w.distance,U.decay=w.decay,w.castShadow){let X=w.shadow,B=e.get(w);B.shadowIntensity=X.intensity,B.shadowBias=X.bias,B.shadowNormalBias=X.normalBias,B.shadowRadius=X.radius,B.shadowMapSize=X.mapSize,B.shadowCameraNear=X.camera.near,B.shadowCameraFar=X.camera.far,n.pointShadow[v]=B,n.pointShadowMap[v]=O,n.pointShadowMatrix[v]=w.shadow.matrix,b++}n.point[v]=U,v++}else if(w.isHemisphereLight){let U=t.get(w);U.skyColor.copy(w.color).multiplyScalar(P),U.groundColor.copy(w.groundColor).multiplyScalar(P),n.hemi[g]=U,g++}}p>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=St.LTC_FLOAT_1,n.rectAreaLTC2=St.LTC_FLOAT_2):(n.rectAreaLTC1=St.LTC_HALF_1,n.rectAreaLTC2=St.LTC_HALF_2)),n.ambient[0]=f,n.ambient[1]=u,n.ambient[2]=l;let L=n.hash;(L.directionalLength!==d||L.pointLength!==v||L.spotLength!==x||L.rectAreaLength!==p||L.hemiLength!==g||L.numDirectionalShadows!==T||L.numPointShadows!==b||L.numSpotShadows!==y||L.numSpotMaps!==C||L.numLightProbes!==A)&&(n.directional.length=d,n.spot.length=x,n.rectArea.length=p,n.point.length=v,n.hemi.length=g,n.directionalShadow.length=T,n.directionalShadowMap.length=T,n.pointShadow.length=b,n.pointShadowMap.length=b,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=T,n.pointShadowMatrix.length=b,n.spotLightMatrix.length=y+C-S,n.spotLightMap.length=C,n.numSpotLightShadowsWithMaps=S,n.numLightProbes=A,L.directionalLength=d,L.pointLength=v,L.spotLength=x,L.rectAreaLength=p,L.hemiLength=g,L.numDirectionalShadows=T,L.numPointShadows=b,L.numSpotShadows=y,L.numSpotMaps=C,L.numLightProbes=A,n.version=Nx++)}function c(h,f){let u=0,l=0,d=0,v=0,x=0,p=f.matrixWorldInverse;for(let g=0,T=h.length;g<T;g++){let b=h[g];if(b.isDirectionalLight){let y=n.directional[u];y.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(p),u++}else if(b.isSpotLight){let y=n.spot[d];y.position.setFromMatrixPosition(b.matrixWorld),y.position.applyMatrix4(p),y.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(p),d++}else if(b.isRectAreaLight){let y=n.rectArea[v];y.position.setFromMatrixPosition(b.matrixWorld),y.position.applyMatrix4(p),a.identity(),r.copy(b.matrixWorld),r.premultiply(p),a.extractRotation(r),y.halfWidth.set(b.width*.5,0,0),y.halfHeight.set(0,b.height*.5,0),y.halfWidth.applyMatrix4(a),y.halfHeight.applyMatrix4(a),v++}else if(b.isPointLight){let y=n.point[l];y.position.setFromMatrixPosition(b.matrixWorld),y.position.applyMatrix4(p),l++}else if(b.isHemisphereLight){let y=n.hemi[x];y.direction.setFromMatrixPosition(b.matrixWorld),y.direction.transformDirection(p),x++}}}return{setup:o,setupView:c,state:n}}function Vf(i){let t=new Fx(i),e=[],n=[];function s(f){h.camera=f,e.length=0,n.length=0}function r(f){e.push(f)}function a(f){n.push(f)}function o(){t.setup(e)}function c(f){t.setupView(e,f)}let h={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:h,setupLights:o,setupLightsView:c,pushLight:r,pushShadow:a}}function Ox(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new Vf(i),t.set(s,[o])):r>=a.length?(o=new Vf(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var mh=class extends Ls{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Wm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},gh=class extends Ls{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},Bx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,kx=`uniform sampler2D shadow_pass;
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
}`;function Vx(i,t,e){let n=new Ra,s=new Ct,r=new Ct,a=new Me,o=new mh({depthPacking:qm}),c=new gh,h={},f=e.maxTextureSize,u={[os]:Sn,[Sn]:os,[Hn]:Hn},l=new ri({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ct},radius:{value:4}},vertexShader:Bx,fragmentShader:kx}),d=l.clone();d.defines.HORIZONTAL_PASS=1;let v=new se;v.setAttribute("position",new kt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Ee(v,l),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=$f;let g=this.type;this.render=function(S,A,L){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||S.length===0)return;let M=i.getRenderTarget(),_=i.getActiveCubeFace(),w=i.getActiveMipmapLevel(),I=i.state;I.setBlending(ss),I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);let P=g!==Ui&&this.type===Ui,F=g===Ui&&this.type!==Ui;for(let O=0,U=S.length;O<U;O++){let X=S[O],B=X.shadow;if(B===void 0){console.warn("THREE.WebGLShadowMap:",X,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;s.copy(B.mapSize);let st=B.getFrameExtents();if(s.multiply(st),r.copy(B.mapSize),(s.x>f||s.y>f)&&(s.x>f&&(r.x=Math.floor(f/st.x),s.x=r.x*st.x,B.mapSize.x=r.x),s.y>f&&(r.y=Math.floor(f/st.y),s.y=r.y*st.y,B.mapSize.y=r.y)),B.map===null||P===!0||F===!0){let gt=this.type!==Ui?{minFilter:fn,magFilter:fn}:{};B.map!==null&&B.map.dispose(),B.map=new Ln(s.x,s.y,gt),B.map.texture.name=X.name+".shadowMap",B.camera.updateProjectionMatrix()}i.setRenderTarget(B.map),i.clear();let ct=B.getViewportCount();for(let gt=0;gt<ct;gt++){let At=B.getViewport(gt);a.set(r.x*At.x,r.y*At.y,r.x*At.z,r.y*At.w),I.viewport(a),B.updateMatrices(X,gt),n=B.getFrustum(),y(A,L,B.camera,X,this.type)}B.isPointLightShadow!==!0&&this.type===Ui&&T(B,L),B.needsUpdate=!1}g=this.type,p.needsUpdate=!1,i.setRenderTarget(M,_,w)};function T(S,A){let L=t.update(x);l.defines.VSM_SAMPLES!==S.blurSamples&&(l.defines.VSM_SAMPLES=S.blurSamples,d.defines.VSM_SAMPLES=S.blurSamples,l.needsUpdate=!0,d.needsUpdate=!0),S.mapPass===null&&(S.mapPass=new Ln(s.x,s.y)),l.uniforms.shadow_pass.value=S.map.texture,l.uniforms.resolution.value=S.mapSize,l.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(A,null,L,l,x,null),d.uniforms.shadow_pass.value=S.mapPass.texture,d.uniforms.resolution.value=S.mapSize,d.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(A,null,L,d,x,null)}function b(S,A,L,M){let _=null,w=L.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(w!==void 0)_=w;else if(_=L.isPointLight===!0?c:o,i.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0){let I=_.uuid,P=A.uuid,F=h[I];F===void 0&&(F={},h[I]=F);let O=F[P];O===void 0&&(O=_.clone(),F[P]=O,A.addEventListener("dispose",C)),_=O}if(_.visible=A.visible,_.wireframe=A.wireframe,M===Ui?_.side=A.shadowSide!==null?A.shadowSide:A.side:_.side=A.shadowSide!==null?A.shadowSide:u[A.side],_.alphaMap=A.alphaMap,_.alphaTest=A.alphaTest,_.map=A.map,_.clipShadows=A.clipShadows,_.clippingPlanes=A.clippingPlanes,_.clipIntersection=A.clipIntersection,_.displacementMap=A.displacementMap,_.displacementScale=A.displacementScale,_.displacementBias=A.displacementBias,_.wireframeLinewidth=A.wireframeLinewidth,_.linewidth=A.linewidth,L.isPointLight===!0&&_.isMeshDistanceMaterial===!0){let I=i.properties.get(_);I.light=L}return _}function y(S,A,L,M,_){if(S.visible===!1)return;if(S.layers.test(A.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&_===Ui)&&(!S.frustumCulled||n.intersectsObject(S))){S.modelViewMatrix.multiplyMatrices(L.matrixWorldInverse,S.matrixWorld);let P=t.update(S),F=S.material;if(Array.isArray(F)){let O=P.groups;for(let U=0,X=O.length;U<X;U++){let B=O[U],st=F[B.materialIndex];if(st&&st.visible){let ct=b(S,st,M,_);S.onBeforeShadow(i,S,A,L,P,ct,B),i.renderBufferDirect(L,null,P,ct,S,B),S.onAfterShadow(i,S,A,L,P,ct,B)}}}else if(F.visible){let O=b(S,F,M,_);S.onBeforeShadow(i,S,A,L,P,O,null),i.renderBufferDirect(L,null,P,O,S,null),S.onAfterShadow(i,S,A,L,P,O,null)}}let I=S.children;for(let P=0,F=I.length;P<F;P++)y(I[P],A,L,M,_)}function C(S){S.target.removeEventListener("dispose",C);for(let L in h){let M=h[L],_=S.target.uuid;_ in M&&(M[_].dispose(),delete M[_])}}}var Gx={[_l]:bl,[Ml]:Tl,[wl]:Al,[dr]:Sl,[bl]:_l,[Tl]:Ml,[Al]:wl,[Sl]:dr};function Hx(i,t){function e(){let H=!1,vt=new Me,Y=null,nt=new Me(0,0,0,0);return{setMask:function(ht){Y!==ht&&!H&&(i.colorMask(ht,ht,ht,ht),Y=ht)},setLocked:function(ht){H=ht},setClear:function(ht,lt,Ut,ae,oe){oe===!0&&(ht*=ae,lt*=ae,Ut*=ae),vt.set(ht,lt,Ut,ae),nt.equals(vt)===!1&&(i.clearColor(ht,lt,Ut,ae),nt.copy(vt))},reset:function(){H=!1,Y=null,nt.set(-1,0,0,0)}}}function n(){let H=!1,vt=!1,Y=null,nt=null,ht=null;return{setReversed:function(lt){if(vt!==lt){let Ut=t.get("EXT_clip_control");vt?Ut.clipControlEXT(Ut.LOWER_LEFT_EXT,Ut.ZERO_TO_ONE_EXT):Ut.clipControlEXT(Ut.LOWER_LEFT_EXT,Ut.NEGATIVE_ONE_TO_ONE_EXT);let ae=ht;ht=null,this.setClear(ae)}vt=lt},getReversed:function(){return vt},setTest:function(lt){lt?it(i.DEPTH_TEST):Mt(i.DEPTH_TEST)},setMask:function(lt){Y!==lt&&!H&&(i.depthMask(lt),Y=lt)},setFunc:function(lt){if(vt&&(lt=Gx[lt]),nt!==lt){switch(lt){case _l:i.depthFunc(i.NEVER);break;case bl:i.depthFunc(i.ALWAYS);break;case Ml:i.depthFunc(i.LESS);break;case dr:i.depthFunc(i.LEQUAL);break;case wl:i.depthFunc(i.EQUAL);break;case Sl:i.depthFunc(i.GEQUAL);break;case Tl:i.depthFunc(i.GREATER);break;case Al:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}nt=lt}},setLocked:function(lt){H=lt},setClear:function(lt){ht!==lt&&(vt&&(lt=1-lt),i.clearDepth(lt),ht=lt)},reset:function(){H=!1,Y=null,nt=null,ht=null,vt=!1}}}function s(){let H=!1,vt=null,Y=null,nt=null,ht=null,lt=null,Ut=null,ae=null,oe=null;return{setTest:function(Kt){H||(Kt?it(i.STENCIL_TEST):Mt(i.STENCIL_TEST))},setMask:function(Kt){vt!==Kt&&!H&&(i.stencilMask(Kt),vt=Kt)},setFunc:function(Kt,ze,on){(Y!==Kt||nt!==ze||ht!==on)&&(i.stencilFunc(Kt,ze,on),Y=Kt,nt=ze,ht=on)},setOp:function(Kt,ze,on){(lt!==Kt||Ut!==ze||ae!==on)&&(i.stencilOp(Kt,ze,on),lt=Kt,Ut=ze,ae=on)},setLocked:function(Kt){H=Kt},setClear:function(Kt){oe!==Kt&&(i.clearStencil(Kt),oe=Kt)},reset:function(){H=!1,vt=null,Y=null,nt=null,ht=null,lt=null,Ut=null,ae=null,oe=null}}}let r=new e,a=new n,o=new s,c=new WeakMap,h=new WeakMap,f={},u={},l=new WeakMap,d=[],v=null,x=!1,p=null,g=null,T=null,b=null,y=null,C=null,S=null,A=new ye(0,0,0),L=0,M=!1,_=null,w=null,I=null,P=null,F=null,O=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),U=!1,X=0,B=i.getParameter(i.VERSION);B.indexOf("WebGL")!==-1?(X=parseFloat(/^WebGL (\d)/.exec(B)[1]),U=X>=1):B.indexOf("OpenGL ES")!==-1&&(X=parseFloat(/^OpenGL ES (\d)/.exec(B)[1]),U=X>=2);let st=null,ct={},gt=i.getParameter(i.SCISSOR_BOX),At=i.getParameter(i.VIEWPORT),Ft=new Me().fromArray(gt),tt=new Me().fromArray(At);function K(H,vt,Y,nt){let ht=new Uint8Array(4),lt=i.createTexture();i.bindTexture(H,lt),i.texParameteri(H,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(H,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ut=0;Ut<Y;Ut++)H===i.TEXTURE_3D||H===i.TEXTURE_2D_ARRAY?i.texImage3D(vt,0,i.RGBA,1,1,nt,0,i.RGBA,i.UNSIGNED_BYTE,ht):i.texImage2D(vt+Ut,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ht);return lt}let dt={};dt[i.TEXTURE_2D]=K(i.TEXTURE_2D,i.TEXTURE_2D,1),dt[i.TEXTURE_CUBE_MAP]=K(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),dt[i.TEXTURE_2D_ARRAY]=K(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),dt[i.TEXTURE_3D]=K(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),it(i.DEPTH_TEST),a.setFunc(dr),jt(!1),ee(Wu),it(i.CULL_FACE),V(ss);function it(H){f[H]!==!0&&(i.enable(H),f[H]=!0)}function Mt(H){f[H]!==!1&&(i.disable(H),f[H]=!1)}function Ot(H,vt){return u[H]!==vt?(i.bindFramebuffer(H,vt),u[H]=vt,H===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=vt),H===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=vt),!0):!1}function Nt(H,vt){let Y=d,nt=!1;if(H){Y=l.get(vt),Y===void 0&&(Y=[],l.set(vt,Y));let ht=H.textures;if(Y.length!==ht.length||Y[0]!==i.COLOR_ATTACHMENT0){for(let lt=0,Ut=ht.length;lt<Ut;lt++)Y[lt]=i.COLOR_ATTACHMENT0+lt;Y.length=ht.length,nt=!0}}else Y[0]!==i.BACK&&(Y[0]=i.BACK,nt=!0);nt&&i.drawBuffers(Y)}function ue(H){return v!==H?(i.useProgram(H),v=H,!0):!1}let Zt={[Rs]:i.FUNC_ADD,[bm]:i.FUNC_SUBTRACT,[Mm]:i.FUNC_REVERSE_SUBTRACT};Zt[wm]=i.MIN,Zt[Sm]=i.MAX;let pt={[Ga]:i.ZERO,[Ha]:i.ONE,[kh]:i.SRC_COLOR,[ao]:i.SRC_ALPHA,[Cm]:i.SRC_ALPHA_SATURATE,[Vh]:i.DST_COLOR,[Am]:i.DST_ALPHA,[Tm]:i.ONE_MINUS_SRC_COLOR,[co]:i.ONE_MINUS_SRC_ALPHA,[Rm]:i.ONE_MINUS_DST_COLOR,[Em]:i.ONE_MINUS_DST_ALPHA,[Pm]:i.CONSTANT_COLOR,[Im]:i.ONE_MINUS_CONSTANT_COLOR,[Lm]:i.CONSTANT_ALPHA,[Dm]:i.ONE_MINUS_CONSTANT_ALPHA};function V(H,vt,Y,nt,ht,lt,Ut,ae,oe,Kt){if(H===ss){x===!0&&(Mt(i.BLEND),x=!1);return}if(x===!1&&(it(i.BLEND),x=!0),H!==Va){if(H!==p||Kt!==M){if((g!==Rs||y!==Rs)&&(i.blendEquation(i.FUNC_ADD),g=Rs,y=Rs),Kt)switch(H){case lr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case qu:i.blendFunc(i.ONE,i.ONE);break;case Xu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Yu:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",H);break}else switch(H){case lr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case qu:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Xu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Yu:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",H);break}T=null,b=null,C=null,S=null,A.set(0,0,0),L=0,p=H,M=Kt}return}ht=ht||vt,lt=lt||Y,Ut=Ut||nt,(vt!==g||ht!==y)&&(i.blendEquationSeparate(Zt[vt],Zt[ht]),g=vt,y=ht),(Y!==T||nt!==b||lt!==C||Ut!==S)&&(i.blendFuncSeparate(pt[Y],pt[nt],pt[lt],pt[Ut]),T=Y,b=nt,C=lt,S=Ut),(ae.equals(A)===!1||oe!==L)&&(i.blendColor(ae.r,ae.g,ae.b,oe),A.copy(ae),L=oe),p=H,M=!1}function Ve(H,vt){H.side===Hn?Mt(i.CULL_FACE):it(i.CULL_FACE);let Y=H.side===Sn;vt&&(Y=!Y),jt(Y),H.blending===lr&&H.transparent===!1?V(ss):V(H.blending,H.blendEquation,H.blendSrc,H.blendDst,H.blendEquationAlpha,H.blendSrcAlpha,H.blendDstAlpha,H.blendColor,H.blendAlpha,H.premultipliedAlpha),a.setFunc(H.depthFunc),a.setTest(H.depthTest),a.setMask(H.depthWrite),r.setMask(H.colorWrite);let nt=H.stencilWrite;o.setTest(nt),nt&&(o.setMask(H.stencilWriteMask),o.setFunc(H.stencilFunc,H.stencilRef,H.stencilFuncMask),o.setOp(H.stencilFail,H.stencilZFail,H.stencilZPass)),fe(H.polygonOffset,H.polygonOffsetFactor,H.polygonOffsetUnits),H.alphaToCoverage===!0?it(i.SAMPLE_ALPHA_TO_COVERAGE):Mt(i.SAMPLE_ALPHA_TO_COVERAGE)}function jt(H){_!==H&&(H?i.frontFace(i.CW):i.frontFace(i.CCW),_=H)}function ee(H){H!==xm?(it(i.CULL_FACE),H!==w&&(H===Wu?i.cullFace(i.BACK):H===ym?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Mt(i.CULL_FACE),w=H}function Bt(H){H!==I&&(U&&i.lineWidth(H),I=H)}function fe(H,vt,Y){H?(it(i.POLYGON_OFFSET_FILL),(P!==vt||F!==Y)&&(i.polygonOffset(vt,Y),P=vt,F=Y)):Mt(i.POLYGON_OFFSET_FILL)}function zt(H){H?it(i.SCISSOR_TEST):Mt(i.SCISSOR_TEST)}function D(H){H===void 0&&(H=i.TEXTURE0+O-1),st!==H&&(i.activeTexture(H),st=H)}function E(H,vt,Y){Y===void 0&&(st===null?Y=i.TEXTURE0+O-1:Y=st);let nt=ct[Y];nt===void 0&&(nt={type:void 0,texture:void 0},ct[Y]=nt),(nt.type!==H||nt.texture!==vt)&&(st!==Y&&(i.activeTexture(Y),st=Y),i.bindTexture(H,vt||dt[H]),nt.type=H,nt.texture=vt)}function Z(){let H=ct[st];H!==void 0&&H.type!==void 0&&(i.bindTexture(H.type,null),H.type=void 0,H.texture=void 0)}function rt(){try{i.compressedTexImage2D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function z(){try{i.compressedTexImage3D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function k(){try{i.texSubImage2D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function et(){try{i.texSubImage3D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function j(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function ot(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Et(){try{i.texStorage2D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function at(){try{i.texStorage3D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function ft(){try{i.texImage2D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Rt(){try{i.texImage3D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function yt(H){Ft.equals(H)===!1&&(i.scissor(H.x,H.y,H.z,H.w),Ft.copy(H))}function wt(H){tt.equals(H)===!1&&(i.viewport(H.x,H.y,H.z,H.w),tt.copy(H))}function $t(H,vt){let Y=h.get(vt);Y===void 0&&(Y=new WeakMap,h.set(vt,Y));let nt=Y.get(H);nt===void 0&&(nt=i.getUniformBlockIndex(vt,H.name),Y.set(H,nt))}function Ht(H,vt){let nt=h.get(vt).get(H);c.get(vt)!==nt&&(i.uniformBlockBinding(vt,nt,H.__bindingPointIndex),c.set(vt,nt))}function le(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),f={},st=null,ct={},u={},l=new WeakMap,d=[],v=null,x=!1,p=null,g=null,T=null,b=null,y=null,C=null,S=null,A=new ye(0,0,0),L=0,M=!1,_=null,w=null,I=null,P=null,F=null,Ft.set(0,0,i.canvas.width,i.canvas.height),tt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:it,disable:Mt,bindFramebuffer:Ot,drawBuffers:Nt,useProgram:ue,setBlending:V,setMaterial:Ve,setFlipSided:jt,setCullFace:ee,setLineWidth:Bt,setPolygonOffset:fe,setScissorTest:zt,activeTexture:D,bindTexture:E,unbindTexture:Z,compressedTexImage2D:rt,compressedTexImage3D:z,texImage2D:ft,texImage3D:Rt,updateUBOMapping:$t,uniformBlockBinding:Ht,texStorage2D:Et,texStorage3D:at,texSubImage2D:k,texSubImage3D:et,compressedTexSubImage2D:j,compressedTexSubImage3D:ot,scissor:yt,viewport:wt,reset:le}}function Gf(i,t,e,n){let s=Wx(n);switch(e){case ed:return i*t;case id:return i*t;case sd:return i*t*2;case qh:return i*t/s.components*s.byteLength;case Xh:return i*t/s.components*s.byteLength;case rd:return i*t*2/s.components*s.byteLength;case Yh:return i*t*2/s.components*s.byteLength;case nd:return i*t*3/s.components*s.byteLength;case gn:return i*t*4/s.components*s.byteLength;case Zh:return i*t*4/s.components*s.byteLength;case ua:case fa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case da:case pa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Il:case Dl:return Math.max(i,16)*Math.max(t,8)/4;case Pl:case Ll:return Math.max(i,8)*Math.max(t,8)/2;case Ul:case Nl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case zl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Fl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ol:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Bl:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case kl:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Vl:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Gl:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Hl:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Wl:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case ql:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Xl:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Yl:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Zl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case $l:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Kl:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case ma:case Jl:case Ql:return Math.ceil(i/4)*Math.ceil(t/4)*16;case od:case jl:return Math.ceil(i/4)*Math.ceil(t/4)*8;case th:case eh:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Wx(i){switch(i){case In:case Qf:return{byteLength:1,components:1};case lo:case jf:case xo:return{byteLength:2,components:1};case Hh:case Wh:return{byteLength:2,components:4};case Oi:case Gh:case mi:return{byteLength:4,components:1};case td:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function qx(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new Ct,f=new WeakMap,u,l=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function v(D,E){return d?new OffscreenCanvas(D,E):ya("canvas")}function x(D,E,Z){let rt=1,z=zt(D);if((z.width>Z||z.height>Z)&&(rt=Z/Math.max(z.width,z.height)),rt<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){let k=Math.floor(rt*z.width),et=Math.floor(rt*z.height);u===void 0&&(u=v(k,et));let j=E?v(k,et):u;return j.width=k,j.height=et,j.getContext("2d").drawImage(D,0,0,k,et),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+z.width+"x"+z.height+") to ("+k+"x"+et+")."),j}else return"data"in D&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+z.width+"x"+z.height+")."),D;return D}function p(D){return D.generateMipmaps}function g(D){i.generateMipmap(D)}function T(D){return D.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?i.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function b(D,E,Z,rt,z=!1){if(D!==null){if(i[D]!==void 0)return i[D];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let k=E;if(E===i.RED&&(Z===i.FLOAT&&(k=i.R32F),Z===i.HALF_FLOAT&&(k=i.R16F),Z===i.UNSIGNED_BYTE&&(k=i.R8)),E===i.RED_INTEGER&&(Z===i.UNSIGNED_BYTE&&(k=i.R8UI),Z===i.UNSIGNED_SHORT&&(k=i.R16UI),Z===i.UNSIGNED_INT&&(k=i.R32UI),Z===i.BYTE&&(k=i.R8I),Z===i.SHORT&&(k=i.R16I),Z===i.INT&&(k=i.R32I)),E===i.RG&&(Z===i.FLOAT&&(k=i.RG32F),Z===i.HALF_FLOAT&&(k=i.RG16F),Z===i.UNSIGNED_BYTE&&(k=i.RG8)),E===i.RG_INTEGER&&(Z===i.UNSIGNED_BYTE&&(k=i.RG8UI),Z===i.UNSIGNED_SHORT&&(k=i.RG16UI),Z===i.UNSIGNED_INT&&(k=i.RG32UI),Z===i.BYTE&&(k=i.RG8I),Z===i.SHORT&&(k=i.RG16I),Z===i.INT&&(k=i.RG32I)),E===i.RGB_INTEGER&&(Z===i.UNSIGNED_BYTE&&(k=i.RGB8UI),Z===i.UNSIGNED_SHORT&&(k=i.RGB16UI),Z===i.UNSIGNED_INT&&(k=i.RGB32UI),Z===i.BYTE&&(k=i.RGB8I),Z===i.SHORT&&(k=i.RGB16I),Z===i.INT&&(k=i.RGB32I)),E===i.RGBA_INTEGER&&(Z===i.UNSIGNED_BYTE&&(k=i.RGBA8UI),Z===i.UNSIGNED_SHORT&&(k=i.RGBA16UI),Z===i.UNSIGNED_INT&&(k=i.RGBA32UI),Z===i.BYTE&&(k=i.RGBA8I),Z===i.SHORT&&(k=i.RGBA16I),Z===i.INT&&(k=i.RGBA32I)),E===i.RGB&&Z===i.UNSIGNED_INT_5_9_9_9_REV&&(k=i.RGB9_E5),E===i.RGBA){let et=z?qa:ge.getTransfer(rt);Z===i.FLOAT&&(k=i.RGBA32F),Z===i.HALF_FLOAT&&(k=i.RGBA16F),Z===i.UNSIGNED_BYTE&&(k=et===Ce?i.SRGB8_ALPHA8:i.RGBA8),Z===i.UNSIGNED_SHORT_4_4_4_4&&(k=i.RGBA4),Z===i.UNSIGNED_SHORT_5_5_5_1&&(k=i.RGB5_A1)}return(k===i.R16F||k===i.R32F||k===i.RG16F||k===i.RG32F||k===i.RGBA16F||k===i.RGBA32F)&&t.get("EXT_color_buffer_float"),k}function y(D,E){let Z;return D?E===null||E===Oi||E===gr?Z=i.DEPTH24_STENCIL8:E===mi?Z=i.DEPTH32F_STENCIL8:E===lo&&(Z=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===Oi||E===gr?Z=i.DEPTH_COMPONENT24:E===mi?Z=i.DEPTH_COMPONENT32F:E===lo&&(Z=i.DEPTH_COMPONENT16),Z}function C(D,E){return p(D)===!0||D.isFramebufferTexture&&D.minFilter!==fn&&D.minFilter!==qe?Math.log2(Math.max(E.width,E.height))+1:D.mipmaps!==void 0&&D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?E.mipmaps.length:1}function S(D){let E=D.target;E.removeEventListener("dispose",S),L(E),E.isVideoTexture&&f.delete(E)}function A(D){let E=D.target;E.removeEventListener("dispose",A),_(E)}function L(D){let E=n.get(D);if(E.__webglInit===void 0)return;let Z=D.source,rt=l.get(Z);if(rt){let z=rt[E.__cacheKey];z.usedTimes--,z.usedTimes===0&&M(D),Object.keys(rt).length===0&&l.delete(Z)}n.remove(D)}function M(D){let E=n.get(D);i.deleteTexture(E.__webglTexture);let Z=D.source,rt=l.get(Z);delete rt[E.__cacheKey],a.memory.textures--}function _(D){let E=n.get(D);if(D.depthTexture&&(D.depthTexture.dispose(),n.remove(D.depthTexture)),D.isWebGLCubeRenderTarget)for(let rt=0;rt<6;rt++){if(Array.isArray(E.__webglFramebuffer[rt]))for(let z=0;z<E.__webglFramebuffer[rt].length;z++)i.deleteFramebuffer(E.__webglFramebuffer[rt][z]);else i.deleteFramebuffer(E.__webglFramebuffer[rt]);E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer[rt])}else{if(Array.isArray(E.__webglFramebuffer))for(let rt=0;rt<E.__webglFramebuffer.length;rt++)i.deleteFramebuffer(E.__webglFramebuffer[rt]);else i.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&i.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let rt=0;rt<E.__webglColorRenderbuffer.length;rt++)E.__webglColorRenderbuffer[rt]&&i.deleteRenderbuffer(E.__webglColorRenderbuffer[rt]);E.__webglDepthRenderbuffer&&i.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let Z=D.textures;for(let rt=0,z=Z.length;rt<z;rt++){let k=n.get(Z[rt]);k.__webglTexture&&(i.deleteTexture(k.__webglTexture),a.memory.textures--),n.remove(Z[rt])}n.remove(D)}let w=0;function I(){w=0}function P(){let D=w;return D>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+D+" texture units while this GPU supports only "+s.maxTextures),w+=1,D}function F(D){let E=[];return E.push(D.wrapS),E.push(D.wrapT),E.push(D.wrapR||0),E.push(D.magFilter),E.push(D.minFilter),E.push(D.anisotropy),E.push(D.internalFormat),E.push(D.format),E.push(D.type),E.push(D.generateMipmaps),E.push(D.premultiplyAlpha),E.push(D.flipY),E.push(D.unpackAlignment),E.push(D.colorSpace),E.join()}function O(D,E){let Z=n.get(D);if(D.isVideoTexture&&Bt(D),D.isRenderTargetTexture===!1&&D.version>0&&Z.__version!==D.version){let rt=D.image;if(rt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(rt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{tt(Z,D,E);return}}e.bindTexture(i.TEXTURE_2D,Z.__webglTexture,i.TEXTURE0+E)}function U(D,E){let Z=n.get(D);if(D.version>0&&Z.__version!==D.version){tt(Z,D,E);return}e.bindTexture(i.TEXTURE_2D_ARRAY,Z.__webglTexture,i.TEXTURE0+E)}function X(D,E){let Z=n.get(D);if(D.version>0&&Z.__version!==D.version){tt(Z,D,E);return}e.bindTexture(i.TEXTURE_3D,Z.__webglTexture,i.TEXTURE0+E)}function B(D,E){let Z=n.get(D);if(D.version>0&&Z.__version!==D.version){K(Z,D,E);return}e.bindTexture(i.TEXTURE_CUBE_MAP,Z.__webglTexture,i.TEXTURE0+E)}let st={[as]:i.REPEAT,[Is]:i.CLAMP_TO_EDGE,[Cl]:i.MIRRORED_REPEAT},ct={[fn]:i.NEAREST,[Hm]:i.NEAREST_MIPMAP_NEAREST,[Bo]:i.NEAREST_MIPMAP_LINEAR,[qe]:i.LINEAR,[Vc]:i.LINEAR_MIPMAP_NEAREST,[pi]:i.LINEAR_MIPMAP_LINEAR},gt={[Zm]:i.NEVER,[t0]:i.ALWAYS,[$m]:i.LESS,[Xa]:i.LEQUAL,[Km]:i.EQUAL,[jm]:i.GEQUAL,[Jm]:i.GREATER,[Qm]:i.NOTEQUAL};function At(D,E){if(E.type===mi&&t.has("OES_texture_float_linear")===!1&&(E.magFilter===qe||E.magFilter===Vc||E.magFilter===Bo||E.magFilter===pi||E.minFilter===qe||E.minFilter===Vc||E.minFilter===Bo||E.minFilter===pi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(D,i.TEXTURE_WRAP_S,st[E.wrapS]),i.texParameteri(D,i.TEXTURE_WRAP_T,st[E.wrapT]),(D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY)&&i.texParameteri(D,i.TEXTURE_WRAP_R,st[E.wrapR]),i.texParameteri(D,i.TEXTURE_MAG_FILTER,ct[E.magFilter]),i.texParameteri(D,i.TEXTURE_MIN_FILTER,ct[E.minFilter]),E.compareFunction&&(i.texParameteri(D,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(D,i.TEXTURE_COMPARE_FUNC,gt[E.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===fn||E.minFilter!==Bo&&E.minFilter!==pi||E.type===mi&&t.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||n.get(E).__currentAnisotropy){let Z=t.get("EXT_texture_filter_anisotropic");i.texParameterf(D,Z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy}}}function Ft(D,E){let Z=!1;D.__webglInit===void 0&&(D.__webglInit=!0,E.addEventListener("dispose",S));let rt=E.source,z=l.get(rt);z===void 0&&(z={},l.set(rt,z));let k=F(E);if(k!==D.__cacheKey){z[k]===void 0&&(z[k]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,Z=!0),z[k].usedTimes++;let et=z[D.__cacheKey];et!==void 0&&(z[D.__cacheKey].usedTimes--,et.usedTimes===0&&M(E)),D.__cacheKey=k,D.__webglTexture=z[k].texture}return Z}function tt(D,E,Z){let rt=i.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(rt=i.TEXTURE_2D_ARRAY),E.isData3DTexture&&(rt=i.TEXTURE_3D);let z=Ft(D,E),k=E.source;e.bindTexture(rt,D.__webglTexture,i.TEXTURE0+Z);let et=n.get(k);if(k.version!==et.__version||z===!0){e.activeTexture(i.TEXTURE0+Z);let j=ge.getPrimaries(ge.workingColorSpace),ot=E.colorSpace===ii?null:ge.getPrimaries(E.colorSpace),Et=E.colorSpace===ii||j===ot?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Et);let at=x(E.image,!1,s.maxTextureSize);at=fe(E,at);let ft=r.convert(E.format,E.colorSpace),Rt=r.convert(E.type),yt=b(E.internalFormat,ft,Rt,E.colorSpace,E.isVideoTexture);At(rt,E);let wt,$t=E.mipmaps,Ht=E.isVideoTexture!==!0,le=et.__version===void 0||z===!0,H=k.dataReady,vt=C(E,at);if(E.isDepthTexture)yt=y(E.format===vr,E.type),le&&(Ht?e.texStorage2D(i.TEXTURE_2D,1,yt,at.width,at.height):e.texImage2D(i.TEXTURE_2D,0,yt,at.width,at.height,0,ft,Rt,null));else if(E.isDataTexture)if($t.length>0){Ht&&le&&e.texStorage2D(i.TEXTURE_2D,vt,yt,$t[0].width,$t[0].height);for(let Y=0,nt=$t.length;Y<nt;Y++)wt=$t[Y],Ht?H&&e.texSubImage2D(i.TEXTURE_2D,Y,0,0,wt.width,wt.height,ft,Rt,wt.data):e.texImage2D(i.TEXTURE_2D,Y,yt,wt.width,wt.height,0,ft,Rt,wt.data);E.generateMipmaps=!1}else Ht?(le&&e.texStorage2D(i.TEXTURE_2D,vt,yt,at.width,at.height),H&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,at.width,at.height,ft,Rt,at.data)):e.texImage2D(i.TEXTURE_2D,0,yt,at.width,at.height,0,ft,Rt,at.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){Ht&&le&&e.texStorage3D(i.TEXTURE_2D_ARRAY,vt,yt,$t[0].width,$t[0].height,at.depth);for(let Y=0,nt=$t.length;Y<nt;Y++)if(wt=$t[Y],E.format!==gn)if(ft!==null)if(Ht){if(H)if(E.layerUpdates.size>0){let ht=Gf(wt.width,wt.height,E.format,E.type);for(let lt of E.layerUpdates){let Ut=wt.data.subarray(lt*ht/wt.data.BYTES_PER_ELEMENT,(lt+1)*ht/wt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Y,0,0,lt,wt.width,wt.height,1,ft,Ut)}E.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Y,0,0,0,wt.width,wt.height,at.depth,ft,wt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Y,yt,wt.width,wt.height,at.depth,0,wt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ht?H&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,Y,0,0,0,wt.width,wt.height,at.depth,ft,Rt,wt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,Y,yt,wt.width,wt.height,at.depth,0,ft,Rt,wt.data)}else{Ht&&le&&e.texStorage2D(i.TEXTURE_2D,vt,yt,$t[0].width,$t[0].height);for(let Y=0,nt=$t.length;Y<nt;Y++)wt=$t[Y],E.format!==gn?ft!==null?Ht?H&&e.compressedTexSubImage2D(i.TEXTURE_2D,Y,0,0,wt.width,wt.height,ft,wt.data):e.compressedTexImage2D(i.TEXTURE_2D,Y,yt,wt.width,wt.height,0,wt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ht?H&&e.texSubImage2D(i.TEXTURE_2D,Y,0,0,wt.width,wt.height,ft,Rt,wt.data):e.texImage2D(i.TEXTURE_2D,Y,yt,wt.width,wt.height,0,ft,Rt,wt.data)}else if(E.isDataArrayTexture)if(Ht){if(le&&e.texStorage3D(i.TEXTURE_2D_ARRAY,vt,yt,at.width,at.height,at.depth),H)if(E.layerUpdates.size>0){let Y=Gf(at.width,at.height,E.format,E.type);for(let nt of E.layerUpdates){let ht=at.data.subarray(nt*Y/at.data.BYTES_PER_ELEMENT,(nt+1)*Y/at.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,nt,at.width,at.height,1,ft,Rt,ht)}E.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,at.width,at.height,at.depth,ft,Rt,at.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,yt,at.width,at.height,at.depth,0,ft,Rt,at.data);else if(E.isData3DTexture)Ht?(le&&e.texStorage3D(i.TEXTURE_3D,vt,yt,at.width,at.height,at.depth),H&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,at.width,at.height,at.depth,ft,Rt,at.data)):e.texImage3D(i.TEXTURE_3D,0,yt,at.width,at.height,at.depth,0,ft,Rt,at.data);else if(E.isFramebufferTexture){if(le)if(Ht)e.texStorage2D(i.TEXTURE_2D,vt,yt,at.width,at.height);else{let Y=at.width,nt=at.height;for(let ht=0;ht<vt;ht++)e.texImage2D(i.TEXTURE_2D,ht,yt,Y,nt,0,ft,Rt,null),Y>>=1,nt>>=1}}else if($t.length>0){if(Ht&&le){let Y=zt($t[0]);e.texStorage2D(i.TEXTURE_2D,vt,yt,Y.width,Y.height)}for(let Y=0,nt=$t.length;Y<nt;Y++)wt=$t[Y],Ht?H&&e.texSubImage2D(i.TEXTURE_2D,Y,0,0,ft,Rt,wt):e.texImage2D(i.TEXTURE_2D,Y,yt,ft,Rt,wt);E.generateMipmaps=!1}else if(Ht){if(le){let Y=zt(at);e.texStorage2D(i.TEXTURE_2D,vt,yt,Y.width,Y.height)}H&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,ft,Rt,at)}else e.texImage2D(i.TEXTURE_2D,0,yt,ft,Rt,at);p(E)&&g(rt),et.__version=k.version,E.onUpdate&&E.onUpdate(E)}D.__version=E.version}function K(D,E,Z){if(E.image.length!==6)return;let rt=Ft(D,E),z=E.source;e.bindTexture(i.TEXTURE_CUBE_MAP,D.__webglTexture,i.TEXTURE0+Z);let k=n.get(z);if(z.version!==k.__version||rt===!0){e.activeTexture(i.TEXTURE0+Z);let et=ge.getPrimaries(ge.workingColorSpace),j=E.colorSpace===ii?null:ge.getPrimaries(E.colorSpace),ot=E.colorSpace===ii||et===j?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ot);let Et=E.isCompressedTexture||E.image[0].isCompressedTexture,at=E.image[0]&&E.image[0].isDataTexture,ft=[];for(let nt=0;nt<6;nt++)!Et&&!at?ft[nt]=x(E.image[nt],!0,s.maxCubemapSize):ft[nt]=at?E.image[nt].image:E.image[nt],ft[nt]=fe(E,ft[nt]);let Rt=ft[0],yt=r.convert(E.format,E.colorSpace),wt=r.convert(E.type),$t=b(E.internalFormat,yt,wt,E.colorSpace),Ht=E.isVideoTexture!==!0,le=k.__version===void 0||rt===!0,H=z.dataReady,vt=C(E,Rt);At(i.TEXTURE_CUBE_MAP,E);let Y;if(Et){Ht&&le&&e.texStorage2D(i.TEXTURE_CUBE_MAP,vt,$t,Rt.width,Rt.height);for(let nt=0;nt<6;nt++){Y=ft[nt].mipmaps;for(let ht=0;ht<Y.length;ht++){let lt=Y[ht];E.format!==gn?yt!==null?Ht?H&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,ht,0,0,lt.width,lt.height,yt,lt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,ht,$t,lt.width,lt.height,0,lt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ht?H&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,ht,0,0,lt.width,lt.height,yt,wt,lt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,ht,$t,lt.width,lt.height,0,yt,wt,lt.data)}}}else{if(Y=E.mipmaps,Ht&&le){Y.length>0&&vt++;let nt=zt(ft[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,vt,$t,nt.width,nt.height)}for(let nt=0;nt<6;nt++)if(at){Ht?H&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,0,0,ft[nt].width,ft[nt].height,yt,wt,ft[nt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,$t,ft[nt].width,ft[nt].height,0,yt,wt,ft[nt].data);for(let ht=0;ht<Y.length;ht++){let Ut=Y[ht].image[nt].image;Ht?H&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,ht+1,0,0,Ut.width,Ut.height,yt,wt,Ut.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,ht+1,$t,Ut.width,Ut.height,0,yt,wt,Ut.data)}}else{Ht?H&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,0,0,yt,wt,ft[nt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,$t,yt,wt,ft[nt]);for(let ht=0;ht<Y.length;ht++){let lt=Y[ht];Ht?H&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,ht+1,0,0,yt,wt,lt.image[nt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,ht+1,$t,yt,wt,lt.image[nt])}}}p(E)&&g(i.TEXTURE_CUBE_MAP),k.__version=z.version,E.onUpdate&&E.onUpdate(E)}D.__version=E.version}function dt(D,E,Z,rt,z,k){let et=r.convert(Z.format,Z.colorSpace),j=r.convert(Z.type),ot=b(Z.internalFormat,et,j,Z.colorSpace),Et=n.get(E),at=n.get(Z);if(at.__renderTarget=E,!Et.__hasExternalTextures){let ft=Math.max(1,E.width>>k),Rt=Math.max(1,E.height>>k);z===i.TEXTURE_3D||z===i.TEXTURE_2D_ARRAY?e.texImage3D(z,k,ot,ft,Rt,E.depth,0,et,j,null):e.texImage2D(z,k,ot,ft,Rt,0,et,j,null)}e.bindFramebuffer(i.FRAMEBUFFER,D),ee(E)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,rt,z,at.__webglTexture,0,jt(E)):(z===i.TEXTURE_2D||z>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&z<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,rt,z,at.__webglTexture,k),e.bindFramebuffer(i.FRAMEBUFFER,null)}function it(D,E,Z){if(i.bindRenderbuffer(i.RENDERBUFFER,D),E.depthBuffer){let rt=E.depthTexture,z=rt&&rt.isDepthTexture?rt.type:null,k=y(E.stencilBuffer,z),et=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,j=jt(E);ee(E)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,j,k,E.width,E.height):Z?i.renderbufferStorageMultisample(i.RENDERBUFFER,j,k,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,k,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,et,i.RENDERBUFFER,D)}else{let rt=E.textures;for(let z=0;z<rt.length;z++){let k=rt[z],et=r.convert(k.format,k.colorSpace),j=r.convert(k.type),ot=b(k.internalFormat,et,j,k.colorSpace),Et=jt(E);Z&&ee(E)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Et,ot,E.width,E.height):ee(E)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Et,ot,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,ot,E.width,E.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Mt(D,E){if(E&&E.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,D),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let rt=n.get(E.depthTexture);rt.__renderTarget=E,(!rt.__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),O(E.depthTexture,0);let z=rt.__webglTexture,k=jt(E);if(E.depthTexture.format===hr)ee(E)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,z,0,k):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,z,0);else if(E.depthTexture.format===vr)ee(E)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,z,0,k):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,z,0);else throw new Error("Unknown depthTexture format")}function Ot(D){let E=n.get(D),Z=D.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==D.depthTexture){let rt=D.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),rt){let z=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,rt.removeEventListener("dispose",z)};rt.addEventListener("dispose",z),E.__depthDisposeCallback=z}E.__boundDepthTexture=rt}if(D.depthTexture&&!E.__autoAllocateDepthBuffer){if(Z)throw new Error("target.depthTexture not supported in Cube render targets");Mt(E.__webglFramebuffer,D)}else if(Z){E.__webglDepthbuffer=[];for(let rt=0;rt<6;rt++)if(e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[rt]),E.__webglDepthbuffer[rt]===void 0)E.__webglDepthbuffer[rt]=i.createRenderbuffer(),it(E.__webglDepthbuffer[rt],D,!1);else{let z=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,k=E.__webglDepthbuffer[rt];i.bindRenderbuffer(i.RENDERBUFFER,k),i.framebufferRenderbuffer(i.FRAMEBUFFER,z,i.RENDERBUFFER,k)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=i.createRenderbuffer(),it(E.__webglDepthbuffer,D,!1);else{let rt=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,z=E.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,z),i.framebufferRenderbuffer(i.FRAMEBUFFER,rt,i.RENDERBUFFER,z)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Nt(D,E,Z){let rt=n.get(D);E!==void 0&&dt(rt.__webglFramebuffer,D,D.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),Z!==void 0&&Ot(D)}function ue(D){let E=D.texture,Z=n.get(D),rt=n.get(E);D.addEventListener("dispose",A);let z=D.textures,k=D.isWebGLCubeRenderTarget===!0,et=z.length>1;if(et||(rt.__webglTexture===void 0&&(rt.__webglTexture=i.createTexture()),rt.__version=E.version,a.memory.textures++),k){Z.__webglFramebuffer=[];for(let j=0;j<6;j++)if(E.mipmaps&&E.mipmaps.length>0){Z.__webglFramebuffer[j]=[];for(let ot=0;ot<E.mipmaps.length;ot++)Z.__webglFramebuffer[j][ot]=i.createFramebuffer()}else Z.__webglFramebuffer[j]=i.createFramebuffer()}else{if(E.mipmaps&&E.mipmaps.length>0){Z.__webglFramebuffer=[];for(let j=0;j<E.mipmaps.length;j++)Z.__webglFramebuffer[j]=i.createFramebuffer()}else Z.__webglFramebuffer=i.createFramebuffer();if(et)for(let j=0,ot=z.length;j<ot;j++){let Et=n.get(z[j]);Et.__webglTexture===void 0&&(Et.__webglTexture=i.createTexture(),a.memory.textures++)}if(D.samples>0&&ee(D)===!1){Z.__webglMultisampledFramebuffer=i.createFramebuffer(),Z.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,Z.__webglMultisampledFramebuffer);for(let j=0;j<z.length;j++){let ot=z[j];Z.__webglColorRenderbuffer[j]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,Z.__webglColorRenderbuffer[j]);let Et=r.convert(ot.format,ot.colorSpace),at=r.convert(ot.type),ft=b(ot.internalFormat,Et,at,ot.colorSpace,D.isXRRenderTarget===!0),Rt=jt(D);i.renderbufferStorageMultisample(i.RENDERBUFFER,Rt,ft,D.width,D.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+j,i.RENDERBUFFER,Z.__webglColorRenderbuffer[j])}i.bindRenderbuffer(i.RENDERBUFFER,null),D.depthBuffer&&(Z.__webglDepthRenderbuffer=i.createRenderbuffer(),it(Z.__webglDepthRenderbuffer,D,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(k){e.bindTexture(i.TEXTURE_CUBE_MAP,rt.__webglTexture),At(i.TEXTURE_CUBE_MAP,E);for(let j=0;j<6;j++)if(E.mipmaps&&E.mipmaps.length>0)for(let ot=0;ot<E.mipmaps.length;ot++)dt(Z.__webglFramebuffer[j][ot],D,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+j,ot);else dt(Z.__webglFramebuffer[j],D,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0);p(E)&&g(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(et){for(let j=0,ot=z.length;j<ot;j++){let Et=z[j],at=n.get(Et);e.bindTexture(i.TEXTURE_2D,at.__webglTexture),At(i.TEXTURE_2D,Et),dt(Z.__webglFramebuffer,D,Et,i.COLOR_ATTACHMENT0+j,i.TEXTURE_2D,0),p(Et)&&g(i.TEXTURE_2D)}e.unbindTexture()}else{let j=i.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(j=D.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(j,rt.__webglTexture),At(j,E),E.mipmaps&&E.mipmaps.length>0)for(let ot=0;ot<E.mipmaps.length;ot++)dt(Z.__webglFramebuffer[ot],D,E,i.COLOR_ATTACHMENT0,j,ot);else dt(Z.__webglFramebuffer,D,E,i.COLOR_ATTACHMENT0,j,0);p(E)&&g(j),e.unbindTexture()}D.depthBuffer&&Ot(D)}function Zt(D){let E=D.textures;for(let Z=0,rt=E.length;Z<rt;Z++){let z=E[Z];if(p(z)){let k=T(D),et=n.get(z).__webglTexture;e.bindTexture(k,et),g(k),e.unbindTexture()}}}let pt=[],V=[];function Ve(D){if(D.samples>0){if(ee(D)===!1){let E=D.textures,Z=D.width,rt=D.height,z=i.COLOR_BUFFER_BIT,k=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,et=n.get(D),j=E.length>1;if(j)for(let ot=0;ot<E.length;ot++)e.bindFramebuffer(i.FRAMEBUFFER,et.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ot,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,et.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ot,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,et.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,et.__webglFramebuffer);for(let ot=0;ot<E.length;ot++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(z|=i.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(z|=i.STENCIL_BUFFER_BIT)),j){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,et.__webglColorRenderbuffer[ot]);let Et=n.get(E[ot]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Et,0)}i.blitFramebuffer(0,0,Z,rt,0,0,Z,rt,z,i.NEAREST),c===!0&&(pt.length=0,V.length=0,pt.push(i.COLOR_ATTACHMENT0+ot),D.depthBuffer&&D.resolveDepthBuffer===!1&&(pt.push(k),V.push(k),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,V)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,pt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),j)for(let ot=0;ot<E.length;ot++){e.bindFramebuffer(i.FRAMEBUFFER,et.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ot,i.RENDERBUFFER,et.__webglColorRenderbuffer[ot]);let Et=n.get(E[ot]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,et.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ot,i.TEXTURE_2D,Et,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,et.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.resolveDepthBuffer===!1&&c){let E=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[E])}}}function jt(D){return Math.min(s.maxSamples,D.samples)}function ee(D){let E=n.get(D);return D.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function Bt(D){let E=a.render.frame;f.get(D)!==E&&(f.set(D,E),D.update())}function fe(D,E){let Z=D.colorSpace,rt=D.format,z=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||Z!==ls&&Z!==ii&&(ge.getTransfer(Z)===Ce?(rt!==gn||z!==In)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",Z)),E}function zt(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(h.width=D.naturalWidth||D.width,h.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(h.width=D.displayWidth,h.height=D.displayHeight):(h.width=D.width,h.height=D.height),h}this.allocateTextureUnit=P,this.resetTextureUnits=I,this.setTexture2D=O,this.setTexture2DArray=U,this.setTexture3D=X,this.setTextureCube=B,this.rebindTextures=Nt,this.setupRenderTarget=ue,this.updateRenderTargetMipmap=Zt,this.updateMultisampleRenderTarget=Ve,this.setupDepthRenderbuffer=Ot,this.setupFrameBufferTexture=dt,this.useMultisampledRTT=ee}function Xx(i,t){function e(n,s=ii){let r,a=ge.getTransfer(s);if(n===In)return i.UNSIGNED_BYTE;if(n===Hh)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Wh)return i.UNSIGNED_SHORT_5_5_5_1;if(n===td)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Qf)return i.BYTE;if(n===jf)return i.SHORT;if(n===lo)return i.UNSIGNED_SHORT;if(n===Gh)return i.INT;if(n===Oi)return i.UNSIGNED_INT;if(n===mi)return i.FLOAT;if(n===xo)return i.HALF_FLOAT;if(n===ed)return i.ALPHA;if(n===nd)return i.RGB;if(n===gn)return i.RGBA;if(n===id)return i.LUMINANCE;if(n===sd)return i.LUMINANCE_ALPHA;if(n===hr)return i.DEPTH_COMPONENT;if(n===vr)return i.DEPTH_STENCIL;if(n===qh)return i.RED;if(n===Xh)return i.RED_INTEGER;if(n===rd)return i.RG;if(n===Yh)return i.RG_INTEGER;if(n===Zh)return i.RGBA_INTEGER;if(n===ua||n===fa||n===da||n===pa)if(a===Ce)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ua)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===fa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===da)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===pa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ua)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===fa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===da)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===pa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Pl||n===Il||n===Ll||n===Dl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Pl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Il)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ll)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Dl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ul||n===Nl||n===zl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Ul||n===Nl)return a===Ce?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===zl)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Fl||n===Ol||n===Bl||n===kl||n===Vl||n===Gl||n===Hl||n===Wl||n===ql||n===Xl||n===Yl||n===Zl||n===$l||n===Kl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Fl)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ol)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Bl)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===kl)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Vl)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Gl)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Hl)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Wl)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ql)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Xl)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Yl)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Zl)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===$l)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Kl)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ma||n===Jl||n===Ql)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===ma)return a===Ce?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Jl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ql)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===od||n===jl||n===th||n===eh)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===ma)return r.COMPRESSED_RED_RGTC1_EXT;if(n===jl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===th)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===eh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===gr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var vh=class extends un{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},Ke=class extends Wn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Yx={type:"move"},so=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ke,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ke,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ke,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,h=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(h&&t.hand){a=!0;for(let x of t.hand.values()){let p=e.getJointPose(x,n),g=this._getHandJoint(h,x);p!==null&&(g.matrix.fromArray(p.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=p.radius),g.visible=p!==null}let f=h.joints["index-finger-tip"],u=h.joints["thumb-tip"],l=f.position.distanceTo(u.position),d=.02,v=.005;h.inputState.pinching&&l>d+v?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!h.inputState.pinching&&l<=d-v&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Yx)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),h!==null&&(h.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Ke;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Zx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,$x=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,xh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let s=new vn,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new ri({vertexShader:Zx,fragmentShader:$x,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ee(new fo(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},yh=class extends cs{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",c=1,h=null,f=null,u=null,l=null,d=null,v=null,x=new xh,p=e.getContextAttributes(),g=null,T=null,b=[],y=[],C=new Ct,S=null,A=new un;A.viewport=new Me;let L=new un;L.viewport=new Me;let M=[A,L],_=new vh,w=null,I=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(tt){let K=b[tt];return K===void 0&&(K=new so,b[tt]=K),K.getTargetRaySpace()},this.getControllerGrip=function(tt){let K=b[tt];return K===void 0&&(K=new so,b[tt]=K),K.getGripSpace()},this.getHand=function(tt){let K=b[tt];return K===void 0&&(K=new so,b[tt]=K),K.getHandSpace()};function P(tt){let K=y.indexOf(tt.inputSource);if(K===-1)return;let dt=b[K];dt!==void 0&&(dt.update(tt.inputSource,tt.frame,h||a),dt.dispatchEvent({type:tt.type,data:tt.inputSource}))}function F(){s.removeEventListener("select",P),s.removeEventListener("selectstart",P),s.removeEventListener("selectend",P),s.removeEventListener("squeeze",P),s.removeEventListener("squeezestart",P),s.removeEventListener("squeezeend",P),s.removeEventListener("end",F),s.removeEventListener("inputsourceschange",O);for(let tt=0;tt<b.length;tt++){let K=y[tt];K!==null&&(y[tt]=null,b[tt].disconnect(K))}w=null,I=null,x.reset(),t.setRenderTarget(g),d=null,l=null,u=null,s=null,T=null,Ft.stop(),n.isPresenting=!1,t.setPixelRatio(S),t.setSize(C.width,C.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(tt){r=tt,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(tt){o=tt,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||a},this.setReferenceSpace=function(tt){h=tt},this.getBaseLayer=function(){return l!==null?l:d},this.getBinding=function(){return u},this.getFrame=function(){return v},this.getSession=function(){return s},this.setSession=async function(tt){if(s=tt,s!==null){if(g=t.getRenderTarget(),s.addEventListener("select",P),s.addEventListener("selectstart",P),s.addEventListener("selectend",P),s.addEventListener("squeeze",P),s.addEventListener("squeezestart",P),s.addEventListener("squeezeend",P),s.addEventListener("end",F),s.addEventListener("inputsourceschange",O),p.xrCompatible!==!0&&await e.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(C),s.renderState.layers===void 0){let K={antialias:p.antialias,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,K),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),T=new Ln(d.framebufferWidth,d.framebufferHeight,{format:gn,type:In,colorSpace:t.outputColorSpace,stencilBuffer:p.stencil})}else{let K=null,dt=null,it=null;p.depth&&(it=p.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,K=p.stencil?vr:hr,dt=p.stencil?gr:Oi);let Mt={colorFormat:e.RGBA8,depthFormat:it,scaleFactor:r};u=new XRWebGLBinding(s,e),l=u.createProjectionLayer(Mt),s.updateRenderState({layers:[l]}),t.setPixelRatio(1),t.setSize(l.textureWidth,l.textureHeight,!1),T=new Ln(l.textureWidth,l.textureHeight,{format:gn,type:In,depthTexture:new _r(l.textureWidth,l.textureHeight,dt,void 0,void 0,void 0,void 0,void 0,void 0,K),stencilBuffer:p.stencil,colorSpace:t.outputColorSpace,samples:p.antialias?4:0,resolveDepthBuffer:l.ignoreDepthValues===!1})}T.isXRRenderTarget=!0,this.setFoveation(c),h=null,a=await s.requestReferenceSpace(o),Ft.setContext(s),Ft.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function O(tt){for(let K=0;K<tt.removed.length;K++){let dt=tt.removed[K],it=y.indexOf(dt);it>=0&&(y[it]=null,b[it].disconnect(dt))}for(let K=0;K<tt.added.length;K++){let dt=tt.added[K],it=y.indexOf(dt);if(it===-1){for(let Ot=0;Ot<b.length;Ot++)if(Ot>=y.length){y.push(dt),it=Ot;break}else if(y[Ot]===null){y[Ot]=dt,it=Ot;break}if(it===-1)break}let Mt=b[it];Mt&&Mt.connect(dt)}}let U=new N,X=new N;function B(tt,K,dt){U.setFromMatrixPosition(K.matrixWorld),X.setFromMatrixPosition(dt.matrixWorld);let it=U.distanceTo(X),Mt=K.projectionMatrix.elements,Ot=dt.projectionMatrix.elements,Nt=Mt[14]/(Mt[10]-1),ue=Mt[14]/(Mt[10]+1),Zt=(Mt[9]+1)/Mt[5],pt=(Mt[9]-1)/Mt[5],V=(Mt[8]-1)/Mt[0],Ve=(Ot[8]+1)/Ot[0],jt=Nt*V,ee=Nt*Ve,Bt=it/(-V+Ve),fe=Bt*-V;if(K.matrixWorld.decompose(tt.position,tt.quaternion,tt.scale),tt.translateX(fe),tt.translateZ(Bt),tt.matrixWorld.compose(tt.position,tt.quaternion,tt.scale),tt.matrixWorldInverse.copy(tt.matrixWorld).invert(),Mt[10]===-1)tt.projectionMatrix.copy(K.projectionMatrix),tt.projectionMatrixInverse.copy(K.projectionMatrixInverse);else{let zt=Nt+Bt,D=ue+Bt,E=jt-fe,Z=ee+(it-fe),rt=Zt*ue/D*zt,z=pt*ue/D*zt;tt.projectionMatrix.makePerspective(E,Z,rt,z,zt,D),tt.projectionMatrixInverse.copy(tt.projectionMatrix).invert()}}function st(tt,K){K===null?tt.matrixWorld.copy(tt.matrix):tt.matrixWorld.multiplyMatrices(K.matrixWorld,tt.matrix),tt.matrixWorldInverse.copy(tt.matrixWorld).invert()}this.updateCamera=function(tt){if(s===null)return;let K=tt.near,dt=tt.far;x.texture!==null&&(x.depthNear>0&&(K=x.depthNear),x.depthFar>0&&(dt=x.depthFar)),_.near=L.near=A.near=K,_.far=L.far=A.far=dt,(w!==_.near||I!==_.far)&&(s.updateRenderState({depthNear:_.near,depthFar:_.far}),w=_.near,I=_.far),A.layers.mask=tt.layers.mask|2,L.layers.mask=tt.layers.mask|4,_.layers.mask=A.layers.mask|L.layers.mask;let it=tt.parent,Mt=_.cameras;st(_,it);for(let Ot=0;Ot<Mt.length;Ot++)st(Mt[Ot],it);Mt.length===2?B(_,A,L):_.projectionMatrix.copy(A.projectionMatrix),ct(tt,_,it)};function ct(tt,K,dt){dt===null?tt.matrix.copy(K.matrixWorld):(tt.matrix.copy(dt.matrixWorld),tt.matrix.invert(),tt.matrix.multiply(K.matrixWorld)),tt.matrix.decompose(tt.position,tt.quaternion,tt.scale),tt.updateMatrixWorld(!0),tt.projectionMatrix.copy(K.projectionMatrix),tt.projectionMatrixInverse.copy(K.projectionMatrixInverse),tt.isPerspectiveCamera&&(tt.fov=sh*2*Math.atan(1/tt.projectionMatrix.elements[5]),tt.zoom=1)}this.getCamera=function(){return _},this.getFoveation=function(){if(!(l===null&&d===null))return c},this.setFoveation=function(tt){c=tt,l!==null&&(l.fixedFoveation=tt),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=tt)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(_)};let gt=null;function At(tt,K){if(f=K.getViewerPose(h||a),v=K,f!==null){let dt=f.views;d!==null&&(t.setRenderTargetFramebuffer(T,d.framebuffer),t.setRenderTarget(T));let it=!1;dt.length!==_.cameras.length&&(_.cameras.length=0,it=!0);for(let Ot=0;Ot<dt.length;Ot++){let Nt=dt[Ot],ue=null;if(d!==null)ue=d.getViewport(Nt);else{let pt=u.getViewSubImage(l,Nt);ue=pt.viewport,Ot===0&&(t.setRenderTargetTextures(T,pt.colorTexture,l.ignoreDepthValues?void 0:pt.depthStencilTexture),t.setRenderTarget(T))}let Zt=M[Ot];Zt===void 0&&(Zt=new un,Zt.layers.enable(Ot),Zt.viewport=new Me,M[Ot]=Zt),Zt.matrix.fromArray(Nt.transform.matrix),Zt.matrix.decompose(Zt.position,Zt.quaternion,Zt.scale),Zt.projectionMatrix.fromArray(Nt.projectionMatrix),Zt.projectionMatrixInverse.copy(Zt.projectionMatrix).invert(),Zt.viewport.set(ue.x,ue.y,ue.width,ue.height),Ot===0&&(_.matrix.copy(Zt.matrix),_.matrix.decompose(_.position,_.quaternion,_.scale)),it===!0&&_.cameras.push(Zt)}let Mt=s.enabledFeatures;if(Mt&&Mt.includes("depth-sensing")){let Ot=u.getDepthInformation(dt[0]);Ot&&Ot.isValid&&Ot.texture&&x.init(t,Ot,s.renderState)}}for(let dt=0;dt<b.length;dt++){let it=y[dt],Mt=b[dt];it!==null&&Mt!==void 0&&Mt.update(it,K,h||a)}gt&&gt(tt,K),K.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:K}),v=null}let Ft=new hd;Ft.setAnimationLoop(At),this.setAnimationLoop=function(tt){gt=tt},this.dispose=function(){}}},As=new Tn,Kx=new re;function Jx(i,t){function e(p,g){p.matrixAutoUpdate===!0&&p.updateMatrix(),g.value.copy(p.matrix)}function n(p,g){g.color.getRGB(p.fogColor.value,ld(i)),g.isFog?(p.fogNear.value=g.near,p.fogFar.value=g.far):g.isFogExp2&&(p.fogDensity.value=g.density)}function s(p,g,T,b,y){g.isMeshBasicMaterial||g.isMeshLambertMaterial?r(p,g):g.isMeshToonMaterial?(r(p,g),u(p,g)):g.isMeshPhongMaterial?(r(p,g),f(p,g)):g.isMeshStandardMaterial?(r(p,g),l(p,g),g.isMeshPhysicalMaterial&&d(p,g,y)):g.isMeshMatcapMaterial?(r(p,g),v(p,g)):g.isMeshDepthMaterial?r(p,g):g.isMeshDistanceMaterial?(r(p,g),x(p,g)):g.isMeshNormalMaterial?r(p,g):g.isLineBasicMaterial?(a(p,g),g.isLineDashedMaterial&&o(p,g)):g.isPointsMaterial?c(p,g,T,b):g.isSpriteMaterial?h(p,g):g.isShadowMaterial?(p.color.value.copy(g.color),p.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(p,g){p.opacity.value=g.opacity,g.color&&p.diffuse.value.copy(g.color),g.emissive&&p.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(p.map.value=g.map,e(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.bumpMap&&(p.bumpMap.value=g.bumpMap,e(g.bumpMap,p.bumpMapTransform),p.bumpScale.value=g.bumpScale,g.side===Sn&&(p.bumpScale.value*=-1)),g.normalMap&&(p.normalMap.value=g.normalMap,e(g.normalMap,p.normalMapTransform),p.normalScale.value.copy(g.normalScale),g.side===Sn&&p.normalScale.value.negate()),g.displacementMap&&(p.displacementMap.value=g.displacementMap,e(g.displacementMap,p.displacementMapTransform),p.displacementScale.value=g.displacementScale,p.displacementBias.value=g.displacementBias),g.emissiveMap&&(p.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,p.emissiveMapTransform)),g.specularMap&&(p.specularMap.value=g.specularMap,e(g.specularMap,p.specularMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest);let T=t.get(g),b=T.envMap,y=T.envMapRotation;b&&(p.envMap.value=b,As.copy(y),As.x*=-1,As.y*=-1,As.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(As.y*=-1,As.z*=-1),p.envMapRotation.value.setFromMatrix4(Kx.makeRotationFromEuler(As)),p.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=g.reflectivity,p.ior.value=g.ior,p.refractionRatio.value=g.refractionRatio),g.lightMap&&(p.lightMap.value=g.lightMap,p.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,p.lightMapTransform)),g.aoMap&&(p.aoMap.value=g.aoMap,p.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,p.aoMapTransform))}function a(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,g.map&&(p.map.value=g.map,e(g.map,p.mapTransform))}function o(p,g){p.dashSize.value=g.dashSize,p.totalSize.value=g.dashSize+g.gapSize,p.scale.value=g.scale}function c(p,g,T,b){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.size.value=g.size*T,p.scale.value=b*.5,g.map&&(p.map.value=g.map,e(g.map,p.uvTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function h(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.rotation.value=g.rotation,g.map&&(p.map.value=g.map,e(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function f(p,g){p.specular.value.copy(g.specular),p.shininess.value=Math.max(g.shininess,1e-4)}function u(p,g){g.gradientMap&&(p.gradientMap.value=g.gradientMap)}function l(p,g){p.metalness.value=g.metalness,g.metalnessMap&&(p.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,p.metalnessMapTransform)),p.roughness.value=g.roughness,g.roughnessMap&&(p.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,p.roughnessMapTransform)),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)}function d(p,g,T){p.ior.value=g.ior,g.sheen>0&&(p.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),p.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(p.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,p.sheenColorMapTransform)),g.sheenRoughnessMap&&(p.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,p.sheenRoughnessMapTransform))),g.clearcoat>0&&(p.clearcoat.value=g.clearcoat,p.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(p.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,p.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(p.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Sn&&p.clearcoatNormalScale.value.negate())),g.dispersion>0&&(p.dispersion.value=g.dispersion),g.iridescence>0&&(p.iridescence.value=g.iridescence,p.iridescenceIOR.value=g.iridescenceIOR,p.iridescenceThicknessMinimum.value=g.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=g.iridescenceThicknessRange[1],g.iridescenceMap&&(p.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,p.iridescenceMapTransform)),g.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),g.transmission>0&&(p.transmission.value=g.transmission,p.transmissionSamplerMap.value=T.texture,p.transmissionSamplerSize.value.set(T.width,T.height),g.transmissionMap&&(p.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,p.transmissionMapTransform)),p.thickness.value=g.thickness,g.thicknessMap&&(p.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=g.attenuationDistance,p.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(p.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(p.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=g.specularIntensity,p.specularColor.value.copy(g.specularColor),g.specularColorMap&&(p.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,p.specularColorMapTransform)),g.specularIntensityMap&&(p.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,p.specularIntensityMapTransform))}function v(p,g){g.matcap&&(p.matcap.value=g.matcap)}function x(p,g){let T=t.get(g).light;p.referencePosition.value.setFromMatrixPosition(T.matrixWorld),p.nearDistance.value=T.shadow.camera.near,p.farDistance.value=T.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Qx(i,t,e,n){let s={},r={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(T,b){let y=b.program;n.uniformBlockBinding(T,y)}function h(T,b){let y=s[T.id];y===void 0&&(v(T),y=f(T),s[T.id]=y,T.addEventListener("dispose",p));let C=b.program;n.updateUBOMapping(T,C);let S=t.render.frame;r[T.id]!==S&&(l(T),r[T.id]=S)}function f(T){let b=u();T.__bindingPointIndex=b;let y=i.createBuffer(),C=T.__size,S=T.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,C,S),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,b,y),y}function u(){for(let T=0;T<o;T++)if(a.indexOf(T)===-1)return a.push(T),T;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function l(T){let b=s[T.id],y=T.uniforms,C=T.__cache;i.bindBuffer(i.UNIFORM_BUFFER,b);for(let S=0,A=y.length;S<A;S++){let L=Array.isArray(y[S])?y[S]:[y[S]];for(let M=0,_=L.length;M<_;M++){let w=L[M];if(d(w,S,M,C)===!0){let I=w.__offset,P=Array.isArray(w.value)?w.value:[w.value],F=0;for(let O=0;O<P.length;O++){let U=P[O],X=x(U);typeof U=="number"||typeof U=="boolean"?(w.__data[0]=U,i.bufferSubData(i.UNIFORM_BUFFER,I+F,w.__data)):U.isMatrix3?(w.__data[0]=U.elements[0],w.__data[1]=U.elements[1],w.__data[2]=U.elements[2],w.__data[3]=0,w.__data[4]=U.elements[3],w.__data[5]=U.elements[4],w.__data[6]=U.elements[5],w.__data[7]=0,w.__data[8]=U.elements[6],w.__data[9]=U.elements[7],w.__data[10]=U.elements[8],w.__data[11]=0):(U.toArray(w.__data,F),F+=X.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,I,w.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(T,b,y,C){let S=T.value,A=b+"_"+y;if(C[A]===void 0)return typeof S=="number"||typeof S=="boolean"?C[A]=S:C[A]=S.clone(),!0;{let L=C[A];if(typeof S=="number"||typeof S=="boolean"){if(L!==S)return C[A]=S,!0}else if(L.equals(S)===!1)return L.copy(S),!0}return!1}function v(T){let b=T.uniforms,y=0,C=16;for(let A=0,L=b.length;A<L;A++){let M=Array.isArray(b[A])?b[A]:[b[A]];for(let _=0,w=M.length;_<w;_++){let I=M[_],P=Array.isArray(I.value)?I.value:[I.value];for(let F=0,O=P.length;F<O;F++){let U=P[F],X=x(U),B=y%C,st=B%X.boundary,ct=B+st;y+=st,ct!==0&&C-ct<X.storage&&(y+=C-ct),I.__data=new Float32Array(X.storage/Float32Array.BYTES_PER_ELEMENT),I.__offset=y,y+=X.storage}}}let S=y%C;return S>0&&(y+=C-S),T.__size=y,T.__cache={},this}function x(T){let b={boundary:0,storage:0};return typeof T=="number"||typeof T=="boolean"?(b.boundary=4,b.storage=4):T.isVector2?(b.boundary=8,b.storage=8):T.isVector3||T.isColor?(b.boundary=16,b.storage=12):T.isVector4?(b.boundary=16,b.storage=16):T.isMatrix3?(b.boundary=48,b.storage=48):T.isMatrix4?(b.boundary=64,b.storage=64):T.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",T),b}function p(T){let b=T.target;b.removeEventListener("dispose",p);let y=a.indexOf(b.__bindingPointIndex);a.splice(y,1),i.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function g(){for(let T in s)i.deleteBuffer(s[T]);a=[],s={},r={}}return{bind:c,update:h,dispose:g}}var Pa=class{constructor(t={}){let{canvas:e=n0(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:h=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:l=!1}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=a;let v=new Uint32Array(4),x=new Int32Array(4),p=null,g=null,T=[],b=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Gn,this.toneMapping=gi,this.toneMappingExposure=1;let y=this,C=!1,S=0,A=0,L=null,M=-1,_=null,w=new Me,I=new Me,P=null,F=new ye(0),O=0,U=e.width,X=e.height,B=1,st=null,ct=null,gt=new Me(0,0,U,X),At=new Me(0,0,U,X),Ft=!1,tt=new Ra,K=!1,dt=!1,it=new re,Mt=new re,Ot=new N,Nt=new Me,ue={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Zt=!1;function pt(){return L===null?B:1}let V=n;function Ve(R,G){return e.getContext(R,G)}try{let R={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:h,powerPreference:f,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Bh}`),e.addEventListener("webglcontextlost",nt,!1),e.addEventListener("webglcontextrestored",ht,!1),e.addEventListener("webglcontextcreationerror",lt,!1),V===null){let G="webgl2";if(V=Ve(G,R),V===null)throw Ve(G)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(R){throw console.error("THREE.WebGLRenderer: "+R.message),R}let jt,ee,Bt,fe,zt,D,E,Z,rt,z,k,et,j,ot,Et,at,ft,Rt,yt,wt,$t,Ht,le,H;function vt(){jt=new pv(V),jt.init(),Ht=new Xx(V,jt),ee=new cv(V,jt,t,Ht),Bt=new Hx(V,jt),ee.reverseDepthBuffer&&l&&Bt.buffers.depth.setReversed(!0),fe=new vv(V),zt=new Px,D=new qx(V,jt,Bt,zt,ee,Ht,fe),E=new hv(y),Z=new dv(y),rt=new S0(V),le=new ov(V,rt),z=new mv(V,rt,fe,le),k=new yv(V,z,rt,fe),yt=new xv(V,ee,D),at=new lv(zt),et=new Cx(y,E,Z,jt,ee,le,at),j=new Jx(y,zt),ot=new Lx,Et=new Ox(jt),Rt=new rv(y,E,Z,Bt,k,d,c),ft=new Vx(y,k,ee),H=new Qx(V,fe,ee,Bt),wt=new av(V,jt,fe),$t=new gv(V,jt,fe),fe.programs=et.programs,y.capabilities=ee,y.extensions=jt,y.properties=zt,y.renderLists=ot,y.shadowMap=ft,y.state=Bt,y.info=fe}vt();let Y=new yh(y,V);this.xr=Y,this.getContext=function(){return V},this.getContextAttributes=function(){return V.getContextAttributes()},this.forceContextLoss=function(){let R=jt.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=jt.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return B},this.setPixelRatio=function(R){R!==void 0&&(B=R,this.setSize(U,X,!1))},this.getSize=function(R){return R.set(U,X)},this.setSize=function(R,G,$=!0){if(Y.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}U=R,X=G,e.width=Math.floor(R*B),e.height=Math.floor(G*B),$===!0&&(e.style.width=R+"px",e.style.height=G+"px"),this.setViewport(0,0,R,G)},this.getDrawingBufferSize=function(R){return R.set(U*B,X*B).floor()},this.setDrawingBufferSize=function(R,G,$){U=R,X=G,B=$,e.width=Math.floor(R*$),e.height=Math.floor(G*$),this.setViewport(0,0,R,G)},this.getCurrentViewport=function(R){return R.copy(w)},this.getViewport=function(R){return R.copy(gt)},this.setViewport=function(R,G,$,J){R.isVector4?gt.set(R.x,R.y,R.z,R.w):gt.set(R,G,$,J),Bt.viewport(w.copy(gt).multiplyScalar(B).round())},this.getScissor=function(R){return R.copy(At)},this.setScissor=function(R,G,$,J){R.isVector4?At.set(R.x,R.y,R.z,R.w):At.set(R,G,$,J),Bt.scissor(I.copy(At).multiplyScalar(B).round())},this.getScissorTest=function(){return Ft},this.setScissorTest=function(R){Bt.setScissorTest(Ft=R)},this.setOpaqueSort=function(R){st=R},this.setTransparentSort=function(R){ct=R},this.getClearColor=function(R){return R.copy(Rt.getClearColor())},this.setClearColor=function(){Rt.setClearColor.apply(Rt,arguments)},this.getClearAlpha=function(){return Rt.getClearAlpha()},this.setClearAlpha=function(){Rt.setClearAlpha.apply(Rt,arguments)},this.clear=function(R=!0,G=!0,$=!0){let J=0;if(R){let W=!1;if(L!==null){let ut=L.texture.format;W=ut===Zh||ut===Yh||ut===Xh}if(W){let ut=L.texture.type,Tt=ut===In||ut===Oi||ut===lo||ut===gr||ut===Hh||ut===Wh,Lt=Rt.getClearColor(),It=Rt.getClearAlpha(),Wt=Lt.r,qt=Lt.g,Dt=Lt.b;Tt?(v[0]=Wt,v[1]=qt,v[2]=Dt,v[3]=It,V.clearBufferuiv(V.COLOR,0,v)):(x[0]=Wt,x[1]=qt,x[2]=Dt,x[3]=It,V.clearBufferiv(V.COLOR,0,x))}else J|=V.COLOR_BUFFER_BIT}G&&(J|=V.DEPTH_BUFFER_BIT),$&&(J|=V.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),V.clear(J)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",nt,!1),e.removeEventListener("webglcontextrestored",ht,!1),e.removeEventListener("webglcontextcreationerror",lt,!1),ot.dispose(),Et.dispose(),zt.dispose(),E.dispose(),Z.dispose(),k.dispose(),le.dispose(),H.dispose(),et.dispose(),Y.dispose(),Y.removeEventListener("sessionstart",Bn),Y.removeEventListener("sessionend",Ji),Qe.stop()};function nt(R){R.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),C=!0}function ht(){console.log("THREE.WebGLRenderer: Context Restored."),C=!1;let R=fe.autoReset,G=ft.enabled,$=ft.autoUpdate,J=ft.needsUpdate,W=ft.type;vt(),fe.autoReset=R,ft.enabled=G,ft.autoUpdate=$,ft.needsUpdate=J,ft.type=W}function lt(R){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function Ut(R){let G=R.target;G.removeEventListener("dispose",Ut),ae(G)}function ae(R){oe(R),zt.remove(R)}function oe(R){let G=zt.get(R).programs;G!==void 0&&(G.forEach(function($){et.releaseProgram($)}),R.isShaderMaterial&&et.releaseShaderCache(R))}this.renderBufferDirect=function(R,G,$,J,W,ut){G===null&&(G=ue);let Tt=W.isMesh&&W.matrixWorld.determinant()<0,Lt=Yr(R,G,$,J,W);Bt.setMaterial(J,Tt);let It=$.index,Wt=1;if(J.wireframe===!0){if(It=z.getWireframeAttribute($),It===void 0)return;Wt=2}let qt=$.drawRange,Dt=$.attributes.position,he=qt.start*Wt,be=(qt.start+qt.count)*Wt;ut!==null&&(he=Math.max(he,ut.start*Wt),be=Math.min(be,(ut.start+ut.count)*Wt)),It!==null?(he=Math.max(he,0),be=Math.min(be,It.count)):Dt!=null&&(he=Math.max(he,0),be=Math.min(be,Dt.count));let Ae=be-he;if(Ae<0||Ae===1/0)return;le.setup(W,J,Lt,$,It);let je,ne=wt;if(It!==null&&(je=rt.get(It),ne=$t,ne.setIndex(je)),W.isMesh)J.wireframe===!0?(Bt.setLineWidth(J.wireframeLinewidth*pt()),ne.setMode(V.LINES)):ne.setMode(V.TRIANGLES);else if(W.isLine){let bt=J.linewidth;bt===void 0&&(bt=1),Bt.setLineWidth(bt*pt()),W.isLineSegments?ne.setMode(V.LINES):W.isLineLoop?ne.setMode(V.LINE_LOOP):ne.setMode(V.LINE_STRIP)}else W.isPoints?ne.setMode(V.POINTS):W.isSprite&&ne.setMode(V.TRIANGLES);if(W.isBatchedMesh)if(W._multiDrawInstances!==null)ne.renderMultiDrawInstances(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount,W._multiDrawInstances);else if(jt.get("WEBGL_multi_draw"))ne.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{let bt=W._multiDrawStarts,Qn=W._multiDrawCounts,de=W._multiDrawCount,Rn=It?rt.get(It).bytesPerElement:1,hi=zt.get(J).currentProgram.getUniforms();for(let tn=0;tn<de;tn++)hi.setValue(V,"_gl_DrawID",tn),ne.render(bt[tn]/Rn,Qn[tn])}else if(W.isInstancedMesh)ne.renderInstances(he,Ae,W.count);else if($.isInstancedBufferGeometry){let bt=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,Qn=Math.min($.instanceCount,bt);ne.renderInstances(he,Ae,Qn)}else ne.render(he,Ae)};function Kt(R,G,$){R.transparent===!0&&R.side===Hn&&R.forceSinglePass===!1?(R.side=Sn,R.needsUpdate=!0,Ri(R,G,$),R.side=os,R.needsUpdate=!0,Ri(R,G,$),R.side=Hn):Ri(R,G,$)}this.compile=function(R,G,$=null){$===null&&($=R),g=Et.get($),g.init(G),b.push(g),$.traverseVisible(function(W){W.isLight&&W.layers.test(G.layers)&&(g.pushLight(W),W.castShadow&&g.pushShadow(W))}),R!==$&&R.traverseVisible(function(W){W.isLight&&W.layers.test(G.layers)&&(g.pushLight(W),W.castShadow&&g.pushShadow(W))}),g.setupLights();let J=new Set;return R.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;let ut=W.material;if(ut)if(Array.isArray(ut))for(let Tt=0;Tt<ut.length;Tt++){let Lt=ut[Tt];Kt(Lt,$,W),J.add(Lt)}else Kt(ut,$,W),J.add(ut)}),b.pop(),g=null,J},this.compileAsync=function(R,G,$=null){let J=this.compile(R,G,$);return new Promise(W=>{function ut(){if(J.forEach(function(Tt){zt.get(Tt).currentProgram.isReady()&&J.delete(Tt)}),J.size===0){W(R);return}setTimeout(ut,10)}jt.get("KHR_parallel_shader_compile")!==null?ut():setTimeout(ut,10)})};let ze=null;function on(R){ze&&ze(R)}function Bn(){Qe.stop()}function Ji(){Qe.start()}let Qe=new hd;Qe.setAnimationLoop(on),typeof self<"u"&&Qe.setContext(self),this.setAnimationLoop=function(R){ze=R,Y.setAnimationLoop(R),R===null?Qe.stop():Qe.start()},Y.addEventListener("sessionstart",Bn),Y.addEventListener("sessionend",Ji),this.render=function(R,G){if(G!==void 0&&G.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),G.parent===null&&G.matrixWorldAutoUpdate===!0&&G.updateMatrixWorld(),Y.enabled===!0&&Y.isPresenting===!0&&(Y.cameraAutoUpdate===!0&&Y.updateCamera(G),G=Y.getCamera()),R.isScene===!0&&R.onBeforeRender(y,R,G,L),g=Et.get(R,b.length),g.init(G),b.push(g),Mt.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),tt.setFromProjectionMatrix(Mt),dt=this.localClippingEnabled,K=at.init(this.clippingPlanes,dt),p=ot.get(R,T.length),p.init(),T.push(p),Y.enabled===!0&&Y.isPresenting===!0){let ut=y.xr.getDepthSensingMesh();ut!==null&&qr(ut,G,-1/0,y.sortObjects)}qr(R,G,0,y.sortObjects),p.finish(),y.sortObjects===!0&&p.sort(st,ct),Zt=Y.enabled===!1||Y.isPresenting===!1||Y.hasDepthSensing()===!1,Zt&&Rt.addToRenderList(p,R),this.info.render.frame++,K===!0&&at.beginShadows();let $=g.state.shadowsArray;ft.render($,R,G),K===!0&&at.endShadows(),this.info.autoReset===!0&&this.info.reset();let J=p.opaque,W=p.transmissive;if(g.setupLights(),G.isArrayCamera){let ut=G.cameras;if(W.length>0)for(let Tt=0,Lt=ut.length;Tt<Lt;Tt++){let It=ut[Tt];Ei(J,W,R,It)}Zt&&Rt.render(R);for(let Tt=0,Lt=ut.length;Tt<Lt;Tt++){let It=ut[Tt];No(p,R,It,It.viewport)}}else W.length>0&&Ei(J,W,R,G),Zt&&Rt.render(R),No(p,R,G);L!==null&&(D.updateMultisampleRenderTarget(L),D.updateRenderTargetMipmap(L)),R.isScene===!0&&R.onAfterRender(y,R,G),le.resetDefaultState(),M=-1,_=null,b.pop(),b.length>0?(g=b[b.length-1],K===!0&&at.setGlobalState(y.clippingPlanes,g.state.camera)):g=null,T.pop(),T.length>0?p=T[T.length-1]:p=null};function qr(R,G,$,J){if(R.visible===!1)return;if(R.layers.test(G.layers)){if(R.isGroup)$=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(G);else if(R.isLight)g.pushLight(R),R.castShadow&&g.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||tt.intersectsSprite(R)){J&&Nt.setFromMatrixPosition(R.matrixWorld).applyMatrix4(Mt);let Tt=k.update(R),Lt=R.material;Lt.visible&&p.push(R,Tt,Lt,$,Nt.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||tt.intersectsObject(R))){let Tt=k.update(R),Lt=R.material;if(J&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),Nt.copy(R.boundingSphere.center)):(Tt.boundingSphere===null&&Tt.computeBoundingSphere(),Nt.copy(Tt.boundingSphere.center)),Nt.applyMatrix4(R.matrixWorld).applyMatrix4(Mt)),Array.isArray(Lt)){let It=Tt.groups;for(let Wt=0,qt=It.length;Wt<qt;Wt++){let Dt=It[Wt],he=Lt[Dt.materialIndex];he&&he.visible&&p.push(R,Tt,he,$,Nt.z,Dt)}}else Lt.visible&&p.push(R,Tt,Lt,$,Nt.z,null)}}let ut=R.children;for(let Tt=0,Lt=ut.length;Tt<Lt;Tt++)qr(ut[Tt],G,$,J)}function No(R,G,$,J){let W=R.opaque,ut=R.transmissive,Tt=R.transparent;g.setupLightsView($),K===!0&&at.setGlobalState(y.clippingPlanes,$),J&&Bt.viewport(w.copy(J)),W.length>0&&kn(W,G,$),ut.length>0&&kn(ut,G,$),Tt.length>0&&kn(Tt,G,$),Bt.buffers.depth.setTest(!0),Bt.buffers.depth.setMask(!0),Bt.buffers.color.setMask(!0),Bt.setPolygonOffset(!1)}function Ei(R,G,$,J){if(($.isScene===!0?$.overrideMaterial:null)!==null)return;g.state.transmissionRenderTarget[J.id]===void 0&&(g.state.transmissionRenderTarget[J.id]=new Ln(1,1,{generateMipmaps:!0,type:jt.has("EXT_color_buffer_half_float")||jt.has("EXT_color_buffer_float")?xo:In,minFilter:pi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ge.workingColorSpace}));let ut=g.state.transmissionRenderTarget[J.id],Tt=J.viewport||w;ut.setSize(Tt.z,Tt.w);let Lt=y.getRenderTarget();y.setRenderTarget(ut),y.getClearColor(F),O=y.getClearAlpha(),O<1&&y.setClearColor(16777215,.5),y.clear(),Zt&&Rt.render($);let It=y.toneMapping;y.toneMapping=gi;let Wt=J.viewport;if(J.viewport!==void 0&&(J.viewport=void 0),g.setupLightsView(J),K===!0&&at.setGlobalState(y.clippingPlanes,J),kn(R,$,J),D.updateMultisampleRenderTarget(ut),D.updateRenderTargetMipmap(ut),jt.has("WEBGL_multisampled_render_to_texture")===!1){let qt=!1;for(let Dt=0,he=G.length;Dt<he;Dt++){let be=G[Dt],Ae=be.object,je=be.geometry,ne=be.material,bt=be.group;if(ne.side===Hn&&Ae.layers.test(J.layers)){let Qn=ne.side;ne.side=Sn,ne.needsUpdate=!0,qs(Ae,$,J,je,ne,bt),ne.side=Qn,ne.needsUpdate=!0,qt=!0}}qt===!0&&(D.updateMultisampleRenderTarget(ut),D.updateRenderTargetMipmap(ut))}y.setRenderTarget(Lt),y.setClearColor(F,O),Wt!==void 0&&(J.viewport=Wt),y.toneMapping=It}function kn(R,G,$){let J=G.isScene===!0?G.overrideMaterial:null;for(let W=0,ut=R.length;W<ut;W++){let Tt=R[W],Lt=Tt.object,It=Tt.geometry,Wt=J===null?Tt.material:J,qt=Tt.group;Lt.layers.test($.layers)&&qs(Lt,G,$,It,Wt,qt)}}function qs(R,G,$,J,W,ut){R.onBeforeRender(y,G,$,J,W,ut),R.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),W.onBeforeRender(y,G,$,J,R,ut),W.transparent===!0&&W.side===Hn&&W.forceSinglePass===!1?(W.side=Sn,W.needsUpdate=!0,y.renderBufferDirect($,G,J,W,R,ut),W.side=os,W.needsUpdate=!0,y.renderBufferDirect($,G,J,W,R,ut),W.side=Hn):y.renderBufferDirect($,G,J,W,R,ut),R.onAfterRender(y,G,$,J,W,ut)}function Ri(R,G,$){G.isScene!==!0&&(G=ue);let J=zt.get(R),W=g.state.lights,ut=g.state.shadowsArray,Tt=W.state.version,Lt=et.getParameters(R,W.state,ut,G,$),It=et.getProgramCacheKey(Lt),Wt=J.programs;J.environment=R.isMeshStandardMaterial?G.environment:null,J.fog=G.fog,J.envMap=(R.isMeshStandardMaterial?Z:E).get(R.envMap||J.environment),J.envMapRotation=J.environment!==null&&R.envMap===null?G.environmentRotation:R.envMapRotation,Wt===void 0&&(R.addEventListener("dispose",Ut),Wt=new Map,J.programs=Wt);let qt=Wt.get(It);if(qt!==void 0){if(J.currentProgram===qt&&J.lightsStateVersion===Tt)return Xr(R,Lt),qt}else Lt.uniforms=et.getUniforms(R),R.onBeforeCompile(Lt,y),qt=et.acquireProgram(Lt,It),Wt.set(It,qt),J.uniforms=Lt.uniforms;let Dt=J.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Dt.clippingPlanes=at.uniform),Xr(R,Lt),J.needsLights=Fc(R),J.lightsStateVersion=Tt,J.needsLights&&(Dt.ambientLightColor.value=W.state.ambient,Dt.lightProbe.value=W.state.probe,Dt.directionalLights.value=W.state.directional,Dt.directionalLightShadows.value=W.state.directionalShadow,Dt.spotLights.value=W.state.spot,Dt.spotLightShadows.value=W.state.spotShadow,Dt.rectAreaLights.value=W.state.rectArea,Dt.ltc_1.value=W.state.rectAreaLTC1,Dt.ltc_2.value=W.state.rectAreaLTC2,Dt.pointLights.value=W.state.point,Dt.pointLightShadows.value=W.state.pointShadow,Dt.hemisphereLights.value=W.state.hemi,Dt.directionalShadowMap.value=W.state.directionalShadowMap,Dt.directionalShadowMatrix.value=W.state.directionalShadowMatrix,Dt.spotShadowMap.value=W.state.spotShadowMap,Dt.spotLightMatrix.value=W.state.spotLightMatrix,Dt.spotLightMap.value=W.state.spotLightMap,Dt.pointShadowMap.value=W.state.pointShadowMap,Dt.pointShadowMatrix.value=W.state.pointShadowMatrix),J.currentProgram=qt,J.uniformsList=null,qt}function Xs(R){if(R.uniformsList===null){let G=R.currentProgram.getUniforms();R.uniformsList=fr.seqWithValue(G.seq,R.uniforms)}return R.uniformsList}function Xr(R,G){let $=zt.get(R);$.outputColorSpace=G.outputColorSpace,$.batching=G.batching,$.batchingColor=G.batchingColor,$.instancing=G.instancing,$.instancingColor=G.instancingColor,$.instancingMorph=G.instancingMorph,$.skinning=G.skinning,$.morphTargets=G.morphTargets,$.morphNormals=G.morphNormals,$.morphColors=G.morphColors,$.morphTargetsCount=G.morphTargetsCount,$.numClippingPlanes=G.numClippingPlanes,$.numIntersection=G.numClipIntersection,$.vertexAlphas=G.vertexAlphas,$.vertexTangents=G.vertexTangents,$.toneMapping=G.toneMapping}function Yr(R,G,$,J,W){G.isScene!==!0&&(G=ue),D.resetTextureUnits();let ut=G.fog,Tt=J.isMeshStandardMaterial?G.environment:null,Lt=L===null?y.outputColorSpace:L.isXRRenderTarget===!0?L.texture.colorSpace:ls,It=(J.isMeshStandardMaterial?Z:E).get(J.envMap||Tt),Wt=J.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,qt=!!$.attributes.tangent&&(!!J.normalMap||J.anisotropy>0),Dt=!!$.morphAttributes.position,he=!!$.morphAttributes.normal,be=!!$.morphAttributes.color,Ae=gi;J.toneMapped&&(L===null||L.isXRRenderTarget===!0)&&(Ae=y.toneMapping);let je=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,ne=je!==void 0?je.length:0,bt=zt.get(J),Qn=g.state.lights;if(K===!0&&(dt===!0||R!==_)){let Fe=R===_&&J.id===M;at.setState(J,R,Fe)}let de=!1;J.version===bt.__version?(bt.needsLights&&bt.lightsStateVersion!==Qn.state.version||bt.outputColorSpace!==Lt||W.isBatchedMesh&&bt.batching===!1||!W.isBatchedMesh&&bt.batching===!0||W.isBatchedMesh&&bt.batchingColor===!0&&W.colorTexture===null||W.isBatchedMesh&&bt.batchingColor===!1&&W.colorTexture!==null||W.isInstancedMesh&&bt.instancing===!1||!W.isInstancedMesh&&bt.instancing===!0||W.isSkinnedMesh&&bt.skinning===!1||!W.isSkinnedMesh&&bt.skinning===!0||W.isInstancedMesh&&bt.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&bt.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&bt.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&bt.instancingMorph===!1&&W.morphTexture!==null||bt.envMap!==It||J.fog===!0&&bt.fog!==ut||bt.numClippingPlanes!==void 0&&(bt.numClippingPlanes!==at.numPlanes||bt.numIntersection!==at.numIntersection)||bt.vertexAlphas!==Wt||bt.vertexTangents!==qt||bt.morphTargets!==Dt||bt.morphNormals!==he||bt.morphColors!==be||bt.toneMapping!==Ae||bt.morphTargetsCount!==ne)&&(de=!0):(de=!0,bt.__version=J.version);let Rn=bt.currentProgram;de===!0&&(Rn=Ri(J,G,W));let hi=!1,tn=!1,xs=!1,ve=Rn.getUniforms(),an=bt.uniforms;if(Bt.useProgram(Rn.program)&&(hi=!0,tn=!0,xs=!0),J.id!==M&&(M=J.id,tn=!0),hi||_!==R){Bt.buffers.depth.getReversed()?(it.copy(R.projectionMatrix),s0(it),r0(it),ve.setValue(V,"projectionMatrix",it)):ve.setValue(V,"projectionMatrix",R.projectionMatrix),ve.setValue(V,"viewMatrix",R.matrixWorldInverse);let dn=ve.map.cameraPosition;dn!==void 0&&dn.setValue(V,Ot.setFromMatrixPosition(R.matrixWorld)),ee.logarithmicDepthBuffer&&ve.setValue(V,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(J.isMeshPhongMaterial||J.isMeshToonMaterial||J.isMeshLambertMaterial||J.isMeshBasicMaterial||J.isMeshStandardMaterial||J.isShaderMaterial)&&ve.setValue(V,"isOrthographic",R.isOrthographicCamera===!0),_!==R&&(_=R,tn=!0,xs=!0)}if(W.isSkinnedMesh){ve.setOptional(V,W,"bindMatrix"),ve.setOptional(V,W,"bindMatrixInverse");let Fe=W.skeleton;Fe&&(Fe.boneTexture===null&&Fe.computeBoneTexture(),ve.setValue(V,"boneTexture",Fe.boneTexture,D))}W.isBatchedMesh&&(ve.setOptional(V,W,"batchingTexture"),ve.setValue(V,"batchingTexture",W._matricesTexture,D),ve.setOptional(V,W,"batchingIdTexture"),ve.setValue(V,"batchingIdTexture",W._indirectTexture,D),ve.setOptional(V,W,"batchingColorTexture"),W._colorsTexture!==null&&ve.setValue(V,"batchingColorTexture",W._colorsTexture,D));let ui=$.morphAttributes;if((ui.position!==void 0||ui.normal!==void 0||ui.color!==void 0)&&yt.update(W,$,Rn),(tn||bt.receiveShadow!==W.receiveShadow)&&(bt.receiveShadow=W.receiveShadow,ve.setValue(V,"receiveShadow",W.receiveShadow)),J.isMeshGouraudMaterial&&J.envMap!==null&&(an.envMap.value=It,an.flipEnvMap.value=It.isCubeTexture&&It.isRenderTargetTexture===!1?-1:1),J.isMeshStandardMaterial&&J.envMap===null&&G.environment!==null&&(an.envMapIntensity.value=G.environmentIntensity),tn&&(ve.setValue(V,"toneMappingExposure",y.toneMappingExposure),bt.needsLights&&zo(an,xs),ut&&J.fog===!0&&j.refreshFogUniforms(an,ut),j.refreshMaterialUniforms(an,J,B,X,g.state.transmissionRenderTarget[R.id]),fr.upload(V,Xs(bt),an,D)),J.isShaderMaterial&&J.uniformsNeedUpdate===!0&&(fr.upload(V,Xs(bt),an,D),J.uniformsNeedUpdate=!1),J.isSpriteMaterial&&ve.setValue(V,"center",W.center),ve.setValue(V,"modelViewMatrix",W.modelViewMatrix),ve.setValue(V,"normalMatrix",W.normalMatrix),ve.setValue(V,"modelMatrix",W.matrixWorld),J.isShaderMaterial||J.isRawShaderMaterial){let Fe=J.uniformsGroups;for(let dn=0,wn=Fe.length;dn<wn;dn++){let ys=Fe[dn];H.update(ys,Rn),H.bind(ys,Rn)}}return Rn}function zo(R,G){R.ambientLightColor.needsUpdate=G,R.lightProbe.needsUpdate=G,R.directionalLights.needsUpdate=G,R.directionalLightShadows.needsUpdate=G,R.pointLights.needsUpdate=G,R.pointLightShadows.needsUpdate=G,R.spotLights.needsUpdate=G,R.spotLightShadows.needsUpdate=G,R.rectAreaLights.needsUpdate=G,R.hemisphereLights.needsUpdate=G}function Fc(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return S},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return L},this.setRenderTargetTextures=function(R,G,$){zt.get(R.texture).__webglTexture=G,zt.get(R.depthTexture).__webglTexture=$;let J=zt.get(R);J.__hasExternalTextures=!0,J.__autoAllocateDepthBuffer=$===void 0,J.__autoAllocateDepthBuffer||jt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),J.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(R,G){let $=zt.get(R);$.__webglFramebuffer=G,$.__useDefaultFramebuffer=G===void 0},this.setRenderTarget=function(R,G=0,$=0){L=R,S=G,A=$;let J=!0,W=null,ut=!1,Tt=!1;if(R){let It=zt.get(R);if(It.__useDefaultFramebuffer!==void 0)Bt.bindFramebuffer(V.FRAMEBUFFER,null),J=!1;else if(It.__webglFramebuffer===void 0)D.setupRenderTarget(R);else if(It.__hasExternalTextures)D.rebindTextures(R,zt.get(R.texture).__webglTexture,zt.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let Dt=R.depthTexture;if(It.__boundDepthTexture!==Dt){if(Dt!==null&&zt.has(Dt)&&(R.width!==Dt.image.width||R.height!==Dt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");D.setupDepthRenderbuffer(R)}}let Wt=R.texture;(Wt.isData3DTexture||Wt.isDataArrayTexture||Wt.isCompressedArrayTexture)&&(Tt=!0);let qt=zt.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(qt[G])?W=qt[G][$]:W=qt[G],ut=!0):R.samples>0&&D.useMultisampledRTT(R)===!1?W=zt.get(R).__webglMultisampledFramebuffer:Array.isArray(qt)?W=qt[$]:W=qt,w.copy(R.viewport),I.copy(R.scissor),P=R.scissorTest}else w.copy(gt).multiplyScalar(B).floor(),I.copy(At).multiplyScalar(B).floor(),P=Ft;if(Bt.bindFramebuffer(V.FRAMEBUFFER,W)&&J&&Bt.drawBuffers(R,W),Bt.viewport(w),Bt.scissor(I),Bt.setScissorTest(P),ut){let It=zt.get(R.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_CUBE_MAP_POSITIVE_X+G,It.__webglTexture,$)}else if(Tt){let It=zt.get(R.texture),Wt=G||0;V.framebufferTextureLayer(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,It.__webglTexture,$||0,Wt)}M=-1},this.readRenderTargetPixels=function(R,G,$,J,W,ut,Tt){if(!(R&&R.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Lt=zt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Tt!==void 0&&(Lt=Lt[Tt]),Lt){Bt.bindFramebuffer(V.FRAMEBUFFER,Lt);try{let It=R.texture,Wt=It.format,qt=It.type;if(!ee.textureFormatReadable(Wt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ee.textureTypeReadable(qt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}G>=0&&G<=R.width-J&&$>=0&&$<=R.height-W&&V.readPixels(G,$,J,W,Ht.convert(Wt),Ht.convert(qt),ut)}finally{let It=L!==null?zt.get(L).__webglFramebuffer:null;Bt.bindFramebuffer(V.FRAMEBUFFER,It)}}},this.readRenderTargetPixelsAsync=async function(R,G,$,J,W,ut,Tt){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Lt=zt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Tt!==void 0&&(Lt=Lt[Tt]),Lt){let It=R.texture,Wt=It.format,qt=It.type;if(!ee.textureFormatReadable(Wt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ee.textureTypeReadable(qt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(G>=0&&G<=R.width-J&&$>=0&&$<=R.height-W){Bt.bindFramebuffer(V.FRAMEBUFFER,Lt);let Dt=V.createBuffer();V.bindBuffer(V.PIXEL_PACK_BUFFER,Dt),V.bufferData(V.PIXEL_PACK_BUFFER,ut.byteLength,V.STREAM_READ),V.readPixels(G,$,J,W,Ht.convert(Wt),Ht.convert(qt),0);let he=L!==null?zt.get(L).__webglFramebuffer:null;Bt.bindFramebuffer(V.FRAMEBUFFER,he);let be=V.fenceSync(V.SYNC_GPU_COMMANDS_COMPLETE,0);return V.flush(),await i0(V,be,4),V.bindBuffer(V.PIXEL_PACK_BUFFER,Dt),V.getBufferSubData(V.PIXEL_PACK_BUFFER,0,ut),V.deleteBuffer(Dt),V.deleteSync(be),ut}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(R,G=null,$=0){R.isTexture!==!0&&(no("WebGLRenderer: copyFramebufferToTexture function signature has changed."),G=arguments[0]||null,R=arguments[1]);let J=Math.pow(2,-$),W=Math.floor(R.image.width*J),ut=Math.floor(R.image.height*J),Tt=G!==null?G.x:0,Lt=G!==null?G.y:0;D.setTexture2D(R,0),V.copyTexSubImage2D(V.TEXTURE_2D,$,0,0,Tt,Lt,W,ut),Bt.unbindTexture()},this.copyTextureToTexture=function(R,G,$=null,J=null,W=0){R.isTexture!==!0&&(no("WebGLRenderer: copyTextureToTexture function signature has changed."),J=arguments[0]||null,R=arguments[1],G=arguments[2],W=arguments[3]||0,$=null);let ut,Tt,Lt,It,Wt,qt,Dt,he,be,Ae=R.isCompressedTexture?R.mipmaps[W]:R.image;$!==null?(ut=$.max.x-$.min.x,Tt=$.max.y-$.min.y,Lt=$.isBox3?$.max.z-$.min.z:1,It=$.min.x,Wt=$.min.y,qt=$.isBox3?$.min.z:0):(ut=Ae.width,Tt=Ae.height,Lt=Ae.depth||1,It=0,Wt=0,qt=0),J!==null?(Dt=J.x,he=J.y,be=J.z):(Dt=0,he=0,be=0);let je=Ht.convert(G.format),ne=Ht.convert(G.type),bt;G.isData3DTexture?(D.setTexture3D(G,0),bt=V.TEXTURE_3D):G.isDataArrayTexture||G.isCompressedArrayTexture?(D.setTexture2DArray(G,0),bt=V.TEXTURE_2D_ARRAY):(D.setTexture2D(G,0),bt=V.TEXTURE_2D),V.pixelStorei(V.UNPACK_FLIP_Y_WEBGL,G.flipY),V.pixelStorei(V.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),V.pixelStorei(V.UNPACK_ALIGNMENT,G.unpackAlignment);let Qn=V.getParameter(V.UNPACK_ROW_LENGTH),de=V.getParameter(V.UNPACK_IMAGE_HEIGHT),Rn=V.getParameter(V.UNPACK_SKIP_PIXELS),hi=V.getParameter(V.UNPACK_SKIP_ROWS),tn=V.getParameter(V.UNPACK_SKIP_IMAGES);V.pixelStorei(V.UNPACK_ROW_LENGTH,Ae.width),V.pixelStorei(V.UNPACK_IMAGE_HEIGHT,Ae.height),V.pixelStorei(V.UNPACK_SKIP_PIXELS,It),V.pixelStorei(V.UNPACK_SKIP_ROWS,Wt),V.pixelStorei(V.UNPACK_SKIP_IMAGES,qt);let xs=R.isDataArrayTexture||R.isData3DTexture,ve=G.isDataArrayTexture||G.isData3DTexture;if(R.isRenderTargetTexture||R.isDepthTexture){let an=zt.get(R),ui=zt.get(G),Fe=zt.get(an.__renderTarget),dn=zt.get(ui.__renderTarget);Bt.bindFramebuffer(V.READ_FRAMEBUFFER,Fe.__webglFramebuffer),Bt.bindFramebuffer(V.DRAW_FRAMEBUFFER,dn.__webglFramebuffer);for(let wn=0;wn<Lt;wn++)xs&&V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,zt.get(R).__webglTexture,W,qt+wn),R.isDepthTexture?(ve&&V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,zt.get(G).__webglTexture,W,be+wn),V.blitFramebuffer(It,Wt,ut,Tt,Dt,he,ut,Tt,V.DEPTH_BUFFER_BIT,V.NEAREST)):ve?V.copyTexSubImage3D(bt,W,Dt,he,be+wn,It,Wt,ut,Tt):V.copyTexSubImage2D(bt,W,Dt,he,be+wn,It,Wt,ut,Tt);Bt.bindFramebuffer(V.READ_FRAMEBUFFER,null),Bt.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else ve?R.isDataTexture||R.isData3DTexture?V.texSubImage3D(bt,W,Dt,he,be,ut,Tt,Lt,je,ne,Ae.data):G.isCompressedArrayTexture?V.compressedTexSubImage3D(bt,W,Dt,he,be,ut,Tt,Lt,je,Ae.data):V.texSubImage3D(bt,W,Dt,he,be,ut,Tt,Lt,je,ne,Ae):R.isDataTexture?V.texSubImage2D(V.TEXTURE_2D,W,Dt,he,ut,Tt,je,ne,Ae.data):R.isCompressedTexture?V.compressedTexSubImage2D(V.TEXTURE_2D,W,Dt,he,Ae.width,Ae.height,je,Ae.data):V.texSubImage2D(V.TEXTURE_2D,W,Dt,he,ut,Tt,je,ne,Ae);V.pixelStorei(V.UNPACK_ROW_LENGTH,Qn),V.pixelStorei(V.UNPACK_IMAGE_HEIGHT,de),V.pixelStorei(V.UNPACK_SKIP_PIXELS,Rn),V.pixelStorei(V.UNPACK_SKIP_ROWS,hi),V.pixelStorei(V.UNPACK_SKIP_IMAGES,tn),W===0&&G.generateMipmaps&&V.generateMipmap(bt),Bt.unbindTexture()},this.copyTextureToTexture3D=function(R,G,$=null,J=null,W=0){return R.isTexture!==!0&&(no("WebGLRenderer: copyTextureToTexture3D function signature has changed."),$=arguments[0]||null,J=arguments[1]||null,R=arguments[2],G=arguments[3],W=arguments[4]||0),no('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(R,G,$,J,W)},this.initRenderTarget=function(R){zt.get(R).__webglFramebuffer===void 0&&D.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?D.setTextureCube(R,0):R.isData3DTexture?D.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?D.setTexture2DArray(R,0):D.setTexture2D(R,0),Bt.unbindTexture()},this.resetState=function(){S=0,A=0,L=null,Bt.reset(),le.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return zi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=ge._getDrawingBufferColorSpace(t),e.unpackColorSpace=ge._getUnpackColorSpace()}};var br=class extends Wn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Tn,this.environmentIntensity=1,this.environmentRotation=new Tn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},Dn=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=ih,this.updateRanges=[],this.version=0,this.uuid=rs()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=rs()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=rs()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},pn=new N,An=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)pn.fromBufferAttribute(this,e),pn.applyMatrix4(t),this.setXYZ(e,pn.x,pn.y,pn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)pn.fromBufferAttribute(this,e),pn.applyNormalMatrix(t),this.setXYZ(e,pn.x,pn.y,pn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)pn.fromBufferAttribute(this,e),pn.transformDirection(t),this.setXYZ(e,pn.x,pn.y,pn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=di(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Pe(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=Pe(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=Pe(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=Pe(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=Pe(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=di(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=di(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=di(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=di(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=Pe(e,this.array),n=Pe(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=Pe(e,this.array),n=Pe(n,this.array),s=Pe(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=Pe(e,this.array),n=Pe(n,this.array),s=Pe(s,this.array),r=Pe(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new kt(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};var _h=class extends vn{constructor(t=null,e=1,n=1,s,r,a,o,c,h=fn,f=fn,u,l){super(null,a,o,c,h,f,s,r,u,l),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ia=class extends kt{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},ar=new re,Hf=new re,oa=[],Wf=new si,jx=new re,to=new Ee,eo=new vi,La=class extends Ee{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Ia(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,jx)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new si),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ar),Wf.copy(t.boundingBox).applyMatrix4(ar),this.boundingBox.union(Wf)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new vi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ar),eo.copy(t.boundingSphere).applyMatrix4(ar),this.boundingSphere.union(eo)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(to.geometry=this.geometry,to.material=this.material,to.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),eo.copy(this.boundingSphere),eo.applyMatrix4(n),t.ray.intersectsSphere(eo)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ar),Hf.multiplyMatrices(n,ar),to.matrixWorld=Hf,to.raycast(t,oa);for(let a=0,o=oa.length;a<o;a++){let c=oa[a];c.instanceId=r,c.object=this,e.push(c)}oa.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Ia(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new _h(new Float32Array(s*this.count),s,this.count,qh,mi));let r=this.morphTexture.source.data.data,a=0;for(let h=0;h<n.length;h++)a+=n[h];let o=this.geometry.morphTargetsRelative?1:1-a,c=s*t;r[c]=o,r.set(n,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var bh=class extends Ls{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new ye(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},qf=new re,Mh=new Ma,aa=new vi,ca=new N,mo=class extends Wn{constructor(t=new se,e=new bh){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),aa.copy(n.boundingSphere),aa.applyMatrix4(s),aa.radius+=r,t.ray.intersectsSphere(aa)===!1)return;qf.copy(s).invert(),Mh.copy(t.ray).applyMatrix4(qf);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,h=n.index,u=n.attributes.position;if(h!==null){let l=Math.max(0,a.start),d=Math.min(h.count,a.start+a.count);for(let v=l,x=d;v<x;v++){let p=h.getX(v);ca.fromBufferAttribute(u,p),Xf(ca,p,c,s,t,e,this)}}else{let l=Math.max(0,a.start),d=Math.min(u.count,a.start+a.count);for(let v=l,x=d;v<x;v++)ca.fromBufferAttribute(u,v),Xf(ca,v,c,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Xf(i,t,e,n,s,r,a){let o=Mh.distanceSqToPoint(i);if(o<e){let c=new N;Mh.closestPointToPoint(i,c),c.applyMatrix4(n);let h=s.ray.origin.distanceTo(c);if(h<s.near||h>s.far)return;r.push({distance:h,distanceToRay:Math.sqrt(o),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var qn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,c=r-1,h;for(;o<=c;)if(s=Math.floor(o+(c-o)/2),h=n[s]-a,h<0)o=s+1;else if(h>0)c=s-1;else{c=s;break}if(s=c,n[s]===a)return s/(r-1);let f=n[s],l=n[s+1]-f,d=(a-f)/l;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),c=e||(a.isVector2?new Ct:new N);return c.copy(o).sub(a).normalize(),c}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){let n=new N,s=[],r=[],a=[],o=new N,c=new re;for(let d=0;d<=t;d++){let v=d/t;s[d]=this.getTangentAt(v,new N)}r[0]=new N,a[0]=new N;let h=Number.MAX_VALUE,f=Math.abs(s[0].x),u=Math.abs(s[0].y),l=Math.abs(s[0].z);f<=h&&(h=f,n.set(1,0,0)),u<=h&&(h=u,n.set(0,1,0)),l<=h&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(s[d-1],s[d]),o.length()>Number.EPSILON){o.normalize();let v=Math.acos(en(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(o,v))}a[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(en(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(d=-d);for(let v=1;v<=t;v++)r[v].applyMatrix4(c.makeRotationAxis(s[v],d*v)),a[v].crossVectors(s[v],r[v])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},go=class extends qn{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(t,e=new Ct){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(o),h=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let f=Math.cos(this.aRotation),u=Math.sin(this.aRotation),l=c-this.aX,d=h-this.aY;c=l*f-d*u+this.aX,h=l*u+d*f+this.aY}return n.set(c,h)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},wh=class extends go{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Kh(){let i=0,t=0,e=0,n=0;function s(r,a,o,c){i=r,t=o,e=-3*r+3*a-2*o-c,n=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,h){s(a,o,h*(o-r),h*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,h,f,u){let l=(a-r)/h-(o-r)/(h+f)+(o-a)/f,d=(o-a)/f-(c-a)/(f+u)+(c-o)/u;l*=f,d*=f,s(a,o,l,d)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}var la=new N,vl=new Kh,xl=new Kh,yl=new Kh,Sh=class extends qn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new N){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let h,f;this.closed||o>0?h=s[(o-1)%r]:(la.subVectors(s[0],s[1]).add(s[0]),h=la);let u=s[o%r],l=s[(o+1)%r];if(this.closed||o+2<r?f=s[(o+2)%r]:(la.subVectors(s[r-1],s[r-2]).add(s[r-1]),f=la),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,v=Math.pow(h.distanceToSquared(u),d),x=Math.pow(u.distanceToSquared(l),d),p=Math.pow(l.distanceToSquared(f),d);x<1e-4&&(x=1),v<1e-4&&(v=x),p<1e-4&&(p=x),vl.initNonuniformCatmullRom(h.x,u.x,l.x,f.x,v,x,p),xl.initNonuniformCatmullRom(h.y,u.y,l.y,f.y,v,x,p),yl.initNonuniformCatmullRom(h.z,u.z,l.z,f.z,v,x,p)}else this.curveType==="catmullrom"&&(vl.initCatmullRom(h.x,u.x,l.x,f.x,this.tension),xl.initCatmullRom(h.y,u.y,l.y,f.y,this.tension),yl.initCatmullRom(h.z,u.z,l.z,f.z,this.tension));return n.set(vl.calc(c),xl.calc(c),yl.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new N().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Yf(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,o=i*i,c=i*o;return(2*e-2*n+r+a)*c+(-3*e+3*n-2*r-a)*o+r*i+e}function ty(i,t){let e=1-i;return e*e*t}function ey(i,t){return 2*(1-i)*i*t}function ny(i,t){return i*i*t}function ro(i,t,e,n){return ty(i,t)+ey(i,e)+ny(i,n)}function iy(i,t){let e=1-i;return e*e*e*t}function sy(i,t){let e=1-i;return 3*e*e*i*t}function ry(i,t){return 3*(1-i)*i*i*t}function oy(i,t){return i*i*i*t}function oo(i,t,e,n,s){return iy(i,t)+sy(i,e)+ry(i,n)+oy(i,s)}var Da=class extends qn{constructor(t=new Ct,e=new Ct,n=new Ct,s=new Ct){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new Ct){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(oo(t,s.x,r.x,a.x,o.x),oo(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Th=class extends qn{constructor(t=new N,e=new N,n=new N,s=new N){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new N){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(oo(t,s.x,r.x,a.x,o.x),oo(t,s.y,r.y,a.y,o.y),oo(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ua=class extends qn{constructor(t=new Ct,e=new Ct){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Ct){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Ct){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ah=class extends qn{constructor(t=new N,e=new N){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new N){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new N){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Na=class extends qn{constructor(t=new Ct,e=new Ct,n=new Ct){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Ct){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(ro(t,s.x,r.x,a.x),ro(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Eh=class extends qn{constructor(t=new N,e=new N,n=new N){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new N){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(ro(t,s.x,r.x,a.x),ro(t,s.y,r.y,a.y),ro(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},za=class extends qn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Ct){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,c=s[a===0?a:a-1],h=s[a],f=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return n.set(Yf(o,c.x,h.x,f.x,u.x),Yf(o,c.y,h.y,f.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new Ct().fromArray(s))}return this}},Zf=Object.freeze({__proto__:null,ArcCurve:wh,CatmullRomCurve3:Sh,CubicBezierCurve:Da,CubicBezierCurve3:Th,EllipseCurve:go,LineCurve:Ua,LineCurve3:Ah,QuadraticBezierCurve:Na,QuadraticBezierCurve3:Eh,SplineCurve:za}),Rh=class extends qn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Zf[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],c=o.getLength(),h=c===0?0:1-a/c;return o.getPointAt(h,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,c=a.getPoints(o);for(let h=0;h<c.length;h++){let f=c[h];n&&n.equals(f)||(e.push(f),n=f)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Zf[s.type]().fromJSON(s))}return this}},vo=class extends Rh{constructor(t){super(),this.type="Path",this.currentPoint=new Ct,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Ua(this.currentPoint.clone(),new Ct(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new Na(this.currentPoint.clone(),new Ct(t,e),new Ct(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){let o=new Da(this.currentPoint.clone(),new Ct(t,e),new Ct(n,s),new Ct(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new za(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){let o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+o,e+c,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,c){let h=this.currentPoint.x,f=this.currentPoint.y;return this.absellipse(t+h,e+f,n,s,r,a,o,c),this}absellipse(t,e,n,s,r,a,o,c){let h=new go(t,e,n,s,r,a,o,c);if(this.curves.length>0){let u=h.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(h);let f=h.getPoint(1);return this.currentPoint.copy(f),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Mr=class i extends se{constructor(t=[new Ct(0,-.5),new Ct(.5,0),new Ct(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=en(s,0,Math.PI*2);let r=[],a=[],o=[],c=[],h=[],f=1/e,u=new N,l=new Ct,d=new N,v=new N,x=new N,p=0,g=0;for(let T=0;T<=t.length-1;T++)switch(T){case 0:p=t[T+1].x-t[T].x,g=t[T+1].y-t[T].y,d.x=g*1,d.y=-p,d.z=g*0,x.copy(d),d.normalize(),c.push(d.x,d.y,d.z);break;case t.length-1:c.push(x.x,x.y,x.z);break;default:p=t[T+1].x-t[T].x,g=t[T+1].y-t[T].y,d.x=g*1,d.y=-p,d.z=g*0,v.copy(d),d.x+=x.x,d.y+=x.y,d.z+=x.z,d.normalize(),c.push(d.x,d.y,d.z),x.copy(v)}for(let T=0;T<=e;T++){let b=n+T*f*s,y=Math.sin(b),C=Math.cos(b);for(let S=0;S<=t.length-1;S++){u.x=t[S].x*y,u.y=t[S].y,u.z=t[S].x*C,a.push(u.x,u.y,u.z),l.x=T/e,l.y=S/(t.length-1),o.push(l.x,l.y);let A=c[3*S+0]*y,L=c[3*S+1],M=c[3*S+0]*C;h.push(A,L,M)}}for(let T=0;T<e;T++)for(let b=0;b<t.length-1;b++){let y=b+T*t.length,C=y,S=y+t.length,A=y+t.length+1,L=y+1;r.push(C,S,L),r.push(A,L,S)}this.setIndex(r),this.setAttribute("position",new ce(a,3)),this.setAttribute("uv",new ce(o,2)),this.setAttribute("normal",new ce(h,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}},Fa=class i extends Mr{constructor(t=1,e=1,n=4,s=8){let r=new vo;r.absarc(0,-e/2,t,Math.PI*1.5,0),r.absarc(0,e/2,t,0,Math.PI*.5),super(r.getPoints(n),s),this.type="CapsuleGeometry",this.parameters={radius:t,length:e,capSegments:n,radialSegments:s}}static fromJSON(t){return new i(t.radius,t.length,t.capSegments,t.radialSegments)}};var xi=class i extends se{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};let h=this;s=Math.floor(s),r=Math.floor(r);let f=[],u=[],l=[],d=[],v=0,x=[],p=n/2,g=0;T(),a===!1&&(t>0&&b(!0),e>0&&b(!1)),this.setIndex(f),this.setAttribute("position",new ce(u,3)),this.setAttribute("normal",new ce(l,3)),this.setAttribute("uv",new ce(d,2));function T(){let y=new N,C=new N,S=0,A=(e-t)/n;for(let L=0;L<=r;L++){let M=[],_=L/r,w=_*(e-t)+t;for(let I=0;I<=s;I++){let P=I/s,F=P*c+o,O=Math.sin(F),U=Math.cos(F);C.x=w*O,C.y=-_*n+p,C.z=w*U,u.push(C.x,C.y,C.z),y.set(O,A,U).normalize(),l.push(y.x,y.y,y.z),d.push(P,1-_),M.push(v++)}x.push(M)}for(let L=0;L<s;L++)for(let M=0;M<r;M++){let _=x[M][L],w=x[M+1][L],I=x[M+1][L+1],P=x[M][L+1];(t>0||M!==0)&&(f.push(_,w,P),S+=3),(e>0||M!==r-1)&&(f.push(w,I,P),S+=3)}h.addGroup(g,S,0),g+=S}function b(y){let C=v,S=new Ct,A=new N,L=0,M=y===!0?t:e,_=y===!0?1:-1;for(let I=1;I<=s;I++)u.push(0,p*_,0),l.push(0,_,0),d.push(.5,.5),v++;let w=v;for(let I=0;I<=s;I++){let F=I/s*c+o,O=Math.cos(F),U=Math.sin(F);A.x=M*U,A.y=p*_,A.z=M*O,u.push(A.x,A.y,A.z),l.push(0,_,0),S.x=O*.5+.5,S.y=U*.5*_+.5,d.push(S.x,S.y),v++}for(let I=0;I<s;I++){let P=C+I,F=w+I;y===!0?f.push(F,F+1,P):f.push(F+1,F,P),L+=3}h.addGroup(g,L,y===!0?1:2),g+=L}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Oa=class i extends xi{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Us=class i extends se{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(a+o,Math.PI),h=0,f=[],u=new N,l=new N,d=[],v=[],x=[],p=[];for(let g=0;g<=n;g++){let T=[],b=g/n,y=0;g===0&&a===0?y=.5/e:g===n&&c===Math.PI&&(y=-.5/e);for(let C=0;C<=e;C++){let S=C/e;u.x=-t*Math.cos(s+S*r)*Math.sin(a+b*o),u.y=t*Math.cos(a+b*o),u.z=t*Math.sin(s+S*r)*Math.sin(a+b*o),v.push(u.x,u.y,u.z),l.copy(u).normalize(),x.push(l.x,l.y,l.z),p.push(S+y,1-b),T.push(h++)}f.push(T)}for(let g=0;g<n;g++)for(let T=0;T<e;T++){let b=f[g][T+1],y=f[g][T],C=f[g+1][T],S=f[g+1][T+1];(g!==0||a>0)&&d.push(b,y,S),(g!==n-1||c<Math.PI)&&d.push(y,C,S)}this.setIndex(d),this.setAttribute("position",new ce(v,3)),this.setAttribute("normal",new ce(x,3)),this.setAttribute("uv",new ce(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Ba=class extends ri{static get type(){return"RawShaderMaterial"}constructor(t){super(t),this.isRawShaderMaterial=!0}};function ha(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function ay(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var wr=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Ch=class extends wr{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Zu,endingEnd:Zu}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case $u:r=t,o=2*e-n;break;case Ku:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case $u:a=t,c=2*n-e;break;case Ku:a=1,c=n+s[1]-s[0];break;default:a=t-1,c=e}let h=(n-e)*.5,f=this.valueSize;this._weightPrev=h/(e-o),this._weightNext=h/(c-n),this._offsetPrev=r*f,this._offsetNext=a*f}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,h=c-o,f=this._offsetPrev,u=this._offsetNext,l=this._weightPrev,d=this._weightNext,v=(n-e)/(s-e),x=v*v,p=x*v,g=-l*p+2*l*x-l*v,T=(1+l)*p+(-1.5-2*l)*x+(-.5+l)*v+1,b=(-1-d)*p+(1.5+d)*x+.5*v,y=d*p-d*x;for(let C=0;C!==o;++C)r[C]=g*a[f+C]+T*a[h+C]+b*a[c+C]+y*a[u+C];return r}},Ph=class extends wr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,h=c-o,f=(n-e)/(s-e),u=1-f;for(let l=0;l!==o;++l)r[l]=a[h+l]*u+a[c+l]*f;return r}},Ih=class extends wr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},oi=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=ha(e,this.TimeBufferType),this.values=ha(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:ha(t.times,Array),values:ha(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Ih(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Ph(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Ch(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case ga:e=this.InterpolantFactoryMethodDiscrete;break;case nh:e=this.InterpolantFactoryMethodLinear;break;case Gc:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ga;case this.InterpolantFactoryMethodLinear:return nh;case this.InterpolantFactoryMethodSmooth:return Gc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,c),t=!1;break}if(a!==null&&a>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,c,a),t=!1;break}a=c}if(s!==void 0&&ay(s))for(let o=0,c=s.length;o!==c;++o){let h=s[o];if(isNaN(h)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,h),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Gc,r=t.length-1,a=1;for(let o=1;o<r;++o){let c=!1,h=t[o],f=t[o+1];if(h!==f&&(o!==1||h!==t[0]))if(s)c=!0;else{let u=o*n,l=u-n,d=u+n;for(let v=0;v!==n;++v){let x=e[u+v];if(x!==e[l+v]||x!==e[d+v]){c=!0;break}}}if(c){if(o!==a){t[a]=t[o];let u=o*n,l=a*n;for(let d=0;d!==n;++d)e[l+d]=e[u+d]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,c=a*n,h=0;h!==n;++h)e[c+h]=e[o+h];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};oi.prototype.TimeBufferType=Float32Array;oi.prototype.ValueBufferType=Float32Array;oi.prototype.DefaultInterpolation=nh;var Ns=class extends oi{constructor(t,e,n){super(t,e,n)}};Ns.prototype.ValueTypeName="bool";Ns.prototype.ValueBufferType=Array;Ns.prototype.DefaultInterpolation=ga;Ns.prototype.InterpolantFactoryMethodLinear=void 0;Ns.prototype.InterpolantFactoryMethodSmooth=void 0;var Lh=class extends oi{};Lh.prototype.ValueTypeName="color";var Dh=class extends oi{};Dh.prototype.ValueTypeName="number";var Uh=class extends wr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-e)/(s-e),h=t*o;for(let f=h+o;h!==f;h+=4)we.slerpFlat(r,0,a,h-o,a,h,c);return r}},ka=class extends oi{InterpolantFactoryMethodLinear(t){return new Uh(this.times,this.values,this.getValueSize(),t)}};ka.prototype.ValueTypeName="quaternion";ka.prototype.InterpolantFactoryMethodSmooth=void 0;var zs=class extends oi{constructor(t,e,n){super(t,e,n)}};zs.prototype.ValueTypeName="string";zs.prototype.ValueBufferType=Array;zs.prototype.DefaultInterpolation=ga;zs.prototype.InterpolantFactoryMethodLinear=void 0;zs.prototype.InterpolantFactoryMethodSmooth=void 0;var Nh=class extends oi{};Nh.prototype.ValueTypeName="vector";var zh=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,c,h=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(f){o++,r===!1&&s.onStart!==void 0&&s.onStart(f,a,o),r=!0},this.itemEnd=function(f){a++,s.onProgress!==void 0&&s.onProgress(f,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(f){s.onError!==void 0&&s.onError(f)},this.resolveURL=function(f){return c?c(f):f},this.setURLModifier=function(f){return c=f,this},this.addHandler=function(f,u){return h.push(f,u),this},this.removeHandler=function(f){let u=h.indexOf(f);return u!==-1&&h.splice(u,2),this},this.getHandler=function(f){for(let u=0,l=h.length;u<l;u+=2){let d=h[u],v=h[u+1];if(d.global&&(d.lastIndex=0),d.test(f))return v}return null}}},cy=new zh,Fh=class{constructor(t){this.manager=t!==void 0?t:cy,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};Fh.DEFAULT_MATERIAL_NAME="__DEFAULT";var Jh="\\[\\]\\.:\\/",ly=new RegExp("["+Jh+"]","g"),Qh="[^"+Jh+"]",hy="[^"+Jh.replace("\\.","")+"]",uy=/((?:WC+[\/:])*)/.source.replace("WC",Qh),fy=/(WCOD+)?/.source.replace("WCOD",hy),dy=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Qh),py=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Qh),my=new RegExp("^"+uy+fy+dy+py+"$"),gy=["material","materials","bones","map"],Oh=class{constructor(t,e,n){let s=n||De.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},De=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(ly,"")}static parseTrackName(t){let e=my.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);gy.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let c=n(o.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let h=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let f=0;f<t.length;f++)if(t[f].name===h){h=f;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(h!==void 0){if(t[h]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[h]}}let a=t[s];if(a===void 0){let h=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+h+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};De.Composite=Oh;De.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};De.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};De.prototype.GetterByBindingType=[De.prototype._getValue_direct,De.prototype._getValue_array,De.prototype._getValue_arrayElement,De.prototype._getValue_toArray];De.prototype.SetterByBindingTypeAndVersioning=[[De.prototype._setValue_direct,De.prototype._setValue_direct_setNeedsUpdate,De.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[De.prototype._setValue_array,De.prototype._setValue_array_setNeedsUpdate,De.prototype._setValue_array_setMatrixWorldNeedsUpdate],[De.prototype._setValue_arrayElement,De.prototype._setValue_arrayElement_setNeedsUpdate,De.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[De.prototype._setValue_fromArray,De.prototype._setValue_fromArray_setNeedsUpdate,De.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var z2=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Bh}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Bh);var yi=`precision highp float; precision highp int; precision highp sampler2DArray; precision highp sampler3D; precision highp sampler2DShadow;
#define PI 3.14159265
float h11(float p){ p=fract(p*.1031); p*=p+33.33; p*=p+p; return fract(p); }
float h21(vec2 p){ vec3 q=fract(vec3(p.xyx)*.1031); q+=dot(q,q.yzx+33.33); return fract((q.x+q.y)*q.z); }
vec2 h22(vec2 p){ vec3 q=fract(vec3(p.xyx)*vec3(.1031,.1030,.0973)); q+=dot(q,q.yzx+33.33); return fract((q.xx+q.yz)*q.zy); }
float vn(vec2 p,float per){ vec2 i=floor(p),f=fract(p),u=f*f*(3.-2.*f); return mix(mix(h21(mod(i,per)),h21(mod(i+vec2(1.,0.),per)),u.x),mix(h21(mod(i+vec2(0.,1.),per)),h21(mod(i+vec2(1.,1.),per)),u.x),u.y); }
float fb(vec2 p,float per,int n){ float a=.5,s=0.; for(int i=0;i<n;i++){ s+=a*vn(p,per); p*=2.; per*=2.; a*=.5; } return s; }
vec2 eq(vec3 d){ return vec2(atan(d.x,-d.z)/(2.*PI)+.5,acos(clamp(d.y,-1.,1.))/PI); }
`,md="in vec3 position; void main(){ gl_Position=vec4(position.xy,0.,1.); }",gd=`vec3 vor(vec2 p,float per){ vec2 i=floor(p),f=fract(p); float d1=9.,d2=9.,id=0.; for(int y=-1;y<=1;y++) for(int x=-1;x<=1;x++){ vec2 g=vec2(x,y),c=mod(i+g,per),r=g+h22(c+7.3)-f; float d=dot(r,r); if(d<d1){ d2=d1; d1=d; id=h21(c+3.1); } else if(d<d2) d2=d; } return vec3(sqrt(d1),sqrt(d2),id); }
vec4 blocks(vec2 p,vec2 s,float cols,float rows,float seed){ float row=floor(p.y/s.y),rr=mod(row,rows),x=p.x/s.x+.5*mod(rr,2.),k=floor(x); vec2 q=vec2(fract(x)*s.x,fract(p.y/s.y)*s.y); float e=min(min(q.x,s.x-q.x),min(q.y,s.y-q.y)); return vec4(e,h21(vec2(rr,mod(k,cols))+seed),q); }
`,vd=[2,1.88,4,3.44,3.1,3,4.08,5.12,4,4,2.4,.68,1.44,40,2,4],vy=["a=.82+.36*fb(p*8.,16.,4); h=vn(p*40.,80.)*.001;","vec4 b=blocks(p,vec2(.235,.0783),8.,24.,2.); float j=smoothstep(.003,.008,b.x); a=mix(1.5,.72+.56*b.y,j)*(.85+.3*vn(p*60.,112.8)); h=j*.006+(b.y-.5)*.002;","a=.86+.28*fb(p*1.5,6.,5); a*=mix(1.,.72,smoothstep(.60,.66,fb(p*2.+3.,8.,5))*.6); h=fb(p*12.,48.,4)*.004;","vec4 b=blocks(p,vec2(.86,.43),4.,8.,5.); float j=smoothstep(.002,.011,b.x); a=mix(.52,.82+.32*b.y,j)*(.8+.4*fb(p*8.,27.52,4)); h=j*.008;","float e=abs(fract(p.y/1.55)-.5)*1.55; float e2=abs(fract(p.x/1.55)-.5)*1.55; float j=smoothstep(.772,.764,max(e,e2)); a=mix(.6,1.,j)*(.82+.36*fb(p*4.,12.4,5)); h=j*.006;","a=.74+.5*fb(vec2(p.x*4.,p.y*2.),12.,5); h=fb(p*20.,60.,3)*.003;","vec4 b=blocks(p,vec2(1.02,.408),4.,10.,7.); float j=smoothstep(0.,.006,b.x); a=mix(.62,.84+.28*b.y,j)*(.78+.44*fb(p*7.,28.56,4)); h=j*.005;","vec4 b=blocks(p,vec2(1.28,.64),4.,8.,9.); float j=smoothstep(.004,.030,b.x); a=mix(.24,.84+.28*b.y,j)*(.78+.44*fb(p*7.,35.84,4)); h=j*.030;","float row=floor(p.y/.5),n=h11(row*3.7+1.)>.5?5.:4.,L=4./n,x=p.x+h11(row*9.1+2.)*L,k=floor(x/L); vec2 q=vec2(x-k*L,p.y-row*.5); float e=min(min(q.x,L-q.x),min(q.y,.5-q.y))-(vn(p*30.,120.)-.5)*.006, id=h21(vec2(row,mod(k,n))+4.),j=smoothstep(0.,.010,e-.002); vec3 g=vor(p*90.,360.); a=.80+.42*g.z; a*=mix(.78,1.12,h11(id*31.))*(.78+.44*fb(p*3.,12.,5)); vec3 v=vor(p*2.75,11.); float gm=smoothstep(.040,.030,v.x)*step(.4,v.z); a=mix(a,.28+.6*step(.86,v.z),gm*.8); a=mix(.16,a*mix(.72,1.,smoothstep(0.,.03,e)),j); h=(j-1.)*.007+(id-.5)*.002+(vn(p*60.,240.)-.5)*.0016+(vn(p*7.,28.)-.5)*.002;","vec3 g=vor(p*70.,280.); float s=1.-smoothstep(.2,.6,g.x); a=.62+1.0*s*g.z*g.z+.3*vn(p*110.,440.); a*=.72+.6*fb(p*2.,8.,5); float ck=smoothstep(.006,.002,abs(fb(p*1.5+2.,6.,5)-.47))*smoothstep(.45,.6,vn(p,4.)); a*=1.-.7*ck; h=s*.004*g.z+(fb(p*8.,32.,4)-.5)*.004;","vec4 b=blocks(p,vec2(.3,.1333),8.,18.,3.); a=.7+.6*b.y; a*=smoothstep(0.,.006,b.x)*.5+.5; h=b.w*.05;","float s=fract(p.y/.085); a=(.62+.38*smoothstep(0.,.35,s)*smoothstep(1.,.75,s))*1.05; h=sin(s*PI)*.012;","a=1.;h=0.;","","float n1=vn(p*26.,52.),n2=vn(p*41.,82.); a=.4+1.5*n1*n2+.5*smoothstep(.62,.72,n1); h=n1*.04;","a=.94+.10*fb(p*2.,8.,5); h=fb(p*2.,8.,4)*.05+fb(p*14.,56.,3)*.006;"],xd=i=>yi+gd+`out vec4 o; const float M=${vd[i].toFixed(3)}; `+(i===13?"void main(){ vec2 p=gl_FragCoord.xy/512.; o=vec4(fb(p*8.+3.,8.,6),fb(p*16.+9.,16.,6),fb(p*32.+5.,32.,5),fb(p*8.+40.,8.,6)); }":`
void at(vec2 p,out float a,out float h){ a=1.;h=0.; ${vy[i]} }
void main(){ vec2 p=gl_FragCoord.xy/512.*M; float a,h,a1,hx,hy; at(p,a,h); float e=M/512.; at(p+vec2(e,0.),a1,hx); at(p+vec2(0.,e),a1,hy); o=vec4(clamp(a*.5,0.,1.),clamp(vec2(h-hx,h-hy)/e*.7,-1.,1.)*.5+.5,clamp(h*60.+.5,0.,1.)); }`),yd=yi+`uniform vec3 S; uniform float night,mood; out vec4 o;
vec3 sky(vec3 d){ float y=max(d.y,0.),mu=max(dot(d,S),0.); vec2 q=d.xz/(y+.16); float n=fb(q*.9+vec2(3.7,1.2),4096.,5)+.35*fb(q*3.1+9.,4096.,3),cl=smoothstep(.50,.86,n)*smoothstep(0.,.10,y);
  if(night>.5){ vec3 c=mix(vec3(.060,.041,.030),vec3(.0065,.0085,.0165),pow(clamp(y*1.5,0.,1.),.45)); if(mood>.5) return mix(vec3(.085,.062,.048),vec3(.050,.040,.036),y)*(.8+.4*n); return mix(c,vec3(.034,.027,.025),cl*.75); }
  if(mood>.5) return mix(vec3(.62,.63,.66),vec3(.46,.48,.53),smoothstep(0.,.8,y))*(.82+.34*n)+vec3(.10,.06,.03)*pow(mu,4.);
  vec3 c=mix(vec3(.50,.47,.46),vec3(.085,.135,.25),sqrt(clamp(y*1.35,0.,1.))); c+=vec3(1.,.50,.20)*(.55*pow(mu,5.)+1.6*pow(mu,40.))*exp(-y*2.6); vec3 lit=mix(vec3(.13,.145,.185),vec3(.95,.50,.30),smoothstep(.1,.98,dot(d,S))*exp(-y*1.4))*(1.2-.5*smoothstep(.75,1.1,n)); return mix(c,lit,cl*.88); }
uniform vec2 res; uniform float street;
void main(){ vec2 u=gl_FragCoord.xy/res; float ph=(u.x-.5)*2.*PI,th=u.y*PI; vec3 d=vec3(sin(ph)*sin(th),cos(th),-cos(ph)*sin(th)); vec3 c=sky(vec3(d.x,street>.5?d.y:abs(d.y),d.z));
  if(street>.5){ float wd=1e5; if(d.x>1e-4) wd=9./d.x; if(d.x<-1e-4) wd=37./-d.x; float hy=1.+d.y*wd,hz=d.z*wd,tall=15.5+3.*h11(floor(hz/11.)+2.);
    if(hy<tall&&abs(hz)<230.&&d.y>-.02){ float id=h21(floor(vec2(hz/3.,hy/3.6))); if(night>.5){ c=mix(vec3(.014,.012,.011),vec3(.05,.035,.02),step(.8,id))+vec3(.42,.29,.17)*smoothstep(4.2,2.5,hy)*(.35+.65*id); c=mix(c,vec3(.055,.04,.03),1.-exp(-abs(hz)*.007)); } else { c=mix(vec3(.055,.056,.062),vec3(.10,.102,.112),id); if(d.x<0.&&mood!=1.) c+=vec3(.95,.52,.26)*.55*smoothstep(10.,13.,hy); c=mix(c,vec3(.42,.39,.38),1.-exp(-abs(hz)*.006)); } }
    if(d.y<0.){ vec3 g=night>.5?vec3(.030,.023,.016):vec3(.082,.080,.082); if(mood>.5) g*=3.6; c=mix(c,g,smoothstep(0.,.05,-d.y)); } }
  o=vec4(sqrt(clamp(c,0.,4.)*.25),1.); }`,_d=yi+"uniform sampler2D env; out vec4 o; void main(){ int i=int(gl_FragCoord.x); vec3 n=i==0?vec3(1,0,0):i==1?vec3(-1,0,0):i==2?vec3(0,1,0):i==3?vec3(0,-1,0):i==4?vec3(0,0,1):vec3(0,0,-1); vec3 c=vec3(0.); for(int k=0;k<48;k++){ float y=1.-(float(k)+.5)/24.,r=sqrt(1.-y*y),a=float(k)*2.39996; vec3 d=normalize(n*1.001+vec3(r*cos(a),y,r*sin(a))); vec3 e=textureLod(env,eq(d),3.).rgb; c+=e*e*4.; } o=vec4(sqrt(c/48.*.25),1.); }",_i=yi+`uniform vec3 cam,S,SUN,amb[6]; uniform float night,snow,fogk,cl; uniform vec4 ru; uniform vec4 key,area; uniform sampler2D shade; uniform sampler2D env; uniform sampler2DShadow near; uniform mat4 mn; uniform sampler3D vol; uniform sampler2DArray tiles;
vec3 ambient(vec3 N){ vec3 q=N*N; return q.x*(N.x>0.?amb[0]:amb[1])+q.y*(N.y>0.?amb[2]:amb[3])+q.z*(N.z>0.?amb[4]:amb[5]); }
vec3 envAt(vec3 d,float l){ vec3 e=textureLod(env,eq(d),l).rgb; return e*e*4.; }
float nearS(vec3 P){ vec4 q=mn*vec4(P,1.); vec3 c=q.xyz*.5+.5; if(any(lessThan(c.xy,vec2(.01)))||any(greaterThan(c.xy,vec2(.99)))) return 1.; float e=1.2/512.; c.z-=.0016; return (texture(near,c+vec3(e,e*.4,0.))+texture(near,c+vec3(-e*.4,e,0.))+texture(near,c+vec3(-e,-e*.4,0.))+texture(near,c+vec3(e*.4,-e,0.)))*.25; }
float sunS(vec3 P){ if(night>.5) return nearS(P); vec2 u=(P.xz-area.xz)/(area.yw-area.xz); vec2 s=texture(shade,u).rg; float h=s.r*25.5,b=.18+h*.035; return smoothstep(-b,b,P.y-h+.12)*mix(s.g,1.,smoothstep(3.,5.,P.y))*nearS(P); }
float hemmed(vec3 P,vec3 N){ float w=1.-.55*exp(-max(9.-P.x,0.)*.30)*(.55+.45*N.x),e=1.-.5*exp(-max(P.x+37.,0.)*.30)*(.55-.45*N.x),dx=P.x+12.2,t=1.-.62*exp(-max(abs(dx)-1.2,0.)*.62)*smoothstep(19.,14.,abs(P.z+9.5))*smoothstep(3.1,1.6,P.y)*(.55-.45*N.x*sign(dx)); return w*e*t; }
float portic(vec3 P,vec3 N){ if(P.x<2.4||P.x>9.4||abs(P.z+4.3)>13.6||P.y>14.6) return 1.; vec3 u=(P+N*.22-vec3(2.4,0.,-17.9))/vec3(7.,14.4,27.2); vec4 t=texture(vol,u); float l=clamp(t.a+2.*dot((t.rgb-.5)/.8,N),.03,1.),e=smoothstep(2.4,3.8,P.x)*smoothstep(13.6,12.6,abs(P.z+4.3))*smoothstep(14.6,13.6,P.y); return mix(1.,pow(min(1.,l/(.93+.07*N.y)),1.9),e); }
vec3 lampOne(vec3 q,vec3 P,vec3 N,vec3 V,vec3 al,float sp,float sh){ vec3 D=q-P; float d2=dot(D,D); vec3 L=D/sqrt(d2); float s=distance(q,key.xyz)<.5?mix(1.,sh,key.w):1.; float nl=max(dot(N,L),0.); vec3 r=al*nl; if(sp>0.){ float nh=max(dot(N,normalize(V+L)),0.); r+=sp*pow(nh,sp*260.+30.)*nl*(sp*9.); } return vec3(80.,64.,44.)/(d2+1.)*smoothstep(.05,.55,L.y)*s*r/PI; }
vec3 lamps(vec3 P,vec3 N,vec3 V,vec3 al,float sp,float sh){ float a=floor((2.-P.z)/18.),b=floor((-7.-P.z)/18.); vec3 c=lampOne(vec3(-2.02,8.1,2.-18.*clamp(a,-3.,15.)),P,N,V,al,sp,sh)+lampOne(vec3(-2.02,8.1,2.-18.*clamp(a+1.,-3.,15.)),P,N,V,al,sp,sh); if(P.x<-4.){ c+=lampOne(vec3(-18.,8.1,-7.-18.*clamp(b,-3.,15.)),P,N,V,al,0.,1.)+lampOne(vec3(-18.,8.1,-7.-18.*clamp(b+1.,-3.,15.)),P,N,V,al,0.,1.); } return c; }
vec3 lit(vec3 P,vec3 N,vec3 V,float D,vec3 al,float ao,float gnd,float sp){ float sh=sunS(P); vec3 c=al*(ambient(N)*ao*gnd+SUN*sh*max(dot(N,S),0.)/PI); if(night>.5){ c+=lamps(P,N,V,al,sp,sh)*mix(1.,ao,.6); c+=vec3(1.,.93,.82)*cl*al*max(dot(N,V),0.)/PI/(D*D+.45); } else if(sp>0.){ float nh=max(dot(N,normalize(V+S)),0.); c+=SUN*sh*sp*pow(nh,60.)*.5; } return c; }
vec4 done(vec3 c,vec3 P,float D,float a){ vec3 rd=(P-cam)/D; float den=fogk*(.0020+.0034*exp(-max(P.y+cam.y,0.)*.35)),T=exp(-min(D,220.)*den); float mu=max(dot(rd,S),0.); vec3 f=night>.5?vec3(.040,.030,.022)*(1.+snow*.9):mix(vec3(.21,.215,.235),vec3(.52,.53,.56),snow)+SUN*.055*pow(mu,5.); c=c*T+f*(1.-T); return vec4(sqrt(clamp(c,0.,4.)*.25),a<0.?0.:D/(D+6.)); }
`,Za=`vec4 nz(vec2 p){ return texture(tiles,vec3(p,13.)); } vec3 mossy(vec2 p,float tone){ float a=texture(tiles,vec3(p*.6,14.)).r; return mix(vec3(.035,.044,.013),vec3(.115,.128,.040),clamp(a*1.3-.15,0.,1.))*mix(vec3(1.),vec3(1.25,.92,.7),smoothstep(.55,.7,tone)); }
float more(float p){ return p>1.?(p-1.)*.085:(p-1.)*.40; }
float fires(vec2 q,float side,float k){ float c=q.x/7.,i=floor(c),h=h21(vec2(i+200.,side*17.+3.)),on=smoothstep(0.,.06,k*.46-h); if(on<=0.) return 0.; float y0=3.45*floor(fract(h*97.)*2.4),dy=q.y-y0-1.5,dx=abs(c-i-.5-(fract(h*53.)-.5)*.18)*7.,n=nz(q*.1125+h*2.5).r-.49,m=nz(vec2(q.x*.16,q.y*.044)+h*6.).g-.49,hw=1.35+.26*clamp(dy,0.,4.)+.5*step(y0,.1); return on*smoothstep(hw+.75,hw-.75,dx+n*2.6+m*2.2)*smoothstep(-1.5,-.5,dy+n)*exp(-max(dy-1.2+n*3.,0.)*.21); }
vec2 scorched(vec2 p,float k,float n0){ if(k<.01) return vec2(0.); vec2 c=p/vec2(9.,13.),i=floor(c); float h=h21(i+305.),r=.8+1.7*fract(h*37.),n=n0-.49,d=length((c-i-.5-(h22(i+209.)-.5)*.4)*vec2(9.,10.))/r+n*2.2,on=smoothstep(0.,.05,k*.40-h),t=length(vec2(max(abs(p.x+12.2)-1.2,0.),max(abs(p.y+9.2)-2.4*k,0.)))/2.4+n*2.4+max(1.-k,0.)*2.; return vec2(max(on*smoothstep(1.,.3,d),smoothstep(1.,.15,t)),max(on*smoothstep(.4,.9,d)*smoothstep(1.9,1.1,d),smoothstep(.4,.9,t)*smoothstep(1.8,1.1,t))); }
float charred(vec3 P,float big,float fin){ return P.z<-22.?0.:clamp(smoothstep(1.4,-.5,abs(P.z+9.2)-(.6+2.5*ru.y)+(big-.47)*7.+(fin-.47)*2.)*min(ru.y*2.,1.),0.,1.); }
bool within(vec3 P){ return abs(P.x+12.2)<1.135&&P.y<2.42&&P.y>-.2&&P.z<5.6&&P.z>-24.6; }
`,Bi="uniform mat4 modelMatrix,viewMatrix,projectionMatrix; in vec3 position; in vec3 normal; out vec3 P,Ng; ",$a="in vec4 color; in vec2 kind; flat out vec2 K; out vec4 C; "+Bi+"void main(){ vec4 w=modelMatrix*vec4(position,1.); P=w.xyz; Ng=mat3(modelMatrix)*normal; K=vec2(kind.x*255.,kind.y); C=color; gl_Position=projectionMatrix*viewMatrix*w; }",bd="flat out vec2 K; out vec4 C; "+Bi+"void main(){ mat4 m=modelMatrix*instanceMatrix; vec4 w=m*vec4(position,1.); P=w.xyz; Ng=mat3(m)*normal; K=vec2(0.); C=vec4(.308,.286,.257,1.); gl_Position=projectionMatrix*viewMatrix*w; }",jh=_i+Za+`in vec3 P,Ng; flat in vec2 K; in vec4 C; out vec4 o; uniform float wet; const float SZ[16]=float[16](${vd.map(i=>i.toFixed(3)).join(",")});
void main(){ vec3 g=normalize(Ng),V0=cam-P; float D=length(V0); vec3 V=V0/D; if(dot(g,V)<0.) g=-g; vec3 a=abs(g); int L=int(K.x+.5),m=L-30; if(m>=0) L=0; vec2 q=a.y>.7?P.xz:a.z>.7?P.xy:P.zy; vec4 t=texture(tiles,vec3(q/SZ[L],float(L))); vec4 gr=texture(tiles,vec3(q*vec2(.06,.027),13.)); vec2 n=(t.gb*2.-1.)*.9; vec3 N=normalize(a.y>.7?vec3(n.x,sign(g.y),n.y)+g*.6:a.z>.7?vec3(n.x,n.y,sign(g.z))+g*.6:vec3(sign(g.x),n.y,n.x)+g*.6);
  vec3 al=C.rgb*C.rgb*t.r*2.; float stone=(L>=1&&L<=7)?1.:0.; al*=mix(1.,mix(1.16,.62,smoothstep(.34,.68,gr.r))*(.76+.48*gr.g),stone); if(L==5) al*=mix(.55,1.,smoothstep(-.5,.3,g.y+.2));
  float ks=K.y,cv=C.a,coat=0.; bool ins=m>=0&&within(P);
  if(m>=0){ cv=1.; vec2 w=vec2(q.x,q.y); vec4 z1=nz(w*.1+C.a*.37),z2=nz(w*1.05+.3),z3=nz(vec2(w.x,w.y*.062)); float big=z1.r-.02,fin=z2.r-.02,drip=z3.r-.02,hard=1.-smoothstep(.65,.8,a.y),bt=m==10||m==12?0.:charred(P,big,fin); al=C.rgb*C.rgb;
    if(m<=2||m==13||m==7||m==9||m==11){ al*=.76+.5*big; al=mix(al,vec3(dot(al,vec3(.33)))*1.1,.3*smoothstep(.4,.7,big)); al*=mix(1.,.42,clamp(smoothstep(.52-.08*ru.z,.78-.08*ru.z,drip)*hard*(ins?.6:1.)*(.4+.6*ru.z),0.,1.4)); if(!ins) al=mix(al,vec3(.10,.082,.060)*(.7+.6*fin),clamp(smoothstep(1.25,.05,P.y+(drip-.45)*1.6)*.55*ru.z,0.,.85)); float low=smoothstep(1.3,0.,P.y)*.13+smoothstep(2.9,3.3,P.y)*.07,rv=big*.50+fin*.52+low+(m==13?.07:0.)+(ru.x-1.)*.052,r0=smoothstep(.600,.622,rv),r1=smoothstep(.580,.600,rv)*(1.-r0); al=mix(al,vec3(.40,.37,.33),r1*.6); al=mix(al,mix(vec3(.075,.030,.016),vec3(.235,.088,.028),z2.b*1.2),r0*(m==9?.25:1.)); if(m!=9) al=mix(al,vec3(.17,.075,.032),smoothstep(.55,.66,z3.g*.62+big*.42)*hard*.55); ks*=1.-r0; if((m<=2||m==7)&&!ins) coat=(1.-r0)*wet*(1.-snow)*(.45+.75*smoothstep(.36,.60,drip))*(1.-smoothstep(0.,.3,bt)); if(m==11&&C.a>.5) al=vec3(.34,.02,.015);
      if(m==0&&a.y<.5&&!ins){ float wv=abs(nz(vec2(w.x*.16+z1.g*.10,w.y*.21)).r-.49); al=mix(al,h11(floor(w.x*.3)*3.)>.5?vec3(.30,.05,.04):vec3(.05,.16,.22),smoothstep(.028,.016,wv)*step(.1,w.y)*step(w.y,.84)*step(.50,nz(vec2(w.x*.04+.7,.1)).r)*.8*(1.-r0)); } }
    else if(m==10){ float b=h11(floor(C.a*255.)),gn=nz(vec2(P.x*4.+b*5.,P.z*.2+b)).r; al=mix(vec3(.30,.235,.165),vec3(.155,.135,.115),b)*(.40+1.1*gn); al=mix(al,vec3(.055,.05,.045),smoothstep(.52,.75,big+.2*fin)*.6); }
    else if(m==6){ al=mix(al,vec3(.10,.09,.085),smoothstep(.42,.66,big+.2*fin)); al=mix(al,vec3(.30,.26,.17),smoothstep(.61,.63,fin*.6+big*.45)*.8); }
    else if(m==12){ al=C.a>.95?vec3(.21,.09,.062):C.a<.16&&C.a>.03?vec3(.05,.049,.05):C.a>.25?mix(vec3(.2,.195,.185),vec3(.34,.33,.31),fract(C.a*7.)):vec3(.09,.075,.055); al*=.5+1.1*z2.b; }
    else al*=.6+.8*fin;
    if(m!=6&&!(m==12&&C.a>.95)){ float flt=smoothstep(.55,.9,g.y),mw=more(ru.w),mg=(1.-bt)*max(flt*smoothstep(.43,.56,mw+big*.72+fin*.34),smoothstep(.60,.72,mw+big*.75+fin*.22+.20*smoothstep(1.,0.,P.y))*.85)*(m==10?.75:1.); al=mix(al,vec3(.10,.088,.066)*(.6+.8*fin),flt*.5*(1.-mg)); al=mix(al,mossy(w,z1.g),mg); ks*=1.-mg; coat*=1.-mg; }
    if(bt>.003){ float hot=smoothstep(.30,.95,bt); vec3 ch=mix(vec3(.011,.0105,.010),vec3(.125,.052,.026),smoothstep(.50,.66,fin*.55+big*.45)*hot*(ins?.2:.85)); ch=mix(ch,vec3(.24,.23,.215),smoothstep(.50,.66,fin*.7+z2.b*.3)*hot*.55); al=mix(al,ch,smoothstep(0.,.45,bt)*.97); ks*=1.-bt; }
    if(ins) cv=mix(.20,.62,smoothstep(.5,1.5,P.y)*smoothstep(2.5,1.9,P.y)); else if(m!=10&&P.y<.5&&abs(P.x+12.2)<1.&&P.z<5.8&&P.z>-24.8) cv=.25; }
  else if(L>=1&&L<=11||C.a<.999){ vec4 z2=nz(q*.325+.05); float mw=more(ru.w); z2.r+=mw;
    if((L==2||P.x<0.&&(L==3||L==4))&&ru.x>.02){ float pe=nz(q*.078+C.a*.7+.2).r+.20*z2.g,gone=smoothstep(.752-.062*ru.x,.764-.062*ru.x,pe),lip=smoothstep(.734-.062*ru.x,.752-.062*ru.x,pe)*(1.-gone); if(lip+gone>0.){ vec4 bk=texture(tiles,vec3(q/SZ[1],1.)); al=mix(al,vec3(.18,.083,.057)*bk.r*1.9,gone); al*=1.-.35*lip; } }
    float run=nz(vec2(q.x*.175,q.y*.0138)+.4).g*.72+.30*nz(vec2(q.x*.69,q.y*.031)).r; al*=mix(vec3(1.),vec3(.40,.365,.32),clamp(smoothstep(.675-.14*ru.z,.80-.14*ru.z,run)*.66*ru.z+smoothstep(1.7,0.,P.y+(run-.50)*3.)*.38*ru.z,0.,.92)*min(ru.z*2.,1.));
    float climb=L==10?0.:smoothstep(.60,.65,mw+gr.a-.03+.17*z2.r-.013*P.y-(L>=5&&L<=7?.055:.02)),gg=clamp(max(max(climb,smoothstep(.5,.9,g.y)*smoothstep(.42,.58,z2.r)),smoothstep(.9,0.,P.y)*smoothstep(.42,.60,z2.r)*.8),0.,1.); al*=mix(vec3(1.),vec3(.62,.66,.46),smoothstep(.54,.70,gr.g)*.45); if(gg>.004) al=mix(al,mossy(q,z2.g)*mix(1.,.9,climb),gg); ks*=1.-gg;
    if(abs(P.x)>8.&&L>=1){ float side=(P.x>0.?1.:0.)+(a.z>.7?2.:0.); vec2 fq=vec2(a.z>.7?P.x:P.z,P.y); float bn=fires(fq,side,ru.y*(L>=5&&L<=7?.62:1.)); al=mix(al,vec3(.0125,.0118,.0110)*(.6+.9*z2.b),bn*.965); ks*=1.-bn; } }
  else if(m<0&&P.y<2.2&&K.x<.5){ float dg=nz(vec2(P.x*.39+P.y*.25,P.z*.39+P.y*.12)).r; al=mix(al*mix(1.,.72,min(ru.z*.6,1.)),vec3(.075,.062,.046)*(.6+.8*gr.g),clamp(smoothstep(.62-.16*ru.z,.80-.16*ru.z,dg)*.65*min(ru.z,1.5),0.,.9)); }
  if(L==8){ al*=mix(1.,.50,min(ru.z*.7,1.)); ks*=.25; }
  float up=smoothstep(.45,.8,g.y)*snow*(ins?0.:1.); al=mix(al,vec3(.80,.82,.86),up*.95); al=mix(al,vec3(.72,.74,.78),snow*stone*smoothstep(.60,.72,gr.b)*.35);
  float ao=mix(1.,cv,.9)*mix(.72,1.,clamp(P.y/1.2,0.,1.)); vec3 c=lit(P,N,V,D,al,ao,portic(P,g),ks*(1.-up)*.5); if(ins) c*=.55;
  if(ks>.25&&!ins){ float f=(.04+.5*pow(1.-max(dot(N,V),0.),5.))*ks; c+=f*envAt(reflect(-V,N),3.)*(1.-up); }
  if(coat>.02){ vec3 Nc=normalize(mix(N,g,.75)); float f2=(.045+.955*pow(1.-max(dot(Nc,V),.03),5.))*coat; c=c*(1.-f2*.6)*mix(1.,.8,coat)+f2*envAt(reflect(-V,Nc),1.2)*1.25; float nh=max(dot(Nc,normalize(V+S)),0.); c+=SUN*sunS(P)*pow(nh,400.)*coat*.35*(1.-night); if(night>.5) c+=lamps(P,Nc,V,vec3(0.),.9,1.)*coat*.5; }
  if(night>.5&&(L>=5&&L<=7)&&abs(P.z+4.3)<34.){ vec3 W=vec3(P.x>7.?7.4:3.4,.15,P.z)-P; float l=length(W); c+=al*vec3(1.,.72,.42)*2.6*max(dot(N,W/l),0.)/(l+.8)*ao; }
  o=done(c,P,D,1.); }`,Md=_i+Za+`in vec3 P,Ng; flat in vec2 K; in vec4 C; out vec4 o;
const vec3 PC[8]=vec3[8](vec3(.035,.09,.06),vec3(.16,.025,.022),vec3(.022,.035,.085),vec3(.30,.27,.20),vec3(.32,.17,.030),vec3(.05,.13,.15),vec3(.34,.33,.31),vec3(.24,.035,.030)); vec3 paint(float i){ return PC[int(i)%8]; }
vec3 room(vec2 q,vec3 d,float W,float y0,float y1,float dep,float id){ float x=fract(q.x/W)*W,dz=max(d.z,.02),tb=dep/dz,tx=d.x>0.?(W-x)/max(d.x,1e-4):-x/min(d.x,-1e-4),ty=d.y>0.?(y1-q.y)/max(d.y,1e-4):(y0-q.y)/min(d.y,-1e-4),t=min(tb,min(tx,ty)); vec3 p=vec3(x+d.x*t,q.y+d.y*t,dz*t); float h=h11(id*3.7+1.); vec3 wc=mix(vec3(.62,.58,.48),vec3(.42,.50,.52),h),c;
  if(t==ty&&d.y>0.){ float s=step(abs(fract(p.x/1.5)-.5),.07)*step(.15,fract(p.z/1.7))*step(fract(p.z/1.7),.85); c=wc*.30+vec3(1.,.98,.90)*s*3.2; } else if(t==ty) c=vec3(.10,.09,.08); else { vec2 sh=t==tb?vec2(p.x/.55,p.y/.42):vec2(p.z/.6,p.y/.5); float e=h21(floor(sh)+id*7.); vec2 g=fract(sh); c=mix(wc*.33,mix(vec3(.16,.15,.13),paint(floor(e*61.))*1.2+.03,.45),step(.18,g.y)*step(.08,g.x)*step(.25,e)*step(p.y,y0+2.1)); } return c*(1.25-.55*p.z/dep); }
void main(){ vec3 g=normalize(Ng),V0=cam-P; float D=length(V0); vec3 V=V0/D; int k=int(K.x+.5); vec3 a=abs(g); vec2 q=a.z>.7?P.xy:P.zy; vec3 dv=vec3(a.z>.7?-V.x:-V.z,-V.y,abs(dot(V,g))),al=vec3(.012),em=vec3(0.); float sp=1.; vec3 N=g;
  if(k==20){ float b=min(abs(fract(q.x/.36)-.5)*.36,abs(fract(q.y/.52)-.5)*.52),id=h21(floor(vec2(q.x/4.4,P.y/5.))),w=fwidth(q.y)*.7+.004; float bar=smoothstep(.018+w,.018-w,b); vec3 e=vec3(1.,.70,.38)*night*(.10+.42*step(.45,id)*vn(q*1.4,4096.))*(P.y>5.?.35:1.)+vec3(1.,.72,.42)*.010*(1.-night)*step(P.y,5.)*(.3+1.4*vn(q*.8,4096.)); em=e*(1.-bar); al=mix(al,vec3(.075,.058,.040),bar); sp=1.-bar*.8; }
  else if(k==21){ float s=C.r*255.,id=h21(vec2(floor(s/16.)*7.3+floor(q.x/2.6),floor(q.y/3.1))); vec2 u=C.gb; vec2 w=fwidth(u)*.7+.002; float ty=K.y; vec2 e2=min(u,1.-u); float b=max(smoothstep(.045+w.x,.045-w.x,e2.x),smoothstep(.032+w.y,.032-w.y,e2.y)); if(ty<.8){ b=max(b,smoothstep(.018+w.y,.018-w.y,abs(u.y-.5))); if(ty>.2) b=max(b,smoothstep(.012+w.x,.012-w.x,abs(u.x-.5))); if(ty>.5) b=max(b,smoothstep(.008+w.y,.008-w.y,abs(abs(u.y-.5)-.25))); } else b=max(b,smoothstep(.014+w.x,.014-w.x,abs(u.x-.5)));
    if(id>.45&&id<.80) al=mix(vec3(.34,.32,.27),vec3(.22,.12,.10),step(.68,id))*(.6+.4*sin(q.x*46.))*.45; else if(id>=.80) al=vec3(.17,.165,.145); em=mix(vec3(1.,.62,.30),vec3(.75,.85,1.),step(.93,fract(id*17.)))*(.10+.5*al.r*3.)*step(.66,fract(id*7.7))*(night*.85+.05)*(1.-b)*step(.90,fract(id*31.)); al=mix(al,ty>.8?vec3(.05):vec3(.42,.41,.38),b); sp=1.-b; float wk=fract(id*53.); if(wk<.20*min(ru.x,2.)){ float bw=q.y/.19+.5*sin(q.x*.4+id*9.); al=mix(vec3(.26,.20,.14),vec3(.15,.13,.11),h11(floor(bw)+id*70.))*(.4+1.2*texture(tiles,vec3(q.x*.3,q.y*5.,13.)).r)*(1.-.85*smoothstep(.40,.47,abs(fract(bw)-.5))); em*=0.; sp=0.; } else if(wk<.10+.42*ru.x&&b<.5){ float r=texture(tiles,vec3(q*.22+id,13.)).r; if(r+min(min(u.x,1.-u.x),min(u.y,1.-u.y))*.5>.54){ al=vec3(.004); sp=0.; } else al=mix(al,vec3(.12,.11,.09),.5); } }
  else if(k==22){ float W=4.2,id=floor(q.x/W)+C.r*255.*3.; em=room(q,dv,W,.05,3.,3.6,id)*mix(vec3(1.,.80,.56),vec3(.86,.95,1.),step(.45,h11(id)))*mix(.26,1.05,night)*step(.80,h11(id*2.3+1.)); { float ds=smoothstep(.38,.72,texture(tiles,vec3(q*.13,13.)).r); if(h11(id*8.1)<.55*ru.x&&texture(tiles,vec3(q*.16+id,13.)).r>.56-.04*ru.x&&q.y>.62){ al=vec3(.003); sp=0.; } else { al=mix(al,vec3(.15,.135,.105),ds*.8); em*=1.-.6*ds; sp=1.-.7*ds; } } vec2 bq=q/vec2(.42,.60); if(h21(floor(bq)+id)>.80&&q.y<1.9){ float hh=h21(floor(bq)+id+3.); al=mix(vec3(.55,.53,.46),paint(floor(hh*50.))*2.2,step(.5,fract(bq.y*2.+hh)))*.8; em*=.25; sp=.2; } }
  else if(k==23){ float id=h21(floor(vec2(q.x/3.3,q.y/3.6))+7.); em=vec3(.92,.90,.80)*night*(.02+.30*step(.93,id))*(.6+.4*smoothstep(.2,.9,fract(q.y/3.7))); float ds=smoothstep(.40,.72,nz(q*.14+.3).r)*min(ru.z,1.4)*.6; if(fract(id*13.)<.30*ru.x&&nz(q*.2+id).r>.47){ al=vec3(.003); sp=0.; } else { al=mix(al,vec3(.12,.11,.09),ds); sp=1.-.8*ds; } }
  else { float id=floor(q.x/5.8); em=mix(vec3(1.,.78,.50),vec3(.86,.90,1.),h11(id+3.))*room(q,dv,5.8,.1,3.9,4.5,id+40.)*(1.-.8*smoothstep(.13,.09,length(vec2(fract(q.x/1.1+h11(floor(q.x/1.1)))-.5,(q.y-1.45)*.24))))*mix(.14,.75,night)*step(.62,h11(id*4.7+2.)); float ds=smoothstep(.36,.7,texture(tiles,vec3(q*.16,13.)).r); al=mix(al,vec3(.14,.125,.10),ds*.75); em*=1.-.6*ds; sp=1.-.7*ds; }
  { float bn=fires(q,(P.x>0.?1.:0.)+(a.z>.7?2.:0.),ru.y*(k==20?.62:1.)); if(bn>.42){ al=vec3(.0025); sp=0.; em=vec3(0.); } else { al=mix(al,vec3(.012),bn); em*=1.-smoothstep(.05,.4,bn); sp*=1.-bn; } }
  N=normalize(N+(vec3(vn(q*2.3,4096.),vn(q*2.1+4.,4096.),vn(q*2.7+8.,4096.))-.5)*.035); float gnd=portic(P,g); vec3 c=lit(P,g,V,D,al,.8,gnd,0.); float nv=max(dot(N,V),.03),F=.04+.96*pow(1.-nv,5.); c+=F*sp*envAt(reflect(-V,N),1.)*gnd*gnd; o=done(c+em,P,D,1.); }`,wd=_i+"in vec3 P,Ng; flat in vec2 K; in vec4 C; out vec4 o; void main(){ float v=C.g*255.; vec3 k=v>2.5?vec3(.95,.97,1.):v>1.5?vec3(1.,.06,.03):v>.5?vec3(1.,.96,.88):vec3(1.,.80,.55); float D=distance(P,cam); o=vec4(sqrt(clamp(k*C.r*255.*mix(.10,1.,night),0.,4.)*.25),D/(D+6.)); }",Sd="in vec4 color; in vec3 rp; in vec2 kind; flat out float I; out vec3 R; "+Bi+"void main(){ vec4 w=modelMatrix*vec4(position,1.); P=w.xyz; Ng=normal; I=kind.x*255.; R=vec3(rp.xy,rp.z*16.); gl_Position=projectionMatrix*viewMatrix*w; }",Td=_i+`in vec3 P,Ng,R; flat in float I; out vec4 o; uniform sampler2D names; const vec3 PC[16]=vec3[16](vec3(.035,.09,.06),vec3(.16,.025,.022),vec3(.022,.035,.085),vec3(.30,.27,.20),vec3(.028,.028,.030),vec3(.32,.17,.030),vec3(.10,.032,.06),vec3(.05,.13,.15),vec3(.34,.33,.31),vec3(.13,.075,.04),vec3(.022,.055,.035),vec3(.24,.035,.030),vec3(.035,.06,.13),vec3(.20,.19,.17),vec3(.05,.045,.04),vec3(.33,.24,.05));
void main(){ float k=floor(R.z+.5); vec2 u=vec2((mod(k,2.)+R.x)*.5,(floor(k*.5)+R.y)/8.); float t=texture(names,u).r; vec3 b=PC[int(I+.5)%16]; float lum=dot(b,vec3(.3,.6,.1)); vec3 ink=lum>.15?vec3(.05,.035,.03):vec3(.62,.56,.40); float w=smoothstep(.35,.60,texture(tiles,vec3(P.zy*vec2(.12,.2),13.)).b); vec3 V=cam-P; float D=length(V); vec3 c=lit(P,normalize(Ng),V/D,D,mix(b*(.75+.4*w),ink,t*(.55+.45*w)),1.,1.,.2)+ink*t*night*.9*step(.45,fract(floor(I+.5)*.37))*step(lum,.15); o=done(c,P,D,1.); }`,Ad=Bi+"void main(){ P=position; Ng=vec3(0.,1.,0.); gl_Position=projectionMatrix*viewMatrix*vec4(position,1.); }",Ed=_i+Za+`in vec3 P,Ng; out vec4 o; uniform float wet,tar,mh,time; uniform sampler2D mir; uniform mat4 mv; uniform vec4 balls[8];
void main(){ vec3 V0=cam-P; float D=length(V0); vec3 V=V0/D; vec4 t=texture(tiles,vec3(P.xz*.25,8.+tar)); vec4 g=texture(tiles,vec3(P.xz*.04,13.)),g2=texture(tiles,vec3(P.xz*vec2(.013,.017)+.37,13.)); vec3 al=(tar>.5?vec3(.105,.103,.104):vec3(.40,.39,.37))*t.r*1.9*(.66+.7*g2.r); vec2 n=(t.gb*2.-1.);
  float gx=g.a*.62+g.b*.42-.080+more(ru.w),tk=abs(P.x+12.2),st=0.; if(tk<1.45){ vec2 br=vec2(P.x/.10,P.z/.20+.5*floor(P.x/.10)); float bj=min(min(fract(br.x),1.-fract(br.x))*.10,min(fract(br.y),1.-fract(br.y))*.20),w=fwidth(P.x)*.6; al=mix(al,vec3(.115,.108,.10)*(.65+.6*h21(floor(br)))*mix(.35,1.,smoothstep(.002,.007+w,bj)),smoothstep(1.42,1.38,tk)*.85); float rl=abs(tk-.7175); al=mix(al,vec3(.012),smoothstep(.046+w,.040,rl)); st=smoothstep(.036+w,.030-w*.5,rl); al=mix(al,mix(vec3(.20,.19,.18),vec3(.15,.065,.030),smoothstep(.42,.58,g.g)),st*mix(.55,1.,step(.010,abs(tk-.700)))); n*=1.-st*.9; }
  float gr=max(smoothstep(.50,.64,gx+(1.-smoothstep(.20,.52,t.a))*.17-tar*.05),smoothstep(.60,.70,gx+(tk<1.35?.10:0.)+.10*smoothstep(.55,0.,min(abs(P.x+2.6),abs(P.x-8.9)))))*(1.-st); vec3 ms=mossy(P.xz,g2.b); al=mix(al,ms,gr*.92); { float ck=abs(g.g-.49),cw=smoothstep(.0055+.0030*ru.x,.002,ck)*smoothstep(.54-.10*ru.x,.66-.10*ru.x,g2.b)*step(.02,ru.x)*(1.-gr)*(1.-st); al*=1.-.82*cw; }
  vec4 g3=texture(tiles,vec3(P.xz*vec2(.094,.091)+.21,13.)); vec2 bk=scorched(P.xz,ru.y,g3.r); float rough=t.r; { float pit=smoothstep(.735-.050*ru.x,.755-.050*ru.x,g3.a)*(1.-st)*step(.02,ru.x)*step(1.45,tk); al=mix(al,mix(vec3(.035,.032,.028),vec3(.17,.155,.135),rough*rough),pit*.9); n=mix(n,(g3.gb-.5)*3.,pit*.5);
    float gut=.16*smoothstep(1.1,0.,min(min(abs(P.x+2.6),abs(P.x-8.8)),abs(P.x+13.9))),silt=smoothstep(.805-.115*ru.z,.93-.115*ru.z,g2.a+.22*g.b+gut)*(1.-gr*.6)*min(ru.z*2.,1.); al=mix(al,vec3(.098,.080,.058)*(.55+.9*rough),silt*.86); n*=1.-silt*.5; al*=1.-.16*min(ru.z,2.)*smoothstep(.35,.62,g.b);
    al=mix(al,vec3(.23,.22,.21)*(.45+1.1*rough),clamp(bk.y*.62*(1.-bk.x),0.,1.)); al=mix(al,vec3(.0105,.0098,.0092)*(.4+1.6*rough),bk.x*.94); }
  float low=g.r*.72+g.b*.30-(t.a-.6)*.34,damp=clamp(smoothstep(.62-.42*wet,.80-.42*wet,low)+(1.-tar)*wet*.75*smoothstep(.45,.22,t.a),0.,1.)*step(.02,wet),pud=smoothstep(.80-.26*wet,.835-.26*wet,g.r*.78+g.b*.34-(t.a-.6)*.20)*step(.02,wet)*(1.-gr*.85)*(1.-bk.x*.7); damp*=1.-gr*.7;
  float white=0.; if(snow>.5){ float way=tar>.5?smoothstep(.25,.62,abs(fract((P.x+(P.x<-15.?22.:2.6))/3.9)-.5)*2.+(g.b-.5)*.9):smoothstep(2.6,.4,abs(P.x-.6+(g2.g-.5)*3.))*.75; white=smoothstep(.28,.60,(tar>.5?1.-way*.95:1.-way*.55)+(g.g-.5)*.9-(t.a<.4?.0:.05)); if(P.x>4.6&&abs(P.z+4.3)<12.4) white*=smoothstep(6.4,4.8,P.x); vec4 s=texture(tiles,vec3(P.xz*.25,15.)); al=mix(al*mix(1.,.55,damp),vec3(.80,.82,.87)*(.80+.24*s.r*2.*.9),white); n=mix(n,(s.gb*2.-1.)*1.3,white); pud*=1.-white; damp*=1.-white; }
  float ro=mix(mix(.75,.36,damp),.045,pud); al*=mix(1.,.50,damp*(1.-white)); n*=mix(1.,.55,damp)*(1.-pud*.97); vec3 N=normalize(vec3(n.x,1.,n.y)); float gnd=portic(P,vec3(0.,1.,0.))*(1.-.35*exp(-max(8.-P.x,0.)*.5)); float ao=1.; vec3 b0=balls[4].xyz; if(distance(P,b0)<2.6) for(int i=0;i<8;i++){ vec3 d=balls[i].xyz-P; float r=balls[i].w,l=max(length(d),r*.6); ao*=1.-clamp(d.y/l*r*r/(l*l),0.,.9); }
  vec3 c=lit(P,N,V,D,al,ao*mix(.55,1.,smoothstep(.1,.5,t.a)),gnd,(damp*.35+pud*.4)*(1.-white)); if(night>.5) c+=al*vec3(1.,.70,.40)*.9*(exp(-max(8.9-P.x,0.)*.30)+exp(-max(P.x+36.9,0.)*.30))*(abs(P.z+4.3)>34.?1.:.3);
  float nv=max(dot(N,V),.03),f0=mix(.040,.022,pud),F=f0+(1.-f0)*pow(1.-nv,5.)*(1.-ro*.75); if(wet>.05&&white<.9){ vec4 m=mv*vec4(P.x,mh,P.z,1.); vec2 mu=m.xy/m.w*.5+.5; float d1=textureLod(mir,clamp(mu,.002,.998),0.).a,dm=d1<.001?D:d1*6./max(1.-d1,.004),gap=max(dm-D,0.),far=gap/(gap+D*.45); mu+=n*vec2(.05,-.10)*(1.-ro)*far; vec3 r=textureLod(mir,clamp(mu,.002,.998),clamp(ro*6.5-.25,0.,5.)*sqrt(far)).rgb; c+=F*r*r*4.*mix(ao,1.,.3)*(1.-white)*smoothstep(.72,.45,ro); } else if(wet<=.05||white>=.9) c+=F*.35*ambient(vec3(0.,1.,0.))*gnd*ao*(1.-white);
  o=done(c,P,D,1.); }`,Rd="in vec4 mark; out vec4 M; "+Bi+"void main(){ P=position; Ng=vec3(0.,1.,0.); M=mark; gl_Position=projectionMatrix*viewMatrix*vec4(position,1.); }",Cd=_i+`in vec3 P,Ng; in vec4 M; out vec4 o; uniform float time; void main(){ float wh=floor((M.z+.5)/10.),k=M.z-wh*10.; vec4 g0=texture(tiles,vec3(P.xz*.04,13.)),g3=texture(tiles,vec3(P.xz*vec2(.013,.017)+.37,13.)); float way=wh>.5?smoothstep(.25,.62,abs(fract((P.x+(P.x<-15.?22.:2.6))/3.9)-.5)*2.+(g0.b-.5)*.9)*.95:smoothstep(2.6,.4,abs(P.x-.6+(g3.g-.5)*3.))*.75*.55,white=smoothstep(.28,.60,1.-way+(g0.g-.5)*.9-.03); if(P.x>4.6&&abs(P.z+4.3)<12.4) white*=smoothstep(6.4,4.8,P.x); if(wh>1.5) white=.8;
  float g=vn(P.xz*46.,4096.),g2=vn(P.xz*17.+3.,4096.),w=fwidth(M.x),dig,rim; if(k<.5){ float x=abs(M.x)*.15,e=.004+w*.15,d=abs(x-.075+(g2-.5)*.006); dig=smoothstep(.022+e,.018-e,d)*(.80+.40*g); rim=smoothstep(.016+e,.0,abs(d-.036))*(.4+.9*g2)*step(w,.5); }
  else if(k<1.5){ float y=M.y,r=length(vec2(M.x/(.80+.18*y),(abs(y)-.52)/.44*step(.52,abs(y)))); dig=smoothstep(1.02+w,.86-w,r)*(.62+.3*step(.42,fract(y*6.)))*mix(1.,.55,smoothstep(.25,.05,abs(y+.25))); rim=smoothstep(.22,.0,abs(r-1.10))*.7; }
  else { float r=length(M.xy)+(g2-.5)*.55+(g-.5)*.3; dig=smoothstep(1.,.25,r)*(.30+.50*smoothstep(.1,.9,g*.6+g2*.4)); rim=smoothstep(.25,.0,abs(r-.92))*.5; }
  float a=white*smoothstep(90.,45.,abs(time-M.w)); vec3 q=mix(vec3(1.),mix(vec3(.35,.38,.435),vec3(.22,.255,.27),smoothstep(.75,.35,white+(g-.5)*.4)),clamp(dig,0.,1.)*a)*(1.+.11*rim*a*(1.-dig)); o=vec4(.5*sqrt(q),0.); }`,xy="uniform vec4 rows[63]; in vec4 bi,wt; in vec3 rp; in vec2 vc; vec4 row(float r){ return rows[int(bi.x*3.+r)]*wt.x+rows[int(bi.y*3.+r)]*wt.y+rows[int(bi.z*3.+r)]*wt.z+rows[int(bi.w*3.+r)]*wt.w; }",tu=xy+"out vec3 R; out vec2 M; "+Bi+"void main(){ vec3 g=position*2.; float m=vc.x*12.75; vec4 p=vec4(g,1.); vec3 n=normal; vec4 a=row(0.),b=row(1.),c=row(2.); P=vec3(dot(a,p),dot(b,p),dot(c,p)); Ng=vec3(dot(a.xyz,n),dot(b.xyz,n),dot(c.xyz,n)); R=rp*2.; M=vec2(m,vc.y); gl_Position=projectionMatrix*viewMatrix*vec4(P,1.); }",Pd=_i+`in vec3 P,Ng,R; in vec2 M; out vec4 o; uniform float coat; uniform sampler2D skin;
void main(){ vec3 V0=cam-P; float D=length(V0); vec3 V=V0/D,N=normalize(Ng); if(dot(N,V)<0.) N=-N; float m=M.x,ao=M.y,sp=0.,sss=0.,fz=0.; vec3 al; vec4 nz=texture(tiles,vec3((R.xy+R.zy)*.9,13.)); float bl=nz.g-.47,e=smoothstep(.9,.35,D);
  if(m<1.9){ bool hood=m<.9; bool rib=fract(m)>.25; al=hood?vec3(.150,.148,.150):vec3(.085,.084,.085); al*=1.+bl*.5+(h21(floor((R.xy+R.zz)*1200.))-.5)*.24*e; if(rib){ float f=smoothstep(1.6,.5,D); al*=1.-.16*f+.20*f*sin(R.x*1250.); } else { float s=abs(R.z); al*=1.-.55*smoothstep(.0030,.0006,s); if(!hood) al=mix(al,vec3(.25,.245,.23)*(.62+.75*smoothstep(.30,.62,nz.g)),smoothstep(.0105,.0092,-R.z)*step(.0004,-R.z)); } { float gm=texture(tiles,vec3((R.xy+R.zy)*.62+.3,13.)).g; al*=mix(1.,.62,smoothstep(.44,.62,gm)); al=mix(al,vec3(.095,.082,.062)*(.7+.6*gm),clamp((hood?0.:smoothstep(.62,.05,R.y))*smoothstep(.36,.58,gm)*.75+smoothstep(.58,.70,gm)*.35,0.,1.)); } fz=1.; }
  else if(m<2.5){ vec4 q=texture(skin,R.xy); vec3 t=q.rgb*q.rgb; bool f=m>2.2; al=mix(vec3(dot(t,vec3(.33))),t,f?.86:.72)*(f?vec3(.88,.83,.82):vec3(.90,.84,.82)); sss=1.; sp=.12; if(f){ float hr=1.-smoothstep(.02,.07,dot(t,vec3(.33))),x=(R.x-.75)*2.; sp=(.10+.12*exp(-x*x*160.))*(1.-hr); sss=1.-hr; vec3 dx=dFdx(P),dy=dFdy(P),r1=cross(dy,N),r2=cross(N,dx); float dt=dot(dx,r1); N=normalize(abs(dt)*N-sign(dt)*(dFdx(q.a)*r1+dFdy(q.a)*r2)*.00022*smoothstep(1.4,.25,D)+N*1e-9); } }
  else if(m<3.5){ al=vec3(.032,.032,.036)*(1.+bl*1.4); al=mix(al,vec3(.13,.12,.11),smoothstep(.52,.70,nz.b)*smoothstep(.06,.16,R.y)*.6); al=mix(al,vec3(.33,.32,.29),step(.046,R.z)*step(abs(R.x),.0235)*step(.08,R.y)*step(R.y,.152)*step(.45,fract((R.y-.036)/.0145+.25))); }
  else if(m<4.5) al=vec3(.31,.295,.26)*(1.-.45*smoothstep(.0012,.0004,abs(R.z-.018))); else if(m<5.5) al=vec3(.33,.32,.295); else if(m<6.5){ float s1=vn(vec2(R.x*11.+R.z*13.7,R.y*2.2+R.z),4096.); if((1.-abs(2.*R.x-1.))*1.1+s1*.75-.42<smoothstep(.35,1.05,R.y)*.95+smoothstep(.22,0.,R.y)*.9) discard; al=vec3(.062,.040,.027)*(.55+1.1*s1)*(.75+.5*fract(R.z*.618)); sp=.16; }
  else if(m<7.5){ float r=length(R.xy),a=atan(R.y,R.x),k=clamp(r/.43,0.,1.),f1=vn(vec2(a*9.+20.,r*5.),4096.); vec3 ir=mix(vec3(.135,.088,.040),vec3(.075,.098,.080),smoothstep(.42,.70,k+(f1-.5)*.35))*(.7+.9*f1)*(1.-.75*smoothstep(.8,1.,k))*(1.25-.75*R.y/.43); ir=mix(ir,vec3(.004),smoothstep(.155,.135,r)); vec3 wh=mix(vec3(.46,.43,.405)*(1.-.35*smoothstep(.45,.95,r)),vec3(.40,.20,.17),smoothstep(.62,.95,abs(R.x))*.55); al=mix(ir,wh,smoothstep(.412,.452,r)); ao*=mix(.6,1.,smoothstep(.36,.02,R.y)); sp=.8; }
  else if(m<8.5){ if(D>2.4) discard; al=vec3(.014,.010,.008); } else al=vec3(.50);
  al*=.82; if(coat>.01&&(m<1.9||abs(m-3.)<.3)){ vec4 s1=texture(tiles,vec3((R.xy+R.zy)*.55,13.)); float up=N.y*(m<.9?1.05:.93)+(s1.b-.47)*.75+(vn((R.xy+R.zy)*210.,4096.)-.5)*.3,sc=smoothstep(1.16-.62*coat,1.34-.62*coat,up); al=mix(al,vec3(.62,.64,.68),sc*.9); ao=mix(ao,1.,sc*.4); } vec3 c=lit(P,N,V,D,al,ao*ao,portic(P,N)*hemmed(P,N)*mix(.8,1.,smoothstep(-.6,.7,N.y)),sp); if(fz>0.) c+=al*ambient(N)*.10*pow(1.-max(dot(N,V),0.),3.); if(sss>0.) c+=al*vec3(.5,.24,.16)*(night>.5?.03:.05); if(sp>.5) c+=.05*envAt(reflect(-V,N),2.); o=done(c,P,D,-1.); }`,eu="in vec2 vc; out vec3 L; out vec2 M; "+Bi+"void main(){ vec4 w=modelMatrix*vec4(position,1.); P=w.xyz; Ng=mat3(modelMatrix)*normal; L=position; M=vc; gl_Position=projectionMatrix*viewMatrix*w; }",Id=_i+`in vec3 P,Ng,L; in vec2 M; out vec4 o; void main(){ vec3 V0=cam-P; float D=length(V0); vec3 V=V0/D,N=normalize(Ng); if(dot(N,V)<0.) N=-N; float m=M.x,sp=0.; vec3 al; if(m<.5){ float pl=m/.45*7.,pk=floor(pl); al=pk==2.?vec3(.30,.05,.035):pk==4.?vec3(.05,.10,.16):mix(vec3(.47,.33,.19),vec3(.36,.24,.14),fract(pk*.5)*2.); al*=(.72+.5*vn(vec2(L.z*160.,pl*2.),4096.))*mix(1.,.35,smoothstep(.40,.60,vn(vec2(L.z*26.,3.),4096.))); } else if(m<1.5) al=vec3(.022)+.05*vn(L.xz*900.,4096.)+.05*smoothstep(.55,.8,fb(L.xz*7.,4096.,3)); else if(m<2.5){ al=mix(vec3(.03,.12,.085),vec3(.56,.50,.40),step(.5,fract(L.z*2.2+L.x*1.6))); al=mix(al,vec3(.44,.32,.20),smoothstep(.52,.60,vn(vec2(L.x*22.,L.z*130.),4096.))*.8); sp=.2; } else if(m<3.5){ float g=vn(L.xz*60.+L.yy*40.,999.); al=vec3(.105)*(.6+.7*g); sp=.35+.7*g; } else if(m<4.5){ float r=length(L.yz),an=atan(L.y,L.z); al=vec3(.37,.345,.275)*(.7+.5*vn(L.yz*50.,999.)); al=mix(al,vec3(.13,.11,.09),smoothstep(.0245,.0262,r)*.75); al=mix(al,vec3(.035),.85*step(.011,abs(L.x))*step(abs(r-.0170),.0013)*step(.45,fract(an*2.2+floor(an*1.1)*.3))*step(.35,fract(an*.4775))); sp=.05; } else if(m<5.5){ al=vec3(fract(m)>.1?.02:.12); sp=fract(m)>.1?.1:.6; } else { al=vec3(.17,.022,.016); sp=.08; }
  vec3 c=lit(P,N,V,D,al*.85,M.y,portic(P,N)*hemmed(P,N),sp*.6); if(sp>.5) c+=.15*M.y*hemmed(P,N)*envAt(reflect(-V,N),3.); o=done(c,P,D,-1.); }`,nu="in vec3 rp; out vec3 R; "+Bi+"uniform float time; void main(){ P=position+vec3(sin(time*1.3+position.x*2.+position.y),sin(time*1.7+position.z*3.)*.5,cos(time*1.1+position.z*2.))*.02; Ng=normal; R=rp; gl_Position=projectionMatrix*viewMatrix*vec4(P,1.); }",Ld=_i+"in vec3 P,Ng,R; out vec4 o; uniform sampler2D leaf; void main(){ vec4 t=texture(leaf,R.xy); if(t.a<.35||vn(P.xz*.8+vec2(P.y*.4,3.),4096.)>ru.w*1.02||abs(P.x+12.2)<2.&&abs(P.z+9.2)<(1.2+2.4*ru.y)*min(ru.y*3.,1.)+(vn(P.zy*1.7,4096.)-.5)*2.) discard; vec3 V0=cam-P; float D=length(V0); vec3 V=V0/D,N=normalize(Ng); float d=fract(R.z),v=floor(R.z)/8.; vec3 al=t.rgb*t.rgb*mix(vec3(.62,.72,.60),vec3(1.25,.98,.62),v); if(abs(P.x+12.2)<1.12&&P.y<2.35&&P.z<5.8&&P.z>-24.8) d*=.35; else al=mix(al,vec3(.8,.82,.86),snow*.35); vec3 c=lit(P,N,V,D,al,d,1.,0.); c+=al*vec3(1.,1.05,.45)*SUN*.05*d*pow(max(dot(-V,S),0.)*.5+.5,2.); o=done(c,P,D,1.); }",Dd=_i+Za+gd+`in vec3 P,Ng,R; out vec4 o; void main(){ vec3 V0=cam-P; float D=length(V0); vec3 V=V0/D,N=normalize(Ng); if(dot(N,V)<0.) N=-N; vec2 q=abs(N.z)>.72?P.xy:P.zy; float id=floor(R.z),h=h11(id*1.37+.7); vec2 u=R.xy; float ed=min(min(u.x,1.-u.x),min(u.y,1.-u.y)*1.2); vec3 g=vor(q*vec2(2.3,1.9)+h*40.+(nz(q*.37+h).rg-.5)*.6,4096.); float big=nz(q*.1+R.z*.37).r-.02,amt=h<.72-.30*ru.x?-1.:h<.90-.20*ru.x?.62:1.15; if(charred(P,big,nz(q).r)>.3||h11(g.z*91.+h*7.)<amt*smoothstep(0.,.13,ed-.02*g.z)) discard;
  float ds=clamp(smoothstep(.30,.72,big+.12)+.55*smoothstep(.35,0.,u.y)+.12,0.,1.); vec3 al=mix(vec3(.012,.013,.013),vec3(.15,.135,.105)*(.7+.6*nz(q).r),ds*.85); al=mix(al,vec3(.42,.44,.43),smoothstep(.030,.008,g.y-g.x)*step(-.5,amt)*.7); al=mix(al,mossy(q,.5),smoothstep(.62,.72,big+.35*smoothstep(.3,0.,u.y))*.8); vec3 c=lit(P,N,V,D,al,.85,1.,0.); c+=(.04+.96*pow(1.-max(dot(N,V),.03),5.))*(1.-.8*ds)*envAt(reflect(-V,N),1.); o=done(c,P,D,1.); }`,Ud="uniform mat4 viewMatrix,projectionMatrix; uniform float f,night; in vec3 position; out float B; void main(){ gl_Position=projectionMatrix*viewMatrix*vec4(position,1.); float s=.040*f/gl_Position.w; gl_PointSize=max(s,1.6); if(night<.5&&s<2.2) gl_Position=vec4(2.,2.,2.,1.); B=min(1.,s*s/2.56)*mix(.9,9.,night); }",Nd=yi+"in float B; out vec4 o; void main(){ vec2 q=gl_PointCoord-.5; if(dot(q,q)>.25) discard; o=vec4(sqrt(clamp(vec3(1.,.90,.72)*B,0.,4.)*.25),.8); }",zd="uniform mat4 viewMatrix,projectionMatrix; uniform vec3 cam; uniform float f,time; in vec3 position; out float B; void main(){ vec3 bx=vec3(16.,9.,16.),p=position*bx; p+=vec3(sin(time*.7+position.y*40.)*.5+time*.5+sin(time*.23)*2.2+sin(time*.61+position.z*2.)*.6,-time*(1.1+position.x*.7)+sin(time*.9+position.z*30.)*.12,cos(time*.6+position.x*40.)*.5+sin(time*.17+1.)*1.8+sin(time*.47+position.x*2.)*.5); p=mod(p-cam+bx*.5,bx)-bx*.5+cam; gl_Position=projectionMatrix*viewMatrix*vec4(p,1.); float s=(.016+.014*position.z)*f/max(gl_Position.w,.2)*smoothstep(.25,1.6,gl_Position.w); gl_PointSize=clamp(s,1.4,40.); B=min(1.,s*s/2.)*step(0.,p.y); }",Fd=yi+"uniform float night; in float B; out vec4 o; void main(){ vec2 q=gl_PointCoord-.5; float a=smoothstep(.25,.05,dot(q,q))*B*.85; if(a<.02) discard; o=vec4(vec3(mix(.50,.26,night)),a); }",Od=yi+"uniform vec3 S,cam; uniform float night,mood; uniform sampler2D dome; in vec3 P; out vec4 o; void main(){ vec3 d=normalize(P-cam),e=textureLod(dome,eq(d),0.).rgb,c=e*e*4.; float k=max(dot(d,S),0.); if(mood!=1.) c+=(1.-night)*vec3(1.,.72,.44)*(4.*smoothstep(.9996,.9999,k)+2.*pow(k,900.)); o=vec4(sqrt(clamp(c,0.,4.)*.25),.99); }",Bd=yi+"uniform vec3 cam; uniform sampler2D env; in vec3 P; out vec4 o; void main(){ o=vec4(textureLod(env,eq(normalize(P-cam)),3.).rgb,.985); }",iu=Bi+"void main(){ vec4 w=modelMatrix*vec4(position,1.); P=w.xyz; Ng=normal; gl_Position=projectionMatrix*viewMatrix*w; }",su=yi+"out vec4 o; void main(){ o=vec4(1.); }",kd=yi+`uniform sampler2D scn; uniform vec4 lens,fx,th,thc,g0,g1,g2,g3,sa; uniform vec2 res,tanS; uniform mat4 inv,prev; uniform vec3 cam; uniform float expo,time,noise,night,mode; out vec4 o;
vec3 ray(vec2 q){ float r=length(q),a=r/lens.x*lens.y,k=sin(a)/max(r,1e-5); return vec3(q.x*k,q.y*k,-cos(a)); }
vec3 S2(vec2 u,float l){ vec3 c=textureLod(scn,clamp(u,.001,.999),l).rgb; return c*c*4.; }
void main(){ vec2 fu=gl_FragCoord.xy/res; float line=floor(gl_FragCoord.y); if(mode>.5){ fu.x+=(h11(line+floor(time*50.)*3.)-.5)*.0008; float hs=smoothstep(6.,1.,line); fu.x+=hs*(.02+.02*h11(floor(time*25.)))*.6; }
  vec2 q=(fu-.5-vec2(lens.z,-lens.w))*vec2(1.,res.y/res.x); float rr=length(q)/lens.x; vec2 qf=q; if(fx.z>0.) for(int i=0;i<3;i++){ vec2 h=h22(vec2(float(i)*3.1,8.7)); float r=.010+.016*h11(float(i)*5.3),a=h.x*6.283; vec2 d=q-vec2(cos(a),-sin(a))*(.32+.60*h.y)*lens.x; float l=length(d)/r; if(l<1.) qf-=d*(1.-l*l)*.28*fx.z; }
  vec3 c=vec3(0.),b=vec3(0.); float inn=1.-smoothstep(.97,1.03,rr); if(rr<1.08){ float k=min(rr,.999)/max(rr,1e-4); vec3 d=ray(qf*k); vec2 u0=d.xy/-d.z/tanS; float al=textureLod(scn,u0*.5+.5,0.).a; vec2 vel=vec2(0.); if(al>.002&&fx.x>0.){ float D=min(al*6./max(1.-al,.004),400.); vec4 p=prev*vec4(cam+(inv*vec4(d,0.)).xyz*D,1.); vel=(p.xy/max(p.w,.01)-u0)*fx.x; vel*=min(1.,.25/max(length(vel*tanS),1e-4)); }
    float j=fract(52.9829189*fract(dot(gl_FragCoord.xy+time*60.,vec2(.06711056,.00583715))))-.5,ed=smoothstep(.55,1.,rr),soft=.0010+.005*ed*ed+th.w*.02*exp(-dot(q-vec2(thc.w*.22,-.25),q-vec2(thc.w*.22,-.25))*55.); vec3 w=vec3(0.);
    for(int i=0;i<6;i++){ float t=(float(i)+.5+j)/6.,tc=(float((i*4+1)%6)+.5)/6.-.5,a=float(i)*2.39996+j*6.28; vec2 u=u0*(1.+fx.y*rr*rr*tc*2.)+vel*t+vec2(cos(a),sin(a))*soft; if(al>.15&&textureLod(scn,clamp(u*.5+.5,.001,.999),0.).a<.15) u=u0+(u-u0-vel*t); vec3 ww=vec3(.35+max(0.,tc*2.),.35+max(0.,1.-abs(tc*3.2)),.35+max(0.,-tc*2.)); c+=S2(u*.5+.5,.3)*ww; w+=ww; } c/=w; vec2 m=u0*.5+.5; b=S2(m,3.5)*.35+(S2(m+vec2(.02,.012),5.)+S2(m-vec2(.02,.012),5.)+S2(m+vec2(-.014,.022),5.))*.117+(S2(m+vec2(.05,-.03),6.)+S2(m-vec2(.05,-.03),6.))*.15; c*=1.-.40*smoothstep(.35,1.,rr); b*=1.-.4*smoothstep(.35,1.,rr); }
  if(th.z>.001){ vec2 tp=vec2(th.x,-th.y),ab=vec2(thc.w*.80,-.62)-tp; float s=clamp(dot(q-tp,ab)/dot(ab,ab),0.,1.),l=length(q-tp-ab*s)-(.115+.05*s),m=1.-smoothstep(-.050,.045,l),rim=smoothstep(-.085,.02,l); c=mix(c,thc.rgb*(.62+.38*smoothstep(.1,-.12,tp.y-q.y))*mix(vec3(1.),vec3(1.25,.72,.58),rim),m); }
  c*=inn; c+=b*mix(.05,.14,inn)+(b*vec3(.13,.075,.045)+vec3(.003,.002,.001))*(1.-inn)*smoothstep(1.35,1.,rr);
  if(sa.z>.5){ vec2 s0=vec2(sa.x,1.-sa.y); vec2 dq=(s0-.5-vec2(lens.z,-lens.w))*vec2(1.,res.y/res.x); vec3 sd=ray(dq); float on=smoothstep(1.2,3.6,dot(S2(sd.xy/-sd.z/tanS*.5+.5,1.),vec3(.3,.6,.1))); vec2 d=(fu-s0)*vec2(1.,.75); float r=length(d),an=atan(d.y,d.x); c+=on*vec3(1.,.34,.22)*(.55*exp(-r*11.)+.5*exp(-r*30.)*(.6+.4*cos(an*6.))); vec2 m=vec2(.5)+vec2(lens.z,-lens.w),g=(fu-(m-(s0-m)*.72))*vec2(1.,.75); c+=on*vec3(.10,.75,.30)*(.42*exp(-dot(g,g)*900.)+.13*exp(-dot(g*vec2(.6,1.),g)*120.)); }
  float La=dot(b,vec3(.299,.587,.114))*expo; c*=expo*g0.x*(1.+g0.y/(1.+pow(La/.16,1.5))); vec3 kn=vec3(.62); c=mix(c,kn+(1.-exp(-(c-kn)/.60))*.52,vec3(greaterThan(c,kn))); c=pow(max(c,0.),vec3(.47)); c=max(c-g1.w,0.)/(1.-g1.w); c=mix(c,c*c*(3.-2.*c),g0.z); { float y=dot(c,vec3(.299,.587,.114)); c*=mix(g1.rgb,g2.rgb,smoothstep(.08,.62,y)); } c=g3.rgb+c*(vec3(.985)-g3.rgb);
  float Y=dot(c,vec3(.299,.587,.114)),cb=(c.b-Y)*.564,cr=(c.r-Y)*.713,sat=mix(1.18,1.05,night)*(1.-.55*smoothstep(.80,1.,Y)); cb*=sat*g0.w; cr=cr*sat*g0.w+max(cb,0.)*g2.w;
  vec2 s=floor(gl_FragCoord.xy)+vec2(fract(time*7.13)*911.,fract(time*3.71)*577.); float n=(h21(vec2(floor(s.x*.5),s.y))*1.3+h21(s+31.)*.35+vn(s*vec2(.22,.45),4096.)*.7-1.175)*noise*(.014+.026*(1.-Y)); vec2 cn=(h22(floor(s*vec2(.16,.5)))-.5)*noise*.040; Y=clamp(Y+n,0.,1.); cb+=cn.x; cr+=cn.y; if(mode>.5) Y*=1.-.02*mod(line,2.); o=vec4(clamp(vec3(Y+cr*1.403,Y-cb*.344-cr*.714,Y+cb*1.773),0.,1.),1.); }`;var Un=Uint8Array,Tr=Uint16Array,_y=Int32Array,Vd=new Un([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),Gd=new Un([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),by=new Un([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),Hd=function(i,t){for(var e=new Tr(31),n=0;n<31;++n)e[n]=t+=1<<i[n-1];for(var s=new _y(e[30]),n=1;n<30;++n)for(var r=e[n];r<e[n+1];++r)s[r]=r-e[n]<<5|n;return{b:e,r:s}},Wd=Hd(Vd,2),qd=Wd.b,My=Wd.r;qd[28]=258,My[258]=28;var Xd=Hd(Gd,0),wy=Xd.b,F2=Xd.r,au=new Tr(32768);for(_e=0;_e<32768;++_e)ki=(_e&43690)>>1|(_e&21845)<<1,ki=(ki&52428)>>2|(ki&13107)<<2,ki=(ki&61680)>>4|(ki&3855)<<4,au[_e]=((ki&65280)>>8|(ki&255)<<8)>>1;var ki,_e,yo=function(i,t,e){for(var n=i.length,s=0,r=new Tr(t);s<n;++s)i[s]&&++r[i[s]-1];var a=new Tr(t);for(s=1;s<t;++s)a[s]=a[s-1]+r[s-1]<<1;var o;if(e){o=new Tr(1<<t);var c=15-t;for(s=0;s<n;++s)if(i[s])for(var h=s<<4|i[s],f=t-i[s],u=a[i[s]-1]++<<f,l=u|(1<<f)-1;u<=l;++u)o[au[u]>>c]=h}else for(o=new Tr(n),s=0;s<n;++s)i[s]&&(o[s]=au[a[i[s]-1]++]>>15-i[s]);return o},_o=new Un(288);for(_e=0;_e<144;++_e)_o[_e]=8;var _e;for(_e=144;_e<256;++_e)_o[_e]=9;var _e;for(_e=256;_e<280;++_e)_o[_e]=7;var _e;for(_e=280;_e<288;++_e)_o[_e]=8;var _e,Yd=new Un(32);for(_e=0;_e<32;++_e)Yd[_e]=5;var _e;var Sy=yo(_o,9,1);var Ty=yo(Yd,5,1),ru=function(i){for(var t=i[0],e=1;e<i.length;++e)i[e]>t&&(t=i[e]);return t},ai=function(i,t,e){var n=t/8|0;return(i[n]|i[n+1]<<8)>>(t&7)&e},ou=function(i,t){var e=t/8|0;return(i[e]|i[e+1]<<8|i[e+2]<<16)>>(t&7)},Ay=function(i){return(i+7)/8|0},Ey=function(i,t,e){return(t==null||t<0)&&(t=0),(e==null||e>i.length)&&(e=i.length),new Un(i.subarray(t,e))};var Ry=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","extra field too long","date not in range 1980-2099","filename too long","stream finishing","invalid zip data"],ci=function(i,t,e){var n=new Error(t||Ry[i]);if(n.code=i,Error.captureStackTrace&&Error.captureStackTrace(n,ci),!e)throw n;return n},Cy=function(i,t,e,n){var s=i.length,r=n?n.length:0;if(!s||t.f&&!t.l)return e||new Un(0);var a=!e,o=a||t.i!=2,c=t.i;a&&(e=new Un(s*3));var h=function(ue){var Zt=e.length;if(ue>Zt){var pt=new Un(Math.max(Zt*2,ue));pt.set(e),e=pt}},f=t.f||0,u=t.p||0,l=t.b||0,d=t.l,v=t.d,x=t.m,p=t.n,g=s*8;do{if(!d){f=ai(i,u,1);var T=ai(i,u+1,3);if(u+=3,T)if(T==1)d=Sy,v=Ty,x=9,p=5;else if(T==2){var S=ai(i,u,31)+257,A=ai(i,u+10,15)+4,L=S+ai(i,u+5,31)+1;u+=14;for(var M=new Un(L),_=new Un(19),w=0;w<A;++w)_[by[w]]=ai(i,u+w*3,7);u+=A*3;for(var I=ru(_),P=(1<<I)-1,F=yo(_,I,1),w=0;w<L;){var O=F[ai(i,u,P)];u+=O&15;var b=O>>4;if(b<16)M[w++]=b;else{var U=0,X=0;for(b==16?(X=3+ai(i,u,3),u+=2,U=M[w-1]):b==17?(X=3+ai(i,u,7),u+=3):b==18&&(X=11+ai(i,u,127),u+=7);X--;)M[w++]=U}}var B=M.subarray(0,S),st=M.subarray(S);x=ru(B),p=ru(st),d=yo(B,x,1),v=yo(st,p,1)}else ci(1);else{var b=Ay(u)+4,y=i[b-4]|i[b-3]<<8,C=b+y;if(C>s){c&&ci(0);break}o&&h(l+y),e.set(i.subarray(b,C),l),t.b=l+=y,t.p=u=C*8,t.f=f;continue}if(u>g){c&&ci(0);break}}o&&h(l+131072);for(var ct=(1<<x)-1,gt=(1<<p)-1,At=u;;At=u){var U=d[ou(i,u)&ct],Ft=U>>4;if(u+=U&15,u>g){c&&ci(0);break}if(U||ci(2),Ft<256)e[l++]=Ft;else if(Ft==256){At=u,d=null;break}else{var tt=Ft-254;if(Ft>264){var w=Ft-257,K=Vd[w];tt=ai(i,u,(1<<K)-1)+qd[w],u+=K}var dt=v[ou(i,u)&gt],it=dt>>4;dt||ci(3),u+=dt&15;var st=wy[it];if(it>3){var K=Gd[it];st+=ou(i,u)&(1<<K)-1,u+=K}if(u>g){c&&ci(0);break}o&&h(l+131072);var Mt=l+tt;if(l<st){var Ot=r-st,Nt=Math.min(st,Mt);for(Ot+l<0&&ci(3);l<Nt;++l)e[l]=n[Ot+l]}for(;l<Mt;++l)e[l]=e[l-st]}}t.l=d,t.p=At,t.b=l,t.f=f,d&&(f=1,t.m=x,t.d=v,t.n=p)}while(!f);return l!=e.length&&a?Ey(e,0,l):e.subarray(0,l)};var Py=new Un(0);var Iy=function(i){(i[0]!=31||i[1]!=139||i[2]!=8)&&ci(6,"invalid gzip data");var t=i[3],e=10;t&4&&(e+=(i[10]|i[11]<<8)+2);for(var n=(t>>3&1)+(t>>4&1);n>0;n-=!i[e++]);return e+(t&2)},Ly=function(i){var t=i.length;return(i[t-4]|i[t-3]<<8|i[t-2]<<16|i[t-1]<<24)>>>0};function Zd(i,t){var e=Iy(i);return e+8>i.length&&ci(6,"invalid gzip data"),Cy(i.subarray(e,-8),{i:2},t&&t.out||new Un(Ly(i)),t&&t.dictionary)}var Dy=typeof TextDecoder<"u"&&new TextDecoder,Uy=0;try{Dy.decode(Py,{stream:!0}),Uy=1}catch{}var $d=(i,t)=>{let e=i*Math.PI/180,n=t*Math.PI/180;return new N(Math.sin(n)*Math.cos(e),Math.sin(e),-Math.cos(n)*Math.cos(e))},Ka={afternoon:{sun:$d(5.2,53.5),light:[8.4,4.9,2.5,0],expo:1.55,noise:1,fog:1},night:{sun:$d(60,40),light:[0,0,0,1],expo:1.5,noise:1.35,fog:1}},Ja={"Grim tape":{afternoon:[1.38,.95,.8,.72,1,.97,1.02,.045,1.015,1,.955,.06,.08,.066,.08,1.15],night:[1.28,.7,.82,.6,.99,.98,1.05,.045,1.01,1,.97,.05,.07,.058,.07,1.15]},"Worn tape":{afternoon:[1.05,.9,.55,.26,1.1,1.01,.8,.03,1.06,1.02,.85,0,.11,.092,.066,1.2],night:[1.05,.7,.55,.28,1.08,1.02,.82,.035,1.06,1.02,.85,0,.095,.08,.058,1.2]},"Warm tape":{afternoon:[1.36,1.1,.6,1,1.02,1.02,.92,.045,1.04,1,.93,.18,.06,.05,.05,.7],night:[1.22,.8,.62,.85,.94,.99,1.08,.05,1.02,.995,.97,.1,.055,.046,.052,.7]}},Qa=Object.keys(Ja),Vi={wet:{name:"After rain",wet:.62,snow:0,mood:0,fog:1},dry:{name:"Dry",wet:0,snow:0,mood:0,fog:.7},snow:{name:"Snow",wet:.18,snow:1,mood:1,fog:2.2}},ja=Object.keys(Vi),Kd=(i,t)=>{let e=Ka[i]||Ka.afternoon,n=Vi[t]||Vi.wet;return e.light[3]<.5?n.mood===1?{...e,light:[.5,.46,.44,0],expo:.8,noise:1,fog:n.fog}:{...e,fog:e.fog*n.fog}:{...e,fog:e.fog*n.fog,expo:e.expo*(n.snow?.72:1)}};var Gi=(i,t,e=1)=>{let n=i.attributes.position.count,s=new Float32Array(n*2);for(let r=0;r<n;r++)s[r*2]=t,s[r*2+1]=e;return i.setAttribute("vc",new kt(s,2)),i.deleteAttribute("uv"),i},tc=i=>{let t=[],e=[],n=[],s=[],r=0;for(let o of i){let c=o.attributes.position,h=o.attributes.normal,f=o.attributes.vc;for(let u=0;u<c.count;u++)t.push(c.getX(u),c.getY(u),c.getZ(u)),e.push(h.getX(u),h.getY(u),h.getZ(u)),n.push(f.getX(u),f.getY(u));if(o.index)for(let u=0;u<o.index.count;u++)s.push(o.index.getX(u)+r);else for(let u=0;u<c.count;u++)s.push(u+r);r+=c.count}let a=new se;return a.setAttribute("position",new ce(t,3)),a.setAttribute("normal",new ce(e,3)),a.setAttribute("vc",new ce(n,2)),a.setIndex(s),a},hs=(i,t,e,n,s,r,a=0)=>Gi(new Ds(i,t,e).translate(n,s,r),a);var bi={z:-4.3,bay:4.49,wall:9,col:4.9};function jd(i,t=!1){let e=new Uint32Array(i,0,8),n=[],s=32,r=a=>a+3&-4;for(let a=0;a<4;a++){let o=e[a*2],c=e[a*2+1],h=s,f=h+r(o*12);if(s=f+r(c*2),a>1!==t)continue;let u=new DataView(i,h,o*12),l=new Float32Array(o*3),d=new Float32Array(o*3),v=new Float32Array(o*2);for(let p=0;p<o;p++){for(let g=0;g<3;g++)l[p*3+g]=u.getInt16(p*12+g*2,!0)/65534,d[p*3+g]=u.getInt8(p*12+6+g)/127;v[p*2]=u.getUint8(p*12+9)/20,v[p*2+1]=u.getUint8(p*12+10)/255}let x=new se;x.setAttribute("position",new kt(l,3)),x.setAttribute("normal",new kt(d,3)),x.setAttribute("vc",new kt(v,2)),x.setIndex(new kt(new Uint16Array(i.slice(f,f+c*2)),1)),n.push(x)}return{deck:n[0],wheel:n[1],at:[-.181,.181].flatMap(a=>[-.0885,.0885].map(o=>[o,.026,a]))}}var Wi=[-2.4,-14,-22,-32],cu=[-232,-280],yn=-291,Nn=72,nc=[[31,42],[-48,-39],[-138.5,-126.5],[-231,-219]],Hi=1.5,fs={w:[[29.7,43],[-51,-38.2],[-138.6,-126.4],[-231.2,-218.6],[-292,-281]],e:[[29.7,43],[-69.6,-62.4],[-138.6,-126.4],[-231.2,-218.6],[-292,-281]]},Er=45,bo=[{n:"larkin",z:-47},{n:"gray",z:-109},{n:"obrien",z:-143},{n:"oconnell",z:-196}],Yn=-18.1,Rr=36,lu=(i,t,e,n,s,r="granite")=>({x0:i,x1:t,z0:e,z1:n,y:s,kind:r}),Fs=(i,t,e)=>lu(Yn-t,Yn+t,i-t,i+t,e,"step"),Ue=(i,t,e,n=0,s=0)=>({k:i,x:t,z:e,l:n,v:s}),ic=[Ue("pipe",1,-13.5,7),Ue("chips",.3,-27.5),Ue("cases",.5,-35),Ue("sofa",1.25,-62.5,2.1),Ue("mattress",.9,-76,2),Ue("tree",.4,-86),Ue("kegs",.9,-101,4.2),Ue("santa",.6,-114),Ue("pallets",.7,-151,3.6),Ue("sofa",1.3,-166,2.1,1),Ue("chips",.4,-182),Ue("cases",.4,-193),Ue("kegs",.8,-209,4.2),Ue("kayak",.5,-243,4.4),Ue("chips",.8,-263),Ue("santa",.6,-272),Ue("tree",-17.6,-100),Ue("kegs",-16,-118,3.6),Ue("mattress",-19.6,-160,2),Ue("pipe",-8.4,-62,7),Ue("sofa",-26,-90,2.1),Ue("pallets",-34.4,-25,3.6),Ue("kegs",-34.3,-100,4.2)],np=[[.1,-8.4],[2.3,-8.8],[2.4,-18.4],[.2,-18.8],[-.1,-119],[1.2,-121],[-.1,-123],[1.2,-125],[-7.2,-57],[-9.7,-57.2],[-7.2,-67],[-9.6,-66.8],[.2,-237],[1.4,-238.6],[-15.4,-114]],ip=[[-.05,-27.2],[.7,-27.9],[.35,-26.9],[.9,-27.2],[0,-182.4],[.75,-181.6],[.5,-182.6],[.4,-263.4],[1.15,-262.6],[.75,-262.4],[-11.4,-1.5,3.3],[-12.9,-2.2,3.3],[-11.5,-14.2,3.3],[-13,-15,3.3],[1.9,9.5],[2.3,10.1],[-6.3,3.4],[-5.8,2.7],[-6.9,2.9],[Yn,-196.1,11.25],[Yn,-46.95,5.55]],Cr=[Fs(-47,1.5,.34),Fs(-109,1.9,.2),Fs(-109,1.45,.4),Fs(-143,1.9,.2),Fs(-143,1.45,.4),Fs(-196,3.7,.18),Fs(-196,3.1,.36)],Le=[],hu=[],us=(i,t,e,n,s,r,a,o=!1)=>{let c=Math.hypot(e-i,n-t);hu.push({ax:i,az:t,ux:(e-i)/c,uz:(n-t)/c,len:c,y:s,nx:r,nz:a,rail:o})};{let i=[Nn+90,...nc.flatMap(t=>[t[1]+Hi,t[0]-Hi]),yn-60];for(let[t,e]of[[-2.4,-1],[-14,1],[-22,-1],[-32,1]])for(let n=0;n<i.length;n+=2)us(t,i[n],t,i[n+1],0,e,0)}for(let i of Cr)us(i.x0,i.z1,i.x0,i.z0,i.y,-1,0),i.kind!=="none"&&(us(i.x1,i.z1,i.x1,i.z0,i.y,1,0),i.x1-i.x0>1.5&&(us(i.x0,i.z0,i.x1,i.z0,i.y,0,-1),us(i.x0,i.z1,i.x1,i.z1,i.y,0,1)));for(let i of ic){let{x:t,z:e,l:n}=i,s=(a,o,c,h,f="prop")=>Cr.push(lu(t+a,t+o,e-c/2,e+c/2,h,f)),r=(a,o,c,h=-1)=>us(t+a,e+n/2,t+a,e-n/2,o,h,0,c);i.k==="pipe"&&(s(-.1,.1,n,.335),s(1.9,2.05,4.3,1.05),r(0,.335,!0)),i.k==="kegs"&&(s(-.1,.1,n,.405),r(0,.405,!0)),i.k==="kayak"&&(s(-.12,.12,n*.92,.35),r(0,.35,!0)),i.k==="sofa"&&(s(-.3,.32,n,.41),s(.32,.56,n,.82),r(-.3,.41,!1)),i.k==="pallets"&&(s(-.4,.4,n,.29),r(-.4,.29,!1),r(.4,.29,!1,1)),i.k==="mattress"&&s(-.7,.7,n,.19,"soft"),i.k==="santa"&&s(-.7,.8,.62,.3,"soft"),i.k==="tree"&&s(-.75,.85,.62,.36,"soft"),i.k==="cases"&&s(-.8,1,.44,.25)}var nn={x:-12.2,w:1.2,top:3.3,n:6,s:-25,dip:-18,low:2.52},Je=nn.x,Ar=(i,t,e,n,s="roof",r=1.2)=>({x0:Je-r,x1:Je+r,z0:i,z1:t,y0:e,y1:n,k:s}),sc=[Ar(4.4,16.4,3.3,-.12,"ramp",1),Ar(-35.4,-23.4,-.12,2.67,"ramp",1)],rc=[[.5,-31.9,1.6,.4],[.4,-83,1.6,.42],[.6,-110.9,1.6,.42],[.4,-178.9,1.6,.36],[.4,-190.3,1.6,.38],[-7.2,-21,1.9,.55],[-7.6,-80,1.9,.55],[-27,-58,1.9,.55],[-18,-84,1.6,.42]],oc=[Ar(nn.dip,4.4,3.3,3.3),Ar(-23.4,nn.dip,2.67,3.3),Ar(4.4,nn.n,2.6,3.3),Ar(nn.s,-23.4,2,2.67),...sc,...rc.map(([i,t,e,n])=>{let s=i<-2.4&&i>-14||i<-22?-.12:0;return{x0:i-.62,x1:i+.62,z0:t-e,z1:t,y0:s+n,y1:s,k:"kick"}})];oc[2].y0=3.3;oc[2].y1=2.6;for(let i of[-1,1])us(Je+i*1.1,4.2,Je+i*1.1,nn.dip,3.3,i,0);var He={x:Je+.55,z0:-10.4,z1:-7,y:3.62};Cr.push(lu(He.x-.3,He.x+.3,He.z0,He.z1,He.y,"vent"));for(let i of[-1,1])us(He.x+i*.3,He.z1,He.x+i*.3,He.z0,He.y,i,0);var uu=Cr,ac=oc,Pr=i=>{uu=Cr.filter(t=>t.z0<i+9&&t.z1>i-9),ac=oc.filter(t=>t.z0<i+9&&t.z1>i-9)},ec=(i,t)=>i.y0+(i.y1-i.y0)*(t-i.z0)/(i.z1-i.z0),fu=(i,t)=>{let e=null,n=-9;for(let s of ac)i>s.x0&&i<s.x1&&t>=s.z0&&t<s.z1&&ec(s,t)>n&&(e=s,n=ec(s,t));return e},Ir=(i,t)=>{let e=fu(i,t);return e?(e.y1-e.y0)/(e.z1-e.z0):0},ep=i=>{for(let t of nc)if(i>t[0]-Hi&&i<t[1]+Hi)return-.12*Math.max(0,t[0]-i,i-t[1])/Hi;return-.12},Xt=(i,t)=>{let e=i>-2.4?0:i>-14?ep(t):i>-22?0:i>-32?ep(t):0;for(let n of uu)i>n.x0&&i<n.x1&&t>n.z0&&t<n.z1&&n.y>e&&(e=n.y);for(let n of ac)i>n.x0&&i<n.x1&&t>=n.z0&&t<n.z1&&(e=Math.max(e,ec(n,t)));return e},Mi=(i,t)=>{if(i<=8.45&&i>=-36.45)return!1;if(i>9+Er||i<-37-Er)return!0;for(let e of fs[i>0?"w":"e"])if(t>e[0]+.15&&t<e[1]-.15)return!1;return!0},li=(i,t)=>{if(i.y!==void 0&&i.x<Je+1.8&&i.x>Je-1.8)for(let a of ac){if(a.k==="kick"||i.z<a.z0||i.z>a.z1)continue;let o=i.x-Je,c=(a.x1-a.x0)/2+t;Math.abs(o)<c&&i.y<ec(a,i.z)-.3&&(i.x=Je+(o<0?-c:c))}let e=8.9-t,n=-36.9+t;if(i.x<=e&&i.x>=n)return;let s=i.x>0,r=s?i.x-e:n-i.x;for(let a of fs[s?"w":"e"]){let o=a[0]+t,c=a[1]-t;if(i.z>=o&&i.z<=c)return;let h=Math.max(o-i.z,i.z-c);if(h<1.2&&h<r){i.z=i.z<o?o:c;return}}i.x=s?e:n},sp=(i,t)=>uu.some(e=>e.kind==="soft"&&i>e.x0&&i<e.x1&&t>e.z0&&t<e.z1);var cc=180,lc=-345,hc=-231.4,uc=-280.6,rp=i=>{let t=[],e=[],n=[];for(let[r,a,o]of i)for(let c=0;c+1<o.length;c++){let h=t.length/3,[f,u]=o[c],[l,d]=o[c+1];t.push(r,u,f,a,u,f,r,d,l,a,d,l);for(let v=0;v<4;v++)e.push(0,1,0);n.push(h,h+1,h+2,h+1,h+3,h+2)}let s=new se;return s.setAttribute("position",new ce(t,3)),s.setAttribute("normal",new ce(e,3)),s.setIndex(n),s};function ap(){let i=[],t=[],e=(n,s,r,a,o=0)=>[n,s,[[r,o],[a,o]]];i.push(e(-2.1,90,cc,hc),e(-2.1,9.2,hc,uc),e(-2.1,90,uc,lc),e(-120,-32.3,cc,hc),e(-37.2,-32.3,hc,uc),e(-120,-32.3,uc,lc),e(-21.7,-14.3,cc,lc));for(let[n,s]of[[-14,-2.4],[-32,-22]]){let r=cc;for(let[a,o]of nc)t.push([n,s,[[r,-.12],[o+Hi,-.12],[o,0]]]),i.push(e(n,s,o,a)),t.push([n,s,[[a,0],[a-Hi,-.12]]]),r=a-Hi;t.push(e(n,s,r,lc,-.12))}for(let n of[1,0])for(let[s,r]of fs[n?"w":"e"]){let a=(s+r)/2,o=Math.min(3.3,(r-s)/2-1.2);t.push(n?e(14,88,a+o,a-o,.004):e(-118,-42,a+o,a-o,.004))}return{pave:rp(i),tar:rp(t)}}var op={cap:5,side:12},cp=(i,t,e,n)=>{let s=new N(...i),r=new N(...t),a=s.distanceTo(r),o=new Fa(1,1,op.cap,op.side),c=o.attributes.position;for(let h=0;h<c.count;h++){let f=c.getY(h),u=Math.min(1,Math.max(0,f+.5)),l=e+(n-e)*u;c.setXYZ(h,c.getX(h)*l,f>.5?a/2+(f-.5)*l:f<-.5?-a/2+(f+.5)*l:f*a,c.getZ(h)*l)}return o.computeVertexNormals(),o.applyQuaternion(new we().setFromUnitVectors(new N(0,1,0),r.clone().sub(s).normalize())).translate((s.x+r.x)/2,(s.y+r.y)/2,(s.z+r.z)/2),Gi(o,0)};var ds=9.81,mc={kickflip:{roll:1,yaw:0,t:.36},heelflip:{roll:-1,yaw:0,t:.36},shuvit:{roll:0,yaw:.5,t:.34},"360 shuvit":{roll:0,yaw:1,t:.46},"varial kickflip":{roll:1,yaw:.5,t:.4},"varial heelflip":{roll:-1,yaw:.5,t:.4},"360 flip":{roll:1,yaw:1,t:.47},"laser flip":{roll:-1,yaw:1,t:.47}},zy=.07,Fy=.46,qi=Math.PI,fc={x:-12.2,z:30,h:0,v:4.4},Oy={left:0,right:0,up:0,down:0},xt={steer:0,push:!1,brake:!1,crouch:!1,spin:0,on:{...Oy},at:{left:-9,right:-9,up:-9,down:-9},now:0},pp={vy:0,lean:0,steer:0,c:0,mode:"ground",push:-1,rest:9,pushed:!1,brake:0,airT:0,airFor:.5,popped:!1,power:0,trick:"",turn:0,spin:0,spun:0,unwind:!1,edge:null,along:0,dir:1,offX:0,offZ:0,slide:0,side:0,tilt:0,man:0,manT:0,landT:9,landHit:0,up:0,sur:"",slamT:0,why:"",combo:[],g:1,par:0,yo:0},m={snow:0,t:0,take:0,x:fc.x,y:0,z:fc.z,v:fc.v,h:0,th:0,held:!1,last:"",again:-1,coast:!1,spot:{...fc},...pp},sn=[],Si=i=>{sn.push(i),sn.length>40&&sn.shift()},Bs=i=>Math.atan2(Math.sin(i),Math.cos(i)),wi=(i,t)=>1-Math.exp(-i*t);function Mo(){let i=m.spot;Pr(i.z),Object.assign(m,pp,{combo:[],x:i.x,z:i.z,y:Xt(i.x,i.z),v:i.v,h:i.h,th:i.h,held:xt.crouch,pushed:xt.push,take:m.take+1}),Si("reset")}var By=(i,t,e,n)=>{let s=Math.sin(e),r=-Math.cos(e),a=Xt(i,t);for(let o=0;o<=n;o+=.12){let c=i+s*o,h=t+r*o,f=Xt(c,h);if(Mi(c,h)||h<yn+1||h>Nn-1||Math.abs(f-a)>.02+Math.abs(Ir(c,h))*.16)return!1;a=f;for(let u of Le)if(Math.abs(c-u.x)<2&&Math.hypot(c-u.x,h-u.z)<u.r+.24)return!1}return!0};function du(){Pr(m.z);let i=m.x,t=m.z,e=m.th,n=Xt(i,t),s=Math.sin(e),r=Math.cos(e),a=1e9,o=[0,0,0];for(let h of[6,3,1.5]){for(let f of[0,.5,1,1.7,2.6])for(let u of[0,.5,-.5,1.1,-1.1,1.8,-1.8]){let l=i-s*f+r*u,d=t+r*f+s*u;if(!(Math.abs(Xt(l,d)-n)>.5||Mi(l,d)))for(let v of[0,.3,-.3,.8,-.8,1.57,-1.57,qi]){let x=f+Math.abs(u)*.8+Math.abs(v)*1.1;x<a&&By(l,d,e+v,h)&&(a=x,o=[l,d,e+v])}}if(a<1e9)break}if(a===1e9){Mo();return}let c=m.spot;m.spot={x:o[0],z:o[1],h:Bs(o[2]),v:2.4},Mo(),m.spot=c,m.again=m.take}function Os(i){m.mode!=="slam"&&(m.mode="slam",m.why=i,m.slamT=0,m.push=-1,m.combo=[],m.last="slam",Si("slam"))}var pc=(i,t)=>{m.mode="air",m.vy=i,m.airT=0,m.popped=t,m.push=-1,m.rest=9,m.trick="",m.turn=0,m.spin=0,m.spun=0,m.man=0,m.manT=0;let e=Math.max(0,m.y-Xt(m.x+Math.sin(m.th)*m.v*.4,m.z-Math.cos(m.th)*m.v*.4));m.airFor=(i+Math.sqrt(i*i+2*ds*e))/ds},hp=i=>{m.power=m.c;let t=m.mode==="ground"?Math.max(0,m.up)*m.v:0;pc((1.55+1.6*m.c)*i+t,!0),m.c=0,Si("pop")},dc=i=>xt.on[i]||xt.now-xt.at[i]<.2,ky=()=>{let i=dc("left"),t=dc("right"),e=dc("up"),n=dc("down");return i&&e?"360 flip":t&&e?"laser flip":i&&n?"varial kickflip":t&&n?"varial heelflip":i?"kickflip":t?"heelflip":e?"360 shuvit":n?"shuvit":""},up=()=>{m.trick&&mc[m.trick].yaw===.5&&(m.par^=1);let i=m.spin&&Math.abs(m.spun)>.8*qi,t=(i?(m.spin*m.g<0?"frontside 180":"backside 180")+(m.trick?" "+m.trick:""):m.trick)||"",e=m.h+m.yo;return i&&(m.g*=-1,m.par^=1,m.h=e-qi*m.spin,m.yo=0),m.trick="",m.turn=0,m.spin=0,m.spun=0,t},Vy=i=>{let t=m.h+m.yo;m.h=m.h+Bs(i-m.h),m.yo=t-m.h};function mp(i){if(m.t+=i,xt.now+=i,m.landT+=i,Pr(m.z),m.mode==="slam"){m.slamT+=i,m.slamT>2.6&&du();return}m.yo*=Math.exp(-i*16);let t=m.held&&!xt.crouch,e=xt.push&&!m.pushed;if(m.pushed=xt.push,m.steer+=(xt.steer-m.steer)*wi(9,i),xt.crouch?(m.c=Math.min(1,m.c+i/.3),(m.push>.5||m.push<.12)&&(m.push=-1)):t||(m.c=Math.max(0,m.c-i/.25)),m.held=xt.crouch,m.mode==="ground"){let o=m.steer*3.3*Math.min(1,m.v)/(1+m.v*.42);m.h+=o*i,m.snow>.05?m.th+=Bs(m.h-m.th)*wi(8/m.snow,i):m.th=m.h,m.lean+=(Math.atan(m.v*o/ds)-m.lean)*wi(12,i);let c=(m.y<-.05?.28:.12)+.22*m.snow;m.coast||(m.v=Math.max(0,m.v-(c+.009*m.v*m.v)*i));{let f=fu(m.x,m.z);m.sur=f?f.k==="roof"?"tin":"wood":"",m.up=f?-Math.cos(m.th)*(f.y1-f.y0)/(f.z1-f.z0):0,m.up>0?m.v>3.2&&(m.v=Math.max(3.2,m.v-ds*.3*m.up*i)):m.up<0&&m.v>.3&&m.v<8&&(m.v-=ds*.45*m.up*i)}if(m.push<0&&(m.rest+=i,xt.push&&!xt.crouch&&!m.man&&m.landT>.18&&(e||m.rest>(m.v<2.2?.15:1.7))&&m.v<6.6&&(m.push=0)),m.push>=0){let f=m.push;m.push+=i/.92,f<.2&&m.push>=.2&&Si("push"),m.push>.2&&m.push<.52&&(m.v+=3.7*Math.max(0,1-m.v/8.2)*i/(.32*.92)),m.push>=1&&(m.push=-1,m.rest=0)}m.brake+=((xt.brake&&m.push<0&&!xt.crouch?1:0)-m.brake)*wi(12,i),m.v=Math.max(0,m.v-3.4*(1-.4*m.snow)*m.brake*i);let h=m.push<0&&!xt.crouch&&m.brake<.1&&m.v>.8?xt.on.down?1:xt.on.up?-1:0:0;if(!m.man&&h&&m.landT>.02&&(m.man=h,m.manT=0),m.man){let f=Math.abs(m.tilt),u=h===m.man;m.manT+=i;let l=u?f<.2?1.5:.32:-.55;m.tilt=m.man*Math.max(0,Math.min(.42,f+l*i)),f>.4&&(m.v=Math.max(0,m.v-3*i)),!u&&m.tilt===0&&(m.manT>.6&&m.combo.push(m.man>0?"manual":"nose manual"),m.man=0,m.landT=.1,Si("land"))}else m.tilt*=Math.exp(-i*14);m.combo.length&&!m.man&&m.landT>.3&&!xt.crouch&&(m.last=m.combo.join(" + "),m.combo=[]),t&&(m.man&&m.manT>.6&&m.combo.push(m.man>0?"manual":"nose manual"),m.brake=0,hp(1))}else if(m.mode==="air"){if(m.airT+=i,m.vy-=ds*i,m.y+=m.vy*i,m.lean*=Math.exp(-i*6),m.tilt*=Math.exp(-i*10),m.popped&&!m.trick&&m.airT>.045&&m.airT<.13){let o=ky();o&&(m.trick=o,Si("flick"))}if(m.popped&&!m.spin&&!m.unwind&&m.airT<.13&&xt.spin&&(m.spin=xt.spin),m.spin){let o=Math.min(1,m.airT/Fy),c=m.spin*qi*(o*.6+.4*o*o*(3-2*o));m.h+=c-m.spun,m.spun=c}else if(m.unwind)Gy(i);else{let o=m.h+m.steer*1.5*i;Math.abs(Bs(o-m.th))<.45&&(m.h=o)}if(m.trick){let o=m.turn;m.turn=Math.min(1,Math.max(0,(m.airT-zy)/mc[m.trick].t)),o<1&&m.turn>=1&&Si("catch")}}else if(m.mode==="grind"){let o=m.edge;m.v=Math.max(0,m.v-(m.slide?1.5:1.1)*i);let c=Math.atan2(o.ux*m.dir,-o.uz*m.dir),h=c+m.slide*qi/2;m.th=c,m.h+=Bs(h-m.h)*wi(16,i),m.lean*=Math.exp(-i*8);let f=m.combo[m.combo.length-1],u=f==="5-0"?.19:f==="nosegrind"?-.19:0;m.tilt+=(u-m.tilt)*wi(14,i),m.y+=(o.y-(m.slide?.081:.014)-m.y)*wi(30,i);let l=m.x-(o.ax+o.ux*m.along),d=m.z-(o.az+o.uz*m.along);l+=(m.offX-l)*wi(18,i),d+=(m.offZ-d)*wi(18,i),m.along+=m.dir*m.v*i,m.x=o.ax+o.ux*m.along+l,m.z=o.az+o.uz*m.along+d,m.side=Math.abs(xt.steer)>.5?m.side+i:0;let v=m.side>.16,x=m.along<-.1||m.along>o.len+.1;if(t||v||x||m.v<.3){let p=Math.sign(xt.steer),g=m.slide;m.edge=null,m.slide=0,m.y=o.y+(g?0:.03),v&&(m.th+=p*.22,m.x+=Math.cos(m.th)*p*.06,m.z+=Math.sin(m.th)*p*.06,g||(m.h=m.th)),t?hp(.85):pc(v?1.1:g?1:.5,!1),m.unwind=!!g,m.side=0}else dp();if(m.mode==="grind"){fp();return}}let n=Math.sin(m.th),s=-Math.cos(m.th),r=m.x+n*m.v*i,a=m.z+s*m.v*i;if(m.mode==="ground"){let o=Xt(r,a),c=r+n*.2,h=a+s*.2,f=Math.max(o,Xt(c,h)),u=Math.max(Math.abs(Ir(r,a)),Math.abs(Ir(c,h)));if(f>m.y+.035+u*.26){if(m.v>1){Os(f>m.y+.7?"wall":"kerb");return}m.v=0;return}o<m.y-.02-u*m.v*i*1.3?pc(Math.max(0,m.up)*m.v,!1):m.y=o}else if(m.mode==="air"){let o=Xt(r,a);if(m.popped&&m.vy<.3&&(!m.trick||m.turn>.9))for(let c of hu){let h=m.y-c.y;if(h<-.05||h>.065)continue;let f=r-c.ax,u=a-c.az,l=f*c.ux+u*c.uz;if(l<0||l>c.len)continue;let d=f*c.uz-u*c.ux,v=n*c.ux+s*c.uz;if(Math.abs(d)>(c.rail?.2:.17)||Math.abs(v)<.86)continue;let x=m.spin&&Math.abs(m.spun)>.8*qi,p=x?0:m.spin||xt.spin,g=up();g&&m.combo.push(g),m.dir=Math.sign(v),m.th=Math.atan2(c.ux*m.dir,-c.uz*m.dir),m.slide=p,m.offX=m.offZ=0;let T=xt.on.down?"5-0":xt.on.up?"nosegrind":"50-50";if(p){let b=m.th+p*qi/2,y=Math.sin(b),C=-Math.cos(b),S=0;c.rail?S=xt.on.up?1:xt.on.down?-1:0:S=y*c.nx+C*c.nz<0?1:-1,T=S>0?"noseslide":S<0?"tailslide":"boardslide",m.offX=-S*y*.285,m.offZ=-S*C*.285}m.combo.push(T),m.mode="grind",m.edge=c,m.along=l,m.side=0,m.vy=0,m.landT=0,m.landHit=.5,m.unwind=!1,Si(p?"slide":"grind"),m.x=r,m.z=a;return}if(o>m.y+.06&&Xt(m.x,m.z)<o-.03&&!m.unwind){Os("edge");return}if(m.y<=o&&m.vy<=0){let c=-m.vy;if(m.y=o,c>7&&!m.popped){Os("a long way down");return}if(m.trick&&m.turn<.9){Os("not round in time");return}if(m.spin&&Math.abs(m.spun)<.8*qi){Os("not round in time");return}m.landHit=Math.min(1,c/3.2);let h=m.popped&&!m.trick&&!m.spin,f=up();if(f?m.combo.push(f):h&&!m.combo.length&&m.combo.push("ollie"),m.v*=Math.max(.7,Math.cos(Bs(m.h-m.th))),Vy(m.th),m.mode="ground",m.vy=0,m.landT=0,m.unwind=!1,sp(r,a)&&m.v>.8){let u=m.landHit;pc(Math.min(3.5,1.9+c*.5),!0),m.power=.6,m.landHit=u,m.combo.push("bounce"),Si("boing")}else Si("land")}}if(m.x=r,m.z=a,dp(),m.mode!=="slam"){if(Mi(m.x,m.z)){let o=m.x-n*m.v*i,c=m.z-s*m.v*i,h=!Mi(o,m.z),f=m.v*Math.abs(h?n:s);if(h?m.x=o:m.z=c,f>1){Os("wall");return}m.v*=.97}fp()}}var Gy=i=>{m.h+=Bs(m.th-m.h)*wi(13,i)},fp=()=>{if(m.z<yn||m.z>Nn){let i=m.spot;m.spot={x:m.x,z:m.z<yn?yn+3:Nn-3,h:m.z<yn?qi:0,v:3},Mo(),m.spot=i,m.again=m.take}},dp=()=>{for(let i of Le){let t=m.x-i.x,e=m.z-i.z;if(Math.abs(t)>4||Math.abs(e)>4)continue;let n=Math.hypot(t,e),s=i.r+(m.mode==="grind"?.1:.17);if(n<s&&m.y<i.h){if(m.v>1.2){Os("post");return}m.v=0,m.x=i.x+t/n*s,m.z=i.z+e/n*s}}};var vp=Math.PI;var xp=6;var Hy=8;var ks=13;var gc=(i,t,e,n,s,r,a,o=18)=>Gi(new Us(1,o,Math.ceil(o*.7)).scale(i,t,e).translate(n,s,r),a);var Wy=(i,t,e,n,s)=>{let r=cp(i,t,e,n),a=r.attributes.vc.array;for(let o=0;o<a.length;o+=2)a[o]=s;return r};var qy=()=>tc([hs(.3,.03,.3,0,.015,0,ks),Gi(new xi(.022,.115,.46,20).translate(0,.26,0),Hy),Gi(new xi(.062,.083,.1,20,1,!0).translate(0,.29,0).scale(1.03,1,1.03),xp)]),gp=(i=xp,t=15,e=16)=>({body:tc([gc(.065,.062,.15,0,.17,0,i,12),gc(.043,.043,.05,0,.27,-.115,i,10),Wy([0,.2,-.08],[0,.26,-.11],.045,.036,i),Gi(new Oa(.014,.06,6).rotateX(-vp/2).translate(0,.262,-.185),e),hs(.07,.012,.11,0,.18,.18,ks),hs(.008,.11,.008,-.025,.055,.01,e),hs(.008,.11,.008,.025,.055,.01,e),hs(.03,.006,.045,-.025,.003,-.01,e),hs(.03,.006,.045,.025,.003,-.01,e),gc(.007,.007,.007,.034,.282,-.14,ks,5),gc(.007,.007,.007,-.034,.282,-.14,ks,5)]),wing:(()=>{let n=[0,0,-.07,.22,.02,-.09,.5,0,.02,.3,.005,.06,0,0,.09],s=new se;return s.setAttribute("position",new ce(n,3)),s.setIndex([0,1,4,1,3,4,1,2,3]),s.computeVertexNormals(),Gi(s,t)})()}),Xy=[[-12,-6,9,7,0],[-12,-6,10.5,9,1.2],[-11,-8,8.2,6,3.4],[-17,34,24,9,0],[-17,34,27,12,2.2],[-15,-60,15,13,1],[-13,-62,17,10,4],[-18,-120,14,9,2],[-18,-196,13,6,0],[-18,-196,14.5,8,3],[-10,-250,9,12,1],[-14,-256,11,9,4]],vc=class{constructor(t,e){q(this,"cones",[]);q(this,"gulls",[]);q(this,"take",-1);let n=qy(),s=gp(),r=gp(ks,ks,ks);for(let[a,o]of np){let c=t(n);this.cones.push({m:c,x:a,z:o,p:c.position,v:new N,w:new N,on:!1})}[...ip,...Xy.map(a=>[a[0],a[1],a[2],a[3],a[4]])].forEach(([a,o,c,h,f],u)=>{let l=h?u%3?r:s:(c||0)>3&&c<4||a<-5?r:s,d=new Ke;e.add(d);let v=[1,-1].map(x=>{let p=new Ke;p.position.set(x*.04,.2,-.02);let g=t(l.wing,p);return g.scale.x=x,d.add(p),p});t(l.body,d),this.gulls.push({o:d,wings:v,x:a,z:o,y:c||0,s:u*1.7,fly:-1,v:new N,h:u*2.3,ring:h,t:f||0})}),this.reset()}reset(){for(let t of this.cones)t.p.set(t.x,Xt(t.x,t.z),t.z),t.m.quaternion.identity(),t.on=!1,t.v.set(0,0,0);for(let t of this.gulls)t.fly=-1,t.o.position.set(t.x,t.y||Xt(t.x,t.z),t.z),t.o.visible=!0}step(t,e){this.take!==m.take&&(this.take=m.take,m.again!==m.take&&this.reset());let n=Math.sin(m.th),s=-Math.cos(m.th),r=new we,a=new N;for(let o of this.cones){if(Math.abs(o.p.z-e.z)>14)continue;let c=o.p.x-e.x,h=o.p.z-e.z;if(Math.hypot(c,h)<.33&&e.y<o.p.y+.42&&!o.on&&m.v>.5){o.on=!0;let d=Math.sign(c*-s+h*n)||1;o.v.set(n*m.v*1.05-s*d*1.3,1.5+m.v*.22,s*m.v*1.05+n*d*1.3),o.w.set(s*9,d*4,-n*9),sn.push("cone")}if(!o.on)continue;o.v.y-=9.81*t,o.p.addScaledVector(o.v,t);let u=o.w.length();u>.05&&o.m.quaternion.premultiply(r.setFromAxisAngle(a.copy(o.w).divideScalar(u),u*t)).normalize(),a.set(0,1,0).applyQuaternion(o.m.quaternion);let l=Xt(o.p.x,o.p.z)+.11*(1-Math.abs(a.y))+(a.y<0?.46*-a.y:0);if(o.p.y<l){o.p.y=l,o.v.y<-.6?(o.v.y*=-.38,sn.push("tock")):o.v.y=0,o.v.x*=1-3.2*t,o.v.z*=1-3.2*t,o.w.multiplyScalar(1-5*t);let d=new N(a.x,0,a.z);d.lengthSq()>.001&&o.w.addScaledVector(a.clone().cross(d.normalize()),t*30*Math.abs(a.y)),o.v.length()<.06&&o.v.set(0,0,0)}}for(let o of this.gulls){let c=o.o.position;if(o.ring){o.t+=t*(3.1+.5*Math.sin(o.h))/o.ring;let l=Math.cos(o.t),d=Math.sin(o.t),v=Math.max(0,Math.sin(o.t*2.3+o.h));c.set(o.x+l*o.ring,o.y+Math.sin(o.t*1.7+o.h)*1.3,o.z+d*o.ring*1.3),o.o.rotation.set(0,-o.t+vp,-.28,"YXZ");let x=Math.sin(m.t*13+o.h)*.6*v+.12;o.wings.forEach((p,g)=>p.rotation.set(0,0,(g?-1:1)*x,"YXZ"));continue}if(Math.abs(c.z-e.z)>40)continue;o.s+=t;let h=c.x-e.x,f=c.z-e.z,u=Math.hypot(h,f);if(o.fly<0){let l=Math.pow(Math.max(0,Math.sin(o.s*2.1+o.h)),6);o.o.rotation.set(-l*.75,o.h+Math.sin(o.s*.4)*.8,0,"YXZ"),o.wings.forEach((d,v)=>d.rotation.set(0,(v?1:-1)*1.35,(v?1:-1)*-.25,"YXZ")),u<2.3&&(!o.y||Math.abs(e.y-o.y)<1)&&m.v>.4&&(o.fly=0,o.v.set(h/u*1.6+n*1.8+Math.sin(o.h)*.8,2+Math.sin(o.h*3)*.5,f/u*1.6+s*2.4),sn.push("gull"))}else{o.fly+=t,o.v.y+=(1.6-o.v.y)*t,o.v.x*=1+.25*t,o.v.z*=1+.25*t,c.addScaledVector(o.v,t),o.o.rotation.set(.25,Math.atan2(-o.v.x,-o.v.z),0,"YXZ");let l=Math.sin(o.fly*24+o.h)*.85;o.wings.forEach((d,v)=>d.rotation.set(0,0,(v?-1:1)*(l+.15),"YXZ")),o.fly>9&&(o.o.visible=!1)}}}};var pu=520,wo=420,yp=30,yc=i=>i-Math.floor(i),En=i=>yc(Math.sin(i*127.1+11.7)*43758.5453),xc=(i,t)=>{let e=yc(i*.1031),n=yc(t*.1031),s=e,r=e*(n+33.33)+n*(s+33.33)+s*(e+33.33);return e+=r,n+=r,s+=r,yc((e+n)*s)},Yy=(i,t,e)=>{let n=Math.floor(i),s=Math.floor(t),r=i-n,a=t-s,o=r*r*(3-2*r),c=a*a*(3-2*a),h=v=>(v%e+e)%e,f=xc(h(n),h(s)),u=xc(h(n+1),h(s)),l=xc(h(n),h(s+1)),d=xc(h(n+1),h(s+1));return(f+(u-f)*o)*(1-c)+(l+(d-l)*o)*c},Lr=(i,t,e,n=32)=>{let s=0,r=.5;for(let a=0;a<e;a++)s+=r*Yy(i,t,n),i*=2,t*=2,n*=2,r*=.5;return s},_p=(i,t,e)=>e<.02?0:Math.min(1,Math.max(0,(Lr(i*.32+20,t*.32+20,5)*.78+Lr(i*1.7+5,t*1.7+5,4)*.34-.05-(.8-.26*e))/.035)),_c=class{constructor(){q(this,"g",new se);q(this,"p");q(this,"n");q(this,"vc");q(this,"fly",[]);q(this,"next",0);q(this,"lit",[]);q(this,"due",0);q(this,"was","");q(this,"go",[0,0]);q(this,"big",1);q(this,"t",0);let t=(pu+wo)*3+yp*12;this.p=new Float32Array(t*3),this.n=new Float32Array(t*3),this.vc=new Float32Array(t*2);let e=0,n=(s,r)=>{for(let a=0;a<r;a++)this.vc[e*2]=s,this.vc[e*2+1]=.5,e++};for(let s=0;s<pu;s++)n(En(s+3)<.55?22:23,3);for(let s=0;s<wo;s++)n(s%5<3?24:21,3),this.fly.push({p:[0,-9,0],v:[0,0,0],t:0,r:0,m:s%5<3?0:1});for(let s=0;s<yp;s++){let r=s%3===0?25:s%3===1?26:27;n(r,12);let a=r===27?.035+.03*En(s):r===26?.07+.04*En(s):.1+.05*En(s);this.lit.push({x:0,y:-9,z:1e4,vx:0,vy:0,vz:0,a:En(s+50)*6.28,b:0,c:0,w:a,h:a*(1.1+.4*En(s+9)),k:.4+En(s+77),bend:.15+.5*En(s+31)})}this.g.setAttribute("position",new kt(this.p,3).setUsage(Xn)),this.g.setAttribute("normal",new kt(this.n,3).setUsage(Xn)),this.g.setAttribute("vc",new kt(this.vc,2))}throw(t,e,n,s,r,a,o,c){for(let h=0;h<wo;h++){let f=this.fly[this.next=(this.next+1)%wo];if(f.m===t){f.p=[e,n,s],f.v=[r,a,o],f.t=.75,f.r=c,f.soft=!1;return}}}powder(t,e,n,s,r,a,o){let c=this.fly[this.next=(this.next+1)%wo];c.p=[t,e,n],c.v=[s,r,a],c.t=1.1,c.r=o,c.soft=!0}step(t,e,n,s){this.t+=t;let r=this.t;if(t<=0)return;let a=this.was==="air"&&m.mode==="ground";this.was=m.mode,this.go=[Math.sin(m.th)*m.v,-Math.cos(m.th)*m.v];let o=Math.sin(m.th),c=-Math.cos(m.th),h=()=>En(this.due+=1.37),f=m.mode==="ground";if(f&&m.v>1.1){let u=n[Math.floor(h()*4)%4],l=_p(u.x,u.z,s),d=m.snow>.1?0:s>.02?.3*s+l*1.4:.03;for(let v=0;v<8;v++)if(h()<d*m.v*t*60*.22){let x=(h()-.5)*2,p=.35+h()*(.5+l*1.1),g=-.15-h()*.35;this.throw(s>.02?0:1,u.x,u.y-.025+h()*.02,u.z,o*m.v*(.55+g)+c*x*(.35+l*.7),p*Math.min(1.3,m.v/4),c*m.v*(.55+g)-o*x*(.35+l*.7),.0032+.0052*h())}}if(m.snow<.1&&(a||f&&xt.brake&&m.v>1&&h()<t*50))for(let u=0;u<(a?44:1);u++){let l=n[u%4],d=h()*6.28,v=_p(l.x,l.z,s),x=.3+h()*(.8+v);this.throw(s>.02&&h()<.5+v?0:1,l.x,l.y-.02,l.z,o*m.v*.6+Math.cos(d)*x,.4+h()*(.7+v),c*m.v*.6+Math.sin(d)*x,.003+.005*h())}for(let u of this.fly)if(!(u.t<=0)){if(u.t-=t,u.soft){let l=Math.exp(-t*2.6);u.v[0]=u.v[0]*l+.25*(1-l),u.v[1]=u.v[1]*l-5.2*t,u.v[2]*=l}else u.v[1]-=9.81*t;for(let l=0;l<3;l++)u.p[l]+=u.v[l]*t;u.v[1]<0&&u.p[1]<Xt(u.p[0],u.p[2])+.004&&(u.t=0)}this.lit.forEach((u,l)=>{let d=u.x-e.x,v=u.z-e.z,x=Math.hypot(d,v),p=d*o+v*c;if(x>30||p<-9){let M=u.z>9e3,_=M?-4+h()*28:15+h()*13,w=(h()-.5)*18;u.x=Math.max(-36,Math.min(8.4,e.x+o*_-c*w)),u.z=e.z+c*_+o*w,u.vx=u.vz=u.vy=0;let I={x:u.x,z:u.z};li(I,.3),u.x=I.x,u.z=I.z,u.y=Xt(u.x,u.z),u.b=u.c=0;return}let g=Math.max(0,Math.sin(r*.41+u.x*.11+u.z*.06)+.6*Math.sin(r*1.13+u.z*.2)-.55+.3*En(l)),T=Xt(u.x,u.z),b=u.y<T+.012,y=.55*g*u.k,C=2.3*g*u.k;x<.75&&m.v>1.5&&(u.vy=Math.max(u.vy,.9*u.k),y+=d/x*2,C+=v/x*2+c*m.v*.5);let S=1-Math.exp(-t*(b?2.2:1.3));u.vx+=(y-u.vx)*S,u.vz+=(C-u.vz)*S;let A=Math.hypot(u.vx,u.vz);if(A<.22&&b){u.vx=u.vz=0;let M=Math.exp(-t*9);u.b=Math.round(u.b/Math.PI)*Math.PI*(1-M)+u.b*M,u.y=T+.004;return}b&&A>.5&&h()<t*5&&(u.vy=.25+.5*A*h()),u.vy-=3.2*t,u.y=Math.max(T+.004,u.y+u.vy*t),u.y<=T+.0041&&u.vy<0&&(u.vy=0),u.b+=A*t*(b?5:8)*u.k,u.a+=t*A*(u.k-.8);let L={x:u.x+u.vx*t,z:u.z+u.vz*t};li(L,.15),u.x=L.x,u.z=L.z})}face(t,e,n,s,r){let{p:a,n:o}=this,c=0,h=(f,u,l,d,v,x=1)=>{for(let p=0;p<3;p++){let g=v+p*2.094,T=Math.cos(g)*d,b=Math.sin(g)*d*x;a[c]=f+e.x*T+n.x*b,o[c]=e.y*-.3,a[c+1]=u+e.y*T+n.y*b,o[c+1]=.9,a[c+2]=l+e.z*T+n.z*b,o[c+2]=.3,c+=3}};for(let f=0;f<pu;f++){let u=En(f*3+1),l=En(f*3+2),d=En(f*3+3),v=11,x=5.5;if(En(f+900)>s*.62){h(0,-99,0,0,0);continue}let p=(A,L,M)=>{let _=A-L+M*.5;return _-M*Math.floor(_/M)-M*.5+L},g=p(u*v+Math.sin(r*.5+l*40)*.5+r*.22,t.x,v),T=p(l*x-r*(.16+u*.22)+Math.sin(r*1.3+d*30)*.06,t.y+1.5,x),b=p(d*v+Math.cos(r*.43+u*40)*.5+r*.5,t.z,v),y=Math.hypot(g-t.x,T-t.y,b-t.z),C=Math.min(1,Math.max(0,(y-.3)/1.4)),S=r*(1.2+3*u)+f;h(g,T<.01?-99:T,b,(.0048+.0125*d*d)*C*this.big,S,.35+.65*Math.abs(Math.sin(S*.7)))}for(let f of this.fly)if(f.t<=0)h(0,-99,0,0,0);else{let u=Math.hypot(f.p[0]-t.x,f.p[1]-t.y,f.p[2]-t.z),l=f.r*this.big*Math.min(1,Math.max(.3,u/.6));if(f.m||f.soft){h(f.p[0],f.p[1],f.p[2],l*(f.soft?Math.min(1,f.t*3):.8),f.t*(f.soft?6:20));continue}let d=[f.v[0]-this.go[0],f.v[1],f.v[2]-this.go[1]],v=d[0]*e.x+d[1]*e.y+d[2]*e.z,x=d[0]*n.x+d[1]*n.y+d[2]*n.z,p=Math.hypot(v,x)||1,g=-x/p*l*.45,T=v/p*l*.45,b=.016;for(let[y,C,S]of[[0,g,T],[0,-g,-T],[b,0,0]])a[c]=f.p[0]-d[0]*y+e.x*C+n.x*S,a[c+1]=f.p[1]-d[1]*y+e.y*C+n.y*S,a[c+2]=f.p[2]-d[2]*y+e.z*C+n.z*S,o[c]=0,o[c+1]=1,o[c+2]=0,c+=3}for(let f of this.lit){let u=Math.cos(f.a),l=Math.sin(f.a),d=Math.cos(f.b),v=Math.sin(f.b),x=(A,L)=>{let M=f.bend*A*A*f.w*1.4+.3*f.bend*L*L*f.w,_=A*f.w*.5,w=L*f.h*.5,I=M*d-w*v,P=M*v+w*d;return[f.x+_*u+P*l,f.y+Math.abs(v)*f.h*.5+I*Math.sign(d||1)+.002,f.z-_*l+P*u]},p=(A,L,M)=>{let _=[L[0]-A[0],L[1]-A[1],L[2]-A[2]],w=[M[0]-A[0],M[1]-A[1],M[2]-A[2]],I=_[1]*w[2]-_[2]*w[1],P=_[2]*w[0]-_[0]*w[2],F=_[0]*w[1]-_[1]*w[0],O=(Math.hypot(I,P,F)||1)*(P<0?-1:1);I/=O,P/=O,F/=O;for(let U of[A,L,M])a[c]=U[0],a[c+1]=U[1],a[c+2]=U[2],o[c]=I,o[c+1]=P,o[c+2]=F,c+=3},g=x(-1,-1),T=x(0,-1),b=x(1,-.85),y=x(-.92,1),C=x(.1,1.05),S=x(1,.9);p(g,y,T),p(T,y,C),p(T,C,b),p(b,C,S)}this.g.attributes.position.needsUpdate=this.g.attributes.normal.needsUpdate=!0}};var Dr=420,Zy=.22,bp=i=>i-Math.floor(i),bc=(i,t,e)=>{let n=Math.min(1,Math.max(0,(e-i)/(t-i)));return n*n*(3-2*n)},$y=i=>bp(Math.sin(i*91.7+3.1)*43758.5453),Mc=(i,t,e)=>{let n=Lr(i*.32+20,t*.32+20,5,4096),s=e?bc(.25,.62,Math.abs(bp((i+(i<-15?22:2.6))/3.9)-.5)*2+(Lr(i*1.7+5,t*1.7+5,4,4096)-.47)*.9)*.95:bc(2.6,.4,Math.abs(i-.6+(Lr(i*.1,t*.14,3,4096)-.47)*4))*.55,r=bc(.28,.6,1-s+(n-.47)*.9);return i>4.6&&Math.abs(t+4.3)<12.4&&(r*=bc(6.4,4.8,i)),r},wc=class{constructor(){q(this,"g",new se);q(this,"coat",0);q(this,"p",new Float32Array(Dr*12));q(this,"m",new Float32Array(Dr*16));q(this,"at",0);q(this,"last",null);q(this,"go",0);q(this,"due",0);q(this,"was","");q(this,"down",[!1,!1]);q(this,"lie",null);q(this,"on",!1);q(this,"n",0);q(this,"take",-1);let t=new Uint16Array(Dr*6);for(let e=0;e<Dr;e++)t.set([0,1,2,2,1,3].map(n=>e*4+n),e*6);this.p.fill(-99),this.g.setIndex(new kt(t,1)),this.g.setAttribute("position",new kt(this.p,3).setUsage(Xn)),this.g.setAttribute("mark",new kt(this.m,4).setUsage(Xn)),this.g.setDrawRange(0,3)}put(t,e,n,s,r){let a=this.at=(this.at+1)%Dr;t.forEach((o,c)=>{this.p.set(o,(a*4+c)*3),this.m.set([c&1?1:-1,c>1?n:e,s+r*10,m.t%1e3],(a*4+c)*4)}),this.g.attributes.position.needsUpdate=this.g.attributes.mark.needsUpdate=!0}flat(t,e,n,s,r,a){let o=Math.sin(n),c=Math.cos(n),h=Xt(t,e),f=(u,l)=>{let d=t+c*u*s+o*l*r,v=e+o*u*s-c*l*r;return[d,h+.006,v]};this.put([f(-1,-1),f(1,-1),f(-1,1),f(1,1)],-1,1,a,m.sur?2:h<-.05?1:0)}clear(){this.p.fill(-99),this.g.attributes.position.needsUpdate=!0,this.last=this.lie=null}step(t,e,n,s){if(s!==this.on&&(this.on=s,this.clear(),this.g.setDrawRange(0,s?Dr*6:3)),this.take!==m.take&&(this.take=m.take,this.last=this.lie=null),t<=0)return;if(!s){m.snow=0,this.coat=Math.max(0,this.coat-t/14);return}let r=()=>$y(this.due+=1.618),a=m.mode==="ground",o=m.y<-.05,c=Math.sin(m.th),h=-Math.cos(m.th);this.n++%6===0&&(m.snow=a?m.sur?.7:Mc(m.x,m.z,o):0);let f=m.snow;this.coat=Math.min(1,this.coat+t/55);let u=this.was==="air"&&a;if(u&&(this.coat*=1-.35*m.landHit),a){let x=m.h+m.yo,p=Xt(m.x,m.z)+.006,g=[m.x-Math.cos(x)*.15,p,m.z-Math.sin(x)*.15],T=[m.x+Math.cos(x)*.15,p,m.z+Math.sin(x)*.15];if(!this.last)this.last=[...g,...T,m.x,m.z];else{let b=Math.hypot(m.x-this.last[6],m.z-this.last[7]);b>Zy&&(b<1&&this.put([this.last.slice(0,3),this.last.slice(3,6),g,T],this.go,this.go+b,0,m.sur?2:o?1:0),this.go=(this.go+b)%500,this.last=[...g,...T,m.x,m.z])}}else this.last=null;let l=e.balls,d=m.lean;if(a&&f>.08&&m.v>.9&&r()<f*Math.min(1,m.v/5)*(.35+Math.abs(d)*2.2)*t*260){let x=l[Math.floor(r()*4)%4],p=-Math.sign(d||r()-.5)*(.15+Math.abs(d)*2+r()*.35);n.powder(x.x,x.y-.02,x.z,c*m.v*(.45+r()*.25)-h*p,.35+r()*(.6+Math.abs(d)*1.4),h*m.v*(.45+r()*.25)+c*p,.004+.008*r()*r())}let v=(x,p,g,T,b,y)=>{for(let C=0;C<x;C++){let S=r()*6.28,A=b*(.35+r());n.powder(p+Math.cos(S)*.12,g,T+Math.sin(S)*.12,c*m.v*.55+Math.cos(S)*A,y*(.3+r()),h*m.v*.55+Math.sin(S)*A,.004+.01*r()*r())}};if(u){let x=m.sur?.7:Mc(m.x,m.z,o);x>.1&&(v(Math.round(130*x*(.4+m.landHit)),m.x,m.y+.02,m.z,.9,.8),this.flat(m.x,m.z,m.h,.24,.5,2))}if(a&&xt.brake&&m.v>.8&&f>.1&&r()<t*90&&v(1,l[2].x,l[2].y,l[2].z,.5,.7),e.doll){let x=e.X[0],p=Xt(x.x,x.z);if(x.y-p<.42){let g=this.lie,T=g?Math.hypot(x.x-g[0],x.z-g[1]):9,b=Mc(x.x,x.z,p<-.05);if(T>.2){this.flat(x.x,x.z,g?Math.atan2(x.x-g[0],-(x.z-g[1])):m.th,.34,.36,2),g||(this.coat=Math.max(this.coat,.35+.6*b)),this.lie=[x.x,x.z];for(let y=0;y<60*b;y++){let C=r()*6.28,S=.4+r();n.powder(x.x+Math.cos(C)*.3,p+.03,x.z+Math.sin(C)*.3,Math.cos(C)*S,.6+r()*1.5,Math.sin(C)*S,.005+.01*r()*r())}}}}else this.lie=null;for(let x=0;x<2;x++){let p=l[4+x],g=Xt(p.x,p.z),T=Math.abs((p.x-m.x)*-h+(p.z-m.z)*c),b=!e.doll&&a&&p.y-g<.085&&T>.14;if(b&&!this.down[x]&&(this.flat(p.x+c*.05,p.z+h*.05,m.th+(r()-.5)*.3,.055,.15,1),Mc(p.x,p.z,g<-.05)>.1))for(let y=0;y<16;y++)n.powder(p.x,g+.02,p.z,-c*r()*.8+(r()-.5),.3+r()*.7,-h*r()*.8+(r()-.5),.003+.005*r());this.down[x]=b}this.was=m.mode}};var mu=i=>i-Math.floor(i),Ky=i=>{let t=mu(i*.1031);return t*=t+33.33,t*=t+t,mu(t)};var Jy=[[.035,.09,.06],[.16,.025,.022],[.022,.035,.085],[.3,.27,.2],[.028,.028,.03],[.32,.17,.03],[.1,.032,.06],[.05,.13,.15],[.34,.33,.31],[.13,.075,.04],[.022,.055,.035],[.24,.035,.03],[.035,.06,.13],[.2,.19,.17],[.05,.045,.04],[.33,.24,.05]],Sc=(i,t,e)=>i.map((n,s)=>n+(t[s]-n)*e),Qy={1:[.78,.5,.035],2:[.42,.42,.41],3:[.46,.045,.04],4:[.6,.58,.54],5:[.58,.03,.026],6:[.76,.75,.72],7:[.045,.11,.042],8:[.82,.17,.02],10:[.48,.36,.22],11:[.05,.36,.37],12:[.7,.2,.33],13:[.022,.022,.022],14:[.66,.4,.28],15:[.36,.38,.41],16:[.8,.48,.05],17:[.8,.6,.2],18:[.8,.2,.015],19:[.85,.62,.16],20:[.1,.23,.15],21:[.1,.075,.055],22:[.34,.33,.32],23:[.03,.029,.028],24:[.46,.48,.52],25:[.5,.47,.41],26:[.17,.095,.04],27:[.3,.31,.33]},Mp=[[.42,.385,.435],[.095,.055,.15],[.66,.36,.035],[.03,.03,.031],[0,0,0],[.1,.08,.06],[.08,.05,.12],[.66,.36,.035],[.022,.021,.02],[.42,.41,.38],[.23,.19,.14],[.36,.37,.36],[.25,.24,.23],[.25,.25,.245]],wp=(i,t,e,n)=>{let s=mu(e),r=Math.floor(e)%16,a=(Math.round(t)%20+20)%20,o;if(i===0)o=t>.5?[5,.3,.28,.25,0]:[5,.5,.47,.42,0];else if(i===1)o=[8,.3,.295,.285,.3];else if(i===4){let c=Ky(t*1.7);o=c>.62?[1,.2,.125,.1,0]:[4,...Sc([.24,.22,.19],[.34,.32,.29],c),0]}else if(i===5)o=[0,.095,.082,.066,0];else if(i===6)o=[0,.032,.036,.034,.5];else if(i===7)o=[n<4.72?7:6,.38,.37,.355,0];else if(i===12)o=[0,.3,.3,.31,.8];else if(i===11)o=[0,.03,.028,.02,1];else if(i===13)o=[0,...Qy[Math.round(t)]||[.3,.3,.3],[1,2,8,11,12,19,24].includes(Math.round(t))?.5:0];else if(i===10)o=t<.5?[3,.42,.425,.43,.1]:t<1.5?[8,.15,.073,.06,.5]:t<4.5?[14,.22,.17,.09,0]:t<5.5?[4,.33,.325,.316,.2]:[0,.05,.045,.04,.4];else if(i===14){let c=Jy[Math.floor(e)%16];a===0?o=r===0||r===3?[1,...r===3?Sc([.27,.215,.14],[.33,.27,.19],s):Sc([.21,.085,.055],[.29,.125,.08],s),0]:r===1?[2,...[[.46,.42,.33],[.36,.37,.36],[.42,.3,.23],[.3,.35,.36],[.5,.49,.45]][Math.floor(s*5.5)%5],0]:r===2?[3,.33,.322,.305,0]:[4,.29,.285,.27,0]:a===1?o=[5,...Sc([.4,.385,.35],[.29,.28,.26],s),0]:a===4||a===9?o=[0,...c,.5]:a===11?o=[0,...c.map(h=>h*1.2+.04),0]:a===5?o=[0,.44,.43,.4,.2]:a===6?o=[10,.075,.08,.09,.3]:a===7?o=[0,.035,.037,.036,.4]:a===8?o=[11,.27,.28,.28,.3]:o=[0,.24,.11,.07,0]}else if(i===17){let c=Math.round(t);o=[30+c,...Mp[c]||Mp[0],[0,1,2,7,11,13].includes(c)?.35:0]}else o=[0,.3,.3,.3,0];return o};var jy=["THE WET GULL","GRAND FRYERS","DAMP & SONS","LAST BUS BAR","CURTAINS CURTAINS","NO BOTHER TRAVEL","SLIGHTLY USED","LUCKY SEVENS","THE OTHER CHIPPER","GRAND SO CAFE","HALF PRICE HATS","SOUND OUT RECORDS","MIND YOUR STEP SHOES","BIG COAT LITTLE COAT","CLOSING DOWN SINCE 91","PHONE CARDS"];function Sp(){let i=document.createElement("canvas");i.width=i.height=2048;let t=i.getContext("2d");t.fillStyle="#000",t.fillRect(0,0,2048,2048),t.fillStyle="#fff",t.textAlign="center",t.textBaseline="middle";let e=["bold 92px Georgia, serif",'900 88px "Arial Black", Arial, sans-serif',"italic bold 96px Georgia, serif",'bold 92px "Trebuchet MS", Arial, sans-serif'];return jy.forEach((n,s)=>{t.font=e[s%4],t.fillText(n,512+s%2*1024,Math.floor(s/2)*256+128,940)}),i}var Ur=0,Tp=1,So=2,To=3,Ap=4,gu=5,Tc=6,vu=7,Nr=8,Ep=9;var t2=11,e2=12,Vs=13,yu=41,mt=()=>(yu=yu*16807%2147483647)/2147483647,ps=(i,t)=>[i[0]-t[0],i[1]-t[1],i[2]-t[2]],Ao=(i,t)=>[i[1]*t[2]-i[2]*t[1],i[2]*t[0]-i[0]*t[2],i[0]*t[1]-i[1]*t[0]],Ro=class{constructor(){q(this,"p",[]);q(this,"n",[]);q(this,"c",[]);q(this,"r",[]);q(this,"i",[]);q(this,"bend",t=>t)}quad(t,e,n=0,s,r=[0,0,1,0,1,1,0,1],a){let o=t.map(this.bend),c=this.p.length/3,h=Ao(ps(o[1],o[0]),ps(o[3],o[0]));Math.hypot(...h)<1e-9&&(h=Ao(ps(o[2],o[1]),ps(o[3],o[1])));let f=Math.hypot(...h)||1,u=s&&h[0]*s[0]+h[1]*s[1]+h[2]*s[2]<0?-1:1;o.forEach((l,d)=>{this.p.push(...l);let v=a?a[d]:h.map(x=>x/f*u);this.n.push(...v),this.c.push(e,n),this.r.push(r[d*2],r[d*2+1],n)}),this.i.push(c,c+1,c+2,c,c+2,c+3)}box(t,e,n,s,r,a,o,c=mt(),h){let f=h||(v=>v),u=(v,x,p)=>f([v,x,p]),l=u((t+e)/2,(n+s)/2,(r+a)/2),d=v=>{let x=[0,1,2].map(p=>(v[0][p]+v[2][p])/2);this.quad(v,o,c,ps(x,l))};d([u(t,n,r),u(t,n,a),u(t,s,a),u(t,s,r)]),d([u(e,n,r),u(e,n,a),u(e,s,a),u(e,s,r)]),d([u(t,s,r),u(e,s,r),u(e,s,a),u(t,s,a)]),d([u(t,n,r),u(e,n,r),u(e,n,a),u(t,n,a)]),d([u(t,n,r),u(e,n,r),u(e,s,r),u(t,s,r)]),d([u(t,n,a),u(e,n,a),u(e,s,a),u(t,s,a)])}bar(t,e,n,s,r=6,a=mt()){let o=ps(e,t),c=Math.hypot(...o),h=o.map(v=>v/c),f=Math.abs(h[1])>.9?[1,0,0]:[0,1,0],u=Ao(h,f),l=Math.hypot(...u);u=u.map(v=>v/l);let d=Ao(h,u);for(let v=0;v<r;v++){let x=b=>{let y=b/r*6.2832,C=Math.cos(y),S=Math.sin(y);return u.map((A,L)=>A*C+d[L]*S)},p=x(v),g=x(v+1),T=(b,y)=>b.map((C,S)=>C+y[S]*n);this.quad([T(t,p),T(t,g),T(e,g),T(e,p)],s,a,p,void 0,[p,g,g,p])}}done(){let t=new se;return t.setAttribute("position",new ce(this.p,3)),t.setAttribute("normal",new ce(this.n,3)),t.setAttribute("vc",new ce(this.c,2)),t.setAttribute("rp",new ce(this.r,3)),t.setIndex(this.i),t}},Eo=i=>i>=nn.dip?0:(i-nn.dip)*(3.3-2.67)/(nn.dip+23.4),Ti=[[.8,6],[-5.7,.3],[-12.2,-6.2],[-17.5,-12.7],[-25,-18]],Gt={low:.06,floor:.24,belt:.86,sill:.99,top:2.34,band:2.52},xu=1.2,n2=.06,zn=[[1.2,Gt.band],[1.195,2.72],[1.165,2.92],[1.09,3.1],[.96,3.23],[.78,3.285],[.5,3.3]];function _u(){let i=new Ro,t=new Ro,e=0,n=l=>Je+l,s=0,r=0;i.bend=t.bend=l=>{let d=l[2]-s;return[l[0]+d*r,l[1]+Eo(l[2]),l[2]]};let a=(l,d)=>{e++,t.quad(l,Ap,e+.5,d)},o=(l,d,v=Ur)=>{for(let x of[-1,1])for(let p=0;p+1<zn.length;p++){let[g,T]=zn[p],[b,y]=zn[p+1],C=p?[zn[p+1][1]-zn[p-1][1],zn[p-1][0]-zn[p+1][0]]:[1,0],S=Math.min(zn.length-1,p+2),A=p+2>zn.length-1?[0,1]:[zn[S][1]-zn[p][1],zn[p][0]-zn[S][0]],L=M=>{let _=Math.hypot(...M);return[x*M[0]/_,M[1]/_,0]};i.quad([[n(x*g),T,l],[n(x*g),T,d],[n(x*b),y,d],[n(x*b),y,l]],v,.5,void 0,void 0,[L(C),L(C),L(A),L(A)])}i.quad([[n(-.5),3.3,l],[n(.5),3.3,l],[n(.5),3.3,d],[n(-.5),3.3,d]],v,.5,[0,1,0])},c=(l,d,v)=>{let x=n(d*.7),p=(mt()-.5)*.1;if(mt()<.16){i.box(x-.24,x+.24,.3,.42,l-.5,l-.02,Tc,mt(),T=>[T[0]+d*-.3,T[1],T[2]]);return}i.box(x-.4,x+.4,.58,.68,l-.21,l+.21,Tc),i.box(x-.4,x+.4,.66,1.24,l+v*.2-.035,l+v*.2+.035,Tc,mt(),T=>[T[0],T[1],T[2]+(T[1]-.66)*(v*.16+p)]),i.box(x-.3,x+.3,Gt.floor,.58,l-.03,l+.03,Nr),i.bar([x-d*.4,1.22,l+v*.3],[x-d*.4,1.36,l+v*.3],.016,vu,5)},h=(l,d)=>{i.box(n(-1.13),n(1.13),Gt.low+.06,Gt.floor,l,d,gu,.5),i.quad([[n(-1.13),2.4,l],[n(1.13),2.4,l],[n(1.13),2.4,d],[n(-1.13),2.4,d]],Ep,.5,[0,-1,0]);for(let v=l+.7;v<d;v+=1.55)for(let x of[-1,1])if(mt()<.8){let p=mt()<.2?.4:0;i.bar([n(x*.36),Gt.floor,v],[n(x*(.36-p)),2.4-p*.5,v+p],.017,vu,6)}for(let v of[-1,1])i.bar([n(v*.42),2.14,l+.2],[n(v*.42),2.14,d-.2],.015,vu,5);for(let v=0;v<2;v++){let x=l+.8+mt()*(d-l-1.6),p=(mt()-.5)*.8,g=.5+mt()*.7;i.box(n(p-.28),n(p+.28),2.36,2.38,x,x+1.2,Ep,mt(),T=>[T[0],T[1]-(T[2]-x)*g,T[2]])}for(let v=0;v<9;v++)i2(i,n((mt()-.5)*1.9),Gt.floor,l+mt()*(d-l),.12+mt()*.3,.03+mt()*.07)},f=(l,d,v)=>{let x=d,p=n(l*xu),g=n(l*(xu-n2)),T=(y,C,S,A,L,M=0)=>i.box(Math.min(p,g)-(l<0?M:0),Math.max(p,g)+(l>0?M:0),S,A,y,C,L,.5),b=n(l*(xu-.03));for(let[y,C]of v){let S=x-C,A=x;if(x=S,y==="p"){T(S,A,Gt.low,Gt.top,Ur);continue}if(y==="w"){T(S,A,Gt.low,Gt.belt,Ur),T(S,A,Gt.belt,Gt.sill,So,.004);let L=(S+A)/2,M=C>1.8?[[S,L-.02],[L+.02,A]]:[[S,A]];C>1.8&&T(L-.02,L+.02,Gt.sill,Gt.top,To);for(let[_,w]of M)a([[b,Gt.sill,_],[b,Gt.sill,w],[b,Gt.top,w],[b,Gt.top,_]],[l,0,0])}if(y==="d"){let L=mt(),M=(S+A)/2;T(S,A,Gt.low,Gt.floor,So,.004);for(let _ of[-1,1]){let w=L<.4?C*.42*(_>0?1:.8):L<.65&&_>0?.3:0,I=(_<0?S:M)+_*w,P=(_<0?M:A)+_*w,F=l*(w?.05:-.01),O=L>.85&&_>0?.16:0,U=B=>[B[0]+F+l*O*(B[1]-Gt.floor)*-.4,B[1],B[2]+O*(B[1]-1)],X=(B,st,ct,gt)=>i.box(Math.min(b,b+l*.03),Math.max(b,b+l*.03),ct,gt,B,st,To,.5,U);X(I,I+.05,Gt.floor,Gt.top),X(P-.05,P,Gt.floor,Gt.top),X(I,P,Gt.floor,Gt.floor+.1),X(I,P,Gt.top-.08,Gt.top),a([[b,Gt.floor+.1,I+.05],[b,Gt.floor+.1,P-.05],[b,Gt.top-.08,P-.05],[b,Gt.top-.08,I+.05]].map(U),[l,0,0])}}}},u=(l,d,v,x)=>{s=(l+d)/2,r=[0,.008,-.012,.01,-.004][x];let p=d-l,g=v.reduce((b,y)=>b+y[1],0),T=v.map(([b,y])=>[b,y*p/g]);for(let b of[-1,1])f(b,d,T),i.quad([[n(b*1.204),Gt.top,l],[n(b*1.204),Gt.top,d],[n(b*1.204),Gt.band-.05,d],[n(b*1.204),Gt.band-.05,l]],Tp,.5,[b,0,0]),i.quad([[n(b*1.206),Gt.band-.05,l],[n(b*1.206),Gt.band-.05,d],[n(b*1.206),Gt.band,d],[n(b*1.206),Gt.band,l]],So,.5,[b,0,0]);o(l,d),h(l,d);for(let b=d-.9,y=0;b>l+.5;b-=1,y++)for(let C of[-1,1])T.reduce((A,[L,M])=>{let _=A.z-M;return L==="d"&&b<A.z+.25&&b>_-.25&&(A.hit=!0),A.z=_,A},{z:d,hit:!1}).hit||c(b,C,y%2?1:-1);i.box(n(-1),n(1),-.06,Gt.low+.06,l+.3,d-.3,Nr)};u(Ti[1][0],Ti[1][1],[["p",.2],["d",1.4],["w",2.6],["p",.12],["d",1.4],["p",.2]],1),u(Ti[2][0],Ti[2][1],[["p",.2],["w",1.3],["p",.1],["w",2.6],["p",.1],["w",1.3],["p",.2]],2),u(Ti[3][0],Ti[3][1],[["p",.15],["d",1.4],["w",1.7],["d",1.4],["p",.15]],3);for(let l=0;l<4;l++){let d=Ti[l][0],v=Ti[l+1][1],x=7;s=0,r=0;for(let p=0;p<x;p++){let g=v+(d-v)*p/x,T=v+(d-v)*(p+1)/x,b=p%2?1.1:1.15;for(let y of[-1,1])i.box(n(y>0?b-.05:-b),n(y>0?b:-b+.05),.12,2.95,g,T,To);i.box(n(-1.08),n(1.08),p%2?3.12:3.2,p%2?3.24:3.285,g,T,To)}i.box(n(-1.05),n(1.05),.1,Gt.floor,v,d,gu,.5)}for(let l of[1,-1]){let d=l>0?nn.n:nn.s,v=d-l*2.5;s=0,r=0;let x=w=>d-l*w,p=18,g=[Gt.low,.32,.58,.8,.88,.99,1.02,1.5,2,2.45,2.72,2.95,3.12,3.24,3.3],T=w=>w<.62?.06+.1*Math.pow(Math.abs(w-.42)/.4,2):w<1?.08+(w-.62)*.55:.29+(w-1)*.62+Math.max(0,w-2.75)**2*1.6,b=w=>w>2.6?1.2-Math.pow((w-2.6)/.7,2.6)*.34:1.2-Math.max(0,.5-w)*.22,y=(w,I)=>{let P=Math.sin(w*Math.PI/2),F=Math.abs(P),O=b(I),U=T(I),X=1-Math.pow(1-Math.pow(F,3.4),.5);return[n(P*O),I,x(U+(1.75-U*.5)*X*.75+Math.pow(F,2)*.12)]},C=(w,I)=>{let F=ps(y(Math.min(.999,w+.01),I),y(Math.max(-.999,w-.01),I)),O=ps(y(w,Math.min(3.299,I+.01)),y(w,I-.01)),U=Ao(F,O),X=Math.hypot(...U)||1;U=U.map(st=>st/X);let B=[w,.15,l];return U[0]*B[0]+U[1]*B[1]+U[2]*B[2]<0?U.map(st=>-st):U};for(let w=0;w+1<g.length;w++)for(let I=0;I<p;I++){let P=(I/p*2-1)*.985,F=((I+1)/p*2-1)*.985,O=g[w],U=g[w+1],X=Math.abs((P+F)/2),B=[y(P,O),y(F,O),y(F,U),y(P,U)];O>=1.01&&U<=2.73&&X<.64||i.quad(B,O>=.79&&U<=.995?So:O>=.98&&U<=2.73?To:Ur,.5,void 0,void 0,[C(P,O),C(F,O),C(F,U),C(P,U)])}e++;let S=Math.round(p*.18),A=[1.02,1.5,2,2.45,2.72];for(let w=0;w<4;w++)for(let I=S;I<p-S;I++){let P=U=>(U/p*2-1)*.985,F=U=>(U-S)/(p-2*S),O=U=>(U-1.02)/1.7;t.quad([y(P(I),A[w]),y(P(I+1),A[w]),y(P(I+1),A[w+1]),y(P(I),A[w+1])],Ap,e+.5,void 0,[F(I),O(A[w]),F(I+1),O(A[w]),F(I+1),O(A[w+1]),F(I),O(A[w+1])],[C(P(I),A[w]),C(P(I+1),A[w]),C(P(I+1),A[w+1]),C(P(I),A[w+1])])}for(let w of[-1,1]){let I=[-1,1].includes(w)?y(w*.985,1.5):[0];for(let P=0;P+1<g.length;P++){let F=g[P],O=g[P+1],U=y(w*.985,F),X=y(w*.985,O);F>=.98&&O<=2.46||i.quad([U,[n(w*b(F)),F,v],[n(w*b(O)),O,v],X],F>=.79&&O<=.995?So:F>=2.4&&O<2.8?Tp:Ur,.5,[w,0,0])}a([[n(w*1.185),1,v],[n(w*1.185),1,I[2]],[n(w*1.185),2.45,I[2]],[n(w*1.185),2.45,v]],[w,0,0])}let L=x(1.55);i.quad([[n(-.86),3.3,L],[n(.86),3.3,L],[n(.86),3.3,v],[n(-.86),3.3,v]],Ur,.5,[0,1,0]);for(let w of[-1,1]){let I=y(w*.56,.84);Rp(i,I[0],I[1]-.02,I[2]+l*.012,w,l),Rp(i,y(w*.42,.42)[0],.42,y(w*.42,.42)[2]+l*.01,w,l,.5)}i.bar([n(.1),1.04,x(.3)],[n(-.45),1.62,x(.7)],.012,Nr,5),i.box(n(-.9),n(.9),Gt.floor,.92,l>0?x(.95):x(.55),l>0?x(.55):x(.95),Nr),i.box(n(-.22),n(.22),Gt.floor,1.35,Math.min(x(1.5),x(1.8)),Math.max(x(1.5),x(1.8)),Tc);let M=l>0?Ti[0][0]:v,_=l>0?v:Ti[4][1];u(M,_,l>0?[["p",.12],["d",1.3],["p",.1],["w",1.2]]:[["p",.15],["w",2.2],["d",1.4],["p",.1]],l>0?0:4),i.box(n(-1.12),n(1.12),Gt.low,Gt.floor,Math.min(v,x(.6)),Math.max(v,x(.6)),gu,.5)}s=0,r=0,i.box(He.x-.3,He.x+.3,3.29,He.y,He.z0,He.z1,Vs,.4);for(let l=He.z0+.3;l<He.z1;l+=.34)i.box(He.x-.305,He.x+.305,3.4,3.52,l,l+.05,Nr);for(let l of[-1,1])i.box(n(l*1.1)-.03,n(l*1.1)+.03,3.1,3.3,nn.dip,4.2,Vs,.6);i.box(n(-.75),n(-.25),3.29,3.31,-3.6,-2.7,Vs,.2),i.bar([n(-.8),3.33,-13.4],[n(-.8),3.33,-16.4],.03,Nr,6),i.bar([n(-.95),3.35,-13.2],[n(-1.5),4.3,-14.6],.022,Vs,6),i.bar([n(-1.5),4.3,-14.6],[n(-1.62),3,-15.9],.018,Vs,6),i.bar([n(-1.9),4.32,-14.6],[n(-1.1),4.28,-14.6],.02,Vs,6);for(let l of[3.6,2,-7.6,-10.8,-14,-16.2])for(let d of[-1,1]){let v=new xi(.27,.27,.09,18).rotateZ(Math.PI/2),x=v.attributes.position,p=v.attributes.normal,g=v.index;for(let T=0;T<g.count;T+=3){let b=[0,1,2].map(C=>{let S=g.getX(T+C);return[x.getX(S)+n(d*.74),x.getY(S)+.15,x.getZ(S)+l]}),y=[0,1,2].map(C=>{let S=g.getX(T+C);return[p.getX(S),p.getY(S),p.getZ(S)]});i.quad([b[0],b[1],b[2],b[2]],Vs,.9,void 0,void 0,[y[0],y[1],y[2],y[2]])}}return{solid:i.done(),glass:t.done()}}var Rp=(i,t,e,n,s,r,a=1)=>{for(let c=0;c<12;c++){let h=c/12*6.2832,f=(c+1)/12*6.2832,u=(l,d)=>[t+Math.cos(l)*.15*d*a,e+Math.sin(l)*.085*d*a,n-r*Math.cos(l)*s*.07*d*a];i.quad([[t,e,n+r*.02],u(h,1),u(f,1),u(f,1)],t2,a<1?.9:.2,[0,0,r])}},i2=(i,t,e,n,s,r,a=e2)=>{let c=mt(),h=Array.from({length:9},()=>.75+mt()*.5),f=(u,l)=>{let d=u/9*6.2832,v=s*l*h[u%9];return[t+Math.cos(d)*v,e+r*(1-l)*(.8+.4*h[(u+3)%9])+.002,n+Math.sin(d)*v*1.25]};for(let u=0;u<9;u++)i.quad([f(u,1),f(u+1,1),f(u+1,.45),f(u,.45)],a,c,[0,1,0]),i.quad([f(u,.45),f(u+1,.45),[t,e+r,n],[t,e+r,n]],a,c,[0,1,0])};var Cp=[40,12,-16,-46,-78,-112,-150,-186,-214].map(i=>({x:-14.75,z:i,r:.1,h:6}));function Pp(i=1024){let t=document.createElement("canvas");t.width=t.height=i;let e=t.getContext("2d"),n=77,s=()=>(n=n*16807%2147483647)/2147483647,r=i/2;e.globalAlpha=.004,e.fillStyle="#48562c",e.fillRect(0,0,i,i),e.globalAlpha=1;let a=(c,h)=>{e.save(),e.beginPath(),e.rect(c%2*r,Math.floor(c/2)*r,r,r),e.clip(),e.translate(c%2*r,Math.floor(c/2)*r),h(),e.restore()},o=(c,h,f,u)=>{let l=62+s()*58;e.save(),e.translate(c,h),e.rotate(u),e.fillStyle=`rgb(${l*.66|0},${l|0},${l*.42|0})`,e.beginPath();for(let[d,[v,x]]of[[0,-1],[.28,-.45],[.92,-.38],[.55,.12],[.62,.62],[0,.5],[-.62,.62],[-.55,.12],[-.92,-.38],[-.28,-.45]].entries())d?e.lineTo(v*f,x*f):e.moveTo(v*f,x*f);e.fill(),e.strokeStyle="rgba(170,185,130,.5)",e.lineWidth=f*.06,e.beginPath();for(let[d,v]of[[0,-.9],[.7,-.3],[-.7,-.3]])e.moveTo(0,.45*f),e.lineTo(d*f,v*f);e.stroke(),e.restore()};return a(0,()=>{for(let c=0;c<46;c++){let h=s()*6.283,f=Math.sqrt(s())*r*.4;o(r/2+Math.cos(h)*f,r/2+Math.sin(h)*f,r*(.055+.045*s()),s()*6.28)}}),a(1,()=>{for(let c=0;c<3;c++){let h=r*(.25+.25*c),f=r*(.65+.3*s());e.strokeStyle="#3a3324",e.lineWidth=r*.01,e.beginPath(),e.moveTo(h,0);let u=s()*6;for(let l=0;l<f;l+=6)e.lineTo(h+Math.sin(l*.02+u)*r*.03,l);e.stroke();for(let l=0;l<f;l+=r*.052)o(h+Math.sin(l*.02+u)*r*.03+(s()-.5)*r*.1,l,r*(.05-.025*l/f),Math.PI+(s()-.5)*1.6)}}),a(2,()=>{for(let c=0;c<64;c++){let h=r*(.18+.64*s()),f=h+(s()-.5)*r*.62,u=r*(.35+.6*s()),l=70+s()*70,d=s()<.45;e.strokeStyle=d?`rgb(${l*1.35|0},${l*1.15|0},${l*.62|0})`:`rgb(${l*.7|0},${l|0},${l*.38|0})`,e.lineWidth=r*(.008+.008*s()),e.beginPath(),e.moveTo(h,r),e.quadraticCurveTo(h+(f-h)*.2,r-u*.6,f,r-u),e.stroke()}}),a(3,()=>{for(let c=0;c<4;c++){let h=r*(.3+.13*c),f=r*(.6+.32*s()),u=(s()-.5)*.5;e.strokeStyle="#6b5a38",e.lineWidth=r*.01,e.beginPath(),e.moveTo(h,r),e.lineTo(h+u*f,r-f),e.stroke();for(let l=.25;l<1;l+=.09){let d=s()<.5?-1:1,v=h+u*f*l,x=r-f*l,p=r*.13*(1.1-l);e.beginPath(),e.moveTo(v,x),e.lineTo(v+d*p,x-p*.9),e.stroke(),e.fillStyle=s()<.5?"#8a7444":"#5d6a34",e.beginPath(),e.ellipse(v+d*p,x-p*.9,r*.022,r*.012,d,0,6.3),e.fill()}}}),t}function Ip(i=1){yu=97;let t=new Map,e=c=>{let h=Math.floor(c/46),f=t.get(h);return f||t.set(h,f=new Ro),f},n=(c,h,f,u,l,d,v=mt()<.5)=>{let x=e(c[2]),p=x.p.length/3,g=l%2*.5,T=Math.floor(l/2)*.5,b=Math.min(.96,d)+Math.floor(mt()*8),y=v?-1:1;for(let[C,S]of[[-1,-1],[1,-1],[1,1],[-1,1]])x.p.push(c[0]+h[0]*C+f[0]*S,c[1]+h[1]*C+f[1]*S,c[2]+h[2]*C+f[2]*S),x.n.push(...u),x.c.push(0,S),x.r.push(g+.25+C*y*.245,T+.25-S*.245,b);x.i.push(p,p+1,p+2,p,p+2,p+3)},s=(c,h,f,u=2,l)=>{Pr(h);let d=l??Xt(c,h),v=mt()*3.14;for(let x=0;x<2;x++){let p=v+x*1.45,g=f*(.7+mt()*.5);n([c,d+f*.47,h],[Math.cos(p)*g,0,Math.sin(p)*g],[(mt()-.5)*f*.2,f*.5,(mt()-.5)*f*.2],[0,1,0],u,.62+mt()*.3)}},r=c=>Math.round(c*i),a=(c,h,f,u,l,d=0)=>{let v=(mt()-.5)*(d?.3:6),x=(mt()-.5)*.5,p=[x*l*.5,Math.sin(v)*l,Math.cos(v)*l],g=[u*l*(d?.1:.25),Math.cos(v)*l,-Math.sin(v)*l];n([c+u*(.03+mt()*.1),h,f],p,g,[u*.8,.45,0],d,.45+mt()*.5)},o=[[2.6,-3.4],[-1,-5.2],[-6.5,-4.6],[-13.4,-4],[-20.5,-3]];for(let[c,h]of[[1,1],[-1,1.2]])for(let[f,u]of o)for(let l=0;l<r(64*h);l++){let d=Math.pow(mt(),1.4),v=f+(mt()+mt()-1)*Math.abs(u)*.55,x=3.18-d*(1.2+1.5*Math.abs(Math.sin(v*1.9))),p=Eo(v);x>2.9?n([Je+c*(1.1+mt()*.08),x+p+.02,v],[0,0,.2],[c*.16,-.1,0],[c*.5,.85,0],0,.7+mt()*.25):a(Je+c*1.2,x+p,v,c,.13+mt()*.14,mt()<.3?1:0)}for(let c=0;c<r(120);c++){let h=5-mt()*29,f=mt()<.5?-1:1;s(Je+f*(1.26+mt()*.22),h,.14+mt()*.24,mt()<.16?3:2,-.12)}for(let c=0;c<r(46);c++){let h=3-mt()*26,f=mt()<.5?-1:1,u=.72+mt()*.32;s(Je+f*u,h,.1+mt()*.16,2,3.27+Eo(h))}for(let c=0;c<r(70);c++){let h=4-mt()*28;s(Je+(mt()-.5)*2,h,.16+mt()*.34,mt()<.4?3:mt()<.3?0:2,Gt.floor+Eo(h)-.02)}for(let c=0;c<r(40);c++){let h=3-mt()*26,f=mt()<.5?-1:1;n([Je+f*(.5+mt()*.6),2.1+Eo(h),h],[.02,0,.22],[0,.3,0],[f,.2,0],1,.3)}for(let c=0;c<r(520);c++){let h=70-mt()*300;h<5.5&&h>-25.5||s(Je+(mt()-.5)*2.7,h,.07+mt()*mt()*.26)}Wi.forEach((c,h)=>{for(let f=0;f<r(h?300:420);f++){let u=72-mt()*300,l=h%2?1:-1,d=mt()<.8;s(c+l*(d?.05+mt()*.16:-.32),u,.07+mt()*mt()*.28,mt()<.1?3:2)}});for(let[c,h]of[[8.86,-1],[-36.9,1]])for(let f=0;f<r(420);f++){let u=70-mt()*298;u<-38&&u>-51.3||u<43&&u>29.6||u<-62&&u>-69.8&&c<0||u<-126&&u>-139||Math.sin(u*.37)+Math.sin(u*.91+2)<-.2||s(c+h*mt()*.25,u,.1+mt()*mt()*.5,mt()<.25?3:2)}for(let[c,h]of[[1.5,7.6],[-1.5,4.6],[2.5,3]]){let f=bi.z+c*bi.bay;for(let u=0;u<r(h*46);u++){let l=Math.pow(mt(),1.25),d=.2+l*h,v=Math.PI+1.1*Math.sin(d*.8+c)+(mt()-.5)*(2.8-2*l),x=.62+mt()*.05,p=Math.cos(v),g=Math.sin(v),T=.12+mt()*.13,b=mt()*6;n([bi.col+p*(x+.02),d,f+g*(x+.02)],[-g*T*Math.cos(b)+p*.03,Math.sin(b)*T,p*T*Math.cos(b)],[g*T*Math.sin(b)+p*T*.3,Math.cos(b)*T,-p*T*Math.sin(b)+g*T*.3],[p*.85,.4,g*.85],0,.5+.45*mt())}}for(let c=0;c<r(520);c++){let h=Math.pow(mt(),1.3),f=27-Math.pow(mt(),1.5)*(6.5-3*h),u=h*9.5;a(bi.wall-.02,u+.1,f,-1,.16+mt()*.16,mt()<.2?1:0)}for(let c=0;c<r(420);c++){let h=Math.floor(mt()*5),f=[-52.2,-96,-124,-141,-206][h],u=Math.pow(mt(),1.2),l=[8,11,7,12,9][h];a(h?8.98:8.4,.2+u*l,f-(h===0?0:1)*mt()*3+(mt()-.5)*(3.2-2*u),-1,.18+mt()*.2,mt()<.25?1:0)}return[...t.values()].map(c=>c.done())}var s2=[[-17,52],[-18.6,64],[-16.4,-9],[-18.6,-20],[-16.6,-33],[-18.8,-55],[-17,-64],[-18.6,-73],[-17,-91],[-19,-123],[-17,-157],[-18.6,-165],[-17.2,-180],[-18.4,-212],[-1.1,-57],[-1.1,-71],[-1.1,-92],[-1.1,-111],[-1.1,-158],[-1.1,-190],[-1.1,-204],[20,-49.8],[28,-49.8]],bu=[];for(let i=-3;i<16;i++)bu.push([-2.02,2-18*i]),i!==7&&i!==12&&bu.push([-18,-7-18*i]);function Lp(){let i=bi.z;Le.push(...Cp),Le.push({x:-1.65,z:-40.2,r:.16,h:3.3},{x:11,z:-49.3,r:.08,h:7},{x:12.6,z:-49.9,r:.7,h:1.6});for(let t=0;t<8;t++)Le.push({x:15.4+t*1.56,z:-48.6,r:.7,h:1});for(let[t,e]of bu)Le.push({x:t,z:e,r:.15,h:8});for(let t=0;t<6;t++)Le.push({x:-2.1,z:-24.5-t*1.6,r:.07,h:1});for(let[t,e]of s2)Le.push({x:t,z:e,r:.24,h:5});for(let t=-2.5;t<=2.5;t++)Le.push({x:bi.col,z:i+t*bi.bay,r:.82,h:12});Le.push({x:Yn,z:Rr,r:1.5,h:99});for(let t of bo)Le.push({x:Yn,z:t.z,r:t.n==="oconnell"?2.5:.95,h:9})}function Dp(i,t,e,n,s=.043){let c=[],h=(l,d)=>{let v=(l/72*2-1)*i,x=(d/54*2-1)*t,p=Math.hypot(v,x)||1e-6,g=Math.atan(p)/n*e;return g>e*1.06||Math.abs(v/p*g)>.53||Math.abs(x/p*g)>.405},f=0;for(let l=0;l<54;l++){let d=-1;for(let v=0;v<=72;v++)if(v<72&&h(v,l)&&h(v+1,l)&&h(v,l+1)&&h(v+1,l+1))f++,d<0&&(d=v);else if(d>=0){let p=S=>(S/72*2-1)*i*s*(S===0||S===72?1.02:1),g=S=>(S/54*2-1)*t*s*(S===0||S===54?1.02:1),T=p(d),b=p(v),y=g(l),C=g(l+1);c.push(T,y,-s,b,y,-s,b,C,-s,T,y,-s,b,C,-s,T,C,-s),d=-1}}let u=new se;return u.setAttribute("position",new ce(c.length?c:[0,0,1,0,0,1,0,0,1],3)),u.setAttribute("normal",new ce(new Array(c.length||9).fill(0),3)),{g:u,share:f/(72*54)}}var Ne=(i=0,t=0,e=0)=>new N(i,t,e);var ms=()=>new we,r2="root spine chest neck head clavL armL foreL handL finL legL shinL footL clavR armR foreR handR finR legR shinR footR".split(" "),Mu=[-1,0,1,2,3,2,5,6,7,8,0,10,11,2,13,14,15,16,0,18,19],Ie={};r2.forEach((i,t)=>Ie[i]=t);var zr=Ne(0,1,0),Fr=Ne(0,0,1),Or=(i,t=0,e=1)=>Math.min(e,Math.max(t,i)),Se=(i,t,e)=>{let n=Or((e-i)/(t-i));return n*n*(3-2*n)},_n=(i,t,e)=>i+(t-i)*e,o2=new re,Co=Ne(),wu=Ne(),Up=Ne(),Np=(i,t)=>(Co.copy(i).normalize(),wu.copy(t).addScaledVector(Co,-t.dot(Co)).normalize(),Up.crossVectors(Co,wu),ms().setFromRotationMatrix(o2.makeBasis(Co,wu,Up))),Gs=(i,t,e,n)=>Np(e,n).multiply(Np(i,t).invert()),Zn=(...i)=>i.flat(),Xi=[[.52,.85,.15],[-.1,1,.1]],Yi=[[.35,-.75,-.5],[-.2,-.6,-.8]],Po=Zn([-.03,-.155,.735],[.04,.3,.95],[.2,.95,-.3],[.08,.56,.83],[.3,.8,-.52],[.12,.5,.86],[.42,.78,-.42],[.24,.34,.91],[.74,.6,-.2],[.13,.05,.99],[.9,.42,-.16],[.27,.26,-.36],[-.42,-.02,-.13],...Xi,...Yi),a2=Zn([-.02,-.11,.905],[.02,.16,.98],[.2,.97,-.16],[.04,.27,.96],[.28,.9,-.27],[.06,.24,.97],[.4,.88,-.25],[.12,.18,.98],[.72,.66,-.15],[.06,.03,.99],[.92,.38,-.08],[.24,.2,-.42],[-.34,.02,-.34],...Xi,...Yi),Su=Zn([-.02,-.2,.56],[.05,.52,.85],[.18,.86,-.52],[.1,.78,.63],[.26,.62,-.74],[.16,.7,.7],[.4,.62,-.66],[.28,.4,.87],[.76,.55,-.3],[.16,.1,.98],[.92,.34,-.2],[.24,.22,-.44],[-.38,.1,-.32],...Xi,...Yi),zp=Zn([-.02,-.09,.9],[0,.1,.99],[.24,.96,-.1],[0,.16,.98],[.34,.92,-.12],[.02,.16,.98],[.46,.88,-.12],[.12,.24,.96],[.78,.6,-.22],[.1,.1,.98],[.9,.38,-.24],[.34,.3,.1],[-.4,.12,.14],...Xi,...Yi),Tu=Zn([-.02,-.14,.6],[.04,.34,.94],[.22,.92,-.34],[.08,.52,.85],[.3,.82,-.48],[.12,.46,.88],[.44,.78,-.42],[.24,.36,.9],[.78,.55,-.34],[.16,.14,.97],[.88,.34,-.36],[.38,.32,.04],[-.46,.06,.1],...Xi,...Yi),c2=Zn([-.02,-.19,.58],[.05,.46,.88],[.2,.88,-.46],[.1,.7,.7],[.28,.7,-.66],[.14,.62,.76],[.42,.68,-.58],[.24,.38,.89],[.78,.54,-.3],[.14,.1,.98],[.9,.36,-.24],[.4,.3,-.2],[-.48,.06,-.1],...Xi,...Yi),l2=Zn([-.03,-.15,.7],[.04,.32,.94],[.2,.94,-.32],[.06,.52,.85],[.3,.82,-.48],[.08,.46,.88],[.44,.78,-.42],[.2,.34,.92],[.78,.56,-.26],[.12,.08,.99],[.9,.38,-.2],[.38,.34,-.06],[-.48,.12,.02],...Xi,...Yi),h2=Zn([.1,-.03,.8],[.26,.06,.96],[.9,.42,-.24],[.46,.08,.88],[.86,.3,-.4],[.42,.06,.9],[.88,.2,-.4],[.3,.04,.95],[.96,.14,-.24],[.08,.02,.99],[.98,.12,-.06],[-.18,-.16,-.44],[.24,.16,-.4],[1,.25,.15],[1,.15,.1],[-.5,-.5,-.5],[-.6,-.1,-.8]),u2=Zn([.14,-.03,.84],[.34,.04,.94],[.92,.38,-.3],[.54,.06,.84],[.84,.26,-.46],[.48,.04,.88],[.88,.2,-.44],[.32,.04,.94],[.96,.14,-.24],[.08,.02,.99],[.98,.12,-.06],[.3,-.1,-.36],[-.36,.16,-.34],[1,.25,.15],[1,.15,.1],[-.5,-.5,-.5],[-.6,-.1,-.8]),f2=Zn([-.17,-.14,.74],[-.16,.3,.94],[.24,.92,-.3],[-.06,.48,.87],[.34,.82,-.46],[.02,.42,.9],[.48,.78,-.4],[.22,.3,.92],[.8,.54,-.26],[.12,.06,.99],[.92,.36,-.18],[.4,.32,.04],[-.46,.1,.06],...Xi,...Yi),Au=Zn([-.03,-.035,1.035],[0,.07,.99],[.3,.95,-.05],[-.02,.05,.99],[.42,.9,-.03],[.01,.15,.98],[.52,.84,-.12],[.1,.16,.98],[.84,.52,-.08],[.06,.04,.99],[.97,.22,-.06],[.09,.05,-.485],[-.1,.03,-.485],[.45,.88,.1],[.12,1,.1],[.25,-.95,-.1],[-.25,-.95,-.1]),d2=Zn([-.02,-.085,.925],[.02,.22,.97],[.26,.95,-.2],[.04,.32,.95],[.34,.9,-.26],[.06,.28,.95],[.46,.86,-.24],[.14,.22,.96],[.82,.55,-.16],[.08,.04,.99],[.95,.28,-.08],[.44,.2,-.12],[-.46,.04,-.1],...Xi,...Yi),Ac=[{at:4,b:[.15,-.035,.1],look:[.93,.3,-.12],len:2.2,rub:.018},{at:1,a:[.172,.004,.15],b:[.165,-.004,.146],len:7.5},{look:[.1,.98,-.05],len:1.9},{at:0,a:[.155,.06,.115],b:[.155,.06,.115],look:[.55,.62,-.55],len:2,rub:.03},{hip:[-.05,.01,-.02],len:4},{at:4,a:[.085,-.115,.15],look:[.8,.5,-.2],len:1.6,rub:.012},{look:[.62,.42,-.66],len:1.4},{at:0,a:[.2,.05,.015],b:[.2,.05,.015],look:[.8,.45,-.35],len:1.9,rub:.025}],Ec=i=>{let t=Math.max(0,Math.abs(i)-.227);return t<.043?t*t/.23:.008+(t-.043)*.394},Eu=Po.length,Ai=(i,t,e)=>i.map((n,s)=>n+(t[s]-n)*e),Rc=class{constructor(t){q(this,"J",[]);q(this,"rows",Array.from({length:63},()=>new Me));q(this,"bend",Ne());q(this,"balls",Array.from({length:12},()=>new Me(0,-99,0,.01)));q(this,"X",Array.from({length:21},()=>Ne()));q(this,"R",Array.from({length:21},()=>ms()));q(this,"p",[...Po]);q(this,"d",new Array(Eu).fill(0));q(this,"hold",[1,1]);q(this,"yaw",[.55,.05]);q(this,"ff",[.125,-.2]);q(this,"g",1);q(this,"doll",null);q(this,"near",[0,0]);q(this,"grip",[0,0]);q(this,"shape",[{easy:1},{easy:1}]);q(this,"frame",ms());q(this,"at",Ne());q(this,"ay",0);q(this,"bal",0);q(this,"calm",0);q(this,"wait",2.2);q(this,"gt",-1);q(this,"gk",0);q(this,"gn",0);q(this,"hid",0);for(let e=0;e<21;e++)this.J.push(Ne(t[e*3],t[e*3+1],t[e*3+2]));this.ay=this.J[Ie.footL].y}reset(){this.p=[...Au],this.bal=this.calm=0,this.wait=2.2,this.gt=-1,this.d.fill(0),this.hold=[1,1],this.yaw=[.55,.05],this.ff=[.125,-.2],this.g=1,this.doll=null}swap(){this.g=m.g;for(let t of[this.p,this.d]){for(let e=0;e<Eu;e+=3)t[e]=-t[e];for(let[e,n]of[[11,12],[13,14],[15,16]])for(let s=0;s<3;s++){let r=t[e*3+s];t[e*3+s]=t[n*3+s],t[n*3+s]=r}}this.hold.reverse(),this.yaw=[-this.yaw[1],-this.yaw[0]],this.ff=[-this.ff[1],-this.ff[0]]}want(){if(m.mode==="air"){if(!m.popped)return[Ai(Po,Tu,.4),13];let a=m.airT,o=a/Math.max(.2,m.airFor);return a<.075?[zp,30]:[o<.62?Tu:Ai(Tu,Ai(Po,zp,.45),Se(.62,.95,o)),17]}if(m.mode==="grind"){let a=Ai(l2,Su,m.c*.8);if(a[0]-=m.tilt*.5,m.slide){let o=m.th-m.h,c=Math.cos(o),h=Math.sin(o)*m.g,f=h<-.3?[.8,.1]:[c*.6+.1,h];a[24]=f[0],a[25]=f[1],a[30]=f[0],a[31]=f[1]}return[a,12]}if(m.landT<.16)return[Ai(Po,c2,Or(.35+m.landHit)),24];if(m.push>=0){let a=m.push;return[Ai(h2,u2,Se(.22,.5,a)*(1-Se(.62,.85,a))).map((o,c)=>_n(o,Au[c],Se(.66,1,a))),13]}if(m.man){let a=[...f2];return m.man<0&&(a[0]=.13,a[3]=.12,a[9]=.1,a[15]=.14),a[2]+=Math.sin(m.t*3.1)*.012,a[35]+=Math.sin(m.t*4.3)*.1,a[38]+=Math.sin(m.t*3.7+1)*.12,[Ai(a,Su,m.c*.7),11]}let t=m.t,e=Ai(Ai(Au,a2,.4*Se(5,8,m.v)),d2,this.bal),n=m.lean*m.g,s=1-this.bal;e[0]+=Math.sin(t*.61)*.022*s,e[2]+=Math.sin(t*1.7)*.005-Math.abs(Math.sin(t*.61))*.01,e[4]+=Math.sin(t*.47+1)*.03;for(let[a,o]of[[33,0],[36,1.9]])e[a]+=Math.sin(t*1.23+o)*.022,e[a+1]+=Math.sin(t*.97+o)*.018,e[a+2]+=.02*Math.sin(t*1.7+o)*this.bal;if(e[31]+=.16*Math.sin(t*.39)+.1*Math.sin(t*.83+2),e[32]+=.07*Math.sin(t*.53+1),e[35]+=n*.18*this.bal,e[38]+=n*.2*this.bal,e[34]-=n*.1,e[37]-=n*.1,e[1]-=n*.06,this.near[0]=this.near[1]=this.grip[0]=this.grip[1]=0,this.gt>=0){let a=Ac[this.gk],o=Se(0,.42,this.gt)*(1-Se(a.len-.5,a.len,this.gt))*this.calm,c=(a.rub||0)*Math.sin(this.gt*9)*Se(.4,.7,this.gt);for(let[h,f]of[[a.a,33],[a.b,36]])if(h){let u=f===33==this.g>0,l=a.at,d=Ne(h[0]*(u?1:-1),h[1]+c,h[2]).applyQuaternion(this.R[l]).add(this.X[l]).sub(this.X[u?Ie.armL:Ie.armR]).applyQuaternion(this.frame.clone().invert()),v=[-d.z,d.x*this.g,d.y];for(let x=0;x<3;x++)e[f+x]=_n(e[f+x],v[x],o);if(this.gk!==1&&(this.grip[u?0:1]=o),l===4){let x=f===33?45:48,p=[f===33?.45:-.55,-.15,-.85];for(let g=0;g<3;g++)e[x+g]=_n(e[x+g],p[g],Se(0,.3,o));this.near[u?0:1]=o}if(l===1){let x=f===33?45:48,p=[f===33?.75:-.75,-.6,-.25];for(let g=0;g<3;g++)e[x+g]=_n(e[x+g],p[g],Se(0,.4,o))}}if(a.look)for(let h=0;h<3;h++)e[30+h]=_n(e[30+h],a.look[h],o),e[24+h]=_n(e[24+h],a.look[h],o*.45);if(a.hip)for(let h=0;h<3;h++)e[h]+=a.hip[h]*o}return e[2]-=m.brake*.07,e[0]-=m.brake*.1,e[33]+=m.brake*.16,e[35]+=m.brake*.14,[Ai(e,Su,Se(0,.85,m.c)),m.c>.02?14:m.landT<.9?6.5:6+5*this.bal]}idle(t){this.hid=this.gt>=0&&this.gk===1?Se(.55,.95,Se(0,.42,this.gt)*(1-Se(Ac[1].len-.5,Ac[1].len,this.gt))*this.calm):0;let e=m.mode==="ground"&&m.push<0&&m.c<.02&&!m.man&&m.brake<.05&&m.landT>1;this.bal+=(Se(.05,.34,Math.abs(m.lean)+Math.abs(m.steer)*.1+(m.landT<.8?.1:0))-this.bal)*(1-Math.exp(-t*7)),this.calm+=((e&&this.bal<.3?1:0)-this.calm)*(1-Math.exp(-t*(e?4:16))),this.gt>=0?(this.gt+=t,(this.gt>Ac[this.gk].len||this.calm<.05)&&(this.gt=-1,this.wait=1.4+2.8*(this.gn*.618%1))):e&&this.bal<.15&&(this.wait-=t,this.wait<0&&(this.gk=[0,2,1,6,3,4,5,2,7,1,0,4][this.gn++%12],this.gt=0))}hands(){let t=m.mode==="air"?1:0,e=m.mode==="grind"?1:0,n=m.push>=0?1:0,s=Se(.1,.8,m.c),r=Math.max(t,e*.9,m.man?.9:0,s*.75,this.bal*.8);this.shape=[0,1].map(a=>{if(this.doll)return{wide:1};let o=a===0==this.g>0,c=this.grip[a],h=this.hid,f=Math.max(0,1-c-h),u=r*(o?1:.8),l=n*(o?.55:.7)*(1-t);return{grip:c,flat:h,open:f*u*(1-l),fist:f*l,easy:f*(1-u)*(1-l)+.001}})}update(t,e,n){if(this.doll){this.doll.step(t),this.fromDoll(),this.finish();return}this.idle(t);let[s,r]=this.want();for(let P=0;P<Eu;P++){let F=r*r*(s[P]-this.p[P])-2*r*.86*this.d[P];this.d[P]+=F*t,this.p[P]+=this.d[P]*t}this.g!==m.g&&this.swap();let a=this.g,o=m.h+m.yo,c=(P,F,O)=>Ne(F*a,O,-P),h=this.frame.setFromEuler(new Tn(0,-o,-m.lean,"YXZ")),f=this.at.copy(n),u=this.p,l=P=>c(u[P*3],u[P*3+1],u[P*3+2]).applyQuaternion(h),d=l(0).add(f).add(Ne(0,-.027,0)),v=ms(),x=Ne(),p=Ne();e.decompose(x,v,p);let g=m.push,T=m.mode==="air",b=g>=0?Se(.02,.16,g)*(1-Se(.72,.95,g)):0,y=g>=0?Se(0,.15,g)*(1-Se(.78,1,g)):0,C=T&&m.trick!=="",S=Math.max(m.c,m.man>0?1:0,T&&m.popped&&m.airT<.2?1:0),A=m.airT/Math.max(.2,m.airFor),L=ms().setFromEuler(new Tn(0,-o,0)),M=[],_=[],w=[];for(let P of[0,1]){let F=P?m.man<0?-.17:_n(-.205,-.285,S):m.man<0?.275:T&&m.popped?_n(.205,.15,Se(.35,.9,A)):_n(.125,.115,S),O=P?_n(.06,0,S)+b*1.3+m.brake*.8:_n(_n(.55,.42,S),1.38,y),U=1-Math.exp(-t*(T?22:13));this.ff[P]+=((P?F:_n(F,.11,y))-this.ff[P])*U,this.yaw[P]+=(O-this.yaw[P])*(1-Math.exp(-t*16));let X=C?1-Se(0,.16,m.turn)+Se(P?.8:.74,1,m.turn):T?1:P?1-Math.max(b,m.brake):1;this.hold[P]=C||g>=0||m.brake>.01?X:this.hold[P]+(X-this.hold[P])*(1-Math.exp(-t*26));let B=this.hold[P],st=this.ff[P],ct=this.yaw[P],gt=(Ec(st+.045)-Ec(st-.045))/.09,At=c(-gt,0,1).normalize(),Ft=c(Math.sin(ct),Math.cos(ct),0),tt=Ft.clone().addScaledVector(At,-Ft.dot(At)).normalize(),K=c(st,0,.0965+(Ec(st+.045)+Ec(st-.045))/2).addScaledVector(At,this.ay).addScaledVector(tt,-.065).applyMatrix4(e);At.applyQuaternion(v),tt.applyQuaternion(v);let dt,it=zr.clone(),Mt=Ft.applyQuaternion(L);if(T||g<0&&m.brake<=.01)dt=K.clone().addScaledVector(zr,P?.15:.17);else{let Ot=Se(.18,.56,g),Nt=g>=0?.1*(1-Se(.08,.2,g))+.2*Se(.52,.66,g):0;dt=g<0?c(-.2,.13,0):c(_n(.16,-.52,Ot)+.25*Se(.62,.9,g),.125,0),dt.applyQuaternion(L).add(f),dt.y=Xt(dt.x,dt.z)+this.ay+.002+Nt,dt.y>f.y+.32&&(dt.y=f.y+this.ay),g>.5&&it.add(c(.7*Se(.5,.64,g)*(1-Se(.7,.9,g)),0,0).applyQuaternion(L))}M.push(K.lerp(dt,1-B)),_.push(it.lerp(At,B).normalize()),w.push(Mt.lerp(tt,B).normalize())}let I=(P,F)=>a>0?[P,F]:[F,P];a<0&&(M.reverse(),_.reverse(),w.reverse());for(let P=0;P<3;P++)for(let F of[0,1]){let O=Ie[F?"legR":"legL"],U=this.J[O].clone().sub(this.J[0]).applyQuaternion(Gs(zr,Fr,l(1),l(2))).add(d),X=this.J[O].distanceTo(this.J[O+1])+this.J[O+1].distanceTo(this.J[O+2]),B=U.distanceTo(M[F])-X*.985;B>0&&d.add(M[F].clone().sub(U).normalize().multiplyScalar(B))}this.solve(d,[1,3,5,7,9].map(P=>[l(P),l(P+1)]),I(l(11),l(12)),!1,I(l(15),l(16)),M,I(l(13),l(14)),_,w),this.finish()}solve(t,e,n,s,r,a,o,c,h){let{J:f,X:u,R:l}=this;e.forEach(([v,x],p)=>l[p].copy(Gs(zr,Fr,v,x))),u[0].copy(t);let d=v=>u[v].copy(f[v]).sub(f[Mu[v]]).applyQuaternion(l[Mu[v]]).add(u[Mu[v]]);for(let v of[1,2,3,4])d(v);for(let v of[0,1]){let x=v?Ie.clavR:Ie.clavL,p=x+1;d(x),l[x].copy(l[2]).multiply(ms().setFromAxisAngle(Fr,v?.08:-.1)),d(p),this.limb(p,s?n[v].clone():n[v].clone().add(u[p]),r[v],Fr),this.wrist(p,v),d(p+3);{let b=f[p+3].clone().sub(f[p+2]).normalize(),y=Ne(v?-.678:.678,.696,.236),C=_n(.5,.12,this.hid);l[p+3].copy(l[p+2]).multiply(ms().setFromAxisAngle(b.clone().cross(y).normalize(),-C))}let g=v?Ie.legR:Ie.legL;d(g);let T=this.limb(g,a[v],o[v],Ne(0,0,-1));v?this.bend.y=T:this.bend.x=T,l[g+2].copy(Gs(zr,Fr,c[v],h[v]))}}wrist(t,e){let{J:n,X:s,R:r}=this,a=e?-1:1,o=t+1,c=t+2,h=n[c+1].clone().sub(n[c]).normalize(),f=Ne(a*.678,.696,.236),u=s[c].clone().sub(s[o]).normalize(),l=s[c].clone().sub(s[t]).normalize(),d=Se(-.88,-.35,l.y),v=r[2],x=Ne(a*(1-d)+a*.35*d,.95*d,.42*(1-d)).applyQuaternion(v),p=u.clone();this.near[e]>0&&!this.doll&&x.lerp(s[c].clone().sub(s[4]).normalize(),this.near[e]),p.addScaledVector(x,-.1).normalize();let g=Gs(h,f,p,x),T=this.doll?0:this.hid;T>0&&(g=g.slerp(Gs(h,f,Ne(-a*.95,-.2,-.1).applyQuaternion(r[1]),Ne(a*.1,.08,1).applyQuaternion(r[1])),T));let b=r[o].clone().invert().multiply(g),y=n[c].clone().sub(n[o]).normalize(),C=2*Math.atan2(b.x*y.x+b.y*y.y+b.z*y.z,b.w),S=Math.atan2(Math.sin(C),Math.cos(C));r[o].multiply(ms().setFromAxisAngle(y,Or(S,-2.2,2.2)*.5)),r[c].copy(g)}limb(t,e,n,s){let{J:r,X:a,R:o}=this,c=t+1,h=t+2,f=r[c].distanceTo(r[t]),u=r[h].distanceTo(r[c]),l=a[t],d=e.clone().sub(l),v=Or(d.length(),.12,(f+u)*.995);d.normalize();let x=(f*f-u*u+v*v)/(2*v),p=Math.sqrt(Math.max(f*f-x*x,1e-5)),g=n.clone().addScaledVector(d,-n.dot(d));g.lengthSq()<1e-6&&g.set(d.y,-d.x,.01),g.normalize(),a[c].copy(l).addScaledVector(d,x).addScaledVector(g,p),a[h].copy(l).addScaledVector(d,v);let T=a[c].clone().sub(l).normalize(),b=a[h].clone().sub(a[c]).normalize(),y=T.clone().cross(b).normalize(),C=r[c].clone().sub(r[t]).normalize(),S=r[h].clone().sub(r[c]).normalize();return o[t].copy(Gs(C,C.clone().cross(s),T,y)),o[c].copy(Gs(S,S.clone().cross(s),b,y)),Math.acos(Or(T.dot(b),-1,1))*57.3}finish(){let{J:t,X:e,R:n,rows:s,balls:r}=this,a=new re,o=Ne(1,1,1);for(let h=0;h<21;h++){a.compose(e[h],n[h],o);let f=a.elements,u=t[h];for(let l=0;l<3;l++)s[h*3+l].set(f[l],f[4+l],f[8+l],f[12+l]-f[l]*u.x-f[4+l]*u.y-f[8+l]*u.z)}let c=(h,f,u,l=0)=>r[h].set(f.x,f.y+l,f.z,u);c(4,e[Ie.footL],.062,-.04),c(5,e[Ie.footR],.062,-.04),c(6,e[0],.2),c(7,e[2],.2),c(8,e[4],.12,.08),c(9,e[Ie.shinL],.085),c(10,e[Ie.shinR],.085),c(11,e[Ie.handR],.05)}fall(t){this.doll=new Ru(this,t)}fromDoll(){let t=this.doll.p,e=(p,g)=>t[p].clone().sub(t[g]),n=e(1,0).normalize(),s=e(9,12),r=e(3,6),a=s.clone().cross(n).normalize(),o=r.clone().cross(n).normalize(),c=e(2,1).normalize(),h=r.clone().cross(c).normalize(),f=a.clone().add(o).normalize(),u=(p,g,T,b,y)=>t[g].clone().sub(t[p].clone().add(t[T]).multiplyScalar(.5)).addScaledVector(b,y),l=(p,g)=>t[g].clone().sub(t[p]).normalize(),d=l(11,15),v=l(14,16),x=(p,g,T)=>t[p].clone().sub(t[g]).addScaledVector(T,-t[p].clone().sub(t[g]).dot(T)).normalize();this.solve(t[0].clone(),[[n,a],[n,f],[n,o],[c,h],[c,h]],[t[5],t[8]],!0,[u(3,4,5,o,-.03),u(6,7,8,o,-.03)],[t[11],t[14]],[u(9,10,11,a,.05),u(12,13,14,a,.05)],[x(10,11,d),x(13,14,v)],[d,v])}},Ru=class{constructor(t,e){q(this,"p");q(this,"q");q(this,"st",[]);q(this,"r",[.12,.13,.1,.07,.045,.04,.07,.045,.04,.09,.06,.06,.09,.06,.06,.035,.035]);q(this,"hit",0);let n=t.X,s=l=>Fr.clone().applyQuaternion(t.R[l]).multiplyScalar(.13).add(n[l]).add(Ne(0,-.02,0)),r=[0,2,4,Ie.armL,Ie.foreL,Ie.handL,Ie.armR,Ie.foreR,Ie.handR,Ie.legL,Ie.shinL,Ie.footL,Ie.legR,Ie.shinR,Ie.footR];this.p=r.map(l=>n[l].clone()),this.p[2].add(zr.clone().applyQuaternion(t.R[4]).multiplyScalar(.09)),this.p.push(s(Ie.footL),s(Ie.footR));let a=(l,d)=>this.p[l].distanceTo(this.p[d]),o=(...l)=>l.forEach(([d,v])=>this.st.push([d,v,a(d,v),0])),c=(l,d,v)=>this.st.push([l,d,v,1]),h=(l,d,v)=>this.st.push([l,d,v,2]);o([0,1],[0,9],[0,12],[9,12],[1,3],[1,6],[3,6],[1,2],[3,4],[4,5],[6,7],[7,8],[9,10],[10,11],[12,13],[13,14],[11,15],[14,16],[1,9],[1,12],[0,3],[0,6]),c(2,3,.2),c(2,6,.2),c(2,0,.5),c(3,5,.22),c(6,8,.22),c(9,11,.34),c(12,14,.34),c(10,13,.14),c(11,14,.14),c(1,10,.3),c(1,13,.3),c(10,15,.3),c(13,16,.3),c(5,0,.16),c(8,0,.16),h(10,15,.46),h(13,16,.46);let f=this.p[0].y-.5,u=1/120;this.q=this.p.map((l,d)=>{let v=Or((l.y-f)/1.1,-.4,1.1),x=.35+.85*v,p=d===5||d===8?1.25:1;return l.clone().addScaledVector(e,-u*x*p).add(Ne(0,-u*.35*v,0))})}step(t){let{p:e,q:n,r:s}=this,r=ds*t*t;for(let a=0;a<e.length;a++){let o=e[a],c=n[a],h=o.x+(o.x-c.x)*.9985,f=o.y+(o.y-c.y)*.9985-r,u=o.z+(o.z-c.z)*.9985;c.copy(o),o.set(h,f,u)}for(let a=0;a<14;a++){for(let[f,u,l,d]of this.st){let v=e[f],x=e[u],p=x.x-v.x,g=x.y-v.y,T=x.z-v.z,b=Math.hypot(p,g,T)+1e-9;if(d===1&&b>l||d===2&&b<l)continue;let y=f<2?.35:1,C=u<2?.35:1,S=(b-l)/b/(y+C);v.x+=p*S*y,v.y+=g*S*y,v.z+=T*S*y,x.x-=p*S*C,x.y-=g*S*C,x.z-=T*S*C}let o=e[9].clone().sub(e[12]),c=e[1].clone().sub(e[0]),h=o.cross(c).normalize();for(let[f,u,l,d]of[[9,10,11,1],[12,13,14,1],[3,4,5,-1],[6,7,8,-1]]){let v=(e[u].x-(e[f].x+e[l].x)/2)*h.x+(e[u].y-(e[f].y+e[l].y)/2)*h.y+(e[u].z-(e[f].z+e[l].z)/2)*h.z,x=.02-v*d;x>0&&(e[u].addScaledVector(h,x*d*.3),e[f].addScaledVector(h,-x*d*.1),e[l].addScaledVector(h,-x*d*.1))}for(let f=0;f<e.length;f++){let u=e[f],l=n[f],d=Xt(u.x,u.z)+s[f];if(u.y<d){if(d-u.y>.13){u.x=l.x,u.z=l.z;continue}let v=a?0:f<3||f===9||f===12?.03:.045;a===0&&(this.hit=Math.max(this.hit,(l.y-u.y)/t)),u.y=d,l.y<d-.002&&(l.y=d-.002),l.x+=(u.x-l.x)*v,l.z+=(u.z-l.z)*v,l.y>u.y&&(l.y=u.y+(l.y-u.y)*.3)}for(let v of Le){let x=u.x-v.x,p=u.z-v.z,g=Math.hypot(x,p),T=v.r+s[f];g<T&&u.y<v.h&&(u.x=v.x+x/g*T,u.z=v.z+p/g*T)}li(u,s[f])}}}};var Fp=[-1,0,1,2,3,2,5,6,7,8,0,10,11,2,13,14,15,16,0,18,19],p2=[0,1,2,3,4,13,14,15,16,17,18,19,20,5,6,7,8,9,10,11,12],m2=[[[1,1],[2,1],[3,.4],[4,.4],[6,.35],[14,.35],[7,.15],[15,.15],[10,.35],[18,.35]],[[6,1],[7,1.2],[2,.3]],[[14,1],[15,1.2],[2,.3]],[[10,1],[11,1]],[[18,1],[19,1]]],Cc=class{constructor(t,e){q(this,"geo",new se);q(this,"n");q(this,"r");q(this,"np");q(this,"P");q(this,"pose",[]);q(this,"off");q(this,"tw");q(this,"to");q(this,"tri");q(this,"at");q(this,"nr");q(this,"ao");q(this,"buf");q(this,"out");q(this,"part",[]);q(this,"w",Array.from({length:5},()=>new Float32Array(20)));q(this,"d",Array.from({length:5},()=>new Float32Array(20)));q(this,"trail",new N);q(this,"tv",new N);q(this,"last",new N(1e9));q(this,"k");q(this,"fresh",!0);q(this,"take",-1);let[n,s,r,a]=new Uint32Array(t,0,4),o=16;this.n=n,this.r=s,this.np=a,this.k=e?.5:1,this.P=new Float32Array(t,o,n*4),o+=n*16;let c=new Float32Array(t,o,a*84);o+=a*336;let h=new Float32Array(t,o,s*3).map(y=>y*this.k);o+=s*12,this.off=new Int16Array(t,o,a*n*4),o+=a*n*8,this.tw=new Uint16Array(t,o,n),o+=n*2,this.to=new Uint16Array(t,o,s),o+=s*2;let f=new Uint16Array(t,o,r);o+=r*2,o+=(4-o%4)%4;let u=new Uint8Array(t,o,n*4),l=new Uint8Array(t,o+n*4,n*4),d=new Uint8Array(t,o+n*8,s);for(let y=0;y<a;y++)this.pose.push(c.slice(y*84,y*84+84));for(let y=0;y<a;y++){let C=this.pose[y],S=new Float32Array(84);for(let A=0;A<21;A++){let L=p2[A]*4;S[A*4]=C[L],S[A*4+1]=-C[L+1],S[A*4+2]=-C[L+2],S[A*4+3]=C[L+3]}this.pose.push(S)}this.tri=new Uint32Array(r);for(let y=0;y<r;y++)this.tri[y]=this.to[f[y]];this.at=new Float32Array(n*3),this.nr=new Float32Array(n*3),this.ao=new Float32Array(n);let v=y=>y>=6&&y<=9?1:y>=14&&y<=17?2:y>=10&&y<=12?3:y>=18?4:0,x=[[],[],[],[],[]];for(let y=0;y<n;y++){let C=[0,0,0,0,0];for(let A=0;A<4;A++)C[v(u[y*4+A])]+=l[y*4+A]/255;let S=0;for(let A=0;A<5;A++)C[A]<.02?C[A]=0:S+=C[A];for(let A=0;A<5;A++)C[A]&&x[A].push([y,C[A]/S])}this.part=x.map(y=>({v:Uint16Array.from(y,C=>C[0]),w:Float32Array.from(y,C=>C[1])})),this.out=new Float32Array(s*8),this.buf=new Dn(this.out,8),this.buf.setUsage(Xn);let p=this.geo,g=(y,C,S)=>p.setAttribute(y,new An(this.buf,C,S));g("position",3,0),g("normal",3,3),g("vc",2,6);let T=new Float32Array(s*4),b=new Float32Array(s*4);for(let y=0;y<s;y++){let C=this.to[y];for(let S=0;S<4;S++)T[y*4+S]=u[C*4+S],b[y*4+S]=l[C*4+S]/255;this.out[y*8+6]=d[y]/20/(e?12.75:1)}p.setAttribute("bi",new kt(T,4)),p.setAttribute("wt",new kt(b,4)),p.setAttribute("rp",new kt(h,3)),p.setIndex(new kt(new Uint16Array(f),1))}update(t,e,n=0){n!==this.take&&(this.take=n,this.fresh=!0);let{n:s,np:r,P:a,off:o,tw:c,at:h,nr:f,ao:u,tri:l,to:d,out:v,k:x}=this,p=t.R,g=new we,T=[];for(let S=0;S<21;S++)Fp[S]>=0?g.copy(p[Fp[S]]).invert().multiply(p[S]):g.copy(p[S]),T.push([g.x,g.y,g.z,g.w]);let b=t.X[2],y=b.distanceTo(this.last)>1.5||this.fresh;this.fresh=!1,this.last.copy(b),e=Math.min(e,.05);for(let S=0;S<5;S++){let A=new Float32Array(r*2),L=0,M=0;for(let I=0;I<r*2;I++){let P=0,F=this.pose[I];for(let[O,U]of m2[S]){let X=T[O],B=Math.min(1,Math.abs(X[0]*F[O*4]+X[1]*F[O*4+1]+X[2]*F[O*4+2]+X[3]*F[O*4+3])),st=2*Math.acos(B);P+=U*st*st}A[I]=1/((P+.03)*(P+.03)),M=Math.max(M,A[I])}for(let I=0;I<r*2;I++)A[I]=Math.max(0,A[I]-M*.04),L+=A[I];let _=this.w[S],w=this.d[S];for(let I=0;I<r*2;I++){let P=A[I]/L;if(y)_[I]=P,w[I]=0;else for(let F=0;F<2;F++)w[I]+=((P-_[I])*210-w[I]*17)*e/2,_[I]+=w[I]*e/2}}if(y)this.trail.copy(b),this.tv.set(0,0,0);else for(let S=0;S<3;S++){let A=e/3;this.tv.addScaledVector(b.clone().sub(this.trail),420*A).multiplyScalar(Math.exp(-A*19)),this.trail.addScaledVector(this.tv,A)}let C=this.trail.clone().sub(b).clampLength(0,.03).applyQuaternion(g.copy(p[1]).invert());for(let S=0;S<s;S++){let A=a[S*4+3]*.8;h[S*3]=a[S*4]+C.x*A,h[S*3+1]=a[S*4+1]+C.y*A,h[S*3+2]=a[S*4+2]+C.z*A,u[S]=0}f.fill(0);for(let S=0;S<5;S++){let{v:A,w:L}=this.part[S],M=this.w[S];for(let _=0;_<r*2;_++){let w=M[_];if(Math.abs(w)<.004)continue;let I=_>=r,P=_%r*s*4,F=w*.5/32767,O=I?-F:F,U=w/32767;for(let X=0,B=A.length;X<B;X++){let st=A[X],ct=L[X],gt=P+(I?c[st]:st)*4,At=st*3;h[At]+=o[gt]*O*ct,h[At+1]+=o[gt+1]*F*ct,h[At+2]+=o[gt+2]*F*ct,u[st]+=o[gt+3]*U*ct}}}for(let S=0,A=l.length;S<A;S+=3){let L=l[S]*3,M=l[S+1]*3,_=l[S+2]*3,w=h[M]-h[L],I=h[M+1]-h[L+1],P=h[M+2]-h[L+2],F=h[_]-h[L],O=h[_+1]-h[L+1],U=h[_+2]-h[L+2],X=I*U-P*O,B=P*F-w*U,st=w*O-I*F;f[L]+=X,f[L+1]+=B,f[L+2]+=st,f[M]+=X,f[M+1]+=B,f[M+2]+=st,f[_]+=X,f[_+1]+=B,f[_+2]+=st}for(let S=0;S<s;S++){let A=S*3,L=1/(Math.sqrt(f[A]*f[A]+f[A+1]*f[A+1]+f[A+2]*f[A+2])||1);f[A]*=L,f[A+1]*=L,f[A+2]*=L}for(let S=0,A=this.r;S<A;S++){let L=d[S]*3,M=S*8;v[M]=h[L]*x,v[M+1]=h[L+1]*x,v[M+2]=h[L+2]*x,v[M+3]=f[L],v[M+4]=f[L+1],v[M+5]=f[L+2],v[M+7]=u[d[S]]}this.buf.needsUpdate=!0}};var g2={easy:[2,6,10,14,2,16,30,15,-1,24,36,18,-1,30,40,20,-3,33,40,20],open:[10,-4,2,4,8,3,14,7,1,5,17,9,-5,9,20,10,-13,7,17,9],wide:[18,-8,-2,-4,13,-10,8,3,3,-8,8,4,-8,-7,9,5,-20,-10,8,4],fist:[-6,18,24,26,1,52,66,32,0,58,72,36,0,62,74,36,0,64,70,34],flat:[-4,6,6,8,0,6,10,5,0,7,11,6,0,8,12,6,1,8,12,6],grip:[-8,16,14,26,0,46,46,20,0,50,50,24,0,54,56,28,0,56,58,28]},Pc=class{constructor(t,e){q(this,"geo",new se);q(this,"n");q(this,"left");q(this,"m");q(this,"rig");q(this,"P");q(this,"ix");q(this,"wl");q(this,"b");q(this,"out");q(this,"buf");q(this,"nr");q(this,"a",[new Float32Array(20),new Float32Array(20)]);q(this,"d",[new Float32Array(20),new Float32Array(20)]);q(this,"k");q(this,"first",!0);q(this,"t",0);q(this,"take",-1);let[n,s,r,a]=new Uint32Array(t,0,4),o=16;this.n=n,this.left=s,this.m=a,this.k=e?.5:1,this.rig=new Float32Array(t,o,180),o+=720,this.P=new Float32Array(t,o,n*12),o+=n*48,this.ix=new Uint16Array(t,o,r),o+=r*2,this.wl=new Uint16Array(t,o,n),o+=n*2,this.b=new Uint8Array(t,o,n*4),this.nr=new Float32Array(a*3),this.out=new Float32Array(n*8),this.buf=new Dn(this.out,8),this.buf.setUsage(Xn);let c=(l,d,v)=>this.geo.setAttribute(l,new An(this.buf,d,v));c("position",3,0),c("normal",3,3),c("vc",2,6);let h=new Float32Array(n*4),f=new Float32Array(n*4),u=new Float32Array(n*3);for(let l=0;l<n;l++){let d=l*12,v=Math.min(1,this.P[d+6]),x=l<s?8:16;h[l*4]=x,h[l*4+1]=x-1,f[l*4]=1-v,f[l*4+1]=v;for(let p=0;p<3;p++)u[l*3+p]=this.P[d+3+p]*this.k;this.out[l*8+6]=2/(e?12.75:1),this.out[l*8+7]=this.P[d+7]}this.geo.setAttribute("bi",new kt(h,4)),this.geo.setAttribute("wt",new kt(f,4)),this.geo.setAttribute("rp",new kt(u,3)),this.geo.setIndex(new kt(new Uint16Array(this.ix),1))}update(t,e,n=0){n!==this.take&&(this.take=n,this.first=!0),e=Math.min(e,.05),this.t+=e;let{n:s,left:r,P:a,b:o,wl:c,nr:h,out:f,ix:u,k:l,rig:d}=this,v=[0,1].map(()=>Array.from({length:16},()=>new re)),x=new N,p=new we,g=new we,T=new N,b=new N(1,1,1);for(let y=0;y<2;y++){let C=this.a[y],S=this.d[y],A=t[y];for(let _=0;_<20;_++){let w=0,I=0;for(let F in A)w+=g2[F][_]*A[F],I+=A[F];w/=I||1;let P=_>>2;if(_%4&&(w+=Math.sin(this.t*(.7+P*.13)+P*1.9+y*2.4)*2.2+(y?1.5:-1.5)*(P-2)),this.first)C[_]=w,S[_]=0;else{let F=150-P*14;S[_]+=((w-C[_])*F-S[_]*19)*e,C[_]+=S[_]*e}}let L=y*90,M=y?-1:1;for(let _=0;_<5;_++)for(let w=0;w<3;w++){let I=L+(_*3+w)*3;T.fromArray(d,I),x.fromArray(d,I+45),p.setFromAxisAngle(x,-C[_*4+1+w]*Math.PI/180),w||(x.set(.678*M,.696,.236).normalize(),p.premultiply(g.setFromAxisAngle(x,-M*C[_*4]*Math.PI/180)));let P=v[y][1+_*3+w];P.compose(T,p,b),P.multiply(new re().makeTranslation(-T.x,-T.y,-T.z)),w&&P.premultiply(v[y][_*3+w])}}this.first=!1;for(let y=0;y<s;y++){let C=y*12,S=a[C],A=a[C+1],L=a[C+2],M=v[y<r?0:1],_=0,w=0,I=0;for(let F=0;F<4;F++){let O=a[C+8+F];if(O<.002)continue;let U=M[o[y*4+F]].elements;_+=O*(U[0]*S+U[4]*A+U[8]*L+U[12]),w+=O*(U[1]*S+U[5]*A+U[9]*L+U[13]),I+=O*(U[2]*S+U[6]*A+U[10]*L+U[14])}let P=y*8;f[P]=_*l,f[P+1]=w*l,f[P+2]=I*l}h.fill(0);for(let y=0;y<u.length;y+=3){let C=u[y]*8,S=u[y+1]*8,A=u[y+2]*8,L=f[S]-f[C],M=f[S+1]-f[C+1],_=f[S+2]-f[C+2],w=f[A]-f[C],I=f[A+1]-f[C+1],P=f[A+2]-f[C+2],F=M*P-_*I,O=_*w-L*P,U=L*I-M*w;for(let X=0;X<3;X++){let B=c[u[y+X]]*3;h[B]+=F,h[B+1]+=O,h[B+2]+=U}}for(let y=0;y<s;y++){let C=c[y]*3,S=y*8,A=1/(Math.hypot(h[C],h[C+1],h[C+2])||1);f[S+3]=h[C]*A,f[S+4]=h[C+1]*A,f[S+5]=h[C+2]*A}this.buf.needsUpdate=!0}};var q_=new N(0,1.5624212,.0461175),Ic=class{constructor(t,e){q(this,"geo",new se);q(this,"X");q(this,"C");q(this,"k");q(this,"mv");q(this,"s");q(this,"out");q(this,"buf");q(this,"t",0);q(this,"next",1.5);q(this,"blink",9);q(this,"look",[0,0]);q(this,"goal",[0,0]);q(this,"hold",0);q(this,"take",-1);q(this,"o",new N);q(this,"v",new N);q(this,"last",new N);q(this,"vel",new N);q(this,"shut",0);q(this,"still",!1);let[n,s,r,a]=new Uint32Array(t,0,4);this.k=a,this.mv=r,this.s=e?.5:1,this.C=new Float32Array(t,16,8);let o=new Float32Array(t,48,a*2),c=new Uint16Array(t,48+a*8,n*a),h=new Uint16Array(t,48+a*8+n*a*2,s),f=this.s,u=this.X=new Float32Array(n*a);for(let p=0;p<n*a;p++)u[p]=o[p%a*2]+c[p]*o[p%a*2+1];for(let p=0;p<n;p++)for(let g of[17,19,20,21,22])u[p*a+g]=Math.round(u[p*a+g]);this.out=new Float32Array(n*8),this.buf=new Dn(this.out,8),this.buf.setUsage(Xn);let l=(p,g,T)=>this.geo.setAttribute(p,new An(this.buf,g,T));l("position",3,0),l("normal",3,3),l("vc",2,6);let d=new Float32Array(n*4),v=new Float32Array(n*4),x=new Float32Array(n*3);for(let p=0;p<n;p++){let g=p*a,T=p*8;for(let b=0;b<3;b++)this.out[T+b]=u[g+b]*f,this.out[T+3+b]=u[g+3+b],x[p*3+b]=u[g+6+b]*f;this.out[T+6]=u[g+9]/(e?12.75:1),this.out[T+7]=u[g+10];for(let b=0;b<4;b++)d[p*4+b]=u[g+19+b],v[p*4+b]=u[g+23+b]}this.geo.setAttribute("bi",new kt(d,4)),this.geo.setAttribute("wt",new kt(v,4)),this.geo.setAttribute("rp",new kt(x,3)),this.geo.setIndex(new kt(h.slice(),1))}update(t,e,n,s,r,a=0){r=Math.min(r,.05),this.t+=r;let o=e.clone().invert(),c=a!==this.take;if(c&&(this.take=a,this.last.copy(t),this.vel.set(0,0,0),this.v.set(0,0,0),this.o.set(0,0,0)),this.hold-=r,this.hold<0){let _=n.clone().sub(t).applyQuaternion(o),w=Math.atan2(_.x,_.z),I=Math.atan2(_.y,Math.hypot(_.x,_.z));Math.random()<.38&&Math.abs(w)<.55&&Math.abs(I)<.35?(this.goal=[w,I],this.hold=.7+Math.random()*1.5):(this.goal=[(Math.random()-.5)*.46,(Math.random()-.62)*.2],this.hold=.35+Math.random()*1.7),Math.random()<.25&&(this.next=Math.min(this.next,.05))}this.still&&(this.goal=[0,0]);let h=1-Math.exp(-r*38);for(let _=0;_<2;_++)this.look[_]+=(this.goal[_]-this.look[_])*h;this.next-=r,this.next<0&&(this.blink=0,this.next=Math.random()<.15?.28:1.8+Math.random()*3.6),this.blink+=r;let f=this.blink,u=this.still?0:f<.07?f/.07:f<.1?1:Math.max(0,1-(f-.1)/.14);this.shut+=((s?.8:0)-this.shut)*(1-Math.exp(-r*(s?22:5)));let l=Math.min(1,Math.max(u,this.shut,.06-this.look[1]*.55,0));if(r>1e-4){let _=t.clone().sub(this.last).divideScalar(r),w=_.clone().sub(this.vel).clampLength(0,3);c||this.v.addScaledVector(w,-.35),this.vel.copy(_),this.last.copy(t)}this.v.addScaledVector(this.o,-150*r).multiplyScalar(Math.exp(-7*r)),this.o.addScaledVector(this.v,r).clampLength(0,.035);let d=this.o.clone().applyQuaternion(o),v=new N(0,-1,0).applyQuaternion(o);d.x+=v.x*.07+Math.sin(this.t*2.1)*.002,d.z+=v.z*.07+Math.sin(this.t*1.7+1)*.002,d.z=Math.max(d.z,-.006),d.clampLength(0,.06);let{X:x,C:p,out:g,k:T,s:b,mv:y}=this,C=p[6],S=Math.cos(this.look[0]),A=Math.sin(this.look[0]),L=Math.cos(this.look[1]),M=Math.sin(this.look[1]);for(let _=0;_<y;_++){let w=_*T,I=_*8,P=x[w+17],F=x[w],O=x[w+1],U=x[w+2],X=x[w+3],B=x[w+4],st=x[w+5];if(P<3){let ct=(P-1)*3,gt=F-p[ct],At=O-p[ct+1],Ft=U-p[ct+2],tt=Math.hypot(gt,At,Ft),K=gt+x[w+11],dt=At+x[w+12],it=Ft+x[w+13],Mt=Math.hypot(K,dt,it),Ot=gt+(K-gt)*l,Nt=At+(dt-At)*l,ue=Ft+(it-Ft)*l,Zt=Math.max(tt+(Mt-tt)*l,C*1.02)/(Math.hypot(Ot,Nt,ue)||1);F=p[ct]+Ot*Zt,O=p[ct+1]+Nt*Zt,U=p[ct+2]+ue*Zt,X+=(x[w+14]-X)*l,B+=(x[w+15]-B)*l,st+=(x[w+16]-st)*l}else if(P<5){let ct=(P-3)*3,gt=F-p[ct],At=O-p[ct+1],Ft=U-p[ct+2],tt=At*L+Ft*M,K=Ft*L-At*M,dt=B*L+st*M,it=st*L-B*M;F=p[ct]+gt*S+K*A,O=p[ct+1]+tt,U=p[ct+2]+K*S-gt*A;let Mt=X*S+it*A;st=it*S-X*A,X=Mt,B=dt}else{let ct=x[w+18];F+=d.x*ct,O+=d.y*ct*.3,U+=d.z*ct}g[I]=F*b,g[I+1]=O*b,g[I+2]=U*b,g[I+3]=X,g[I+4]=B,g[I+5]=st}this.buf.needsUpdate=!0}};var rn=N,$n=.055,Kn=.065,Fn=.13,kr=1.6,v2=9.81,x2=.55,y2=[[-$n,-Kn,-Fn],[$n,-Kn,-Fn],[-$n,Kn,-Fn],[$n,Kn,-Fn],[-$n,-Kn,Fn],[$n,-Kn,Fn],[-$n,Kn,Fn],[$n,Kn,Fn],[0,.165,-.075],[0,.165,.075]].map(i=>new rn(i[0],i[1],i[2])),_2=new rn(3/(kr*(Kn*Kn+Fn*Fn)),3/(kr*($n*$n+Fn*Fn)),3/(kr*($n*$n+Kn*Kn))).multiplyScalar(.8),bn=new rn,Cu=new rn,Br=new rn,Hs=new rn,Lc=new rn,Op=new we,b2=new we,Pu=new rn(0,0,-Fn-.005),gs=class{constructor(){q(this,"p",new rn);q(this,"v",new rn);q(this,"q",new we);q(this,"w",new rn);q(this,"hits",0);q(this,"knock",0);q(this,"still",0);q(this,"soft",1)}copy(t){return this.p.copy(t.p),this.v.copy(t.v),this.q.copy(t.q),this.w.copy(t.w),this.hits=0,this.knock=0,this.still=0,this.soft=t.soft,this}inv(t){return t.applyQuaternion(Op).multiply(_2).applyQuaternion(this.q)}push(t,e,n){Cu.copy(this.w).cross(bn).add(this.v);let s=Cu.dot(t);if(s>=0)return 0;Br.copy(bn).cross(t);let r=1/kr+this.inv(Br).cross(bn).dot(t),a=-(1+(s<-.7?e:0))*s/r;Lc.copy(t).multiplyScalar(a),Hs.copy(Cu).addScaledVector(t,-s);let o=Hs.length();if(o>1e-4){Hs.divideScalar(o),Br.copy(bn).cross(Hs);let c=1/kr+this.inv(Br).cross(bn).dot(Hs);Lc.addScaledVector(Hs,-Math.min(n*a,o/c))}return this.v.addScaledVector(Lc,1/kr),Br.copy(bn).cross(Lc),this.w.add(this.inv(Br)),-s}step(t,e){let s=t/4;for(let r=0;r<4;r++){this.v.y-=v2*s,this.p.addScaledVector(this.v,s);let a=this.w.length();a>1e-4&&this.q.premultiply(b2.setFromAxisAngle(Hs.copy(this.w).divideScalar(a),a*s)).normalize(),Op.copy(this.q).invert();let o=0,c=0;for(let u of y2){bn.copy(u).applyQuaternion(this.q);let l=this.p.x+bn.x,d=this.p.y+bn.y,v=this.p.z+bn.z,x=Xt(l,v)-d;if(x<=0)continue;if(x>.14){this.p.x-=this.v.x*s*2,this.p.z-=this.v.z*s*2,this.v.x*=-.3,this.v.z*=-.3;break}c++,o=Math.max(o,x);let p=this.push(M2,.34*this.soft,x2);p>.7&&(this.hits++,this.knock=Math.max(this.knock,p))}if(o&&(this.p.y+=Math.max(0,o-.001)*.5),c>(this.soft<1?0:2)){let u=Math.exp(-s*(this.soft<1?3:5));this.w.multiplyScalar(u),this.v.multiplyScalar(u)}if(e)for(let u of e){bn.copy(u).sub(this.p);let l=bn.length();if(l>.23||l<.001)continue;let d=Bp.copy(bn).divideScalar(-l);bn.setLength(Math.min(l,.09)),this.push(d,.1,.3),this.p.addScaledVector(d,(.23-l)*.3)}for(let u of Le){let l=this.p.x-u.x,d=this.p.z-u.z;if(Math.abs(d)>2)continue;let v=Math.hypot(l,d),x=u.r+.1;v<x&&this.p.y<u.h&&(bn.set(-l/v*.09,0,-d/v*.09),this.push(Bp.set(l/v,0,d/v),.35,.3),this.p.x=u.x+l/v*x,this.p.z=u.z+d/v*x)}let h=this.p.x,f=this.p.z;li(this.p,.16),this.p.x!==h&&(this.v.x*=-.3),this.p.z!==f&&(this.v.z*=-.3)}this.still=this.v.lengthSq()+this.w.lengthSq()*.01<.004?this.still+t:0}lens(t){return t.copy(Pu).applyQuaternion(this.q).add(this.p)}},M2=new rn(0,1,0),Bp=new rn,Iu=(i,t,e,n,s,r)=>{let a=new gs().copy(i),o=-1e9;t(a,0);let c=new rn,h=new rn,f=new rn,u=new rn,l=new gs;for(let d=0;d<e;d++){l.copy(i),t(l,d);let v=l.w.clone(),x=l.v.clone();for(let g=0;g<s*60;g++)l.step(1/60);c.set(0,0,-1).applyQuaternion(l.q),h.set(0,1,0).applyQuaternion(l.q),l.lens(u),f.copy(n).sub(u).normalize();let p=c.dot(f)*2-Math.max(0,-c.y-.22)*5-Math.max(0,c.y-.5)*2.5+(Math.abs(h.y)<.8?r:0)-(u.y-Xt(u.x,u.z)<.03?3:0)-d*.01;p>o&&(o=p,a=new gs().copy(i),a.v.copy(x),a.w.copy(v))}return a.score=o,a};function kp({set:i,live:t,body:e,rig:n,boardG:s,deckG:r,wheels:a,cam:o,dome:c,things:h,bits:f,snow:u}){let l={p:new N,v:new N,a:new N,h:0,roll:0,kick:0,low:0},d=[],v=new N,x={p:new N,v:new N,w:new N,q:new we,down:0},p={follow:{o:[-.61,.245,1.07],l:[.1,.62,-.14],r:-.05,dip:.05},side:{o:[1.15,.225,-.355],l:[0,.65,.02],r:.07,dip:.05},front:{o:[.605,.225,-1.13],l:[.04,.67,.06],r:.05,dip:.05},wide:{o:[-.95,.34,1.75],l:[.35,.62,-.5],r:-.03},gpo:{o:[-17,1.6,-.4],l:[7,5.6,-.4],r:0},corner:{o:[-1.2,1.5,3.2],l:[2.2,2.2,-3],r:0},lane:{o:[-1.6,1.4,1],l:[3,1.9,-1.4],r:0},face:{o:[.38,1.1,-.62],l:[.1,1.36,-.14],r:0},sun:{o:[-1,.5,1],l:[1.5,.75,-1],r:0},near:{o:[-1.5,.95,-1],l:[.9,.1,-3.6],r:0},prop:{o:[-.7,.62,1],l:[1.3,.3,-2.6],r:0},house:{o:[-1.6,1.3,1.5],l:[6,4,-4.5],r:0},over:{o:[-6,1.7,3],l:[-14,3.2,-8],r:0},side2:{o:[-2.5,1.6,1],l:[9,.6,-5],r:0},gest:{o:[.62,1.22,-.34],l:[0,1.22,0],r:0},feet:{o:[.55,.62,-.05],l:[0,.1,-.02],r:0},ground:{o:[-.42,.16,.62],l:[.1,.12,-.6],r:-.04}},g=z=>new N(z[0],z[1],z[2]),T=z=>Math.sin(z*1.7)*.5+Math.sin(z*3.1+1.3)*.3+Math.sin(z*7.3+.4)*.2,b=new N(0,1,0),y=(z,k)=>g(z).applyAxisAngle(b,-k),C=(z,k,et)=>{let j=Math.min(1,Math.max(0,(et-z)/(k-z)));return j*j*(3-2*j)},S=0,A=-1,L=0,M=!1,_=0,w=0,I=new Ke,P=new Ke,F=new Ke;I.add(P),P.add(F),P.position.y=-.075;let O={on:!1,kind:"",t:0,n:0,wait:32,hit:0,box:new gs,turn:0},U={t:9,s:1,want:0,post:null},X={t:9,s:1},B={on:!1,t:0,v:new N,side:1},st=()=>{let z=Math.sin(m.th),k=-Math.cos(m.th);if(Mi(m.x+z*13,m.z+k*13))return!1;for(let et=1;et<14;et+=.35){let j=m.x+z*et,ot=m.z+k*et;if(Math.abs(Xt(j,ot)-m.y)>.05||Le.some(Et=>Math.hypot(j-Et.x,ot-Et.z)<Et.r+.4))return!1}return!0},ct=(z,k)=>{O.on=!0,O.kind=z,O.t=O.hit=0,O.n++,O.box=k,X.t=9,U.t=9,U.want=0,sn.push("trip")},gt=()=>{let z=new gs;return z.q.copy(o.quaternion),z.p.copy(l.p).sub(Pu.clone().applyQuaternion(z.q)),z},At=()=>{if(O.on)return;let z=new N(Math.sin(l.h),0,-Math.cos(l.h)),k=new N(-z.z,0,z.x),et=n.position.clone().addScaledVector(v,2.4);et.y+=.6,ct("slip",Iu(gt(),(j,ot)=>{let Et=ot%2?-1:1,at=ot/24;j.v.copy(l.v).multiplyScalar(.75).addScaledVector(k,Et*(.15+.3*at)),j.v.y=2+.7*(ot*7%5)/5,j.w.copy(k).multiplyScalar(-(5.5+5*(ot*5%7)/7)).addScaledVector(z,Et*(1.2+3.5*(ot*3%4)/4)).addScaledVector(b,Et*.8)},24,et,2.2,.7))},Ft=()=>{if(O.on)return;let z=n.position.clone(),k=z.clone().sub(l.p).setY(0),et=Math.max(.3,k.length()),j=k.divideScalar(et),ot=new N(-j.z,0,j.x),Et=z.clone();Et.y=Xt(Et.x,Et.z)+.2,ct("over",Iu(gt(),(at,ft)=>{let Rt=ft%2?-1:1,yt=.6+.03*(ft%5),wt=et+.75+.12*(ft%4);at.v.copy(j).multiplyScalar(wt/yt).addScaledVector(ot,Rt*.12),at.v.y=tt*yt/2+(.1-l.p.y+Xt(z.x,z.z))/yt,at.soft=.35,at.w.copy(ot).multiplyScalar(-(.9+.42*(ft*5%6))).addScaledVector(j,Rt*.55*(ft%4)).addScaledVector(b,Rt*.5*(ft%3))},24,Et,1.9,.5))},tt=9.81,K=z=>{let k=O,et=k.box,j=et.hits;k.t+=z,et.knock=0,k.kind==="slip"&&k.t>2.9&&!e.doll?(et.p.y+=z*(k.t-2.9)*4,et.v.y=0,et.w.set(1.4,.5,.3),et.q.premultiply(new we().setFromAxisAngle(new N(1,.3,0).normalize(),z*(k.t-2.9)*5)).normalize()):et.step(z,k.kind==="over"&&k.t>.1?e.X:void 0),(et.knock>.8&&et.hits>j&&k.t-k.last>.05||et.hits&&!k.hit)&&(l.kick=Math.min(1,et.knock*.3),sn.push("clack"),k.last=k.t),k.hit=et.hits,et.lens(l.p),l.p.y=Math.max(l.p.y,Xt(l.p.x,l.p.z)+.06),l.v.copy(et.v),l.kick*=Math.exp(-z*7),k.t>3.2&&!e.doll&&m.mode==="ground"&&m.push<0&&(fe(),t.have=!1)},dt=()=>{X.t=0,X.s*=-1,sn.push("thumb")},it=()=>{let z=Math.sin(l.h),k=-Math.cos(l.h),et=Le.filter(j=>j.h>.9).map(j=>{let ot=j.x-l.p.x,Et=j.z-l.p.z;return{p:j,a:ot*z+Et*k,b:Math.abs(-ot*k+Et*z)}}).filter(j=>j.a>2.2&&j.a<6&&j.b<j.p.r+1.3&&((j.p.x-n.position.x)*-k+(j.p.z-n.position.z)*z)*-Math.sign(pt.k)<-.25-j.p.r).sort((j,ot)=>j.a-ot.a)[0];return!et||V()?!1:(U.want=2.2,U.post=et.p,!0)},Mt=()=>{if(O.on||B.on)return;let z=new N(Math.sin(l.h),0,-Math.cos(l.h)),k=Math.max(3.2,Math.min(5,Math.hypot(l.v.x,l.v.z))),et=l.p.x-n.position.x,j=l.p.z-n.position.z;B.on=!0,B.t=0,B.v.copy(z).multiplyScalar(k),B.side=Math.sign(et*-z.z+j*z.x)||-1,sn.push("skid")},Ot=["thumb","slip","pole"],Nt=z=>z==="thumb"?(dt(),!0):z==="pole"?it():(At(),!0),ue=()=>{if(!O.on){if(m.mode==="slam"){(O.alt=!O.alt)?Mt():Ft();return}for(let z=0;z<3;z++)if(Nt(Ot[O.turn++%3]))return}},Zt=z=>{X.t+=z,U.t+=z,U.want-=z;let k=m.mode==="slam";if(k&&!M&&L++,M=k,!i.trip||O.on)return;if(k){let j=L%9;m.slamT<.5&&!B.on&&((j===2||j===7)&&m.slamT>.08?Mt():j===5&&m.slamT>.42&&Ft());return}if(m.v>2.4&&m.mode==="ground"&&(O.wait-=z),O.wait>0||m.v<3||m.mode!=="ground"||m.c||m.push>=0||m.man||Math.abs(m.lean)>.06)return;let et=Ot[O.turn%3];et==="slip"&&!st()||(Nt(et)?(O.turn++,O.wait=30+O.turn*37%35):O.wait<-25&&O.turn++)},pt={k:-1,to:-1,from:-1,t:1,hold:3.5,n:0,fix:void 0,acc:0,th:0,want:0,wt:0},V=()=>pt.t<1,Ve=(z,k=pt.k)=>{if(!(z.o[2]>0)||Math.abs(z.o[0])>z.o[2])return z;let et=Math.atan2(-z.o[0],z.o[2]),j=Math.hypot(z.o[0],z.o[2])*(1+.13*(1-k*k));return{o:[Math.sin(et*k)*j,z.o[1],Math.cos(et*k)*j],l:[-z.l[0]*k,z.l[1],z.l[2]],r:-z.r*k,dip:z.dip}},jt=(z,k)=>{let et=Ve(p.follow,z),j=y(et.o,m.th),ot=n.position.x+v.x*k+j.x,Et=n.position.z+v.z*k+j.z;return!Mi(ot,Et)&&Math.abs(ot)<36&&ot<8.6&&Math.abs(Xt(ot,Et)-Xt(n.position.x+v.x*k,n.position.z+v.z*k))<.3&&!Le.some(at=>at.h>.3&&Math.hypot(ot-at.x,Et-at.z)<at.r+.3)},ee=(z,k=!1)=>{if(z===pt.to||V())return!1;if(!k){for(let et=0;et<=10;et++)if(!jt(pt.k+(z-pt.k)*et/10,et*.16))return!1;for(let et=1.6;et<3.4;et+=.15)if(!jt(z,et))return!1}return pt.from=pt.k,pt.to=z,pt.t=0,pt.n++,pt.hold=2.2,pt.want=0,!0},Bt=z=>{let k=m.th-pt.th;if(k=Math.atan2(Math.sin(k),Math.cos(k)),pt.th=m.th,Math.abs(k)>.3?pt.acc=pt.want=0:m.mode==="ground"&&(pt.acc=pt.acc*Math.exp(-z/1.3)+k),pt.wt-=z,pt.wt<0&&(pt.want=0),Math.abs(pt.acc)>.24&&(pt.want=pt.acc>0?-1:1,pt.wt=2.5),pt.fix!==void 0){pt.k=pt.to=pt.fix?1:-1,pt.t=1;return}if(V()){pt.t=Math.min(1,pt.t+z/1.45*(m.mode==="ground"&&!m.c?1:.35)),pt.k=pt.from+(pt.to-pt.from)*pt.t*pt.t*pt.t*(pt.t*(pt.t*6-15)+10);return}if(i.sides&&(pt.hold-=z,!(m.mode!=="ground"||m.c||m.man||m.v<1.2||O.on||B.on||U.want>0||U.t<2||X.t<2||l.kick>.1))){if(pt.want&&pt.want!==pt.to&&pt.hold<0){ee(pt.want);return}!pt.want&&pt.hold<0&&!jt(pt.to,.5)&&!jt(pt.to,.9)&&ee(-pt.to)}},fe=()=>{O.on=!1,V()&&(pt.k=pt.to,pt.t=1),O.last=-1,B.on=!1,U.want=0,U.t=9,d.length=0;let z=Ve(p[i.shot]||p.follow);e.reset(),E(0),v.set(Math.sin(m.th)*m.v,0,-Math.cos(m.th)*m.v);for(let k=0;k<50;k++)E(1/120);l.h=m.h,l.p.copy(n.position).add(y(z.o,l.h)),li(l.p,.3),l.v.copy(v),l.a.copy(n.position).add(y(z.l,l.h)),l.kick=l.low=0,A=m.take},zt=()=>{Mo(),fe()},D=()=>{m.mode==="slam"?(du(),fe()):zt()},E=z=>{if(m.mode==="slam"){if(!e.doll){let k=new N(Math.sin(m.th),0,-Math.cos(m.th));e.fall(k.clone().multiplyScalar(m.v*(m.why==="post"||m.why==="wall"||m.why==="edge"?.45:1)).add(new N(0,Math.max(m.vy*.5,.4),0))),x.p.copy(s.position),x.q.copy(s.quaternion),x.v.copy(k).multiplyScalar(m.why==="kerb"||m.why==="post"||m.why==="wall"?-m.v*.18:m.v*.55).add(new N(k.z*-.5,1.5,k.x*.5)),x.w.set(3*k.z,2.2,5),x.down=0}for(let k=0;z>0&&k<1;k++){x.v.y-=9.81*z,x.p.addScaledVector(x.v,z);let et=x.w.length();et>.01&&x.q.premultiply(new we().setFromAxisAngle(x.w.clone().divideScalar(et),et*z)).normalize();let j=new N(0,1,0).applyQuaternion(x.q),ot=new N(1,0,0).applyQuaternion(x.q),Et=Xt(x.p.x,x.p.z),at=Et+(j.y>0?.075:.078)*Math.abs(j.y)+.1*Math.abs(ot.y)+.36*Math.abs(new N(0,0,1).applyQuaternion(x.q).y);if(x.p.y<at){x.p.y+=Math.min(at-x.p.y,.02),x.v.y<0&&(x.v.y*=-.32);let ft=new N(0,j.y>=-.05?1:-1,0),Rt=j.clone().cross(ft);x.w.multiplyScalar(Math.exp(-z*9)).addScaledVector(Rt,z*90);let yt=Math.exp(-z*(j.y>.9?.5:2.6));x.v.x*=yt,x.v.z*=yt}{let ft=x.p.x,Rt=x.p.z;li(x.p,.2),x.p.x!==ft&&(x.v.x*=-.4),x.p.z!==Rt&&(x.v.z*=-.4)}}s.position.copy(x.p),s.quaternion.copy(x.q),r.rotation.z*=.9,S+=x.v.length()*z}else{let k=m.airT,et=k/Math.max(.2,m.airFor),j=m.mode==="air"&&m.popped,ot=m.trick?.34:.62,Et=j?ot*C(0,.07,k)*(1-C(.1,.52,et))-.05*Math.sin(Math.min(1,Math.max(0,(et-.55)/.45))*Math.PI):0;_+=(Et-_)*(1-Math.exp(-z*48)),z===0&&(_=Et);let at=j?.24*Math.sin(Math.max(0,_))*Math.exp(-k*7):0,ft=m.trick?mc[m.trick]:null,Rt=m.turn*m.turn*(3-2*m.turn)*.35+m.turn*.65,yt=ft?Rt*6.2832*ft.roll*m.g:0,wt=ft?Rt*6.2832*ft.yaw*m.g:0,$t=m.h+m.yo,Ht=m.mode==="ground"&&m.y>-.05?Math.exp(-((m.z%.8+.8)%.8*m.v*9))*.0022:0,le=m.mode==="ground"?Math.atan((Xt(m.x+Math.sin(m.h)*.18,m.z-Math.cos(m.h)*.18)-Xt(m.x-Math.sin(m.h)*.18,m.z+Math.cos(m.h)*.18))/.36):0;w+=((Math.abs(le)<(Ir(m.x,m.z)?.45:.2)?le:0)-w)*(1-Math.exp(-z*25)),s.position.set(m.x,m.y+.075+at+Ht+Math.sin(Math.abs(m.tilt))*.18,m.z),I.position.copy(s.position),I.rotation.set(_+m.tilt+w,-$t,0,"YXZ"),F.rotation.z=r.rotation.z=-m.lean*.42,I.updateMatrixWorld(!0),s.rotation.set((_+m.tilt+w)*(m.par?-1:1),-$t-wt-m.par*Math.PI,yt*(m.par?-1:1),"YXZ"),m.par&&(r.rotation.z*=-1),wt&&(s.rotation.x*=Math.cos(wt)),S+=m.v*z*(m.mode==="grind"?.1:1)*(m.par?-1:1)}s.updateMatrixWorld(!0),a.forEach(k=>k.rotation.x=-S/.026),e.doll||(n.position.set(m.x,m.y,m.z),n.rotation.set(0,-m.h-m.yo,0)),z>0&&e.update(z,F.matrixWorld,new N(m.x,m.y,m.z)),e.doll&&(n.position.copy(e.X[0]),n.position.y-=.3),a.forEach((k,et)=>{let j=k.matrixWorld.elements;e.balls[et].set(j[12],j[13],j[14],.034)})};return{F:l,side:pt,swing:()=>ee(-pt.to,!0),shots:p,drop:O,bump:U,thumb:X,pass:B,slip:At,over:Ft,past:Mt,pole:it,poke:dt,mishap:ue,n1:T,sm:C,recut:fe,reset:zt,again:D,step:z=>{if(mp(z),A!==m.take){fe();return}let k=n.position.clone();for(E(z),h.step(z,n.position),f.step(z,n.position,e.balls.slice(0,4),i.wet*(i.sky==="snow"?0:1)),u.step(z,e,f,i.sky==="snow"),e.doll&&z>0?v.lerp(n.position.clone().sub(k).divideScalar(z),Math.min(1,z*9)):v.set(Math.sin(m.th)*m.v,0,-Math.cos(m.th)*m.v),d.push({t:m.t,p:n.position.clone(),h:m.th});d.length>2&&d[1].t<m.t-.13;)d.shift();if(Zt(z),O.on){K(z);return}Bt(z);let et=Ve(p[i.shot]||p.follow),j=d[0].p.clone().addScaledVector(v,.12);l.h+=Math.atan2(Math.sin(d[0].h-l.h),Math.cos(d[0].h-l.h))*(1-Math.exp(-z*2.4));let ot=m.mode==="ground"?m.c:m.mode==="air"&&m.popped?.7:0;l.low+=(ot-l.low)*(1-Math.exp(-z*7));let Et=v.length(),at=Math.pow(Math.max(0,Math.sin(m.t*2.6)),3)*Math.min(1,Et/3),ft=1-(m.mode==="air"?.075:.105)*l.low,Rt=y([et.o[0]*ft,0,et.o[2]*ft],l.h),yt=j.clone().add(Rt),wt=Xt(l.p.x,l.p.z),$t=Xt(n.position.x,n.position.z),Ht=Math.max(wt,-.12,$t>.6?$t:-1,n.position.y-1);yt.y=Ht+et.o[1]-.06*l.low+at*.035+T(m.t*1.1)*.02+Math.max(0,n.position.y-Math.max(0,Ht))*.18,yt.x+=T(m.t*.8+4)*.05,yt.z+=T(m.t*.7+9)*.08;let le=U.want>0?U.post:null;if(le&&(yt.x=le.x+.04,yt.z-=.12),U.t<.55&&yt.copy(l.p).addScaledVector(v,-.24),B.on){B.t+=z;let Y=B.v.clone().normalize(),nt=-Y.z,ht=Y.x,lt=l.p.x-n.position.x,Ut=l.p.z-n.position.z,ae=lt*nt+Ut*ht,oe=lt*Y.x+Ut*Y.z;B.v.multiplyScalar(Math.exp(-z*(oe>.3?1.7:.25))),v.copy(B.v);let Kt=Math.max(0,.62-Math.abs(ae))*B.side*(Math.abs(oe)<1.6?1:0);yt.set(l.p.x+B.v.x*.24+nt*Kt,yt.y+.05,l.p.z+B.v.z*.24+ht*Kt)}for(let Y of Le){let nt=yt.x-Y.x,ht=yt.z-Y.z;if(Math.abs(ht)>3||Y.h<.5||Y===le)continue;let lt=Math.hypot(nt,ht),Ut=Y.r+.26;lt<Ut&&(yt.x=Y.x+nt/lt*Ut,yt.z=Y.z+ht/lt*Ut)}l.v.addScaledVector(yt.clone().sub(l.p).multiplyScalar(46).sub(l.v.clone().sub(v).multiplyScalar(11)),z),l.p.addScaledVector(l.v,z);let H=wt+.07;l.p.y<H&&(l.p.y+=(H-l.p.y)*Math.min(1,z*30),l.v.y=Math.max(l.v.y,0));for(let Y of Le){let nt=l.p.x-Y.x,ht=l.p.z-Y.z;if(Math.abs(ht)>3||Y.h<.5)continue;let lt=Math.hypot(nt,ht),Ut=Y.r+.16;if(lt<Ut){let ae=nt/lt,oe=ht/lt,Kt=-(l.v.x*ae+l.v.z*oe);l.p.x=Y.x+ae*Ut,l.p.z=Y.z+oe*Ut,Kt>.9&&U.t>1&&i.trip+U.want>0&&(U.t=0,U.want=0,U.post=Y,U.s=Math.sign(ae)||1,l.v.set(ae*Kt*.22,.5,oe*Kt*.22),l.kick=1,sn.push("clang"))}}if(li(l.p,.3),e.doll&&l.p.distanceTo(x.p)<.42){l.kick=1;let nt=l.p.clone().sub(x.p).normalize();x.v.addScaledVector(nt,-1.5),l.v.addScaledVector(nt,1.2)}l.kick*=Math.exp(-z*5);let vt=y(et.l,l.h);vt.y-=(et.dip||0)*l.low,e.doll&&(vt.y*=.35);{let Y=U.want>0||U.t<.5?U.post:null,nt=Y?Math.hypot(Y.x-l.p.x,Y.z-l.p.z):9;if(B.on){let ht=B.v.clone().normalize(),lt=(l.p.x-n.position.x)*ht.x+(l.p.z-n.position.z)*ht.z,Ut=C(.15,1.5,lt),ae=n.position.clone();ae.y+=.22;let oe=l.p.clone().addScaledVector(ht,2.2);oe.y=l.p.y-.05;let Kt=l.a.clone().sub(l.p).setY(0),ze=ae.clone().sub(l.p).setY(0),on=Math.atan2(Kt.x,-Kt.z),Bn=Math.atan2(ze.x,-ze.z);if(Ut>0){let Ji=on+Math.atan2(Math.sin(Bn-on),Math.cos(Bn-on))*(1-Math.exp(-z*6.5*Ut)),Qe=Math.max(.6,ze.length());l.a.set(l.p.x+Math.sin(Ji)*Qe,l.a.y+(ae.y-l.a.y)*Math.min(1,z*5),l.p.z-Math.cos(Ji)*Qe)}else l.a.lerp(oe.lerp(ae,C(-.7,-1.6,lt)*.6),1-Math.exp(-z*7))}else l.a.lerp(j.add(vt),1-Math.exp(-z*11));Y&&nt<2.4&&l.a.lerp(new N(Y.x,l.p.y+.35,Y.z),1-Math.exp(-z*(U.t<.5?9:5)))}l.roll=et.r+T(m.t*.9+2)*.035+m.lean*.12+Math.sin(m.t*47)*l.kick*.1},aim:()=>{let z=Math.exp(-((l.p.z%.8+.8)%.8*l.v.length()*4)),k=Math.min(1,l.v.length()/3),et=(Math.sin(m.t*191)+Math.sin(m.t*263+1))*.5,j=(.0016+.004*z)*k+l.kick*.03;if(i.rigid){let ot=p[i.shot];l.p.copy(n.position).add(g(ot.o)),l.a.copy(n.position).add(g(ot.l))}if(o.position.copy(l.p),o.position.y+=et*j*.6,o.up.set(Math.sin(l.roll),Math.cos(l.roll),0),O.on?o.quaternion.copy(O.box.q):o.lookAt(l.a.x+et*j,l.a.y+Math.sin(m.t*229)*j*1.4,l.a.z),U.t<1.6&&!O.on){let ot=Math.exp(-U.t*3.6),Et=1-Math.exp(-U.t*45);o.rotateZ(U.s*Et*ot*(.3+.22*Math.sin(U.t*31))),o.rotateY(U.s*Et*ot*.16*Math.cos(U.t*23)),o.rotateX(Et*ot*.3*Math.cos(U.t*19))}o.updateMatrixWorld(!0),c.position.set(o.position.x,0,o.position.z)}}}var Dc=52,ke=null,Mn=null,Lu=0,Vp=-1,Gp=-1,Jn=new URLSearchParams(location.search).has("phone")||matchMedia("(pointer: coarse)").matches&&navigator.maxTouchPoints>0;function Hp(){ke=Mn=null}function Wp(){if(Jn){if(ke){let i=(ke.cx-ke.x)/Dc,t=(ke.cy-ke.y)/Dc;Math.abs(i)>.16&&(xt.steer=Math.sign(i)*Math.min(1,(Math.abs(i)-.16)/.84)),t<-.5&&(xt.push=!0),t>.6&&(xt.brake=!0)}if(xt.now<Gp&&(xt.push=!0),Mn)if(!Mn.air)xt.crouch=!0;else{let i=Mn.cx-Mn.x,t=Mn.cy-Mn.y;Math.abs(i)>18&&Math.abs(i)>Math.abs(t)&&(xt.spin=Math.sign(i)),Math.abs(t)>18&&Math.abs(t)>=Math.abs(i)&&(xt.on[t>0?"down":"up"]=!0)}xt.now<Vp&&Lu&&(xt.spin=Lu)}}function qp(i){if(!Jn)return;document.body.classList.add("phone");let t=document.createElement("div"),e=document.createElement("div"),n=[0,1].map(()=>{let a=document.createElement("i");return a.className="nub",a.hidden=!0,t.append(a),a});t.id="pad",e.id="bar",document.body.append(t,e);for(let[a,o]of i.buttons){let c=document.createElement("button");c.textContent=a,c.onclick=()=>{i.wake(),o()},e.append(c)}let s=()=>{[ke,Mn].forEach((a,o)=>{if(n[o].hidden=!a,a){let c=a.cx-a.x,h=a.cy-a.y,f=Math.hypot(c,h)||1,u=Math.min(1,Dc/f);n[o].style.cssText=`left:${a.x}px;top:${a.y}px;--x:${c*u}px;--y:${h*u}px`}})};t.addEventListener("pointerdown",a=>{a.preventDefault(),i.wake();try{t.setPointerCapture(a.pointerId)}catch{}let o={id:a.pointerId,x:a.clientX,y:a.clientY,cx:a.clientX,cy:a.clientY,air:m.mode!=="ground"&&m.mode!=="grind",at:a.timeStamp};if(m.mode==="slam"&&m.slamT>.5){i.again();return}a.clientX<innerWidth/2?ke=ke||o:Mn=Mn||o,setTimeout(()=>{i.help.hidden=!0},5e3),i.read(),s()}),t.addEventListener("pointermove",a=>{let o=ke?.id===a.pointerId?ke:Mn?.id===a.pointerId?Mn:null;o&&(o.cx=a.clientX,o.cy=a.clientY,s())});let r=a=>{if(i.wake(),ke?.id===a.pointerId)a.timeStamp-ke.at<220&&Math.hypot(ke.cx-ke.x,ke.cy-ke.y)<12&&(Gp=xt.now+.06),ke=null;else if(Mn?.id===a.pointerId){let o=Mn;if(Mn=null,!o.air&&a.type==="pointerup"){let c=a.clientX-o.x,h=a.clientY-o.y,f=Math.hypot(c,h);f>26&&(c<-.38*f&&(xt.at.left=xt.now),c>.38*f&&(xt.at.right=xt.now),h<-.38*f&&(xt.at.up=xt.now),h>.38*f&&(xt.at.down=xt.now));let u=ke?(ke.cx-ke.x)/Dc:0;Math.abs(u)>.95&&(Lu=Math.sign(u),Vp=xt.now+.14)}}else return;i.read(),s()};t.addEventListener("pointerup",r),t.addEventListener("pointercancel",r);for(let a of["touchstart","touchmove","gesturestart","dblclick","contextmenu"])t.addEventListener(a,o=>o.preventDefault(),{passive:!1})}var Zi=i=>440*Math.pow(2,(i-69)/12),Uu=["Last bus","Liffey dub","Wet granite","off"],Du=[87,74,166],w2=[.17,.1,0],Xp=[[[38,53,57,60,64],[43,53,57,59,64],[36,52,55,59,62],[45,55,58,61,64]],[[33,57,60,64],[33,57,60,64],[38,57,62,65],[40,56,59,62]],[[40,55,59,62,66],[40,55,59,62,66],[36,55,59,64,66],[38,54,57,61,64]]],S2=[[74,0,0,72,0,69,0,0,67,0,69,0,0,0,0,0],[0,0,71,0,0,69,0,67,0,0,64,0,0,0,0,0],[0,0,0,67,0,0,71,0,74,0,0,72,0,71,0,0],[0,0,69,0,0,0,67,0,0,64,0,0,61,0,0,0]],Uc=class{constructor(t,e){this.A=t;q(this,"tune",0);q(this,"step",0);q(this,"next",0);q(this,"bus");q(this,"lp");q(this,"echo");q(this,"send");q(this,"noise");q(this,"r",9);q(this,"mst");let n=()=>t.createGain();this.mst=n(),this.mst.gain.value=.5,this.lp=t.createBiquadFilter(),this.lp.type="lowpass",this.lp.frequency.value=9e3,this.bus=n(),this.send=n(),this.echo=t.createDelay(2);let s=n(),r=t.createBiquadFilter();s.gain.value=.46,r.type="bandpass",r.frequency.value=1100,r.Q.value=.4,this.send.connect(this.echo).connect(r).connect(s).connect(this.echo),r.connect(this.bus),this.bus.connect(this.lp).connect(this.mst).connect(e),this.noise=t.createBuffer(1,t.sampleRate,t.sampleRate);let a=this.noise.getChannelData(0);for(let o=0;o<a.length;o++)a[o]=this.R()*2-1;this.pick(0)}R(){return this.r=this.r*16807%2147483647,this.r/2147483647}pick(t){this.tune=t,this.step=0,this.next=0,t<3&&this.echo.delayTime.setTargetAtTime(60/Du[t]*(t===1?.75:t?1:.75),this.A.currentTime,.05)}env(t,e,n,s,r=this.bus){let a=this.A.createGain();return a.gain.setValueAtTime(1e-4,t),a.gain.linearRampToValueAtTime(e,t+n),a.gain.exponentialRampToValueAtTime(4e-4,t+n+s),a.connect(r),a}osc(t,e,n,s,r){let a=this.A.createOscillator();return a.type=t,a.frequency.setValueAtTime(e,n),a.connect(r),a.start(n),a.stop(s),a}hiss(t,e,n,s,r,a,o=this.bus){let c=this.A.createBufferSource(),h=this.A.createBiquadFilter();c.buffer=this.noise,h.type=e,h.frequency.value=n,h.Q.value=s,c.connect(h).connect(this.env(t,r,.001,a,o)),c.start(t,this.R()*.6,a+.05)}kick(t,e=1){this.osc("sine",150,t,t+.4,this.env(t,.85*e,.002,.3)).frequency.exponentialRampToValueAtTime(46,t+.09),this.hiss(t,"lowpass",1800,.5,.25*e,.015)}snare(t,e=1){this.hiss(t,"bandpass",1900,.5,.62*e,.15),this.hiss(t,"highpass",5e3,.5,.16*e,.09),this.osc("triangle",215,t,t+.15,this.env(t,.32*e,.001,.1)).frequency.exponentialRampToValueAtTime(150,t+.1)}hat(t,e=1,n=.035){this.hiss(t,"highpass",7800,.7,.24*e,n)}bass(t,e,n,s=1){let r=this.A.createBiquadFilter(),a=this.env(e,.5*s,.012,n);r.type="lowpass",r.frequency.setValueAtTime(620,e),r.frequency.exponentialRampToValueAtTime(190,e+.22),r.connect(a),this.osc("triangle",Zi(t),e,e+n+.1,r),this.osc("sine",Zi(t),e,e+n+.1,r)}keys(t,e,n,s,r=.25){let a=this.A,o=this.env(e,s,.006,n),c=a.createGain(),h=a.createGain(),f=this.osc("sine",Zi(t),e,e+n+.1,o);if(f.detune.value=(this.R()-.5)*9,c.gain.setValueAtTime(Zi(t)*1.3,e),c.gain.exponentialRampToValueAtTime(Zi(t)*.12,e+.5),h.gain.setValueAtTime(Zi(t)*.5,e),h.gain.exponentialRampToValueAtTime(1,e+.06),this.osc("sine",Zi(t),e,e+n+.1,c),this.osc("sine",Zi(t)*7,e,e+.2,h),c.connect(f.frequency),h.connect(f.frequency),r){let u=a.createGain();u.gain.value=r,o.connect(u).connect(this.send)}}pad(t,e,n,s){let r=this.A.createBiquadFilter(),a=this.A.createGain();r.type="lowpass",r.frequency.value=850,a.gain.setValueAtTime(1e-4,e),a.gain.linearRampToValueAtTime(s,e+n*.3),a.gain.linearRampToValueAtTime(1e-4,e+n*1.1),r.connect(a).connect(this.bus);for(let o of[-7,6])this.osc("sawtooth",Zi(t),e,e+n*1.12,r).detune.value=o}play(t,e){let n=this.tune,s=e%16,r=Math.floor(e/16),a=Xp[n][r%4],o=60/Du[n]/4,c=Math.floor(r/4)%6,h=r%16===15&&s>=8,f=u=>u[s]!=="."&&u[s]!==void 0;if(n===0){if(r>1&&!h&&(f(r%2?"x.....x..xx.....":"x......x..x.....")&&this.kick(t),f("....x.......x...")&&this.snare(t),f(".......x.x......")&&r%2&&this.snare(t,.16),s%2===0&&this.hat(t,s%4?.8:.5,s===14&&r%4===3?.16:.035)),(s===0||s===10)&&a.slice(1).forEach((l,d)=>this.keys(l,t+d*.012,s?o*5:o*11,s?.055:.085)),r>1&&(s===0&&this.bass(a[0],t,o*6),s===7&&this.bass(a[0]+12,t,o*1.6,.7),s===10&&this.bass(a[0]+7,t,o*3,.85),s===14&&this.bass(Xp[0][(r+1)%4][0]+1,t,o*1.7,.7)),c===2||c===3||c===5){let l=S2[r%4][s];l&&this.keys(l+12,t,o*6,.07,.5)}this.R()<.22&&this.hiss(t+this.R()*o,"highpass",3e3,1,.035*this.R(),.004)}if(n===1){r>0&&!h&&(s===8&&(this.kick(t),this.snare(t,.55)),s%4===2&&this.hat(t,.9,.05),s%4===0&&s&&this.hat(t,.4),s===15&&r%4===3&&(this.snare(t,.4),this.hiss(t,"bandpass",1500,2,.35,.1,this.send))),(s===4||s===12)&&a.slice(1).forEach(d=>{this.keys(d,t,.13,.1,r%4===3?1.1:.35),this.keys(d+12,t,.09,.04,.3)});let l={0:0,3:0,6:7,8:12,11:7,14:3};s in l&&!(r%4===3&&s>8)&&this.bass(a[0]+(a[0]===40&&l[s]===3?4:l[s]),t,o*2.6,1.15),c>1&&s===2&&r%2===0&&this.keys([76,74,72,71][Math.floor(r/2)%4],t,o*7,.075,.9),c>1&&s===7&&r%2===0&&this.keys(69,t,o*7,.065,.9)}n===2&&(r>3&&!h?(f(r%4===3?"x.x.......x..x..":"x.x.......xx....")&&this.kick(t,.9),f(r%4===3?"....x..x.x....x.":"....x..x.x..x..x")&&this.snare(t,s===4||s===12?.85:.28),s%2===0&&this.hat(t,s%4?.75:.45)):s%4===0&&this.hat(t,.4),s===0&&a.slice(1).forEach(l=>this.pad(l,t,o*16,.022)),r>3&&(s===0&&this.bass(a[0],t,o*9,1.1),s===10&&this.bass(a[0]+7,t,o*4,.9)),c>0&&[0,3,6,10,13].includes(s)&&this.keys(a[1+(s+r)%4]+12,t,o*5,.055,.5))}tick(t=.22){if(this.tune>2)return;let e=this.A.currentTime,n=60/Du[this.tune]/4;for(this.next<e&&(this.next=e+.06);this.next<e+t;)this.play(this.next+(this.step%2?n*w2[this.tune]:0),this.step),this.step++,this.next+=n}mood(t){let e=this.A.currentTime;this.lp.frequency.setTargetAtTime(t?320:9e3,e,t?.05:.25)}};var Re=null,vs,zu,Zp,Fu,Nc,Yp=0,Io=!1,$i=null,Vr=0,Nu=(i,t,e)=>{let n=Re.createBufferSource(),s=Re.createBiquadFilter(),r=Re.createGain();return n.buffer=Nc,n.loop=!0,s.type=i,s.frequency.value=t,s.Q.value=e,r.gain.value=0,n.connect(s).connect(r).connect(vs),n.start(),[s,r]};function Gr(){if(Re){Re.state==="suspended"&&Re.resume();return}Re=new AudioContext,vs=Re.createGain(),vs.gain.value=.5;let i=Re.createDynamicsCompressor();vs.connect(i).connect(Re.destination),Nc=Re.createBuffer(1,Re.sampleRate*2,Re.sampleRate);let t=Nc.getChannelData(0),e=1;for(let n=0;n<t.length;n++)e=e*16807%2147483647,t[n]=e/1073741823-1;zu=Nu("bandpass",700,.5),Zp=Nu("lowpass",160,.7),Fu=Nu("bandpass",2300,1.4),$i=new Uc(Re,i),$i.pick(Vr)}var Ou=()=>(Vr=(Vr+1)%Uu.length,$i&&$i.pick(Vr),Uu[Vr]),$p=(i,t)=>{Vr=i,$i.pick(i),$i.step=t},Kp=()=>(Io=!Io,Re&&(vs.gain.value=Io?0:.5,$i.mst.gain.value=Io?0:.5),Io),Te=(i,t,e,n,s=0,r="bandpass")=>{if(!Re)return;let a=Re.currentTime,o=Re.createBufferSource(),c=Re.createBiquadFilter(),h=Re.createGain();if(o.buffer=Nc,c.type=r,c.frequency.value=i,c.Q.value=t,h.gain.setValueAtTime(e,a),h.gain.exponentialRampToValueAtTime(8e-4,a+n),o.connect(c).connect(h).connect(vs),o.start(a,m.t*7.3%1.5,n+.02),s){let f=Re.createOscillator(),u=Re.createGain();f.frequency.setValueAtTime(s,a),f.frequency.exponentialRampToValueAtTime(s*.6,a+n),u.gain.setValueAtTime(e*.7,a),u.gain.exponentialRampToValueAtTime(8e-4,a+n),f.connect(u).connect(vs),f.start(a),f.stop(a+n+.02)}},T2=()=>{if(!Re)return;let i=2+Math.floor(m.t*7%2);for(let t=0;t<i;t++){let e=Re.currentTime+t*.19+m.t*3.7%1*.1,n=Re.createOscillator(),s=Re.createBiquadFilter(),r=Re.createGain();n.type="sawtooth",n.frequency.setValueAtTime(820,e),n.frequency.linearRampToValueAtTime(1250,e+.05),n.frequency.exponentialRampToValueAtTime(700,e+.17),s.type="bandpass",s.frequency.value=2100,s.Q.value=2.5,r.gain.setValueAtTime(1e-4,e),r.gain.linearRampToValueAtTime(.14,e+.03),r.gain.exponentialRampToValueAtTime(6e-4,e+.18),n.connect(s).connect(r).connect(vs),n.start(e),n.stop(e+.2)}};function Bu(){let i=sn.splice(0);if(!Re)return i;$i.tick(),$i.mood(m.mode==="slam");let t=Re.currentTime,e=m.mode==="ground",n=m.y<-.05,s=m.v,r=e&&m.sur?1:0,a=(o,c)=>o.setTargetAtTime(c,t,.03);if(a(zu[1].gain,e?Math.min(.55,s*(n?.1:.055))*(1-.45*m.snow):0),a(zu[0].frequency,((r?330:n?420:780)+s*90)*(1-.4*m.snow)),a(Zp[1].gain,e?Math.min(.9,s*(r?.2:.11)):0),a(Fu[1].gain,m.mode==="grind"?.34+s*.03:0),a(Fu[0].frequency,m.slide?620+s*60:1700+s*180),e&&(!n||r)){let o=Math.floor((m.z+.2)/(m.sur==="tin"?1.5:.8));o!==Yp&&(Yp=o,s>.4&&(r?Te(620,1.6,.16+s*.03,.07,m.sur==="tin"?92:128):Te(1500,2,(.1+s*.02)*(1-.8*m.snow),.035,190)))}for(let o of i)o==="pop"&&(Te(1900,1.1,1,.07,320),Te(500,.8,.6,.05)),o==="land"&&m.snow>.3?(Te(340,.6,.4+m.landHit*.6,.2,90),Te(1100,.5,.22,.16)):o==="land"&&(Te(900,.8,.35+m.landHit*.8,.1,130),Te(2600,2,.3,.04)),o==="catch"&&Te(1400,2,.4,.04,260),o==="grind"&&Te(3e3,3,.7,.16,640),o==="slide"&&Te(700,1,.7,.2,210),o==="trip"&&(Te(420,.8,.9,.16,120),Te(1300,.7,.35,.3)),o==="clang"&&(Te(2100,9,1,.5,430),Te(760,6,.7,.35,210),Te(300,1,.8,.09)),o==="skid"&&(Te(900,.7,.5,.35),Te(1500,.6,.3,.5)),o==="thumb"&&(Te(260,.8,.5,.14),Te(520,.7,.25,.3)),o==="clack"&&(Te(2600,2.2,1,.05,940),Te(520,1,.9,.12,210)),o==="cone"&&Te(620,1.4,.7,.1,170),o==="tock"&&Te(800,2,.22,.05,240),o==="boing"&&Te(180,1,.9,.22,95),o==="gull"&&T2(),o==="push"&&(m.snow>.3?(Te(620,.7,.34,.24),Te(2400,.8,.12,.18)):Te(1100,.6,.28,.13)),o==="slam"&&(Te(240,.7,1.2,.28,80),Te(1500,1,.6,.12));return i}var A2=["mattress","santa","tree"],E2=["pipe","kegs","kayak","sofa","pallets"],Ki=-46,Lo=34,Do=yn-9,ku=Nn+9,R2="#map{position:fixed;inset:0;z-index:8;display:grid;place-items:center;background:#000c;touch-action:none}#map[hidden]{display:none}#map canvas{cursor:pointer;display:block}#map button{position:absolute;right:calc(env(safe-area-inset-right) + 14px);top:calc(env(safe-area-inset-top) + 14px);font:inherit;font-size:14px;color:#fff;background:none;border:1.5px solid #fff;border-radius:99px;padding:9px 18px;min-height:40px;cursor:pointer}";function Jp({go:i,filmer:t,set:e}){let n=document.createElement("style");n.textContent=R2,document.head.append(n);let s=document.createElement("div");s.id="map",s.hidden=!0;let r=document.createElement("canvas"),a=document.createElement("button");a.textContent="Close",s.append(r,a),document.body.append(s);let o=2,c=0,h=!1,f=v=>(v-Ki)*o,u=v=>(v-Do)*o,l=()=>{let v=innerHeight-24,x=74;o=Math.min(v/(ku-Do),(innerWidth-20)/(Lo-Ki+2*x/2.2)),c=(Lo-Ki)*o;let p=Math.min(3,devicePixelRatio||1),g=(ku-Do)*o,T=c+x*2;r.width=T*p,r.height=g*p,r.style.width=T+"px",r.style.height=g+"px";let b=r.getContext("2d");b.setTransform(p,0,0,p,x*p,0);let y=(_,w,I,P,F)=>{b.fillStyle=F,b.fillRect(f(Math.min(_,w)),u(Math.min(I,P)),Math.abs(w-_)*o,Math.abs(P-I)*o)},C=(_,w,I)=>{b.strokeStyle=w,b.lineWidth=I,b.beginPath(),_.forEach(([P,F],O)=>O?b.lineTo(f(P),u(F)):b.moveTo(f(P),u(F))),b.stroke()};b.save(),b.beginPath(),b.rect(0,0,c,g),b.clip(),y(Ki,Lo,Do,ku,"#1b1a19"),y(Ki,Lo,cu[1],cu[0],"#22323a");for(let[_,w,I]of[[9,9+Er,fs.w],[-37-Er,-37,fs.e]])for(let[P,F]of I)y(_,w,P,F,"#4b4945");y(-37,9,yn,Nn,"#6d6962"),y(Wi[0],Wi[1],yn,Nn,"#3b3a39"),y(Wi[2],Wi[3],yn,Nn,"#3b3a39");for(let _ of Wi)C([[_,yn],[_,Nn]],"#a29c90",Math.max(.7,.25*o));for(let _ of[-11.5,-12.9])C([[_,yn],[_,Nn]],"#777",.6);y(9,27,-26,18,"#8d877b"),y(4.6,9,-12.5,3.9,"#8d877b"),b.restore();let S=nn.x;for(let _ of sc)y(_.x0,_.x1,_.z0,_.z1,"#d79a4a");y(S-1.2,S+1.2,nn.s,nn.n,"#e8e2d2");for(let[_,w,I]of rc)y(_-.9,_+.9,w-I,w,"#d79a4a");let A=(_,w,I,P)=>{b.fillStyle=P,b.beginPath(),b.arc(f(_),u(w),I,0,7),b.fill()};for(let _ of ic)E2.includes(_.k)?(b.lineCap="round",C([[_.x,_.z-_.l/2],[_.x,_.z+_.l/2]],"#6fb3c9",3),b.lineCap="butt"):A2.includes(_.k)&&A(_.x,_.z,2.6,"#9bb27a");for(let _ of Le)A(_.x,_.z,Math.max(.8,_.r*o),"#111");for(let _ of bo)A(Yn,_.z,3.2,"#cfcac0");A(Yn,Rr,3.6,"#fff"),b.font="12px ui-sans-serif,system-ui",b.textBaseline="middle";let L=(_,w,I,P,F="#ddd8cd")=>{let O=P?-6:c+6;b.textAlign=P?"right":"left",b.fillStyle=F,b.fillText(_,O,u(I)),C([[(P?-2:c+2)/o+Ki,I],[w,I]],"#ffffff40",.8)};L("GPO",27,-4,!1),L("Spire",Yn,Rr,!0),L("Tram",S-1.2,-9.5,!0),L("River",Ki,-256,!0),L("Bridge",9,-256,!1),b.textAlign="left",[["#d79a4a","ramps"],["#6fb3c9","slides"],["#9bb27a","soft"],["#cfcac0","statues"]].forEach(([_,w],I)=>{let P=g-74+I*18;b.fillStyle=_,b.beginPath(),b.arc(c+11,P,4,0,7),b.fill(),b.fillStyle="#ddd8cd",b.fillText(w,c+21,P)});let M=t();b.strokeStyle="#fff",b.lineWidth=1.4,b.beginPath(),b.arc(f(M.x),u(M.z),3,0,7),b.stroke(),b.save(),b.translate(f(m.x),u(m.z)),b.rotate(m.h),b.fillStyle="#ff4a3a",b.strokeStyle="#000",b.lineWidth=1,b.beginPath(),b.moveTo(0,-9),b.lineTo(6,7),b.lineTo(0,4),b.lineTo(-6,7),b.closePath(),b.fill(),b.stroke(),b.restore()},d={get open(){return!s.hidden},show(v=s.hidden){v!==!s.hidden&&(v?(h=e.pause,e.pause=!0,s.hidden=!1,l()):(s.hidden=!0,e.pause=h))},at:v=>{let x=r.getBoundingClientRect();return{x:(v.clientX-x.left-(x.width-c)/2)/o+Ki,z:(v.clientY-x.top)/o+Do}}};return a.onclick=v=>{v.stopPropagation(),d.show(!1)},s.addEventListener("click",v=>{if(v.target!==r)return d.show(!1);let{x,z:p}=d.at(v);if(x<Ki||x>Lo)return d.show(!1);for(p=Math.max(yn+6,Math.min(Nn-2,p));Mi(x,p);)x+=x>0?-.5:.5;d.show(!1),i(x,p)}),addEventListener("resize",()=>{d.open&&l()}),d}function Qp({set:i,live:t,game:e,looks:n,sharp:s}){let{recut:r,reset:a,again:o,mishap:c}=e,h=document.getElementById("panel"),f=[["src","Sharpness",.3,1],["circle","Circle size",.4,.6],["angle","Lens angle",50,74],["wet","Wetness",0,1],["decay","Decay",0,2],["burn","Burn",0,2],["dirt","Dirt",0,2],["plants","Plants",0,2],["fog","Haze",0,4],["blur","Motion blur",0,2],["ca","Colour fringe",0,.1],["drops","Drops on lens",0,1],["shade","Contact shade",0,2],["noise","Noise",0,3],["lamp","Camera light",0,4],["expo","Exposure",.3,2],["slow","Slow motion",.1,1]];for(let[M,_,w,I]of f){let P=document.createElement("label");P.innerHTML=`<span>${_}</span><input type=range min=${w} max=${I} step=${(I-w)/100} value=${i[M]}><i>${i[M]}</i>`;let F=P.querySelector("input");F.oninput=()=>{i[M]=+F.value,M==="src"&&s?.(),P.querySelector("i").textContent=(+F.value).toFixed(2)},h.append(P)}let u=document.createElement("p");h.append(u);let l=[[-.7,4],[.95,-54],[.9,-70],[.9,-92],[.3,-143],[.4,-187],[.5,-235],[-16,-110]].map(([M,_])=>({x:M,z:_,h:0,v:4.4})),d=0,v=document.getElementById("note"),x=0,p=M=>{v.textContent=M,v.hidden=!1,clearTimeout(x),x=setTimeout(()=>{v.hidden=!0},1800)},g=()=>{let M=ja[(ja.indexOf(i.sky)+1)%ja.length];i.sky=M,i.wet=Vi[M].wet;let _=f.findIndex(I=>I[0]==="wet"),w=h.children[_];w&&(w.querySelector("input").value=i.wet,w.querySelector("i").textContent=i.wet.toFixed(2)),p("Weather: "+Vi[M].name)},T=document.getElementById("help"),b=new Set,y=null,C=0,S=Jp({set:i,filmer:()=>e.F.p,go:(M,_)=>{m.spot={x:M,z:_,h:0,v:3},a(),t.have=!1}}),A=()=>{let M=_=>b.has(_);xt.steer=(M("KeyD")?1:0)-(M("KeyA")?1:0),xt.push=M("KeyW"),xt.brake=M("KeyS"),xt.crouch=M("Space"),xt.spin=(M("KeyE")?1:0)-(M("KeyQ")?1:0);for(let _ of["left","right","up","down"])xt.on[_]=M("Arrow"+_[0].toUpperCase()+_.slice(1))};return addEventListener("keydown",M=>{if(M.metaKey||M.ctrlKey||(Gr(),/^(Space|Arrow)/.test(M.code)&&M.preventDefault(),M.repeat))return;b.add(M.code),A(),M.code.startsWith("Arrow")&&(xt.at[M.code.slice(5).toLowerCase()]=xt.now),(M.code==="KeyW"||M.code==="Space")&&(C||(C=1,setTimeout(()=>{C===1&&(T.hidden=!0)},6e3)));let _="follow side front wide ground".split(" ")[+M.key-1];_&&(i.shot=_,r(),t.have=!1),M.key==="p"&&(h.hidden=!h.hidden),M.key==="n"&&(i.hour=i.hour==="night"?"afternoon":"night"),M.key==="c"&&g(),M.key==="v"&&e.swing(),M.key==="t"&&(i.tape=(i.tape+1)%3),M.key==="r"&&o(),M.key==="f"&&c(),M.key==="b"&&m.mode==="ground"&&(m.spot={x:m.x,z:m.z,h:m.h,v:4.4}),M.key==="m"&&S.show(),M.key==="u"&&p(Kp()?"Sound off":"Sound on"),M.key==="k"&&p("Music: "+Ou()),M.key==="g"&&(i.look=(i.look+1)%n.length,p("Look: "+n[i.look])),M.key==="j"&&(m.spot={...l[d=(d+1)%l.length]},a(),t.have=!1),M.key==="Escape"&&(S.open?S.show(!1):i.pause=!i.pause),M.key==="h"&&(C=2,T.hidden=!T.hidden)}),addEventListener("keyup",M=>{b.delete(M.code),A(),M.code.startsWith("Arrow")&&(xt.at[M.code.slice(5).toLowerCase()]=xt.now)}),addEventListener("blur",()=>{b.clear(),Hp(),A()}),Jn&&(T.innerHTML="Left thumb: slide to lean, up to push, down to brake<br>Right thumb: hold, then let go to pop. Slide it and let go for a trick<br>In the air, hold right and pull sideways to slide on an edge"),qp({wake:Gr,again:o,read:()=>A(),help:T,buttons:[["Again",o],["Map",()=>S.show(!0)],["Place",()=>{m.spot={...l[d=(d+1)%l.length]},a(),t.have=!1}],["Light",()=>{i.hour=i.hour==="night"?"afternoon":"night"}],["Weather",g],["Filmer",c],["Music",()=>p("Music: "+Ou())],["Speed",()=>{h.hidden=!h.hidden}]]}),{map:S,busy:()=>S.open||!h.hidden,pn:h,sl:f,ms:u,readPad:()=>{let M=[...navigator.getGamepads()].find(O=>O&&O.mapping==="standard");if(!M){y&&(y=null,A());return}let _=O=>M.buttons[O]?.pressed,w=M.axes[0],I=M.axes[2],P=M.axes[3],F=y||{};A(),Math.abs(w)>.14&&(xt.steer=w),_(0)&&(xt.push=!0),_(1)&&(xt.brake=!0),(P>.55||F.down&&P>.25)&&(xt.crouch=!0),(F.down&&!xt.crouch||m.mode==="air"&&m.airT<.12)&&Math.abs(I)>.4&&(xt.at[I<0?"left":"right"]=xt.now),_(4)&&(xt.spin=-1),_(5)&&(xt.spin=1),["up","down","left","right"].forEach((O,U)=>{_(12+U)&&(xt.on[O]=!0,xt.at[O]=xt.now)}),_(3)&&!F.y&&o(),y={down:xt.crouch&&!b.has("Space"),y:_(3)}},readKeys:A,tell:p,hasPad:()=>!!y}}var C2=[[0,"M4 34 C16 30 26 24 30 10 C36 14 38 20 37 26 C48 14 46 -8 34 -30 C58 -18 70 2 66 24 C74 18 78 8 76 -4 C90 8 94 20 92 28 L118 24 L112 64 L80 62 L74 176 L38 170 L46 62 L8 70 Z"],[112,"M10 30 C22 24 28 12 24 -4 C38 4 42 14 42 22 C52 10 52 -4 46 -18 C66 -6 74 12 72 26 C96 28 108 44 106 66 C104 86 94 98 80 104 L112 170 L74 176 L52 114 L48 172 L12 170 Z M50 56 L48 88 C62 90 70 84 71 72 C72 60 64 55 50 56 Z"],[222,"M36 34 C46 26 50 14 44 -6 C56 2 60 10 60 18 C72 0 70 -22 58 -46 C84 -30 96 -4 90 24 L118 172 L80 176 L75 140 L46 140 L36 174 L0 168 Z M62 70 L52 112 L71 112 Z"],[340,"M98 34 L92 70 C78 62 60 60 52 64 C44 69 48 76 60 81 C88 92 106 106 104 134 C102 164 74 180 44 176 C28 174 12 168 2 160 L10 122 C26 136 48 142 60 137 C70 132 66 124 54 119 C28 109 10 96 12 70 C14 48 26 38 40 32 C50 26 52 12 44 -4 C60 4 66 14 66 24 C76 14 76 2 72 -10 C88 2 98 18 98 34 Z"],[452,"M8 30 C22 24 28 10 22 -12 C40 0 48 14 46 30 L42 84 L74 84 L78 30 C84 18 82 0 70 -26 C96 -10 108 10 106 32 C116 26 122 16 122 4 C134 18 136 30 130 42 L112 178 L70 172 L74 122 L40 120 L36 172 L0 176 Z"]],P2=()=>`<svg viewBox="-14 -58 616 250" role="img" aria-label="Trash">${C2.map(([i,t],e)=>`<path transform="translate(${i} ${[6,0,-4,0,6][e]}) rotate(${[-3,-1,0,1,3][e]} 55 90)" d="${t}"/>`).join("")}</svg>`,On=(i,t=1)=>`<b class="${t?"on":""}">${i}</b>`,Hr=(i,t,e,n=0)=>`<svg class="hand" viewBox="0 0 220 110"><rect x="2" y="2" width="216" height="106" rx="14"/><path class="mid" d="M110 10V100"/><circle cx="${i?165:55}" cy="55" r="${n?24:15}"/>${t||e?`<path class="go" d="M${i?165:55} 55 l${t*34} ${e*34} m${-t*9-e*6} ${-e*9-t*6} l${t*9+e*6} ${e*9+t*6} l${-t*9+e*6} ${-e*9+t*6}"/>`:""}</svg>`,Uo=[["Push",On("W")+On("S"),"W pushes. S brakes.",Hr(0,0,-1),"Left thumb. Slide up to push, down to brake."],["Lean",On("A")+On("D"),"A and D steer.",Hr(0,1,0),"Left thumb. Slide sideways to steer."],["Pop",On("Space"),"Hold it, then let go. That is an ollie.",Hr(1,0,0,1),"Right thumb. Hold, then let go. That is an ollie."],["Tricks",On("Space")+On("\u2190")+On("\u2192")+On("\u2193")+On("\u2191"),"Press an arrow as you let go of Space. Left kickflip, right heelflip, down shuvit, up 360 shuvit.",Hr(1,-1,0),"Right thumb. Hold, slide, let go. Left kickflip, right heelflip, down shuvit, up 360 shuvit."],["Slide",On("Q")+On("E"),"In the air, hold Q or E near an edge.",Hr(1,1,0),"In the air, hold the right thumb and pull sideways near an edge."],["Fall over",On("R"),"You will, and you get up where you fell. R does it sooner.",Hr(1,0,0,1),"You will. Tap to get back up."]],I2=`#open{position:fixed;inset:0;z-index:9;display:grid;place-items:center;cursor:pointer;touch-action:manipulation;-webkit-user-select:none;user-select:none;-webkit-tap-highlight-color:transparent;background:radial-gradient(circle,#0003,#000a)}#open svg[role]{width:min(66vw,96vh,760px);overflow:visible;fill:#0000;stroke:#fff;stroke-width:5;stroke-linejoin:round}#open{transition:opacity .45s}#open svg[role]{transition:transform .45s ease-in}#open.off{opacity:0;pointer-events:none}#open.off svg[role]{transform:scale(1.12)}#open .go{position:absolute;left:0;right:0;margin:0;display:flex;gap:12px;align-items:center;justify-content:center;top:calc(50% + min(14vw,20vh,160px));font-size:16px;color:#fff}#open .go svg{width:30px;height:46px;fill:none;stroke:#fff;stroke-width:2;stroke-linecap:round;stroke-linejoin:round;animation:slide 1.6s ease-in-out infinite}#open .go.no{animation:no .3s}@keyframes slide{0%{transform:translateY(7px);opacity:0}35%,65%{opacity:1}100%{transform:translateY(-7px);opacity:0}}@keyframes no{25%{transform:translateX(-7px)}75%{transform:translateX(7px)}}@media (prefers-reduced-motion:reduce){#open .go *{animation:none}}
#open.back{pointer-events:none;background:radial-gradient(circle,#0002,#0007);animation:come .6s}#open.back.held{pointer-events:auto}#open.back #noob{pointer-events:auto}@keyframes come{from{opacity:0}}
#noob{position:absolute;bottom:calc(env(safe-area-inset-bottom) + 18px);left:50%;transform:translateX(-50%);font:inherit;font-size:13px;color:#fff;background:none;border:1.5px solid #fff;border-radius:99px;padding:9px 22px;min-height:40px;cursor:pointer}#noob:focus-visible,#guide button:focus-visible{outline:2px solid #fff;outline-offset:3px}
#guide{width:min(88vw,430px);text-align:center;color:#fff;background:#000c;border:1px solid #fff5;border-radius:6px;padding:26px 24px 20px;box-sizing:border-box;cursor:default}#guide h2{font-size:26px;line-height:1.1;margin:0 0 18px}#guide .k{min-height:112px;display:flex;gap:8px;align-items:center;justify-content:center}#guide b{min-width:44px;height:44px;box-sizing:border-box;padding:0 12px;line-height:42px;border:1px solid #fff;border-radius:5px;font-size:17px;font-weight:500}#guide .t{font-size:16px;line-height:1.45;min-height:70px;margin:16px 0 14px;position:static;opacity:1}#guide .n{display:flex;justify-content:space-between;align-items:center}#guide button{font:inherit;font-size:14px;color:#fff;background:none;border:1.5px solid #fff;border-radius:99px;padding:10px 18px;min-width:88px;cursor:pointer}#guide button.q{border-color:#0000;opacity:.8}.hand{width:220px;fill:none;stroke:#fff8;stroke-width:2}.hand circle{fill:#fff;stroke:none}.hand .go{stroke:#fff;stroke-width:3}`;function jp({wake:i,reset:t,set:e,busy:n}){let s=new URLSearchParams(location.search),r={open:!0,start:()=>{},noob:()=>{}};if(s.has("go"))return r.open=!1,r;let a=document.createElement("style");a.textContent=I2,document.head.append(a);let o=document.createElement("div");o.id="open",document.body.append(o);let c=0,h=!1,f=performance.now();document.getElementById("help").hidden=!0;let u=document.getElementById("bar");u&&(u.style.visibility="hidden");let l=-1,d=0,v=()=>{l=-1,o.innerHTML=P2()+`<p class="go"><svg viewBox="0 0 22 34" role="img" aria-label="${Jn?"Slide up to go":"Up arrow or W to go forward"}"><path d="M11 32V3M3 11l8-8 8 8"/></svg></p><button id="noob">Noob</button>`,o.querySelector("button").onclick=w=>{w.stopPropagation(),r.noob()}},x=()=>{h=!1,f=performance.now(),o.classList.add("off"),clearTimeout(c),c=setTimeout(()=>o.remove(),500),u&&(u.style.visibility="")};r.start=()=>{r.open&&(r.open=!1,x(),cancelAnimationFrame(d),i(),e.pause=!1,removeEventListener("keydown",b,!0),m.mode!=="ground"&&t())};let p=()=>{if(!r.open)return;r.start();let w=I=>dispatchEvent(new KeyboardEvent(I,{code:"KeyW",key:"w"}));w("keydown"),setTimeout(()=>w("keyup"),450)},g=()=>{let w=o.querySelector(".go");w&&(w.classList.remove("no"),w.offsetWidth,w.classList.add("no"))},T=w=>{l=w;let[I,P,F,O,U]=Uo[w];o.innerHTML=`<div id="guide"><h2>${I}</h2><div class="k">${Jn?O:P}</div><p class="t">${Jn?U:F}</p><div class="n"><button class="q">${w?"Back":"Close"}</button><span>${w+1} / ${Uo.length}</span><button>${w<Uo.length-1?"Next":"Skate"}</button></div></div>`;let[X,B]=o.querySelectorAll("button");X.onclick=st=>{st.stopPropagation(),w?T(w-1):v()},B.onclick=st=>{st.stopPropagation(),w<Uo.length-1?T(w+1):p()},B.focus({preventScroll:!0})};r.noob=()=>{i(),h&&(h=!1,r.open=!0,e.pause=!1,o.className="",addEventListener("keydown",b,!0),C()),T(0)};let b=w=>{if(w.metaKey||w.ctrlKey||w.altKey||/^(Tab|Shift|Meta|Control|Alt)/.test(w.key))return;let I=document.activeElement,P=w.key==="Enter"||w.code==="Space";if(l<0&&I?.id==="noob"&&P){w.stopImmediatePropagation();return}if(l<0&&w.code==="KeyW"){r.start();return}if(w.preventDefault(),w.stopImmediatePropagation(),!w.repeat){if(l<0){w.key==="ArrowUp"?p():g();return}w.key==="Escape"?v():w.key==="ArrowLeft"||w.key==="Backspace"?l?T(l-1):v():P&&I?.closest("#guide")?I.click():l<Uo.length-1?T(l+1):p()}};addEventListener("keydown",b,!0);let y=-1;o.addEventListener("pointerdown",w=>{y=l<0&&!w.target.closest("button")?w.clientY:-1}),o.addEventListener("pointermove",w=>{!h&&y>=0&&y-w.clientY>18&&(y=-1,p())}),o.style.touchAction="none",o.addEventListener("click",()=>{h?(e.pause=!1,x()):l<0&&p()});let C=()=>{d=requestAnimationFrame(C);for(let w of navigator.getGamepads?.()||[])if(w&&l<0&&w.buttons.some(I=>I.pressed)){p();return}};C(),v();let S=new Set,A=()=>{h=!0,clearTimeout(c),v(),o.className=e.pause?"back held":"back",document.body.append(o),u&&(u.style.visibility="hidden"),document.getElementById("help").hidden=!0},L=/^(Key[WASDQER]|Arrow.*|Space|Enter)$/;addEventListener("keydown",w=>{if(S.add(w.code),f=performance.now(),!(!h||w.metaKey||w.ctrlKey||w.altKey||w.target?.id==="noob"&&/^(Space|Enter)$/.test(w.code))){if(e.pause){if(!L.test(w.code))return;e.pause=!1}x()}},!0),addEventListener("keyup",w=>{S.delete(w.code),f=performance.now()},!0),addEventListener("blur",()=>S.clear());let M=0;addEventListener("pointerdown",w=>{M++,f=performance.now(),h&&!e.pause&&!w.target.closest?.("#noob")&&x()},!0);for(let w of["pointerup","pointercancel"])addEventListener(w,()=>{M=Math.max(0,M-1),f=performance.now()},!0);let _=()=>{if(r.open){f=performance.now();return}if(h&&!e.pause&&o.classList.contains("held")){x();return}let w=[...navigator.getGamepads?.()||[]].some(I=>I&&(I.buttons.some(P=>P.pressed)||I.axes.some(P=>Math.abs(P)>.3)));if(document.hidden||S.size||M||w||n?.()||!e.pause&&m.mode!=="ground"){f=performance.now(),h&&(n?.()||w&&!e.pause)&&x();return}if(h){e.pause!==o.classList.contains("held")&&(e.pause?o.classList.add("held"):x());return}(e.pause||performance.now()-f>3e3)&&A()};return setInterval(_,100),addEventListener("keydown",_),r}var tm={0:"ehhhhhe",1:"464444e",2:"eh8421v",3:"v848ghe",4:"8ca9v88",5:"v1fgghe",6:"c21fhhe",7:"vg84222",8:"ehhehhe",9:"ehhug86",A:"ehhvhhh",B:"fhhfhhf",C:"eh111he",D:"79hhh97",E:"v11f11v",F:"v11f111",G:"eh1thhu",J:"s888896",L:"111111v",M:"hrllhhh",N:"hhjlphh",O:"ehhhhhe",P:"fhhf111",R:"fhhf59h",S:"u11eggf",T:"v444444",U:"hhhhhhe",V:"hhhhha4",Y:"hhha444",":":"0440440",".":"0000066","/":"0g84210"," ":"0000000"},L2="JAN FEB MAR APR MAY JUN JUL AUG SEP OCT NOV DEC".split(" "),Vu=i=>String(Math.floor(i)).padStart(2,"0");function em({set:i,start:t}){let e=document.createElement("canvas"),n=Jn?300:400,s=n*3/4,r=3,a=e.getContext("2d");e.width=n*r,e.height=s*r,e.id="osd",e.setAttribute("aria-hidden","true");let o=document.createElement("style");o.textContent="#osd{position:absolute;inset:0;margin:auto;width:min(100vw,133.333vh);height:auto;aspect-ratio:4/3;pointer-events:none;opacity:.92}#osd[hidden]{display:none}#cam{position:fixed;right:10px;bottom:10px;z-index:10;width:40px;height:32px;padding:0;display:grid;place-items:center;background:none;border:0;color:#fff;opacity:.45;cursor:pointer;transition:opacity .2s}#cam:hover,#cam:focus-visible,#cam[aria-pressed=true]{opacity:1}#cam:focus-visible{outline:2px solid #fff;outline-offset:1px;border-radius:6px}#cam svg{width:26px;height:18px;fill:none;stroke:currentColor;stroke-width:1.6;stroke-linejoin:round}body.phone #cam{bottom:auto;top:calc(env(safe-area-inset-top) + 48px);width:44px;height:44px}@media (orientation:landscape){body.phone #cam{right:auto;left:calc(env(safe-area-inset-left) + 6px);top:6px}}#cam circle{stroke:none;fill:currentColor}#cam[aria-pressed=true] circle{fill:#ff3b30}",document.head.append(o),document.getElementById("c").after(e);let c=(y,C,S,A=!1)=>{A&&(C-=y.length*6-1);for(let L of y){let M=tm[L]||tm[" "];for(let _=0;_<7;_++){let w=parseInt(M[_],32);for(let I=0;I<5;I++)w>>I&1&&a.rect((C+I)*r,(S+_)*r,r,r)}C+=6}},h=(y,C="#fff")=>{for(let[S,A]of[[r*.9,"#000b"],[0,C]])a.save(),a.translate(S,S),a.beginPath(),y(),a.fillStyle=A,a.fill(),a.restore()},f=!1,u=0,l=performance.now(),d="",v=n*.13,x=s*.1,p=()=>{let y=performance.now(),C=(y-l)/1e3;l=y;let S=i.pause||t.open;if(!f)return;!S&&!document.hidden&&C<2&&(u+=C);let A=i.hour==="night",L=(A?22*60+14:15*60+52)+Math.floor(u/60),M=new Date,_=Math.floor(L/60)%24,w=`${_<12?"AM":"PM"} ${String(_%12||12).padStart(2," ")}:${Vu(L%60)}`,I=`${L2[M.getMonth()]} ${String(M.getDate()).padStart(2," ")} ${M.getFullYear()}`,P=`${Math.floor(u/3600)}:${Vu(u/60%60)}:${Vu(u%60)}`,F=S||y%1200<750,O=Math.max(1,4-Math.floor(u/600)),U=[w,I,P,F,S,O].join();U!==d&&(d=U,a.clearRect(0,0,e.width,e.height),S?h(()=>{a.rect((v+1)*r,x*r,2*r,7*r),a.rect((v+5)*r,x*r,2*r,7*r),c("PAUSE",v+12,x)}):(F&&h(()=>a.arc((v+4)*r,(x+3.5)*r,3.4*r,0,7),"#ff2a20"),h(()=>c("REC",v+12,x))),h(()=>{c(P,n-v,x,!0),c("SP",n-v-22,x+12,!0);let X=n-v-17,B=x+12;a.rect(X*r,B*r,15*r,r),a.rect(X*r,(B+6)*r,15*r,r),a.rect(X*r,(B+1)*r,r,5*r),a.rect((X+14)*r,(B+1)*r,r,5*r),a.rect((X+15)*r,(B+2)*r,r,3*r);for(let At=0;At<O;At++)a.rect((X+2+At*3)*r,(B+2)*r,2*r,3*r);c(w,v,s-x-19),c(I,v,s-x-7);let st=n*.27,ct=s*.27,gt=9;for(let[At,Ft]of[[-1,-1],[1,-1],[-1,1],[1,1]]){let tt=n/2+At*(n/2-st),K=s/2+Ft*(s/2-ct);a.rect(Math.min(tt,tt-At*gt)*r,K*r,gt*r,r*.8),a.rect(tt*r,Math.min(K,K-Ft*gt)*r,r*.8,gt*r)}}))},g=document.createElement("button");g.id="cam",g.innerHTML='<svg viewBox="0 0 26 18" aria-hidden="true"><rect x="1" y="2" width="16" height="14" rx="3"/><path d="M17 8l7-4v10l-7-4"/><circle cx="6" cy="7" r="2.2"/></svg>',g.setAttribute("aria-label","Camera mode"),g.title="Camera mode (O)";let T=(y=!f)=>{f=y,e.hidden=!f,d="",g.setAttribute("aria-pressed",String(f));try{localStorage.setItem("trash.camera",f?"1":"")}catch{}f&&(document.getElementById("help").hidden=!0),p()};g.onclick=()=>{T(),g.blur()},document.body.append(g),addEventListener("keydown",y=>{y.key.toLowerCase()==="o"&&!y.repeat&&!y.metaKey&&!y.ctrlKey&&!t.open&&T()}),setInterval(p,120);let b="";try{b=localStorage.getItem("trash.camera")||""}catch{}return T(!!b),{turn:T,get on(){return f},get tape(){return u}}}var Ws=new URLSearchParams(location.search),zc=Ws.has("test"),Yt={src:.34,wet:.62,fog:1,decay:1.45,burn:1,dirt:1.35,plants:1,blur:1,ca:.055,drops:.35,trip:zc?0:1,sides:zc?0:1,noise:1.15,expo:1,hour:"afternoon",sky:"wet",lamp:1,rigid:0,circle:.565,angle:68,tape:1,look:0,mirror:.5,shot:"follow",slow:1,pause:!1};for(let[i,t]of Ws)i in Yt&&(Yt[i]=isNaN(+t)?t:+t);var D2=1440,nm=720,im=540,om=new URL(import.meta.url).search,Wr=async i=>{let t=await fetch(i+om);if(!t.ok)throw Error(i+" is missing ("+t.status+")");return t.arrayBuffer()},sm=()=>new Promise(i=>setTimeout(i,0));async function U2(){let i=document.getElementById("say"),t=Q=>{window.stage=Q},e=document.getElementById("c");t("graphics");let n=new Pa({canvas:e,antialias:!1,alpha:!1,depth:!1,stencil:!1,powerPreference:"high-performance"}),s=n.getContext();e.addEventListener("webglcontextlost",Q=>{Q.preventDefault(),window.stopped?.("the phone took the graphics away")}),n.outputColorSpace=ls,n.toneMapping=gi,n.setPixelRatio(1),n.setSize(nm,im,!1),n.autoClear=!0,n.info.autoReset=!1,t("files");let[r,a,o,c,h,f,u,l]=await Promise.all([Wr("street-lite.bin"),Wr("skater-lite.bin"),Wr("board.bin"),Wr("clothes-lite.bin"),Wr("hands-lite.bin"),Wr("face-lite.bin"),rm("skin.webp"),rm("sun-winter.png","none")]);t("street");let d=new br,v=new yr,x=new Ee(new se().setAttribute("position",new ce([-1,-1,0,3,-1,0,-1,3,0],3)));x.frustumCulled=!1,d.add(x);let p=(Q,_t,Pt={},Jt={})=>new Ba({glslVersion:va,vertexShader:"precision highp float;"+Q,fragmentShader:_t,uniforms:Pt,...Jt}),g=(Q,_t)=>p(md,Q,_t,{depthTest:!1,depthWrite:!1}),T=(Q,_t,Pt=0)=>{x.material=Q,n.setRenderTarget(_t,Pt),n.render(d,v)},b=(Q,_t,Pt={})=>new Ln(Q,_t,{depthBuffer:!1,type:In,format:gn,colorSpace:ii,minFilter:qe,magFilter:qe,generateMipmaps:!1,...Pt}),y={generateMipmaps:!0,minFilter:pi},C=new ba(512,512,16,{depthBuffer:!1});Object.assign(C.texture,{type:In,format:gn,minFilter:qe,magFilter:qe,wrapS:as,wrapT:as,generateMipmaps:!1,anisotropy:4});for(let Q=0;Q<16;Q++){Q===15&&(C.texture.generateMipmaps=!0,C.texture.minFilter=pi);let _t=g(xd(Q),{});T(_t,C,Q),_t.dispose(),Q%4===3&&await sm()}n.setRenderTarget(null);{let Q=n.properties.get(C.texture);s.activeTexture(s.TEXTURE0),s.bindTexture(s.TEXTURE_2D_ARRAY,Q.__webglTexture),s.generateMipmap(s.TEXTURE_2D_ARRAY),s.texParameteri(s.TEXTURE_2D_ARRAY,s.TEXTURE_MIN_FILTER,s.LINEAR_MIPMAP_LINEAR);let _t=s.getExtension("EXT_texture_filter_anisotropic");_t&&s.texParameterf(s.TEXTURE_2D_ARRAY,_t.TEXTURE_MAX_ANISOTROPY_EXT,4),s.bindTexture(s.TEXTURE_2D_ARRAY,null),n.state.reset()}let S=b(256,128,{...y,wrapS:as}),A=b(1024,512,{wrapS:as}),L=b(6,1),M=(Q,_t={})=>{let Pt=new vn(Q);return Object.assign(Pt,{flipY:!1,colorSpace:ii,generateMipmaps:!1,minFilter:qe,needsUpdate:!0,..._t}),Pt},_=M(l),w=M(u,{...y,anisotropy:4,flipY:!0}),I=(()=>{let Q=document.createElement("canvas");return Q.width=Q.height=1024,Q.getContext("2d").drawImage(Sp(),0,0,1024,1024),M(Q,y)})(),P=Zd(new Uint8Array(r)),F=new DataView(P.buffer,P.byteOffset),O=F.getUint32(0,!0),U=JSON.parse(new TextDecoder().decode(P.subarray(4,4+O))),X=P.byteOffset+4+O,B=P.buffer,[st,ct,gt,At]=U.vol,Ft=new uo(new Uint8Array(B,X+st,ct*gt*At*4),ct,gt,At);Object.assign(Ft,{format:gn,type:In,minFilter:qe,magFilter:qe,unpackAlignment:1,needsUpdate:!0});let tt=new Ln(512,512,{depthBuffer:!0,minFilter:fn,magFilter:fn});tt.depthTexture=new _r(512,512,Oi),tt.depthTexture.compareFunction=Xa,tt.depthTexture.minFilter=tt.depthTexture.magFilter=qe;let K=Q=>({value:Q}),dt=new N,it={cam:K(new N),S:K(dt),SUN:K(new N),amb:K(Array.from({length:6},()=>new N)),night:K(0),snow:K(0),mood:K(0),fogk:K(1),cl:K(0),key:K(new Me),area:K(new Me(...U.area)),shade:K(_),env:K(S.texture),near:K(tt.depthTexture),mn:K(new re),vol:K(Ft),tiles:K(C.texture),time:K(0),f:K(400),wet:K(0),ru:K(new Me)},Mt=(Q,_t,Pt={},Jt={})=>p(Q,_t,{...it,...Pt},{side:Hn,...Jt}),Ot="",Nt=Ka.afternoon,ue=g(yd,{S:it.S,night:it.night,mood:it.mood,res:K(new Ct),street:K(0)}),Zt=g(_d,{env:it.env}),pt=()=>{let Q=Yt.hour+Yt.sky;if(Q===Ot)return;Ot=Q;let _t=Vi[Yt.sky]||Vi.wet;Nt=Kd(Yt.hour,Yt.sky),dt.copy(Nt.sun),it.SUN.value.set(Nt.light[0],Nt.light[1],Nt.light[2]),it.night.value=Nt.light[3],it.snow.value=_t.snow,it.mood.value=_t.mood,z.visible=!!_t.snow;for(let[Jt,pe]of[[S,1],[A,0]])ue.uniforms.res.value.set(Jt.width,Jt.height),ue.uniforms.street.value=pe,T(ue,Jt);T(Zt,L);let Pt=new Uint8Array(24);n.readRenderTargetPixels(L,0,0,6,1,Pt),it.amb.value.forEach((Jt,pe)=>Jt.set((Pt[pe*4]/255)**2*4,(Pt[pe*4+1]/255)**2*4,(Pt[pe*4+2]/255)**2*4)),n.setRenderTarget(null)},V=new br;V.matrixWorldAutoUpdate=!0;let Ve=Mt($a,jh),jt=Mt($a,Md),ee=Mt($a,wd),Bt=Mt(Sd,Td,{names:K(I)}),fe=[Ve,jt,ee,Bt],zt=new Map;for(let Q of U.cells){let _t=Q.m===3?24:16,Pt=Q.n,Jt=new DataView(B,X+Q.at,Pt*_t),pe=new Int16Array(Pt*4),Vt=new Int8Array(Pt*4),Qt=new Uint8Array(Pt*4),me=new Uint8Array(Pt*4),We=Q.m===3?new Uint16Array(Pt*4):null;for(let Be=0;Be<Pt;Be++){let jn=Be*_t;for(let Ze=0;Ze<3;Ze++)pe[Be*4+Ze]=Jt.getInt16(jn+Ze*2,!0),Vt[Be*4+Ze]=Jt.getInt8(jn+8+Ze);for(let Ze=0;Ze<4;Ze++)Qt[Be*4+Ze]=Jt.getUint8(jn+12+Ze);if(me[Be*4]=Jt.getUint8(jn+6),me[Be*4+1]=Jt.getUint8(jn+7),We)for(let Ze=0;Ze<3;Ze++)We[Be*4+Ze]=Jt.getUint16(jn+16+Ze*2,!0)}let Oe=new se,xe=(Be,jn,Ze)=>{let mm=new Dn(jn,4);Oe.setAttribute(Be,new An(mm,Ze,0,!0))};xe("position",pe,3),xe("normal",Vt,3),xe("color",Qt,4),xe("kind",me,2),We&&xe("rp",We,3),Oe.setIndex(new kt(Q.b?new Uint32Array(B.slice(X+Q.ix,X+Q.ix+Q.i*4)):new Uint16Array(B.slice(X+Q.ix,X+Q.ix+Q.i*2)),1)),Oe.boundingSphere=new vi(new N,Math.hypot(...[0,1,2].map(Be=>(Q.hi[Be]-Q.lo[Be])/2))/Q.s);let cn=new Ee(Oe,fe[Q.m]);cn.position.fromArray(Q.o),cn.scale.setScalar(Q.s),cn.updateMatrixWorld(),cn.matrixAutoUpdate=!1,V.add(cn);let _s=zt.get(Q.key);_s||zt.set(Q.key,_s={box:new si(new N(...Q.lo),new N(...Q.hi)),m:[null,null]}),_s.m[Q.lod]=cn}await sm();let D=Q=>{for(let _t of zt.values()){let Pt=_t.box.distanceToPoint(R.position)<Q,Jt=Pt?_t.m[0]:_t.m[1];for(let pe of _t.m)pe&&(pe.visible=pe===Jt,pe.renderOrder=2+Math.min(40,Math.floor(_t.box.distanceToPoint(R.position)/6)))}};{let Q=p(bd.replace("uniform mat4 modelMatrix","in mat4 instanceMatrix; uniform mat4 modelMatrix"),jh,it,{side:Hn});U.trees.forEach(([_t,Pt,Jt,pe],Vt)=>{let Qt=new se,me=new Dn(new Float32Array(B,X+_t,Pt*6),6);Qt.setAttribute("position",new An(me,3,0)),Qt.setAttribute("normal",new An(me,3,3)),Qt.setIndex(new kt(new Uint16Array(B,X+Jt,pe),1));let We=U.place.filter(xe=>xe[0]===Vt),Oe=new La(Qt,Q,We.length);We.forEach((xe,cn)=>Oe.setMatrixAt(cn,new re().compose(new N(xe[1],xe[2],xe[3]),new we().setFromEuler(new Tn(0,xe[4],0)),new N(xe[5],xe[6],xe[7])))),Oe.frustumCulled=!1,V.add(Oe)})}let E=new mo(new se().setAttribute("position",new kt(new Float32Array(B,X+U.pts[0],U.pts[1]*3),3)),Mt(Ud,Nd));E.frustumCulled=!1,V.add(E);let Z=Mt(nu,Ld,{leaf:K(M(Pp(512),{...y,premultiplyAlpha:!1}))}),rt=Ip(.42).map(Q=>{let _t=new Ee(Q,Z);return Q.computeBoundingSphere(),V.add(_t),_t});{let Q=new Ee(_u().glass,Mt(nu.replace("*.02","*0."),Dd));Q.geometry.computeBoundingSphere(),V.add(Q)}let z=(()=>{let Q=new Float32Array(7200),_t=5;for(let Jt=0;Jt<Q.length;Jt++)Q[Jt]=(_t=_t*16807%2147483647)/2147483647;let Pt=new mo(new se().setAttribute("position",new kt(Q,3)),Mt(zd,Fd,{},{transparent:!0,depthWrite:!1,blending:Va,blendSrc:ao,blendDst:co,blendSrcAlpha:Ga,blendDstAlpha:Ha}));return Pt.frustumCulled=!1,Pt.renderOrder=5,V.add(Pt),Pt})(),k=b(8,8,{...y,depthBuffer:!0}),et=b(8,8,{...y,depthBuffer:!0,samples:Ws.has("msaa")?+Ws.get("msaa"):4}),j=Array.from({length:8},()=>new Me),ot={mir:K(k.texture),mv:K(new re),mh:K(0),balls:K(j)},Et=ap(),at=[Et.pave,Et.tar].map((Q,_t)=>{let Pt=new Ee(Q,Mt(Ad,Ed,{...ot,tar:K(_t)}));return Pt.frustumCulled=!1,V.add(Pt),Pt}),ft=new wc;{let Q=new Ee(ft.g,Mt(Rd,Cd,{},{transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2,blending:Va,blendSrc:Vh,blendDst:kh,blendSrcAlpha:Ga,blendDstAlpha:Ha}));Q.frustumCulled=!1,V.add(Q),at.push(Q)}let Rt=new Ee(new Us(390,32,16),Mt(iu,Od,{dome:K(A.texture)},{depthWrite:!1}));Rt.renderOrder=99;let yt=new Ee(new se,Mt(iu,Bd));yt.renderOrder=-9,yt.frustumCulled=!1,yt.matrixAutoUpdate=!1,yt.visible=!1,V.add(yt);let wt="",$t=Q=>{yt.matrix.copy(Q.matrixWorld),yt.matrixWorld.copy(Q.matrixWorld)};Rt.frustumCulled=!1,V.add(Rt),Lp();let Ht=Q=>{if(Q.attributes.kind)return Q;let _t=Q.attributes.position.count,Pt=Q.attributes.vc.array,Jt=new Uint8Array(_t*4),pe=new Uint8Array(_t*4);for(let Vt=0;Vt<_t;Vt++){let Qt=wp(13,Pt[Vt*2],0,0);for(let me=0;me<3;me++)Jt[Vt*4+me]=Math.sqrt(Qt[me+1])*255;Jt[Vt*4+3]=255,pe[Vt*4]=Qt[0],pe[Vt*4+1]=Qt[4]*255}return Q.setAttribute("color",new kt(Jt,4,!0)),Q.setAttribute("kind",new kt(pe,4,!0)),Q},le=new vc((Q,_t)=>{let Pt=new Ee(Ht(Q),Ve);return(_t||V).add(Pt),Pt},V),H=new _c;H.big=1.45;{let Q=new Ee(Ht(H.g),Ve);Q.frustumCulled=!1,V.add(Q)}t("skater");let vt=new Uint32Array(a,0,2)[0],Y=new Uint32Array(a,0,2)[1],nt=new Rc(new Float32Array(a,8,63)),ht=new se,lt=40;{let Q=(Qt,me,We,Oe,xe,cn)=>ht.setAttribute(Qt,new An(new Dn(me,xe),Oe,We,cn)),_t=a.slice(260,260+vt*lt),Pt=new Int16Array(_t),Jt=new Int8Array(_t),pe=new Uint8Array(_t);Q("position",Pt,0,3,20,!0),Q("rp",Pt,8,3,20,!0),Q("normal",Jt,24,3,40,!0),Q("bi",pe,32,4,40,!1),Q("wt",pe,36,4,40,!0);let Vt=new Uint8Array(vt*4);for(let Qt=0;Qt<vt;Qt++)Vt[Qt*4]=pe[Qt*lt+27],Vt[Qt*4+1]=pe[Qt*lt+31];ht.setAttribute("vc",new An(new Dn(Vt,4),2,0,!0)),ht.setIndex(new kt(new Uint16Array(a.slice(260+vt*lt,260+vt*lt+Y*2)),1))}let Ut=K(0),ae={rows:K(nt.rows)},oe=new Ee(ht,Mt(tu,Pd,{...ae,skin:K(w),coat:Ut})),Kt=new Cc(c,!0),ze=new Ee(Kt.geo,oe.material),on=new Pc(h,!0),Bn=new Ee(on.geo,oe.material),Ji=new Ic(f,!0),Qe=new Ee(Ji.geo,oe.material);Bn.frustumCulled=Qe.frustumCulled=!1,oe.frustumCulled=ze.frustumCulled=!1,V.add(oe,ze,Bn,Qe);let qr=Mt(tu,su,ae),No=Mt(eu,su),Ei=new Ke,kn=new Ke,qs=new Ke,Ri=new Ke;V.add(kn),kn.add(Ri),Ri.add(qs),Ri.position.y=-.075;let Xs=jd(o,!0),Xr=Mt(eu,Id),Yr=[],zo=(Q,_t)=>{let Pt=new Ee(Q,Xr);return Pt.frustumCulled=!1,_t.add(Pt),Yr.push(Pt),Pt};zo(Xs.deck,qs);let Fc=Xs.at.map(Q=>{let _t=zo(Xs.wheel,Ri);return _t.position.set(Q[0],Q[1],Q[2]),_t}),R=new un(100,1,.04,900),G=new un(100,1,.04,900),$=new po(-2.6,2.6,2.6,-2.6,.5,60),J=new br,W={have:!1},ut=kp({set:Yt,live:W,body:nt,rig:Ei,boardG:kn,deckG:qs,wheels:Fc,cam:R,dome:Rt,things:le,bits:H,snow:ft}),{F:Tt,shots:Lt,drop:It,bump:Wt,thumb:qt,n1:Dt,sm:he,reset:be,step:Ae,aim:je}=ut,ne=()=>K(new Me),bt={cam:it.cam,night:it.night,time:it.time,scn:K(et.texture),lens:ne(),fx:ne(),th:ne(),thc:ne(),g0:ne(),g1:ne(),g2:ne(),g3:ne(),sa:ne(),res:K(new Ct(nm,im)),tanS:K(new Ct),inv:K(new re),prev:K(new re),expo:K(1),noise:K(1),mode:K(1)},Qn=g(kd,bt),de=()=>{let Q=Yt.circle,_t=Yt.angle*Math.PI/180,Pt=-.006,Jt=.004;bt.lens.value.set(Q,_t,Pt,Jt);let pe=Math.tan(_t),Vt=(.5+Math.abs(Pt))/Q,Qt=(.375+.75*Math.abs(Jt))/Q,me=pe*Math.min(1,Vt)*1.03,We=Math.min(1,Qt)*_t,Oe=Math.max(Math.tan(We),pe*Math.min(1,Qt))*1.03;bt.tanS.value.set(me,Oe);{let Be=[me,Oe,Q,_t].join();if(Be!==wt){wt=Be;let jn=Dp(me,Oe,Q,_t);yt.geometry.dispose(),yt.geometry=jn.g,yt.visible=jn.share>0&&!Ws.has("noveil")}}let xe=Q*D2/_t,cn=Math.round(2*me*xe*Yt.src),_s=Math.round(2*Oe*xe*Yt.src);it.f.value=xe*Yt.src,(et.width!==cn||et.height!==_s)&&(et.setSize(cn,_s),k.setSize(Math.max(64,Math.round(cn*Yt.mirror)),Math.max(48,Math.round(_s*Yt.mirror))));for(let Be of[R,G])Be.near=It.on?.014:.04,Be.fov=2*Math.atan(Oe)*180/Math.PI,Be.aspect=me/Oe,Be.updateProjectionMatrix()},Rn=()=>{let Q=Ei.position,_t=dt.clone();if(it.night.value>.5){let Qt=Math.min(15,Math.max(-3,Math.round((2-Q.z)/18))),me=new N(-2.02,8.1,2-18*Qt);it.key.value.set(me.x,me.y,me.z,1-Math.min(1,Math.max(0,(Math.abs(Q.z-me.z)-7.6)/1.2))),_t.copy(me).sub(new N(Q.x,.4,Q.z)).normalize()}let Pt=new N(Q.x,.9,Q.z);$.position.copy(Pt).addScaledVector(_t,30),$.up.set(0,1,0),$.lookAt(Pt),$.updateMatrixWorld(!0),it.mn.value.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse.copy($.matrixWorld).invert());let Jt=kn.parent,pe=oe.material,Vt=it.near.value;it.near.value=null,J.add(kn,oe,ze,Bn,Qe),oe.material=ze.material=Bn.material=Qe.material=qr;for(let Qt of Yr)Qt.material=No;n.setRenderTarget(tt),n.render(J,$),oe.material=ze.material=Bn.material=Qe.material=pe;for(let Qt of Yr)Qt.material=Xr;Jt.add(kn,oe,ze,Bn,Qe),it.near.value=Vt},hi=new re,tn=new re,xs=0,ve=(Q=1/60)=>{xs++,Kt.update(nt,Q,m.take),nt.hands(),on.update(nt.shape,Q,m.take),Ji.update(nt.X[4],nt.R[4],R.position,!!nt.doll,Q,m.take),n.info.reset(),pt(),de(),je(),Ei.updateMatrixWorld(!0);let _t=it.night.value;it.wet.value=Yt.wet,Ut.value=ft.coat,it.ru.value.set(Yt.decay,Yt.burn,Yt.dirt,Yt.plants);{let Vt=R.matrixWorld.elements;H.face(R.position,new N(Vt[0],Vt[1],Vt[2]),new N(Vt[4],Vt[5],Vt[6]),Yt.sky==="snow"?0:Yt.burn*.8,m.t)}it.fogk.value=Yt.fog*Nt.fog,it.cl.value=Yt.lamp*1.5,it.cam.value.copy(R.position),it.time.value=m.t%1e3;{let Vt=Ja[Qa[Yt.look]][Yt.hour]||Ja[Qa[0]].afternoon;[bt.g0,bt.g1,bt.g2,bt.g3].forEach((xe,cn)=>xe.value.fromArray(Vt,cn*4));let Qt=dt.clone().transformDirection(R.matrixWorldInverse.copy(R.matrixWorld).invert()),me=Math.acos(Math.max(-1,Math.min(1,-Qt.z))),We=bt.lens.value,Oe=me/We.y*We.x/Math.max(1e-4,Math.hypot(Qt.x,Qt.y));bt.sa.value.set(.5+We.z+Qt.x*Oe,.5+We.w-Qt.y*Oe*4/3,me<We.y*1.02&&_t<.5&&it.mood.value!==1?1:0,0)}bt.expo.value=Yt.expo*Nt.expo*(1+Dt(m.t*.5)*.03),bt.noise.value=Yt.noise*Nt.noise*(1+(It.on||Wt.t<1?Tt.kick*2.5:0)),bt.mode.value=Yt.tape;for(let Vt=0;Vt<8;Vt++)j[Vt].copy(nt.balls[Vt]);bt.inv.value.copy(R.matrixWorld);let Pt=new re().set(1/bt.tanS.value.x,0,0,0,0,1/bt.tanS.value.y,0,0,0,0,1,0,0,0,-1,0);hi.multiplyMatrices(Pt,R.matrixWorld.clone().invert());let Jt=!W.have;Jt&&(tn.copy(hi),W.have=!0),bt.prev.value.copy(tn),tn.copy(hi),bt.fx.value.set(Yt.blur*Math.min(1.4,1/60/Math.max(Q,.004))*.8,Yt.ca,Yt.wet?Yt.drops:0,0);{let Vt=qt.t,Qt=he(0,.28,Vt)*(1-he(1.35,1.75,Vt)),me=Math.sin(Vt*9)*.02+Math.sin(Vt*23)*.006;bt.th.value.set(qt.s*(.5-.3*Qt+me),.44-.2*Qt+me*.6,Qt,Vt<1.5?he(.2,.6,Vt):Math.max(0,1-(Vt-1.5)/5)),_t>.5?bt.thc.value.set(.06,.031,.02,qt.s):bt.thc.value.set(.175,.092,.072,qt.s)}Rn();let pe=Math.min(0,Xt(Ei.position.x,Ei.position.z));if(ot.mh.value+=(pe-ot.mh.value)*(Jt?1:Math.min(1,Q*14)),Yt.wet>.05){let Vt=R.matrixWorld.elements,Qt=new N(-Vt[8],-Vt[9],-Vt[10]);G.position.set(R.position.x,2*ot.mh.value-R.position.y,R.position.z),G.up.set(Vt[4],-Vt[5],Vt[6]),G.lookAt(G.position.x+Qt.x,G.position.y-Qt.y,G.position.z+Qt.z),G.updateMatrixWorld(!0),G.matrixWorldInverse.copy(G.matrixWorld).invert(),ot.mv.value.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),D(14);for(let xe of at)xe.visible=!1;for(let xe of rt)xe.visible=!1;let me=z.visible;z.visible=!1;let We=it.f.value;it.f.value*=Yt.mirror;let Oe=ot.mir.value;ot.mir.value=null,it.cam.value.copy(G.position),n.setRenderTarget(k),$t(G),n.render(V,G),it.cam.value.copy(R.position),ot.mir.value=Oe,it.f.value=We,z.visible=me;for(let xe of at)xe.visible=!0;for(let xe of rt)xe.visible=!0}D(42),n.setRenderTarget(et),R.updateMatrixWorld(!0),$t(R),n.render(V,R),T(Qn,null)};be(),de(),t("first picture"),ve();{let Q=s.getError();Q&&console.warn("gl error",Q)}let an=window.X={lite:!0,snow:ft,clothes:Kt,skM:oe,rig:Ei,bits:H,things:le,sun:dt,u:it,lu:bt,scene:V,ground:at,sound:Bu,wake:Gr,cue:$p,events:sn,...ut,set:Yt,S:m,F:Tt,R:n,cam:R,render:ve,input:xt,body:nt,boardG:kn,aim:Q=>{Lt.film=Q,Yt.shot="film"},fresh:()=>{W.have=!1},wait:async()=>{let Q=new Uint8Array(4);s.readPixels(0,0,1,1,s.RGBA,s.UNSIGNED_BYTE,Q)},size:()=>[et.width,et.height],count:()=>n.info.render.triangles,go(Q,_t){Yt.shot=Q,m.spot={x:Math.abs(_t+4)<30?-.7:.1,z:_t+5.5,h:0,v:4.4},m.t=3,m.coast=!0,be();let Pt=0;for(;m.z>_t&&Pt++<2e3;)Ae(1/120);W.have=!1,je(),ve();for(let Jt=0;Jt<2;Jt++)Ae(1/60),ve();m.coast=!1}},ui=[[.5,.5],[.42,.5],[.36,.5],[.31,.45],[.27,.4],[.23,.35],[.19,.3]],Fe=2,dn=[],wn=0,ys=-1,Zr=!1,am=0,$r={on:!zc&&!Ws.has("src")},Fo=Q=>{Fe=Math.max(0,Math.min(ui.length-1,Q)),[Yt.src,Yt.mirror]=ui[Fe],dn=[]};$r.on&&Fo(Ws.has("low")||window.wasKilled?6:2);let cm=Q=>{if(!$r.on||Q>250){dn=[];return}if(dn.push(Q),dn.length<50)return;let _t=dn.slice(8).sort((Jt,pe)=>Jt-pe)[21],Pt=Zr?33.4:16.7;dn=[],_t>Pt*1.15?(wn=0,Fe<ui.length-1?(ys=Fe,Fo(Fe+(_t>Pt*1.7?2:1))):!Zr&&_t>21&&(Zr=!0,ys=-1,Fo(3))):++wn>12&&Fe&&Fe-1!==ys?(wn=0,Fo(Fe-1)):wn>80&&(wn=0,ys=-1)};an.auto=$r;let{pn:lm,ms:hm,readPad:um,readKeys:fm,hasPad:dm,busy:pm}=Qp({set:Yt,live:W,game:ut,looks:Qa,sharp:()=>{$r.on=!1}});if(window.ready?.(),i.hidden=!0,zc){an.ready=!0;return}let Oo=performance.now(),Oc=16.7,Gu=m.take,Bc=0,kc=jp({set:Yt,wake:Gr,reset:be,busy:pm});an.start=kc,an.camera=em({set:Yt,start:kc});let Hu=Q=>{if(requestAnimationFrame(Hu),document.hidden||Zr&&(am^=1))return;cm(Q-Oo);let _t=Math.min(.05,(Q-Oo)/1e3);if(Oc+=(Q-Oo-Oc)*.05,Oo=Q,!Yt.pause){for(kc.open||(um(),Jn&&(dm()||fm(),Wp())),Bc+=_t*Yt.slow;Bc>=1/120;)Ae(1/120),Bc-=1/120;Gu!==m.take&&(W.have=!1,Gu=m.take),Bu()}ve(_t),lm.hidden||(hm.textContent=`light version, ${Oc.toFixed(1)} ms${$r.on?", auto step "+(Fe+1)+" of "+ui.length:""}${Zr?", steady 30":""}, ${et.width} x ${et.height}, ${Math.round(n.info.render.triangles/1e3)}k triangles, ${(m.v*3.6).toFixed(0)} km/h`)};requestAnimationFrame(Hu),an.ready=!0}function rm(i,t){return new Promise((e,n)=>{let s=new Image;s.onload=()=>e(s),s.onerror=()=>n(Error(i+" is missing")),s.src=i+om})}U2().catch(i=>{console.error(i),window.stopped?.(i.message||String(i))});export{Yt as set};
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)

three/examples/jsm/libs/fflate.module.js:
  (*!
  fflate - fast JavaScript compression/decompression
  <https://101arrowz.github.io/fflate>
  Licensed under MIT. https://github.com/101arrowz/fflate/blob/master/LICENSE
  version 0.8.2
  *)
*/
