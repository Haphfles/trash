var gm=Object.defineProperty;var vm=(i,t,e)=>t in i?gm(i,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):i[t]=e;var q=(i,t,e)=>vm(i,typeof t!="symbol"?t+"":t,e);var Bh="170";var xm=0,Wu=1,ym=2;var $f=1,_m=2,Ui=3,os=0,Sn=1,Hn=2,ss=0,lr=1,qu=2,Xu=3,Yu=4,Va=5,Rs=100,bm=101,Mm=102,wm=103,Sm=104,Ga=200,Ha=201,kh=202,Tm=203,ao=204,co=205,Am=206,Em=207,Vh=208,Rm=209,Cm=210,Pm=211,Im=212,Lm=213,Dm=214,_l=0,bl=1,Ml=2,dr=3,wl=4,Sl=5,Tl=6,Al=7,Kf=0,Um=1,Nm=2,gi=0,zm=1,Fm=2,Om=3,Bm=4,km=5,Vm=6,Gm=7;var Jf=300,pr=301,mr=302,El=303,Rl=304,Wa=306,as=1e3,Is=1001,Cl=1002,fn=1003,Hm=1004;var Bo=1005;var qe=1006,Vc=1007;var pi=1008;var In=1009,Qf=1010,jf=1011,lo=1012,Gh=1013,Oi=1014,mi=1015,xo=1016,Hh=1017,Wh=1018,gr=1020,td=35902,ed=1021,nd=1022,gn=1023,id=1024,sd=1025,hr=1026,vr=1027,qh=1028,Xh=1029,rd=1030,Yh=1031;var Zh=1033,ua=33776,fa=33777,da=33778,pa=33779,Pl=35840,Il=35841,Ll=35842,Dl=35843,Ul=36196,Nl=37492,zl=37496,Fl=37808,Ol=37809,Bl=37810,kl=37811,Vl=37812,Gl=37813,Hl=37814,Wl=37815,ql=37816,Xl=37817,Yl=37818,Zl=37819,$l=37820,Kl=37821,ma=36492,Jl=36494,Ql=36495,od=36283,jl=36284,th=36285,eh=36286;var ga=2300,nh=2301,Gc=2302,Zu=2400,$u=2401,Ku=2402;var Wm=3200,qm=3201;var Xm=0,Ym=1,ii="",Gn="srgb",ls="srgb-linear",qa="linear",Ce="srgb";var Ys=7680;var Ju=519,Zm=512,$m=513,Km=514,Xa=515,Jm=516,Qm=517,jm=518,t0=519,ih=35044,Xn=35048;var va="300 es",zi=2e3,xa=2001,cs=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},ln=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Hc=Math.PI/180,sh=180/Math.PI;function rs(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(ln[i&255]+ln[i>>8&255]+ln[i>>16&255]+ln[i>>24&255]+"-"+ln[t&255]+ln[t>>8&255]+"-"+ln[t>>16&15|64]+ln[t>>24&255]+"-"+ln[e&63|128]+ln[e>>8&255]+"-"+ln[e>>16&255]+ln[e>>24&255]+ln[n&255]+ln[n>>8&255]+ln[n>>16&255]+ln[n>>24&255]).toLowerCase()}function en(i,t,e){return Math.max(t,Math.min(e,i))}function e0(i,t){return(i%t+t)%t}function Wc(i,t,e){return(1-e)*i+e*t}function di(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Pe(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Ct=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(en(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},te=class i{constructor(t,e,n,s,r,a,o,c,h){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,c,h)}set(t,e,n,s,r,a,o,c,h){let f=this.elements;return f[0]=t,f[1]=s,f[2]=o,f[3]=e,f[4]=r,f[5]=c,f[6]=n,f[7]=a,f[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],c=n[6],h=n[1],f=n[4],u=n[7],l=n[2],d=n[5],v=n[8],x=s[0],p=s[3],m=s[6],S=s[1],b=s[4],y=s[7],P=s[2],w=s[5],A=s[8];return r[0]=a*x+o*S+c*P,r[3]=a*p+o*b+c*w,r[6]=a*m+o*y+c*A,r[1]=h*x+f*S+u*P,r[4]=h*p+f*b+u*w,r[7]=h*m+f*y+u*A,r[2]=l*x+d*S+v*P,r[5]=l*p+d*b+v*w,r[8]=l*m+d*y+v*A,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],h=t[7],f=t[8];return e*a*f-e*o*h-n*r*f+n*o*c+s*r*h-s*a*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],h=t[7],f=t[8],u=f*a-o*h,l=o*c-f*r,d=h*r-a*c,v=e*u+n*l+s*d;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/v;return t[0]=u*x,t[1]=(s*h-f*n)*x,t[2]=(o*n-s*a)*x,t[3]=l*x,t[4]=(f*e-s*c)*x,t[5]=(s*r-o*e)*x,t[6]=d*x,t[7]=(n*c-h*e)*x,t[8]=(a*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let c=Math.cos(r),h=Math.sin(r);return this.set(n*c,n*h,-n*(c*a+h*o)+a+t,-s*h,s*c,-s*(-h*a+c*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(qc.makeScale(t,e)),this}rotate(t){return this.premultiply(qc.makeRotation(-t)),this}translate(t,e){return this.premultiply(qc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},qc=new te;function ad(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function ya(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function n0(){let i=ya("canvas");return i.style.display="block",i}var Qu={};function no(i){i in Qu||(Qu[i]=!0,console.warn(i))}function i0(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function s0(i){let t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function r0(i){let t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var ge={enabled:!0,workingColorSpace:ls,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===Ce&&(i.r=Fi(i.r),i.g=Fi(i.g),i.b=Fi(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===Ce&&(i.r=ur(i.r),i.g=ur(i.g),i.b=ur(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===ii?qa:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function Fi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ur(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var ju=[.64,.33,.3,.6,.15,.06],tf=[.2126,.7152,.0722],ef=[.3127,.329],nf=new te().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),sf=new te().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);ge.define({[ls]:{primaries:ju,whitePoint:ef,transfer:qa,toXYZ:nf,fromXYZ:sf,luminanceCoefficients:tf,workingColorSpaceConfig:{unpackColorSpace:Gn},outputColorSpaceConfig:{drawingBufferColorSpace:Gn}},[Gn]:{primaries:ju,whitePoint:ef,transfer:Ce,toXYZ:nf,fromXYZ:sf,luminanceCoefficients:tf,outputColorSpaceConfig:{drawingBufferColorSpace:Gn}}});var Zs,rh=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Zs===void 0&&(Zs=ya("canvas")),Zs.width=t.width,Zs.height=t.height;let n=Zs.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Zs}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=ya("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Fi(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Fi(e[n]/255)*255):e[n]=Fi(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},o0=0,_a=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:o0++}),this.uuid=rs(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Xc(s[a].image)):r.push(Xc(s[a]))}else r=Xc(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Xc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?rh.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var a0=0,vn=class i extends cs{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Is,s=Is,r=qe,a=pi,o=gn,c=In,h=i.DEFAULT_ANISOTROPY,f=ii){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:a0++}),this.uuid=rs(),this.name="",this.source=new _a(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=h,this.format=o,this.internalFormat=null,this.type=c,this.offset=new Ct(0,0),this.repeat=new Ct(1,1),this.center=new Ct(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new te,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Jf)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case as:t.x=t.x-Math.floor(t.x);break;case Is:t.x=t.x<0?0:1;break;case Cl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case as:t.y=t.y-Math.floor(t.y);break;case Is:t.y=t.y<0?0:1;break;case Cl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};vn.DEFAULT_IMAGE=null;vn.DEFAULT_MAPPING=Jf;vn.DEFAULT_ANISOTROPY=1;var Me=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,h=c[0],f=c[4],u=c[8],l=c[1],d=c[5],v=c[9],x=c[2],p=c[6],m=c[10];if(Math.abs(f-l)<.01&&Math.abs(u-x)<.01&&Math.abs(v-p)<.01){if(Math.abs(f+l)<.1&&Math.abs(u+x)<.1&&Math.abs(v+p)<.1&&Math.abs(h+d+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let b=(h+1)/2,y=(d+1)/2,P=(m+1)/2,w=(f+l)/4,A=(u+x)/4,I=(v+p)/4;return b>y&&b>P?b<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(b),s=w/n,r=A/n):y>P?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=w/s,r=I/s):P<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(P),n=A/r,s=I/r),this.set(n,s,r,e),this}let S=Math.sqrt((p-v)*(p-v)+(u-x)*(u-x)+(l-f)*(l-f));return Math.abs(S)<.001&&(S=1),this.x=(p-v)/S,this.y=(u-x)/S,this.z=(l-f)/S,this.w=Math.acos((h+d+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},oh=class extends cs{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Me(0,0,t,e),this.scissorTest=!1,this.viewport=new Me(0,0,t,e);let s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:qe,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new vn(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new _a(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ln=class extends oh{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},ho=class extends vn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=fn,this.minFilter=fn,this.wrapR=Is,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}},ba=class extends Ln{constructor(t=1,e=1,n=1,s={}){super(t,e,s),this.isWebGLArrayRenderTarget=!0,this.depth=n,this.texture=new ho(null,t,e,n),this.texture.isRenderTargetTexture=!0}},uo=class extends vn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=fn,this.minFilter=fn,this.wrapR=Is,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var we=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let c=n[s+0],h=n[s+1],f=n[s+2],u=n[s+3],l=r[a+0],d=r[a+1],v=r[a+2],x=r[a+3];if(o===0){t[e+0]=c,t[e+1]=h,t[e+2]=f,t[e+3]=u;return}if(o===1){t[e+0]=l,t[e+1]=d,t[e+2]=v,t[e+3]=x;return}if(u!==x||c!==l||h!==d||f!==v){let p=1-o,m=c*l+h*d+f*v+u*x,S=m>=0?1:-1,b=1-m*m;if(b>Number.EPSILON){let P=Math.sqrt(b),w=Math.atan2(P,m*S);p=Math.sin(p*w)/P,o=Math.sin(o*w)/P}let y=o*S;if(c=c*p+l*y,h=h*p+d*y,f=f*p+v*y,u=u*p+x*y,p===1-o){let P=1/Math.sqrt(c*c+h*h+f*f+u*u);c*=P,h*=P,f*=P,u*=P}}t[e]=c,t[e+1]=h,t[e+2]=f,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],c=n[s+1],h=n[s+2],f=n[s+3],u=r[a],l=r[a+1],d=r[a+2],v=r[a+3];return t[e]=o*v+f*u+c*d-h*l,t[e+1]=c*v+f*l+h*u-o*d,t[e+2]=h*v+f*d+o*l-c*u,t[e+3]=f*v-o*u-c*l-h*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,c=Math.sin,h=o(n/2),f=o(s/2),u=o(r/2),l=c(n/2),d=c(s/2),v=c(r/2);switch(a){case"XYZ":this._x=l*f*u+h*d*v,this._y=h*d*u-l*f*v,this._z=h*f*v+l*d*u,this._w=h*f*u-l*d*v;break;case"YXZ":this._x=l*f*u+h*d*v,this._y=h*d*u-l*f*v,this._z=h*f*v-l*d*u,this._w=h*f*u+l*d*v;break;case"ZXY":this._x=l*f*u-h*d*v,this._y=h*d*u+l*f*v,this._z=h*f*v+l*d*u,this._w=h*f*u-l*d*v;break;case"ZYX":this._x=l*f*u-h*d*v,this._y=h*d*u+l*f*v,this._z=h*f*v-l*d*u,this._w=h*f*u+l*d*v;break;case"YZX":this._x=l*f*u+h*d*v,this._y=h*d*u+l*f*v,this._z=h*f*v-l*d*u,this._w=h*f*u-l*d*v;break;case"XZY":this._x=l*f*u-h*d*v,this._y=h*d*u-l*f*v,this._z=h*f*v+l*d*u,this._w=h*f*u+l*d*v;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],c=e[9],h=e[2],f=e[6],u=e[10],l=n+o+u;if(l>0){let d=.5/Math.sqrt(l+1);this._w=.25/d,this._x=(f-c)*d,this._y=(r-h)*d,this._z=(a-s)*d}else if(n>o&&n>u){let d=2*Math.sqrt(1+n-o-u);this._w=(f-c)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+h)/d}else if(o>u){let d=2*Math.sqrt(1+o-n-u);this._w=(r-h)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(c+f)/d}else{let d=2*Math.sqrt(1+u-n-o);this._w=(a-s)/d,this._x=(r+h)/d,this._y=(c+f)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(en(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,c=e._y,h=e._z,f=e._w;return this._x=n*f+a*o+s*h-r*c,this._y=s*f+a*c+r*o-n*h,this._z=r*f+a*h+n*c-s*o,this._w=a*f-n*o-s*c-r*h,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,a=this._w,o=a*t._w+n*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;let c=1-o*o;if(c<=Number.EPSILON){let d=1-e;return this._w=d*a+e*this._w,this._x=d*n+e*this._x,this._y=d*s+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}let h=Math.sqrt(c),f=Math.atan2(h,o),u=Math.sin((1-e)*f)/h,l=Math.sin(e*f)/h;return this._w=a*u+this._w*l,this._x=n*u+this._x*l,this._y=s*u+this._y*l,this._z=r*u+this._z*l,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},N=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(rf.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(rf.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,c=t.w,h=2*(a*s-o*n),f=2*(o*e-r*s),u=2*(r*n-a*e);return this.x=e+c*h+a*u-o*f,this.y=n+c*f+o*h-r*u,this.z=s+c*u+r*f-a*h,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,c=e.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Yc.copy(this).projectOnVector(t),this.sub(Yc)}reflect(t){return this.sub(Yc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(en(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Yc=new N,rf=new we,si=class{constructor(t=new N(1/0,1/0,1/0),e=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(ti.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(ti.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=ti.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,ti):ti.fromBufferAttribute(r,a),ti.applyMatrix4(t.matrixWorld),this.expandByPoint(ti);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ko.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ko.copy(n.boundingBox)),ko.applyMatrix4(t.matrixWorld),this.union(ko)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,ti),ti.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Kr),Vo.subVectors(this.max,Kr),$s.subVectors(t.a,Kr),Ks.subVectors(t.b,Kr),Js.subVectors(t.c,Kr),Qi.subVectors(Ks,$s),ji.subVectors(Js,Ks),bs.subVectors($s,Js);let e=[0,-Qi.z,Qi.y,0,-ji.z,ji.y,0,-bs.z,bs.y,Qi.z,0,-Qi.x,ji.z,0,-ji.x,bs.z,0,-bs.x,-Qi.y,Qi.x,0,-ji.y,ji.x,0,-bs.y,bs.x,0];return!Zc(e,$s,Ks,Js,Vo)||(e=[1,0,0,0,1,0,0,0,1],!Zc(e,$s,Ks,Js,Vo))?!1:(Go.crossVectors(Qi,ji),e=[Go.x,Go.y,Go.z],Zc(e,$s,Ks,Js,Vo))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ti).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ti).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ci[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ci[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ci[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ci[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ci[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ci[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ci[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ci[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ci),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},Ci=[new N,new N,new N,new N,new N,new N,new N,new N],ti=new N,ko=new si,$s=new N,Ks=new N,Js=new N,Qi=new N,ji=new N,bs=new N,Kr=new N,Vo=new N,Go=new N,Ms=new N;function Zc(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Ms.fromArray(i,r);let o=s.x*Math.abs(Ms.x)+s.y*Math.abs(Ms.y)+s.z*Math.abs(Ms.z),c=t.dot(Ms),h=e.dot(Ms),f=n.dot(Ms);if(Math.max(-Math.max(c,h,f),Math.min(c,h,f))>o)return!1}return!0}var c0=new si,Jr=new N,$c=new N,vi=class{constructor(t=new N,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):c0.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Jr.subVectors(t,this.center);let e=Jr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Jr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):($c.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Jr.copy(t.center).add($c)),this.expandByPoint(Jr.copy(t.center).sub($c))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},Pi=new N,Kc=new N,Ho=new N,ts=new N,Jc=new N,Wo=new N,Qc=new N,Ma=class{constructor(t=new N,e=new N(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Pi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Pi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Pi.copy(this.origin).addScaledVector(this.direction,e),Pi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Kc.copy(t).add(e).multiplyScalar(.5),Ho.copy(e).sub(t).normalize(),ts.copy(this.origin).sub(Kc);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Ho),o=ts.dot(this.direction),c=-ts.dot(Ho),h=ts.lengthSq(),f=Math.abs(1-a*a),u,l,d,v;if(f>0)if(u=a*c-o,l=a*o-c,v=r*f,u>=0)if(l>=-v)if(l<=v){let x=1/f;u*=x,l*=x,d=u*(u+a*l+2*o)+l*(a*u+l+2*c)+h}else l=r,u=Math.max(0,-(a*l+o)),d=-u*u+l*(l+2*c)+h;else l=-r,u=Math.max(0,-(a*l+o)),d=-u*u+l*(l+2*c)+h;else l<=-v?(u=Math.max(0,-(-a*r+o)),l=u>0?-r:Math.min(Math.max(-r,-c),r),d=-u*u+l*(l+2*c)+h):l<=v?(u=0,l=Math.min(Math.max(-r,-c),r),d=l*(l+2*c)+h):(u=Math.max(0,-(a*r+o)),l=u>0?r:Math.min(Math.max(-r,-c),r),d=-u*u+l*(l+2*c)+h);else l=a>0?-r:r,u=Math.max(0,-(a*l+o)),d=-u*u+l*(l+2*c)+h;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Kc).addScaledVector(Ho,l),d}intersectSphere(t,e){Pi.subVectors(t.center,this.origin);let n=Pi.dot(this.direction),s=Pi.dot(Pi)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,c,h=1/this.direction.x,f=1/this.direction.y,u=1/this.direction.z,l=this.origin;return h>=0?(n=(t.min.x-l.x)*h,s=(t.max.x-l.x)*h):(n=(t.max.x-l.x)*h,s=(t.min.x-l.x)*h),f>=0?(r=(t.min.y-l.y)*f,a=(t.max.y-l.y)*f):(r=(t.max.y-l.y)*f,a=(t.min.y-l.y)*f),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(t.min.z-l.z)*u,c=(t.max.z-l.z)*u):(o=(t.max.z-l.z)*u,c=(t.min.z-l.z)*u),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Pi)!==null}intersectTriangle(t,e,n,s,r){Jc.subVectors(e,t),Wo.subVectors(n,t),Qc.crossVectors(Jc,Wo);let a=this.direction.dot(Qc),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;ts.subVectors(this.origin,t);let c=o*this.direction.dot(Wo.crossVectors(ts,Wo));if(c<0)return null;let h=o*this.direction.dot(Jc.cross(ts));if(h<0||c+h>a)return null;let f=-o*ts.dot(Qc);return f<0?null:this.at(f/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},re=class i{constructor(t,e,n,s,r,a,o,c,h,f,u,l,d,v,x,p){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,c,h,f,u,l,d,v,x,p)}set(t,e,n,s,r,a,o,c,h,f,u,l,d,v,x,p){let m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=c,m[2]=h,m[6]=f,m[10]=u,m[14]=l,m[3]=d,m[7]=v,m[11]=x,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/Qs.setFromMatrixColumn(t,0).length(),r=1/Qs.setFromMatrixColumn(t,1).length(),a=1/Qs.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),h=Math.sin(s),f=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let l=a*f,d=a*u,v=o*f,x=o*u;e[0]=c*f,e[4]=-c*u,e[8]=h,e[1]=d+v*h,e[5]=l-x*h,e[9]=-o*c,e[2]=x-l*h,e[6]=v+d*h,e[10]=a*c}else if(t.order==="YXZ"){let l=c*f,d=c*u,v=h*f,x=h*u;e[0]=l+x*o,e[4]=v*o-d,e[8]=a*h,e[1]=a*u,e[5]=a*f,e[9]=-o,e[2]=d*o-v,e[6]=x+l*o,e[10]=a*c}else if(t.order==="ZXY"){let l=c*f,d=c*u,v=h*f,x=h*u;e[0]=l-x*o,e[4]=-a*u,e[8]=v+d*o,e[1]=d+v*o,e[5]=a*f,e[9]=x-l*o,e[2]=-a*h,e[6]=o,e[10]=a*c}else if(t.order==="ZYX"){let l=a*f,d=a*u,v=o*f,x=o*u;e[0]=c*f,e[4]=v*h-d,e[8]=l*h+x,e[1]=c*u,e[5]=x*h+l,e[9]=d*h-v,e[2]=-h,e[6]=o*c,e[10]=a*c}else if(t.order==="YZX"){let l=a*c,d=a*h,v=o*c,x=o*h;e[0]=c*f,e[4]=x-l*u,e[8]=v*u+d,e[1]=u,e[5]=a*f,e[9]=-o*f,e[2]=-h*f,e[6]=d*u+v,e[10]=l-x*u}else if(t.order==="XZY"){let l=a*c,d=a*h,v=o*c,x=o*h;e[0]=c*f,e[4]=-u,e[8]=h*f,e[1]=l*u+x,e[5]=a*f,e[9]=d*u-v,e[2]=v*u-d,e[6]=o*f,e[10]=x*u+l}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(l0,t,h0)}lookAt(t,e,n){let s=this.elements;return Cn.subVectors(t,e),Cn.lengthSq()===0&&(Cn.z=1),Cn.normalize(),es.crossVectors(n,Cn),es.lengthSq()===0&&(Math.abs(n.z)===1?Cn.x+=1e-4:Cn.z+=1e-4,Cn.normalize(),es.crossVectors(n,Cn)),es.normalize(),qo.crossVectors(Cn,es),s[0]=es.x,s[4]=qo.x,s[8]=Cn.x,s[1]=es.y,s[5]=qo.y,s[9]=Cn.y,s[2]=es.z,s[6]=qo.z,s[10]=Cn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],c=n[8],h=n[12],f=n[1],u=n[5],l=n[9],d=n[13],v=n[2],x=n[6],p=n[10],m=n[14],S=n[3],b=n[7],y=n[11],P=n[15],w=s[0],A=s[4],I=s[8],M=s[12],_=s[1],T=s[5],L=s[9],E=s[13],z=s[2],O=s[6],U=s[10],X=s[14],B=s[3],st=s[7],ct=s[11],ft=s[15];return r[0]=a*w+o*_+c*z+h*B,r[4]=a*A+o*T+c*O+h*st,r[8]=a*I+o*L+c*U+h*ct,r[12]=a*M+o*E+c*X+h*ft,r[1]=f*w+u*_+l*z+d*B,r[5]=f*A+u*T+l*O+d*st,r[9]=f*I+u*L+l*U+d*ct,r[13]=f*M+u*E+l*X+d*ft,r[2]=v*w+x*_+p*z+m*B,r[6]=v*A+x*T+p*O+m*st,r[10]=v*I+x*L+p*U+m*ct,r[14]=v*M+x*E+p*X+m*ft,r[3]=S*w+b*_+y*z+P*B,r[7]=S*A+b*T+y*O+P*st,r[11]=S*I+b*L+y*U+P*ct,r[15]=S*M+b*E+y*X+P*ft,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],c=t[9],h=t[13],f=t[2],u=t[6],l=t[10],d=t[14],v=t[3],x=t[7],p=t[11],m=t[15];return v*(+r*c*u-s*h*u-r*o*l+n*h*l+s*o*d-n*c*d)+x*(+e*c*d-e*h*l+r*a*l-s*a*d+s*h*f-r*c*f)+p*(+e*h*u-e*o*d-r*a*u+n*a*d+r*o*f-n*h*f)+m*(-s*o*f-e*c*u+e*o*l+s*a*u-n*a*l+n*c*f)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],h=t[7],f=t[8],u=t[9],l=t[10],d=t[11],v=t[12],x=t[13],p=t[14],m=t[15],S=u*p*h-x*l*h+x*c*d-o*p*d-u*c*m+o*l*m,b=v*l*h-f*p*h-v*c*d+a*p*d+f*c*m-a*l*m,y=f*x*h-v*u*h+v*o*d-a*x*d-f*o*m+a*u*m,P=v*u*c-f*x*c-v*o*l+a*x*l+f*o*p-a*u*p,w=e*S+n*b+s*y+r*P;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/w;return t[0]=S*A,t[1]=(x*l*r-u*p*r-x*s*d+n*p*d+u*s*m-n*l*m)*A,t[2]=(o*p*r-x*c*r+x*s*h-n*p*h-o*s*m+n*c*m)*A,t[3]=(u*c*r-o*l*r-u*s*h+n*l*h+o*s*d-n*c*d)*A,t[4]=b*A,t[5]=(f*p*r-v*l*r+v*s*d-e*p*d-f*s*m+e*l*m)*A,t[6]=(v*c*r-a*p*r-v*s*h+e*p*h+a*s*m-e*c*m)*A,t[7]=(a*l*r-f*c*r+f*s*h-e*l*h-a*s*d+e*c*d)*A,t[8]=y*A,t[9]=(v*u*r-f*x*r-v*n*d+e*x*d+f*n*m-e*u*m)*A,t[10]=(a*x*r-v*o*r+v*n*h-e*x*h-a*n*m+e*o*m)*A,t[11]=(f*o*r-a*u*r-f*n*h+e*u*h+a*n*d-e*o*d)*A,t[12]=P*A,t[13]=(f*x*s-v*u*s+v*n*l-e*x*l-f*n*p+e*u*p)*A,t[14]=(v*o*s-a*x*s-v*n*c+e*x*c+a*n*p-e*o*p)*A,t[15]=(a*u*s-f*o*s+f*n*c-e*u*c-a*n*l+e*o*l)*A,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,c=t.z,h=r*a,f=r*o;return this.set(h*a+n,h*o-s*c,h*c+s*o,0,h*o+s*c,f*o+n,f*c-s*a,0,h*c-s*o,f*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,c=e._w,h=r+r,f=a+a,u=o+o,l=r*h,d=r*f,v=r*u,x=a*f,p=a*u,m=o*u,S=c*h,b=c*f,y=c*u,P=n.x,w=n.y,A=n.z;return s[0]=(1-(x+m))*P,s[1]=(d+y)*P,s[2]=(v-b)*P,s[3]=0,s[4]=(d-y)*w,s[5]=(1-(l+m))*w,s[6]=(p+S)*w,s[7]=0,s[8]=(v+b)*A,s[9]=(p-S)*A,s[10]=(1-(l+x))*A,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=Qs.set(s[0],s[1],s[2]).length(),a=Qs.set(s[4],s[5],s[6]).length(),o=Qs.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],ei.copy(this);let h=1/r,f=1/a,u=1/o;return ei.elements[0]*=h,ei.elements[1]*=h,ei.elements[2]*=h,ei.elements[4]*=f,ei.elements[5]*=f,ei.elements[6]*=f,ei.elements[8]*=u,ei.elements[9]*=u,ei.elements[10]*=u,e.setFromRotationMatrix(ei),n.x=r,n.y=a,n.z=o,this}makePerspective(t,e,n,s,r,a,o=zi){let c=this.elements,h=2*r/(e-t),f=2*r/(n-s),u=(e+t)/(e-t),l=(n+s)/(n-s),d,v;if(o===zi)d=-(a+r)/(a-r),v=-2*a*r/(a-r);else if(o===xa)d=-a/(a-r),v=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=f,c[9]=l,c[13]=0,c[2]=0,c[6]=0,c[10]=d,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=zi){let c=this.elements,h=1/(e-t),f=1/(n-s),u=1/(a-r),l=(e+t)*h,d=(n+s)*f,v,x;if(o===zi)v=(a+r)*u,x=-2*u;else if(o===xa)v=r*u,x=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=2*h,c[4]=0,c[8]=0,c[12]=-l,c[1]=0,c[5]=2*f,c[9]=0,c[13]=-d,c[2]=0,c[6]=0,c[10]=x,c[14]=-v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Qs=new N,ei=new re,l0=new N(0,0,0),h0=new N(1,1,1),es=new N,qo=new N,Cn=new N,of=new re,af=new we,Tn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],c=s[1],h=s[5],f=s[9],u=s[2],l=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(en(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-f,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(l,h),this._z=0);break;case"YXZ":this._x=Math.asin(-en(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(c,h)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(en(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-a,h)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-en(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(l,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,h));break;case"YZX":this._z=Math.asin(en(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-f,h),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-en(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(l,h),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-f,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return of.makeRotationFromQuaternion(t),this.setFromRotationMatrix(of,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return af.setFromEuler(this),this.setFromQuaternion(af,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Tn.DEFAULT_ORDER="XYZ";var wa=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},u0=0,cf=new N,js=new we,Ii=new re,Xo=new N,Qr=new N,f0=new N,d0=new we,lf=new N(1,0,0),hf=new N(0,1,0),uf=new N(0,0,1),ff={type:"added"},p0={type:"removed"},tr={type:"childadded",child:null},jc={type:"childremoved",child:null},Wn=class i extends cs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:u0++}),this.uuid=rs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new N,e=new Tn,n=new we,s=new N(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new re},normalMatrix:{value:new te}}),this.matrix=new re,this.matrixWorld=new re,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new wa,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return js.setFromAxisAngle(t,e),this.quaternion.multiply(js),this}rotateOnWorldAxis(t,e){return js.setFromAxisAngle(t,e),this.quaternion.premultiply(js),this}rotateX(t){return this.rotateOnAxis(lf,t)}rotateY(t){return this.rotateOnAxis(hf,t)}rotateZ(t){return this.rotateOnAxis(uf,t)}translateOnAxis(t,e){return cf.copy(t).applyQuaternion(this.quaternion),this.position.add(cf.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(lf,t)}translateY(t){return this.translateOnAxis(hf,t)}translateZ(t){return this.translateOnAxis(uf,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ii.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Xo.copy(t):Xo.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Qr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ii.lookAt(Qr,Xo,this.up):Ii.lookAt(Xo,Qr,this.up),this.quaternion.setFromRotationMatrix(Ii),s&&(Ii.extractRotation(s.matrixWorld),js.setFromRotationMatrix(Ii),this.quaternion.premultiply(js.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(ff),tr.child=t,this.dispatchEvent(tr),tr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(p0),jc.child=t,this.dispatchEvent(jc),jc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ii.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ii.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ii),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(ff),tr.child=t,this.dispatchEvent(tr),tr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Qr,t,f0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Qr,d0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let h=0,f=c.length;h<f;h++){let u=c[h];r(t.shapes,u)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,h=this.material.length;c<h;c++)o.push(r(t.materials,this.material[c]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(t.animations,c))}}if(e){let o=a(t.geometries),c=a(t.materials),h=a(t.textures),f=a(t.images),u=a(t.shapes),l=a(t.skeletons),d=a(t.animations),v=a(t.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),h.length>0&&(n.textures=h),f.length>0&&(n.images=f),u.length>0&&(n.shapes=u),l.length>0&&(n.skeletons=l),d.length>0&&(n.animations=d),v.length>0&&(n.nodes=v)}return n.object=s,n;function a(o){let c=[];for(let h in o){let f=o[h];delete f.metadata,c.push(f)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};Wn.DEFAULT_UP=new N(0,1,0);Wn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Wn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ni=new N,Li=new N,tl=new N,Di=new N,er=new N,nr=new N,df=new N,el=new N,nl=new N,il=new N,sl=new Me,rl=new Me,ol=new Me,Cs=class i{constructor(t=new N,e=new N,n=new N){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),ni.subVectors(t,e),s.cross(ni);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){ni.subVectors(s,e),Li.subVectors(n,e),tl.subVectors(t,e);let a=ni.dot(ni),o=ni.dot(Li),c=ni.dot(tl),h=Li.dot(Li),f=Li.dot(tl),u=a*h-o*o;if(u===0)return r.set(0,0,0),null;let l=1/u,d=(h*c-o*f)*l,v=(a*f-o*c)*l;return r.set(1-d-v,v,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Di)===null?!1:Di.x>=0&&Di.y>=0&&Di.x+Di.y<=1}static getInterpolation(t,e,n,s,r,a,o,c){return this.getBarycoord(t,e,n,s,Di)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Di.x),c.addScaledVector(a,Di.y),c.addScaledVector(o,Di.z),c)}static getInterpolatedAttribute(t,e,n,s,r,a){return sl.setScalar(0),rl.setScalar(0),ol.setScalar(0),sl.fromBufferAttribute(t,e),rl.fromBufferAttribute(t,n),ol.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(sl,r.x),a.addScaledVector(rl,r.y),a.addScaledVector(ol,r.z),a}static isFrontFacing(t,e,n,s){return ni.subVectors(n,e),Li.subVectors(t,e),ni.cross(Li).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ni.subVectors(this.c,this.b),Li.subVectors(this.a,this.b),ni.cross(Li).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;er.subVectors(s,n),nr.subVectors(r,n),el.subVectors(t,n);let c=er.dot(el),h=nr.dot(el);if(c<=0&&h<=0)return e.copy(n);nl.subVectors(t,s);let f=er.dot(nl),u=nr.dot(nl);if(f>=0&&u<=f)return e.copy(s);let l=c*u-f*h;if(l<=0&&c>=0&&f<=0)return a=c/(c-f),e.copy(n).addScaledVector(er,a);il.subVectors(t,r);let d=er.dot(il),v=nr.dot(il);if(v>=0&&d<=v)return e.copy(r);let x=d*h-c*v;if(x<=0&&h>=0&&v<=0)return o=h/(h-v),e.copy(n).addScaledVector(nr,o);let p=f*v-d*u;if(p<=0&&u-f>=0&&d-v>=0)return df.subVectors(r,s),o=(u-f)/(u-f+(d-v)),e.copy(s).addScaledVector(df,o);let m=1/(p+x+l);return a=x*m,o=l*m,e.copy(n).addScaledVector(er,a).addScaledVector(nr,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},cd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ns={h:0,s:0,l:0},Yo={h:0,s:0,l:0};function al(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var ye=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Gn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ge.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=ge.workingColorSpace){return this.r=t,this.g=e,this.b=n,ge.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=ge.workingColorSpace){if(t=e0(t,1),e=en(e,0,1),n=en(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=al(a,r,t+1/3),this.g=al(a,r,t),this.b=al(a,r,t-1/3)}return ge.toWorkingColorSpace(this,s),this}setStyle(t,e=Gn){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Gn){let n=cd[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Fi(t.r),this.g=Fi(t.g),this.b=Fi(t.b),this}copyLinearToSRGB(t){return this.r=ur(t.r),this.g=ur(t.g),this.b=ur(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Gn){return ge.fromWorkingColorSpace(hn.copy(this),t),Math.round(en(hn.r*255,0,255))*65536+Math.round(en(hn.g*255,0,255))*256+Math.round(en(hn.b*255,0,255))}getHexString(t=Gn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ge.workingColorSpace){ge.fromWorkingColorSpace(hn.copy(this),e);let n=hn.r,s=hn.g,r=hn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),c,h,f=(o+a)/2;if(o===a)c=0,h=0;else{let u=a-o;switch(h=f<=.5?u/(a+o):u/(2-a-o),a){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return t.h=c,t.s=h,t.l=f,t}getRGB(t,e=ge.workingColorSpace){return ge.fromWorkingColorSpace(hn.copy(this),e),t.r=hn.r,t.g=hn.g,t.b=hn.b,t}getStyle(t=Gn){ge.fromWorkingColorSpace(hn.copy(this),t);let e=hn.r,n=hn.g,s=hn.b;return t!==Gn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(ns),this.setHSL(ns.h+t,ns.s+e,ns.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(ns),t.getHSL(Yo);let n=Wc(ns.h,Yo.h,e),s=Wc(ns.s,Yo.s,e),r=Wc(ns.l,Yo.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},hn=new ye;ye.NAMES=cd;var m0=0,Ls=class extends cs{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:m0++}),this.uuid=rs(),this.name="",this.blending=lr,this.side=os,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ao,this.blendDst=co,this.blendEquation=Rs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ye(0,0,0),this.blendAlpha=0,this.depthFunc=dr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ju,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ys,this.stencilZFail=Ys,this.stencilZPass=Ys,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==lr&&(n.blending=this.blending),this.side!==os&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==ao&&(n.blendSrc=this.blendSrc),this.blendDst!==co&&(n.blendDst=this.blendDst),this.blendEquation!==Rs&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==dr&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Ju&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ys&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ys&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ys&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Sa=class extends Ls{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new ye(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Tn,this.combine=Kf,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Ge=new N,Zo=new Ct,kt=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=ih,this.updateRanges=[],this.gpuType=mi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Zo.fromBufferAttribute(this,e),Zo.applyMatrix3(t),this.setXY(e,Zo.x,Zo.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ge.fromBufferAttribute(this,e),Ge.applyMatrix3(t),this.setXYZ(e,Ge.x,Ge.y,Ge.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ge.fromBufferAttribute(this,e),Ge.applyMatrix4(t),this.setXYZ(e,Ge.x,Ge.y,Ge.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ge.fromBufferAttribute(this,e),Ge.applyNormalMatrix(t),this.setXYZ(e,Ge.x,Ge.y,Ge.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ge.fromBufferAttribute(this,e),Ge.transformDirection(t),this.setXYZ(e,Ge.x,Ge.y,Ge.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=di(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Pe(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=di(e,this.array)),e}setX(t,e){return this.normalized&&(e=Pe(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=di(e,this.array)),e}setY(t,e){return this.normalized&&(e=Pe(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=di(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Pe(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=di(e,this.array)),e}setW(t,e){return this.normalized&&(e=Pe(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Pe(e,this.array),n=Pe(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=Pe(e,this.array),n=Pe(n,this.array),s=Pe(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=Pe(e,this.array),n=Pe(n,this.array),s=Pe(s,this.array),r=Pe(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==ih&&(t.usage=this.usage),t}};var Ta=class extends kt{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Aa=class extends kt{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var ce=class extends kt{constructor(t,e,n){super(new Float32Array(t),e,n)}},g0=0,Vn=new re,cl=new Wn,ir=new N,Pn=new si,jr=new si,$e=new N,se=class i extends cs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:g0++}),this.uuid=rs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(ad(t)?Aa:Ta)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new te().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Vn.makeRotationFromQuaternion(t),this.applyMatrix4(Vn),this}rotateX(t){return Vn.makeRotationX(t),this.applyMatrix4(Vn),this}rotateY(t){return Vn.makeRotationY(t),this.applyMatrix4(Vn),this}rotateZ(t){return Vn.makeRotationZ(t),this.applyMatrix4(Vn),this}translate(t,e,n){return Vn.makeTranslation(t,e,n),this.applyMatrix4(Vn),this}scale(t,e,n){return Vn.makeScale(t,e,n),this.applyMatrix4(Vn),this}lookAt(t){return cl.lookAt(t),cl.updateMatrix(),this.applyMatrix4(cl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ir).negate(),this.translate(ir.x,ir.y,ir.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ce(n,3))}else{for(let n=0,s=e.count;n<s;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new si);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Pn.setFromBufferAttribute(r),this.morphTargetsRelative?($e.addVectors(this.boundingBox.min,Pn.min),this.boundingBox.expandByPoint($e),$e.addVectors(this.boundingBox.max,Pn.max),this.boundingBox.expandByPoint($e)):(this.boundingBox.expandByPoint(Pn.min),this.boundingBox.expandByPoint(Pn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new vi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(t){let n=this.boundingSphere.center;if(Pn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];jr.setFromBufferAttribute(o),this.morphTargetsRelative?($e.addVectors(Pn.min,jr.min),Pn.expandByPoint($e),$e.addVectors(Pn.max,jr.max),Pn.expandByPoint($e)):(Pn.expandByPoint(jr.min),Pn.expandByPoint(jr.max))}Pn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)$e.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared($e));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],c=this.morphTargetsRelative;for(let h=0,f=o.count;h<f;h++)$e.fromBufferAttribute(o,h),c&&(ir.fromBufferAttribute(t,h),$e.add(ir)),s=Math.max(s,n.distanceToSquared($e))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new kt(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],c=[];for(let I=0;I<n.count;I++)o[I]=new N,c[I]=new N;let h=new N,f=new N,u=new N,l=new Ct,d=new Ct,v=new Ct,x=new N,p=new N;function m(I,M,_){h.fromBufferAttribute(n,I),f.fromBufferAttribute(n,M),u.fromBufferAttribute(n,_),l.fromBufferAttribute(r,I),d.fromBufferAttribute(r,M),v.fromBufferAttribute(r,_),f.sub(h),u.sub(h),d.sub(l),v.sub(l);let T=1/(d.x*v.y-v.x*d.y);isFinite(T)&&(x.copy(f).multiplyScalar(v.y).addScaledVector(u,-d.y).multiplyScalar(T),p.copy(u).multiplyScalar(d.x).addScaledVector(f,-v.x).multiplyScalar(T),o[I].add(x),o[M].add(x),o[_].add(x),c[I].add(p),c[M].add(p),c[_].add(p))}let S=this.groups;S.length===0&&(S=[{start:0,count:t.count}]);for(let I=0,M=S.length;I<M;++I){let _=S[I],T=_.start,L=_.count;for(let E=T,z=T+L;E<z;E+=3)m(t.getX(E+0),t.getX(E+1),t.getX(E+2))}let b=new N,y=new N,P=new N,w=new N;function A(I){P.fromBufferAttribute(s,I),w.copy(P);let M=o[I];b.copy(M),b.sub(P.multiplyScalar(P.dot(M))).normalize(),y.crossVectors(w,M);let T=y.dot(c[I])<0?-1:1;a.setXYZW(I,b.x,b.y,b.z,T)}for(let I=0,M=S.length;I<M;++I){let _=S[I],T=_.start,L=_.count;for(let E=T,z=T+L;E<z;E+=3)A(t.getX(E+0)),A(t.getX(E+1)),A(t.getX(E+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new kt(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let l=0,d=n.count;l<d;l++)n.setXYZ(l,0,0,0);let s=new N,r=new N,a=new N,o=new N,c=new N,h=new N,f=new N,u=new N;if(t)for(let l=0,d=t.count;l<d;l+=3){let v=t.getX(l+0),x=t.getX(l+1),p=t.getX(l+2);s.fromBufferAttribute(e,v),r.fromBufferAttribute(e,x),a.fromBufferAttribute(e,p),f.subVectors(a,r),u.subVectors(s,r),f.cross(u),o.fromBufferAttribute(n,v),c.fromBufferAttribute(n,x),h.fromBufferAttribute(n,p),o.add(f),c.add(f),h.add(f),n.setXYZ(v,o.x,o.y,o.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(p,h.x,h.y,h.z)}else for(let l=0,d=e.count;l<d;l+=3)s.fromBufferAttribute(e,l+0),r.fromBufferAttribute(e,l+1),a.fromBufferAttribute(e,l+2),f.subVectors(a,r),u.subVectors(s,r),f.cross(u),n.setXYZ(l+0,f.x,f.y,f.z),n.setXYZ(l+1,f.x,f.y,f.z),n.setXYZ(l+2,f.x,f.y,f.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)$e.fromBufferAttribute(t,e),$e.normalize(),t.setXYZ(e,$e.x,$e.y,$e.z)}toNonIndexed(){function t(o,c){let h=o.array,f=o.itemSize,u=o.normalized,l=new h.constructor(c.length*f),d=0,v=0;for(let x=0,p=c.length;x<p;x++){o.isInterleavedBufferAttribute?d=c[x]*o.data.stride+o.offset:d=c[x]*f;for(let m=0;m<f;m++)l[v++]=h[d++]}return new kt(l,f,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let c=s[o],h=t(c,n);e.setAttribute(o,h)}let r=this.morphAttributes;for(let o in r){let c=[],h=r[o];for(let f=0,u=h.length;f<u;f++){let l=h[f],d=t(l,n);c.push(d)}e.morphAttributes[o]=c}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let h=a[o];e.addGroup(h.start,h.count,h.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let h in c)c[h]!==void 0&&(t[h]=c[h]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let h=n[c];t.data.attributes[c]=h.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let h=this.morphAttributes[c],f=[];for(let u=0,l=h.length;u<l;u++){let d=h[u];f.push(d.toJSON(t.data))}f.length>0&&(s[c]=f,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let s=t.attributes;for(let h in s){let f=s[h];this.setAttribute(h,f.clone(e))}let r=t.morphAttributes;for(let h in r){let f=[],u=r[h];for(let l=0,d=u.length;l<d;l++)f.push(u[l].clone(e));this.morphAttributes[h]=f}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let h=0,f=a.length;h<f;h++){let u=a[h];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},pf=new re,ws=new Ma,$o=new vi,mf=new N,Ko=new N,Jo=new N,Qo=new N,ll=new N,jo=new N,gf=new N,ta=new N,Ee=class extends Wn{constructor(t=new se,e=new Sa){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){jo.set(0,0,0);for(let c=0,h=r.length;c<h;c++){let f=o[c],u=r[c];f!==0&&(ll.fromBufferAttribute(u,t),a?jo.addScaledVector(ll,f):jo.addScaledVector(ll.sub(e),f))}e.add(jo)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),$o.copy(n.boundingSphere),$o.applyMatrix4(r),ws.copy(t.ray).recast(t.near),!($o.containsPoint(ws.origin)===!1&&(ws.intersectSphere($o,mf)===null||ws.origin.distanceToSquared(mf)>(t.far-t.near)**2))&&(pf.copy(r).invert(),ws.copy(t.ray).applyMatrix4(pf),!(n.boundingBox!==null&&ws.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ws)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,h=r.attributes.uv,f=r.attributes.uv1,u=r.attributes.normal,l=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let v=0,x=l.length;v<x;v++){let p=l[v],m=a[p.materialIndex],S=Math.max(p.start,d.start),b=Math.min(o.count,Math.min(p.start+p.count,d.start+d.count));for(let y=S,P=b;y<P;y+=3){let w=o.getX(y),A=o.getX(y+1),I=o.getX(y+2);s=ea(this,m,t,n,h,f,u,w,A,I),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let v=Math.max(0,d.start),x=Math.min(o.count,d.start+d.count);for(let p=v,m=x;p<m;p+=3){let S=o.getX(p),b=o.getX(p+1),y=o.getX(p+2);s=ea(this,a,t,n,h,f,u,S,b,y),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let v=0,x=l.length;v<x;v++){let p=l[v],m=a[p.materialIndex],S=Math.max(p.start,d.start),b=Math.min(c.count,Math.min(p.start+p.count,d.start+d.count));for(let y=S,P=b;y<P;y+=3){let w=y,A=y+1,I=y+2;s=ea(this,m,t,n,h,f,u,w,A,I),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let v=Math.max(0,d.start),x=Math.min(c.count,d.start+d.count);for(let p=v,m=x;p<m;p+=3){let S=p,b=p+1,y=p+2;s=ea(this,a,t,n,h,f,u,S,b,y),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}};function v0(i,t,e,n,s,r,a,o){let c;if(t.side===Sn?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,t.side===os,o),c===null)return null;ta.copy(o),ta.applyMatrix4(i.matrixWorld);let h=e.ray.origin.distanceTo(ta);return h<e.near||h>e.far?null:{distance:h,point:ta.clone(),object:i}}function ea(i,t,e,n,s,r,a,o,c,h){i.getVertexPosition(o,Ko),i.getVertexPosition(c,Jo),i.getVertexPosition(h,Qo);let f=v0(i,t,e,n,Ko,Jo,Qo,gf);if(f){let u=new N;Cs.getBarycoord(gf,Ko,Jo,Qo,u),s&&(f.uv=Cs.getInterpolatedAttribute(s,o,c,h,u,new Ct)),r&&(f.uv1=Cs.getInterpolatedAttribute(r,o,c,h,u,new Ct)),a&&(f.normal=Cs.getInterpolatedAttribute(a,o,c,h,u,new N),f.normal.dot(n.direction)>0&&f.normal.multiplyScalar(-1));let l={a:o,b:c,c:h,normal:new N,materialIndex:0};Cs.getNormal(Ko,Jo,Qo,l.normal),f.face=l,f.barycoord=u}return f}var Ds=class i extends se{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],h=[],f=[],u=[],l=0,d=0;v("z","y","x",-1,-1,n,e,t,a,r,0),v("z","y","x",1,-1,n,e,-t,a,r,1),v("x","z","y",1,1,t,n,e,s,a,2),v("x","z","y",1,-1,t,n,-e,s,a,3),v("x","y","z",1,-1,t,e,n,s,r,4),v("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new ce(h,3)),this.setAttribute("normal",new ce(f,3)),this.setAttribute("uv",new ce(u,2));function v(x,p,m,S,b,y,P,w,A,I,M){let _=y/A,T=P/I,L=y/2,E=P/2,z=w/2,O=A+1,U=I+1,X=0,B=0,st=new N;for(let ct=0;ct<U;ct++){let ft=ct*T-E;for(let At=0;At<O;At++){let Ft=At*_-L;st[x]=Ft*S,st[p]=ft*b,st[m]=z,h.push(st.x,st.y,st.z),st[x]=0,st[p]=0,st[m]=w>0?1:-1,f.push(st.x,st.y,st.z),u.push(At/A),u.push(1-ct/I),X+=1}}for(let ct=0;ct<I;ct++)for(let ft=0;ft<A;ft++){let At=l+ft+O*ct,Ft=l+ft+O*(ct+1),tt=l+(ft+1)+O*(ct+1),K=l+(ft+1)+O*ct;c.push(At,Ft,K),c.push(Ft,tt,K),B+=6}o.addGroup(d,B,M),d+=B,l+=X}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function xr(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function mn(i){let t={};for(let e=0;e<i.length;e++){let n=xr(i[e]);for(let s in n)t[s]=n[s]}return t}function x0(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function ld(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ge.workingColorSpace}var y0={clone:xr,merge:mn},_0=`void main() {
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
			`},s=new Ds(5,5,5),r=new ri({name:"CubemapFromEquirect",uniforms:xr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Sn,blending:ss});r.uniforms.tEquirect.value=e;let a=new Ee(s,r),o=e.minFilter;return e.minFilter===pi&&(e.minFilter=qe),new ah(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,n,s){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},hl=new N,M0=new N,w0=new te,Ni=class{constructor(t=new N(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=hl.subVectors(n,e).cross(M0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(hl),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||w0.getNormalMatrix(t),s=this.coplanarPoint(hl).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ss=new vi,na=new N,Ra=class{constructor(t=new Ni,e=new Ni,n=new Ni,s=new Ni,r=new Ni,a=new Ni){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=zi){let n=this.planes,s=t.elements,r=s[0],a=s[1],o=s[2],c=s[3],h=s[4],f=s[5],u=s[6],l=s[7],d=s[8],v=s[9],x=s[10],p=s[11],m=s[12],S=s[13],b=s[14],y=s[15];if(n[0].setComponents(c-r,l-h,p-d,y-m).normalize(),n[1].setComponents(c+r,l+h,p+d,y+m).normalize(),n[2].setComponents(c+a,l+f,p+v,y+S).normalize(),n[3].setComponents(c-a,l-f,p-v,y-S).normalize(),n[4].setComponents(c-o,l-u,p-x,y-b).normalize(),e===zi)n[5].setComponents(c+o,l+u,p+x,y+b).normalize();else if(e===xa)n[5].setComponents(o,u,x,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ss.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ss.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ss)}intersectsSprite(t){return Ss.center.set(0,0,0),Ss.radius=.7071067811865476,Ss.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ss)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(na.x=s.normal.x>0?t.max.x:t.min.x,na.y=s.normal.y>0?t.max.y:t.min.y,na.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(na)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function hd(){let i=null,t=!1,e=null,n=null;function s(r,a){e(r,a),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function S0(i){let t=new WeakMap;function e(o,c){let h=o.array,f=o.usage,u=h.byteLength,l=i.createBuffer();i.bindBuffer(c,l),i.bufferData(c,h,f),o.onUploadCallback();let d;if(h instanceof Float32Array)d=i.FLOAT;else if(h instanceof Uint16Array)o.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)d=i.SHORT;else if(h instanceof Uint32Array)d=i.UNSIGNED_INT;else if(h instanceof Int32Array)d=i.INT;else if(h instanceof Int8Array)d=i.BYTE;else if(h instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:l,type:d,bytesPerElement:h.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,c,h){let f=c.array,u=c.updateRanges;if(i.bindBuffer(h,o),u.length===0)i.bufferSubData(h,0,f);else{u.sort((d,v)=>d.start-v.start);let l=0;for(let d=1;d<u.length;d++){let v=u[l],x=u[d];x.start<=v.start+v.count+1?v.count=Math.max(v.count,x.start+x.count-v.start):(++l,u[l]=x)}u.length=l+1;for(let d=0,v=u.length;d<v;d++){let x=u[d];i.bufferSubData(h,x.start*f.BYTES_PER_ELEMENT,f,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=t.get(o);c&&(i.deleteBuffer(c.buffer),t.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let f=t.get(o);(!f||f.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let h=t.get(o);if(h===void 0)t.set(o,e(o,c));else if(h.version<o.version){if(h.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,o,c),h.version=o.version}}return{get:s,remove:r,update:a}}var fo=class i extends se{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),c=Math.floor(s),h=o+1,f=c+1,u=t/o,l=e/c,d=[],v=[],x=[],p=[];for(let m=0;m<f;m++){let S=m*l-a;for(let b=0;b<h;b++){let y=b*u-r;v.push(y,-S,0),x.push(0,0,1),p.push(b/o),p.push(1-m/c)}}for(let m=0;m<c;m++)for(let S=0;S<o;S++){let b=S+h*m,y=S+h*(m+1),P=S+1+h*(m+1),w=S+1+h*m;d.push(b,y,w),d.push(y,P,w)}this.setIndex(d),this.setAttribute("position",new ce(v,3)),this.setAttribute("normal",new ce(x,3)),this.setAttribute("uv",new ce(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},T0=`#ifdef USE_ALPHAHASH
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
}`,ie={alphahash_fragment:T0,alphahash_pars_fragment:A0,alphamap_fragment:E0,alphamap_pars_fragment:R0,alphatest_fragment:C0,alphatest_pars_fragment:P0,aomap_fragment:I0,aomap_pars_fragment:L0,batching_pars_vertex:D0,batching_vertex:U0,begin_vertex:N0,beginnormal_vertex:z0,bsdfs:F0,iridescence_fragment:O0,bumpmap_pars_fragment:B0,clipping_planes_fragment:k0,clipping_planes_pars_fragment:V0,clipping_planes_pars_vertex:G0,clipping_planes_vertex:H0,color_fragment:W0,color_pars_fragment:q0,color_pars_vertex:X0,color_vertex:Y0,common:Z0,cube_uv_reflection_fragment:$0,defaultnormal_vertex:K0,displacementmap_pars_vertex:J0,displacementmap_vertex:Q0,emissivemap_fragment:j0,emissivemap_pars_fragment:t1,colorspace_fragment:e1,colorspace_pars_fragment:n1,envmap_fragment:i1,envmap_common_pars_fragment:s1,envmap_pars_fragment:r1,envmap_pars_vertex:o1,envmap_physical_pars_fragment:v1,envmap_vertex:a1,fog_vertex:c1,fog_pars_vertex:l1,fog_fragment:h1,fog_pars_fragment:u1,gradientmap_pars_fragment:f1,lightmap_pars_fragment:d1,lights_lambert_fragment:p1,lights_lambert_pars_fragment:m1,lights_pars_begin:g1,lights_toon_fragment:x1,lights_toon_pars_fragment:y1,lights_phong_fragment:_1,lights_phong_pars_fragment:b1,lights_physical_fragment:M1,lights_physical_pars_fragment:w1,lights_fragment_begin:S1,lights_fragment_maps:T1,lights_fragment_end:A1,logdepthbuf_fragment:E1,logdepthbuf_pars_fragment:R1,logdepthbuf_pars_vertex:C1,logdepthbuf_vertex:P1,map_fragment:I1,map_pars_fragment:L1,map_particle_fragment:D1,map_particle_pars_fragment:U1,metalnessmap_fragment:N1,metalnessmap_pars_fragment:z1,morphinstance_vertex:F1,morphcolor_vertex:O1,morphnormal_vertex:B1,morphtarget_pars_vertex:k1,morphtarget_vertex:V1,normal_fragment_begin:G1,normal_fragment_maps:H1,normal_pars_fragment:W1,normal_pars_vertex:q1,normal_vertex:X1,normalmap_pars_fragment:Y1,clearcoat_normal_fragment_begin:Z1,clearcoat_normal_fragment_maps:$1,clearcoat_pars_fragment:K1,iridescence_pars_fragment:J1,opaque_fragment:Q1,packing:j1,premultiplied_alpha_fragment:tg,project_vertex:eg,dithering_fragment:ng,dithering_pars_fragment:ig,roughnessmap_fragment:sg,roughnessmap_pars_fragment:rg,shadowmap_pars_fragment:og,shadowmap_pars_vertex:ag,shadowmap_vertex:cg,shadowmask_pars_fragment:lg,skinbase_vertex:hg,skinning_pars_vertex:ug,skinning_vertex:fg,skinnormal_vertex:dg,specularmap_fragment:pg,specularmap_pars_fragment:mg,tonemapping_fragment:gg,tonemapping_pars_fragment:vg,transmission_fragment:xg,transmission_pars_fragment:yg,uv_pars_fragment:_g,uv_pars_vertex:bg,uv_vertex:Mg,worldpos_vertex:wg,background_vert:Sg,background_frag:Tg,backgroundCube_vert:Ag,backgroundCube_frag:Eg,cube_vert:Rg,cube_frag:Cg,depth_vert:Pg,depth_frag:Ig,distanceRGBA_vert:Lg,distanceRGBA_frag:Dg,equirect_vert:Ug,equirect_frag:Ng,linedashed_vert:zg,linedashed_frag:Fg,meshbasic_vert:Og,meshbasic_frag:Bg,meshlambert_vert:kg,meshlambert_frag:Vg,meshmatcap_vert:Gg,meshmatcap_frag:Hg,meshnormal_vert:Wg,meshnormal_frag:qg,meshphong_vert:Xg,meshphong_frag:Yg,meshphysical_vert:Zg,meshphysical_frag:$g,meshtoon_vert:Kg,meshtoon_frag:Jg,points_vert:Qg,points_frag:jg,shadow_vert:tv,shadow_frag:ev,sprite_vert:nv,sprite_frag:iv},St={common:{diffuse:{value:new ye(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new te},alphaMap:{value:null},alphaMapTransform:{value:new te},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new te}},envmap:{envMap:{value:null},envMapRotation:{value:new te},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new te}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new te}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new te},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new te},normalScale:{value:new Ct(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new te},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new te}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new te}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new te}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ye(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ye(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new te},alphaTest:{value:0},uvTransform:{value:new te}},sprite:{diffuse:{value:new ye(16777215)},opacity:{value:1},center:{value:new Ct(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new te},alphaMap:{value:null},alphaMapTransform:{value:new te},alphaTest:{value:0}}},fi={basic:{uniforms:mn([St.common,St.specularmap,St.envmap,St.aomap,St.lightmap,St.fog]),vertexShader:ie.meshbasic_vert,fragmentShader:ie.meshbasic_frag},lambert:{uniforms:mn([St.common,St.specularmap,St.envmap,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.fog,St.lights,{emissive:{value:new ye(0)}}]),vertexShader:ie.meshlambert_vert,fragmentShader:ie.meshlambert_frag},phong:{uniforms:mn([St.common,St.specularmap,St.envmap,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.fog,St.lights,{emissive:{value:new ye(0)},specular:{value:new ye(1118481)},shininess:{value:30}}]),vertexShader:ie.meshphong_vert,fragmentShader:ie.meshphong_frag},standard:{uniforms:mn([St.common,St.envmap,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.roughnessmap,St.metalnessmap,St.fog,St.lights,{emissive:{value:new ye(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ie.meshphysical_vert,fragmentShader:ie.meshphysical_frag},toon:{uniforms:mn([St.common,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.gradientmap,St.fog,St.lights,{emissive:{value:new ye(0)}}]),vertexShader:ie.meshtoon_vert,fragmentShader:ie.meshtoon_frag},matcap:{uniforms:mn([St.common,St.bumpmap,St.normalmap,St.displacementmap,St.fog,{matcap:{value:null}}]),vertexShader:ie.meshmatcap_vert,fragmentShader:ie.meshmatcap_frag},points:{uniforms:mn([St.points,St.fog]),vertexShader:ie.points_vert,fragmentShader:ie.points_frag},dashed:{uniforms:mn([St.common,St.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ie.linedashed_vert,fragmentShader:ie.linedashed_frag},depth:{uniforms:mn([St.common,St.displacementmap]),vertexShader:ie.depth_vert,fragmentShader:ie.depth_frag},normal:{uniforms:mn([St.common,St.bumpmap,St.normalmap,St.displacementmap,{opacity:{value:1}}]),vertexShader:ie.meshnormal_vert,fragmentShader:ie.meshnormal_frag},sprite:{uniforms:mn([St.sprite,St.fog]),vertexShader:ie.sprite_vert,fragmentShader:ie.sprite_frag},background:{uniforms:{uvTransform:{value:new te},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ie.background_vert,fragmentShader:ie.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new te}},vertexShader:ie.backgroundCube_vert,fragmentShader:ie.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ie.cube_vert,fragmentShader:ie.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ie.equirect_vert,fragmentShader:ie.equirect_frag},distanceRGBA:{uniforms:mn([St.common,St.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ie.distanceRGBA_vert,fragmentShader:ie.distanceRGBA_frag},shadow:{uniforms:mn([St.lights,St.fog,{color:{value:new ye(0)},opacity:{value:1}}]),vertexShader:ie.shadow_vert,fragmentShader:ie.shadow_frag}};fi.physical={uniforms:mn([fi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new te},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new te},clearcoatNormalScale:{value:new Ct(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new te},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new te},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new te},sheen:{value:0},sheenColor:{value:new ye(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new te},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new te},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new te},transmissionSamplerSize:{value:new Ct},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new te},attenuationDistance:{value:0},attenuationColor:{value:new ye(0)},specularColor:{value:new ye(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new te},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new te},anisotropyVector:{value:new Ct},anisotropyMap:{value:null},anisotropyMapTransform:{value:new te}}]),vertexShader:ie.meshphysical_vert,fragmentShader:ie.meshphysical_frag};var ia={r:0,b:0,g:0},Ts=new Tn,sv=new re;function rv(i,t,e,n,s,r,a){let o=new ye(0),c=r===!0?0:1,h,f,u=null,l=0,d=null;function v(S){let b=S.isScene===!0?S.background:null;return b&&b.isTexture&&(b=(S.backgroundBlurriness>0?e:t).get(b)),b}function x(S){let b=!1,y=v(S);y===null?m(o,c):y&&y.isColor&&(m(y,1),b=!0);let P=i.xr.getEnvironmentBlendMode();P==="additive"?n.buffers.color.setClear(0,0,0,1,a):P==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||b)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function p(S,b){let y=v(b);y&&(y.isCubeTexture||y.mapping===Wa)?(f===void 0&&(f=new Ee(new Ds(1,1,1),new ri({name:"BackgroundCubeMaterial",uniforms:xr(fi.backgroundCube.uniforms),vertexShader:fi.backgroundCube.vertexShader,fragmentShader:fi.backgroundCube.fragmentShader,side:Sn,depthTest:!1,depthWrite:!1,fog:!1})),f.geometry.deleteAttribute("normal"),f.geometry.deleteAttribute("uv"),f.onBeforeRender=function(P,w,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(f.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(f)),Ts.copy(b.backgroundRotation),Ts.x*=-1,Ts.y*=-1,Ts.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Ts.y*=-1,Ts.z*=-1),f.material.uniforms.envMap.value=y,f.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,f.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,f.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,f.material.uniforms.backgroundRotation.value.setFromMatrix4(sv.makeRotationFromEuler(Ts)),f.material.toneMapped=ge.getTransfer(y.colorSpace)!==Ce,(u!==y||l!==y.version||d!==i.toneMapping)&&(f.material.needsUpdate=!0,u=y,l=y.version,d=i.toneMapping),f.layers.enableAll(),S.unshift(f,f.geometry,f.material,0,0,null)):y&&y.isTexture&&(h===void 0&&(h=new Ee(new fo(2,2),new ri({name:"BackgroundMaterial",uniforms:xr(fi.background.uniforms),vertexShader:fi.background.vertexShader,fragmentShader:fi.background.fragmentShader,side:os,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),Object.defineProperty(h.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(h)),h.material.uniforms.t2D.value=y,h.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,h.material.toneMapped=ge.getTransfer(y.colorSpace)!==Ce,y.matrixAutoUpdate===!0&&y.updateMatrix(),h.material.uniforms.uvTransform.value.copy(y.matrix),(u!==y||l!==y.version||d!==i.toneMapping)&&(h.material.needsUpdate=!0,u=y,l=y.version,d=i.toneMapping),h.layers.enableAll(),S.unshift(h,h.geometry,h.material,0,0,null))}function m(S,b){S.getRGB(ia,ld(i)),n.buffers.color.setClear(ia.r,ia.g,ia.b,b,a)}return{getClearColor:function(){return o},setClearColor:function(S,b=1){o.set(S),c=b,m(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(S){c=S,m(o,c)},render:x,addToRenderList:p}}function ov(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=l(null),r=s,a=!1;function o(_,T,L,E,z){let O=!1,U=u(E,L,T);r!==U&&(r=U,h(r.object)),O=d(_,E,L,z),O&&v(_,E,L,z),z!==null&&t.update(z,i.ELEMENT_ARRAY_BUFFER),(O||a)&&(a=!1,y(_,T,L,E),z!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(z).buffer))}function c(){return i.createVertexArray()}function h(_){return i.bindVertexArray(_)}function f(_){return i.deleteVertexArray(_)}function u(_,T,L){let E=L.wireframe===!0,z=n[_.id];z===void 0&&(z={},n[_.id]=z);let O=z[T.id];O===void 0&&(O={},z[T.id]=O);let U=O[E];return U===void 0&&(U=l(c()),O[E]=U),U}function l(_){let T=[],L=[],E=[];for(let z=0;z<e;z++)T[z]=0,L[z]=0,E[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:T,enabledAttributes:L,attributeDivisors:E,object:_,attributes:{},index:null}}function d(_,T,L,E){let z=r.attributes,O=T.attributes,U=0,X=L.getAttributes();for(let B in X)if(X[B].location>=0){let ct=z[B],ft=O[B];if(ft===void 0&&(B==="instanceMatrix"&&_.instanceMatrix&&(ft=_.instanceMatrix),B==="instanceColor"&&_.instanceColor&&(ft=_.instanceColor)),ct===void 0||ct.attribute!==ft||ft&&ct.data!==ft.data)return!0;U++}return r.attributesNum!==U||r.index!==E}function v(_,T,L,E){let z={},O=T.attributes,U=0,X=L.getAttributes();for(let B in X)if(X[B].location>=0){let ct=O[B];ct===void 0&&(B==="instanceMatrix"&&_.instanceMatrix&&(ct=_.instanceMatrix),B==="instanceColor"&&_.instanceColor&&(ct=_.instanceColor));let ft={};ft.attribute=ct,ct&&ct.data&&(ft.data=ct.data),z[B]=ft,U++}r.attributes=z,r.attributesNum=U,r.index=E}function x(){let _=r.newAttributes;for(let T=0,L=_.length;T<L;T++)_[T]=0}function p(_){m(_,0)}function m(_,T){let L=r.newAttributes,E=r.enabledAttributes,z=r.attributeDivisors;L[_]=1,E[_]===0&&(i.enableVertexAttribArray(_),E[_]=1),z[_]!==T&&(i.vertexAttribDivisor(_,T),z[_]=T)}function S(){let _=r.newAttributes,T=r.enabledAttributes;for(let L=0,E=T.length;L<E;L++)T[L]!==_[L]&&(i.disableVertexAttribArray(L),T[L]=0)}function b(_,T,L,E,z,O,U){U===!0?i.vertexAttribIPointer(_,T,L,z,O):i.vertexAttribPointer(_,T,L,E,z,O)}function y(_,T,L,E){x();let z=E.attributes,O=L.getAttributes(),U=T.defaultAttributeValues;for(let X in O){let B=O[X];if(B.location>=0){let st=z[X];if(st===void 0&&(X==="instanceMatrix"&&_.instanceMatrix&&(st=_.instanceMatrix),X==="instanceColor"&&_.instanceColor&&(st=_.instanceColor)),st!==void 0){let ct=st.normalized,ft=st.itemSize,At=t.get(st);if(At===void 0)continue;let Ft=At.buffer,tt=At.type,K=At.bytesPerElement,pt=tt===i.INT||tt===i.UNSIGNED_INT||st.gpuType===Gh;if(st.isInterleavedBufferAttribute){let it=st.data,Mt=it.stride,Ot=st.offset;if(it.isInstancedInterleavedBuffer){for(let Nt=0;Nt<B.locationSize;Nt++)m(B.location+Nt,it.meshPerAttribute);_.isInstancedMesh!==!0&&E._maxInstanceCount===void 0&&(E._maxInstanceCount=it.meshPerAttribute*it.count)}else for(let Nt=0;Nt<B.locationSize;Nt++)p(B.location+Nt);i.bindBuffer(i.ARRAY_BUFFER,Ft);for(let Nt=0;Nt<B.locationSize;Nt++)b(B.location+Nt,ft/B.locationSize,tt,ct,Mt*K,(Ot+ft/B.locationSize*Nt)*K,pt)}else{if(st.isInstancedBufferAttribute){for(let it=0;it<B.locationSize;it++)m(B.location+it,st.meshPerAttribute);_.isInstancedMesh!==!0&&E._maxInstanceCount===void 0&&(E._maxInstanceCount=st.meshPerAttribute*st.count)}else for(let it=0;it<B.locationSize;it++)p(B.location+it);i.bindBuffer(i.ARRAY_BUFFER,Ft);for(let it=0;it<B.locationSize;it++)b(B.location+it,ft/B.locationSize,tt,ct,ft*K,ft/B.locationSize*it*K,pt)}}else if(U!==void 0){let ct=U[X];if(ct!==void 0)switch(ct.length){case 2:i.vertexAttrib2fv(B.location,ct);break;case 3:i.vertexAttrib3fv(B.location,ct);break;case 4:i.vertexAttrib4fv(B.location,ct);break;default:i.vertexAttrib1fv(B.location,ct)}}}}S()}function P(){I();for(let _ in n){let T=n[_];for(let L in T){let E=T[L];for(let z in E)f(E[z].object),delete E[z];delete T[L]}delete n[_]}}function w(_){if(n[_.id]===void 0)return;let T=n[_.id];for(let L in T){let E=T[L];for(let z in E)f(E[z].object),delete E[z];delete T[L]}delete n[_.id]}function A(_){for(let T in n){let L=n[T];if(L[_.id]===void 0)continue;let E=L[_.id];for(let z in E)f(E[z].object),delete E[z];delete L[_.id]}}function I(){M(),a=!0,r!==s&&(r=s,h(r.object))}function M(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:I,resetDefaultState:M,dispose:P,releaseStatesOfGeometry:w,releaseStatesOfProgram:A,initAttributes:x,enableAttribute:p,disableUnusedAttributes:S}}function av(i,t,e){let n;function s(h){n=h}function r(h,f){i.drawArrays(n,h,f),e.update(f,n,1)}function a(h,f,u){u!==0&&(i.drawArraysInstanced(n,h,f,u),e.update(f,n,u))}function o(h,f,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,h,0,f,0,u);let d=0;for(let v=0;v<u;v++)d+=f[v];e.update(d,n,1)}function c(h,f,u,l){if(u===0)return;let d=t.get("WEBGL_multi_draw");if(d===null)for(let v=0;v<h.length;v++)a(h[v],f[v],l[v]);else{d.multiDrawArraysInstancedWEBGL(n,h,0,f,0,l,0,u);let v=0;for(let x=0;x<u;x++)v+=f[x]*l[x];e.update(v,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function cv(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let A=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(A){return!(A!==gn&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(A){let I=A===xo&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(A!==In&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==mi&&!I)}function c(A){if(A==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=e.precision!==void 0?e.precision:"highp",f=c(h);f!==h&&(console.warn("THREE.WebGLRenderer:",h,"not supported, using",f,"instead."),h=f);let u=e.logarithmicDepthBuffer===!0,l=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),S=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),b=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),P=v>0,w=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:h,logarithmicDepthBuffer:u,reverseDepthBuffer:l,maxTextures:d,maxVertexTextures:v,maxTextureSize:x,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:S,maxVaryings:b,maxFragmentUniforms:y,vertexTextures:P,maxSamples:w}}function lv(i){let t=this,e=null,n=0,s=!1,r=!1,a=new Ni,o=new te,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,l){let d=u.length!==0||l||n!==0||s;return s=l,n=u.length,d},this.beginShadows=function(){r=!0,f(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,l){e=f(u,l,0)},this.setState=function(u,l,d){let v=u.clippingPlanes,x=u.clipIntersection,p=u.clipShadows,m=i.get(u);if(!s||v===null||v.length===0||r&&!p)r?f(null):h();else{let S=r?0:n,b=S*4,y=m.clippingState||null;c.value=y,y=f(v,l,b,d);for(let P=0;P!==b;++P)y[P]=e[P];m.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=S}};function h(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function f(u,l,d,v){let x=u!==null?u.length:0,p=null;if(x!==0){if(p=c.value,v!==!0||p===null){let m=d+x*4,S=l.matrixWorldInverse;o.getNormalMatrix(S),(p===null||p.length<m)&&(p=new Float32Array(m));for(let b=0,y=d;b!==x;++b,y+=4)a.copy(u[b]).applyMatrix4(S,o),a.normal.toArray(p,y),p[y+3]=a.constant}c.value=p,c.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,p}}function hv(i){let t=new WeakMap;function e(a,o){return o===El?a.mapping=pr:o===Rl&&(a.mapping=mr),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===El||o===Rl)if(t.has(a)){let c=t.get(a).texture;return e(c,a.mapping)}else{let c=a.image;if(c&&c.height>0){let h=new ch(c.height);return h.fromEquirectangularTexture(i,a),t.set(a,h),a.addEventListener("dispose",s),e(h.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let c=t.get(o);c!==void 0&&(t.delete(o),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var po=class extends yr{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let h=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=h*this.view.offsetX,a=r+h*this.view.width,o-=f*this.view.offsetY,c=o-f*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},cr=4,yf=[.125,.215,.35,.446,.526,.582],Ps=20,ul=new po,_f=new ye,fl=null,dl=0,pl=0,ml=!1,Es=(1+Math.sqrt(5))/2,or=1/Es,bf=[new N(-Es,or,0),new N(Es,or,0),new N(-or,0,Es),new N(or,0,Es),new N(0,Es,-or),new N(0,Es,or),new N(-1,1,-1),new N(1,1,-1),new N(-1,1,1),new N(1,1,1)],Ca=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){fl=this._renderer.getRenderTarget(),dl=this._renderer.getActiveCubeFace(),pl=this._renderer.getActiveMipmapLevel(),ml=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Sf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=wf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(fl,dl,pl),this._renderer.xr.enabled=ml,t.scissorTest=!1,sa(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===pr||t.mapping===mr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),fl=this._renderer.getRenderTarget(),dl=this._renderer.getActiveCubeFace(),pl=this._renderer.getActiveMipmapLevel(),ml=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:qe,minFilter:qe,generateMipmaps:!1,type:xo,format:gn,colorSpace:ls,depthBuffer:!1},s=Mf(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Mf(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=uv(r)),this._blurMaterial=fv(r,t,e)}return s}_compileMaterial(t){let e=new Ee(this._lodPlanes[0],t);this._renderer.compile(e,ul)}_sceneToCubeUV(t,e,n,s){let o=new un(90,1,e,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],f=this._renderer,u=f.autoClear,l=f.toneMapping;f.getClearColor(_f),f.toneMapping=gi,f.autoClear=!1;let d=new Sa({name:"PMREM.Background",side:Sn,depthWrite:!1,depthTest:!1}),v=new Ee(new Ds,d),x=!1,p=t.background;p?p.isColor&&(d.color.copy(p),t.background=null,x=!0):(d.color.copy(_f),x=!0);for(let m=0;m<6;m++){let S=m%3;S===0?(o.up.set(0,c[m],0),o.lookAt(h[m],0,0)):S===1?(o.up.set(0,0,c[m]),o.lookAt(0,h[m],0)):(o.up.set(0,c[m],0),o.lookAt(0,0,h[m]));let b=this._cubeSize;sa(s,S*b,m>2?b:0,b,b),f.setRenderTarget(s),x&&f.render(v,o),f.render(t,o)}v.geometry.dispose(),v.material.dispose(),f.toneMapping=l,f.autoClear=u,t.background=p}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===pr||t.mapping===mr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Sf()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=wf());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new Ee(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;let c=this._cubeSize;sa(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(a,ul)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=bf[(s-r-1)%bf.length];this._blur(t,r-1,r,a,o)}e.autoClear=n}_blur(t,e,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,s,"latitudinal",r),this._halfBlur(a,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,a,o){let c=this._renderer,h=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let f=3,u=new Ee(this._lodPlanes[s],h),l=h.uniforms,d=this._sizeLods[n]-1,v=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Ps-1),x=r/v,p=isFinite(r)?1+Math.floor(f*x):Ps;p>Ps&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${Ps}`);let m=[],S=0;for(let A=0;A<Ps;++A){let I=A/x,M=Math.exp(-I*I/2);m.push(M),A===0?S+=M:A<p&&(S+=2*M)}for(let A=0;A<m.length;A++)m[A]=m[A]/S;l.envMap.value=t.texture,l.samples.value=p,l.weights.value=m,l.latitudinal.value=a==="latitudinal",o&&(l.poleAxis.value=o);let{_lodMax:b}=this;l.dTheta.value=v,l.mipInt.value=b-n;let y=this._sizeLods[s],P=3*y*(s>b-cr?s-b+cr:0),w=4*(this._cubeSize-y);sa(e,P,w,3*y,2*y),c.setRenderTarget(e),c.render(u,ul)}};function uv(i){let t=[],e=[],n=[],s=i,r=i-cr+1+yf.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);e.push(o);let c=1/o;a>i-cr?c=yf[a-i+cr-1]:a===0&&(c=0),n.push(c);let h=1/(o-2),f=-h,u=1+h,l=[f,f,u,f,u,u,f,f,u,u,f,u],d=6,v=6,x=3,p=2,m=1,S=new Float32Array(x*v*d),b=new Float32Array(p*v*d),y=new Float32Array(m*v*d);for(let w=0;w<d;w++){let A=w%3*2/3-1,I=w>2?0:-1,M=[A,I,0,A+2/3,I,0,A+2/3,I+1,0,A,I,0,A+2/3,I+1,0,A,I+1,0];S.set(M,x*v*w),b.set(l,p*v*w);let _=[w,w,w,w,w,w];y.set(_,m*v*w)}let P=new se;P.setAttribute("position",new kt(S,x)),P.setAttribute("uv",new kt(b,p)),P.setAttribute("faceIndex",new kt(y,m)),t.push(P),s>cr&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Mf(i,t,e){let n=new Ln(i,t,e);return n.texture.mapping=Wa,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function sa(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function fv(i,t,e){let n=new Float32Array(Ps),s=new N(0,1,0);return new ri({name:"SphericalGaussianBlur",defines:{n:Ps,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:$h(),fragmentShader:`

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
	`}function dv(i){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){let c=o.mapping,h=c===El||c===Rl,f=c===pr||c===mr;if(h||f){let u=t.get(o),l=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==l)return e===null&&(e=new Ca(i)),u=h?e.fromEquirectangular(o,u):e.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),u.texture;if(u!==void 0)return u.texture;{let d=o.image;return h&&d&&d.height>0||f&&d&&s(d)?(e===null&&(e=new Ca(i)),u=h?e.fromEquirectangular(o):e.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),o.addEventListener("dispose",r),u.texture):null}}}return o}function s(o){let c=0,h=6;for(let f=0;f<h;f++)o[f]!==void 0&&c++;return c===h}function r(o){let c=o.target;c.removeEventListener("dispose",r);let h=t.get(c);h!==void 0&&(t.delete(c),h.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function pv(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&no("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function mv(i,t,e,n){let s={},r=new WeakMap;function a(u){let l=u.target;l.index!==null&&t.remove(l.index);for(let v in l.attributes)t.remove(l.attributes[v]);for(let v in l.morphAttributes){let x=l.morphAttributes[v];for(let p=0,m=x.length;p<m;p++)t.remove(x[p])}l.removeEventListener("dispose",a),delete s[l.id];let d=r.get(l);d&&(t.remove(d),r.delete(l)),n.releaseStatesOfGeometry(l),l.isInstancedBufferGeometry===!0&&delete l._maxInstanceCount,e.memory.geometries--}function o(u,l){return s[l.id]===!0||(l.addEventListener("dispose",a),s[l.id]=!0,e.memory.geometries++),l}function c(u){let l=u.attributes;for(let v in l)t.update(l[v],i.ARRAY_BUFFER);let d=u.morphAttributes;for(let v in d){let x=d[v];for(let p=0,m=x.length;p<m;p++)t.update(x[p],i.ARRAY_BUFFER)}}function h(u){let l=[],d=u.index,v=u.attributes.position,x=0;if(d!==null){let S=d.array;x=d.version;for(let b=0,y=S.length;b<y;b+=3){let P=S[b+0],w=S[b+1],A=S[b+2];l.push(P,w,w,A,A,P)}}else if(v!==void 0){let S=v.array;x=v.version;for(let b=0,y=S.length/3-1;b<y;b+=3){let P=b+0,w=b+1,A=b+2;l.push(P,w,w,A,A,P)}}else return;let p=new(ad(l)?Aa:Ta)(l,1);p.version=x;let m=r.get(u);m&&t.remove(m),r.set(u,p)}function f(u){let l=r.get(u);if(l){let d=u.index;d!==null&&l.version<d.version&&h(u)}else h(u);return r.get(u)}return{get:o,update:c,getWireframeAttribute:f}}function gv(i,t,e){let n;function s(l){n=l}let r,a;function o(l){r=l.type,a=l.bytesPerElement}function c(l,d){i.drawElements(n,d,r,l*a),e.update(d,n,1)}function h(l,d,v){v!==0&&(i.drawElementsInstanced(n,d,r,l*a,v),e.update(d,n,v))}function f(l,d,v){if(v===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,l,0,v);let p=0;for(let m=0;m<v;m++)p+=d[m];e.update(p,n,1)}function u(l,d,v,x){if(v===0)return;let p=t.get("WEBGL_multi_draw");if(p===null)for(let m=0;m<l.length;m++)h(l[m]/a,d[m],x[m]);else{p.multiDrawElementsInstancedWEBGL(n,d,0,r,l,0,x,0,v);let m=0;for(let S=0;S<v;S++)m+=d[S]*x[S];e.update(m,n,1)}}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=h,this.renderMultiDraw=f,this.renderMultiDrawInstances=u}function vv(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function xv(i,t,e){let n=new WeakMap,s=new Me;function r(a,o,c){let h=a.morphTargetInfluences,f=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=f!==void 0?f.length:0,l=n.get(o);if(l===void 0||l.count!==u){let M=function(){A.dispose(),n.delete(o),o.removeEventListener("dispose",M)};l!==void 0&&l.texture.dispose();let d=o.morphAttributes.position!==void 0,v=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],S=o.morphAttributes.color||[],b=0;d===!0&&(b=1),v===!0&&(b=2),x===!0&&(b=3);let y=o.attributes.position.count*b,P=1;y>t.maxTextureSize&&(P=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let w=new Float32Array(y*P*4*u),A=new ho(w,y,P,u);A.type=mi,A.needsUpdate=!0;let I=b*4;for(let _=0;_<u;_++){let T=p[_],L=m[_],E=S[_],z=y*P*4*_;for(let O=0;O<T.count;O++){let U=O*I;d===!0&&(s.fromBufferAttribute(T,O),w[z+U+0]=s.x,w[z+U+1]=s.y,w[z+U+2]=s.z,w[z+U+3]=0),v===!0&&(s.fromBufferAttribute(L,O),w[z+U+4]=s.x,w[z+U+5]=s.y,w[z+U+6]=s.z,w[z+U+7]=0),x===!0&&(s.fromBufferAttribute(E,O),w[z+U+8]=s.x,w[z+U+9]=s.y,w[z+U+10]=s.z,w[z+U+11]=E.itemSize===4?s.w:1)}}l={count:u,texture:A,size:new Ct(y,P)},n.set(o,l),o.addEventListener("dispose",M)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let d=0;for(let x=0;x<h.length;x++)d+=h[x];let v=o.morphTargetsRelative?1:1-d;c.getUniforms().setValue(i,"morphTargetBaseInfluence",v),c.getUniforms().setValue(i,"morphTargetInfluences",h)}c.getUniforms().setValue(i,"morphTargetsTexture",l.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",l.size)}return{update:r}}function yv(i,t,e,n){let s=new WeakMap;function r(c){let h=n.render.frame,f=c.geometry,u=t.get(c,f);if(s.get(u)!==h&&(t.update(u),s.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),s.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,h))),c.isSkinnedMesh){let l=c.skeleton;s.get(l)!==h&&(l.update(),s.set(l,h))}return u}function a(){s=new WeakMap}function o(c){let h=c.target;h.removeEventListener("dispose",o),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:r,dispose:a}}var _r=class extends vn{constructor(t,e,n,s,r,a,o,c,h,f=hr){if(f!==hr&&f!==vr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&f===hr&&(n=Oi),n===void 0&&f===vr&&(n=gr),super(null,s,r,a,o,c,f,n,h),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:fn,this.minFilter=c!==void 0?c:fn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},ud=new vn,Tf=new _r(1,1),fd=new ho,dd=new uo,pd=new Ea,Af=[],Ef=[],Rf=new Float32Array(16),Cf=new Float32Array(9),Pf=new Float32Array(4);function Sr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Af[s];if(r===void 0&&(r=new Float32Array(s),Af[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function Xe(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Ye(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Ya(i,t){let e=Ef[t];e===void 0&&(e=new Int32Array(t),Ef[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function _v(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function bv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Xe(e,t))return;i.uniform2fv(this.addr,t),Ye(e,t)}}function Mv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Xe(e,t))return;i.uniform3fv(this.addr,t),Ye(e,t)}}function wv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Xe(e,t))return;i.uniform4fv(this.addr,t),Ye(e,t)}}function Sv(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Xe(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Ye(e,t)}else{if(Xe(e,n))return;Pf.set(n),i.uniformMatrix2fv(this.addr,!1,Pf),Ye(e,n)}}function Tv(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Xe(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Ye(e,t)}else{if(Xe(e,n))return;Cf.set(n),i.uniformMatrix3fv(this.addr,!1,Cf),Ye(e,n)}}function Av(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Xe(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Ye(e,t)}else{if(Xe(e,n))return;Rf.set(n),i.uniformMatrix4fv(this.addr,!1,Rf),Ye(e,n)}}function Ev(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Rv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Xe(e,t))return;i.uniform2iv(this.addr,t),Ye(e,t)}}function Cv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Xe(e,t))return;i.uniform3iv(this.addr,t),Ye(e,t)}}function Pv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Xe(e,t))return;i.uniform4iv(this.addr,t),Ye(e,t)}}function Iv(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Lv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Xe(e,t))return;i.uniform2uiv(this.addr,t),Ye(e,t)}}function Dv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Xe(e,t))return;i.uniform3uiv(this.addr,t),Ye(e,t)}}function Uv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Xe(e,t))return;i.uniform4uiv(this.addr,t),Ye(e,t)}}function Nv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Tf.compareFunction=Xa,r=Tf):r=ud,e.setTexture2D(t||r,s)}function zv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||dd,s)}function Fv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||pd,s)}function Ov(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||fd,s)}function Bv(i){switch(i){case 5126:return _v;case 35664:return bv;case 35665:return Mv;case 35666:return wv;case 35674:return Sv;case 35675:return Tv;case 35676:return Av;case 5124:case 35670:return Ev;case 35667:case 35671:return Rv;case 35668:case 35672:return Cv;case 35669:case 35673:return Pv;case 5125:return Iv;case 36294:return Lv;case 36295:return Dv;case 36296:return Uv;case 35678:case 36198:case 36298:case 36306:case 35682:return Nv;case 35679:case 36299:case 36307:return zv;case 35680:case 36300:case 36308:case 36293:return Fv;case 36289:case 36303:case 36311:case 36292:return Ov}}function kv(i,t){i.uniform1fv(this.addr,t)}function Vv(i,t){let e=Sr(t,this.size,2);i.uniform2fv(this.addr,e)}function Gv(i,t){let e=Sr(t,this.size,3);i.uniform3fv(this.addr,e)}function Hv(i,t){let e=Sr(t,this.size,4);i.uniform4fv(this.addr,e)}function Wv(i,t){let e=Sr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function qv(i,t){let e=Sr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Xv(i,t){let e=Sr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Yv(i,t){i.uniform1iv(this.addr,t)}function Zv(i,t){i.uniform2iv(this.addr,t)}function $v(i,t){i.uniform3iv(this.addr,t)}function Kv(i,t){i.uniform4iv(this.addr,t)}function Jv(i,t){i.uniform1uiv(this.addr,t)}function Qv(i,t){i.uniform2uiv(this.addr,t)}function jv(i,t){i.uniform3uiv(this.addr,t)}function tx(i,t){i.uniform4uiv(this.addr,t)}function ex(i,t,e){let n=this.cache,s=t.length,r=Ya(e,s);Xe(n,r)||(i.uniform1iv(this.addr,r),Ye(n,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||ud,r[a])}function nx(i,t,e){let n=this.cache,s=t.length,r=Ya(e,s);Xe(n,r)||(i.uniform1iv(this.addr,r),Ye(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||dd,r[a])}function ix(i,t,e){let n=this.cache,s=t.length,r=Ya(e,s);Xe(n,r)||(i.uniform1iv(this.addr,r),Ye(n,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||pd,r[a])}function sx(i,t,e){let n=this.cache,s=t.length,r=Ya(e,s);Xe(n,r)||(i.uniform1iv(this.addr,r),Ye(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||fd,r[a])}function rx(i){switch(i){case 5126:return kv;case 35664:return Vv;case 35665:return Gv;case 35666:return Hv;case 35674:return Wv;case 35675:return qv;case 35676:return Xv;case 5124:case 35670:return Yv;case 35667:case 35671:return Zv;case 35668:case 35672:return $v;case 35669:case 35673:return Kv;case 5125:return Jv;case 36294:return Qv;case 36295:return jv;case 36296:return tx;case 35678:case 36198:case 36298:case 36306:case 35682:return ex;case 35679:case 36299:case 36307:return nx;case 35680:case 36300:case 36308:case 36293:return ix;case 36289:case 36303:case 36311:case 36292:return sx}}var lh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Bv(e.type)}},hh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=rx(e.type)}},uh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},gl=/(\w+)(\])?(\[|\.)?/g;function If(i,t){i.seq.push(t),i.map[t.id]=t}function ox(i,t,e){let n=i.name,s=n.length;for(gl.lastIndex=0;;){let r=gl.exec(n),a=gl.lastIndex,o=r[1],c=r[2]==="]",h=r[3];if(c&&(o=o|0),h===void 0||h==="["&&a+2===s){If(e,h===void 0?new lh(o,i,t):new hh(o,i,t));break}else{let u=e.map[o];u===void 0&&(u=new uh(o),If(e,u)),e=u}}}var fr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);ox(r,a,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function Lf(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var ax=37297,cx=0;function lx(i,t){let e=i.split(`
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
#define LOW_PRECISION`),t}function Mx(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===$f?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===_m?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Ui&&(t="SHADOWMAP_TYPE_VSM"),t}function wx(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case pr:case mr:t="ENVMAP_TYPE_CUBE";break;case Wa:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Sx(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case mr:t="ENVMAP_MODE_REFRACTION";break}return t}function Tx(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Kf:t="ENVMAP_BLENDING_MULTIPLY";break;case Um:t="ENVMAP_BLENDING_MIX";break;case Nm:t="ENVMAP_BLENDING_ADD";break}return t}function Ax(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:n,maxMip:e}}function Ex(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,c=Mx(e),h=wx(e),f=Sx(e),u=Tx(e),l=Ax(e),d=px(e),v=mx(r),x=s.createProgram(),p,m,S=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v].filter(io).join(`
`),p.length>0&&(p+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v].filter(io).join(`
`),m.length>0&&(m+=`
`)):(p=[Of(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+f:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(io).join(`
`),m=[Of(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",e.envMap?"#define "+u:"",l?"#define CUBEUV_TEXEL_WIDTH "+l.texelWidth:"",l?"#define CUBEUV_TEXEL_HEIGHT "+l.texelHeight:"",l?"#define CUBEUV_MAX_MIP "+l.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==gi?"#define TONE_MAPPING":"",e.toneMapping!==gi?ie.tonemapping_pars_fragment:"",e.toneMapping!==gi?fx("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ie.colorspace_pars_fragment,ux("linearToOutputTexel",e.outputColorSpace),dx(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(io).join(`
`)),a=fh(a),a=Nf(a,e),a=zf(a,e),o=fh(o),o=Nf(o,e),o=zf(o,e),a=Ff(a),o=Ff(o),e.isRawShaderMaterial!==!0&&(S=`#version 300 es
`,p=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,m=["#define varying in",e.glslVersion===va?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===va?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let b=S+p+a,y=S+m+o,P=Lf(s,s.VERTEX_SHADER,b),w=Lf(s,s.FRAGMENT_SHADER,y);s.attachShader(x,P),s.attachShader(x,w),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function A(T){if(i.debug.checkShaderErrors){let L=s.getProgramInfoLog(x).trim(),E=s.getShaderInfoLog(P).trim(),z=s.getShaderInfoLog(w).trim(),O=!0,U=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(O=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,P,w);else{let X=Uf(s,P,"vertex"),B=Uf(s,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+L+`
`+X+`
`+B)}else L!==""?console.warn("THREE.WebGLProgram: Program Info Log:",L):(E===""||z==="")&&(U=!1);U&&(T.diagnostics={runnable:O,programLog:L,vertexShader:{log:E,prefix:p},fragmentShader:{log:z,prefix:m}})}s.deleteShader(P),s.deleteShader(w),I=new fr(s,x),M=gx(s,x)}let I;this.getUniforms=function(){return I===void 0&&A(this),I};let M;this.getAttributes=function(){return M===void 0&&A(this),M};let _=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return _===!1&&(_=s.getProgramParameter(x,ax)),_},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=cx++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=P,this.fragmentShader=w,this}var Rx=0,dh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new ph(t),e.set(t,n)),n}},ph=class{constructor(t){this.id=Rx++,this.code=t,this.usedTimes=0}};function Cx(i,t,e,n,s,r,a){let o=new wa,c=new dh,h=new Set,f=[],u=s.logarithmicDepthBuffer,l=s.vertexTextures,d=s.precision,v={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(M){return h.add(M),M===0?"uv":`uv${M}`}function p(M,_,T,L,E){let z=L.fog,O=E.geometry,U=M.isMeshStandardMaterial?L.environment:null,X=(M.isMeshStandardMaterial?e:t).get(M.envMap||U),B=X&&X.mapping===Wa?X.image.height:null,st=v[M.type];M.precision!==null&&(d=s.getMaxPrecision(M.precision),d!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",d,"instead."));let ct=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,ft=ct!==void 0?ct.length:0,At=0;O.morphAttributes.position!==void 0&&(At=1),O.morphAttributes.normal!==void 0&&(At=2),O.morphAttributes.color!==void 0&&(At=3);let Ft,tt,K,pt;if(st){let Kt=fi[st];Ft=Kt.vertexShader,tt=Kt.fragmentShader}else Ft=M.vertexShader,tt=M.fragmentShader,c.update(M),K=c.getVertexShaderID(M),pt=c.getFragmentShaderID(M);let it=i.getRenderTarget(),Mt=i.state.buffers.depth.getReversed(),Ot=E.isInstancedMesh===!0,Nt=E.isBatchedMesh===!0,ue=!!M.map,Zt=!!M.matcap,mt=!!X,V=!!M.aoMap,Ve=!!M.lightMap,jt=!!M.bumpMap,ee=!!M.normalMap,Bt=!!M.displacementMap,fe=!!M.emissiveMap,zt=!!M.metalnessMap,D=!!M.roughnessMap,R=M.anisotropy>0,Z=M.clearcoat>0,rt=M.dispersion>0,F=M.iridescence>0,k=M.sheen>0,et=M.transmission>0,j=R&&!!M.anisotropyMap,ot=Z&&!!M.clearcoatMap,Et=Z&&!!M.clearcoatNormalMap,at=Z&&!!M.clearcoatRoughnessMap,dt=F&&!!M.iridescenceMap,Rt=F&&!!M.iridescenceThicknessMap,yt=k&&!!M.sheenColorMap,wt=k&&!!M.sheenRoughnessMap,$t=!!M.specularMap,Ht=!!M.specularColorMap,le=!!M.specularIntensityMap,H=et&&!!M.transmissionMap,vt=et&&!!M.thicknessMap,Y=!!M.gradientMap,nt=!!M.alphaMap,ht=M.alphaTest>0,lt=!!M.alphaHash,Ut=!!M.extensions,ae=gi;M.toneMapped&&(it===null||it.isXRRenderTarget===!0)&&(ae=i.toneMapping);let oe={shaderID:st,shaderType:M.type,shaderName:M.name,vertexShader:Ft,fragmentShader:tt,defines:M.defines,customVertexShaderID:K,customFragmentShaderID:pt,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:d,batching:Nt,batchingColor:Nt&&E._colorsTexture!==null,instancing:Ot,instancingColor:Ot&&E.instanceColor!==null,instancingMorph:Ot&&E.morphTexture!==null,supportsVertexTextures:l,outputColorSpace:it===null?i.outputColorSpace:it.isXRRenderTarget===!0?it.texture.colorSpace:ls,alphaToCoverage:!!M.alphaToCoverage,map:ue,matcap:Zt,envMap:mt,envMapMode:mt&&X.mapping,envMapCubeUVHeight:B,aoMap:V,lightMap:Ve,bumpMap:jt,normalMap:ee,displacementMap:l&&Bt,emissiveMap:fe,normalMapObjectSpace:ee&&M.normalMapType===Ym,normalMapTangentSpace:ee&&M.normalMapType===Xm,metalnessMap:zt,roughnessMap:D,anisotropy:R,anisotropyMap:j,clearcoat:Z,clearcoatMap:ot,clearcoatNormalMap:Et,clearcoatRoughnessMap:at,dispersion:rt,iridescence:F,iridescenceMap:dt,iridescenceThicknessMap:Rt,sheen:k,sheenColorMap:yt,sheenRoughnessMap:wt,specularMap:$t,specularColorMap:Ht,specularIntensityMap:le,transmission:et,transmissionMap:H,thicknessMap:vt,gradientMap:Y,opaque:M.transparent===!1&&M.blending===lr&&M.alphaToCoverage===!1,alphaMap:nt,alphaTest:ht,alphaHash:lt,combine:M.combine,mapUv:ue&&x(M.map.channel),aoMapUv:V&&x(M.aoMap.channel),lightMapUv:Ve&&x(M.lightMap.channel),bumpMapUv:jt&&x(M.bumpMap.channel),normalMapUv:ee&&x(M.normalMap.channel),displacementMapUv:Bt&&x(M.displacementMap.channel),emissiveMapUv:fe&&x(M.emissiveMap.channel),metalnessMapUv:zt&&x(M.metalnessMap.channel),roughnessMapUv:D&&x(M.roughnessMap.channel),anisotropyMapUv:j&&x(M.anisotropyMap.channel),clearcoatMapUv:ot&&x(M.clearcoatMap.channel),clearcoatNormalMapUv:Et&&x(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:at&&x(M.clearcoatRoughnessMap.channel),iridescenceMapUv:dt&&x(M.iridescenceMap.channel),iridescenceThicknessMapUv:Rt&&x(M.iridescenceThicknessMap.channel),sheenColorMapUv:yt&&x(M.sheenColorMap.channel),sheenRoughnessMapUv:wt&&x(M.sheenRoughnessMap.channel),specularMapUv:$t&&x(M.specularMap.channel),specularColorMapUv:Ht&&x(M.specularColorMap.channel),specularIntensityMapUv:le&&x(M.specularIntensityMap.channel),transmissionMapUv:H&&x(M.transmissionMap.channel),thicknessMapUv:vt&&x(M.thicknessMap.channel),alphaMapUv:nt&&x(M.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&(ee||R),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,pointsUvs:E.isPoints===!0&&!!O.attributes.uv&&(ue||nt),fog:!!z,useFog:M.fog===!0,fogExp2:!!z&&z.isFogExp2,flatShading:M.flatShading===!0,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:Mt,skinning:E.isSkinnedMesh===!0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:ft,morphTextureStride:At,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbes:_.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:M.dithering,shadowMapEnabled:i.shadowMap.enabled&&T.length>0,shadowMapType:i.shadowMap.type,toneMapping:ae,decodeVideoTexture:ue&&M.map.isVideoTexture===!0&&ge.getTransfer(M.map.colorSpace)===Ce,decodeVideoTextureEmissive:fe&&M.emissiveMap.isVideoTexture===!0&&ge.getTransfer(M.emissiveMap.colorSpace)===Ce,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===Hn,flipSided:M.side===Sn,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:Ut&&M.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ut&&M.extensions.multiDraw===!0||Nt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return oe.vertexUv1s=h.has(1),oe.vertexUv2s=h.has(2),oe.vertexUv3s=h.has(3),h.clear(),oe}function m(M){let _=[];if(M.shaderID?_.push(M.shaderID):(_.push(M.customVertexShaderID),_.push(M.customFragmentShaderID)),M.defines!==void 0)for(let T in M.defines)_.push(T),_.push(M.defines[T]);return M.isRawShaderMaterial===!1&&(S(_,M),b(_,M),_.push(i.outputColorSpace)),_.push(M.customProgramCacheKey),_.join()}function S(M,_){M.push(_.precision),M.push(_.outputColorSpace),M.push(_.envMapMode),M.push(_.envMapCubeUVHeight),M.push(_.mapUv),M.push(_.alphaMapUv),M.push(_.lightMapUv),M.push(_.aoMapUv),M.push(_.bumpMapUv),M.push(_.normalMapUv),M.push(_.displacementMapUv),M.push(_.emissiveMapUv),M.push(_.metalnessMapUv),M.push(_.roughnessMapUv),M.push(_.anisotropyMapUv),M.push(_.clearcoatMapUv),M.push(_.clearcoatNormalMapUv),M.push(_.clearcoatRoughnessMapUv),M.push(_.iridescenceMapUv),M.push(_.iridescenceThicknessMapUv),M.push(_.sheenColorMapUv),M.push(_.sheenRoughnessMapUv),M.push(_.specularMapUv),M.push(_.specularColorMapUv),M.push(_.specularIntensityMapUv),M.push(_.transmissionMapUv),M.push(_.thicknessMapUv),M.push(_.combine),M.push(_.fogExp2),M.push(_.sizeAttenuation),M.push(_.morphTargetsCount),M.push(_.morphAttributeCount),M.push(_.numDirLights),M.push(_.numPointLights),M.push(_.numSpotLights),M.push(_.numSpotLightMaps),M.push(_.numHemiLights),M.push(_.numRectAreaLights),M.push(_.numDirLightShadows),M.push(_.numPointLightShadows),M.push(_.numSpotLightShadows),M.push(_.numSpotLightShadowsWithMaps),M.push(_.numLightProbes),M.push(_.shadowMapType),M.push(_.toneMapping),M.push(_.numClippingPlanes),M.push(_.numClipIntersection),M.push(_.depthPacking)}function b(M,_){o.disableAll(),_.supportsVertexTextures&&o.enable(0),_.instancing&&o.enable(1),_.instancingColor&&o.enable(2),_.instancingMorph&&o.enable(3),_.matcap&&o.enable(4),_.envMap&&o.enable(5),_.normalMapObjectSpace&&o.enable(6),_.normalMapTangentSpace&&o.enable(7),_.clearcoat&&o.enable(8),_.iridescence&&o.enable(9),_.alphaTest&&o.enable(10),_.vertexColors&&o.enable(11),_.vertexAlphas&&o.enable(12),_.vertexUv1s&&o.enable(13),_.vertexUv2s&&o.enable(14),_.vertexUv3s&&o.enable(15),_.vertexTangents&&o.enable(16),_.anisotropy&&o.enable(17),_.alphaHash&&o.enable(18),_.batching&&o.enable(19),_.dispersion&&o.enable(20),_.batchingColor&&o.enable(21),M.push(o.mask),o.disableAll(),_.fog&&o.enable(0),_.useFog&&o.enable(1),_.flatShading&&o.enable(2),_.logarithmicDepthBuffer&&o.enable(3),_.reverseDepthBuffer&&o.enable(4),_.skinning&&o.enable(5),_.morphTargets&&o.enable(6),_.morphNormals&&o.enable(7),_.morphColors&&o.enable(8),_.premultipliedAlpha&&o.enable(9),_.shadowMapEnabled&&o.enable(10),_.doubleSided&&o.enable(11),_.flipSided&&o.enable(12),_.useDepthPacking&&o.enable(13),_.dithering&&o.enable(14),_.transmission&&o.enable(15),_.sheen&&o.enable(16),_.opaque&&o.enable(17),_.pointsUvs&&o.enable(18),_.decodeVideoTexture&&o.enable(19),_.decodeVideoTextureEmissive&&o.enable(20),_.alphaToCoverage&&o.enable(21),M.push(o.mask)}function y(M){let _=v[M.type],T;if(_){let L=fi[_];T=y0.clone(L.uniforms)}else T=M.uniforms;return T}function P(M,_){let T;for(let L=0,E=f.length;L<E;L++){let z=f[L];if(z.cacheKey===_){T=z,++T.usedTimes;break}}return T===void 0&&(T=new Ex(i,_,M,r),f.push(T)),T}function w(M){if(--M.usedTimes===0){let _=f.indexOf(M);f[_]=f[f.length-1],f.pop(),M.destroy()}}function A(M){c.remove(M)}function I(){c.dispose()}return{getParameters:p,getProgramCacheKey:m,getUniforms:y,acquireProgram:P,releaseProgram:w,releaseShaderCache:A,programs:f,dispose:I}}function Px(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,c){i.get(a)[o]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Ix(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Bf(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function kf(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(u,l,d,v,x,p){let m=i[t];return m===void 0?(m={id:u.id,object:u,geometry:l,material:d,groupOrder:v,renderOrder:u.renderOrder,z:x,group:p},i[t]=m):(m.id=u.id,m.object=u,m.geometry=l,m.material=d,m.groupOrder=v,m.renderOrder=u.renderOrder,m.z=x,m.group=p),t++,m}function o(u,l,d,v,x,p){let m=a(u,l,d,v,x,p);d.transmission>0?n.push(m):d.transparent===!0?s.push(m):e.push(m)}function c(u,l,d,v,x,p){let m=a(u,l,d,v,x,p);d.transmission>0?n.unshift(m):d.transparent===!0?s.unshift(m):e.unshift(m)}function h(u,l){e.length>1&&e.sort(u||Ix),n.length>1&&n.sort(l||Bf),s.length>1&&s.sort(l||Bf)}function f(){for(let u=t,l=i.length;u<l;u++){let d=i[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:o,unshift:c,finish:f,sort:h}}function Lx(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new kf,i.set(n,[a])):s>=r.length?(a=new kf,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function Dx(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new N,color:new ye};break;case"SpotLight":e={position:new N,direction:new N,color:new ye,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new N,color:new ye,distance:0,decay:0};break;case"HemisphereLight":e={direction:new N,skyColor:new ye,groundColor:new ye};break;case"RectAreaLight":e={color:new ye,position:new N,halfWidth:new N,halfHeight:new N};break}return i[t.id]=e,e}}}function Ux(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ct};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ct};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ct,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Nx=0;function zx(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Fx(i){let t=new Dx,e=Ux(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)n.probe.push(new N);let s=new N,r=new re,a=new re;function o(h){let f=0,u=0,l=0;for(let M=0;M<9;M++)n.probe[M].set(0,0,0);let d=0,v=0,x=0,p=0,m=0,S=0,b=0,y=0,P=0,w=0,A=0;h.sort(zx);for(let M=0,_=h.length;M<_;M++){let T=h[M],L=T.color,E=T.intensity,z=T.distance,O=T.shadow&&T.shadow.map?T.shadow.map.texture:null;if(T.isAmbientLight)f+=L.r*E,u+=L.g*E,l+=L.b*E;else if(T.isLightProbe){for(let U=0;U<9;U++)n.probe[U].addScaledVector(T.sh.coefficients[U],E);A++}else if(T.isDirectionalLight){let U=t.get(T);if(U.color.copy(T.color).multiplyScalar(T.intensity),T.castShadow){let X=T.shadow,B=e.get(T);B.shadowIntensity=X.intensity,B.shadowBias=X.bias,B.shadowNormalBias=X.normalBias,B.shadowRadius=X.radius,B.shadowMapSize=X.mapSize,n.directionalShadow[d]=B,n.directionalShadowMap[d]=O,n.directionalShadowMatrix[d]=T.shadow.matrix,S++}n.directional[d]=U,d++}else if(T.isSpotLight){let U=t.get(T);U.position.setFromMatrixPosition(T.matrixWorld),U.color.copy(L).multiplyScalar(E),U.distance=z,U.coneCos=Math.cos(T.angle),U.penumbraCos=Math.cos(T.angle*(1-T.penumbra)),U.decay=T.decay,n.spot[x]=U;let X=T.shadow;if(T.map&&(n.spotLightMap[P]=T.map,P++,X.updateMatrices(T),T.castShadow&&w++),n.spotLightMatrix[x]=X.matrix,T.castShadow){let B=e.get(T);B.shadowIntensity=X.intensity,B.shadowBias=X.bias,B.shadowNormalBias=X.normalBias,B.shadowRadius=X.radius,B.shadowMapSize=X.mapSize,n.spotShadow[x]=B,n.spotShadowMap[x]=O,y++}x++}else if(T.isRectAreaLight){let U=t.get(T);U.color.copy(L).multiplyScalar(E),U.halfWidth.set(T.width*.5,0,0),U.halfHeight.set(0,T.height*.5,0),n.rectArea[p]=U,p++}else if(T.isPointLight){let U=t.get(T);if(U.color.copy(T.color).multiplyScalar(T.intensity),U.distance=T.distance,U.decay=T.decay,T.castShadow){let X=T.shadow,B=e.get(T);B.shadowIntensity=X.intensity,B.shadowBias=X.bias,B.shadowNormalBias=X.normalBias,B.shadowRadius=X.radius,B.shadowMapSize=X.mapSize,B.shadowCameraNear=X.camera.near,B.shadowCameraFar=X.camera.far,n.pointShadow[v]=B,n.pointShadowMap[v]=O,n.pointShadowMatrix[v]=T.shadow.matrix,b++}n.point[v]=U,v++}else if(T.isHemisphereLight){let U=t.get(T);U.skyColor.copy(T.color).multiplyScalar(E),U.groundColor.copy(T.groundColor).multiplyScalar(E),n.hemi[m]=U,m++}}p>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=St.LTC_FLOAT_1,n.rectAreaLTC2=St.LTC_FLOAT_2):(n.rectAreaLTC1=St.LTC_HALF_1,n.rectAreaLTC2=St.LTC_HALF_2)),n.ambient[0]=f,n.ambient[1]=u,n.ambient[2]=l;let I=n.hash;(I.directionalLength!==d||I.pointLength!==v||I.spotLength!==x||I.rectAreaLength!==p||I.hemiLength!==m||I.numDirectionalShadows!==S||I.numPointShadows!==b||I.numSpotShadows!==y||I.numSpotMaps!==P||I.numLightProbes!==A)&&(n.directional.length=d,n.spot.length=x,n.rectArea.length=p,n.point.length=v,n.hemi.length=m,n.directionalShadow.length=S,n.directionalShadowMap.length=S,n.pointShadow.length=b,n.pointShadowMap.length=b,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=S,n.pointShadowMatrix.length=b,n.spotLightMatrix.length=y+P-w,n.spotLightMap.length=P,n.numSpotLightShadowsWithMaps=w,n.numLightProbes=A,I.directionalLength=d,I.pointLength=v,I.spotLength=x,I.rectAreaLength=p,I.hemiLength=m,I.numDirectionalShadows=S,I.numPointShadows=b,I.numSpotShadows=y,I.numSpotMaps=P,I.numLightProbes=A,n.version=Nx++)}function c(h,f){let u=0,l=0,d=0,v=0,x=0,p=f.matrixWorldInverse;for(let m=0,S=h.length;m<S;m++){let b=h[m];if(b.isDirectionalLight){let y=n.directional[u];y.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(p),u++}else if(b.isSpotLight){let y=n.spot[d];y.position.setFromMatrixPosition(b.matrixWorld),y.position.applyMatrix4(p),y.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(p),d++}else if(b.isRectAreaLight){let y=n.rectArea[v];y.position.setFromMatrixPosition(b.matrixWorld),y.position.applyMatrix4(p),a.identity(),r.copy(b.matrixWorld),r.premultiply(p),a.extractRotation(r),y.halfWidth.set(b.width*.5,0,0),y.halfHeight.set(0,b.height*.5,0),y.halfWidth.applyMatrix4(a),y.halfHeight.applyMatrix4(a),v++}else if(b.isPointLight){let y=n.point[l];y.position.setFromMatrixPosition(b.matrixWorld),y.position.applyMatrix4(p),l++}else if(b.isHemisphereLight){let y=n.hemi[x];y.direction.setFromMatrixPosition(b.matrixWorld),y.direction.transformDirection(p),x++}}}return{setup:o,setupView:c,state:n}}function Vf(i){let t=new Fx(i),e=[],n=[];function s(f){h.camera=f,e.length=0,n.length=0}function r(f){e.push(f)}function a(f){n.push(f)}function o(){t.setup(e)}function c(f){t.setupView(e,f)}let h={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:h,setupLights:o,setupLightsView:c,pushLight:r,pushShadow:a}}function Ox(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new Vf(i),t.set(s,[o])):r>=a.length?(o=new Vf(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var mh=class extends Ls{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Wm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},gh=class extends Ls{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},Bx=`void main() {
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
}`;function Vx(i,t,e){let n=new Ra,s=new Ct,r=new Ct,a=new Me,o=new mh({depthPacking:qm}),c=new gh,h={},f=e.maxTextureSize,u={[os]:Sn,[Sn]:os,[Hn]:Hn},l=new ri({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ct},radius:{value:4}},vertexShader:Bx,fragmentShader:kx}),d=l.clone();d.defines.HORIZONTAL_PASS=1;let v=new se;v.setAttribute("position",new kt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Ee(v,l),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=$f;let m=this.type;this.render=function(w,A,I){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||w.length===0)return;let M=i.getRenderTarget(),_=i.getActiveCubeFace(),T=i.getActiveMipmapLevel(),L=i.state;L.setBlending(ss),L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);let E=m!==Ui&&this.type===Ui,z=m===Ui&&this.type!==Ui;for(let O=0,U=w.length;O<U;O++){let X=w[O],B=X.shadow;if(B===void 0){console.warn("THREE.WebGLShadowMap:",X,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;s.copy(B.mapSize);let st=B.getFrameExtents();if(s.multiply(st),r.copy(B.mapSize),(s.x>f||s.y>f)&&(s.x>f&&(r.x=Math.floor(f/st.x),s.x=r.x*st.x,B.mapSize.x=r.x),s.y>f&&(r.y=Math.floor(f/st.y),s.y=r.y*st.y,B.mapSize.y=r.y)),B.map===null||E===!0||z===!0){let ft=this.type!==Ui?{minFilter:fn,magFilter:fn}:{};B.map!==null&&B.map.dispose(),B.map=new Ln(s.x,s.y,ft),B.map.texture.name=X.name+".shadowMap",B.camera.updateProjectionMatrix()}i.setRenderTarget(B.map),i.clear();let ct=B.getViewportCount();for(let ft=0;ft<ct;ft++){let At=B.getViewport(ft);a.set(r.x*At.x,r.y*At.y,r.x*At.z,r.y*At.w),L.viewport(a),B.updateMatrices(X,ft),n=B.getFrustum(),y(A,I,B.camera,X,this.type)}B.isPointLightShadow!==!0&&this.type===Ui&&S(B,I),B.needsUpdate=!1}m=this.type,p.needsUpdate=!1,i.setRenderTarget(M,_,T)};function S(w,A){let I=t.update(x);l.defines.VSM_SAMPLES!==w.blurSamples&&(l.defines.VSM_SAMPLES=w.blurSamples,d.defines.VSM_SAMPLES=w.blurSamples,l.needsUpdate=!0,d.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new Ln(s.x,s.y)),l.uniforms.shadow_pass.value=w.map.texture,l.uniforms.resolution.value=w.mapSize,l.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(A,null,I,l,x,null),d.uniforms.shadow_pass.value=w.mapPass.texture,d.uniforms.resolution.value=w.mapSize,d.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(A,null,I,d,x,null)}function b(w,A,I,M){let _=null,T=I.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(T!==void 0)_=T;else if(_=I.isPointLight===!0?c:o,i.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0){let L=_.uuid,E=A.uuid,z=h[L];z===void 0&&(z={},h[L]=z);let O=z[E];O===void 0&&(O=_.clone(),z[E]=O,A.addEventListener("dispose",P)),_=O}if(_.visible=A.visible,_.wireframe=A.wireframe,M===Ui?_.side=A.shadowSide!==null?A.shadowSide:A.side:_.side=A.shadowSide!==null?A.shadowSide:u[A.side],_.alphaMap=A.alphaMap,_.alphaTest=A.alphaTest,_.map=A.map,_.clipShadows=A.clipShadows,_.clippingPlanes=A.clippingPlanes,_.clipIntersection=A.clipIntersection,_.displacementMap=A.displacementMap,_.displacementScale=A.displacementScale,_.displacementBias=A.displacementBias,_.wireframeLinewidth=A.wireframeLinewidth,_.linewidth=A.linewidth,I.isPointLight===!0&&_.isMeshDistanceMaterial===!0){let L=i.properties.get(_);L.light=I}return _}function y(w,A,I,M,_){if(w.visible===!1)return;if(w.layers.test(A.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&_===Ui)&&(!w.frustumCulled||n.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse,w.matrixWorld);let E=t.update(w),z=w.material;if(Array.isArray(z)){let O=E.groups;for(let U=0,X=O.length;U<X;U++){let B=O[U],st=z[B.materialIndex];if(st&&st.visible){let ct=b(w,st,M,_);w.onBeforeShadow(i,w,A,I,E,ct,B),i.renderBufferDirect(I,null,E,ct,w,B),w.onAfterShadow(i,w,A,I,E,ct,B)}}}else if(z.visible){let O=b(w,z,M,_);w.onBeforeShadow(i,w,A,I,E,O,null),i.renderBufferDirect(I,null,E,O,w,null),w.onAfterShadow(i,w,A,I,E,O,null)}}let L=w.children;for(let E=0,z=L.length;E<z;E++)y(L[E],A,I,M,_)}function P(w){w.target.removeEventListener("dispose",P);for(let I in h){let M=h[I],_=w.target.uuid;_ in M&&(M[_].dispose(),delete M[_])}}}var Gx={[_l]:bl,[Ml]:Tl,[wl]:Al,[dr]:Sl,[bl]:_l,[Tl]:Ml,[Al]:wl,[Sl]:dr};function Hx(i,t){function e(){let H=!1,vt=new Me,Y=null,nt=new Me(0,0,0,0);return{setMask:function(ht){Y!==ht&&!H&&(i.colorMask(ht,ht,ht,ht),Y=ht)},setLocked:function(ht){H=ht},setClear:function(ht,lt,Ut,ae,oe){oe===!0&&(ht*=ae,lt*=ae,Ut*=ae),vt.set(ht,lt,Ut,ae),nt.equals(vt)===!1&&(i.clearColor(ht,lt,Ut,ae),nt.copy(vt))},reset:function(){H=!1,Y=null,nt.set(-1,0,0,0)}}}function n(){let H=!1,vt=!1,Y=null,nt=null,ht=null;return{setReversed:function(lt){if(vt!==lt){let Ut=t.get("EXT_clip_control");vt?Ut.clipControlEXT(Ut.LOWER_LEFT_EXT,Ut.ZERO_TO_ONE_EXT):Ut.clipControlEXT(Ut.LOWER_LEFT_EXT,Ut.NEGATIVE_ONE_TO_ONE_EXT);let ae=ht;ht=null,this.setClear(ae)}vt=lt},getReversed:function(){return vt},setTest:function(lt){lt?it(i.DEPTH_TEST):Mt(i.DEPTH_TEST)},setMask:function(lt){Y!==lt&&!H&&(i.depthMask(lt),Y=lt)},setFunc:function(lt){if(vt&&(lt=Gx[lt]),nt!==lt){switch(lt){case _l:i.depthFunc(i.NEVER);break;case bl:i.depthFunc(i.ALWAYS);break;case Ml:i.depthFunc(i.LESS);break;case dr:i.depthFunc(i.LEQUAL);break;case wl:i.depthFunc(i.EQUAL);break;case Sl:i.depthFunc(i.GEQUAL);break;case Tl:i.depthFunc(i.GREATER);break;case Al:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}nt=lt}},setLocked:function(lt){H=lt},setClear:function(lt){ht!==lt&&(vt&&(lt=1-lt),i.clearDepth(lt),ht=lt)},reset:function(){H=!1,Y=null,nt=null,ht=null,vt=!1}}}function s(){let H=!1,vt=null,Y=null,nt=null,ht=null,lt=null,Ut=null,ae=null,oe=null;return{setTest:function(Kt){H||(Kt?it(i.STENCIL_TEST):Mt(i.STENCIL_TEST))},setMask:function(Kt){vt!==Kt&&!H&&(i.stencilMask(Kt),vt=Kt)},setFunc:function(Kt,ze,on){(Y!==Kt||nt!==ze||ht!==on)&&(i.stencilFunc(Kt,ze,on),Y=Kt,nt=ze,ht=on)},setOp:function(Kt,ze,on){(lt!==Kt||Ut!==ze||ae!==on)&&(i.stencilOp(Kt,ze,on),lt=Kt,Ut=ze,ae=on)},setLocked:function(Kt){H=Kt},setClear:function(Kt){oe!==Kt&&(i.clearStencil(Kt),oe=Kt)},reset:function(){H=!1,vt=null,Y=null,nt=null,ht=null,lt=null,Ut=null,ae=null,oe=null}}}let r=new e,a=new n,o=new s,c=new WeakMap,h=new WeakMap,f={},u={},l=new WeakMap,d=[],v=null,x=!1,p=null,m=null,S=null,b=null,y=null,P=null,w=null,A=new ye(0,0,0),I=0,M=!1,_=null,T=null,L=null,E=null,z=null,O=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),U=!1,X=0,B=i.getParameter(i.VERSION);B.indexOf("WebGL")!==-1?(X=parseFloat(/^WebGL (\d)/.exec(B)[1]),U=X>=1):B.indexOf("OpenGL ES")!==-1&&(X=parseFloat(/^OpenGL ES (\d)/.exec(B)[1]),U=X>=2);let st=null,ct={},ft=i.getParameter(i.SCISSOR_BOX),At=i.getParameter(i.VIEWPORT),Ft=new Me().fromArray(ft),tt=new Me().fromArray(At);function K(H,vt,Y,nt){let ht=new Uint8Array(4),lt=i.createTexture();i.bindTexture(H,lt),i.texParameteri(H,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(H,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ut=0;Ut<Y;Ut++)H===i.TEXTURE_3D||H===i.TEXTURE_2D_ARRAY?i.texImage3D(vt,0,i.RGBA,1,1,nt,0,i.RGBA,i.UNSIGNED_BYTE,ht):i.texImage2D(vt+Ut,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ht);return lt}let pt={};pt[i.TEXTURE_2D]=K(i.TEXTURE_2D,i.TEXTURE_2D,1),pt[i.TEXTURE_CUBE_MAP]=K(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),pt[i.TEXTURE_2D_ARRAY]=K(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),pt[i.TEXTURE_3D]=K(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),it(i.DEPTH_TEST),a.setFunc(dr),jt(!1),ee(Wu),it(i.CULL_FACE),V(ss);function it(H){f[H]!==!0&&(i.enable(H),f[H]=!0)}function Mt(H){f[H]!==!1&&(i.disable(H),f[H]=!1)}function Ot(H,vt){return u[H]!==vt?(i.bindFramebuffer(H,vt),u[H]=vt,H===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=vt),H===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=vt),!0):!1}function Nt(H,vt){let Y=d,nt=!1;if(H){Y=l.get(vt),Y===void 0&&(Y=[],l.set(vt,Y));let ht=H.textures;if(Y.length!==ht.length||Y[0]!==i.COLOR_ATTACHMENT0){for(let lt=0,Ut=ht.length;lt<Ut;lt++)Y[lt]=i.COLOR_ATTACHMENT0+lt;Y.length=ht.length,nt=!0}}else Y[0]!==i.BACK&&(Y[0]=i.BACK,nt=!0);nt&&i.drawBuffers(Y)}function ue(H){return v!==H?(i.useProgram(H),v=H,!0):!1}let Zt={[Rs]:i.FUNC_ADD,[bm]:i.FUNC_SUBTRACT,[Mm]:i.FUNC_REVERSE_SUBTRACT};Zt[wm]=i.MIN,Zt[Sm]=i.MAX;let mt={[Ga]:i.ZERO,[Ha]:i.ONE,[kh]:i.SRC_COLOR,[ao]:i.SRC_ALPHA,[Cm]:i.SRC_ALPHA_SATURATE,[Vh]:i.DST_COLOR,[Am]:i.DST_ALPHA,[Tm]:i.ONE_MINUS_SRC_COLOR,[co]:i.ONE_MINUS_SRC_ALPHA,[Rm]:i.ONE_MINUS_DST_COLOR,[Em]:i.ONE_MINUS_DST_ALPHA,[Pm]:i.CONSTANT_COLOR,[Im]:i.ONE_MINUS_CONSTANT_COLOR,[Lm]:i.CONSTANT_ALPHA,[Dm]:i.ONE_MINUS_CONSTANT_ALPHA};function V(H,vt,Y,nt,ht,lt,Ut,ae,oe,Kt){if(H===ss){x===!0&&(Mt(i.BLEND),x=!1);return}if(x===!1&&(it(i.BLEND),x=!0),H!==Va){if(H!==p||Kt!==M){if((m!==Rs||y!==Rs)&&(i.blendEquation(i.FUNC_ADD),m=Rs,y=Rs),Kt)switch(H){case lr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case qu:i.blendFunc(i.ONE,i.ONE);break;case Xu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Yu:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",H);break}else switch(H){case lr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case qu:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Xu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Yu:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",H);break}S=null,b=null,P=null,w=null,A.set(0,0,0),I=0,p=H,M=Kt}return}ht=ht||vt,lt=lt||Y,Ut=Ut||nt,(vt!==m||ht!==y)&&(i.blendEquationSeparate(Zt[vt],Zt[ht]),m=vt,y=ht),(Y!==S||nt!==b||lt!==P||Ut!==w)&&(i.blendFuncSeparate(mt[Y],mt[nt],mt[lt],mt[Ut]),S=Y,b=nt,P=lt,w=Ut),(ae.equals(A)===!1||oe!==I)&&(i.blendColor(ae.r,ae.g,ae.b,oe),A.copy(ae),I=oe),p=H,M=!1}function Ve(H,vt){H.side===Hn?Mt(i.CULL_FACE):it(i.CULL_FACE);let Y=H.side===Sn;vt&&(Y=!Y),jt(Y),H.blending===lr&&H.transparent===!1?V(ss):V(H.blending,H.blendEquation,H.blendSrc,H.blendDst,H.blendEquationAlpha,H.blendSrcAlpha,H.blendDstAlpha,H.blendColor,H.blendAlpha,H.premultipliedAlpha),a.setFunc(H.depthFunc),a.setTest(H.depthTest),a.setMask(H.depthWrite),r.setMask(H.colorWrite);let nt=H.stencilWrite;o.setTest(nt),nt&&(o.setMask(H.stencilWriteMask),o.setFunc(H.stencilFunc,H.stencilRef,H.stencilFuncMask),o.setOp(H.stencilFail,H.stencilZFail,H.stencilZPass)),fe(H.polygonOffset,H.polygonOffsetFactor,H.polygonOffsetUnits),H.alphaToCoverage===!0?it(i.SAMPLE_ALPHA_TO_COVERAGE):Mt(i.SAMPLE_ALPHA_TO_COVERAGE)}function jt(H){_!==H&&(H?i.frontFace(i.CW):i.frontFace(i.CCW),_=H)}function ee(H){H!==xm?(it(i.CULL_FACE),H!==T&&(H===Wu?i.cullFace(i.BACK):H===ym?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Mt(i.CULL_FACE),T=H}function Bt(H){H!==L&&(U&&i.lineWidth(H),L=H)}function fe(H,vt,Y){H?(it(i.POLYGON_OFFSET_FILL),(E!==vt||z!==Y)&&(i.polygonOffset(vt,Y),E=vt,z=Y)):Mt(i.POLYGON_OFFSET_FILL)}function zt(H){H?it(i.SCISSOR_TEST):Mt(i.SCISSOR_TEST)}function D(H){H===void 0&&(H=i.TEXTURE0+O-1),st!==H&&(i.activeTexture(H),st=H)}function R(H,vt,Y){Y===void 0&&(st===null?Y=i.TEXTURE0+O-1:Y=st);let nt=ct[Y];nt===void 0&&(nt={type:void 0,texture:void 0},ct[Y]=nt),(nt.type!==H||nt.texture!==vt)&&(st!==Y&&(i.activeTexture(Y),st=Y),i.bindTexture(H,vt||pt[H]),nt.type=H,nt.texture=vt)}function Z(){let H=ct[st];H!==void 0&&H.type!==void 0&&(i.bindTexture(H.type,null),H.type=void 0,H.texture=void 0)}function rt(){try{i.compressedTexImage2D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function F(){try{i.compressedTexImage3D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function k(){try{i.texSubImage2D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function et(){try{i.texSubImage3D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function j(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function ot(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Et(){try{i.texStorage2D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function at(){try{i.texStorage3D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function dt(){try{i.texImage2D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Rt(){try{i.texImage3D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function yt(H){Ft.equals(H)===!1&&(i.scissor(H.x,H.y,H.z,H.w),Ft.copy(H))}function wt(H){tt.equals(H)===!1&&(i.viewport(H.x,H.y,H.z,H.w),tt.copy(H))}function $t(H,vt){let Y=h.get(vt);Y===void 0&&(Y=new WeakMap,h.set(vt,Y));let nt=Y.get(H);nt===void 0&&(nt=i.getUniformBlockIndex(vt,H.name),Y.set(H,nt))}function Ht(H,vt){let nt=h.get(vt).get(H);c.get(vt)!==nt&&(i.uniformBlockBinding(vt,nt,H.__bindingPointIndex),c.set(vt,nt))}function le(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),f={},st=null,ct={},u={},l=new WeakMap,d=[],v=null,x=!1,p=null,m=null,S=null,b=null,y=null,P=null,w=null,A=new ye(0,0,0),I=0,M=!1,_=null,T=null,L=null,E=null,z=null,Ft.set(0,0,i.canvas.width,i.canvas.height),tt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:it,disable:Mt,bindFramebuffer:Ot,drawBuffers:Nt,useProgram:ue,setBlending:V,setMaterial:Ve,setFlipSided:jt,setCullFace:ee,setLineWidth:Bt,setPolygonOffset:fe,setScissorTest:zt,activeTexture:D,bindTexture:R,unbindTexture:Z,compressedTexImage2D:rt,compressedTexImage3D:F,texImage2D:dt,texImage3D:Rt,updateUBOMapping:$t,uniformBlockBinding:Ht,texStorage2D:Et,texStorage3D:at,texSubImage2D:k,texSubImage3D:et,compressedTexSubImage2D:j,compressedTexSubImage3D:ot,scissor:yt,viewport:wt,reset:le}}function Gf(i,t,e,n){let s=Wx(n);switch(e){case ed:return i*t;case id:return i*t;case sd:return i*t*2;case qh:return i*t/s.components*s.byteLength;case Xh:return i*t/s.components*s.byteLength;case rd:return i*t*2/s.components*s.byteLength;case Yh:return i*t*2/s.components*s.byteLength;case nd:return i*t*3/s.components*s.byteLength;case gn:return i*t*4/s.components*s.byteLength;case Zh:return i*t*4/s.components*s.byteLength;case ua:case fa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case da:case pa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Il:case Dl:return Math.max(i,16)*Math.max(t,8)/4;case Pl:case Ll:return Math.max(i,8)*Math.max(t,8)/2;case Ul:case Nl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case zl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Fl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ol:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Bl:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case kl:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Vl:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Gl:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Hl:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Wl:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case ql:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Xl:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Yl:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Zl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case $l:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Kl:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case ma:case Jl:case Ql:return Math.ceil(i/4)*Math.ceil(t/4)*16;case od:case jl:return Math.ceil(i/4)*Math.ceil(t/4)*8;case th:case eh:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Wx(i){switch(i){case In:case Qf:return{byteLength:1,components:1};case lo:case jf:case xo:return{byteLength:2,components:1};case Hh:case Wh:return{byteLength:2,components:4};case Oi:case Gh:case mi:return{byteLength:4,components:1};case td:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function qx(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new Ct,f=new WeakMap,u,l=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function v(D,R){return d?new OffscreenCanvas(D,R):ya("canvas")}function x(D,R,Z){let rt=1,F=zt(D);if((F.width>Z||F.height>Z)&&(rt=Z/Math.max(F.width,F.height)),rt<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){let k=Math.floor(rt*F.width),et=Math.floor(rt*F.height);u===void 0&&(u=v(k,et));let j=R?v(k,et):u;return j.width=k,j.height=et,j.getContext("2d").drawImage(D,0,0,k,et),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+F.width+"x"+F.height+") to ("+k+"x"+et+")."),j}else return"data"in D&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+F.width+"x"+F.height+")."),D;return D}function p(D){return D.generateMipmaps}function m(D){i.generateMipmap(D)}function S(D){return D.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?i.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function b(D,R,Z,rt,F=!1){if(D!==null){if(i[D]!==void 0)return i[D];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let k=R;if(R===i.RED&&(Z===i.FLOAT&&(k=i.R32F),Z===i.HALF_FLOAT&&(k=i.R16F),Z===i.UNSIGNED_BYTE&&(k=i.R8)),R===i.RED_INTEGER&&(Z===i.UNSIGNED_BYTE&&(k=i.R8UI),Z===i.UNSIGNED_SHORT&&(k=i.R16UI),Z===i.UNSIGNED_INT&&(k=i.R32UI),Z===i.BYTE&&(k=i.R8I),Z===i.SHORT&&(k=i.R16I),Z===i.INT&&(k=i.R32I)),R===i.RG&&(Z===i.FLOAT&&(k=i.RG32F),Z===i.HALF_FLOAT&&(k=i.RG16F),Z===i.UNSIGNED_BYTE&&(k=i.RG8)),R===i.RG_INTEGER&&(Z===i.UNSIGNED_BYTE&&(k=i.RG8UI),Z===i.UNSIGNED_SHORT&&(k=i.RG16UI),Z===i.UNSIGNED_INT&&(k=i.RG32UI),Z===i.BYTE&&(k=i.RG8I),Z===i.SHORT&&(k=i.RG16I),Z===i.INT&&(k=i.RG32I)),R===i.RGB_INTEGER&&(Z===i.UNSIGNED_BYTE&&(k=i.RGB8UI),Z===i.UNSIGNED_SHORT&&(k=i.RGB16UI),Z===i.UNSIGNED_INT&&(k=i.RGB32UI),Z===i.BYTE&&(k=i.RGB8I),Z===i.SHORT&&(k=i.RGB16I),Z===i.INT&&(k=i.RGB32I)),R===i.RGBA_INTEGER&&(Z===i.UNSIGNED_BYTE&&(k=i.RGBA8UI),Z===i.UNSIGNED_SHORT&&(k=i.RGBA16UI),Z===i.UNSIGNED_INT&&(k=i.RGBA32UI),Z===i.BYTE&&(k=i.RGBA8I),Z===i.SHORT&&(k=i.RGBA16I),Z===i.INT&&(k=i.RGBA32I)),R===i.RGB&&Z===i.UNSIGNED_INT_5_9_9_9_REV&&(k=i.RGB9_E5),R===i.RGBA){let et=F?qa:ge.getTransfer(rt);Z===i.FLOAT&&(k=i.RGBA32F),Z===i.HALF_FLOAT&&(k=i.RGBA16F),Z===i.UNSIGNED_BYTE&&(k=et===Ce?i.SRGB8_ALPHA8:i.RGBA8),Z===i.UNSIGNED_SHORT_4_4_4_4&&(k=i.RGBA4),Z===i.UNSIGNED_SHORT_5_5_5_1&&(k=i.RGB5_A1)}return(k===i.R16F||k===i.R32F||k===i.RG16F||k===i.RG32F||k===i.RGBA16F||k===i.RGBA32F)&&t.get("EXT_color_buffer_float"),k}function y(D,R){let Z;return D?R===null||R===Oi||R===gr?Z=i.DEPTH24_STENCIL8:R===mi?Z=i.DEPTH32F_STENCIL8:R===lo&&(Z=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):R===null||R===Oi||R===gr?Z=i.DEPTH_COMPONENT24:R===mi?Z=i.DEPTH_COMPONENT32F:R===lo&&(Z=i.DEPTH_COMPONENT16),Z}function P(D,R){return p(D)===!0||D.isFramebufferTexture&&D.minFilter!==fn&&D.minFilter!==qe?Math.log2(Math.max(R.width,R.height))+1:D.mipmaps!==void 0&&D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?R.mipmaps.length:1}function w(D){let R=D.target;R.removeEventListener("dispose",w),I(R),R.isVideoTexture&&f.delete(R)}function A(D){let R=D.target;R.removeEventListener("dispose",A),_(R)}function I(D){let R=n.get(D);if(R.__webglInit===void 0)return;let Z=D.source,rt=l.get(Z);if(rt){let F=rt[R.__cacheKey];F.usedTimes--,F.usedTimes===0&&M(D),Object.keys(rt).length===0&&l.delete(Z)}n.remove(D)}function M(D){let R=n.get(D);i.deleteTexture(R.__webglTexture);let Z=D.source,rt=l.get(Z);delete rt[R.__cacheKey],a.memory.textures--}function _(D){let R=n.get(D);if(D.depthTexture&&(D.depthTexture.dispose(),n.remove(D.depthTexture)),D.isWebGLCubeRenderTarget)for(let rt=0;rt<6;rt++){if(Array.isArray(R.__webglFramebuffer[rt]))for(let F=0;F<R.__webglFramebuffer[rt].length;F++)i.deleteFramebuffer(R.__webglFramebuffer[rt][F]);else i.deleteFramebuffer(R.__webglFramebuffer[rt]);R.__webglDepthbuffer&&i.deleteRenderbuffer(R.__webglDepthbuffer[rt])}else{if(Array.isArray(R.__webglFramebuffer))for(let rt=0;rt<R.__webglFramebuffer.length;rt++)i.deleteFramebuffer(R.__webglFramebuffer[rt]);else i.deleteFramebuffer(R.__webglFramebuffer);if(R.__webglDepthbuffer&&i.deleteRenderbuffer(R.__webglDepthbuffer),R.__webglMultisampledFramebuffer&&i.deleteFramebuffer(R.__webglMultisampledFramebuffer),R.__webglColorRenderbuffer)for(let rt=0;rt<R.__webglColorRenderbuffer.length;rt++)R.__webglColorRenderbuffer[rt]&&i.deleteRenderbuffer(R.__webglColorRenderbuffer[rt]);R.__webglDepthRenderbuffer&&i.deleteRenderbuffer(R.__webglDepthRenderbuffer)}let Z=D.textures;for(let rt=0,F=Z.length;rt<F;rt++){let k=n.get(Z[rt]);k.__webglTexture&&(i.deleteTexture(k.__webglTexture),a.memory.textures--),n.remove(Z[rt])}n.remove(D)}let T=0;function L(){T=0}function E(){let D=T;return D>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+D+" texture units while this GPU supports only "+s.maxTextures),T+=1,D}function z(D){let R=[];return R.push(D.wrapS),R.push(D.wrapT),R.push(D.wrapR||0),R.push(D.magFilter),R.push(D.minFilter),R.push(D.anisotropy),R.push(D.internalFormat),R.push(D.format),R.push(D.type),R.push(D.generateMipmaps),R.push(D.premultiplyAlpha),R.push(D.flipY),R.push(D.unpackAlignment),R.push(D.colorSpace),R.join()}function O(D,R){let Z=n.get(D);if(D.isVideoTexture&&Bt(D),D.isRenderTargetTexture===!1&&D.version>0&&Z.__version!==D.version){let rt=D.image;if(rt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(rt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{tt(Z,D,R);return}}e.bindTexture(i.TEXTURE_2D,Z.__webglTexture,i.TEXTURE0+R)}function U(D,R){let Z=n.get(D);if(D.version>0&&Z.__version!==D.version){tt(Z,D,R);return}e.bindTexture(i.TEXTURE_2D_ARRAY,Z.__webglTexture,i.TEXTURE0+R)}function X(D,R){let Z=n.get(D);if(D.version>0&&Z.__version!==D.version){tt(Z,D,R);return}e.bindTexture(i.TEXTURE_3D,Z.__webglTexture,i.TEXTURE0+R)}function B(D,R){let Z=n.get(D);if(D.version>0&&Z.__version!==D.version){K(Z,D,R);return}e.bindTexture(i.TEXTURE_CUBE_MAP,Z.__webglTexture,i.TEXTURE0+R)}let st={[as]:i.REPEAT,[Is]:i.CLAMP_TO_EDGE,[Cl]:i.MIRRORED_REPEAT},ct={[fn]:i.NEAREST,[Hm]:i.NEAREST_MIPMAP_NEAREST,[Bo]:i.NEAREST_MIPMAP_LINEAR,[qe]:i.LINEAR,[Vc]:i.LINEAR_MIPMAP_NEAREST,[pi]:i.LINEAR_MIPMAP_LINEAR},ft={[Zm]:i.NEVER,[t0]:i.ALWAYS,[$m]:i.LESS,[Xa]:i.LEQUAL,[Km]:i.EQUAL,[jm]:i.GEQUAL,[Jm]:i.GREATER,[Qm]:i.NOTEQUAL};function At(D,R){if(R.type===mi&&t.has("OES_texture_float_linear")===!1&&(R.magFilter===qe||R.magFilter===Vc||R.magFilter===Bo||R.magFilter===pi||R.minFilter===qe||R.minFilter===Vc||R.minFilter===Bo||R.minFilter===pi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(D,i.TEXTURE_WRAP_S,st[R.wrapS]),i.texParameteri(D,i.TEXTURE_WRAP_T,st[R.wrapT]),(D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY)&&i.texParameteri(D,i.TEXTURE_WRAP_R,st[R.wrapR]),i.texParameteri(D,i.TEXTURE_MAG_FILTER,ct[R.magFilter]),i.texParameteri(D,i.TEXTURE_MIN_FILTER,ct[R.minFilter]),R.compareFunction&&(i.texParameteri(D,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(D,i.TEXTURE_COMPARE_FUNC,ft[R.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(R.magFilter===fn||R.minFilter!==Bo&&R.minFilter!==pi||R.type===mi&&t.has("OES_texture_float_linear")===!1)return;if(R.anisotropy>1||n.get(R).__currentAnisotropy){let Z=t.get("EXT_texture_filter_anisotropic");i.texParameterf(D,Z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(R.anisotropy,s.getMaxAnisotropy())),n.get(R).__currentAnisotropy=R.anisotropy}}}function Ft(D,R){let Z=!1;D.__webglInit===void 0&&(D.__webglInit=!0,R.addEventListener("dispose",w));let rt=R.source,F=l.get(rt);F===void 0&&(F={},l.set(rt,F));let k=z(R);if(k!==D.__cacheKey){F[k]===void 0&&(F[k]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,Z=!0),F[k].usedTimes++;let et=F[D.__cacheKey];et!==void 0&&(F[D.__cacheKey].usedTimes--,et.usedTimes===0&&M(R)),D.__cacheKey=k,D.__webglTexture=F[k].texture}return Z}function tt(D,R,Z){let rt=i.TEXTURE_2D;(R.isDataArrayTexture||R.isCompressedArrayTexture)&&(rt=i.TEXTURE_2D_ARRAY),R.isData3DTexture&&(rt=i.TEXTURE_3D);let F=Ft(D,R),k=R.source;e.bindTexture(rt,D.__webglTexture,i.TEXTURE0+Z);let et=n.get(k);if(k.version!==et.__version||F===!0){e.activeTexture(i.TEXTURE0+Z);let j=ge.getPrimaries(ge.workingColorSpace),ot=R.colorSpace===ii?null:ge.getPrimaries(R.colorSpace),Et=R.colorSpace===ii||j===ot?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,R.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,R.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Et);let at=x(R.image,!1,s.maxTextureSize);at=fe(R,at);let dt=r.convert(R.format,R.colorSpace),Rt=r.convert(R.type),yt=b(R.internalFormat,dt,Rt,R.colorSpace,R.isVideoTexture);At(rt,R);let wt,$t=R.mipmaps,Ht=R.isVideoTexture!==!0,le=et.__version===void 0||F===!0,H=k.dataReady,vt=P(R,at);if(R.isDepthTexture)yt=y(R.format===vr,R.type),le&&(Ht?e.texStorage2D(i.TEXTURE_2D,1,yt,at.width,at.height):e.texImage2D(i.TEXTURE_2D,0,yt,at.width,at.height,0,dt,Rt,null));else if(R.isDataTexture)if($t.length>0){Ht&&le&&e.texStorage2D(i.TEXTURE_2D,vt,yt,$t[0].width,$t[0].height);for(let Y=0,nt=$t.length;Y<nt;Y++)wt=$t[Y],Ht?H&&e.texSubImage2D(i.TEXTURE_2D,Y,0,0,wt.width,wt.height,dt,Rt,wt.data):e.texImage2D(i.TEXTURE_2D,Y,yt,wt.width,wt.height,0,dt,Rt,wt.data);R.generateMipmaps=!1}else Ht?(le&&e.texStorage2D(i.TEXTURE_2D,vt,yt,at.width,at.height),H&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,at.width,at.height,dt,Rt,at.data)):e.texImage2D(i.TEXTURE_2D,0,yt,at.width,at.height,0,dt,Rt,at.data);else if(R.isCompressedTexture)if(R.isCompressedArrayTexture){Ht&&le&&e.texStorage3D(i.TEXTURE_2D_ARRAY,vt,yt,$t[0].width,$t[0].height,at.depth);for(let Y=0,nt=$t.length;Y<nt;Y++)if(wt=$t[Y],R.format!==gn)if(dt!==null)if(Ht){if(H)if(R.layerUpdates.size>0){let ht=Gf(wt.width,wt.height,R.format,R.type);for(let lt of R.layerUpdates){let Ut=wt.data.subarray(lt*ht/wt.data.BYTES_PER_ELEMENT,(lt+1)*ht/wt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Y,0,0,lt,wt.width,wt.height,1,dt,Ut)}R.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Y,0,0,0,wt.width,wt.height,at.depth,dt,wt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Y,yt,wt.width,wt.height,at.depth,0,wt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ht?H&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,Y,0,0,0,wt.width,wt.height,at.depth,dt,Rt,wt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,Y,yt,wt.width,wt.height,at.depth,0,dt,Rt,wt.data)}else{Ht&&le&&e.texStorage2D(i.TEXTURE_2D,vt,yt,$t[0].width,$t[0].height);for(let Y=0,nt=$t.length;Y<nt;Y++)wt=$t[Y],R.format!==gn?dt!==null?Ht?H&&e.compressedTexSubImage2D(i.TEXTURE_2D,Y,0,0,wt.width,wt.height,dt,wt.data):e.compressedTexImage2D(i.TEXTURE_2D,Y,yt,wt.width,wt.height,0,wt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ht?H&&e.texSubImage2D(i.TEXTURE_2D,Y,0,0,wt.width,wt.height,dt,Rt,wt.data):e.texImage2D(i.TEXTURE_2D,Y,yt,wt.width,wt.height,0,dt,Rt,wt.data)}else if(R.isDataArrayTexture)if(Ht){if(le&&e.texStorage3D(i.TEXTURE_2D_ARRAY,vt,yt,at.width,at.height,at.depth),H)if(R.layerUpdates.size>0){let Y=Gf(at.width,at.height,R.format,R.type);for(let nt of R.layerUpdates){let ht=at.data.subarray(nt*Y/at.data.BYTES_PER_ELEMENT,(nt+1)*Y/at.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,nt,at.width,at.height,1,dt,Rt,ht)}R.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,at.width,at.height,at.depth,dt,Rt,at.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,yt,at.width,at.height,at.depth,0,dt,Rt,at.data);else if(R.isData3DTexture)Ht?(le&&e.texStorage3D(i.TEXTURE_3D,vt,yt,at.width,at.height,at.depth),H&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,at.width,at.height,at.depth,dt,Rt,at.data)):e.texImage3D(i.TEXTURE_3D,0,yt,at.width,at.height,at.depth,0,dt,Rt,at.data);else if(R.isFramebufferTexture){if(le)if(Ht)e.texStorage2D(i.TEXTURE_2D,vt,yt,at.width,at.height);else{let Y=at.width,nt=at.height;for(let ht=0;ht<vt;ht++)e.texImage2D(i.TEXTURE_2D,ht,yt,Y,nt,0,dt,Rt,null),Y>>=1,nt>>=1}}else if($t.length>0){if(Ht&&le){let Y=zt($t[0]);e.texStorage2D(i.TEXTURE_2D,vt,yt,Y.width,Y.height)}for(let Y=0,nt=$t.length;Y<nt;Y++)wt=$t[Y],Ht?H&&e.texSubImage2D(i.TEXTURE_2D,Y,0,0,dt,Rt,wt):e.texImage2D(i.TEXTURE_2D,Y,yt,dt,Rt,wt);R.generateMipmaps=!1}else if(Ht){if(le){let Y=zt(at);e.texStorage2D(i.TEXTURE_2D,vt,yt,Y.width,Y.height)}H&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,dt,Rt,at)}else e.texImage2D(i.TEXTURE_2D,0,yt,dt,Rt,at);p(R)&&m(rt),et.__version=k.version,R.onUpdate&&R.onUpdate(R)}D.__version=R.version}function K(D,R,Z){if(R.image.length!==6)return;let rt=Ft(D,R),F=R.source;e.bindTexture(i.TEXTURE_CUBE_MAP,D.__webglTexture,i.TEXTURE0+Z);let k=n.get(F);if(F.version!==k.__version||rt===!0){e.activeTexture(i.TEXTURE0+Z);let et=ge.getPrimaries(ge.workingColorSpace),j=R.colorSpace===ii?null:ge.getPrimaries(R.colorSpace),ot=R.colorSpace===ii||et===j?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,R.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,R.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ot);let Et=R.isCompressedTexture||R.image[0].isCompressedTexture,at=R.image[0]&&R.image[0].isDataTexture,dt=[];for(let nt=0;nt<6;nt++)!Et&&!at?dt[nt]=x(R.image[nt],!0,s.maxCubemapSize):dt[nt]=at?R.image[nt].image:R.image[nt],dt[nt]=fe(R,dt[nt]);let Rt=dt[0],yt=r.convert(R.format,R.colorSpace),wt=r.convert(R.type),$t=b(R.internalFormat,yt,wt,R.colorSpace),Ht=R.isVideoTexture!==!0,le=k.__version===void 0||rt===!0,H=F.dataReady,vt=P(R,Rt);At(i.TEXTURE_CUBE_MAP,R);let Y;if(Et){Ht&&le&&e.texStorage2D(i.TEXTURE_CUBE_MAP,vt,$t,Rt.width,Rt.height);for(let nt=0;nt<6;nt++){Y=dt[nt].mipmaps;for(let ht=0;ht<Y.length;ht++){let lt=Y[ht];R.format!==gn?yt!==null?Ht?H&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,ht,0,0,lt.width,lt.height,yt,lt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,ht,$t,lt.width,lt.height,0,lt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ht?H&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,ht,0,0,lt.width,lt.height,yt,wt,lt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,ht,$t,lt.width,lt.height,0,yt,wt,lt.data)}}}else{if(Y=R.mipmaps,Ht&&le){Y.length>0&&vt++;let nt=zt(dt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,vt,$t,nt.width,nt.height)}for(let nt=0;nt<6;nt++)if(at){Ht?H&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,0,0,dt[nt].width,dt[nt].height,yt,wt,dt[nt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,$t,dt[nt].width,dt[nt].height,0,yt,wt,dt[nt].data);for(let ht=0;ht<Y.length;ht++){let Ut=Y[ht].image[nt].image;Ht?H&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,ht+1,0,0,Ut.width,Ut.height,yt,wt,Ut.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,ht+1,$t,Ut.width,Ut.height,0,yt,wt,Ut.data)}}else{Ht?H&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,0,0,yt,wt,dt[nt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,$t,yt,wt,dt[nt]);for(let ht=0;ht<Y.length;ht++){let lt=Y[ht];Ht?H&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,ht+1,0,0,yt,wt,lt.image[nt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,ht+1,$t,yt,wt,lt.image[nt])}}}p(R)&&m(i.TEXTURE_CUBE_MAP),k.__version=F.version,R.onUpdate&&R.onUpdate(R)}D.__version=R.version}function pt(D,R,Z,rt,F,k){let et=r.convert(Z.format,Z.colorSpace),j=r.convert(Z.type),ot=b(Z.internalFormat,et,j,Z.colorSpace),Et=n.get(R),at=n.get(Z);if(at.__renderTarget=R,!Et.__hasExternalTextures){let dt=Math.max(1,R.width>>k),Rt=Math.max(1,R.height>>k);F===i.TEXTURE_3D||F===i.TEXTURE_2D_ARRAY?e.texImage3D(F,k,ot,dt,Rt,R.depth,0,et,j,null):e.texImage2D(F,k,ot,dt,Rt,0,et,j,null)}e.bindFramebuffer(i.FRAMEBUFFER,D),ee(R)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,rt,F,at.__webglTexture,0,jt(R)):(F===i.TEXTURE_2D||F>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&F<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,rt,F,at.__webglTexture,k),e.bindFramebuffer(i.FRAMEBUFFER,null)}function it(D,R,Z){if(i.bindRenderbuffer(i.RENDERBUFFER,D),R.depthBuffer){let rt=R.depthTexture,F=rt&&rt.isDepthTexture?rt.type:null,k=y(R.stencilBuffer,F),et=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,j=jt(R);ee(R)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,j,k,R.width,R.height):Z?i.renderbufferStorageMultisample(i.RENDERBUFFER,j,k,R.width,R.height):i.renderbufferStorage(i.RENDERBUFFER,k,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,et,i.RENDERBUFFER,D)}else{let rt=R.textures;for(let F=0;F<rt.length;F++){let k=rt[F],et=r.convert(k.format,k.colorSpace),j=r.convert(k.type),ot=b(k.internalFormat,et,j,k.colorSpace),Et=jt(R);Z&&ee(R)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Et,ot,R.width,R.height):ee(R)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Et,ot,R.width,R.height):i.renderbufferStorage(i.RENDERBUFFER,ot,R.width,R.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Mt(D,R){if(R&&R.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,D),!(R.depthTexture&&R.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let rt=n.get(R.depthTexture);rt.__renderTarget=R,(!rt.__webglTexture||R.depthTexture.image.width!==R.width||R.depthTexture.image.height!==R.height)&&(R.depthTexture.image.width=R.width,R.depthTexture.image.height=R.height,R.depthTexture.needsUpdate=!0),O(R.depthTexture,0);let F=rt.__webglTexture,k=jt(R);if(R.depthTexture.format===hr)ee(R)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,F,0,k):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,F,0);else if(R.depthTexture.format===vr)ee(R)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,F,0,k):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,F,0);else throw new Error("Unknown depthTexture format")}function Ot(D){let R=n.get(D),Z=D.isWebGLCubeRenderTarget===!0;if(R.__boundDepthTexture!==D.depthTexture){let rt=D.depthTexture;if(R.__depthDisposeCallback&&R.__depthDisposeCallback(),rt){let F=()=>{delete R.__boundDepthTexture,delete R.__depthDisposeCallback,rt.removeEventListener("dispose",F)};rt.addEventListener("dispose",F),R.__depthDisposeCallback=F}R.__boundDepthTexture=rt}if(D.depthTexture&&!R.__autoAllocateDepthBuffer){if(Z)throw new Error("target.depthTexture not supported in Cube render targets");Mt(R.__webglFramebuffer,D)}else if(Z){R.__webglDepthbuffer=[];for(let rt=0;rt<6;rt++)if(e.bindFramebuffer(i.FRAMEBUFFER,R.__webglFramebuffer[rt]),R.__webglDepthbuffer[rt]===void 0)R.__webglDepthbuffer[rt]=i.createRenderbuffer(),it(R.__webglDepthbuffer[rt],D,!1);else{let F=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,k=R.__webglDepthbuffer[rt];i.bindRenderbuffer(i.RENDERBUFFER,k),i.framebufferRenderbuffer(i.FRAMEBUFFER,F,i.RENDERBUFFER,k)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,R.__webglFramebuffer),R.__webglDepthbuffer===void 0)R.__webglDepthbuffer=i.createRenderbuffer(),it(R.__webglDepthbuffer,D,!1);else{let rt=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,F=R.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,F),i.framebufferRenderbuffer(i.FRAMEBUFFER,rt,i.RENDERBUFFER,F)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Nt(D,R,Z){let rt=n.get(D);R!==void 0&&pt(rt.__webglFramebuffer,D,D.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),Z!==void 0&&Ot(D)}function ue(D){let R=D.texture,Z=n.get(D),rt=n.get(R);D.addEventListener("dispose",A);let F=D.textures,k=D.isWebGLCubeRenderTarget===!0,et=F.length>1;if(et||(rt.__webglTexture===void 0&&(rt.__webglTexture=i.createTexture()),rt.__version=R.version,a.memory.textures++),k){Z.__webglFramebuffer=[];for(let j=0;j<6;j++)if(R.mipmaps&&R.mipmaps.length>0){Z.__webglFramebuffer[j]=[];for(let ot=0;ot<R.mipmaps.length;ot++)Z.__webglFramebuffer[j][ot]=i.createFramebuffer()}else Z.__webglFramebuffer[j]=i.createFramebuffer()}else{if(R.mipmaps&&R.mipmaps.length>0){Z.__webglFramebuffer=[];for(let j=0;j<R.mipmaps.length;j++)Z.__webglFramebuffer[j]=i.createFramebuffer()}else Z.__webglFramebuffer=i.createFramebuffer();if(et)for(let j=0,ot=F.length;j<ot;j++){let Et=n.get(F[j]);Et.__webglTexture===void 0&&(Et.__webglTexture=i.createTexture(),a.memory.textures++)}if(D.samples>0&&ee(D)===!1){Z.__webglMultisampledFramebuffer=i.createFramebuffer(),Z.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,Z.__webglMultisampledFramebuffer);for(let j=0;j<F.length;j++){let ot=F[j];Z.__webglColorRenderbuffer[j]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,Z.__webglColorRenderbuffer[j]);let Et=r.convert(ot.format,ot.colorSpace),at=r.convert(ot.type),dt=b(ot.internalFormat,Et,at,ot.colorSpace,D.isXRRenderTarget===!0),Rt=jt(D);i.renderbufferStorageMultisample(i.RENDERBUFFER,Rt,dt,D.width,D.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+j,i.RENDERBUFFER,Z.__webglColorRenderbuffer[j])}i.bindRenderbuffer(i.RENDERBUFFER,null),D.depthBuffer&&(Z.__webglDepthRenderbuffer=i.createRenderbuffer(),it(Z.__webglDepthRenderbuffer,D,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(k){e.bindTexture(i.TEXTURE_CUBE_MAP,rt.__webglTexture),At(i.TEXTURE_CUBE_MAP,R);for(let j=0;j<6;j++)if(R.mipmaps&&R.mipmaps.length>0)for(let ot=0;ot<R.mipmaps.length;ot++)pt(Z.__webglFramebuffer[j][ot],D,R,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+j,ot);else pt(Z.__webglFramebuffer[j],D,R,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0);p(R)&&m(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(et){for(let j=0,ot=F.length;j<ot;j++){let Et=F[j],at=n.get(Et);e.bindTexture(i.TEXTURE_2D,at.__webglTexture),At(i.TEXTURE_2D,Et),pt(Z.__webglFramebuffer,D,Et,i.COLOR_ATTACHMENT0+j,i.TEXTURE_2D,0),p(Et)&&m(i.TEXTURE_2D)}e.unbindTexture()}else{let j=i.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(j=D.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(j,rt.__webglTexture),At(j,R),R.mipmaps&&R.mipmaps.length>0)for(let ot=0;ot<R.mipmaps.length;ot++)pt(Z.__webglFramebuffer[ot],D,R,i.COLOR_ATTACHMENT0,j,ot);else pt(Z.__webglFramebuffer,D,R,i.COLOR_ATTACHMENT0,j,0);p(R)&&m(j),e.unbindTexture()}D.depthBuffer&&Ot(D)}function Zt(D){let R=D.textures;for(let Z=0,rt=R.length;Z<rt;Z++){let F=R[Z];if(p(F)){let k=S(D),et=n.get(F).__webglTexture;e.bindTexture(k,et),m(k),e.unbindTexture()}}}let mt=[],V=[];function Ve(D){if(D.samples>0){if(ee(D)===!1){let R=D.textures,Z=D.width,rt=D.height,F=i.COLOR_BUFFER_BIT,k=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,et=n.get(D),j=R.length>1;if(j)for(let ot=0;ot<R.length;ot++)e.bindFramebuffer(i.FRAMEBUFFER,et.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ot,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,et.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ot,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,et.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,et.__webglFramebuffer);for(let ot=0;ot<R.length;ot++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(F|=i.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(F|=i.STENCIL_BUFFER_BIT)),j){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,et.__webglColorRenderbuffer[ot]);let Et=n.get(R[ot]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Et,0)}i.blitFramebuffer(0,0,Z,rt,0,0,Z,rt,F,i.NEAREST),c===!0&&(mt.length=0,V.length=0,mt.push(i.COLOR_ATTACHMENT0+ot),D.depthBuffer&&D.resolveDepthBuffer===!1&&(mt.push(k),V.push(k),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,V)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,mt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),j)for(let ot=0;ot<R.length;ot++){e.bindFramebuffer(i.FRAMEBUFFER,et.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ot,i.RENDERBUFFER,et.__webglColorRenderbuffer[ot]);let Et=n.get(R[ot]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,et.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ot,i.TEXTURE_2D,Et,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,et.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.resolveDepthBuffer===!1&&c){let R=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[R])}}}function jt(D){return Math.min(s.maxSamples,D.samples)}function ee(D){let R=n.get(D);return D.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&R.__useRenderToTexture!==!1}function Bt(D){let R=a.render.frame;f.get(D)!==R&&(f.set(D,R),D.update())}function fe(D,R){let Z=D.colorSpace,rt=D.format,F=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||Z!==ls&&Z!==ii&&(ge.getTransfer(Z)===Ce?(rt!==gn||F!==In)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",Z)),R}function zt(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(h.width=D.naturalWidth||D.width,h.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(h.width=D.displayWidth,h.height=D.displayHeight):(h.width=D.width,h.height=D.height),h}this.allocateTextureUnit=E,this.resetTextureUnits=L,this.setTexture2D=O,this.setTexture2DArray=U,this.setTexture3D=X,this.setTextureCube=B,this.rebindTextures=Nt,this.setupRenderTarget=ue,this.updateRenderTargetMipmap=Zt,this.updateMultisampleRenderTarget=Ve,this.setupDepthRenderbuffer=Ot,this.setupFrameBufferTexture=pt,this.useMultisampledRTT=ee}function Xx(i,t){function e(n,s=ii){let r,a=ge.getTransfer(s);if(n===In)return i.UNSIGNED_BYTE;if(n===Hh)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Wh)return i.UNSIGNED_SHORT_5_5_5_1;if(n===td)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Qf)return i.BYTE;if(n===jf)return i.SHORT;if(n===lo)return i.UNSIGNED_SHORT;if(n===Gh)return i.INT;if(n===Oi)return i.UNSIGNED_INT;if(n===mi)return i.FLOAT;if(n===xo)return i.HALF_FLOAT;if(n===ed)return i.ALPHA;if(n===nd)return i.RGB;if(n===gn)return i.RGBA;if(n===id)return i.LUMINANCE;if(n===sd)return i.LUMINANCE_ALPHA;if(n===hr)return i.DEPTH_COMPONENT;if(n===vr)return i.DEPTH_STENCIL;if(n===qh)return i.RED;if(n===Xh)return i.RED_INTEGER;if(n===rd)return i.RG;if(n===Yh)return i.RG_INTEGER;if(n===Zh)return i.RGBA_INTEGER;if(n===ua||n===fa||n===da||n===pa)if(a===Ce)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ua)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===fa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===da)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===pa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ua)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===fa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===da)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===pa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Pl||n===Il||n===Ll||n===Dl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Pl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Il)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ll)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Dl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ul||n===Nl||n===zl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Ul||n===Nl)return a===Ce?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===zl)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Fl||n===Ol||n===Bl||n===kl||n===Vl||n===Gl||n===Hl||n===Wl||n===ql||n===Xl||n===Yl||n===Zl||n===$l||n===Kl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Fl)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ol)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Bl)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===kl)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Vl)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Gl)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Hl)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Wl)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ql)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Xl)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Yl)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Zl)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===$l)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Kl)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ma||n===Jl||n===Ql)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===ma)return a===Ce?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Jl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ql)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===od||n===jl||n===th||n===eh)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===ma)return r.COMPRESSED_RED_RGTC1_EXT;if(n===jl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===th)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===eh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===gr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var vh=class extends un{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},Ke=class extends Wn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Yx={type:"move"},so=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ke,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ke,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ke,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,h=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(h&&t.hand){a=!0;for(let x of t.hand.values()){let p=e.getJointPose(x,n),m=this._getHandJoint(h,x);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}let f=h.joints["index-finger-tip"],u=h.joints["thumb-tip"],l=f.position.distanceTo(u.position),d=.02,v=.005;h.inputState.pinching&&l>d+v?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!h.inputState.pinching&&l<=d-v&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Yx)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),h!==null&&(h.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Ke;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Zx=`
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

}`,xh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let s=new vn,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new ri({vertexShader:Zx,fragmentShader:$x,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ee(new fo(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},yh=class extends cs{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",c=1,h=null,f=null,u=null,l=null,d=null,v=null,x=new xh,p=e.getContextAttributes(),m=null,S=null,b=[],y=[],P=new Ct,w=null,A=new un;A.viewport=new Me;let I=new un;I.viewport=new Me;let M=[A,I],_=new vh,T=null,L=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(tt){let K=b[tt];return K===void 0&&(K=new so,b[tt]=K),K.getTargetRaySpace()},this.getControllerGrip=function(tt){let K=b[tt];return K===void 0&&(K=new so,b[tt]=K),K.getGripSpace()},this.getHand=function(tt){let K=b[tt];return K===void 0&&(K=new so,b[tt]=K),K.getHandSpace()};function E(tt){let K=y.indexOf(tt.inputSource);if(K===-1)return;let pt=b[K];pt!==void 0&&(pt.update(tt.inputSource,tt.frame,h||a),pt.dispatchEvent({type:tt.type,data:tt.inputSource}))}function z(){s.removeEventListener("select",E),s.removeEventListener("selectstart",E),s.removeEventListener("selectend",E),s.removeEventListener("squeeze",E),s.removeEventListener("squeezestart",E),s.removeEventListener("squeezeend",E),s.removeEventListener("end",z),s.removeEventListener("inputsourceschange",O);for(let tt=0;tt<b.length;tt++){let K=y[tt];K!==null&&(y[tt]=null,b[tt].disconnect(K))}T=null,L=null,x.reset(),t.setRenderTarget(m),d=null,l=null,u=null,s=null,S=null,Ft.stop(),n.isPresenting=!1,t.setPixelRatio(w),t.setSize(P.width,P.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(tt){r=tt,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(tt){o=tt,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||a},this.setReferenceSpace=function(tt){h=tt},this.getBaseLayer=function(){return l!==null?l:d},this.getBinding=function(){return u},this.getFrame=function(){return v},this.getSession=function(){return s},this.setSession=async function(tt){if(s=tt,s!==null){if(m=t.getRenderTarget(),s.addEventListener("select",E),s.addEventListener("selectstart",E),s.addEventListener("selectend",E),s.addEventListener("squeeze",E),s.addEventListener("squeezestart",E),s.addEventListener("squeezeend",E),s.addEventListener("end",z),s.addEventListener("inputsourceschange",O),p.xrCompatible!==!0&&await e.makeXRCompatible(),w=t.getPixelRatio(),t.getSize(P),s.renderState.layers===void 0){let K={antialias:p.antialias,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,K),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),S=new Ln(d.framebufferWidth,d.framebufferHeight,{format:gn,type:In,colorSpace:t.outputColorSpace,stencilBuffer:p.stencil})}else{let K=null,pt=null,it=null;p.depth&&(it=p.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,K=p.stencil?vr:hr,pt=p.stencil?gr:Oi);let Mt={colorFormat:e.RGBA8,depthFormat:it,scaleFactor:r};u=new XRWebGLBinding(s,e),l=u.createProjectionLayer(Mt),s.updateRenderState({layers:[l]}),t.setPixelRatio(1),t.setSize(l.textureWidth,l.textureHeight,!1),S=new Ln(l.textureWidth,l.textureHeight,{format:gn,type:In,depthTexture:new _r(l.textureWidth,l.textureHeight,pt,void 0,void 0,void 0,void 0,void 0,void 0,K),stencilBuffer:p.stencil,colorSpace:t.outputColorSpace,samples:p.antialias?4:0,resolveDepthBuffer:l.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(c),h=null,a=await s.requestReferenceSpace(o),Ft.setContext(s),Ft.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function O(tt){for(let K=0;K<tt.removed.length;K++){let pt=tt.removed[K],it=y.indexOf(pt);it>=0&&(y[it]=null,b[it].disconnect(pt))}for(let K=0;K<tt.added.length;K++){let pt=tt.added[K],it=y.indexOf(pt);if(it===-1){for(let Ot=0;Ot<b.length;Ot++)if(Ot>=y.length){y.push(pt),it=Ot;break}else if(y[Ot]===null){y[Ot]=pt,it=Ot;break}if(it===-1)break}let Mt=b[it];Mt&&Mt.connect(pt)}}let U=new N,X=new N;function B(tt,K,pt){U.setFromMatrixPosition(K.matrixWorld),X.setFromMatrixPosition(pt.matrixWorld);let it=U.distanceTo(X),Mt=K.projectionMatrix.elements,Ot=pt.projectionMatrix.elements,Nt=Mt[14]/(Mt[10]-1),ue=Mt[14]/(Mt[10]+1),Zt=(Mt[9]+1)/Mt[5],mt=(Mt[9]-1)/Mt[5],V=(Mt[8]-1)/Mt[0],Ve=(Ot[8]+1)/Ot[0],jt=Nt*V,ee=Nt*Ve,Bt=it/(-V+Ve),fe=Bt*-V;if(K.matrixWorld.decompose(tt.position,tt.quaternion,tt.scale),tt.translateX(fe),tt.translateZ(Bt),tt.matrixWorld.compose(tt.position,tt.quaternion,tt.scale),tt.matrixWorldInverse.copy(tt.matrixWorld).invert(),Mt[10]===-1)tt.projectionMatrix.copy(K.projectionMatrix),tt.projectionMatrixInverse.copy(K.projectionMatrixInverse);else{let zt=Nt+Bt,D=ue+Bt,R=jt-fe,Z=ee+(it-fe),rt=Zt*ue/D*zt,F=mt*ue/D*zt;tt.projectionMatrix.makePerspective(R,Z,rt,F,zt,D),tt.projectionMatrixInverse.copy(tt.projectionMatrix).invert()}}function st(tt,K){K===null?tt.matrixWorld.copy(tt.matrix):tt.matrixWorld.multiplyMatrices(K.matrixWorld,tt.matrix),tt.matrixWorldInverse.copy(tt.matrixWorld).invert()}this.updateCamera=function(tt){if(s===null)return;let K=tt.near,pt=tt.far;x.texture!==null&&(x.depthNear>0&&(K=x.depthNear),x.depthFar>0&&(pt=x.depthFar)),_.near=I.near=A.near=K,_.far=I.far=A.far=pt,(T!==_.near||L!==_.far)&&(s.updateRenderState({depthNear:_.near,depthFar:_.far}),T=_.near,L=_.far),A.layers.mask=tt.layers.mask|2,I.layers.mask=tt.layers.mask|4,_.layers.mask=A.layers.mask|I.layers.mask;let it=tt.parent,Mt=_.cameras;st(_,it);for(let Ot=0;Ot<Mt.length;Ot++)st(Mt[Ot],it);Mt.length===2?B(_,A,I):_.projectionMatrix.copy(A.projectionMatrix),ct(tt,_,it)};function ct(tt,K,pt){pt===null?tt.matrix.copy(K.matrixWorld):(tt.matrix.copy(pt.matrixWorld),tt.matrix.invert(),tt.matrix.multiply(K.matrixWorld)),tt.matrix.decompose(tt.position,tt.quaternion,tt.scale),tt.updateMatrixWorld(!0),tt.projectionMatrix.copy(K.projectionMatrix),tt.projectionMatrixInverse.copy(K.projectionMatrixInverse),tt.isPerspectiveCamera&&(tt.fov=sh*2*Math.atan(1/tt.projectionMatrix.elements[5]),tt.zoom=1)}this.getCamera=function(){return _},this.getFoveation=function(){if(!(l===null&&d===null))return c},this.setFoveation=function(tt){c=tt,l!==null&&(l.fixedFoveation=tt),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=tt)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(_)};let ft=null;function At(tt,K){if(f=K.getViewerPose(h||a),v=K,f!==null){let pt=f.views;d!==null&&(t.setRenderTargetFramebuffer(S,d.framebuffer),t.setRenderTarget(S));let it=!1;pt.length!==_.cameras.length&&(_.cameras.length=0,it=!0);for(let Ot=0;Ot<pt.length;Ot++){let Nt=pt[Ot],ue=null;if(d!==null)ue=d.getViewport(Nt);else{let mt=u.getViewSubImage(l,Nt);ue=mt.viewport,Ot===0&&(t.setRenderTargetTextures(S,mt.colorTexture,l.ignoreDepthValues?void 0:mt.depthStencilTexture),t.setRenderTarget(S))}let Zt=M[Ot];Zt===void 0&&(Zt=new un,Zt.layers.enable(Ot),Zt.viewport=new Me,M[Ot]=Zt),Zt.matrix.fromArray(Nt.transform.matrix),Zt.matrix.decompose(Zt.position,Zt.quaternion,Zt.scale),Zt.projectionMatrix.fromArray(Nt.projectionMatrix),Zt.projectionMatrixInverse.copy(Zt.projectionMatrix).invert(),Zt.viewport.set(ue.x,ue.y,ue.width,ue.height),Ot===0&&(_.matrix.copy(Zt.matrix),_.matrix.decompose(_.position,_.quaternion,_.scale)),it===!0&&_.cameras.push(Zt)}let Mt=s.enabledFeatures;if(Mt&&Mt.includes("depth-sensing")){let Ot=u.getDepthInformation(pt[0]);Ot&&Ot.isValid&&Ot.texture&&x.init(t,Ot,s.renderState)}}for(let pt=0;pt<b.length;pt++){let it=y[pt],Mt=b[pt];it!==null&&Mt!==void 0&&Mt.update(it,K,h||a)}ft&&ft(tt,K),K.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:K}),v=null}let Ft=new hd;Ft.setAnimationLoop(At),this.setAnimationLoop=function(tt){ft=tt},this.dispose=function(){}}},As=new Tn,Kx=new re;function Jx(i,t){function e(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function n(p,m){m.color.getRGB(p.fogColor.value,ld(i)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function s(p,m,S,b,y){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(p,m):m.isMeshToonMaterial?(r(p,m),u(p,m)):m.isMeshPhongMaterial?(r(p,m),f(p,m)):m.isMeshStandardMaterial?(r(p,m),l(p,m),m.isMeshPhysicalMaterial&&d(p,m,y)):m.isMeshMatcapMaterial?(r(p,m),v(p,m)):m.isMeshDepthMaterial?r(p,m):m.isMeshDistanceMaterial?(r(p,m),x(p,m)):m.isMeshNormalMaterial?r(p,m):m.isLineBasicMaterial?(a(p,m),m.isLineDashedMaterial&&o(p,m)):m.isPointsMaterial?c(p,m,S,b):m.isSpriteMaterial?h(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,e(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===Sn&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,e(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===Sn&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,e(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,e(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);let S=t.get(m),b=S.envMap,y=S.envMapRotation;b&&(p.envMap.value=b,As.copy(y),As.x*=-1,As.y*=-1,As.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(As.y*=-1,As.z*=-1),p.envMapRotation.value.setFromMatrix4(Kx.makeRotationFromEuler(As)),p.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,p.aoMapTransform))}function a(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform))}function o(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function c(p,m,S,b){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*S,p.scale.value=b*.5,m.map&&(p.map.value=m.map,e(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function h(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function f(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function u(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function l(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function d(p,m,S){p.ior.value=m.ior,m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Sn&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=S.texture,p.transmissionSamplerSize.value.set(S.width,S.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,p.specularIntensityMapTransform))}function v(p,m){m.matcap&&(p.matcap.value=m.matcap)}function x(p,m){let S=t.get(m).light;p.referencePosition.value.setFromMatrixPosition(S.matrixWorld),p.nearDistance.value=S.shadow.camera.near,p.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Qx(i,t,e,n){let s={},r={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(S,b){let y=b.program;n.uniformBlockBinding(S,y)}function h(S,b){let y=s[S.id];y===void 0&&(v(S),y=f(S),s[S.id]=y,S.addEventListener("dispose",p));let P=b.program;n.updateUBOMapping(S,P);let w=t.render.frame;r[S.id]!==w&&(l(S),r[S.id]=w)}function f(S){let b=u();S.__bindingPointIndex=b;let y=i.createBuffer(),P=S.__size,w=S.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,P,w),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,b,y),y}function u(){for(let S=0;S<o;S++)if(a.indexOf(S)===-1)return a.push(S),S;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function l(S){let b=s[S.id],y=S.uniforms,P=S.__cache;i.bindBuffer(i.UNIFORM_BUFFER,b);for(let w=0,A=y.length;w<A;w++){let I=Array.isArray(y[w])?y[w]:[y[w]];for(let M=0,_=I.length;M<_;M++){let T=I[M];if(d(T,w,M,P)===!0){let L=T.__offset,E=Array.isArray(T.value)?T.value:[T.value],z=0;for(let O=0;O<E.length;O++){let U=E[O],X=x(U);typeof U=="number"||typeof U=="boolean"?(T.__data[0]=U,i.bufferSubData(i.UNIFORM_BUFFER,L+z,T.__data)):U.isMatrix3?(T.__data[0]=U.elements[0],T.__data[1]=U.elements[1],T.__data[2]=U.elements[2],T.__data[3]=0,T.__data[4]=U.elements[3],T.__data[5]=U.elements[4],T.__data[6]=U.elements[5],T.__data[7]=0,T.__data[8]=U.elements[6],T.__data[9]=U.elements[7],T.__data[10]=U.elements[8],T.__data[11]=0):(U.toArray(T.__data,z),z+=X.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,L,T.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(S,b,y,P){let w=S.value,A=b+"_"+y;if(P[A]===void 0)return typeof w=="number"||typeof w=="boolean"?P[A]=w:P[A]=w.clone(),!0;{let I=P[A];if(typeof w=="number"||typeof w=="boolean"){if(I!==w)return P[A]=w,!0}else if(I.equals(w)===!1)return I.copy(w),!0}return!1}function v(S){let b=S.uniforms,y=0,P=16;for(let A=0,I=b.length;A<I;A++){let M=Array.isArray(b[A])?b[A]:[b[A]];for(let _=0,T=M.length;_<T;_++){let L=M[_],E=Array.isArray(L.value)?L.value:[L.value];for(let z=0,O=E.length;z<O;z++){let U=E[z],X=x(U),B=y%P,st=B%X.boundary,ct=B+st;y+=st,ct!==0&&P-ct<X.storage&&(y+=P-ct),L.__data=new Float32Array(X.storage/Float32Array.BYTES_PER_ELEMENT),L.__offset=y,y+=X.storage}}}let w=y%P;return w>0&&(y+=P-w),S.__size=y,S.__cache={},this}function x(S){let b={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(b.boundary=4,b.storage=4):S.isVector2?(b.boundary=8,b.storage=8):S.isVector3||S.isColor?(b.boundary=16,b.storage=12):S.isVector4?(b.boundary=16,b.storage=16):S.isMatrix3?(b.boundary=48,b.storage=48):S.isMatrix4?(b.boundary=64,b.storage=64):S.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",S),b}function p(S){let b=S.target;b.removeEventListener("dispose",p);let y=a.indexOf(b.__bindingPointIndex);a.splice(y,1),i.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function m(){for(let S in s)i.deleteBuffer(s[S]);a=[],s={},r={}}return{bind:c,update:h,dispose:m}}var Pa=class{constructor(t={}){let{canvas:e=n0(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:h=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:l=!1}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=a;let v=new Uint32Array(4),x=new Int32Array(4),p=null,m=null,S=[],b=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Gn,this.toneMapping=gi,this.toneMappingExposure=1;let y=this,P=!1,w=0,A=0,I=null,M=-1,_=null,T=new Me,L=new Me,E=null,z=new ye(0),O=0,U=e.width,X=e.height,B=1,st=null,ct=null,ft=new Me(0,0,U,X),At=new Me(0,0,U,X),Ft=!1,tt=new Ra,K=!1,pt=!1,it=new re,Mt=new re,Ot=new N,Nt=new Me,ue={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Zt=!1;function mt(){return I===null?B:1}let V=n;function Ve(C,G){return e.getContext(C,G)}try{let C={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:h,powerPreference:f,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Bh}`),e.addEventListener("webglcontextlost",nt,!1),e.addEventListener("webglcontextrestored",ht,!1),e.addEventListener("webglcontextcreationerror",lt,!1),V===null){let G="webgl2";if(V=Ve(G,C),V===null)throw Ve(G)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(C){throw console.error("THREE.WebGLRenderer: "+C.message),C}let jt,ee,Bt,fe,zt,D,R,Z,rt,F,k,et,j,ot,Et,at,dt,Rt,yt,wt,$t,Ht,le,H;function vt(){jt=new pv(V),jt.init(),Ht=new Xx(V,jt),ee=new cv(V,jt,t,Ht),Bt=new Hx(V,jt),ee.reverseDepthBuffer&&l&&Bt.buffers.depth.setReversed(!0),fe=new vv(V),zt=new Px,D=new qx(V,jt,Bt,zt,ee,Ht,fe),R=new hv(y),Z=new dv(y),rt=new S0(V),le=new ov(V,rt),F=new mv(V,rt,fe,le),k=new yv(V,F,rt,fe),yt=new xv(V,ee,D),at=new lv(zt),et=new Cx(y,R,Z,jt,ee,le,at),j=new Jx(y,zt),ot=new Lx,Et=new Ox(jt),Rt=new rv(y,R,Z,Bt,k,d,c),dt=new Vx(y,k,ee),H=new Qx(V,fe,ee,Bt),wt=new av(V,jt,fe),$t=new gv(V,jt,fe),fe.programs=et.programs,y.capabilities=ee,y.extensions=jt,y.properties=zt,y.renderLists=ot,y.shadowMap=dt,y.state=Bt,y.info=fe}vt();let Y=new yh(y,V);this.xr=Y,this.getContext=function(){return V},this.getContextAttributes=function(){return V.getContextAttributes()},this.forceContextLoss=function(){let C=jt.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=jt.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return B},this.setPixelRatio=function(C){C!==void 0&&(B=C,this.setSize(U,X,!1))},this.getSize=function(C){return C.set(U,X)},this.setSize=function(C,G,$=!0){if(Y.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}U=C,X=G,e.width=Math.floor(C*B),e.height=Math.floor(G*B),$===!0&&(e.style.width=C+"px",e.style.height=G+"px"),this.setViewport(0,0,C,G)},this.getDrawingBufferSize=function(C){return C.set(U*B,X*B).floor()},this.setDrawingBufferSize=function(C,G,$){U=C,X=G,B=$,e.width=Math.floor(C*$),e.height=Math.floor(G*$),this.setViewport(0,0,C,G)},this.getCurrentViewport=function(C){return C.copy(T)},this.getViewport=function(C){return C.copy(ft)},this.setViewport=function(C,G,$,J){C.isVector4?ft.set(C.x,C.y,C.z,C.w):ft.set(C,G,$,J),Bt.viewport(T.copy(ft).multiplyScalar(B).round())},this.getScissor=function(C){return C.copy(At)},this.setScissor=function(C,G,$,J){C.isVector4?At.set(C.x,C.y,C.z,C.w):At.set(C,G,$,J),Bt.scissor(L.copy(At).multiplyScalar(B).round())},this.getScissorTest=function(){return Ft},this.setScissorTest=function(C){Bt.setScissorTest(Ft=C)},this.setOpaqueSort=function(C){st=C},this.setTransparentSort=function(C){ct=C},this.getClearColor=function(C){return C.copy(Rt.getClearColor())},this.setClearColor=function(){Rt.setClearColor.apply(Rt,arguments)},this.getClearAlpha=function(){return Rt.getClearAlpha()},this.setClearAlpha=function(){Rt.setClearAlpha.apply(Rt,arguments)},this.clear=function(C=!0,G=!0,$=!0){let J=0;if(C){let W=!1;if(I!==null){let ut=I.texture.format;W=ut===Zh||ut===Yh||ut===Xh}if(W){let ut=I.texture.type,Tt=ut===In||ut===Oi||ut===lo||ut===gr||ut===Hh||ut===Wh,Lt=Rt.getClearColor(),It=Rt.getClearAlpha(),Wt=Lt.r,qt=Lt.g,Dt=Lt.b;Tt?(v[0]=Wt,v[1]=qt,v[2]=Dt,v[3]=It,V.clearBufferuiv(V.COLOR,0,v)):(x[0]=Wt,x[1]=qt,x[2]=Dt,x[3]=It,V.clearBufferiv(V.COLOR,0,x))}else J|=V.COLOR_BUFFER_BIT}G&&(J|=V.DEPTH_BUFFER_BIT),$&&(J|=V.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),V.clear(J)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",nt,!1),e.removeEventListener("webglcontextrestored",ht,!1),e.removeEventListener("webglcontextcreationerror",lt,!1),ot.dispose(),Et.dispose(),zt.dispose(),R.dispose(),Z.dispose(),k.dispose(),le.dispose(),H.dispose(),et.dispose(),Y.dispose(),Y.removeEventListener("sessionstart",Bn),Y.removeEventListener("sessionend",Ji),Qe.stop()};function nt(C){C.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),P=!0}function ht(){console.log("THREE.WebGLRenderer: Context Restored."),P=!1;let C=fe.autoReset,G=dt.enabled,$=dt.autoUpdate,J=dt.needsUpdate,W=dt.type;vt(),fe.autoReset=C,dt.enabled=G,dt.autoUpdate=$,dt.needsUpdate=J,dt.type=W}function lt(C){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function Ut(C){let G=C.target;G.removeEventListener("dispose",Ut),ae(G)}function ae(C){oe(C),zt.remove(C)}function oe(C){let G=zt.get(C).programs;G!==void 0&&(G.forEach(function($){et.releaseProgram($)}),C.isShaderMaterial&&et.releaseShaderCache(C))}this.renderBufferDirect=function(C,G,$,J,W,ut){G===null&&(G=ue);let Tt=W.isMesh&&W.matrixWorld.determinant()<0,Lt=Yr(C,G,$,J,W);Bt.setMaterial(J,Tt);let It=$.index,Wt=1;if(J.wireframe===!0){if(It=F.getWireframeAttribute($),It===void 0)return;Wt=2}let qt=$.drawRange,Dt=$.attributes.position,he=qt.start*Wt,be=(qt.start+qt.count)*Wt;ut!==null&&(he=Math.max(he,ut.start*Wt),be=Math.min(be,(ut.start+ut.count)*Wt)),It!==null?(he=Math.max(he,0),be=Math.min(be,It.count)):Dt!=null&&(he=Math.max(he,0),be=Math.min(be,Dt.count));let Ae=be-he;if(Ae<0||Ae===1/0)return;le.setup(W,J,Lt,$,It);let je,ne=wt;if(It!==null&&(je=rt.get(It),ne=$t,ne.setIndex(je)),W.isMesh)J.wireframe===!0?(Bt.setLineWidth(J.wireframeLinewidth*mt()),ne.setMode(V.LINES)):ne.setMode(V.TRIANGLES);else if(W.isLine){let bt=J.linewidth;bt===void 0&&(bt=1),Bt.setLineWidth(bt*mt()),W.isLineSegments?ne.setMode(V.LINES):W.isLineLoop?ne.setMode(V.LINE_LOOP):ne.setMode(V.LINE_STRIP)}else W.isPoints?ne.setMode(V.POINTS):W.isSprite&&ne.setMode(V.TRIANGLES);if(W.isBatchedMesh)if(W._multiDrawInstances!==null)ne.renderMultiDrawInstances(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount,W._multiDrawInstances);else if(jt.get("WEBGL_multi_draw"))ne.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{let bt=W._multiDrawStarts,Qn=W._multiDrawCounts,de=W._multiDrawCount,Rn=It?rt.get(It).bytesPerElement:1,hi=zt.get(J).currentProgram.getUniforms();for(let tn=0;tn<de;tn++)hi.setValue(V,"_gl_DrawID",tn),ne.render(bt[tn]/Rn,Qn[tn])}else if(W.isInstancedMesh)ne.renderInstances(he,Ae,W.count);else if($.isInstancedBufferGeometry){let bt=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,Qn=Math.min($.instanceCount,bt);ne.renderInstances(he,Ae,Qn)}else ne.render(he,Ae)};function Kt(C,G,$){C.transparent===!0&&C.side===Hn&&C.forceSinglePass===!1?(C.side=Sn,C.needsUpdate=!0,Ri(C,G,$),C.side=os,C.needsUpdate=!0,Ri(C,G,$),C.side=Hn):Ri(C,G,$)}this.compile=function(C,G,$=null){$===null&&($=C),m=Et.get($),m.init(G),b.push(m),$.traverseVisible(function(W){W.isLight&&W.layers.test(G.layers)&&(m.pushLight(W),W.castShadow&&m.pushShadow(W))}),C!==$&&C.traverseVisible(function(W){W.isLight&&W.layers.test(G.layers)&&(m.pushLight(W),W.castShadow&&m.pushShadow(W))}),m.setupLights();let J=new Set;return C.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;let ut=W.material;if(ut)if(Array.isArray(ut))for(let Tt=0;Tt<ut.length;Tt++){let Lt=ut[Tt];Kt(Lt,$,W),J.add(Lt)}else Kt(ut,$,W),J.add(ut)}),b.pop(),m=null,J},this.compileAsync=function(C,G,$=null){let J=this.compile(C,G,$);return new Promise(W=>{function ut(){if(J.forEach(function(Tt){zt.get(Tt).currentProgram.isReady()&&J.delete(Tt)}),J.size===0){W(C);return}setTimeout(ut,10)}jt.get("KHR_parallel_shader_compile")!==null?ut():setTimeout(ut,10)})};let ze=null;function on(C){ze&&ze(C)}function Bn(){Qe.stop()}function Ji(){Qe.start()}let Qe=new hd;Qe.setAnimationLoop(on),typeof self<"u"&&Qe.setContext(self),this.setAnimationLoop=function(C){ze=C,Y.setAnimationLoop(C),C===null?Qe.stop():Qe.start()},Y.addEventListener("sessionstart",Bn),Y.addEventListener("sessionend",Ji),this.render=function(C,G){if(G!==void 0&&G.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),G.parent===null&&G.matrixWorldAutoUpdate===!0&&G.updateMatrixWorld(),Y.enabled===!0&&Y.isPresenting===!0&&(Y.cameraAutoUpdate===!0&&Y.updateCamera(G),G=Y.getCamera()),C.isScene===!0&&C.onBeforeRender(y,C,G,I),m=Et.get(C,b.length),m.init(G),b.push(m),Mt.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),tt.setFromProjectionMatrix(Mt),pt=this.localClippingEnabled,K=at.init(this.clippingPlanes,pt),p=ot.get(C,S.length),p.init(),S.push(p),Y.enabled===!0&&Y.isPresenting===!0){let ut=y.xr.getDepthSensingMesh();ut!==null&&qr(ut,G,-1/0,y.sortObjects)}qr(C,G,0,y.sortObjects),p.finish(),y.sortObjects===!0&&p.sort(st,ct),Zt=Y.enabled===!1||Y.isPresenting===!1||Y.hasDepthSensing()===!1,Zt&&Rt.addToRenderList(p,C),this.info.render.frame++,K===!0&&at.beginShadows();let $=m.state.shadowsArray;dt.render($,C,G),K===!0&&at.endShadows(),this.info.autoReset===!0&&this.info.reset();let J=p.opaque,W=p.transmissive;if(m.setupLights(),G.isArrayCamera){let ut=G.cameras;if(W.length>0)for(let Tt=0,Lt=ut.length;Tt<Lt;Tt++){let It=ut[Tt];Ei(J,W,C,It)}Zt&&Rt.render(C);for(let Tt=0,Lt=ut.length;Tt<Lt;Tt++){let It=ut[Tt];No(p,C,It,It.viewport)}}else W.length>0&&Ei(J,W,C,G),Zt&&Rt.render(C),No(p,C,G);I!==null&&(D.updateMultisampleRenderTarget(I),D.updateRenderTargetMipmap(I)),C.isScene===!0&&C.onAfterRender(y,C,G),le.resetDefaultState(),M=-1,_=null,b.pop(),b.length>0?(m=b[b.length-1],K===!0&&at.setGlobalState(y.clippingPlanes,m.state.camera)):m=null,S.pop(),S.length>0?p=S[S.length-1]:p=null};function qr(C,G,$,J){if(C.visible===!1)return;if(C.layers.test(G.layers)){if(C.isGroup)$=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(G);else if(C.isLight)m.pushLight(C),C.castShadow&&m.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||tt.intersectsSprite(C)){J&&Nt.setFromMatrixPosition(C.matrixWorld).applyMatrix4(Mt);let Tt=k.update(C),Lt=C.material;Lt.visible&&p.push(C,Tt,Lt,$,Nt.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||tt.intersectsObject(C))){let Tt=k.update(C),Lt=C.material;if(J&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),Nt.copy(C.boundingSphere.center)):(Tt.boundingSphere===null&&Tt.computeBoundingSphere(),Nt.copy(Tt.boundingSphere.center)),Nt.applyMatrix4(C.matrixWorld).applyMatrix4(Mt)),Array.isArray(Lt)){let It=Tt.groups;for(let Wt=0,qt=It.length;Wt<qt;Wt++){let Dt=It[Wt],he=Lt[Dt.materialIndex];he&&he.visible&&p.push(C,Tt,he,$,Nt.z,Dt)}}else Lt.visible&&p.push(C,Tt,Lt,$,Nt.z,null)}}let ut=C.children;for(let Tt=0,Lt=ut.length;Tt<Lt;Tt++)qr(ut[Tt],G,$,J)}function No(C,G,$,J){let W=C.opaque,ut=C.transmissive,Tt=C.transparent;m.setupLightsView($),K===!0&&at.setGlobalState(y.clippingPlanes,$),J&&Bt.viewport(T.copy(J)),W.length>0&&kn(W,G,$),ut.length>0&&kn(ut,G,$),Tt.length>0&&kn(Tt,G,$),Bt.buffers.depth.setTest(!0),Bt.buffers.depth.setMask(!0),Bt.buffers.color.setMask(!0),Bt.setPolygonOffset(!1)}function Ei(C,G,$,J){if(($.isScene===!0?$.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[J.id]===void 0&&(m.state.transmissionRenderTarget[J.id]=new Ln(1,1,{generateMipmaps:!0,type:jt.has("EXT_color_buffer_half_float")||jt.has("EXT_color_buffer_float")?xo:In,minFilter:pi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ge.workingColorSpace}));let ut=m.state.transmissionRenderTarget[J.id],Tt=J.viewport||T;ut.setSize(Tt.z,Tt.w);let Lt=y.getRenderTarget();y.setRenderTarget(ut),y.getClearColor(z),O=y.getClearAlpha(),O<1&&y.setClearColor(16777215,.5),y.clear(),Zt&&Rt.render($);let It=y.toneMapping;y.toneMapping=gi;let Wt=J.viewport;if(J.viewport!==void 0&&(J.viewport=void 0),m.setupLightsView(J),K===!0&&at.setGlobalState(y.clippingPlanes,J),kn(C,$,J),D.updateMultisampleRenderTarget(ut),D.updateRenderTargetMipmap(ut),jt.has("WEBGL_multisampled_render_to_texture")===!1){let qt=!1;for(let Dt=0,he=G.length;Dt<he;Dt++){let be=G[Dt],Ae=be.object,je=be.geometry,ne=be.material,bt=be.group;if(ne.side===Hn&&Ae.layers.test(J.layers)){let Qn=ne.side;ne.side=Sn,ne.needsUpdate=!0,qs(Ae,$,J,je,ne,bt),ne.side=Qn,ne.needsUpdate=!0,qt=!0}}qt===!0&&(D.updateMultisampleRenderTarget(ut),D.updateRenderTargetMipmap(ut))}y.setRenderTarget(Lt),y.setClearColor(z,O),Wt!==void 0&&(J.viewport=Wt),y.toneMapping=It}function kn(C,G,$){let J=G.isScene===!0?G.overrideMaterial:null;for(let W=0,ut=C.length;W<ut;W++){let Tt=C[W],Lt=Tt.object,It=Tt.geometry,Wt=J===null?Tt.material:J,qt=Tt.group;Lt.layers.test($.layers)&&qs(Lt,G,$,It,Wt,qt)}}function qs(C,G,$,J,W,ut){C.onBeforeRender(y,G,$,J,W,ut),C.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),W.onBeforeRender(y,G,$,J,C,ut),W.transparent===!0&&W.side===Hn&&W.forceSinglePass===!1?(W.side=Sn,W.needsUpdate=!0,y.renderBufferDirect($,G,J,W,C,ut),W.side=os,W.needsUpdate=!0,y.renderBufferDirect($,G,J,W,C,ut),W.side=Hn):y.renderBufferDirect($,G,J,W,C,ut),C.onAfterRender(y,G,$,J,W,ut)}function Ri(C,G,$){G.isScene!==!0&&(G=ue);let J=zt.get(C),W=m.state.lights,ut=m.state.shadowsArray,Tt=W.state.version,Lt=et.getParameters(C,W.state,ut,G,$),It=et.getProgramCacheKey(Lt),Wt=J.programs;J.environment=C.isMeshStandardMaterial?G.environment:null,J.fog=G.fog,J.envMap=(C.isMeshStandardMaterial?Z:R).get(C.envMap||J.environment),J.envMapRotation=J.environment!==null&&C.envMap===null?G.environmentRotation:C.envMapRotation,Wt===void 0&&(C.addEventListener("dispose",Ut),Wt=new Map,J.programs=Wt);let qt=Wt.get(It);if(qt!==void 0){if(J.currentProgram===qt&&J.lightsStateVersion===Tt)return Xr(C,Lt),qt}else Lt.uniforms=et.getUniforms(C),C.onBeforeCompile(Lt,y),qt=et.acquireProgram(Lt,It),Wt.set(It,qt),J.uniforms=Lt.uniforms;let Dt=J.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(Dt.clippingPlanes=at.uniform),Xr(C,Lt),J.needsLights=Fc(C),J.lightsStateVersion=Tt,J.needsLights&&(Dt.ambientLightColor.value=W.state.ambient,Dt.lightProbe.value=W.state.probe,Dt.directionalLights.value=W.state.directional,Dt.directionalLightShadows.value=W.state.directionalShadow,Dt.spotLights.value=W.state.spot,Dt.spotLightShadows.value=W.state.spotShadow,Dt.rectAreaLights.value=W.state.rectArea,Dt.ltc_1.value=W.state.rectAreaLTC1,Dt.ltc_2.value=W.state.rectAreaLTC2,Dt.pointLights.value=W.state.point,Dt.pointLightShadows.value=W.state.pointShadow,Dt.hemisphereLights.value=W.state.hemi,Dt.directionalShadowMap.value=W.state.directionalShadowMap,Dt.directionalShadowMatrix.value=W.state.directionalShadowMatrix,Dt.spotShadowMap.value=W.state.spotShadowMap,Dt.spotLightMatrix.value=W.state.spotLightMatrix,Dt.spotLightMap.value=W.state.spotLightMap,Dt.pointShadowMap.value=W.state.pointShadowMap,Dt.pointShadowMatrix.value=W.state.pointShadowMatrix),J.currentProgram=qt,J.uniformsList=null,qt}function Xs(C){if(C.uniformsList===null){let G=C.currentProgram.getUniforms();C.uniformsList=fr.seqWithValue(G.seq,C.uniforms)}return C.uniformsList}function Xr(C,G){let $=zt.get(C);$.outputColorSpace=G.outputColorSpace,$.batching=G.batching,$.batchingColor=G.batchingColor,$.instancing=G.instancing,$.instancingColor=G.instancingColor,$.instancingMorph=G.instancingMorph,$.skinning=G.skinning,$.morphTargets=G.morphTargets,$.morphNormals=G.morphNormals,$.morphColors=G.morphColors,$.morphTargetsCount=G.morphTargetsCount,$.numClippingPlanes=G.numClippingPlanes,$.numIntersection=G.numClipIntersection,$.vertexAlphas=G.vertexAlphas,$.vertexTangents=G.vertexTangents,$.toneMapping=G.toneMapping}function Yr(C,G,$,J,W){G.isScene!==!0&&(G=ue),D.resetTextureUnits();let ut=G.fog,Tt=J.isMeshStandardMaterial?G.environment:null,Lt=I===null?y.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:ls,It=(J.isMeshStandardMaterial?Z:R).get(J.envMap||Tt),Wt=J.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,qt=!!$.attributes.tangent&&(!!J.normalMap||J.anisotropy>0),Dt=!!$.morphAttributes.position,he=!!$.morphAttributes.normal,be=!!$.morphAttributes.color,Ae=gi;J.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&(Ae=y.toneMapping);let je=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,ne=je!==void 0?je.length:0,bt=zt.get(J),Qn=m.state.lights;if(K===!0&&(pt===!0||C!==_)){let Fe=C===_&&J.id===M;at.setState(J,C,Fe)}let de=!1;J.version===bt.__version?(bt.needsLights&&bt.lightsStateVersion!==Qn.state.version||bt.outputColorSpace!==Lt||W.isBatchedMesh&&bt.batching===!1||!W.isBatchedMesh&&bt.batching===!0||W.isBatchedMesh&&bt.batchingColor===!0&&W.colorTexture===null||W.isBatchedMesh&&bt.batchingColor===!1&&W.colorTexture!==null||W.isInstancedMesh&&bt.instancing===!1||!W.isInstancedMesh&&bt.instancing===!0||W.isSkinnedMesh&&bt.skinning===!1||!W.isSkinnedMesh&&bt.skinning===!0||W.isInstancedMesh&&bt.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&bt.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&bt.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&bt.instancingMorph===!1&&W.morphTexture!==null||bt.envMap!==It||J.fog===!0&&bt.fog!==ut||bt.numClippingPlanes!==void 0&&(bt.numClippingPlanes!==at.numPlanes||bt.numIntersection!==at.numIntersection)||bt.vertexAlphas!==Wt||bt.vertexTangents!==qt||bt.morphTargets!==Dt||bt.morphNormals!==he||bt.morphColors!==be||bt.toneMapping!==Ae||bt.morphTargetsCount!==ne)&&(de=!0):(de=!0,bt.__version=J.version);let Rn=bt.currentProgram;de===!0&&(Rn=Ri(J,G,W));let hi=!1,tn=!1,xs=!1,ve=Rn.getUniforms(),an=bt.uniforms;if(Bt.useProgram(Rn.program)&&(hi=!0,tn=!0,xs=!0),J.id!==M&&(M=J.id,tn=!0),hi||_!==C){Bt.buffers.depth.getReversed()?(it.copy(C.projectionMatrix),s0(it),r0(it),ve.setValue(V,"projectionMatrix",it)):ve.setValue(V,"projectionMatrix",C.projectionMatrix),ve.setValue(V,"viewMatrix",C.matrixWorldInverse);let dn=ve.map.cameraPosition;dn!==void 0&&dn.setValue(V,Ot.setFromMatrixPosition(C.matrixWorld)),ee.logarithmicDepthBuffer&&ve.setValue(V,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(J.isMeshPhongMaterial||J.isMeshToonMaterial||J.isMeshLambertMaterial||J.isMeshBasicMaterial||J.isMeshStandardMaterial||J.isShaderMaterial)&&ve.setValue(V,"isOrthographic",C.isOrthographicCamera===!0),_!==C&&(_=C,tn=!0,xs=!0)}if(W.isSkinnedMesh){ve.setOptional(V,W,"bindMatrix"),ve.setOptional(V,W,"bindMatrixInverse");let Fe=W.skeleton;Fe&&(Fe.boneTexture===null&&Fe.computeBoneTexture(),ve.setValue(V,"boneTexture",Fe.boneTexture,D))}W.isBatchedMesh&&(ve.setOptional(V,W,"batchingTexture"),ve.setValue(V,"batchingTexture",W._matricesTexture,D),ve.setOptional(V,W,"batchingIdTexture"),ve.setValue(V,"batchingIdTexture",W._indirectTexture,D),ve.setOptional(V,W,"batchingColorTexture"),W._colorsTexture!==null&&ve.setValue(V,"batchingColorTexture",W._colorsTexture,D));let ui=$.morphAttributes;if((ui.position!==void 0||ui.normal!==void 0||ui.color!==void 0)&&yt.update(W,$,Rn),(tn||bt.receiveShadow!==W.receiveShadow)&&(bt.receiveShadow=W.receiveShadow,ve.setValue(V,"receiveShadow",W.receiveShadow)),J.isMeshGouraudMaterial&&J.envMap!==null&&(an.envMap.value=It,an.flipEnvMap.value=It.isCubeTexture&&It.isRenderTargetTexture===!1?-1:1),J.isMeshStandardMaterial&&J.envMap===null&&G.environment!==null&&(an.envMapIntensity.value=G.environmentIntensity),tn&&(ve.setValue(V,"toneMappingExposure",y.toneMappingExposure),bt.needsLights&&zo(an,xs),ut&&J.fog===!0&&j.refreshFogUniforms(an,ut),j.refreshMaterialUniforms(an,J,B,X,m.state.transmissionRenderTarget[C.id]),fr.upload(V,Xs(bt),an,D)),J.isShaderMaterial&&J.uniformsNeedUpdate===!0&&(fr.upload(V,Xs(bt),an,D),J.uniformsNeedUpdate=!1),J.isSpriteMaterial&&ve.setValue(V,"center",W.center),ve.setValue(V,"modelViewMatrix",W.modelViewMatrix),ve.setValue(V,"normalMatrix",W.normalMatrix),ve.setValue(V,"modelMatrix",W.matrixWorld),J.isShaderMaterial||J.isRawShaderMaterial){let Fe=J.uniformsGroups;for(let dn=0,wn=Fe.length;dn<wn;dn++){let ys=Fe[dn];H.update(ys,Rn),H.bind(ys,Rn)}}return Rn}function zo(C,G){C.ambientLightColor.needsUpdate=G,C.lightProbe.needsUpdate=G,C.directionalLights.needsUpdate=G,C.directionalLightShadows.needsUpdate=G,C.pointLights.needsUpdate=G,C.pointLightShadows.needsUpdate=G,C.spotLights.needsUpdate=G,C.spotLightShadows.needsUpdate=G,C.rectAreaLights.needsUpdate=G,C.hemisphereLights.needsUpdate=G}function Fc(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(C,G,$){zt.get(C.texture).__webglTexture=G,zt.get(C.depthTexture).__webglTexture=$;let J=zt.get(C);J.__hasExternalTextures=!0,J.__autoAllocateDepthBuffer=$===void 0,J.__autoAllocateDepthBuffer||jt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),J.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(C,G){let $=zt.get(C);$.__webglFramebuffer=G,$.__useDefaultFramebuffer=G===void 0},this.setRenderTarget=function(C,G=0,$=0){I=C,w=G,A=$;let J=!0,W=null,ut=!1,Tt=!1;if(C){let It=zt.get(C);if(It.__useDefaultFramebuffer!==void 0)Bt.bindFramebuffer(V.FRAMEBUFFER,null),J=!1;else if(It.__webglFramebuffer===void 0)D.setupRenderTarget(C);else if(It.__hasExternalTextures)D.rebindTextures(C,zt.get(C.texture).__webglTexture,zt.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){let Dt=C.depthTexture;if(It.__boundDepthTexture!==Dt){if(Dt!==null&&zt.has(Dt)&&(C.width!==Dt.image.width||C.height!==Dt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");D.setupDepthRenderbuffer(C)}}let Wt=C.texture;(Wt.isData3DTexture||Wt.isDataArrayTexture||Wt.isCompressedArrayTexture)&&(Tt=!0);let qt=zt.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(qt[G])?W=qt[G][$]:W=qt[G],ut=!0):C.samples>0&&D.useMultisampledRTT(C)===!1?W=zt.get(C).__webglMultisampledFramebuffer:Array.isArray(qt)?W=qt[$]:W=qt,T.copy(C.viewport),L.copy(C.scissor),E=C.scissorTest}else T.copy(ft).multiplyScalar(B).floor(),L.copy(At).multiplyScalar(B).floor(),E=Ft;if(Bt.bindFramebuffer(V.FRAMEBUFFER,W)&&J&&Bt.drawBuffers(C,W),Bt.viewport(T),Bt.scissor(L),Bt.setScissorTest(E),ut){let It=zt.get(C.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_CUBE_MAP_POSITIVE_X+G,It.__webglTexture,$)}else if(Tt){let It=zt.get(C.texture),Wt=G||0;V.framebufferTextureLayer(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,It.__webglTexture,$||0,Wt)}M=-1},this.readRenderTargetPixels=function(C,G,$,J,W,ut,Tt){if(!(C&&C.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Lt=zt.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Tt!==void 0&&(Lt=Lt[Tt]),Lt){Bt.bindFramebuffer(V.FRAMEBUFFER,Lt);try{let It=C.texture,Wt=It.format,qt=It.type;if(!ee.textureFormatReadable(Wt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ee.textureTypeReadable(qt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}G>=0&&G<=C.width-J&&$>=0&&$<=C.height-W&&V.readPixels(G,$,J,W,Ht.convert(Wt),Ht.convert(qt),ut)}finally{let It=I!==null?zt.get(I).__webglFramebuffer:null;Bt.bindFramebuffer(V.FRAMEBUFFER,It)}}},this.readRenderTargetPixelsAsync=async function(C,G,$,J,W,ut,Tt){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Lt=zt.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Tt!==void 0&&(Lt=Lt[Tt]),Lt){let It=C.texture,Wt=It.format,qt=It.type;if(!ee.textureFormatReadable(Wt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ee.textureTypeReadable(qt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(G>=0&&G<=C.width-J&&$>=0&&$<=C.height-W){Bt.bindFramebuffer(V.FRAMEBUFFER,Lt);let Dt=V.createBuffer();V.bindBuffer(V.PIXEL_PACK_BUFFER,Dt),V.bufferData(V.PIXEL_PACK_BUFFER,ut.byteLength,V.STREAM_READ),V.readPixels(G,$,J,W,Ht.convert(Wt),Ht.convert(qt),0);let he=I!==null?zt.get(I).__webglFramebuffer:null;Bt.bindFramebuffer(V.FRAMEBUFFER,he);let be=V.fenceSync(V.SYNC_GPU_COMMANDS_COMPLETE,0);return V.flush(),await i0(V,be,4),V.bindBuffer(V.PIXEL_PACK_BUFFER,Dt),V.getBufferSubData(V.PIXEL_PACK_BUFFER,0,ut),V.deleteBuffer(Dt),V.deleteSync(be),ut}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(C,G=null,$=0){C.isTexture!==!0&&(no("WebGLRenderer: copyFramebufferToTexture function signature has changed."),G=arguments[0]||null,C=arguments[1]);let J=Math.pow(2,-$),W=Math.floor(C.image.width*J),ut=Math.floor(C.image.height*J),Tt=G!==null?G.x:0,Lt=G!==null?G.y:0;D.setTexture2D(C,0),V.copyTexSubImage2D(V.TEXTURE_2D,$,0,0,Tt,Lt,W,ut),Bt.unbindTexture()},this.copyTextureToTexture=function(C,G,$=null,J=null,W=0){C.isTexture!==!0&&(no("WebGLRenderer: copyTextureToTexture function signature has changed."),J=arguments[0]||null,C=arguments[1],G=arguments[2],W=arguments[3]||0,$=null);let ut,Tt,Lt,It,Wt,qt,Dt,he,be,Ae=C.isCompressedTexture?C.mipmaps[W]:C.image;$!==null?(ut=$.max.x-$.min.x,Tt=$.max.y-$.min.y,Lt=$.isBox3?$.max.z-$.min.z:1,It=$.min.x,Wt=$.min.y,qt=$.isBox3?$.min.z:0):(ut=Ae.width,Tt=Ae.height,Lt=Ae.depth||1,It=0,Wt=0,qt=0),J!==null?(Dt=J.x,he=J.y,be=J.z):(Dt=0,he=0,be=0);let je=Ht.convert(G.format),ne=Ht.convert(G.type),bt;G.isData3DTexture?(D.setTexture3D(G,0),bt=V.TEXTURE_3D):G.isDataArrayTexture||G.isCompressedArrayTexture?(D.setTexture2DArray(G,0),bt=V.TEXTURE_2D_ARRAY):(D.setTexture2D(G,0),bt=V.TEXTURE_2D),V.pixelStorei(V.UNPACK_FLIP_Y_WEBGL,G.flipY),V.pixelStorei(V.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),V.pixelStorei(V.UNPACK_ALIGNMENT,G.unpackAlignment);let Qn=V.getParameter(V.UNPACK_ROW_LENGTH),de=V.getParameter(V.UNPACK_IMAGE_HEIGHT),Rn=V.getParameter(V.UNPACK_SKIP_PIXELS),hi=V.getParameter(V.UNPACK_SKIP_ROWS),tn=V.getParameter(V.UNPACK_SKIP_IMAGES);V.pixelStorei(V.UNPACK_ROW_LENGTH,Ae.width),V.pixelStorei(V.UNPACK_IMAGE_HEIGHT,Ae.height),V.pixelStorei(V.UNPACK_SKIP_PIXELS,It),V.pixelStorei(V.UNPACK_SKIP_ROWS,Wt),V.pixelStorei(V.UNPACK_SKIP_IMAGES,qt);let xs=C.isDataArrayTexture||C.isData3DTexture,ve=G.isDataArrayTexture||G.isData3DTexture;if(C.isRenderTargetTexture||C.isDepthTexture){let an=zt.get(C),ui=zt.get(G),Fe=zt.get(an.__renderTarget),dn=zt.get(ui.__renderTarget);Bt.bindFramebuffer(V.READ_FRAMEBUFFER,Fe.__webglFramebuffer),Bt.bindFramebuffer(V.DRAW_FRAMEBUFFER,dn.__webglFramebuffer);for(let wn=0;wn<Lt;wn++)xs&&V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,zt.get(C).__webglTexture,W,qt+wn),C.isDepthTexture?(ve&&V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,zt.get(G).__webglTexture,W,be+wn),V.blitFramebuffer(It,Wt,ut,Tt,Dt,he,ut,Tt,V.DEPTH_BUFFER_BIT,V.NEAREST)):ve?V.copyTexSubImage3D(bt,W,Dt,he,be+wn,It,Wt,ut,Tt):V.copyTexSubImage2D(bt,W,Dt,he,be+wn,It,Wt,ut,Tt);Bt.bindFramebuffer(V.READ_FRAMEBUFFER,null),Bt.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else ve?C.isDataTexture||C.isData3DTexture?V.texSubImage3D(bt,W,Dt,he,be,ut,Tt,Lt,je,ne,Ae.data):G.isCompressedArrayTexture?V.compressedTexSubImage3D(bt,W,Dt,he,be,ut,Tt,Lt,je,Ae.data):V.texSubImage3D(bt,W,Dt,he,be,ut,Tt,Lt,je,ne,Ae):C.isDataTexture?V.texSubImage2D(V.TEXTURE_2D,W,Dt,he,ut,Tt,je,ne,Ae.data):C.isCompressedTexture?V.compressedTexSubImage2D(V.TEXTURE_2D,W,Dt,he,Ae.width,Ae.height,je,Ae.data):V.texSubImage2D(V.TEXTURE_2D,W,Dt,he,ut,Tt,je,ne,Ae);V.pixelStorei(V.UNPACK_ROW_LENGTH,Qn),V.pixelStorei(V.UNPACK_IMAGE_HEIGHT,de),V.pixelStorei(V.UNPACK_SKIP_PIXELS,Rn),V.pixelStorei(V.UNPACK_SKIP_ROWS,hi),V.pixelStorei(V.UNPACK_SKIP_IMAGES,tn),W===0&&G.generateMipmaps&&V.generateMipmap(bt),Bt.unbindTexture()},this.copyTextureToTexture3D=function(C,G,$=null,J=null,W=0){return C.isTexture!==!0&&(no("WebGLRenderer: copyTextureToTexture3D function signature has changed."),$=arguments[0]||null,J=arguments[1]||null,C=arguments[2],G=arguments[3],W=arguments[4]||0),no('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(C,G,$,J,W)},this.initRenderTarget=function(C){zt.get(C).__webglFramebuffer===void 0&&D.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?D.setTextureCube(C,0):C.isData3DTexture?D.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?D.setTexture2DArray(C,0):D.setTexture2D(C,0),Bt.unbindTexture()},this.resetState=function(){w=0,A=0,I=null,Bt.reset(),le.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return zi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=ge._getDrawingBufferColorSpace(t),e.unpackColorSpace=ge._getUnpackColorSpace()}};var br=class extends Wn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Tn,this.environmentIntensity=1,this.environmentRotation=new Tn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},Dn=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=ih,this.updateRanges=[],this.version=0,this.uuid=rs()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=rs()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=rs()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},pn=new N,An=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)pn.fromBufferAttribute(this,e),pn.applyMatrix4(t),this.setXYZ(e,pn.x,pn.y,pn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)pn.fromBufferAttribute(this,e),pn.applyNormalMatrix(t),this.setXYZ(e,pn.x,pn.y,pn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)pn.fromBufferAttribute(this,e),pn.transformDirection(t),this.setXYZ(e,pn.x,pn.y,pn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=di(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Pe(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=Pe(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=Pe(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=Pe(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=Pe(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=di(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=di(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=di(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=di(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=Pe(e,this.array),n=Pe(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=Pe(e,this.array),n=Pe(n,this.array),s=Pe(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=Pe(e,this.array),n=Pe(n,this.array),s=Pe(s,this.array),r=Pe(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new kt(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};var _h=class extends vn{constructor(t=null,e=1,n=1,s,r,a,o,c,h=fn,f=fn,u,l){super(null,a,o,c,h,f,s,r,u,l),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ia=class extends kt{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},ar=new re,Hf=new re,oa=[],Wf=new si,jx=new re,to=new Ee,eo=new vi,La=class extends Ee{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Ia(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,jx)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new si),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ar),Wf.copy(t.boundingBox).applyMatrix4(ar),this.boundingBox.union(Wf)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new vi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ar),eo.copy(t.boundingSphere).applyMatrix4(ar),this.boundingSphere.union(eo)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(to.geometry=this.geometry,to.material=this.material,to.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),eo.copy(this.boundingSphere),eo.applyMatrix4(n),t.ray.intersectsSphere(eo)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ar),Hf.multiplyMatrices(n,ar),to.matrixWorld=Hf,to.raycast(t,oa);for(let a=0,o=oa.length;a<o;a++){let c=oa[a];c.instanceId=r,c.object=this,e.push(c)}oa.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Ia(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new _h(new Float32Array(s*this.count),s,this.count,qh,mi));let r=this.morphTexture.source.data.data,a=0;for(let h=0;h<n.length;h++)a+=n[h];let o=this.geometry.morphTargetsRelative?1:1-a,c=s*t;r[c]=o,r.set(n,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var bh=class extends Ls{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new ye(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},qf=new re,Mh=new Ma,aa=new vi,ca=new N,mo=class extends Wn{constructor(t=new se,e=new bh){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),aa.copy(n.boundingSphere),aa.applyMatrix4(s),aa.radius+=r,t.ray.intersectsSphere(aa)===!1)return;qf.copy(s).invert(),Mh.copy(t.ray).applyMatrix4(qf);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,h=n.index,u=n.attributes.position;if(h!==null){let l=Math.max(0,a.start),d=Math.min(h.count,a.start+a.count);for(let v=l,x=d;v<x;v++){let p=h.getX(v);ca.fromBufferAttribute(u,p),Xf(ca,p,c,s,t,e,this)}}else{let l=Math.max(0,a.start),d=Math.min(u.count,a.start+a.count);for(let v=l,x=d;v<x;v++)ca.fromBufferAttribute(u,v),Xf(ca,v,c,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Xf(i,t,e,n,s,r,a){let o=Mh.distanceSqToPoint(i);if(o<e){let c=new N;Mh.closestPointToPoint(i,c),c.applyMatrix4(n);let h=s.ray.origin.distanceTo(c);if(h<s.near||h>s.far)return;r.push({distance:h,distanceToRay:Math.sqrt(o),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var qn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,c=r-1,h;for(;o<=c;)if(s=Math.floor(o+(c-o)/2),h=n[s]-a,h<0)o=s+1;else if(h>0)c=s-1;else{c=s;break}if(s=c,n[s]===a)return s/(r-1);let f=n[s],l=n[s+1]-f,d=(a-f)/l;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),c=e||(a.isVector2?new Ct:new N);return c.copy(o).sub(a).normalize(),c}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){let n=new N,s=[],r=[],a=[],o=new N,c=new re;for(let d=0;d<=t;d++){let v=d/t;s[d]=this.getTangentAt(v,new N)}r[0]=new N,a[0]=new N;let h=Number.MAX_VALUE,f=Math.abs(s[0].x),u=Math.abs(s[0].y),l=Math.abs(s[0].z);f<=h&&(h=f,n.set(1,0,0)),u<=h&&(h=u,n.set(0,1,0)),l<=h&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(s[d-1],s[d]),o.length()>Number.EPSILON){o.normalize();let v=Math.acos(en(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(o,v))}a[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(en(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(d=-d);for(let v=1;v<=t;v++)r[v].applyMatrix4(c.makeRotationAxis(s[v],d*v)),a[v].crossVectors(s[v],r[v])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},go=class extends qn{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(t,e=new Ct){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(o),h=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let f=Math.cos(this.aRotation),u=Math.sin(this.aRotation),l=c-this.aX,d=h-this.aY;c=l*f-d*u+this.aX,h=l*u+d*f+this.aY}return n.set(c,h)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},wh=class extends go{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Kh(){let i=0,t=0,e=0,n=0;function s(r,a,o,c){i=r,t=o,e=-3*r+3*a-2*o-c,n=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,h){s(a,o,h*(o-r),h*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,h,f,u){let l=(a-r)/h-(o-r)/(h+f)+(o-a)/f,d=(o-a)/f-(c-a)/(f+u)+(c-o)/u;l*=f,d*=f,s(a,o,l,d)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}var la=new N,vl=new Kh,xl=new Kh,yl=new Kh,Sh=class extends qn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new N){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let h,f;this.closed||o>0?h=s[(o-1)%r]:(la.subVectors(s[0],s[1]).add(s[0]),h=la);let u=s[o%r],l=s[(o+1)%r];if(this.closed||o+2<r?f=s[(o+2)%r]:(la.subVectors(s[r-1],s[r-2]).add(s[r-1]),f=la),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,v=Math.pow(h.distanceToSquared(u),d),x=Math.pow(u.distanceToSquared(l),d),p=Math.pow(l.distanceToSquared(f),d);x<1e-4&&(x=1),v<1e-4&&(v=x),p<1e-4&&(p=x),vl.initNonuniformCatmullRom(h.x,u.x,l.x,f.x,v,x,p),xl.initNonuniformCatmullRom(h.y,u.y,l.y,f.y,v,x,p),yl.initNonuniformCatmullRom(h.z,u.z,l.z,f.z,v,x,p)}else this.curveType==="catmullrom"&&(vl.initCatmullRom(h.x,u.x,l.x,f.x,this.tension),xl.initCatmullRom(h.y,u.y,l.y,f.y,this.tension),yl.initCatmullRom(h.z,u.z,l.z,f.z,this.tension));return n.set(vl.calc(c),xl.calc(c),yl.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new N().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Yf(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,o=i*i,c=i*o;return(2*e-2*n+r+a)*c+(-3*e+3*n-2*r-a)*o+r*i+e}function ty(i,t){let e=1-i;return e*e*t}function ey(i,t){return 2*(1-i)*i*t}function ny(i,t){return i*i*t}function ro(i,t,e,n){return ty(i,t)+ey(i,e)+ny(i,n)}function iy(i,t){let e=1-i;return e*e*e*t}function sy(i,t){let e=1-i;return 3*e*e*i*t}function ry(i,t){return 3*(1-i)*i*i*t}function oy(i,t){return i*i*i*t}function oo(i,t,e,n,s){return iy(i,t)+sy(i,e)+ry(i,n)+oy(i,s)}var Da=class extends qn{constructor(t=new Ct,e=new Ct,n=new Ct,s=new Ct){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new Ct){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(oo(t,s.x,r.x,a.x,o.x),oo(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Th=class extends qn{constructor(t=new N,e=new N,n=new N,s=new N){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new N){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(oo(t,s.x,r.x,a.x,o.x),oo(t,s.y,r.y,a.y,o.y),oo(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ua=class extends qn{constructor(t=new Ct,e=new Ct){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Ct){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Ct){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ah=class extends qn{constructor(t=new N,e=new N){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new N){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new N){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Na=class extends qn{constructor(t=new Ct,e=new Ct,n=new Ct){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Ct){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(ro(t,s.x,r.x,a.x),ro(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Eh=class extends qn{constructor(t=new N,e=new N,n=new N){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new N){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(ro(t,s.x,r.x,a.x),ro(t,s.y,r.y,a.y),ro(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},za=class extends qn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Ct){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,c=s[a===0?a:a-1],h=s[a],f=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return n.set(Yf(o,c.x,h.x,f.x,u.x),Yf(o,c.y,h.y,f.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new Ct().fromArray(s))}return this}},Zf=Object.freeze({__proto__:null,ArcCurve:wh,CatmullRomCurve3:Sh,CubicBezierCurve:Da,CubicBezierCurve3:Th,EllipseCurve:go,LineCurve:Ua,LineCurve3:Ah,QuadraticBezierCurve:Na,QuadraticBezierCurve3:Eh,SplineCurve:za}),Rh=class extends qn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Zf[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],c=o.getLength(),h=c===0?0:1-a/c;return o.getPointAt(h,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,c=a.getPoints(o);for(let h=0;h<c.length;h++){let f=c[h];n&&n.equals(f)||(e.push(f),n=f)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Zf[s.type]().fromJSON(s))}return this}},vo=class extends Rh{constructor(t){super(),this.type="Path",this.currentPoint=new Ct,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Ua(this.currentPoint.clone(),new Ct(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new Na(this.currentPoint.clone(),new Ct(t,e),new Ct(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){let o=new Da(this.currentPoint.clone(),new Ct(t,e),new Ct(n,s),new Ct(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new za(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){let o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+o,e+c,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,c){let h=this.currentPoint.x,f=this.currentPoint.y;return this.absellipse(t+h,e+f,n,s,r,a,o,c),this}absellipse(t,e,n,s,r,a,o,c){let h=new go(t,e,n,s,r,a,o,c);if(this.curves.length>0){let u=h.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(h);let f=h.getPoint(1);return this.currentPoint.copy(f),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Mr=class i extends se{constructor(t=[new Ct(0,-.5),new Ct(.5,0),new Ct(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=en(s,0,Math.PI*2);let r=[],a=[],o=[],c=[],h=[],f=1/e,u=new N,l=new Ct,d=new N,v=new N,x=new N,p=0,m=0;for(let S=0;S<=t.length-1;S++)switch(S){case 0:p=t[S+1].x-t[S].x,m=t[S+1].y-t[S].y,d.x=m*1,d.y=-p,d.z=m*0,x.copy(d),d.normalize(),c.push(d.x,d.y,d.z);break;case t.length-1:c.push(x.x,x.y,x.z);break;default:p=t[S+1].x-t[S].x,m=t[S+1].y-t[S].y,d.x=m*1,d.y=-p,d.z=m*0,v.copy(d),d.x+=x.x,d.y+=x.y,d.z+=x.z,d.normalize(),c.push(d.x,d.y,d.z),x.copy(v)}for(let S=0;S<=e;S++){let b=n+S*f*s,y=Math.sin(b),P=Math.cos(b);for(let w=0;w<=t.length-1;w++){u.x=t[w].x*y,u.y=t[w].y,u.z=t[w].x*P,a.push(u.x,u.y,u.z),l.x=S/e,l.y=w/(t.length-1),o.push(l.x,l.y);let A=c[3*w+0]*y,I=c[3*w+1],M=c[3*w+0]*P;h.push(A,I,M)}}for(let S=0;S<e;S++)for(let b=0;b<t.length-1;b++){let y=b+S*t.length,P=y,w=y+t.length,A=y+t.length+1,I=y+1;r.push(P,w,I),r.push(A,I,w)}this.setIndex(r),this.setAttribute("position",new ce(a,3)),this.setAttribute("uv",new ce(o,2)),this.setAttribute("normal",new ce(h,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}},Fa=class i extends Mr{constructor(t=1,e=1,n=4,s=8){let r=new vo;r.absarc(0,-e/2,t,Math.PI*1.5,0),r.absarc(0,e/2,t,0,Math.PI*.5),super(r.getPoints(n),s),this.type="CapsuleGeometry",this.parameters={radius:t,length:e,capSegments:n,radialSegments:s}}static fromJSON(t){return new i(t.radius,t.length,t.capSegments,t.radialSegments)}};var xi=class i extends se{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};let h=this;s=Math.floor(s),r=Math.floor(r);let f=[],u=[],l=[],d=[],v=0,x=[],p=n/2,m=0;S(),a===!1&&(t>0&&b(!0),e>0&&b(!1)),this.setIndex(f),this.setAttribute("position",new ce(u,3)),this.setAttribute("normal",new ce(l,3)),this.setAttribute("uv",new ce(d,2));function S(){let y=new N,P=new N,w=0,A=(e-t)/n;for(let I=0;I<=r;I++){let M=[],_=I/r,T=_*(e-t)+t;for(let L=0;L<=s;L++){let E=L/s,z=E*c+o,O=Math.sin(z),U=Math.cos(z);P.x=T*O,P.y=-_*n+p,P.z=T*U,u.push(P.x,P.y,P.z),y.set(O,A,U).normalize(),l.push(y.x,y.y,y.z),d.push(E,1-_),M.push(v++)}x.push(M)}for(let I=0;I<s;I++)for(let M=0;M<r;M++){let _=x[M][I],T=x[M+1][I],L=x[M+1][I+1],E=x[M][I+1];(t>0||M!==0)&&(f.push(_,T,E),w+=3),(e>0||M!==r-1)&&(f.push(T,L,E),w+=3)}h.addGroup(m,w,0),m+=w}function b(y){let P=v,w=new Ct,A=new N,I=0,M=y===!0?t:e,_=y===!0?1:-1;for(let L=1;L<=s;L++)u.push(0,p*_,0),l.push(0,_,0),d.push(.5,.5),v++;let T=v;for(let L=0;L<=s;L++){let z=L/s*c+o,O=Math.cos(z),U=Math.sin(z);A.x=M*U,A.y=p*_,A.z=M*O,u.push(A.x,A.y,A.z),l.push(0,_,0),w.x=O*.5+.5,w.y=U*.5*_+.5,d.push(w.x,w.y),v++}for(let L=0;L<s;L++){let E=P+L,z=T+L;y===!0?f.push(z,z+1,E):f.push(z+1,z,E),I+=3}h.addGroup(m,I,y===!0?1:2),m+=I}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Oa=class i extends xi{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Us=class i extends se{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(a+o,Math.PI),h=0,f=[],u=new N,l=new N,d=[],v=[],x=[],p=[];for(let m=0;m<=n;m++){let S=[],b=m/n,y=0;m===0&&a===0?y=.5/e:m===n&&c===Math.PI&&(y=-.5/e);for(let P=0;P<=e;P++){let w=P/e;u.x=-t*Math.cos(s+w*r)*Math.sin(a+b*o),u.y=t*Math.cos(a+b*o),u.z=t*Math.sin(s+w*r)*Math.sin(a+b*o),v.push(u.x,u.y,u.z),l.copy(u).normalize(),x.push(l.x,l.y,l.z),p.push(w+y,1-b),S.push(h++)}f.push(S)}for(let m=0;m<n;m++)for(let S=0;S<e;S++){let b=f[m][S+1],y=f[m][S],P=f[m+1][S],w=f[m+1][S+1];(m!==0||a>0)&&d.push(b,y,w),(m!==n-1||c<Math.PI)&&d.push(y,P,w)}this.setIndex(d),this.setAttribute("position",new ce(v,3)),this.setAttribute("normal",new ce(x,3)),this.setAttribute("uv",new ce(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Ba=class extends ri{static get type(){return"RawShaderMaterial"}constructor(t){super(t),this.isRawShaderMaterial=!0}};function ha(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function ay(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var wr=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Ch=class extends wr{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Zu,endingEnd:Zu}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case $u:r=t,o=2*e-n;break;case Ku:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case $u:a=t,c=2*n-e;break;case Ku:a=1,c=n+s[1]-s[0];break;default:a=t-1,c=e}let h=(n-e)*.5,f=this.valueSize;this._weightPrev=h/(e-o),this._weightNext=h/(c-n),this._offsetPrev=r*f,this._offsetNext=a*f}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,h=c-o,f=this._offsetPrev,u=this._offsetNext,l=this._weightPrev,d=this._weightNext,v=(n-e)/(s-e),x=v*v,p=x*v,m=-l*p+2*l*x-l*v,S=(1+l)*p+(-1.5-2*l)*x+(-.5+l)*v+1,b=(-1-d)*p+(1.5+d)*x+.5*v,y=d*p-d*x;for(let P=0;P!==o;++P)r[P]=m*a[f+P]+S*a[h+P]+b*a[c+P]+y*a[u+P];return r}},Ph=class extends wr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,h=c-o,f=(n-e)/(s-e),u=1-f;for(let l=0;l!==o;++l)r[l]=a[h+l]*u+a[c+l]*f;return r}},Ih=class extends wr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},oi=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=ha(e,this.TimeBufferType),this.values=ha(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:ha(t.times,Array),values:ha(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Ih(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Ph(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Ch(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case ga:e=this.InterpolantFactoryMethodDiscrete;break;case nh:e=this.InterpolantFactoryMethodLinear;break;case Gc:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ga;case this.InterpolantFactoryMethodLinear:return nh;case this.InterpolantFactoryMethodSmooth:return Gc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,c),t=!1;break}if(a!==null&&a>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,c,a),t=!1;break}a=c}if(s!==void 0&&ay(s))for(let o=0,c=s.length;o!==c;++o){let h=s[o];if(isNaN(h)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,h),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Gc,r=t.length-1,a=1;for(let o=1;o<r;++o){let c=!1,h=t[o],f=t[o+1];if(h!==f&&(o!==1||h!==t[0]))if(s)c=!0;else{let u=o*n,l=u-n,d=u+n;for(let v=0;v!==n;++v){let x=e[u+v];if(x!==e[l+v]||x!==e[d+v]){c=!0;break}}}if(c){if(o!==a){t[a]=t[o];let u=o*n,l=a*n;for(let d=0;d!==n;++d)e[l+d]=e[u+d]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,c=a*n,h=0;h!==n;++h)e[c+h]=e[o+h];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};oi.prototype.TimeBufferType=Float32Array;oi.prototype.ValueBufferType=Float32Array;oi.prototype.DefaultInterpolation=nh;var Ns=class extends oi{constructor(t,e,n){super(t,e,n)}};Ns.prototype.ValueTypeName="bool";Ns.prototype.ValueBufferType=Array;Ns.prototype.DefaultInterpolation=ga;Ns.prototype.InterpolantFactoryMethodLinear=void 0;Ns.prototype.InterpolantFactoryMethodSmooth=void 0;var Lh=class extends oi{};Lh.prototype.ValueTypeName="color";var Dh=class extends oi{};Dh.prototype.ValueTypeName="number";var Uh=class extends wr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-e)/(s-e),h=t*o;for(let f=h+o;h!==f;h+=4)we.slerpFlat(r,0,a,h-o,a,h,c);return r}},ka=class extends oi{InterpolantFactoryMethodLinear(t){return new Uh(this.times,this.values,this.getValueSize(),t)}};ka.prototype.ValueTypeName="quaternion";ka.prototype.InterpolantFactoryMethodSmooth=void 0;var zs=class extends oi{constructor(t,e,n){super(t,e,n)}};zs.prototype.ValueTypeName="string";zs.prototype.ValueBufferType=Array;zs.prototype.DefaultInterpolation=ga;zs.prototype.InterpolantFactoryMethodLinear=void 0;zs.prototype.InterpolantFactoryMethodSmooth=void 0;var Nh=class extends oi{};Nh.prototype.ValueTypeName="vector";var zh=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,c,h=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(f){o++,r===!1&&s.onStart!==void 0&&s.onStart(f,a,o),r=!0},this.itemEnd=function(f){a++,s.onProgress!==void 0&&s.onProgress(f,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(f){s.onError!==void 0&&s.onError(f)},this.resolveURL=function(f){return c?c(f):f},this.setURLModifier=function(f){return c=f,this},this.addHandler=function(f,u){return h.push(f,u),this},this.removeHandler=function(f){let u=h.indexOf(f);return u!==-1&&h.splice(u,2),this},this.getHandler=function(f){for(let u=0,l=h.length;u<l;u+=2){let d=h[u],v=h[u+1];if(d.global&&(d.lastIndex=0),d.test(f))return v}return null}}},cy=new zh,Fh=class{constructor(t){this.manager=t!==void 0?t:cy,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};Fh.DEFAULT_MATERIAL_NAME="__DEFAULT";var Jh="\\[\\]\\.:\\/",ly=new RegExp("["+Jh+"]","g"),Qh="[^"+Jh+"]",hy="[^"+Jh.replace("\\.","")+"]",uy=/((?:WC+[\/:])*)/.source.replace("WC",Qh),fy=/(WCOD+)?/.source.replace("WCOD",hy),dy=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Qh),py=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Qh),my=new RegExp("^"+uy+fy+dy+py+"$"),gy=["material","materials","bones","map"],Oh=class{constructor(t,e,n){let s=n||De.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},De=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(ly,"")}static parseTrackName(t){let e=my.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);gy.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let c=n(o.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let h=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let f=0;f<t.length;f++)if(t[f].name===h){h=f;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(h!==void 0){if(t[h]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[h]}}let a=t[s];if(a===void 0){let h=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+h+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};De.Composite=Oh;De.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};De.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};De.prototype.GetterByBindingType=[De.prototype._getValue_direct,De.prototype._getValue_array,De.prototype._getValue_arrayElement,De.prototype._getValue_toArray];De.prototype.SetterByBindingTypeAndVersioning=[[De.prototype._setValue_direct,De.prototype._setValue_direct_setNeedsUpdate,De.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[De.prototype._setValue_array,De.prototype._setValue_array_setNeedsUpdate,De.prototype._setValue_array_setMatrixWorldNeedsUpdate],[De.prototype._setValue_arrayElement,De.prototype._setValue_arrayElement_setNeedsUpdate,De.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[De.prototype._setValue_fromArray,De.prototype._setValue_fromArray_setNeedsUpdate,De.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var z2=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Bh}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Bh);var yi=`precision highp float; precision highp int; precision highp sampler2DArray; precision highp sampler3D; precision highp sampler2DShadow;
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
  vec2 s=floor(gl_FragCoord.xy)+vec2(fract(time*7.13)*911.,fract(time*3.71)*577.); float n=(h21(vec2(floor(s.x*.5),s.y))*1.3+h21(s+31.)*.35+vn(s*vec2(.22,.45),4096.)*.7-1.175)*noise*(.014+.026*(1.-Y)); vec2 cn=(h22(floor(s*vec2(.16,.5)))-.5)*noise*.040; Y=clamp(Y+n,0.,1.); cb+=cn.x; cr+=cn.y; if(mode>.5) Y*=1.-.02*mod(line,2.); o=vec4(clamp(vec3(Y+cr*1.403,Y-cb*.344-cr*.714,Y+cb*1.773),0.,1.),1.); }`;var Un=Uint8Array,Tr=Uint16Array,_y=Int32Array,Vd=new Un([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),Gd=new Un([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),by=new Un([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),Hd=function(i,t){for(var e=new Tr(31),n=0;n<31;++n)e[n]=t+=1<<i[n-1];for(var s=new _y(e[30]),n=1;n<30;++n)for(var r=e[n];r<e[n+1];++r)s[r]=r-e[n]<<5|n;return{b:e,r:s}},Wd=Hd(Vd,2),qd=Wd.b,My=Wd.r;qd[28]=258,My[258]=28;var Xd=Hd(Gd,0),wy=Xd.b,F2=Xd.r,au=new Tr(32768);for(_e=0;_e<32768;++_e)ki=(_e&43690)>>1|(_e&21845)<<1,ki=(ki&52428)>>2|(ki&13107)<<2,ki=(ki&61680)>>4|(ki&3855)<<4,au[_e]=((ki&65280)>>8|(ki&255)<<8)>>1;var ki,_e,yo=function(i,t,e){for(var n=i.length,s=0,r=new Tr(t);s<n;++s)i[s]&&++r[i[s]-1];var a=new Tr(t);for(s=1;s<t;++s)a[s]=a[s-1]+r[s-1]<<1;var o;if(e){o=new Tr(1<<t);var c=15-t;for(s=0;s<n;++s)if(i[s])for(var h=s<<4|i[s],f=t-i[s],u=a[i[s]-1]++<<f,l=u|(1<<f)-1;u<=l;++u)o[au[u]>>c]=h}else for(o=new Tr(n),s=0;s<n;++s)i[s]&&(o[s]=au[a[i[s]-1]++]>>15-i[s]);return o},_o=new Un(288);for(_e=0;_e<144;++_e)_o[_e]=8;var _e;for(_e=144;_e<256;++_e)_o[_e]=9;var _e;for(_e=256;_e<280;++_e)_o[_e]=7;var _e;for(_e=280;_e<288;++_e)_o[_e]=8;var _e,Yd=new Un(32);for(_e=0;_e<32;++_e)Yd[_e]=5;var _e;var Sy=yo(_o,9,1);var Ty=yo(Yd,5,1),ru=function(i){for(var t=i[0],e=1;e<i.length;++e)i[e]>t&&(t=i[e]);return t},ai=function(i,t,e){var n=t/8|0;return(i[n]|i[n+1]<<8)>>(t&7)&e},ou=function(i,t){var e=t/8|0;return(i[e]|i[e+1]<<8|i[e+2]<<16)>>(t&7)},Ay=function(i){return(i+7)/8|0},Ey=function(i,t,e){return(t==null||t<0)&&(t=0),(e==null||e>i.length)&&(e=i.length),new Un(i.subarray(t,e))};var Ry=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","extra field too long","date not in range 1980-2099","filename too long","stream finishing","invalid zip data"],ci=function(i,t,e){var n=new Error(t||Ry[i]);if(n.code=i,Error.captureStackTrace&&Error.captureStackTrace(n,ci),!e)throw n;return n},Cy=function(i,t,e,n){var s=i.length,r=n?n.length:0;if(!s||t.f&&!t.l)return e||new Un(0);var a=!e,o=a||t.i!=2,c=t.i;a&&(e=new Un(s*3));var h=function(ue){var Zt=e.length;if(ue>Zt){var mt=new Un(Math.max(Zt*2,ue));mt.set(e),e=mt}},f=t.f||0,u=t.p||0,l=t.b||0,d=t.l,v=t.d,x=t.m,p=t.n,m=s*8;do{if(!d){f=ai(i,u,1);var S=ai(i,u+1,3);if(u+=3,S)if(S==1)d=Sy,v=Ty,x=9,p=5;else if(S==2){var w=ai(i,u,31)+257,A=ai(i,u+10,15)+4,I=w+ai(i,u+5,31)+1;u+=14;for(var M=new Un(I),_=new Un(19),T=0;T<A;++T)_[by[T]]=ai(i,u+T*3,7);u+=A*3;for(var L=ru(_),E=(1<<L)-1,z=yo(_,L,1),T=0;T<I;){var O=z[ai(i,u,E)];u+=O&15;var b=O>>4;if(b<16)M[T++]=b;else{var U=0,X=0;for(b==16?(X=3+ai(i,u,3),u+=2,U=M[T-1]):b==17?(X=3+ai(i,u,7),u+=3):b==18&&(X=11+ai(i,u,127),u+=7);X--;)M[T++]=U}}var B=M.subarray(0,w),st=M.subarray(w);x=ru(B),p=ru(st),d=yo(B,x,1),v=yo(st,p,1)}else ci(1);else{var b=Ay(u)+4,y=i[b-4]|i[b-3]<<8,P=b+y;if(P>s){c&&ci(0);break}o&&h(l+y),e.set(i.subarray(b,P),l),t.b=l+=y,t.p=u=P*8,t.f=f;continue}if(u>m){c&&ci(0);break}}o&&h(l+131072);for(var ct=(1<<x)-1,ft=(1<<p)-1,At=u;;At=u){var U=d[ou(i,u)&ct],Ft=U>>4;if(u+=U&15,u>m){c&&ci(0);break}if(U||ci(2),Ft<256)e[l++]=Ft;else if(Ft==256){At=u,d=null;break}else{var tt=Ft-254;if(Ft>264){var T=Ft-257,K=Vd[T];tt=ai(i,u,(1<<K)-1)+qd[T],u+=K}var pt=v[ou(i,u)&ft],it=pt>>4;pt||ci(3),u+=pt&15;var st=wy[it];if(it>3){var K=Gd[it];st+=ou(i,u)&(1<<K)-1,u+=K}if(u>m){c&&ci(0);break}o&&h(l+131072);var Mt=l+tt;if(l<st){var Ot=r-st,Nt=Math.min(st,Mt);for(Ot+l<0&&ci(3);l<Nt;++l)e[l]=n[Ot+l]}for(;l<Mt;++l)e[l]=e[l-st]}}t.l=d,t.p=At,t.b=l,t.f=f,d&&(f=1,t.m=x,t.d=v,t.n=p)}while(!f);return l!=e.length&&a?Ey(e,0,l):e.subarray(0,l)};var Py=new Un(0);var Iy=function(i){(i[0]!=31||i[1]!=139||i[2]!=8)&&ci(6,"invalid gzip data");var t=i[3],e=10;t&4&&(e+=(i[10]|i[11]<<8)+2);for(var n=(t>>3&1)+(t>>4&1);n>0;n-=!i[e++]);return e+(t&2)},Ly=function(i){var t=i.length;return(i[t-4]|i[t-3]<<8|i[t-2]<<16|i[t-1]<<24)>>>0};function Zd(i,t){var e=Iy(i);return e+8>i.length&&ci(6,"invalid gzip data"),Cy(i.subarray(e,-8),{i:2},t&&t.out||new Un(Ly(i)),t&&t.dictionary)}var Dy=typeof TextDecoder<"u"&&new TextDecoder,Uy=0;try{Dy.decode(Py,{stream:!0}),Uy=1}catch{}var $d=(i,t)=>{let e=i*Math.PI/180,n=t*Math.PI/180;return new N(Math.sin(n)*Math.cos(e),Math.sin(e),-Math.cos(n)*Math.cos(e))},Ka={afternoon:{sun:$d(5.2,53.5),light:[8.4,4.9,2.5,0],expo:1.55,noise:1,fog:1},night:{sun:$d(60,40),light:[0,0,0,1],expo:1.5,noise:1.35,fog:1}},Ja={"Grim tape":{afternoon:[1.38,.95,.8,.72,1,.97,1.02,.045,1.015,1,.955,.06,.08,.066,.08,1.15],night:[1.28,.7,.82,.6,.99,.98,1.05,.045,1.01,1,.97,.05,.07,.058,.07,1.15]},"Worn tape":{afternoon:[1.05,.9,.55,.26,1.1,1.01,.8,.03,1.06,1.02,.85,0,.11,.092,.066,1.2],night:[1.05,.7,.55,.28,1.08,1.02,.82,.035,1.06,1.02,.85,0,.095,.08,.058,1.2]},"Warm tape":{afternoon:[1.36,1.1,.6,1,1.02,1.02,.92,.045,1.04,1,.93,.18,.06,.05,.05,.7],night:[1.22,.8,.62,.85,.94,.99,1.08,.05,1.02,.995,.97,.1,.055,.046,.052,.7]}},Qa=Object.keys(Ja),Vi={wet:{name:"After rain",wet:.62,snow:0,mood:0,fog:1},dry:{name:"Dry",wet:0,snow:0,mood:0,fog:.7},snow:{name:"Snow",wet:.18,snow:1,mood:1,fog:2.2}},ja=Object.keys(Vi),Kd=(i,t)=>{let e=Ka[i]||Ka.afternoon,n=Vi[t]||Vi.wet;return e.light[3]<.5?n.mood===1?{...e,light:[.5,.46,.44,0],expo:.8,noise:1,fog:n.fog}:{...e,fog:e.fog*n.fog}:{...e,fog:e.fog*n.fog,expo:e.expo*(n.snow?.72:1)}};var Gi=(i,t,e=1)=>{let n=i.attributes.position.count,s=new Float32Array(n*2);for(let r=0;r<n;r++)s[r*2]=t,s[r*2+1]=e;return i.setAttribute("vc",new kt(s,2)),i.deleteAttribute("uv"),i},tc=i=>{let t=[],e=[],n=[],s=[],r=0;for(let o of i){let c=o.attributes.position,h=o.attributes.normal,f=o.attributes.vc;for(let u=0;u<c.count;u++)t.push(c.getX(u),c.getY(u),c.getZ(u)),e.push(h.getX(u),h.getY(u),h.getZ(u)),n.push(f.getX(u),f.getY(u));if(o.index)for(let u=0;u<o.index.count;u++)s.push(o.index.getX(u)+r);else for(let u=0;u<c.count;u++)s.push(u+r);r+=c.count}let a=new se;return a.setAttribute("position",new ce(t,3)),a.setAttribute("normal",new ce(e,3)),a.setAttribute("vc",new ce(n,2)),a.setIndex(s),a},hs=(i,t,e,n,s,r,a=0)=>Gi(new Ds(i,t,e).translate(n,s,r),a);var bi={z:-4.3,bay:4.49,wall:9,col:4.9};function jd(i,t=!1){let e=new Uint32Array(i,0,8),n=[],s=32,r=a=>a+3&-4;for(let a=0;a<4;a++){let o=e[a*2],c=e[a*2+1],h=s,f=h+r(o*12);if(s=f+r(c*2),a>1!==t)continue;let u=new DataView(i,h,o*12),l=new Float32Array(o*3),d=new Float32Array(o*3),v=new Float32Array(o*2);for(let p=0;p<o;p++){for(let m=0;m<3;m++)l[p*3+m]=u.getInt16(p*12+m*2,!0)/65534,d[p*3+m]=u.getInt8(p*12+6+m)/127;v[p*2]=u.getUint8(p*12+9)/20,v[p*2+1]=u.getUint8(p*12+10)/255}let x=new se;x.setAttribute("position",new kt(l,3)),x.setAttribute("normal",new kt(d,3)),x.setAttribute("vc",new kt(v,2)),x.setIndex(new kt(new Uint16Array(i.slice(f,f+c*2)),1)),n.push(x)}return{deck:n[0],wheel:n[1],at:[-.181,.181].flatMap(a=>[-.0885,.0885].map(o=>[o,.026,a]))}}var Wi=[-2.4,-14,-22,-32],cu=[-232,-280],yn=-291,Nn=72,nc=[[31,42],[-48,-39],[-138.5,-126.5],[-231,-219]],Hi=1.5,fs={w:[[29.7,43],[-51,-38.2],[-138.6,-126.4],[-231.2,-218.6],[-292,-281]],e:[[29.7,43],[-69.6,-62.4],[-138.6,-126.4],[-231.2,-218.6],[-292,-281]]},Er=45,bo=[{n:"larkin",z:-47},{n:"gray",z:-109},{n:"obrien",z:-143},{n:"oconnell",z:-196}],Yn=-18.1,Rr=36,lu=(i,t,e,n,s,r="granite")=>({x0:i,x1:t,z0:e,z1:n,y:s,kind:r}),Fs=(i,t,e)=>lu(Yn-t,Yn+t,i-t,i+t,e,"step"),Ue=(i,t,e,n=0,s=0)=>({k:i,x:t,z:e,l:n,v:s}),ic=[Ue("pipe",1,-13.5,7),Ue("chips",.3,-27.5),Ue("cases",.5,-35),Ue("sofa",1.25,-62.5,2.1),Ue("mattress",.9,-76,2),Ue("tree",.4,-86),Ue("kegs",.9,-101,4.2),Ue("santa",.6,-114),Ue("pallets",.7,-151,3.6),Ue("sofa",1.3,-166,2.1,1),Ue("chips",.4,-182),Ue("cases",.4,-193),Ue("kegs",.8,-209,4.2),Ue("kayak",.5,-243,4.4),Ue("chips",.8,-263),Ue("santa",.6,-272),Ue("tree",-17.6,-100),Ue("kegs",-16,-118,3.6),Ue("mattress",-19.6,-160,2),Ue("pipe",-8.4,-62,7),Ue("sofa",-26,-90,2.1),Ue("pallets",-34.4,-25,3.6),Ue("kegs",-34.3,-100,4.2)],np=[[.1,-8.4],[2.3,-8.8],[2.4,-18.4],[.2,-18.8],[-.1,-119],[1.2,-121],[-.1,-123],[1.2,-125],[-7.2,-57],[-9.7,-57.2],[-7.2,-67],[-9.6,-66.8],[.2,-237],[1.4,-238.6],[-15.4,-114]],ip=[[-.05,-27.2],[.7,-27.9],[.35,-26.9],[.9,-27.2],[0,-182.4],[.75,-181.6],[.5,-182.6],[.4,-263.4],[1.15,-262.6],[.75,-262.4],[-11.4,-1.5,3.3],[-12.9,-2.2,3.3],[-11.5,-14.2,3.3],[-13,-15,3.3],[1.9,9.5],[2.3,10.1],[-6.3,3.4],[-5.8,2.7],[-6.9,2.9],[Yn,-196.1,11.25],[Yn,-46.95,5.55]],Cr=[Fs(-47,1.5,.34),Fs(-109,1.9,.2),Fs(-109,1.45,.4),Fs(-143,1.9,.2),Fs(-143,1.45,.4),Fs(-196,3.7,.18),Fs(-196,3.1,.36)],Le=[],hu=[],us=(i,t,e,n,s,r,a,o=!1)=>{let c=Math.hypot(e-i,n-t);hu.push({ax:i,az:t,ux:(e-i)/c,uz:(n-t)/c,len:c,y:s,nx:r,nz:a,rail:o})};{let i=[Nn+90,...nc.flatMap(t=>[t[1]+Hi,t[0]-Hi]),yn-60];for(let[t,e]of[[-2.4,-1],[-14,1],[-22,-1],[-32,1]])for(let n=0;n<i.length;n+=2)us(t,i[n],t,i[n+1],0,e,0)}for(let i of Cr)us(i.x0,i.z1,i.x0,i.z0,i.y,-1,0),i.kind!=="none"&&(us(i.x1,i.z1,i.x1,i.z0,i.y,1,0),i.x1-i.x0>1.5&&(us(i.x0,i.z0,i.x1,i.z0,i.y,0,-1),us(i.x0,i.z1,i.x1,i.z1,i.y,0,1)));for(let i of ic){let{x:t,z:e,l:n}=i,s=(a,o,c,h,f="prop")=>Cr.push(lu(t+a,t+o,e-c/2,e+c/2,h,f)),r=(a,o,c,h=-1)=>us(t+a,e+n/2,t+a,e-n/2,o,h,0,c);i.k==="pipe"&&(s(-.1,.1,n,.335),s(1.9,2.05,4.3,1.05),r(0,.335,!0)),i.k==="kegs"&&(s(-.1,.1,n,.405),r(0,.405,!0)),i.k==="kayak"&&(s(-.12,.12,n*.92,.35),r(0,.35,!0)),i.k==="sofa"&&(s(-.3,.32,n,.41),s(.32,.56,n,.82),r(-.3,.41,!1)),i.k==="pallets"&&(s(-.4,.4,n,.29),r(-.4,.29,!1),r(.4,.29,!1,1)),i.k==="mattress"&&s(-.7,.7,n,.19,"soft"),i.k==="santa"&&s(-.7,.8,.62,.3,"soft"),i.k==="tree"&&s(-.75,.85,.62,.36,"soft"),i.k==="cases"&&s(-.8,1,.44,.25)}var nn={x:-12.2,w:1.2,top:3.3,n:6,s:-25,dip:-18,low:2.52},Je=nn.x,Ar=(i,t,e,n,s="roof",r=1.2)=>({x0:Je-r,x1:Je+r,z0:i,z1:t,y0:e,y1:n,k:s}),sc=[Ar(4.4,16.4,3.3,-.12,"ramp",1),Ar(-35.4,-23.4,-.12,2.67,"ramp",1)],rc=[[.5,-31.9,1.6,.4],[.4,-83,1.6,.42],[.6,-110.9,1.6,.42],[.4,-178.9,1.6,.36],[.4,-190.3,1.6,.38],[-7.2,-21,1.9,.55],[-7.6,-80,1.9,.55],[-27,-58,1.9,.55],[-18,-84,1.6,.42]],oc=[Ar(nn.dip,4.4,3.3,3.3),Ar(-23.4,nn.dip,2.67,3.3),Ar(4.4,nn.n,2.6,3.3),Ar(nn.s,-23.4,2,2.67),...sc,...rc.map(([i,t,e,n])=>{let s=i<-2.4&&i>-14||i<-22?-.12:0;return{x0:i-.62,x1:i+.62,z0:t-e,z1:t,y0:s+n,y1:s,k:"kick"}})];oc[2].y0=3.3;oc[2].y1=2.6;for(let i of[-1,1])us(Je+i*1.1,4.2,Je+i*1.1,nn.dip,3.3,i,0);var He={x:Je+.55,z0:-10.4,z1:-7,y:3.62};Cr.push(lu(He.x-.3,He.x+.3,He.z0,He.z1,He.y,"vent"));for(let i of[-1,1])us(He.x+i*.3,He.z1,He.x+i*.3,He.z0,He.y,i,0);var uu=Cr,ac=oc,Pr=i=>{uu=Cr.filter(t=>t.z0<i+9&&t.z1>i-9),ac=oc.filter(t=>t.z0<i+9&&t.z1>i-9)},ec=(i,t)=>i.y0+(i.y1-i.y0)*(t-i.z0)/(i.z1-i.z0),fu=(i,t)=>{let e=null,n=-9;for(let s of ac)i>s.x0&&i<s.x1&&t>=s.z0&&t<s.z1&&ec(s,t)>n&&(e=s,n=ec(s,t));return e},Ir=(i,t)=>{let e=fu(i,t);return e?(e.y1-e.y0)/(e.z1-e.z0):0},ep=i=>{for(let t of nc)if(i>t[0]-Hi&&i<t[1]+Hi)return-.12*Math.max(0,t[0]-i,i-t[1])/Hi;return-.12},Xt=(i,t)=>{let e=i>-2.4?0:i>-14?ep(t):i>-22?0:i>-32?ep(t):0;for(let n of uu)i>n.x0&&i<n.x1&&t>n.z0&&t<n.z1&&n.y>e&&(e=n.y);for(let n of ac)i>n.x0&&i<n.x1&&t>=n.z0&&t<n.z1&&(e=Math.max(e,ec(n,t)));return e},Mi=(i,t)=>{if(i<=8.45&&i>=-36.45)return!1;if(i>9+Er||i<-37-Er)return!0;for(let e of fs[i>0?"w":"e"])if(t>e[0]+.15&&t<e[1]-.15)return!1;return!0},li=(i,t)=>{if(i.y!==void 0&&i.x<Je+1.8&&i.x>Je-1.8)for(let a of ac){if(a.k==="kick"||i.z<a.z0||i.z>a.z1)continue;let o=i.x-Je,c=(a.x1-a.x0)/2+t;Math.abs(o)<c&&i.y<ec(a,i.z)-.3&&(i.x=Je+(o<0?-c:c))}let e=8.9-t,n=-36.9+t;if(i.x<=e&&i.x>=n)return;let s=i.x>0,r=s?i.x-e:n-i.x;for(let a of fs[s?"w":"e"]){let o=a[0]+t,c=a[1]-t;if(i.z>=o&&i.z<=c)return;let h=Math.max(o-i.z,i.z-c);if(h<1.2&&h<r){i.z=i.z<o?o:c;return}}i.x=s?e:n},sp=(i,t)=>uu.some(e=>e.kind==="soft"&&i>e.x0&&i<e.x1&&t>e.z0&&t<e.z1);var cc=180,lc=-345,hc=-231.4,uc=-280.6,rp=i=>{let t=[],e=[],n=[];for(let[r,a,o]of i)for(let c=0;c+1<o.length;c++){let h=t.length/3,[f,u]=o[c],[l,d]=o[c+1];t.push(r,u,f,a,u,f,r,d,l,a,d,l);for(let v=0;v<4;v++)e.push(0,1,0);n.push(h,h+1,h+2,h+1,h+3,h+2)}let s=new se;return s.setAttribute("position",new ce(t,3)),s.setAttribute("normal",new ce(e,3)),s.setIndex(n),s};function ap(){let i=[],t=[],e=(n,s,r,a,o=0)=>[n,s,[[r,o],[a,o]]];i.push(e(-2.1,90,cc,hc),e(-2.1,9.2,hc,uc),e(-2.1,90,uc,lc),e(-120,-32.3,cc,hc),e(-37.2,-32.3,hc,uc),e(-120,-32.3,uc,lc),e(-21.7,-14.3,cc,lc));for(let[n,s]of[[-14,-2.4],[-32,-22]]){let r=cc;for(let[a,o]of nc)t.push([n,s,[[r,-.12],[o+Hi,-.12],[o,0]]]),i.push(e(n,s,o,a)),t.push([n,s,[[a,0],[a-Hi,-.12]]]),r=a-Hi;t.push(e(n,s,r,lc,-.12))}for(let n of[1,0])for(let[s,r]of fs[n?"w":"e"]){let a=(s+r)/2,o=Math.min(3.3,(r-s)/2-1.2);t.push(n?e(14,88,a+o,a-o,.004):e(-118,-42,a+o,a-o,.004))}return{pave:rp(i),tar:rp(t)}}var op={cap:5,side:12},cp=(i,t,e,n)=>{let s=new N(...i),r=new N(...t),a=s.distanceTo(r),o=new Fa(1,1,op.cap,op.side),c=o.attributes.position;for(let h=0;h<c.count;h++){let f=c.getY(h),u=Math.min(1,Math.max(0,f+.5)),l=e+(n-e)*u;c.setXYZ(h,c.getX(h)*l,f>.5?a/2+(f-.5)*l:f<-.5?-a/2+(f+.5)*l:f*a,c.getZ(h)*l)}return o.computeVertexNormals(),o.applyQuaternion(new we().setFromUnitVectors(new N(0,1,0),r.clone().sub(s).normalize())).translate((s.x+r.x)/2,(s.y+r.y)/2,(s.z+r.z)/2),Gi(o,0)};var ds=9.81,mc={kickflip:{roll:1,yaw:0,t:.36},heelflip:{roll:-1,yaw:0,t:.36},shuvit:{roll:0,yaw:.5,t:.34},"360 shuvit":{roll:0,yaw:1,t:.46},"varial kickflip":{roll:1,yaw:.5,t:.4},"varial heelflip":{roll:-1,yaw:.5,t:.4},"360 flip":{roll:1,yaw:1,t:.47},"laser flip":{roll:-1,yaw:1,t:.47}},zy=.07,Fy=.46,qi=Math.PI,fc={x:-12.2,z:30,h:0,v:4.4},Oy={left:0,right:0,up:0,down:0},xt={steer:0,push:!1,brake:!1,crouch:!1,spin:0,on:{...Oy},at:{left:-9,right:-9,up:-9,down:-9},now:0},pp={vy:0,lean:0,steer:0,c:0,mode:"ground",push:-1,rest:9,pushed:!1,brake:0,airT:0,airFor:.5,popped:!1,power:0,trick:"",turn:0,spin:0,spun:0,unwind:!1,edge:null,along:0,dir:1,offX:0,offZ:0,slide:0,side:0,tilt:0,man:0,manT:0,landT:9,landHit:0,up:0,sur:"",slamT:0,why:"",combo:[],g:1,par:0,yo:0},g={snow:0,t:0,take:0,x:fc.x,y:0,z:fc.z,v:fc.v,h:0,th:0,held:!1,last:"",again:-1,coast:!1,spot:{...fc},...pp},sn=[],Si=i=>{sn.push(i),sn.length>40&&sn.shift()},Bs=i=>Math.atan2(Math.sin(i),Math.cos(i)),wi=(i,t)=>1-Math.exp(-i*t);function Mo(){let i=g.spot;Pr(i.z),Object.assign(g,pp,{combo:[],x:i.x,z:i.z,y:Xt(i.x,i.z),v:i.v,h:i.h,th:i.h,held:xt.crouch,pushed:xt.push,take:g.take+1}),Si("reset")}var By=(i,t,e,n)=>{let s=Math.sin(e),r=-Math.cos(e),a=Xt(i,t);for(let o=0;o<=n;o+=.12){let c=i+s*o,h=t+r*o,f=Xt(c,h);if(Mi(c,h)||h<yn+1||h>Nn-1||Math.abs(f-a)>.02+Math.abs(Ir(c,h))*.16)return!1;a=f;for(let u of Le)if(Math.abs(c-u.x)<2&&Math.hypot(c-u.x,h-u.z)<u.r+.24)return!1}return!0};function du(){Pr(g.z);let i=g.x,t=g.z,e=g.th,n=Xt(i,t),s=Math.sin(e),r=Math.cos(e),a=1e9,o=[0,0,0];for(let h of[6,3,1.5]){for(let f of[0,.5,1,1.7,2.6])for(let u of[0,.5,-.5,1.1,-1.1,1.8,-1.8]){let l=i-s*f+r*u,d=t+r*f+s*u;if(!(Math.abs(Xt(l,d)-n)>.5||Mi(l,d)))for(let v of[0,.3,-.3,.8,-.8,1.57,-1.57,qi]){let x=f+Math.abs(u)*.8+Math.abs(v)*1.1;x<a&&By(l,d,e+v,h)&&(a=x,o=[l,d,e+v])}}if(a<1e9)break}if(a===1e9){Mo();return}let c=g.spot;g.spot={x:o[0],z:o[1],h:Bs(o[2]),v:2.4},Mo(),g.spot=c,g.again=g.take}function Os(i){g.mode!=="slam"&&(g.mode="slam",g.why=i,g.slamT=0,g.push=-1,g.combo=[],g.last="slam",Si("slam"))}var pc=(i,t)=>{g.mode="air",g.vy=i,g.airT=0,g.popped=t,g.push=-1,g.rest=9,g.trick="",g.turn=0,g.spin=0,g.spun=0,g.man=0,g.manT=0;let e=Math.max(0,g.y-Xt(g.x+Math.sin(g.th)*g.v*.4,g.z-Math.cos(g.th)*g.v*.4));g.airFor=(i+Math.sqrt(i*i+2*ds*e))/ds},hp=i=>{g.power=g.c;let t=g.mode==="ground"?Math.max(0,g.up)*g.v:0;pc((1.55+1.6*g.c)*i+t,!0),g.c=0,Si("pop")},dc=i=>xt.on[i]||xt.now-xt.at[i]<.2,ky=()=>{let i=dc("left"),t=dc("right"),e=dc("up"),n=dc("down");return i&&e?"360 flip":t&&e?"laser flip":i&&n?"varial kickflip":t&&n?"varial heelflip":i?"kickflip":t?"heelflip":e?"360 shuvit":n?"shuvit":""},up=()=>{g.trick&&mc[g.trick].yaw===.5&&(g.par^=1);let i=g.spin&&Math.abs(g.spun)>.8*qi,t=(i?(g.spin*g.g<0?"frontside 180":"backside 180")+(g.trick?" "+g.trick:""):g.trick)||"",e=g.h+g.yo;return i&&(g.g*=-1,g.par^=1,g.h=e-qi*g.spin,g.yo=0),g.trick="",g.turn=0,g.spin=0,g.spun=0,t},Vy=i=>{let t=g.h+g.yo;g.h=g.h+Bs(i-g.h),g.yo=t-g.h};function mp(i){if(g.t+=i,xt.now+=i,g.landT+=i,Pr(g.z),g.mode==="slam"){g.slamT+=i,g.slamT>2.6&&du();return}g.yo*=Math.exp(-i*16);let t=g.held&&!xt.crouch,e=xt.push&&!g.pushed;if(g.pushed=xt.push,g.steer+=(xt.steer-g.steer)*wi(9,i),xt.crouch?(g.c=Math.min(1,g.c+i/.3),(g.push>.5||g.push<.12)&&(g.push=-1)):t||(g.c=Math.max(0,g.c-i/.25)),g.held=xt.crouch,g.mode==="ground"){let o=g.steer*3.3*Math.min(1,g.v)/(1+g.v*.42);g.h+=o*i,g.snow>.05?g.th+=Bs(g.h-g.th)*wi(8/g.snow,i):g.th=g.h,g.lean+=(Math.atan(g.v*o/ds)-g.lean)*wi(12,i);let c=(g.y<-.05?.28:.12)+.22*g.snow;g.coast||(g.v=Math.max(0,g.v-(c+.009*g.v*g.v)*i));{let f=fu(g.x,g.z);g.sur=f?f.k==="roof"?"tin":"wood":"",g.up=f?-Math.cos(g.th)*(f.y1-f.y0)/(f.z1-f.z0):0,g.up>0?g.v>3.2&&(g.v=Math.max(3.2,g.v-ds*.3*g.up*i)):g.up<0&&g.v>.3&&g.v<8&&(g.v-=ds*.45*g.up*i)}if(g.push<0&&(g.rest+=i,xt.push&&!xt.crouch&&!g.man&&g.landT>.18&&(e||g.rest>(g.v<2.2?.15:1.7))&&g.v<6.6&&(g.push=0)),g.push>=0){let f=g.push;g.push+=i/.92,f<.2&&g.push>=.2&&Si("push"),g.push>.2&&g.push<.52&&(g.v+=3.7*Math.max(0,1-g.v/8.2)*i/(.32*.92)),g.push>=1&&(g.push=-1,g.rest=0)}g.brake+=((xt.brake&&g.push<0&&!xt.crouch?1:0)-g.brake)*wi(12,i),g.v=Math.max(0,g.v-3.4*(1-.4*g.snow)*g.brake*i);let h=g.push<0&&!xt.crouch&&g.brake<.1&&g.v>.8?xt.on.down?1:xt.on.up?-1:0:0;if(!g.man&&h&&g.landT>.02&&(g.man=h,g.manT=0),g.man){let f=Math.abs(g.tilt),u=h===g.man;g.manT+=i;let l=u?f<.2?1.5:.32:-.55;g.tilt=g.man*Math.max(0,Math.min(.42,f+l*i)),f>.4&&(g.v=Math.max(0,g.v-3*i)),!u&&g.tilt===0&&(g.manT>.6&&g.combo.push(g.man>0?"manual":"nose manual"),g.man=0,g.landT=.1,Si("land"))}else g.tilt*=Math.exp(-i*14);g.combo.length&&!g.man&&g.landT>.3&&!xt.crouch&&(g.last=g.combo.join(" + "),g.combo=[]),t&&(g.man&&g.manT>.6&&g.combo.push(g.man>0?"manual":"nose manual"),g.brake=0,hp(1))}else if(g.mode==="air"){if(g.airT+=i,g.vy-=ds*i,g.y+=g.vy*i,g.lean*=Math.exp(-i*6),g.tilt*=Math.exp(-i*10),g.popped&&!g.trick&&g.airT>.045&&g.airT<.13){let o=ky();o&&(g.trick=o,Si("flick"))}if(g.popped&&!g.spin&&!g.unwind&&g.airT<.13&&xt.spin&&(g.spin=xt.spin),g.spin){let o=Math.min(1,g.airT/Fy),c=g.spin*qi*(o*.6+.4*o*o*(3-2*o));g.h+=c-g.spun,g.spun=c}else if(g.unwind)Gy(i);else{let o=g.h+g.steer*1.5*i;Math.abs(Bs(o-g.th))<.45&&(g.h=o)}if(g.trick){let o=g.turn;g.turn=Math.min(1,Math.max(0,(g.airT-zy)/mc[g.trick].t)),o<1&&g.turn>=1&&Si("catch")}}else if(g.mode==="grind"){let o=g.edge;g.v=Math.max(0,g.v-(g.slide?1.5:1.1)*i);let c=Math.atan2(o.ux*g.dir,-o.uz*g.dir),h=c+g.slide*qi/2;g.th=c,g.h+=Bs(h-g.h)*wi(16,i),g.lean*=Math.exp(-i*8);let f=g.combo[g.combo.length-1],u=f==="5-0"?.19:f==="nosegrind"?-.19:0;g.tilt+=(u-g.tilt)*wi(14,i),g.y+=(o.y-(g.slide?.081:.014)-g.y)*wi(30,i);let l=g.x-(o.ax+o.ux*g.along),d=g.z-(o.az+o.uz*g.along);l+=(g.offX-l)*wi(18,i),d+=(g.offZ-d)*wi(18,i),g.along+=g.dir*g.v*i,g.x=o.ax+o.ux*g.along+l,g.z=o.az+o.uz*g.along+d,g.side=Math.abs(xt.steer)>.5?g.side+i:0;let v=g.side>.16,x=g.along<-.1||g.along>o.len+.1;if(t||v||x||g.v<.3){let p=Math.sign(xt.steer),m=g.slide;g.edge=null,g.slide=0,g.y=o.y+(m?0:.03),v&&(g.th+=p*.22,g.x+=Math.cos(g.th)*p*.06,g.z+=Math.sin(g.th)*p*.06,m||(g.h=g.th)),t?hp(.85):pc(v?1.1:m?1:.5,!1),g.unwind=!!m,g.side=0}else dp();if(g.mode==="grind"){fp();return}}let n=Math.sin(g.th),s=-Math.cos(g.th),r=g.x+n*g.v*i,a=g.z+s*g.v*i;if(g.mode==="ground"){let o=Xt(r,a),c=r+n*.2,h=a+s*.2,f=Math.max(o,Xt(c,h)),u=Math.max(Math.abs(Ir(r,a)),Math.abs(Ir(c,h)));if(f>g.y+.035+u*.26){if(g.v>1){Os(f>g.y+.7?"wall":"kerb");return}g.v=0;return}o<g.y-.02-u*g.v*i*1.3?pc(Math.max(0,g.up)*g.v,!1):g.y=o}else if(g.mode==="air"){let o=Xt(r,a);if(g.popped&&g.vy<.3&&(!g.trick||g.turn>.9))for(let c of hu){let h=g.y-c.y;if(h<-.05||h>.065)continue;let f=r-c.ax,u=a-c.az,l=f*c.ux+u*c.uz;if(l<0||l>c.len)continue;let d=f*c.uz-u*c.ux,v=n*c.ux+s*c.uz;if(Math.abs(d)>(c.rail?.2:.17)||Math.abs(v)<.86)continue;let x=g.spin&&Math.abs(g.spun)>.8*qi,p=x?0:g.spin||xt.spin,m=up();m&&g.combo.push(m),g.dir=Math.sign(v),g.th=Math.atan2(c.ux*g.dir,-c.uz*g.dir),g.slide=p,g.offX=g.offZ=0;let S=xt.on.down?"5-0":xt.on.up?"nosegrind":"50-50";if(p){let b=g.th+p*qi/2,y=Math.sin(b),P=-Math.cos(b),w=0;c.rail?w=xt.on.up?1:xt.on.down?-1:0:w=y*c.nx+P*c.nz<0?1:-1,S=w>0?"noseslide":w<0?"tailslide":"boardslide",g.offX=-w*y*.285,g.offZ=-w*P*.285}g.combo.push(S),g.mode="grind",g.edge=c,g.along=l,g.side=0,g.vy=0,g.landT=0,g.landHit=.5,g.unwind=!1,Si(p?"slide":"grind"),g.x=r,g.z=a;return}if(o>g.y+.06&&Xt(g.x,g.z)<o-.03&&!g.unwind){Os("edge");return}if(g.y<=o&&g.vy<=0){let c=-g.vy;if(g.y=o,c>7&&!g.popped){Os("a long way down");return}if(g.trick&&g.turn<.9){Os("not round in time");return}if(g.spin&&Math.abs(g.spun)<.8*qi){Os("not round in time");return}g.landHit=Math.min(1,c/3.2);let h=g.popped&&!g.trick&&!g.spin,f=up();if(f?g.combo.push(f):h&&!g.combo.length&&g.combo.push("ollie"),g.v*=Math.max(.7,Math.cos(Bs(g.h-g.th))),Vy(g.th),g.mode="ground",g.vy=0,g.landT=0,g.unwind=!1,sp(r,a)&&g.v>.8){let u=g.landHit;pc(Math.min(3.5,1.9+c*.5),!0),g.power=.6,g.landHit=u,g.combo.push("bounce"),Si("boing")}else Si("land")}}if(g.x=r,g.z=a,dp(),g.mode!=="slam"){if(Mi(g.x,g.z)){let o=g.x-n*g.v*i,c=g.z-s*g.v*i,h=!Mi(o,g.z),f=g.v*Math.abs(h?n:s);if(h?g.x=o:g.z=c,f>1){Os("wall");return}g.v*=.97}fp()}}var Gy=i=>{g.h+=Bs(g.th-g.h)*wi(13,i)},fp=()=>{if(g.z<yn||g.z>Nn){let i=g.spot;g.spot={x:g.x,z:g.z<yn?yn+3:Nn-3,h:g.z<yn?qi:0,v:3},Mo(),g.spot=i,g.again=g.take}},dp=()=>{for(let i of Le){let t=g.x-i.x,e=g.z-i.z;if(Math.abs(t)>4||Math.abs(e)>4)continue;let n=Math.hypot(t,e),s=i.r+(g.mode==="grind"?.1:.17);if(n<s&&g.y<i.h){if(g.v>1.2){Os("post");return}g.v=0,g.x=i.x+t/n*s,g.z=i.z+e/n*s}}};var vp=Math.PI;var xp=6;var Hy=8;var ks=13;var gc=(i,t,e,n,s,r,a,o=18)=>Gi(new Us(1,o,Math.ceil(o*.7)).scale(i,t,e).translate(n,s,r),a);var Wy=(i,t,e,n,s)=>{let r=cp(i,t,e,n),a=r.attributes.vc.array;for(let o=0;o<a.length;o+=2)a[o]=s;return r};var qy=()=>tc([hs(.3,.03,.3,0,.015,0,ks),Gi(new xi(.022,.115,.46,20).translate(0,.26,0),Hy),Gi(new xi(.062,.083,.1,20,1,!0).translate(0,.29,0).scale(1.03,1,1.03),xp)]),gp=(i=xp,t=15,e=16)=>({body:tc([gc(.065,.062,.15,0,.17,0,i,12),gc(.043,.043,.05,0,.27,-.115,i,10),Wy([0,.2,-.08],[0,.26,-.11],.045,.036,i),Gi(new Oa(.014,.06,6).rotateX(-vp/2).translate(0,.262,-.185),e),hs(.07,.012,.11,0,.18,.18,ks),hs(.008,.11,.008,-.025,.055,.01,e),hs(.008,.11,.008,.025,.055,.01,e),hs(.03,.006,.045,-.025,.003,-.01,e),hs(.03,.006,.045,.025,.003,-.01,e),gc(.007,.007,.007,.034,.282,-.14,ks,5),gc(.007,.007,.007,-.034,.282,-.14,ks,5)]),wing:(()=>{let n=[0,0,-.07,.22,.02,-.09,.5,0,.02,.3,.005,.06,0,0,.09],s=new se;return s.setAttribute("position",new ce(n,3)),s.setIndex([0,1,4,1,3,4,1,2,3]),s.computeVertexNormals(),Gi(s,t)})()}),Xy=[[-12,-6,9,7,0],[-12,-6,10.5,9,1.2],[-11,-8,8.2,6,3.4],[-17,34,24,9,0],[-17,34,27,12,2.2],[-15,-60,15,13,1],[-13,-62,17,10,4],[-18,-120,14,9,2],[-18,-196,13,6,0],[-18,-196,14.5,8,3],[-10,-250,9,12,1],[-14,-256,11,9,4]],vc=class{constructor(t,e){q(this,"cones",[]);q(this,"gulls",[]);q(this,"take",-1);let n=qy(),s=gp(),r=gp(ks,ks,ks);for(let[a,o]of np){let c=t(n);this.cones.push({m:c,x:a,z:o,p:c.position,v:new N,w:new N,on:!1})}[...ip,...Xy.map(a=>[a[0],a[1],a[2],a[3],a[4]])].forEach(([a,o,c,h,f],u)=>{let l=h?u%3?r:s:(c||0)>3&&c<4||a<-5?r:s,d=new Ke;e.add(d);let v=[1,-1].map(x=>{let p=new Ke;p.position.set(x*.04,.2,-.02);let m=t(l.wing,p);return m.scale.x=x,d.add(p),p});t(l.body,d),this.gulls.push({o:d,wings:v,x:a,z:o,y:c||0,s:u*1.7,fly:-1,v:new N,h:u*2.3,ring:h,t:f||0})}),this.reset()}reset(){for(let t of this.cones)t.p.set(t.x,Xt(t.x,t.z),t.z),t.m.quaternion.identity(),t.on=!1,t.v.set(0,0,0);for(let t of this.gulls)t.fly=-1,t.o.position.set(t.x,t.y||Xt(t.x,t.z),t.z),t.o.visible=!0}step(t,e){this.take!==g.take&&(this.take=g.take,g.again!==g.take&&this.reset());let n=Math.sin(g.th),s=-Math.cos(g.th),r=new we,a=new N;for(let o of this.cones){if(Math.abs(o.p.z-e.z)>14)continue;let c=o.p.x-e.x,h=o.p.z-e.z;if(Math.hypot(c,h)<.33&&e.y<o.p.y+.42&&!o.on&&g.v>.5){o.on=!0;let d=Math.sign(c*-s+h*n)||1;o.v.set(n*g.v*1.05-s*d*1.3,1.5+g.v*.22,s*g.v*1.05+n*d*1.3),o.w.set(s*9,d*4,-n*9),sn.push("cone")}if(!o.on)continue;o.v.y-=9.81*t,o.p.addScaledVector(o.v,t);let u=o.w.length();u>.05&&o.m.quaternion.premultiply(r.setFromAxisAngle(a.copy(o.w).divideScalar(u),u*t)).normalize(),a.set(0,1,0).applyQuaternion(o.m.quaternion);let l=Xt(o.p.x,o.p.z)+.11*(1-Math.abs(a.y))+(a.y<0?.46*-a.y:0);if(o.p.y<l){o.p.y=l,o.v.y<-.6?(o.v.y*=-.38,sn.push("tock")):o.v.y=0,o.v.x*=1-3.2*t,o.v.z*=1-3.2*t,o.w.multiplyScalar(1-5*t);let d=new N(a.x,0,a.z);d.lengthSq()>.001&&o.w.addScaledVector(a.clone().cross(d.normalize()),t*30*Math.abs(a.y)),o.v.length()<.06&&o.v.set(0,0,0)}}for(let o of this.gulls){let c=o.o.position;if(o.ring){o.t+=t*(3.1+.5*Math.sin(o.h))/o.ring;let l=Math.cos(o.t),d=Math.sin(o.t),v=Math.max(0,Math.sin(o.t*2.3+o.h));c.set(o.x+l*o.ring,o.y+Math.sin(o.t*1.7+o.h)*1.3,o.z+d*o.ring*1.3),o.o.rotation.set(0,-o.t+vp,-.28,"YXZ");let x=Math.sin(g.t*13+o.h)*.6*v+.12;o.wings.forEach((p,m)=>p.rotation.set(0,0,(m?-1:1)*x,"YXZ"));continue}if(Math.abs(c.z-e.z)>40)continue;o.s+=t;let h=c.x-e.x,f=c.z-e.z,u=Math.hypot(h,f);if(o.fly<0){let l=Math.pow(Math.max(0,Math.sin(o.s*2.1+o.h)),6);o.o.rotation.set(-l*.75,o.h+Math.sin(o.s*.4)*.8,0,"YXZ"),o.wings.forEach((d,v)=>d.rotation.set(0,(v?1:-1)*1.35,(v?1:-1)*-.25,"YXZ")),u<2.3&&(!o.y||Math.abs(e.y-o.y)<1)&&g.v>.4&&(o.fly=0,o.v.set(h/u*1.6+n*1.8+Math.sin(o.h)*.8,2+Math.sin(o.h*3)*.5,f/u*1.6+s*2.4),sn.push("gull"))}else{o.fly+=t,o.v.y+=(1.6-o.v.y)*t,o.v.x*=1+.25*t,o.v.z*=1+.25*t,c.addScaledVector(o.v,t),o.o.rotation.set(.25,Math.atan2(-o.v.x,-o.v.z),0,"YXZ");let l=Math.sin(o.fly*24+o.h)*.85;o.wings.forEach((d,v)=>d.rotation.set(0,0,(v?-1:1)*(l+.15),"YXZ")),o.fly>9&&(o.o.visible=!1)}}}};var pu=520,wo=420,yp=30,yc=i=>i-Math.floor(i),En=i=>yc(Math.sin(i*127.1+11.7)*43758.5453),xc=(i,t)=>{let e=yc(i*.1031),n=yc(t*.1031),s=e,r=e*(n+33.33)+n*(s+33.33)+s*(e+33.33);return e+=r,n+=r,s+=r,yc((e+n)*s)},Yy=(i,t,e)=>{let n=Math.floor(i),s=Math.floor(t),r=i-n,a=t-s,o=r*r*(3-2*r),c=a*a*(3-2*a),h=v=>(v%e+e)%e,f=xc(h(n),h(s)),u=xc(h(n+1),h(s)),l=xc(h(n),h(s+1)),d=xc(h(n+1),h(s+1));return(f+(u-f)*o)*(1-c)+(l+(d-l)*o)*c},Lr=(i,t,e,n=32)=>{let s=0,r=.5;for(let a=0;a<e;a++)s+=r*Yy(i,t,n),i*=2,t*=2,n*=2,r*=.5;return s},_p=(i,t,e)=>e<.02?0:Math.min(1,Math.max(0,(Lr(i*.32+20,t*.32+20,5)*.78+Lr(i*1.7+5,t*1.7+5,4)*.34-.05-(.8-.26*e))/.035)),_c=class{constructor(){q(this,"g",new se);q(this,"p");q(this,"n");q(this,"vc");q(this,"fly",[]);q(this,"next",0);q(this,"lit",[]);q(this,"due",0);q(this,"was","");q(this,"go",[0,0]);q(this,"big",1);q(this,"t",0);let t=(pu+wo)*3+yp*12;this.p=new Float32Array(t*3),this.n=new Float32Array(t*3),this.vc=new Float32Array(t*2);let e=0,n=(s,r)=>{for(let a=0;a<r;a++)this.vc[e*2]=s,this.vc[e*2+1]=.5,e++};for(let s=0;s<pu;s++)n(En(s+3)<.55?22:23,3);for(let s=0;s<wo;s++)n(s%5<3?24:21,3),this.fly.push({p:[0,-9,0],v:[0,0,0],t:0,r:0,m:s%5<3?0:1});for(let s=0;s<yp;s++){let r=s%3===0?25:s%3===1?26:27;n(r,12);let a=r===27?.035+.03*En(s):r===26?.07+.04*En(s):.1+.05*En(s);this.lit.push({x:0,y:-9,z:1e4,vx:0,vy:0,vz:0,a:En(s+50)*6.28,b:0,c:0,w:a,h:a*(1.1+.4*En(s+9)),k:.4+En(s+77),bend:.15+.5*En(s+31)})}this.g.setAttribute("position",new kt(this.p,3).setUsage(Xn)),this.g.setAttribute("normal",new kt(this.n,3).setUsage(Xn)),this.g.setAttribute("vc",new kt(this.vc,2))}throw(t,e,n,s,r,a,o,c){for(let h=0;h<wo;h++){let f=this.fly[this.next=(this.next+1)%wo];if(f.m===t){f.p=[e,n,s],f.v=[r,a,o],f.t=.75,f.r=c,f.soft=!1;return}}}powder(t,e,n,s,r,a,o){let c=this.fly[this.next=(this.next+1)%wo];c.p=[t,e,n],c.v=[s,r,a],c.t=1.1,c.r=o,c.soft=!0}step(t,e,n,s){this.t+=t;let r=this.t;if(t<=0)return;let a=this.was==="air"&&g.mode==="ground";this.was=g.mode,this.go=[Math.sin(g.th)*g.v,-Math.cos(g.th)*g.v];let o=Math.sin(g.th),c=-Math.cos(g.th),h=()=>En(this.due+=1.37),f=g.mode==="ground";if(f&&g.v>1.1){let u=n[Math.floor(h()*4)%4],l=_p(u.x,u.z,s),d=g.snow>.1?0:s>.02?.3*s+l*1.4:.03;for(let v=0;v<8;v++)if(h()<d*g.v*t*60*.22){let x=(h()-.5)*2,p=.35+h()*(.5+l*1.1),m=-.15-h()*.35;this.throw(s>.02?0:1,u.x,u.y-.025+h()*.02,u.z,o*g.v*(.55+m)+c*x*(.35+l*.7),p*Math.min(1.3,g.v/4),c*g.v*(.55+m)-o*x*(.35+l*.7),.0032+.0052*h())}}if(g.snow<.1&&(a||f&&xt.brake&&g.v>1&&h()<t*50))for(let u=0;u<(a?44:1);u++){let l=n[u%4],d=h()*6.28,v=_p(l.x,l.z,s),x=.3+h()*(.8+v);this.throw(s>.02&&h()<.5+v?0:1,l.x,l.y-.02,l.z,o*g.v*.6+Math.cos(d)*x,.4+h()*(.7+v),c*g.v*.6+Math.sin(d)*x,.003+.005*h())}for(let u of this.fly)if(!(u.t<=0)){if(u.t-=t,u.soft){let l=Math.exp(-t*2.6);u.v[0]=u.v[0]*l+.25*(1-l),u.v[1]=u.v[1]*l-5.2*t,u.v[2]*=l}else u.v[1]-=9.81*t;for(let l=0;l<3;l++)u.p[l]+=u.v[l]*t;u.v[1]<0&&u.p[1]<Xt(u.p[0],u.p[2])+.004&&(u.t=0)}this.lit.forEach((u,l)=>{let d=u.x-e.x,v=u.z-e.z,x=Math.hypot(d,v),p=d*o+v*c;if(x>30||p<-9){let M=u.z>9e3,_=M?-4+h()*28:15+h()*13,T=(h()-.5)*18;u.x=Math.max(-36,Math.min(8.4,e.x+o*_-c*T)),u.z=e.z+c*_+o*T,u.vx=u.vz=u.vy=0;let L={x:u.x,z:u.z};li(L,.3),u.x=L.x,u.z=L.z,u.y=Xt(u.x,u.z),u.b=u.c=0;return}let m=Math.max(0,Math.sin(r*.41+u.x*.11+u.z*.06)+.6*Math.sin(r*1.13+u.z*.2)-.55+.3*En(l)),S=Xt(u.x,u.z),b=u.y<S+.012,y=.55*m*u.k,P=2.3*m*u.k;x<.75&&g.v>1.5&&(u.vy=Math.max(u.vy,.9*u.k),y+=d/x*2,P+=v/x*2+c*g.v*.5);let w=1-Math.exp(-t*(b?2.2:1.3));u.vx+=(y-u.vx)*w,u.vz+=(P-u.vz)*w;let A=Math.hypot(u.vx,u.vz);if(A<.22&&b){u.vx=u.vz=0;let M=Math.exp(-t*9);u.b=Math.round(u.b/Math.PI)*Math.PI*(1-M)+u.b*M,u.y=S+.004;return}b&&A>.5&&h()<t*5&&(u.vy=.25+.5*A*h()),u.vy-=3.2*t,u.y=Math.max(S+.004,u.y+u.vy*t),u.y<=S+.0041&&u.vy<0&&(u.vy=0),u.b+=A*t*(b?5:8)*u.k,u.a+=t*A*(u.k-.8);let I={x:u.x+u.vx*t,z:u.z+u.vz*t};li(I,.15),u.x=I.x,u.z=I.z})}face(t,e,n,s,r){let{p:a,n:o}=this,c=0,h=(f,u,l,d,v,x=1)=>{for(let p=0;p<3;p++){let m=v+p*2.094,S=Math.cos(m)*d,b=Math.sin(m)*d*x;a[c]=f+e.x*S+n.x*b,o[c]=e.y*-.3,a[c+1]=u+e.y*S+n.y*b,o[c+1]=.9,a[c+2]=l+e.z*S+n.z*b,o[c+2]=.3,c+=3}};for(let f=0;f<pu;f++){let u=En(f*3+1),l=En(f*3+2),d=En(f*3+3),v=11,x=5.5;if(En(f+900)>s*.62){h(0,-99,0,0,0);continue}let p=(A,I,M)=>{let _=A-I+M*.5;return _-M*Math.floor(_/M)-M*.5+I},m=p(u*v+Math.sin(r*.5+l*40)*.5+r*.22,t.x,v),S=p(l*x-r*(.16+u*.22)+Math.sin(r*1.3+d*30)*.06,t.y+1.5,x),b=p(d*v+Math.cos(r*.43+u*40)*.5+r*.5,t.z,v),y=Math.hypot(m-t.x,S-t.y,b-t.z),P=Math.min(1,Math.max(0,(y-.3)/1.4)),w=r*(1.2+3*u)+f;h(m,S<.01?-99:S,b,(.0048+.0125*d*d)*P*this.big,w,.35+.65*Math.abs(Math.sin(w*.7)))}for(let f of this.fly)if(f.t<=0)h(0,-99,0,0,0);else{let u=Math.hypot(f.p[0]-t.x,f.p[1]-t.y,f.p[2]-t.z),l=f.r*this.big*Math.min(1,Math.max(.3,u/.6));if(f.m||f.soft){h(f.p[0],f.p[1],f.p[2],l*(f.soft?Math.min(1,f.t*3):.8),f.t*(f.soft?6:20));continue}let d=[f.v[0]-this.go[0],f.v[1],f.v[2]-this.go[1]],v=d[0]*e.x+d[1]*e.y+d[2]*e.z,x=d[0]*n.x+d[1]*n.y+d[2]*n.z,p=Math.hypot(v,x)||1,m=-x/p*l*.45,S=v/p*l*.45,b=.016;for(let[y,P,w]of[[0,m,S],[0,-m,-S],[b,0,0]])a[c]=f.p[0]-d[0]*y+e.x*P+n.x*w,a[c+1]=f.p[1]-d[1]*y+e.y*P+n.y*w,a[c+2]=f.p[2]-d[2]*y+e.z*P+n.z*w,o[c]=0,o[c+1]=1,o[c+2]=0,c+=3}for(let f of this.lit){let u=Math.cos(f.a),l=Math.sin(f.a),d=Math.cos(f.b),v=Math.sin(f.b),x=(A,I)=>{let M=f.bend*A*A*f.w*1.4+.3*f.bend*I*I*f.w,_=A*f.w*.5,T=I*f.h*.5,L=M*d-T*v,E=M*v+T*d;return[f.x+_*u+E*l,f.y+Math.abs(v)*f.h*.5+L*Math.sign(d||1)+.002,f.z-_*l+E*u]},p=(A,I,M)=>{let _=[I[0]-A[0],I[1]-A[1],I[2]-A[2]],T=[M[0]-A[0],M[1]-A[1],M[2]-A[2]],L=_[1]*T[2]-_[2]*T[1],E=_[2]*T[0]-_[0]*T[2],z=_[0]*T[1]-_[1]*T[0],O=(Math.hypot(L,E,z)||1)*(E<0?-1:1);L/=O,E/=O,z/=O;for(let U of[A,I,M])a[c]=U[0],a[c+1]=U[1],a[c+2]=U[2],o[c]=L,o[c+1]=E,o[c+2]=z,c+=3},m=x(-1,-1),S=x(0,-1),b=x(1,-.85),y=x(-.92,1),P=x(.1,1.05),w=x(1,.9);p(m,y,S),p(S,y,P),p(S,P,b),p(b,P,w)}this.g.attributes.position.needsUpdate=this.g.attributes.normal.needsUpdate=!0}};var Dr=420,Zy=.22,bp=i=>i-Math.floor(i),bc=(i,t,e)=>{let n=Math.min(1,Math.max(0,(e-i)/(t-i)));return n*n*(3-2*n)},$y=i=>bp(Math.sin(i*91.7+3.1)*43758.5453),Mc=(i,t,e)=>{let n=Lr(i*.32+20,t*.32+20,5,4096),s=e?bc(.25,.62,Math.abs(bp((i+(i<-15?22:2.6))/3.9)-.5)*2+(Lr(i*1.7+5,t*1.7+5,4,4096)-.47)*.9)*.95:bc(2.6,.4,Math.abs(i-.6+(Lr(i*.1,t*.14,3,4096)-.47)*4))*.55,r=bc(.28,.6,1-s+(n-.47)*.9);return i>4.6&&Math.abs(t+4.3)<12.4&&(r*=bc(6.4,4.8,i)),r},wc=class{constructor(){q(this,"g",new se);q(this,"coat",0);q(this,"p",new Float32Array(Dr*12));q(this,"m",new Float32Array(Dr*16));q(this,"at",0);q(this,"last",null);q(this,"go",0);q(this,"due",0);q(this,"was","");q(this,"down",[!1,!1]);q(this,"lie",null);q(this,"on",!1);q(this,"n",0);q(this,"take",-1);let t=new Uint16Array(Dr*6);for(let e=0;e<Dr;e++)t.set([0,1,2,2,1,3].map(n=>e*4+n),e*6);this.p.fill(-99),this.g.setIndex(new kt(t,1)),this.g.setAttribute("position",new kt(this.p,3).setUsage(Xn)),this.g.setAttribute("mark",new kt(this.m,4).setUsage(Xn)),this.g.setDrawRange(0,3)}put(t,e,n,s,r){let a=this.at=(this.at+1)%Dr;t.forEach((o,c)=>{this.p.set(o,(a*4+c)*3),this.m.set([c&1?1:-1,c>1?n:e,s+r*10,g.t%1e3],(a*4+c)*4)}),this.g.attributes.position.needsUpdate=this.g.attributes.mark.needsUpdate=!0}flat(t,e,n,s,r,a){let o=Math.sin(n),c=Math.cos(n),h=Xt(t,e),f=(u,l)=>{let d=t+c*u*s+o*l*r,v=e+o*u*s-c*l*r;return[d,h+.006,v]};this.put([f(-1,-1),f(1,-1),f(-1,1),f(1,1)],-1,1,a,g.sur?2:h<-.05?1:0)}clear(){this.p.fill(-99),this.g.attributes.position.needsUpdate=!0,this.last=this.lie=null}step(t,e,n,s){if(s!==this.on&&(this.on=s,this.clear(),this.g.setDrawRange(0,s?Dr*6:3)),this.take!==g.take&&(this.take=g.take,this.last=this.lie=null),t<=0)return;if(!s){g.snow=0,this.coat=Math.max(0,this.coat-t/14);return}let r=()=>$y(this.due+=1.618),a=g.mode==="ground",o=g.y<-.05,c=Math.sin(g.th),h=-Math.cos(g.th);this.n++%6===0&&(g.snow=a?g.sur?.7:Mc(g.x,g.z,o):0);let f=g.snow;this.coat=Math.min(1,this.coat+t/55);let u=this.was==="air"&&a;if(u&&(this.coat*=1-.35*g.landHit),a){let x=g.h+g.yo,p=Xt(g.x,g.z)+.006,m=[g.x-Math.cos(x)*.15,p,g.z-Math.sin(x)*.15],S=[g.x+Math.cos(x)*.15,p,g.z+Math.sin(x)*.15];if(!this.last)this.last=[...m,...S,g.x,g.z];else{let b=Math.hypot(g.x-this.last[6],g.z-this.last[7]);b>Zy&&(b<1&&this.put([this.last.slice(0,3),this.last.slice(3,6),m,S],this.go,this.go+b,0,g.sur?2:o?1:0),this.go=(this.go+b)%500,this.last=[...m,...S,g.x,g.z])}}else this.last=null;let l=e.balls,d=g.lean;if(a&&f>.08&&g.v>.9&&r()<f*Math.min(1,g.v/5)*(.35+Math.abs(d)*2.2)*t*260){let x=l[Math.floor(r()*4)%4],p=-Math.sign(d||r()-.5)*(.15+Math.abs(d)*2+r()*.35);n.powder(x.x,x.y-.02,x.z,c*g.v*(.45+r()*.25)-h*p,.35+r()*(.6+Math.abs(d)*1.4),h*g.v*(.45+r()*.25)+c*p,.004+.008*r()*r())}let v=(x,p,m,S,b,y)=>{for(let P=0;P<x;P++){let w=r()*6.28,A=b*(.35+r());n.powder(p+Math.cos(w)*.12,m,S+Math.sin(w)*.12,c*g.v*.55+Math.cos(w)*A,y*(.3+r()),h*g.v*.55+Math.sin(w)*A,.004+.01*r()*r())}};if(u){let x=g.sur?.7:Mc(g.x,g.z,o);x>.1&&(v(Math.round(130*x*(.4+g.landHit)),g.x,g.y+.02,g.z,.9,.8),this.flat(g.x,g.z,g.h,.24,.5,2))}if(a&&xt.brake&&g.v>.8&&f>.1&&r()<t*90&&v(1,l[2].x,l[2].y,l[2].z,.5,.7),e.doll){let x=e.X[0],p=Xt(x.x,x.z);if(x.y-p<.42){let m=this.lie,S=m?Math.hypot(x.x-m[0],x.z-m[1]):9,b=Mc(x.x,x.z,p<-.05);if(S>.2){this.flat(x.x,x.z,m?Math.atan2(x.x-m[0],-(x.z-m[1])):g.th,.34,.36,2),m||(this.coat=Math.max(this.coat,.35+.6*b)),this.lie=[x.x,x.z];for(let y=0;y<60*b;y++){let P=r()*6.28,w=.4+r();n.powder(x.x+Math.cos(P)*.3,p+.03,x.z+Math.sin(P)*.3,Math.cos(P)*w,.6+r()*1.5,Math.sin(P)*w,.005+.01*r()*r())}}}}else this.lie=null;for(let x=0;x<2;x++){let p=l[4+x],m=Xt(p.x,p.z),S=Math.abs((p.x-g.x)*-h+(p.z-g.z)*c),b=!e.doll&&a&&p.y-m<.085&&S>.14;if(b&&!this.down[x]&&(this.flat(p.x+c*.05,p.z+h*.05,g.th+(r()-.5)*.3,.055,.15,1),Mc(p.x,p.z,m<-.05)>.1))for(let y=0;y<16;y++)n.powder(p.x,m+.02,p.z,-c*r()*.8+(r()-.5),.3+r()*.7,-h*r()*.8+(r()-.5),.003+.005*r());this.down[x]=b}this.was=g.mode}};var mu=i=>i-Math.floor(i),Ky=i=>{let t=mu(i*.1031);return t*=t+33.33,t*=t+t,mu(t)};var Jy=[[.035,.09,.06],[.16,.025,.022],[.022,.035,.085],[.3,.27,.2],[.028,.028,.03],[.32,.17,.03],[.1,.032,.06],[.05,.13,.15],[.34,.33,.31],[.13,.075,.04],[.022,.055,.035],[.24,.035,.03],[.035,.06,.13],[.2,.19,.17],[.05,.045,.04],[.33,.24,.05]],Sc=(i,t,e)=>i.map((n,s)=>n+(t[s]-n)*e),Qy={1:[.78,.5,.035],2:[.42,.42,.41],3:[.46,.045,.04],4:[.6,.58,.54],5:[.58,.03,.026],6:[.76,.75,.72],7:[.045,.11,.042],8:[.82,.17,.02],10:[.48,.36,.22],11:[.05,.36,.37],12:[.7,.2,.33],13:[.022,.022,.022],14:[.66,.4,.28],15:[.36,.38,.41],16:[.8,.48,.05],17:[.8,.6,.2],18:[.8,.2,.015],19:[.85,.62,.16],20:[.1,.23,.15],21:[.1,.075,.055],22:[.34,.33,.32],23:[.03,.029,.028],24:[.46,.48,.52],25:[.5,.47,.41],26:[.17,.095,.04],27:[.3,.31,.33]},Mp=[[.42,.385,.435],[.095,.055,.15],[.66,.36,.035],[.03,.03,.031],[0,0,0],[.1,.08,.06],[.08,.05,.12],[.66,.36,.035],[.022,.021,.02],[.42,.41,.38],[.23,.19,.14],[.36,.37,.36],[.25,.24,.23],[.25,.25,.245]],wp=(i,t,e,n)=>{let s=mu(e),r=Math.floor(e)%16,a=(Math.round(t)%20+20)%20,o;if(i===0)o=t>.5?[5,.3,.28,.25,0]:[5,.5,.47,.42,0];else if(i===1)o=[8,.3,.295,.285,.3];else if(i===4){let c=Ky(t*1.7);o=c>.62?[1,.2,.125,.1,0]:[4,...Sc([.24,.22,.19],[.34,.32,.29],c),0]}else if(i===5)o=[0,.095,.082,.066,0];else if(i===6)o=[0,.032,.036,.034,.5];else if(i===7)o=[n<4.72?7:6,.38,.37,.355,0];else if(i===12)o=[0,.3,.3,.31,.8];else if(i===11)o=[0,.03,.028,.02,1];else if(i===13)o=[0,...Qy[Math.round(t)]||[.3,.3,.3],[1,2,8,11,12,19,24].includes(Math.round(t))?.5:0];else if(i===10)o=t<.5?[3,.42,.425,.43,.1]:t<1.5?[8,.15,.073,.06,.5]:t<4.5?[14,.22,.17,.09,0]:t<5.5?[4,.33,.325,.316,.2]:[0,.05,.045,.04,.4];else if(i===14){let c=Jy[Math.floor(e)%16];a===0?o=r===0||r===3?[1,...r===3?Sc([.27,.215,.14],[.33,.27,.19],s):Sc([.21,.085,.055],[.29,.125,.08],s),0]:r===1?[2,...[[.46,.42,.33],[.36,.37,.36],[.42,.3,.23],[.3,.35,.36],[.5,.49,.45]][Math.floor(s*5.5)%5],0]:r===2?[3,.33,.322,.305,0]:[4,.29,.285,.27,0]:a===1?o=[5,...Sc([.4,.385,.35],[.29,.28,.26],s),0]:a===4||a===9?o=[0,...c,.5]:a===11?o=[0,...c.map(h=>h*1.2+.04),0]:a===5?o=[0,.44,.43,.4,.2]:a===6?o=[10,.075,.08,.09,.3]:a===7?o=[0,.035,.037,.036,.4]:a===8?o=[11,.27,.28,.28,.3]:o=[0,.24,.11,.07,0]}else if(i===17){let c=Math.round(t);o=[30+c,...Mp[c]||Mp[0],[0,1,2,7,11,13].includes(c)?.35:0]}else o=[0,.3,.3,.3,0];return o};var jy=["THE WET GULL","GRAND FRYERS","DAMP & SONS","LAST BUS BAR","CURTAINS CURTAINS","NO BOTHER TRAVEL","SLIGHTLY USED","LUCKY SEVENS","THE OTHER CHIPPER","GRAND SO CAFE","HALF PRICE HATS","SOUND OUT RECORDS","MIND YOUR STEP SHOES","BIG COAT LITTLE COAT","CLOSING DOWN SINCE 91","PHONE CARDS"];function Sp(){let i=document.createElement("canvas");i.width=i.height=2048;let t=i.getContext("2d");t.fillStyle="#000",t.fillRect(0,0,2048,2048),t.fillStyle="#fff",t.textAlign="center",t.textBaseline="middle";let e=["bold 92px Georgia, serif",'900 88px "Arial Black", Arial, sans-serif',"italic bold 96px Georgia, serif",'bold 92px "Trebuchet MS", Arial, sans-serif'];return jy.forEach((n,s)=>{t.font=e[s%4],t.fillText(n,512+s%2*1024,Math.floor(s/2)*256+128,940)}),i}var Ur=0,Tp=1,So=2,To=3,Ap=4,gu=5,Tc=6,vu=7,Nr=8,Ep=9;var t2=11,e2=12,Vs=13,yu=41,gt=()=>(yu=yu*16807%2147483647)/2147483647,ps=(i,t)=>[i[0]-t[0],i[1]-t[1],i[2]-t[2]],Ao=(i,t)=>[i[1]*t[2]-i[2]*t[1],i[2]*t[0]-i[0]*t[2],i[0]*t[1]-i[1]*t[0]],Ro=class{constructor(){q(this,"p",[]);q(this,"n",[]);q(this,"c",[]);q(this,"r",[]);q(this,"i",[]);q(this,"bend",t=>t)}quad(t,e,n=0,s,r=[0,0,1,0,1,1,0,1],a){let o=t.map(this.bend),c=this.p.length/3,h=Ao(ps(o[1],o[0]),ps(o[3],o[0]));Math.hypot(...h)<1e-9&&(h=Ao(ps(o[2],o[1]),ps(o[3],o[1])));let f=Math.hypot(...h)||1,u=s&&h[0]*s[0]+h[1]*s[1]+h[2]*s[2]<0?-1:1;o.forEach((l,d)=>{this.p.push(...l);let v=a?a[d]:h.map(x=>x/f*u);this.n.push(...v),this.c.push(e,n),this.r.push(r[d*2],r[d*2+1],n)}),this.i.push(c,c+1,c+2,c,c+2,c+3)}box(t,e,n,s,r,a,o,c=gt(),h){let f=h||(v=>v),u=(v,x,p)=>f([v,x,p]),l=u((t+e)/2,(n+s)/2,(r+a)/2),d=v=>{let x=[0,1,2].map(p=>(v[0][p]+v[2][p])/2);this.quad(v,o,c,ps(x,l))};d([u(t,n,r),u(t,n,a),u(t,s,a),u(t,s,r)]),d([u(e,n,r),u(e,n,a),u(e,s,a),u(e,s,r)]),d([u(t,s,r),u(e,s,r),u(e,s,a),u(t,s,a)]),d([u(t,n,r),u(e,n,r),u(e,n,a),u(t,n,a)]),d([u(t,n,r),u(e,n,r),u(e,s,r),u(t,s,r)]),d([u(t,n,a),u(e,n,a),u(e,s,a),u(t,s,a)])}bar(t,e,n,s,r=6,a=gt()){let o=ps(e,t),c=Math.hypot(...o),h=o.map(v=>v/c),f=Math.abs(h[1])>.9?[1,0,0]:[0,1,0],u=Ao(h,f),l=Math.hypot(...u);u=u.map(v=>v/l);let d=Ao(h,u);for(let v=0;v<r;v++){let x=b=>{let y=b/r*6.2832,P=Math.cos(y),w=Math.sin(y);return u.map((A,I)=>A*P+d[I]*w)},p=x(v),m=x(v+1),S=(b,y)=>b.map((P,w)=>P+y[w]*n);this.quad([S(t,p),S(t,m),S(e,m),S(e,p)],s,a,p,void 0,[p,m,m,p])}}done(){let t=new se;return t.setAttribute("position",new ce(this.p,3)),t.setAttribute("normal",new ce(this.n,3)),t.setAttribute("vc",new ce(this.c,2)),t.setAttribute("rp",new ce(this.r,3)),t.setIndex(this.i),t}},Eo=i=>i>=nn.dip?0:(i-nn.dip)*(3.3-2.67)/(nn.dip+23.4),Ti=[[.8,6],[-5.7,.3],[-12.2,-6.2],[-17.5,-12.7],[-25,-18]],Gt={low:.06,floor:.24,belt:.86,sill:.99,top:2.34,band:2.52},xu=1.2,n2=.06,zn=[[1.2,Gt.band],[1.195,2.72],[1.165,2.92],[1.09,3.1],[.96,3.23],[.78,3.285],[.5,3.3]];function _u(){let i=new Ro,t=new Ro,e=0,n=l=>Je+l,s=0,r=0;i.bend=t.bend=l=>{let d=l[2]-s;return[l[0]+d*r,l[1]+Eo(l[2]),l[2]]};let a=(l,d)=>{e++,t.quad(l,Ap,e+.5,d)},o=(l,d,v=Ur)=>{for(let x of[-1,1])for(let p=0;p+1<zn.length;p++){let[m,S]=zn[p],[b,y]=zn[p+1],P=p?[zn[p+1][1]-zn[p-1][1],zn[p-1][0]-zn[p+1][0]]:[1,0],w=Math.min(zn.length-1,p+2),A=p+2>zn.length-1?[0,1]:[zn[w][1]-zn[p][1],zn[p][0]-zn[w][0]],I=M=>{let _=Math.hypot(...M);return[x*M[0]/_,M[1]/_,0]};i.quad([[n(x*m),S,l],[n(x*m),S,d],[n(x*b),y,d],[n(x*b),y,l]],v,.5,void 0,void 0,[I(P),I(P),I(A),I(A)])}i.quad([[n(-.5),3.3,l],[n(.5),3.3,l],[n(.5),3.3,d],[n(-.5),3.3,d]],v,.5,[0,1,0])},c=(l,d,v)=>{let x=n(d*.7),p=(gt()-.5)*.1;if(gt()<.16){i.box(x-.24,x+.24,.3,.42,l-.5,l-.02,Tc,gt(),S=>[S[0]+d*-.3,S[1],S[2]]);return}i.box(x-.4,x+.4,.58,.68,l-.21,l+.21,Tc),i.box(x-.4,x+.4,.66,1.24,l+v*.2-.035,l+v*.2+.035,Tc,gt(),S=>[S[0],S[1],S[2]+(S[1]-.66)*(v*.16+p)]),i.box(x-.3,x+.3,Gt.floor,.58,l-.03,l+.03,Nr),i.bar([x-d*.4,1.22,l+v*.3],[x-d*.4,1.36,l+v*.3],.016,vu,5)},h=(l,d)=>{i.box(n(-1.13),n(1.13),Gt.low+.06,Gt.floor,l,d,gu,.5),i.quad([[n(-1.13),2.4,l],[n(1.13),2.4,l],[n(1.13),2.4,d],[n(-1.13),2.4,d]],Ep,.5,[0,-1,0]);for(let v=l+.7;v<d;v+=1.55)for(let x of[-1,1])if(gt()<.8){let p=gt()<.2?.4:0;i.bar([n(x*.36),Gt.floor,v],[n(x*(.36-p)),2.4-p*.5,v+p],.017,vu,6)}for(let v of[-1,1])i.bar([n(v*.42),2.14,l+.2],[n(v*.42),2.14,d-.2],.015,vu,5);for(let v=0;v<2;v++){let x=l+.8+gt()*(d-l-1.6),p=(gt()-.5)*.8,m=.5+gt()*.7;i.box(n(p-.28),n(p+.28),2.36,2.38,x,x+1.2,Ep,gt(),S=>[S[0],S[1]-(S[2]-x)*m,S[2]])}for(let v=0;v<9;v++)i2(i,n((gt()-.5)*1.9),Gt.floor,l+gt()*(d-l),.12+gt()*.3,.03+gt()*.07)},f=(l,d,v)=>{let x=d,p=n(l*xu),m=n(l*(xu-n2)),S=(y,P,w,A,I,M=0)=>i.box(Math.min(p,m)-(l<0?M:0),Math.max(p,m)+(l>0?M:0),w,A,y,P,I,.5),b=n(l*(xu-.03));for(let[y,P]of v){let w=x-P,A=x;if(x=w,y==="p"){S(w,A,Gt.low,Gt.top,Ur);continue}if(y==="w"){S(w,A,Gt.low,Gt.belt,Ur),S(w,A,Gt.belt,Gt.sill,So,.004);let I=(w+A)/2,M=P>1.8?[[w,I-.02],[I+.02,A]]:[[w,A]];P>1.8&&S(I-.02,I+.02,Gt.sill,Gt.top,To);for(let[_,T]of M)a([[b,Gt.sill,_],[b,Gt.sill,T],[b,Gt.top,T],[b,Gt.top,_]],[l,0,0])}if(y==="d"){let I=gt(),M=(w+A)/2;S(w,A,Gt.low,Gt.floor,So,.004);for(let _ of[-1,1]){let T=I<.4?P*.42*(_>0?1:.8):I<.65&&_>0?.3:0,L=(_<0?w:M)+_*T,E=(_<0?M:A)+_*T,z=l*(T?.05:-.01),O=I>.85&&_>0?.16:0,U=B=>[B[0]+z+l*O*(B[1]-Gt.floor)*-.4,B[1],B[2]+O*(B[1]-1)],X=(B,st,ct,ft)=>i.box(Math.min(b,b+l*.03),Math.max(b,b+l*.03),ct,ft,B,st,To,.5,U);X(L,L+.05,Gt.floor,Gt.top),X(E-.05,E,Gt.floor,Gt.top),X(L,E,Gt.floor,Gt.floor+.1),X(L,E,Gt.top-.08,Gt.top),a([[b,Gt.floor+.1,L+.05],[b,Gt.floor+.1,E-.05],[b,Gt.top-.08,E-.05],[b,Gt.top-.08,L+.05]].map(U),[l,0,0])}}}},u=(l,d,v,x)=>{s=(l+d)/2,r=[0,.008,-.012,.01,-.004][x];let p=d-l,m=v.reduce((b,y)=>b+y[1],0),S=v.map(([b,y])=>[b,y*p/m]);for(let b of[-1,1])f(b,d,S),i.quad([[n(b*1.204),Gt.top,l],[n(b*1.204),Gt.top,d],[n(b*1.204),Gt.band-.05,d],[n(b*1.204),Gt.band-.05,l]],Tp,.5,[b,0,0]),i.quad([[n(b*1.206),Gt.band-.05,l],[n(b*1.206),Gt.band-.05,d],[n(b*1.206),Gt.band,d],[n(b*1.206),Gt.band,l]],So,.5,[b,0,0]);o(l,d),h(l,d);for(let b=d-.9,y=0;b>l+.5;b-=1,y++)for(let P of[-1,1])S.reduce((A,[I,M])=>{let _=A.z-M;return I==="d"&&b<A.z+.25&&b>_-.25&&(A.hit=!0),A.z=_,A},{z:d,hit:!1}).hit||c(b,P,y%2?1:-1);i.box(n(-1),n(1),-.06,Gt.low+.06,l+.3,d-.3,Nr)};u(Ti[1][0],Ti[1][1],[["p",.2],["d",1.4],["w",2.6],["p",.12],["d",1.4],["p",.2]],1),u(Ti[2][0],Ti[2][1],[["p",.2],["w",1.3],["p",.1],["w",2.6],["p",.1],["w",1.3],["p",.2]],2),u(Ti[3][0],Ti[3][1],[["p",.15],["d",1.4],["w",1.7],["d",1.4],["p",.15]],3);for(let l=0;l<4;l++){let d=Ti[l][0],v=Ti[l+1][1],x=7;s=0,r=0;for(let p=0;p<x;p++){let m=v+(d-v)*p/x,S=v+(d-v)*(p+1)/x,b=p%2?1.1:1.15;for(let y of[-1,1])i.box(n(y>0?b-.05:-b),n(y>0?b:-b+.05),.12,2.95,m,S,To);i.box(n(-1.08),n(1.08),p%2?3.12:3.2,p%2?3.24:3.285,m,S,To)}i.box(n(-1.05),n(1.05),.1,Gt.floor,v,d,gu,.5)}for(let l of[1,-1]){let d=l>0?nn.n:nn.s,v=d-l*2.5;s=0,r=0;let x=T=>d-l*T,p=18,m=[Gt.low,.32,.58,.8,.88,.99,1.02,1.5,2,2.45,2.72,2.95,3.12,3.24,3.3],S=T=>T<.62?.06+.1*Math.pow(Math.abs(T-.42)/.4,2):T<1?.08+(T-.62)*.55:.29+(T-1)*.62+Math.max(0,T-2.75)**2*1.6,b=T=>T>2.6?1.2-Math.pow((T-2.6)/.7,2.6)*.34:1.2-Math.max(0,.5-T)*.22,y=(T,L)=>{let E=Math.sin(T*Math.PI/2),z=Math.abs(E),O=b(L),U=S(L),X=1-Math.pow(1-Math.pow(z,3.4),.5);return[n(E*O),L,x(U+(1.75-U*.5)*X*.75+Math.pow(z,2)*.12)]},P=(T,L)=>{let z=ps(y(Math.min(.999,T+.01),L),y(Math.max(-.999,T-.01),L)),O=ps(y(T,Math.min(3.299,L+.01)),y(T,L-.01)),U=Ao(z,O),X=Math.hypot(...U)||1;U=U.map(st=>st/X);let B=[T,.15,l];return U[0]*B[0]+U[1]*B[1]+U[2]*B[2]<0?U.map(st=>-st):U};for(let T=0;T+1<m.length;T++)for(let L=0;L<p;L++){let E=(L/p*2-1)*.985,z=((L+1)/p*2-1)*.985,O=m[T],U=m[T+1],X=Math.abs((E+z)/2),B=[y(E,O),y(z,O),y(z,U),y(E,U)];O>=1.01&&U<=2.73&&X<.64||i.quad(B,O>=.79&&U<=.995?So:O>=.98&&U<=2.73?To:Ur,.5,void 0,void 0,[P(E,O),P(z,O),P(z,U),P(E,U)])}e++;let w=Math.round(p*.18),A=[1.02,1.5,2,2.45,2.72];for(let T=0;T<4;T++)for(let L=w;L<p-w;L++){let E=U=>(U/p*2-1)*.985,z=U=>(U-w)/(p-2*w),O=U=>(U-1.02)/1.7;t.quad([y(E(L),A[T]),y(E(L+1),A[T]),y(E(L+1),A[T+1]),y(E(L),A[T+1])],Ap,e+.5,void 0,[z(L),O(A[T]),z(L+1),O(A[T]),z(L+1),O(A[T+1]),z(L),O(A[T+1])],[P(E(L),A[T]),P(E(L+1),A[T]),P(E(L+1),A[T+1]),P(E(L),A[T+1])])}for(let T of[-1,1]){let L=[-1,1].includes(T)?y(T*.985,1.5):[0];for(let E=0;E+1<m.length;E++){let z=m[E],O=m[E+1],U=y(T*.985,z),X=y(T*.985,O);z>=.98&&O<=2.46||i.quad([U,[n(T*b(z)),z,v],[n(T*b(O)),O,v],X],z>=.79&&O<=.995?So:z>=2.4&&O<2.8?Tp:Ur,.5,[T,0,0])}a([[n(T*1.185),1,v],[n(T*1.185),1,L[2]],[n(T*1.185),2.45,L[2]],[n(T*1.185),2.45,v]],[T,0,0])}let I=x(1.55);i.quad([[n(-.86),3.3,I],[n(.86),3.3,I],[n(.86),3.3,v],[n(-.86),3.3,v]],Ur,.5,[0,1,0]);for(let T of[-1,1]){let L=y(T*.56,.84);Rp(i,L[0],L[1]-.02,L[2]+l*.012,T,l),Rp(i,y(T*.42,.42)[0],.42,y(T*.42,.42)[2]+l*.01,T,l,.5)}i.bar([n(.1),1.04,x(.3)],[n(-.45),1.62,x(.7)],.012,Nr,5),i.box(n(-.9),n(.9),Gt.floor,.92,l>0?x(.95):x(.55),l>0?x(.55):x(.95),Nr),i.box(n(-.22),n(.22),Gt.floor,1.35,Math.min(x(1.5),x(1.8)),Math.max(x(1.5),x(1.8)),Tc);let M=l>0?Ti[0][0]:v,_=l>0?v:Ti[4][1];u(M,_,l>0?[["p",.12],["d",1.3],["p",.1],["w",1.2]]:[["p",.15],["w",2.2],["d",1.4],["p",.1]],l>0?0:4),i.box(n(-1.12),n(1.12),Gt.low,Gt.floor,Math.min(v,x(.6)),Math.max(v,x(.6)),gu,.5)}s=0,r=0,i.box(He.x-.3,He.x+.3,3.29,He.y,He.z0,He.z1,Vs,.4);for(let l=He.z0+.3;l<He.z1;l+=.34)i.box(He.x-.305,He.x+.305,3.4,3.52,l,l+.05,Nr);for(let l of[-1,1])i.box(n(l*1.1)-.03,n(l*1.1)+.03,3.1,3.3,nn.dip,4.2,Vs,.6);i.box(n(-.75),n(-.25),3.29,3.31,-3.6,-2.7,Vs,.2),i.bar([n(-.8),3.33,-13.4],[n(-.8),3.33,-16.4],.03,Nr,6),i.bar([n(-.95),3.35,-13.2],[n(-1.5),4.3,-14.6],.022,Vs,6),i.bar([n(-1.5),4.3,-14.6],[n(-1.62),3,-15.9],.018,Vs,6),i.bar([n(-1.9),4.32,-14.6],[n(-1.1),4.28,-14.6],.02,Vs,6);for(let l of[3.6,2,-7.6,-10.8,-14,-16.2])for(let d of[-1,1]){let v=new xi(.27,.27,.09,18).rotateZ(Math.PI/2),x=v.attributes.position,p=v.attributes.normal,m=v.index;for(let S=0;S<m.count;S+=3){let b=[0,1,2].map(P=>{let w=m.getX(S+P);return[x.getX(w)+n(d*.74),x.getY(w)+.15,x.getZ(w)+l]}),y=[0,1,2].map(P=>{let w=m.getX(S+P);return[p.getX(w),p.getY(w),p.getZ(w)]});i.quad([b[0],b[1],b[2],b[2]],Vs,.9,void 0,void 0,[y[0],y[1],y[2],y[2]])}}return{solid:i.done(),glass:t.done()}}var Rp=(i,t,e,n,s,r,a=1)=>{for(let c=0;c<12;c++){let h=c/12*6.2832,f=(c+1)/12*6.2832,u=(l,d)=>[t+Math.cos(l)*.15*d*a,e+Math.sin(l)*.085*d*a,n-r*Math.cos(l)*s*.07*d*a];i.quad([[t,e,n+r*.02],u(h,1),u(f,1),u(f,1)],t2,a<1?.9:.2,[0,0,r])}},i2=(i,t,e,n,s,r,a=e2)=>{let c=gt(),h=Array.from({length:9},()=>.75+gt()*.5),f=(u,l)=>{let d=u/9*6.2832,v=s*l*h[u%9];return[t+Math.cos(d)*v,e+r*(1-l)*(.8+.4*h[(u+3)%9])+.002,n+Math.sin(d)*v*1.25]};for(let u=0;u<9;u++)i.quad([f(u,1),f(u+1,1),f(u+1,.45),f(u,.45)],a,c,[0,1,0]),i.quad([f(u,.45),f(u+1,.45),[t,e+r,n],[t,e+r,n]],a,c,[0,1,0])};var Cp=[40,12,-16,-46,-78,-112,-150,-186,-214].map(i=>({x:-14.75,z:i,r:.1,h:6}));function Pp(i=1024){let t=document.createElement("canvas");t.width=t.height=i;let e=t.getContext("2d"),n=77,s=()=>(n=n*16807%2147483647)/2147483647,r=i/2;e.globalAlpha=.004,e.fillStyle="#48562c",e.fillRect(0,0,i,i),e.globalAlpha=1;let a=(c,h)=>{e.save(),e.beginPath(),e.rect(c%2*r,Math.floor(c/2)*r,r,r),e.clip(),e.translate(c%2*r,Math.floor(c/2)*r),h(),e.restore()},o=(c,h,f,u)=>{let l=62+s()*58;e.save(),e.translate(c,h),e.rotate(u),e.fillStyle=`rgb(${l*.66|0},${l|0},${l*.42|0})`,e.beginPath();for(let[d,[v,x]]of[[0,-1],[.28,-.45],[.92,-.38],[.55,.12],[.62,.62],[0,.5],[-.62,.62],[-.55,.12],[-.92,-.38],[-.28,-.45]].entries())d?e.lineTo(v*f,x*f):e.moveTo(v*f,x*f);e.fill(),e.strokeStyle="rgba(170,185,130,.5)",e.lineWidth=f*.06,e.beginPath();for(let[d,v]of[[0,-.9],[.7,-.3],[-.7,-.3]])e.moveTo(0,.45*f),e.lineTo(d*f,v*f);e.stroke(),e.restore()};return a(0,()=>{for(let c=0;c<46;c++){let h=s()*6.283,f=Math.sqrt(s())*r*.4;o(r/2+Math.cos(h)*f,r/2+Math.sin(h)*f,r*(.055+.045*s()),s()*6.28)}}),a(1,()=>{for(let c=0;c<3;c++){let h=r*(.25+.25*c),f=r*(.65+.3*s());e.strokeStyle="#3a3324",e.lineWidth=r*.01,e.beginPath(),e.moveTo(h,0);let u=s()*6;for(let l=0;l<f;l+=6)e.lineTo(h+Math.sin(l*.02+u)*r*.03,l);e.stroke();for(let l=0;l<f;l+=r*.052)o(h+Math.sin(l*.02+u)*r*.03+(s()-.5)*r*.1,l,r*(.05-.025*l/f),Math.PI+(s()-.5)*1.6)}}),a(2,()=>{for(let c=0;c<64;c++){let h=r*(.18+.64*s()),f=h+(s()-.5)*r*.62,u=r*(.35+.6*s()),l=70+s()*70,d=s()<.45;e.strokeStyle=d?`rgb(${l*1.35|0},${l*1.15|0},${l*.62|0})`:`rgb(${l*.7|0},${l|0},${l*.38|0})`,e.lineWidth=r*(.008+.008*s()),e.beginPath(),e.moveTo(h,r),e.quadraticCurveTo(h+(f-h)*.2,r-u*.6,f,r-u),e.stroke()}}),a(3,()=>{for(let c=0;c<4;c++){let h=r*(.3+.13*c),f=r*(.6+.32*s()),u=(s()-.5)*.5;e.strokeStyle="#6b5a38",e.lineWidth=r*.01,e.beginPath(),e.moveTo(h,r),e.lineTo(h+u*f,r-f),e.stroke();for(let l=.25;l<1;l+=.09){let d=s()<.5?-1:1,v=h+u*f*l,x=r-f*l,p=r*.13*(1.1-l);e.beginPath(),e.moveTo(v,x),e.lineTo(v+d*p,x-p*.9),e.stroke(),e.fillStyle=s()<.5?"#8a7444":"#5d6a34",e.beginPath(),e.ellipse(v+d*p,x-p*.9,r*.022,r*.012,d,0,6.3),e.fill()}}}),t}function Ip(i=1){yu=97;let t=new Map,e=c=>{let h=Math.floor(c/46),f=t.get(h);return f||t.set(h,f=new Ro),f},n=(c,h,f,u,l,d,v=gt()<.5)=>{let x=e(c[2]),p=x.p.length/3,m=l%2*.5,S=Math.floor(l/2)*.5,b=Math.min(.96,d)+Math.floor(gt()*8),y=v?-1:1;for(let[P,w]of[[-1,-1],[1,-1],[1,1],[-1,1]])x.p.push(c[0]+h[0]*P+f[0]*w,c[1]+h[1]*P+f[1]*w,c[2]+h[2]*P+f[2]*w),x.n.push(...u),x.c.push(0,w),x.r.push(m+.25+P*y*.245,S+.25-w*.245,b);x.i.push(p,p+1,p+2,p,p+2,p+3)},s=(c,h,f,u=2,l)=>{Pr(h);let d=l??Xt(c,h),v=gt()*3.14;for(let x=0;x<2;x++){let p=v+x*1.45,m=f*(.7+gt()*.5);n([c,d+f*.47,h],[Math.cos(p)*m,0,Math.sin(p)*m],[(gt()-.5)*f*.2,f*.5,(gt()-.5)*f*.2],[0,1,0],u,.62+gt()*.3)}},r=c=>Math.round(c*i),a=(c,h,f,u,l,d=0)=>{let v=(gt()-.5)*(d?.3:6),x=(gt()-.5)*.5,p=[x*l*.5,Math.sin(v)*l,Math.cos(v)*l],m=[u*l*(d?.1:.25),Math.cos(v)*l,-Math.sin(v)*l];n([c+u*(.03+gt()*.1),h,f],p,m,[u*.8,.45,0],d,.45+gt()*.5)},o=[[2.6,-3.4],[-1,-5.2],[-6.5,-4.6],[-13.4,-4],[-20.5,-3]];for(let[c,h]of[[1,1],[-1,1.2]])for(let[f,u]of o)for(let l=0;l<r(64*h);l++){let d=Math.pow(gt(),1.4),v=f+(gt()+gt()-1)*Math.abs(u)*.55,x=3.18-d*(1.2+1.5*Math.abs(Math.sin(v*1.9))),p=Eo(v);x>2.9?n([Je+c*(1.1+gt()*.08),x+p+.02,v],[0,0,.2],[c*.16,-.1,0],[c*.5,.85,0],0,.7+gt()*.25):a(Je+c*1.2,x+p,v,c,.13+gt()*.14,gt()<.3?1:0)}for(let c=0;c<r(120);c++){let h=5-gt()*29,f=gt()<.5?-1:1;s(Je+f*(1.26+gt()*.22),h,.14+gt()*.24,gt()<.16?3:2,-.12)}for(let c=0;c<r(46);c++){let h=3-gt()*26,f=gt()<.5?-1:1,u=.72+gt()*.32;s(Je+f*u,h,.1+gt()*.16,2,3.27+Eo(h))}for(let c=0;c<r(70);c++){let h=4-gt()*28;s(Je+(gt()-.5)*2,h,.16+gt()*.34,gt()<.4?3:gt()<.3?0:2,Gt.floor+Eo(h)-.02)}for(let c=0;c<r(40);c++){let h=3-gt()*26,f=gt()<.5?-1:1;n([Je+f*(.5+gt()*.6),2.1+Eo(h),h],[.02,0,.22],[0,.3,0],[f,.2,0],1,.3)}for(let c=0;c<r(520);c++){let h=70-gt()*300;h<5.5&&h>-25.5||s(Je+(gt()-.5)*2.7,h,.07+gt()*gt()*.26)}Wi.forEach((c,h)=>{for(let f=0;f<r(h?300:420);f++){let u=72-gt()*300,l=h%2?1:-1,d=gt()<.8;s(c+l*(d?.05+gt()*.16:-.32),u,.07+gt()*gt()*.28,gt()<.1?3:2)}});for(let[c,h]of[[8.86,-1],[-36.9,1]])for(let f=0;f<r(420);f++){let u=70-gt()*298;u<-38&&u>-51.3||u<43&&u>29.6||u<-62&&u>-69.8&&c<0||u<-126&&u>-139||Math.sin(u*.37)+Math.sin(u*.91+2)<-.2||s(c+h*gt()*.25,u,.1+gt()*gt()*.5,gt()<.25?3:2)}for(let[c,h]of[[1.5,7.6],[-1.5,4.6],[2.5,3]]){let f=bi.z+c*bi.bay;for(let u=0;u<r(h*46);u++){let l=Math.pow(gt(),1.25),d=.2+l*h,v=Math.PI+1.1*Math.sin(d*.8+c)+(gt()-.5)*(2.8-2*l),x=.62+gt()*.05,p=Math.cos(v),m=Math.sin(v),S=.12+gt()*.13,b=gt()*6;n([bi.col+p*(x+.02),d,f+m*(x+.02)],[-m*S*Math.cos(b)+p*.03,Math.sin(b)*S,p*S*Math.cos(b)],[m*S*Math.sin(b)+p*S*.3,Math.cos(b)*S,-p*S*Math.sin(b)+m*S*.3],[p*.85,.4,m*.85],0,.5+.45*gt())}}for(let c=0;c<r(520);c++){let h=Math.pow(gt(),1.3),f=27-Math.pow(gt(),1.5)*(6.5-3*h),u=h*9.5;a(bi.wall-.02,u+.1,f,-1,.16+gt()*.16,gt()<.2?1:0)}for(let c=0;c<r(420);c++){let h=Math.floor(gt()*5),f=[-52.2,-96,-124,-141,-206][h],u=Math.pow(gt(),1.2),l=[8,11,7,12,9][h];a(h?8.98:8.4,.2+u*l,f-(h===0?0:1)*gt()*3+(gt()-.5)*(3.2-2*u),-1,.18+gt()*.2,gt()<.25?1:0)}return[...t.values()].map(c=>c.done())}var s2=[[-17,52],[-18.6,64],[-16.4,-9],[-18.6,-20],[-16.6,-33],[-18.8,-55],[-17,-64],[-18.6,-73],[-17,-91],[-19,-123],[-17,-157],[-18.6,-165],[-17.2,-180],[-18.4,-212],[-1.1,-57],[-1.1,-71],[-1.1,-92],[-1.1,-111],[-1.1,-158],[-1.1,-190],[-1.1,-204],[20,-49.8],[28,-49.8]],bu=[];for(let i=-3;i<16;i++)bu.push([-2.02,2-18*i]),i!==7&&i!==12&&bu.push([-18,-7-18*i]);function Lp(){let i=bi.z;Le.push(...Cp),Le.push({x:-1.65,z:-40.2,r:.16,h:3.3},{x:11,z:-49.3,r:.08,h:7},{x:12.6,z:-49.9,r:.7,h:1.6});for(let t=0;t<8;t++)Le.push({x:15.4+t*1.56,z:-48.6,r:.7,h:1});for(let[t,e]of bu)Le.push({x:t,z:e,r:.15,h:8});for(let t=0;t<6;t++)Le.push({x:-2.1,z:-24.5-t*1.6,r:.07,h:1});for(let[t,e]of s2)Le.push({x:t,z:e,r:.24,h:5});for(let t=-2.5;t<=2.5;t++)Le.push({x:bi.col,z:i+t*bi.bay,r:.82,h:12});Le.push({x:Yn,z:Rr,r:1.5,h:99});for(let t of bo)Le.push({x:Yn,z:t.z,r:t.n==="oconnell"?2.5:.95,h:9})}function Dp(i,t,e,n,s=.043){let c=[],h=(l,d)=>{let v=(l/72*2-1)*i,x=(d/54*2-1)*t,p=Math.hypot(v,x)||1e-6,m=Math.atan(p)/n*e;return m>e*1.06||Math.abs(v/p*m)>.53||Math.abs(x/p*m)>.405},f=0;for(let l=0;l<54;l++){let d=-1;for(let v=0;v<=72;v++)if(v<72&&h(v,l)&&h(v+1,l)&&h(v,l+1)&&h(v+1,l+1))f++,d<0&&(d=v);else if(d>=0){let p=w=>(w/72*2-1)*i*s*(w===0||w===72?1.02:1),m=w=>(w/54*2-1)*t*s*(w===0||w===54?1.02:1),S=p(d),b=p(v),y=m(l),P=m(l+1);c.push(S,y,-s,b,y,-s,b,P,-s,S,y,-s,b,P,-s,S,P,-s),d=-1}}let u=new se;return u.setAttribute("position",new ce(c.length?c:[0,0,1,0,0,1,0,0,1],3)),u.setAttribute("normal",new ce(new Array(c.length||9).fill(0),3)),{g:u,share:f/(72*54)}}var Ne=(i=0,t=0,e=0)=>new N(i,t,e);var ms=()=>new we,r2="root spine chest neck head clavL armL foreL handL finL legL shinL footL clavR armR foreR handR finR legR shinR footR".split(" "),Mu=[-1,0,1,2,3,2,5,6,7,8,0,10,11,2,13,14,15,16,0,18,19],Ie={};r2.forEach((i,t)=>Ie[i]=t);var zr=Ne(0,1,0),Fr=Ne(0,0,1),Or=(i,t=0,e=1)=>Math.min(e,Math.max(t,i)),Se=(i,t,e)=>{let n=Or((e-i)/(t-i));return n*n*(3-2*n)},_n=(i,t,e)=>i+(t-i)*e,o2=new re,Co=Ne(),wu=Ne(),Up=Ne(),Np=(i,t)=>(Co.copy(i).normalize(),wu.copy(t).addScaledVector(Co,-t.dot(Co)).normalize(),Up.crossVectors(Co,wu),ms().setFromRotationMatrix(o2.makeBasis(Co,wu,Up))),Gs=(i,t,e,n)=>Np(e,n).multiply(Np(i,t).invert()),Zn=(...i)=>i.flat(),Xi=[[.52,.85,.15],[-.1,1,.1]],Yi=[[.35,-.75,-.5],[-.2,-.6,-.8]],Po=Zn([-.03,-.155,.735],[.04,.3,.95],[.2,.95,-.3],[.08,.56,.83],[.3,.8,-.52],[.12,.5,.86],[.42,.78,-.42],[.24,.34,.91],[.74,.6,-.2],[.13,.05,.99],[.9,.42,-.16],[.27,.26,-.36],[-.42,-.02,-.13],...Xi,...Yi),a2=Zn([-.02,-.11,.905],[.02,.16,.98],[.2,.97,-.16],[.04,.27,.96],[.28,.9,-.27],[.06,.24,.97],[.4,.88,-.25],[.12,.18,.98],[.72,.66,-.15],[.06,.03,.99],[.92,.38,-.08],[.24,.2,-.42],[-.34,.02,-.34],...Xi,...Yi),Su=Zn([-.02,-.2,.56],[.05,.52,.85],[.18,.86,-.52],[.1,.78,.63],[.26,.62,-.74],[.16,.7,.7],[.4,.62,-.66],[.28,.4,.87],[.76,.55,-.3],[.16,.1,.98],[.92,.34,-.2],[.24,.22,-.44],[-.38,.1,-.32],...Xi,...Yi),zp=Zn([-.02,-.09,.9],[0,.1,.99],[.24,.96,-.1],[0,.16,.98],[.34,.92,-.12],[.02,.16,.98],[.46,.88,-.12],[.12,.24,.96],[.78,.6,-.22],[.1,.1,.98],[.9,.38,-.24],[.34,.3,.1],[-.4,.12,.14],...Xi,...Yi),Tu=Zn([-.02,-.14,.6],[.04,.34,.94],[.22,.92,-.34],[.08,.52,.85],[.3,.82,-.48],[.12,.46,.88],[.44,.78,-.42],[.24,.36,.9],[.78,.55,-.34],[.16,.14,.97],[.88,.34,-.36],[.38,.32,.04],[-.46,.06,.1],...Xi,...Yi),c2=Zn([-.02,-.19,.58],[.05,.46,.88],[.2,.88,-.46],[.1,.7,.7],[.28,.7,-.66],[.14,.62,.76],[.42,.68,-.58],[.24,.38,.89],[.78,.54,-.3],[.14,.1,.98],[.9,.36,-.24],[.4,.3,-.2],[-.48,.06,-.1],...Xi,...Yi),l2=Zn([-.03,-.15,.7],[.04,.32,.94],[.2,.94,-.32],[.06,.52,.85],[.3,.82,-.48],[.08,.46,.88],[.44,.78,-.42],[.2,.34,.92],[.78,.56,-.26],[.12,.08,.99],[.9,.38,-.2],[.38,.34,-.06],[-.48,.12,.02],...Xi,...Yi),h2=Zn([.1,-.03,.8],[.26,.06,.96],[.9,.42,-.24],[.46,.08,.88],[.86,.3,-.4],[.42,.06,.9],[.88,.2,-.4],[.3,.04,.95],[.96,.14,-.24],[.08,.02,.99],[.98,.12,-.06],[-.18,-.16,-.44],[.24,.16,-.4],[1,.25,.15],[1,.15,.1],[-.5,-.5,-.5],[-.6,-.1,-.8]),u2=Zn([.14,-.03,.84],[.34,.04,.94],[.92,.38,-.3],[.54,.06,.84],[.84,.26,-.46],[.48,.04,.88],[.88,.2,-.44],[.32,.04,.94],[.96,.14,-.24],[.08,.02,.99],[.98,.12,-.06],[.3,-.1,-.36],[-.36,.16,-.34],[1,.25,.15],[1,.15,.1],[-.5,-.5,-.5],[-.6,-.1,-.8]),f2=Zn([-.17,-.14,.74],[-.16,.3,.94],[.24,.92,-.3],[-.06,.48,.87],[.34,.82,-.46],[.02,.42,.9],[.48,.78,-.4],[.22,.3,.92],[.8,.54,-.26],[.12,.06,.99],[.92,.36,-.18],[.4,.32,.04],[-.46,.1,.06],...Xi,...Yi),Au=Zn([-.03,-.035,1.035],[0,.07,.99],[.3,.95,-.05],[-.02,.05,.99],[.42,.9,-.03],[.01,.15,.98],[.52,.84,-.12],[.1,.16,.98],[.84,.52,-.08],[.06,.04,.99],[.97,.22,-.06],[.09,.05,-.485],[-.1,.03,-.485],[.45,.88,.1],[.12,1,.1],[.25,-.95,-.1],[-.25,-.95,-.1]),d2=Zn([-.02,-.085,.925],[.02,.22,.97],[.26,.95,-.2],[.04,.32,.95],[.34,.9,-.26],[.06,.28,.95],[.46,.86,-.24],[.14,.22,.96],[.82,.55,-.16],[.08,.04,.99],[.95,.28,-.08],[.44,.2,-.12],[-.46,.04,-.1],...Xi,...Yi),Ac=[{at:4,b:[.15,-.035,.1],look:[.93,.3,-.12],len:2.2,rub:.018},{at:1,a:[.172,.004,.15],b:[.165,-.004,.146],len:7.5},{look:[.1,.98,-.05],len:1.9},{at:0,a:[.155,.06,.115],b:[.155,.06,.115],look:[.55,.62,-.55],len:2,rub:.03},{hip:[-.05,.01,-.02],len:4},{at:4,a:[.085,-.115,.15],look:[.8,.5,-.2],len:1.6,rub:.012},{look:[.62,.42,-.66],len:1.4},{at:0,a:[.2,.05,.015],b:[.2,.05,.015],look:[.8,.45,-.35],len:1.9,rub:.025}],Ec=i=>{let t=Math.max(0,Math.abs(i)-.227);return t<.043?t*t/.23:.008+(t-.043)*.394},Eu=Po.length,Ai=(i,t,e)=>i.map((n,s)=>n+(t[s]-n)*e),Rc=class{constructor(t){q(this,"J",[]);q(this,"rows",Array.from({length:63},()=>new Me));q(this,"bend",Ne());q(this,"balls",Array.from({length:12},()=>new Me(0,-99,0,.01)));q(this,"X",Array.from({length:21},()=>Ne()));q(this,"R",Array.from({length:21},()=>ms()));q(this,"p",[...Po]);q(this,"d",new Array(Eu).fill(0));q(this,"hold",[1,1]);q(this,"yaw",[.55,.05]);q(this,"ff",[.125,-.2]);q(this,"g",1);q(this,"doll",null);q(this,"near",[0,0]);q(this,"grip",[0,0]);q(this,"shape",[{easy:1},{easy:1}]);q(this,"frame",ms());q(this,"at",Ne());q(this,"ay",0);q(this,"bal",0);q(this,"calm",0);q(this,"wait",2.2);q(this,"gt",-1);q(this,"gk",0);q(this,"gn",0);q(this,"hid",0);for(let e=0;e<21;e++)this.J.push(Ne(t[e*3],t[e*3+1],t[e*3+2]));this.ay=this.J[Ie.footL].y}reset(){this.p=[...Au],this.bal=this.calm=0,this.wait=2.2,this.gt=-1,this.d.fill(0),this.hold=[1,1],this.yaw=[.55,.05],this.ff=[.125,-.2],this.g=1,this.doll=null}swap(){this.g=g.g;for(let t of[this.p,this.d]){for(let e=0;e<Eu;e+=3)t[e]=-t[e];for(let[e,n]of[[11,12],[13,14],[15,16]])for(let s=0;s<3;s++){let r=t[e*3+s];t[e*3+s]=t[n*3+s],t[n*3+s]=r}}this.hold.reverse(),this.yaw=[-this.yaw[1],-this.yaw[0]],this.ff=[-this.ff[1],-this.ff[0]]}want(){if(g.mode==="air"){if(!g.popped)return[Ai(Po,Tu,.4),13];let a=g.airT,o=a/Math.max(.2,g.airFor);return a<.075?[zp,30]:[o<.62?Tu:Ai(Tu,Ai(Po,zp,.45),Se(.62,.95,o)),17]}if(g.mode==="grind"){let a=Ai(l2,Su,g.c*.8);if(a[0]-=g.tilt*.5,g.slide){let o=g.th-g.h,c=Math.cos(o),h=Math.sin(o)*g.g,f=h<-.3?[.8,.1]:[c*.6+.1,h];a[24]=f[0],a[25]=f[1],a[30]=f[0],a[31]=f[1]}return[a,12]}if(g.landT<.16)return[Ai(Po,c2,Or(.35+g.landHit)),24];if(g.push>=0){let a=g.push;return[Ai(h2,u2,Se(.22,.5,a)*(1-Se(.62,.85,a))).map((o,c)=>_n(o,Au[c],Se(.66,1,a))),13]}if(g.man){let a=[...f2];return g.man<0&&(a[0]=.13,a[3]=.12,a[9]=.1,a[15]=.14),a[2]+=Math.sin(g.t*3.1)*.012,a[35]+=Math.sin(g.t*4.3)*.1,a[38]+=Math.sin(g.t*3.7+1)*.12,[Ai(a,Su,g.c*.7),11]}let t=g.t,e=Ai(Ai(Au,a2,.4*Se(5,8,g.v)),d2,this.bal),n=g.lean*g.g,s=1-this.bal;e[0]+=Math.sin(t*.61)*.022*s,e[2]+=Math.sin(t*1.7)*.005-Math.abs(Math.sin(t*.61))*.01,e[4]+=Math.sin(t*.47+1)*.03;for(let[a,o]of[[33,0],[36,1.9]])e[a]+=Math.sin(t*1.23+o)*.022,e[a+1]+=Math.sin(t*.97+o)*.018,e[a+2]+=.02*Math.sin(t*1.7+o)*this.bal;if(e[31]+=.16*Math.sin(t*.39)+.1*Math.sin(t*.83+2),e[32]+=.07*Math.sin(t*.53+1),e[35]+=n*.18*this.bal,e[38]+=n*.2*this.bal,e[34]-=n*.1,e[37]-=n*.1,e[1]-=n*.06,this.near[0]=this.near[1]=this.grip[0]=this.grip[1]=0,this.gt>=0){let a=Ac[this.gk],o=Se(0,.42,this.gt)*(1-Se(a.len-.5,a.len,this.gt))*this.calm,c=(a.rub||0)*Math.sin(this.gt*9)*Se(.4,.7,this.gt);for(let[h,f]of[[a.a,33],[a.b,36]])if(h){let u=f===33==this.g>0,l=a.at,d=Ne(h[0]*(u?1:-1),h[1]+c,h[2]).applyQuaternion(this.R[l]).add(this.X[l]).sub(this.X[u?Ie.armL:Ie.armR]).applyQuaternion(this.frame.clone().invert()),v=[-d.z,d.x*this.g,d.y];for(let x=0;x<3;x++)e[f+x]=_n(e[f+x],v[x],o);if(this.gk!==1&&(this.grip[u?0:1]=o),l===4){let x=f===33?45:48,p=[f===33?.45:-.55,-.15,-.85];for(let m=0;m<3;m++)e[x+m]=_n(e[x+m],p[m],Se(0,.3,o));this.near[u?0:1]=o}if(l===1){let x=f===33?45:48,p=[f===33?.75:-.75,-.6,-.25];for(let m=0;m<3;m++)e[x+m]=_n(e[x+m],p[m],Se(0,.4,o))}}if(a.look)for(let h=0;h<3;h++)e[30+h]=_n(e[30+h],a.look[h],o),e[24+h]=_n(e[24+h],a.look[h],o*.45);if(a.hip)for(let h=0;h<3;h++)e[h]+=a.hip[h]*o}return e[2]-=g.brake*.07,e[0]-=g.brake*.1,e[33]+=g.brake*.16,e[35]+=g.brake*.14,[Ai(e,Su,Se(0,.85,g.c)),g.c>.02?14:g.landT<.9?6.5:6+5*this.bal]}idle(t){this.hid=this.gt>=0&&this.gk===1?Se(.55,.95,Se(0,.42,this.gt)*(1-Se(Ac[1].len-.5,Ac[1].len,this.gt))*this.calm):0;let e=g.mode==="ground"&&g.push<0&&g.c<.02&&!g.man&&g.brake<.05&&g.landT>1;this.bal+=(Se(.05,.34,Math.abs(g.lean)+Math.abs(g.steer)*.1+(g.landT<.8?.1:0))-this.bal)*(1-Math.exp(-t*7)),this.calm+=((e&&this.bal<.3?1:0)-this.calm)*(1-Math.exp(-t*(e?4:16))),this.gt>=0?(this.gt+=t,(this.gt>Ac[this.gk].len||this.calm<.05)&&(this.gt=-1,this.wait=1.4+2.8*(this.gn*.618%1))):e&&this.bal<.15&&(this.wait-=t,this.wait<0&&(this.gk=[0,2,1,6,3,4,5,2,7,1,0,4][this.gn++%12],this.gt=0))}hands(){let t=g.mode==="air"?1:0,e=g.mode==="grind"?1:0,n=g.push>=0?1:0,s=Se(.1,.8,g.c),r=Math.max(t,e*.9,g.man?.9:0,s*.75,this.bal*.8);this.shape=[0,1].map(a=>{if(this.doll)return{wide:1};let o=a===0==this.g>0,c=this.grip[a],h=this.hid,f=Math.max(0,1-c-h),u=r*(o?1:.8),l=n*(o?.55:.7)*(1-t);return{grip:c,flat:h,open:f*u*(1-l),fist:f*l,easy:f*(1-u)*(1-l)+.001}})}update(t,e,n){if(this.doll){this.doll.step(t),this.fromDoll(),this.finish();return}this.idle(t);let[s,r]=this.want();for(let E=0;E<Eu;E++){let z=r*r*(s[E]-this.p[E])-2*r*.86*this.d[E];this.d[E]+=z*t,this.p[E]+=this.d[E]*t}this.g!==g.g&&this.swap();let a=this.g,o=g.h+g.yo,c=(E,z,O)=>Ne(z*a,O,-E),h=this.frame.setFromEuler(new Tn(0,-o,-g.lean,"YXZ")),f=this.at.copy(n),u=this.p,l=E=>c(u[E*3],u[E*3+1],u[E*3+2]).applyQuaternion(h),d=l(0).add(f).add(Ne(0,-.027,0)),v=ms(),x=Ne(),p=Ne();e.decompose(x,v,p);let m=g.push,S=g.mode==="air",b=m>=0?Se(.02,.16,m)*(1-Se(.72,.95,m)):0,y=m>=0?Se(0,.15,m)*(1-Se(.78,1,m)):0,P=S&&g.trick!=="",w=Math.max(g.c,g.man>0?1:0,S&&g.popped&&g.airT<.2?1:0),A=g.airT/Math.max(.2,g.airFor),I=ms().setFromEuler(new Tn(0,-o,0)),M=[],_=[],T=[];for(let E of[0,1]){let z=E?g.man<0?-.17:_n(-.205,-.285,w):g.man<0?.275:S&&g.popped?_n(.205,.15,Se(.35,.9,A)):_n(.125,.115,w),O=E?_n(.06,0,w)+b*1.3+g.brake*.8:_n(_n(.55,.42,w),1.38,y),U=1-Math.exp(-t*(S?22:13));this.ff[E]+=((E?z:_n(z,.11,y))-this.ff[E])*U,this.yaw[E]+=(O-this.yaw[E])*(1-Math.exp(-t*16));let X=P?1-Se(0,.16,g.turn)+Se(E?.8:.74,1,g.turn):S?1:E?1-Math.max(b,g.brake):1;this.hold[E]=P||m>=0||g.brake>.01?X:this.hold[E]+(X-this.hold[E])*(1-Math.exp(-t*26));let B=this.hold[E],st=this.ff[E],ct=this.yaw[E],ft=(Ec(st+.045)-Ec(st-.045))/.09,At=c(-ft,0,1).normalize(),Ft=c(Math.sin(ct),Math.cos(ct),0),tt=Ft.clone().addScaledVector(At,-Ft.dot(At)).normalize(),K=c(st,0,.0965+(Ec(st+.045)+Ec(st-.045))/2).addScaledVector(At,this.ay).addScaledVector(tt,-.065).applyMatrix4(e);At.applyQuaternion(v),tt.applyQuaternion(v);let pt,it=zr.clone(),Mt=Ft.applyQuaternion(I);if(S||m<0&&g.brake<=.01)pt=K.clone().addScaledVector(zr,E?.15:.17);else{let Ot=Se(.18,.56,m),Nt=m>=0?.1*(1-Se(.08,.2,m))+.2*Se(.52,.66,m):0;pt=m<0?c(-.2,.13,0):c(_n(.16,-.52,Ot)+.25*Se(.62,.9,m),.125,0),pt.applyQuaternion(I).add(f),pt.y=Xt(pt.x,pt.z)+this.ay+.002+Nt,pt.y>f.y+.32&&(pt.y=f.y+this.ay),m>.5&&it.add(c(.7*Se(.5,.64,m)*(1-Se(.7,.9,m)),0,0).applyQuaternion(I))}M.push(K.lerp(pt,1-B)),_.push(it.lerp(At,B).normalize()),T.push(Mt.lerp(tt,B).normalize())}let L=(E,z)=>a>0?[E,z]:[z,E];a<0&&(M.reverse(),_.reverse(),T.reverse());for(let E=0;E<3;E++)for(let z of[0,1]){let O=Ie[z?"legR":"legL"],U=this.J[O].clone().sub(this.J[0]).applyQuaternion(Gs(zr,Fr,l(1),l(2))).add(d),X=this.J[O].distanceTo(this.J[O+1])+this.J[O+1].distanceTo(this.J[O+2]),B=U.distanceTo(M[z])-X*.985;B>0&&d.add(M[z].clone().sub(U).normalize().multiplyScalar(B))}this.solve(d,[1,3,5,7,9].map(E=>[l(E),l(E+1)]),L(l(11),l(12)),!1,L(l(15),l(16)),M,L(l(13),l(14)),_,T),this.finish()}solve(t,e,n,s,r,a,o,c,h){let{J:f,X:u,R:l}=this;e.forEach(([v,x],p)=>l[p].copy(Gs(zr,Fr,v,x))),u[0].copy(t);let d=v=>u[v].copy(f[v]).sub(f[Mu[v]]).applyQuaternion(l[Mu[v]]).add(u[Mu[v]]);for(let v of[1,2,3,4])d(v);for(let v of[0,1]){let x=v?Ie.clavR:Ie.clavL,p=x+1;d(x),l[x].copy(l[2]).multiply(ms().setFromAxisAngle(Fr,v?.08:-.1)),d(p),this.limb(p,s?n[v].clone():n[v].clone().add(u[p]),r[v],Fr),this.wrist(p,v),d(p+3);{let b=f[p+3].clone().sub(f[p+2]).normalize(),y=Ne(v?-.678:.678,.696,.236),P=_n(.5,.12,this.hid);l[p+3].copy(l[p+2]).multiply(ms().setFromAxisAngle(b.clone().cross(y).normalize(),-P))}let m=v?Ie.legR:Ie.legL;d(m);let S=this.limb(m,a[v],o[v],Ne(0,0,-1));v?this.bend.y=S:this.bend.x=S,l[m+2].copy(Gs(zr,Fr,c[v],h[v]))}}wrist(t,e){let{J:n,X:s,R:r}=this,a=e?-1:1,o=t+1,c=t+2,h=n[c+1].clone().sub(n[c]).normalize(),f=Ne(a*.678,.696,.236),u=s[c].clone().sub(s[o]).normalize(),l=s[c].clone().sub(s[t]).normalize(),d=Se(-.88,-.35,l.y),v=r[2],x=Ne(a*(1-d)+a*.35*d,.95*d,.42*(1-d)).applyQuaternion(v),p=u.clone();this.near[e]>0&&!this.doll&&x.lerp(s[c].clone().sub(s[4]).normalize(),this.near[e]),p.addScaledVector(x,-.1).normalize();let m=Gs(h,f,p,x),S=this.doll?0:this.hid;S>0&&(m=m.slerp(Gs(h,f,Ne(-a*.95,-.2,-.1).applyQuaternion(r[1]),Ne(a*.1,.08,1).applyQuaternion(r[1])),S));let b=r[o].clone().invert().multiply(m),y=n[c].clone().sub(n[o]).normalize(),P=2*Math.atan2(b.x*y.x+b.y*y.y+b.z*y.z,b.w),w=Math.atan2(Math.sin(P),Math.cos(P));r[o].multiply(ms().setFromAxisAngle(y,Or(w,-2.2,2.2)*.5)),r[c].copy(m)}limb(t,e,n,s){let{J:r,X:a,R:o}=this,c=t+1,h=t+2,f=r[c].distanceTo(r[t]),u=r[h].distanceTo(r[c]),l=a[t],d=e.clone().sub(l),v=Or(d.length(),.12,(f+u)*.995);d.normalize();let x=(f*f-u*u+v*v)/(2*v),p=Math.sqrt(Math.max(f*f-x*x,1e-5)),m=n.clone().addScaledVector(d,-n.dot(d));m.lengthSq()<1e-6&&m.set(d.y,-d.x,.01),m.normalize(),a[c].copy(l).addScaledVector(d,x).addScaledVector(m,p),a[h].copy(l).addScaledVector(d,v);let S=a[c].clone().sub(l).normalize(),b=a[h].clone().sub(a[c]).normalize(),y=S.clone().cross(b).normalize(),P=r[c].clone().sub(r[t]).normalize(),w=r[h].clone().sub(r[c]).normalize();return o[t].copy(Gs(P,P.clone().cross(s),S,y)),o[c].copy(Gs(w,w.clone().cross(s),b,y)),Math.acos(Or(S.dot(b),-1,1))*57.3}finish(){let{J:t,X:e,R:n,rows:s,balls:r}=this,a=new re,o=Ne(1,1,1);for(let h=0;h<21;h++){a.compose(e[h],n[h],o);let f=a.elements,u=t[h];for(let l=0;l<3;l++)s[h*3+l].set(f[l],f[4+l],f[8+l],f[12+l]-f[l]*u.x-f[4+l]*u.y-f[8+l]*u.z)}let c=(h,f,u,l=0)=>r[h].set(f.x,f.y+l,f.z,u);c(4,e[Ie.footL],.062,-.04),c(5,e[Ie.footR],.062,-.04),c(6,e[0],.2),c(7,e[2],.2),c(8,e[4],.12,.08),c(9,e[Ie.shinL],.085),c(10,e[Ie.shinR],.085),c(11,e[Ie.handR],.05)}fall(t){this.doll=new Ru(this,t)}fromDoll(){let t=this.doll.p,e=(p,m)=>t[p].clone().sub(t[m]),n=e(1,0).normalize(),s=e(9,12),r=e(3,6),a=s.clone().cross(n).normalize(),o=r.clone().cross(n).normalize(),c=e(2,1).normalize(),h=r.clone().cross(c).normalize(),f=a.clone().add(o).normalize(),u=(p,m,S,b,y)=>t[m].clone().sub(t[p].clone().add(t[S]).multiplyScalar(.5)).addScaledVector(b,y),l=(p,m)=>t[m].clone().sub(t[p]).normalize(),d=l(11,15),v=l(14,16),x=(p,m,S)=>t[p].clone().sub(t[m]).addScaledVector(S,-t[p].clone().sub(t[m]).dot(S)).normalize();this.solve(t[0].clone(),[[n,a],[n,f],[n,o],[c,h],[c,h]],[t[5],t[8]],!0,[u(3,4,5,o,-.03),u(6,7,8,o,-.03)],[t[11],t[14]],[u(9,10,11,a,.05),u(12,13,14,a,.05)],[x(10,11,d),x(13,14,v)],[d,v])}},Ru=class{constructor(t,e){q(this,"p");q(this,"q");q(this,"st",[]);q(this,"r",[.12,.13,.1,.07,.045,.04,.07,.045,.04,.09,.06,.06,.09,.06,.06,.035,.035]);q(this,"hit",0);let n=t.X,s=l=>Fr.clone().applyQuaternion(t.R[l]).multiplyScalar(.13).add(n[l]).add(Ne(0,-.02,0)),r=[0,2,4,Ie.armL,Ie.foreL,Ie.handL,Ie.armR,Ie.foreR,Ie.handR,Ie.legL,Ie.shinL,Ie.footL,Ie.legR,Ie.shinR,Ie.footR];this.p=r.map(l=>n[l].clone()),this.p[2].add(zr.clone().applyQuaternion(t.R[4]).multiplyScalar(.09)),this.p.push(s(Ie.footL),s(Ie.footR));let a=(l,d)=>this.p[l].distanceTo(this.p[d]),o=(...l)=>l.forEach(([d,v])=>this.st.push([d,v,a(d,v),0])),c=(l,d,v)=>this.st.push([l,d,v,1]),h=(l,d,v)=>this.st.push([l,d,v,2]);o([0,1],[0,9],[0,12],[9,12],[1,3],[1,6],[3,6],[1,2],[3,4],[4,5],[6,7],[7,8],[9,10],[10,11],[12,13],[13,14],[11,15],[14,16],[1,9],[1,12],[0,3],[0,6]),c(2,3,.2),c(2,6,.2),c(2,0,.5),c(3,5,.22),c(6,8,.22),c(9,11,.34),c(12,14,.34),c(10,13,.14),c(11,14,.14),c(1,10,.3),c(1,13,.3),c(10,15,.3),c(13,16,.3),c(5,0,.16),c(8,0,.16),h(10,15,.46),h(13,16,.46);let f=this.p[0].y-.5,u=1/120;this.q=this.p.map((l,d)=>{let v=Or((l.y-f)/1.1,-.4,1.1),x=.35+.85*v,p=d===5||d===8?1.25:1;return l.clone().addScaledVector(e,-u*x*p).add(Ne(0,-u*.35*v,0))})}step(t){let{p:e,q:n,r:s}=this,r=ds*t*t;for(let a=0;a<e.length;a++){let o=e[a],c=n[a],h=o.x+(o.x-c.x)*.9985,f=o.y+(o.y-c.y)*.9985-r,u=o.z+(o.z-c.z)*.9985;c.copy(o),o.set(h,f,u)}for(let a=0;a<14;a++){for(let[f,u,l,d]of this.st){let v=e[f],x=e[u],p=x.x-v.x,m=x.y-v.y,S=x.z-v.z,b=Math.hypot(p,m,S)+1e-9;if(d===1&&b>l||d===2&&b<l)continue;let y=f<2?.35:1,P=u<2?.35:1,w=(b-l)/b/(y+P);v.x+=p*w*y,v.y+=m*w*y,v.z+=S*w*y,x.x-=p*w*P,x.y-=m*w*P,x.z-=S*w*P}let o=e[9].clone().sub(e[12]),c=e[1].clone().sub(e[0]),h=o.cross(c).normalize();for(let[f,u,l,d]of[[9,10,11,1],[12,13,14,1],[3,4,5,-1],[6,7,8,-1]]){let v=(e[u].x-(e[f].x+e[l].x)/2)*h.x+(e[u].y-(e[f].y+e[l].y)/2)*h.y+(e[u].z-(e[f].z+e[l].z)/2)*h.z,x=.02-v*d;x>0&&(e[u].addScaledVector(h,x*d*.3),e[f].addScaledVector(h,-x*d*.1),e[l].addScaledVector(h,-x*d*.1))}for(let f=0;f<e.length;f++){let u=e[f],l=n[f],d=Xt(u.x,u.z)+s[f];if(u.y<d){if(d-u.y>.13){u.x=l.x,u.z=l.z;continue}let v=a?0:f<3||f===9||f===12?.03:.045;a===0&&(this.hit=Math.max(this.hit,(l.y-u.y)/t)),u.y=d,l.y<d-.002&&(l.y=d-.002),l.x+=(u.x-l.x)*v,l.z+=(u.z-l.z)*v,l.y>u.y&&(l.y=u.y+(l.y-u.y)*.3)}for(let v of Le){let x=u.x-v.x,p=u.z-v.z,m=Math.hypot(x,p),S=v.r+s[f];m<S&&u.y<v.h&&(u.x=v.x+x/m*S,u.z=v.z+p/m*S)}li(u,s[f])}}}};var Fp=[-1,0,1,2,3,2,5,6,7,8,0,10,11,2,13,14,15,16,0,18,19],p2=[0,1,2,3,4,13,14,15,16,17,18,19,20,5,6,7,8,9,10,11,12],m2=[[[1,1],[2,1],[3,.4],[4,.4],[6,.35],[14,.35],[7,.15],[15,.15],[10,.35],[18,.35]],[[6,1],[7,1.2],[2,.3]],[[14,1],[15,1.2],[2,.3]],[[10,1],[11,1]],[[18,1],[19,1]]],Cc=class{constructor(t,e){q(this,"geo",new se);q(this,"n");q(this,"r");q(this,"np");q(this,"P");q(this,"pose",[]);q(this,"off");q(this,"tw");q(this,"to");q(this,"tri");q(this,"at");q(this,"nr");q(this,"ao");q(this,"buf");q(this,"out");q(this,"part",[]);q(this,"w",Array.from({length:5},()=>new Float32Array(20)));q(this,"d",Array.from({length:5},()=>new Float32Array(20)));q(this,"trail",new N);q(this,"tv",new N);q(this,"last",new N(1e9));q(this,"k");q(this,"fresh",!0);q(this,"take",-1);let[n,s,r,a]=new Uint32Array(t,0,4),o=16;this.n=n,this.r=s,this.np=a,this.k=e?.5:1,this.P=new Float32Array(t,o,n*4),o+=n*16;let c=new Float32Array(t,o,a*84);o+=a*336;let h=new Float32Array(t,o,s*3).map(y=>y*this.k);o+=s*12,this.off=new Int16Array(t,o,a*n*4),o+=a*n*8,this.tw=new Uint16Array(t,o,n),o+=n*2,this.to=new Uint16Array(t,o,s),o+=s*2;let f=new Uint16Array(t,o,r);o+=r*2,o+=(4-o%4)%4;let u=new Uint8Array(t,o,n*4),l=new Uint8Array(t,o+n*4,n*4),d=new Uint8Array(t,o+n*8,s);for(let y=0;y<a;y++)this.pose.push(c.slice(y*84,y*84+84));for(let y=0;y<a;y++){let P=this.pose[y],w=new Float32Array(84);for(let A=0;A<21;A++){let I=p2[A]*4;w[A*4]=P[I],w[A*4+1]=-P[I+1],w[A*4+2]=-P[I+2],w[A*4+3]=P[I+3]}this.pose.push(w)}this.tri=new Uint32Array(r);for(let y=0;y<r;y++)this.tri[y]=this.to[f[y]];this.at=new Float32Array(n*3),this.nr=new Float32Array(n*3),this.ao=new Float32Array(n);let v=y=>y>=6&&y<=9?1:y>=14&&y<=17?2:y>=10&&y<=12?3:y>=18?4:0,x=[[],[],[],[],[]];for(let y=0;y<n;y++){let P=[0,0,0,0,0];for(let A=0;A<4;A++)P[v(u[y*4+A])]+=l[y*4+A]/255;let w=0;for(let A=0;A<5;A++)P[A]<.02?P[A]=0:w+=P[A];for(let A=0;A<5;A++)P[A]&&x[A].push([y,P[A]/w])}this.part=x.map(y=>({v:Uint16Array.from(y,P=>P[0]),w:Float32Array.from(y,P=>P[1])})),this.out=new Float32Array(s*8),this.buf=new Dn(this.out,8),this.buf.setUsage(Xn);let p=this.geo,m=(y,P,w)=>p.setAttribute(y,new An(this.buf,P,w));m("position",3,0),m("normal",3,3),m("vc",2,6);let S=new Float32Array(s*4),b=new Float32Array(s*4);for(let y=0;y<s;y++){let P=this.to[y];for(let w=0;w<4;w++)S[y*4+w]=u[P*4+w],b[y*4+w]=l[P*4+w]/255;this.out[y*8+6]=d[y]/20/(e?12.75:1)}p.setAttribute("bi",new kt(S,4)),p.setAttribute("wt",new kt(b,4)),p.setAttribute("rp",new kt(h,3)),p.setIndex(new kt(new Uint16Array(f),1))}update(t,e,n=0){n!==this.take&&(this.take=n,this.fresh=!0);let{n:s,np:r,P:a,off:o,tw:c,at:h,nr:f,ao:u,tri:l,to:d,out:v,k:x}=this,p=t.R,m=new we,S=[];for(let w=0;w<21;w++)Fp[w]>=0?m.copy(p[Fp[w]]).invert().multiply(p[w]):m.copy(p[w]),S.push([m.x,m.y,m.z,m.w]);let b=t.X[2],y=b.distanceTo(this.last)>1.5||this.fresh;this.fresh=!1,this.last.copy(b),e=Math.min(e,.05);for(let w=0;w<5;w++){let A=new Float32Array(r*2),I=0,M=0;for(let L=0;L<r*2;L++){let E=0,z=this.pose[L];for(let[O,U]of m2[w]){let X=S[O],B=Math.min(1,Math.abs(X[0]*z[O*4]+X[1]*z[O*4+1]+X[2]*z[O*4+2]+X[3]*z[O*4+3])),st=2*Math.acos(B);E+=U*st*st}A[L]=1/((E+.03)*(E+.03)),M=Math.max(M,A[L])}for(let L=0;L<r*2;L++)A[L]=Math.max(0,A[L]-M*.04),I+=A[L];let _=this.w[w],T=this.d[w];for(let L=0;L<r*2;L++){let E=A[L]/I;if(y)_[L]=E,T[L]=0;else for(let z=0;z<2;z++)T[L]+=((E-_[L])*210-T[L]*17)*e/2,_[L]+=T[L]*e/2}}if(y)this.trail.copy(b),this.tv.set(0,0,0);else for(let w=0;w<3;w++){let A=e/3;this.tv.addScaledVector(b.clone().sub(this.trail),420*A).multiplyScalar(Math.exp(-A*19)),this.trail.addScaledVector(this.tv,A)}let P=this.trail.clone().sub(b).clampLength(0,.03).applyQuaternion(m.copy(p[1]).invert());for(let w=0;w<s;w++){let A=a[w*4+3]*.8;h[w*3]=a[w*4]+P.x*A,h[w*3+1]=a[w*4+1]+P.y*A,h[w*3+2]=a[w*4+2]+P.z*A,u[w]=0}f.fill(0);for(let w=0;w<5;w++){let{v:A,w:I}=this.part[w],M=this.w[w];for(let _=0;_<r*2;_++){let T=M[_];if(Math.abs(T)<.004)continue;let L=_>=r,E=_%r*s*4,z=T*.5/32767,O=L?-z:z,U=T/32767;for(let X=0,B=A.length;X<B;X++){let st=A[X],ct=I[X],ft=E+(L?c[st]:st)*4,At=st*3;h[At]+=o[ft]*O*ct,h[At+1]+=o[ft+1]*z*ct,h[At+2]+=o[ft+2]*z*ct,u[st]+=o[ft+3]*U*ct}}}for(let w=0,A=l.length;w<A;w+=3){let I=l[w]*3,M=l[w+1]*3,_=l[w+2]*3,T=h[M]-h[I],L=h[M+1]-h[I+1],E=h[M+2]-h[I+2],z=h[_]-h[I],O=h[_+1]-h[I+1],U=h[_+2]-h[I+2],X=L*U-E*O,B=E*z-T*U,st=T*O-L*z;f[I]+=X,f[I+1]+=B,f[I+2]+=st,f[M]+=X,f[M+1]+=B,f[M+2]+=st,f[_]+=X,f[_+1]+=B,f[_+2]+=st}for(let w=0;w<s;w++){let A=w*3,I=1/(Math.sqrt(f[A]*f[A]+f[A+1]*f[A+1]+f[A+2]*f[A+2])||1);f[A]*=I,f[A+1]*=I,f[A+2]*=I}for(let w=0,A=this.r;w<A;w++){let I=d[w]*3,M=w*8;v[M]=h[I]*x,v[M+1]=h[I+1]*x,v[M+2]=h[I+2]*x,v[M+3]=f[I],v[M+4]=f[I+1],v[M+5]=f[I+2],v[M+7]=u[d[w]]}this.buf.needsUpdate=!0}};var g2={easy:[2,6,10,14,2,16,30,15,-1,24,36,18,-1,30,40,20,-3,33,40,20],open:[10,-4,2,4,8,3,14,7,1,5,17,9,-5,9,20,10,-13,7,17,9],wide:[18,-8,-2,-4,13,-10,8,3,3,-8,8,4,-8,-7,9,5,-20,-10,8,4],fist:[-6,18,24,26,1,52,66,32,0,58,72,36,0,62,74,36,0,64,70,34],flat:[-4,6,6,8,0,6,10,5,0,7,11,6,0,8,12,6,1,8,12,6],grip:[-8,16,14,26,0,46,46,20,0,50,50,24,0,54,56,28,0,56,58,28]},Pc=class{constructor(t,e){q(this,"geo",new se);q(this,"n");q(this,"left");q(this,"m");q(this,"rig");q(this,"P");q(this,"ix");q(this,"wl");q(this,"b");q(this,"out");q(this,"buf");q(this,"nr");q(this,"a",[new Float32Array(20),new Float32Array(20)]);q(this,"d",[new Float32Array(20),new Float32Array(20)]);q(this,"k");q(this,"first",!0);q(this,"t",0);q(this,"take",-1);let[n,s,r,a]=new Uint32Array(t,0,4),o=16;this.n=n,this.left=s,this.m=a,this.k=e?.5:1,this.rig=new Float32Array(t,o,180),o+=720,this.P=new Float32Array(t,o,n*12),o+=n*48,this.ix=new Uint16Array(t,o,r),o+=r*2,this.wl=new Uint16Array(t,o,n),o+=n*2,this.b=new Uint8Array(t,o,n*4),this.nr=new Float32Array(a*3),this.out=new Float32Array(n*8),this.buf=new Dn(this.out,8),this.buf.setUsage(Xn);let c=(l,d,v)=>this.geo.setAttribute(l,new An(this.buf,d,v));c("position",3,0),c("normal",3,3),c("vc",2,6);let h=new Float32Array(n*4),f=new Float32Array(n*4),u=new Float32Array(n*3);for(let l=0;l<n;l++){let d=l*12,v=Math.min(1,this.P[d+6]),x=l<s?8:16;h[l*4]=x,h[l*4+1]=x-1,f[l*4]=1-v,f[l*4+1]=v;for(let p=0;p<3;p++)u[l*3+p]=this.P[d+3+p]*this.k;this.out[l*8+6]=2/(e?12.75:1),this.out[l*8+7]=this.P[d+7]}this.geo.setAttribute("bi",new kt(h,4)),this.geo.setAttribute("wt",new kt(f,4)),this.geo.setAttribute("rp",new kt(u,3)),this.geo.setIndex(new kt(new Uint16Array(this.ix),1))}update(t,e,n=0){n!==this.take&&(this.take=n,this.first=!0),e=Math.min(e,.05),this.t+=e;let{n:s,left:r,P:a,b:o,wl:c,nr:h,out:f,ix:u,k:l,rig:d}=this,v=[0,1].map(()=>Array.from({length:16},()=>new re)),x=new N,p=new we,m=new we,S=new N,b=new N(1,1,1);for(let y=0;y<2;y++){let P=this.a[y],w=this.d[y],A=t[y];for(let _=0;_<20;_++){let T=0,L=0;for(let z in A)T+=g2[z][_]*A[z],L+=A[z];T/=L||1;let E=_>>2;if(_%4&&(T+=Math.sin(this.t*(.7+E*.13)+E*1.9+y*2.4)*2.2+(y?1.5:-1.5)*(E-2)),this.first)P[_]=T,w[_]=0;else{let z=150-E*14;w[_]+=((T-P[_])*z-w[_]*19)*e,P[_]+=w[_]*e}}let I=y*90,M=y?-1:1;for(let _=0;_<5;_++)for(let T=0;T<3;T++){let L=I+(_*3+T)*3;S.fromArray(d,L),x.fromArray(d,L+45),p.setFromAxisAngle(x,-P[_*4+1+T]*Math.PI/180),T||(x.set(.678*M,.696,.236).normalize(),p.premultiply(m.setFromAxisAngle(x,-M*P[_*4]*Math.PI/180)));let E=v[y][1+_*3+T];E.compose(S,p,b),E.multiply(new re().makeTranslation(-S.x,-S.y,-S.z)),T&&E.premultiply(v[y][_*3+T])}}this.first=!1;for(let y=0;y<s;y++){let P=y*12,w=a[P],A=a[P+1],I=a[P+2],M=v[y<r?0:1],_=0,T=0,L=0;for(let z=0;z<4;z++){let O=a[P+8+z];if(O<.002)continue;let U=M[o[y*4+z]].elements;_+=O*(U[0]*w+U[4]*A+U[8]*I+U[12]),T+=O*(U[1]*w+U[5]*A+U[9]*I+U[13]),L+=O*(U[2]*w+U[6]*A+U[10]*I+U[14])}let E=y*8;f[E]=_*l,f[E+1]=T*l,f[E+2]=L*l}h.fill(0);for(let y=0;y<u.length;y+=3){let P=u[y]*8,w=u[y+1]*8,A=u[y+2]*8,I=f[w]-f[P],M=f[w+1]-f[P+1],_=f[w+2]-f[P+2],T=f[A]-f[P],L=f[A+1]-f[P+1],E=f[A+2]-f[P+2],z=M*E-_*L,O=_*T-I*E,U=I*L-M*T;for(let X=0;X<3;X++){let B=c[u[y+X]]*3;h[B]+=z,h[B+1]+=O,h[B+2]+=U}}for(let y=0;y<s;y++){let P=c[y]*3,w=y*8,A=1/(Math.hypot(h[P],h[P+1],h[P+2])||1);f[w+3]=h[P]*A,f[w+4]=h[P+1]*A,f[w+5]=h[P+2]*A}this.buf.needsUpdate=!0}};var q_=new N(0,1.5624212,.0461175),Ic=class{constructor(t,e){q(this,"geo",new se);q(this,"X");q(this,"C");q(this,"k");q(this,"mv");q(this,"s");q(this,"out");q(this,"buf");q(this,"t",0);q(this,"next",1.5);q(this,"blink",9);q(this,"look",[0,0]);q(this,"goal",[0,0]);q(this,"hold",0);q(this,"take",-1);q(this,"o",new N);q(this,"v",new N);q(this,"last",new N);q(this,"vel",new N);q(this,"shut",0);q(this,"still",!1);let[n,s,r,a]=new Uint32Array(t,0,4);this.k=a,this.mv=r,this.s=e?.5:1,this.C=new Float32Array(t,16,8);let o=new Float32Array(t,48,a*2),c=new Uint16Array(t,48+a*8,n*a),h=new Uint16Array(t,48+a*8+n*a*2,s),f=this.s,u=this.X=new Float32Array(n*a);for(let p=0;p<n*a;p++)u[p]=o[p%a*2]+c[p]*o[p%a*2+1];for(let p=0;p<n;p++)for(let m of[17,19,20,21,22])u[p*a+m]=Math.round(u[p*a+m]);this.out=new Float32Array(n*8),this.buf=new Dn(this.out,8),this.buf.setUsage(Xn);let l=(p,m,S)=>this.geo.setAttribute(p,new An(this.buf,m,S));l("position",3,0),l("normal",3,3),l("vc",2,6);let d=new Float32Array(n*4),v=new Float32Array(n*4),x=new Float32Array(n*3);for(let p=0;p<n;p++){let m=p*a,S=p*8;for(let b=0;b<3;b++)this.out[S+b]=u[m+b]*f,this.out[S+3+b]=u[m+3+b],x[p*3+b]=u[m+6+b]*f;this.out[S+6]=u[m+9]/(e?12.75:1),this.out[S+7]=u[m+10];for(let b=0;b<4;b++)d[p*4+b]=u[m+19+b],v[p*4+b]=u[m+23+b]}this.geo.setAttribute("bi",new kt(d,4)),this.geo.setAttribute("wt",new kt(v,4)),this.geo.setAttribute("rp",new kt(x,3)),this.geo.setIndex(new kt(h.slice(),1))}update(t,e,n,s,r,a=0){r=Math.min(r,.05),this.t+=r;let o=e.clone().invert(),c=a!==this.take;if(c&&(this.take=a,this.last.copy(t),this.vel.set(0,0,0),this.v.set(0,0,0),this.o.set(0,0,0)),this.hold-=r,this.hold<0){let _=n.clone().sub(t).applyQuaternion(o),T=Math.atan2(_.x,_.z),L=Math.atan2(_.y,Math.hypot(_.x,_.z));Math.random()<.38&&Math.abs(T)<.55&&Math.abs(L)<.35?(this.goal=[T,L],this.hold=.7+Math.random()*1.5):(this.goal=[(Math.random()-.5)*.46,(Math.random()-.62)*.2],this.hold=.35+Math.random()*1.7),Math.random()<.25&&(this.next=Math.min(this.next,.05))}this.still&&(this.goal=[0,0]);let h=1-Math.exp(-r*38);for(let _=0;_<2;_++)this.look[_]+=(this.goal[_]-this.look[_])*h;this.next-=r,this.next<0&&(this.blink=0,this.next=Math.random()<.15?.28:1.8+Math.random()*3.6),this.blink+=r;let f=this.blink,u=this.still?0:f<.07?f/.07:f<.1?1:Math.max(0,1-(f-.1)/.14);this.shut+=((s?.8:0)-this.shut)*(1-Math.exp(-r*(s?22:5)));let l=Math.min(1,Math.max(u,this.shut,.06-this.look[1]*.55,0));if(r>1e-4){let _=t.clone().sub(this.last).divideScalar(r),T=_.clone().sub(this.vel).clampLength(0,3);c||this.v.addScaledVector(T,-.35),this.vel.copy(_),this.last.copy(t)}this.v.addScaledVector(this.o,-150*r).multiplyScalar(Math.exp(-7*r)),this.o.addScaledVector(this.v,r).clampLength(0,.035);let d=this.o.clone().applyQuaternion(o),v=new N(0,-1,0).applyQuaternion(o);d.x+=v.x*.07+Math.sin(this.t*2.1)*.002,d.z+=v.z*.07+Math.sin(this.t*1.7+1)*.002,d.z=Math.max(d.z,-.006),d.clampLength(0,.06);let{X:x,C:p,out:m,k:S,s:b,mv:y}=this,P=p[6],w=Math.cos(this.look[0]),A=Math.sin(this.look[0]),I=Math.cos(this.look[1]),M=Math.sin(this.look[1]);for(let _=0;_<y;_++){let T=_*S,L=_*8,E=x[T+17],z=x[T],O=x[T+1],U=x[T+2],X=x[T+3],B=x[T+4],st=x[T+5];if(E<3){let ct=(E-1)*3,ft=z-p[ct],At=O-p[ct+1],Ft=U-p[ct+2],tt=Math.hypot(ft,At,Ft),K=ft+x[T+11],pt=At+x[T+12],it=Ft+x[T+13],Mt=Math.hypot(K,pt,it),Ot=ft+(K-ft)*l,Nt=At+(pt-At)*l,ue=Ft+(it-Ft)*l,Zt=Math.max(tt+(Mt-tt)*l,P*1.02)/(Math.hypot(Ot,Nt,ue)||1);z=p[ct]+Ot*Zt,O=p[ct+1]+Nt*Zt,U=p[ct+2]+ue*Zt,X+=(x[T+14]-X)*l,B+=(x[T+15]-B)*l,st+=(x[T+16]-st)*l}else if(E<5){let ct=(E-3)*3,ft=z-p[ct],At=O-p[ct+1],Ft=U-p[ct+2],tt=At*I+Ft*M,K=Ft*I-At*M,pt=B*I+st*M,it=st*I-B*M;z=p[ct]+ft*w+K*A,O=p[ct+1]+tt,U=p[ct+2]+K*w-ft*A;let Mt=X*w+it*A;st=it*w-X*A,X=Mt,B=pt}else{let ct=x[T+18];z+=d.x*ct,O+=d.y*ct*.3,U+=d.z*ct}m[L]=z*b,m[L+1]=O*b,m[L+2]=U*b,m[L+3]=X,m[L+4]=B,m[L+5]=st}this.buf.needsUpdate=!0}};var rn=N,$n=.055,Kn=.065,Fn=.13,kr=1.6,v2=9.81,x2=.55,y2=[[-$n,-Kn,-Fn],[$n,-Kn,-Fn],[-$n,Kn,-Fn],[$n,Kn,-Fn],[-$n,-Kn,Fn],[$n,-Kn,Fn],[-$n,Kn,Fn],[$n,Kn,Fn],[0,.165,-.075],[0,.165,.075]].map(i=>new rn(i[0],i[1],i[2])),_2=new rn(3/(kr*(Kn*Kn+Fn*Fn)),3/(kr*($n*$n+Fn*Fn)),3/(kr*($n*$n+Kn*Kn))).multiplyScalar(.8),bn=new rn,Cu=new rn,Br=new rn,Hs=new rn,Lc=new rn,Op=new we,b2=new we,Pu=new rn(0,0,-Fn-.005),gs=class{constructor(){q(this,"p",new rn);q(this,"v",new rn);q(this,"q",new we);q(this,"w",new rn);q(this,"hits",0);q(this,"knock",0);q(this,"still",0);q(this,"soft",1)}copy(t){return this.p.copy(t.p),this.v.copy(t.v),this.q.copy(t.q),this.w.copy(t.w),this.hits=0,this.knock=0,this.still=0,this.soft=t.soft,this}inv(t){return t.applyQuaternion(Op).multiply(_2).applyQuaternion(this.q)}push(t,e,n){Cu.copy(this.w).cross(bn).add(this.v);let s=Cu.dot(t);if(s>=0)return 0;Br.copy(bn).cross(t);let r=1/kr+this.inv(Br).cross(bn).dot(t),a=-(1+(s<-.7?e:0))*s/r;Lc.copy(t).multiplyScalar(a),Hs.copy(Cu).addScaledVector(t,-s);let o=Hs.length();if(o>1e-4){Hs.divideScalar(o),Br.copy(bn).cross(Hs);let c=1/kr+this.inv(Br).cross(bn).dot(Hs);Lc.addScaledVector(Hs,-Math.min(n*a,o/c))}return this.v.addScaledVector(Lc,1/kr),Br.copy(bn).cross(Lc),this.w.add(this.inv(Br)),-s}step(t,e){let s=t/4;for(let r=0;r<4;r++){this.v.y-=v2*s,this.p.addScaledVector(this.v,s);let a=this.w.length();a>1e-4&&this.q.premultiply(b2.setFromAxisAngle(Hs.copy(this.w).divideScalar(a),a*s)).normalize(),Op.copy(this.q).invert();let o=0,c=0;for(let u of y2){bn.copy(u).applyQuaternion(this.q);let l=this.p.x+bn.x,d=this.p.y+bn.y,v=this.p.z+bn.z,x=Xt(l,v)-d;if(x<=0)continue;if(x>.14){this.p.x-=this.v.x*s*2,this.p.z-=this.v.z*s*2,this.v.x*=-.3,this.v.z*=-.3;break}c++,o=Math.max(o,x);let p=this.push(M2,.34*this.soft,x2);p>.7&&(this.hits++,this.knock=Math.max(this.knock,p))}if(o&&(this.p.y+=Math.max(0,o-.001)*.5),c>(this.soft<1?0:2)){let u=Math.exp(-s*(this.soft<1?3:5));this.w.multiplyScalar(u),this.v.multiplyScalar(u)}if(e)for(let u of e){bn.copy(u).sub(this.p);let l=bn.length();if(l>.23||l<.001)continue;let d=Bp.copy(bn).divideScalar(-l);bn.setLength(Math.min(l,.09)),this.push(d,.1,.3),this.p.addScaledVector(d,(.23-l)*.3)}for(let u of Le){let l=this.p.x-u.x,d=this.p.z-u.z;if(Math.abs(d)>2)continue;let v=Math.hypot(l,d),x=u.r+.1;v<x&&this.p.y<u.h&&(bn.set(-l/v*.09,0,-d/v*.09),this.push(Bp.set(l/v,0,d/v),.35,.3),this.p.x=u.x+l/v*x,this.p.z=u.z+d/v*x)}let h=this.p.x,f=this.p.z;li(this.p,.16),this.p.x!==h&&(this.v.x*=-.3),this.p.z!==f&&(this.v.z*=-.3)}this.still=this.v.lengthSq()+this.w.lengthSq()*.01<.004?this.still+t:0}lens(t){return t.copy(Pu).applyQuaternion(this.q).add(this.p)}},M2=new rn(0,1,0),Bp=new rn,Iu=(i,t,e,n,s,r)=>{let a=new gs().copy(i),o=-1e9;t(a,0);let c=new rn,h=new rn,f=new rn,u=new rn,l=new gs;for(let d=0;d<e;d++){l.copy(i),t(l,d);let v=l.w.clone(),x=l.v.clone();for(let m=0;m<s*60;m++)l.step(1/60);c.set(0,0,-1).applyQuaternion(l.q),h.set(0,1,0).applyQuaternion(l.q),l.lens(u),f.copy(n).sub(u).normalize();let p=c.dot(f)*2-Math.max(0,-c.y-.22)*5-Math.max(0,c.y-.5)*2.5+(Math.abs(h.y)<.8?r:0)-(u.y-Xt(u.x,u.z)<.03?3:0)-d*.01;p>o&&(o=p,a=new gs().copy(i),a.v.copy(x),a.w.copy(v))}return a.score=o,a};function kp({set:i,live:t,body:e,rig:n,boardG:s,deckG:r,wheels:a,cam:o,dome:c,things:h,bits:f,snow:u}){let l={p:new N,v:new N,a:new N,h:0,roll:0,kick:0,low:0},d=[],v=new N,x={p:new N,v:new N,w:new N,q:new we,down:0},p={follow:{o:[-.61,.245,1.07],l:[.1,.62,-.14],r:-.05,dip:.05},side:{o:[1.15,.225,-.355],l:[0,.65,.02],r:.07,dip:.05},front:{o:[.605,.225,-1.13],l:[.04,.67,.06],r:.05,dip:.05},wide:{o:[-.95,.34,1.75],l:[.35,.62,-.5],r:-.03},gpo:{o:[-17,1.6,-.4],l:[7,5.6,-.4],r:0},corner:{o:[-1.2,1.5,3.2],l:[2.2,2.2,-3],r:0},lane:{o:[-1.6,1.4,1],l:[3,1.9,-1.4],r:0},face:{o:[.38,1.1,-.62],l:[.1,1.36,-.14],r:0},sun:{o:[-1,.5,1],l:[1.5,.75,-1],r:0},near:{o:[-1.5,.95,-1],l:[.9,.1,-3.6],r:0},prop:{o:[-.7,.62,1],l:[1.3,.3,-2.6],r:0},house:{o:[-1.6,1.3,1.5],l:[6,4,-4.5],r:0},over:{o:[-6,1.7,3],l:[-14,3.2,-8],r:0},side2:{o:[-2.5,1.6,1],l:[9,.6,-5],r:0},gest:{o:[.62,1.22,-.34],l:[0,1.22,0],r:0},feet:{o:[.55,.62,-.05],l:[0,.1,-.02],r:0},ground:{o:[-.42,.16,.62],l:[.1,.12,-.6],r:-.04}},m=F=>new N(F[0],F[1],F[2]),S=F=>Math.sin(F*1.7)*.5+Math.sin(F*3.1+1.3)*.3+Math.sin(F*7.3+.4)*.2,b=new N(0,1,0),y=(F,k)=>m(F).applyAxisAngle(b,-k),P=(F,k,et)=>{let j=Math.min(1,Math.max(0,(et-F)/(k-F)));return j*j*(3-2*j)},w=0,A=-1,I=0,M=!1,_=0,T=0,L=new Ke,E=new Ke,z=new Ke;L.add(E),E.add(z),E.position.y=-.075;let O={on:!1,kind:"",t:0,n:0,wait:32,hit:0,box:new gs,turn:0},U={t:9,s:1,want:0,post:null},X={t:9,s:1},B={on:!1,t:0,v:new N,side:1},st=()=>{let F=Math.sin(g.th),k=-Math.cos(g.th);if(Mi(g.x+F*13,g.z+k*13))return!1;for(let et=1;et<14;et+=.35){let j=g.x+F*et,ot=g.z+k*et;if(Math.abs(Xt(j,ot)-g.y)>.05||Le.some(Et=>Math.hypot(j-Et.x,ot-Et.z)<Et.r+.4))return!1}return!0},ct=(F,k)=>{O.on=!0,O.kind=F,O.t=O.hit=0,O.n++,O.box=k,X.t=9,U.t=9,U.want=0,sn.push("trip")},ft=()=>{let F=new gs;return F.q.copy(o.quaternion),F.p.copy(l.p).sub(Pu.clone().applyQuaternion(F.q)),F},At=()=>{if(O.on)return;let F=new N(Math.sin(l.h),0,-Math.cos(l.h)),k=new N(-F.z,0,F.x),et=n.position.clone().addScaledVector(v,2.4);et.y+=.6,ct("slip",Iu(ft(),(j,ot)=>{let Et=ot%2?-1:1,at=ot/24;j.v.copy(l.v).multiplyScalar(.75).addScaledVector(k,Et*(.15+.3*at)),j.v.y=2+.7*(ot*7%5)/5,j.w.copy(k).multiplyScalar(-(5.5+5*(ot*5%7)/7)).addScaledVector(F,Et*(1.2+3.5*(ot*3%4)/4)).addScaledVector(b,Et*.8)},24,et,2.2,.7))},Ft=()=>{if(O.on)return;let F=n.position.clone(),k=F.clone().sub(l.p).setY(0),et=Math.max(.3,k.length()),j=k.divideScalar(et),ot=new N(-j.z,0,j.x),Et=F.clone();Et.y=Xt(Et.x,Et.z)+.2,ct("over",Iu(ft(),(at,dt)=>{let Rt=dt%2?-1:1,yt=.6+.03*(dt%5),wt=et+.75+.12*(dt%4);at.v.copy(j).multiplyScalar(wt/yt).addScaledVector(ot,Rt*.12),at.v.y=tt*yt/2+(.1-l.p.y+Xt(F.x,F.z))/yt,at.soft=.35,at.w.copy(ot).multiplyScalar(-(.9+.42*(dt*5%6))).addScaledVector(j,Rt*.55*(dt%4)).addScaledVector(b,Rt*.5*(dt%3))},24,Et,1.9,.5))},tt=9.81,K=F=>{let k=O,et=k.box,j=et.hits;k.t+=F,et.knock=0,k.kind==="slip"&&k.t>2.9&&!e.doll?(et.p.y+=F*(k.t-2.9)*4,et.v.y=0,et.w.set(1.4,.5,.3),et.q.premultiply(new we().setFromAxisAngle(new N(1,.3,0).normalize(),F*(k.t-2.9)*5)).normalize()):et.step(F,k.kind==="over"&&k.t>.1?e.X:void 0),(et.knock>.8&&et.hits>j&&k.t-k.last>.05||et.hits&&!k.hit)&&(l.kick=Math.min(1,et.knock*.3),sn.push("clack"),k.last=k.t),k.hit=et.hits,et.lens(l.p),l.p.y=Math.max(l.p.y,Xt(l.p.x,l.p.z)+.06),l.v.copy(et.v),l.kick*=Math.exp(-F*7),k.t>3.2&&!e.doll&&g.mode==="ground"&&g.push<0&&(fe(),t.have=!1)},pt=()=>{X.t=0,X.s*=-1,sn.push("thumb")},it=()=>{let F=Math.sin(l.h),k=-Math.cos(l.h),et=Le.filter(j=>j.h>.9).map(j=>{let ot=j.x-l.p.x,Et=j.z-l.p.z;return{p:j,a:ot*F+Et*k,b:Math.abs(-ot*k+Et*F)}}).filter(j=>j.a>2.2&&j.a<6&&j.b<j.p.r+1.3&&((j.p.x-n.position.x)*-k+(j.p.z-n.position.z)*F)*-Math.sign(mt.k)<-.25-j.p.r).sort((j,ot)=>j.a-ot.a)[0];return!et||V()?!1:(U.want=2.2,U.post=et.p,!0)},Mt=()=>{if(O.on||B.on)return;let F=new N(Math.sin(l.h),0,-Math.cos(l.h)),k=Math.max(3.2,Math.min(5,Math.hypot(l.v.x,l.v.z))),et=l.p.x-n.position.x,j=l.p.z-n.position.z;B.on=!0,B.t=0,B.v.copy(F).multiplyScalar(k),B.side=Math.sign(et*-F.z+j*F.x)||-1,sn.push("skid")},Ot=["thumb","slip","pole"],Nt=F=>F==="thumb"?(pt(),!0):F==="pole"?it():(At(),!0),ue=()=>{if(!O.on){if(g.mode==="slam"){(O.alt=!O.alt)?Mt():Ft();return}for(let F=0;F<3;F++)if(Nt(Ot[O.turn++%3]))return}},Zt=F=>{X.t+=F,U.t+=F,U.want-=F;let k=g.mode==="slam";if(k&&!M&&I++,M=k,!i.trip||O.on)return;if(k){let j=I%9;g.slamT<.5&&!B.on&&((j===2||j===7)&&g.slamT>.08?Mt():j===5&&g.slamT>.42&&Ft());return}if(g.v>2.4&&g.mode==="ground"&&(O.wait-=F),O.wait>0||g.v<3||g.mode!=="ground"||g.c||g.push>=0||g.man||Math.abs(g.lean)>.06)return;let et=Ot[O.turn%3];et==="slip"&&!st()||(Nt(et)?(O.turn++,O.wait=30+O.turn*37%35):O.wait<-25&&O.turn++)},mt={k:-1,to:-1,from:-1,t:1,hold:3.5,n:0,fix:void 0,acc:0,th:0,want:0,wt:0},V=()=>mt.t<1,Ve=(F,k=mt.k)=>{if(!(F.o[2]>0)||Math.abs(F.o[0])>F.o[2])return F;let et=Math.atan2(-F.o[0],F.o[2]),j=Math.hypot(F.o[0],F.o[2])*(1+.13*(1-k*k));return{o:[Math.sin(et*k)*j,F.o[1],Math.cos(et*k)*j],l:[-F.l[0]*k,F.l[1],F.l[2]],r:-F.r*k,dip:F.dip}},jt=(F,k)=>{let et=Ve(p.follow,F),j=y(et.o,g.th),ot=n.position.x+v.x*k+j.x,Et=n.position.z+v.z*k+j.z;return!Mi(ot,Et)&&Math.abs(ot)<36&&ot<8.6&&Math.abs(Xt(ot,Et)-Xt(n.position.x+v.x*k,n.position.z+v.z*k))<.3&&!Le.some(at=>at.h>.3&&Math.hypot(ot-at.x,Et-at.z)<at.r+.3)},ee=(F,k=!1)=>{if(F===mt.to||V())return!1;if(!k){for(let et=0;et<=10;et++)if(!jt(mt.k+(F-mt.k)*et/10,et*.16))return!1;for(let et=1.6;et<3.4;et+=.15)if(!jt(F,et))return!1}return mt.from=mt.k,mt.to=F,mt.t=0,mt.n++,mt.hold=2.2,mt.want=0,!0},Bt=F=>{let k=g.th-mt.th;if(k=Math.atan2(Math.sin(k),Math.cos(k)),mt.th=g.th,Math.abs(k)>.3?mt.acc=mt.want=0:g.mode==="ground"&&(mt.acc=mt.acc*Math.exp(-F/1.3)+k),mt.wt-=F,mt.wt<0&&(mt.want=0),Math.abs(mt.acc)>.24&&(mt.want=mt.acc>0?-1:1,mt.wt=2.5),mt.fix!==void 0){mt.k=mt.to=mt.fix?1:-1,mt.t=1;return}if(V()){mt.t=Math.min(1,mt.t+F/1.45*(g.mode==="ground"&&!g.c?1:.35)),mt.k=mt.from+(mt.to-mt.from)*mt.t*mt.t*mt.t*(mt.t*(mt.t*6-15)+10);return}if(i.sides&&(mt.hold-=F,!(g.mode!=="ground"||g.c||g.man||g.v<1.2||O.on||B.on||U.want>0||U.t<2||X.t<2||l.kick>.1))){if(mt.want&&mt.want!==mt.to&&mt.hold<0){ee(mt.want);return}!mt.want&&mt.hold<0&&!jt(mt.to,.5)&&!jt(mt.to,.9)&&ee(-mt.to)}},fe=()=>{O.on=!1,V()&&(mt.k=mt.to,mt.t=1),O.last=-1,B.on=!1,U.want=0,U.t=9,d.length=0;let F=Ve(p[i.shot]||p.follow);e.reset(),R(0),v.set(Math.sin(g.th)*g.v,0,-Math.cos(g.th)*g.v);for(let k=0;k<50;k++)R(1/120);l.h=g.h,l.p.copy(n.position).add(y(F.o,l.h)),li(l.p,.3),l.v.copy(v),l.a.copy(n.position).add(y(F.l,l.h)),l.kick=l.low=0,A=g.take},zt=()=>{Mo(),fe()},D=()=>{g.mode==="slam"?(du(),fe()):zt()},R=F=>{if(g.mode==="slam"){if(!e.doll){let k=new N(Math.sin(g.th),0,-Math.cos(g.th));e.fall(k.clone().multiplyScalar(g.v*(g.why==="post"||g.why==="wall"||g.why==="edge"?.45:1)).add(new N(0,Math.max(g.vy*.5,.4),0))),x.p.copy(s.position),x.q.copy(s.quaternion),x.v.copy(k).multiplyScalar(g.why==="kerb"||g.why==="post"||g.why==="wall"?-g.v*.18:g.v*.55).add(new N(k.z*-.5,1.5,k.x*.5)),x.w.set(3*k.z,2.2,5),x.down=0}for(let k=0;F>0&&k<1;k++){x.v.y-=9.81*F,x.p.addScaledVector(x.v,F);let et=x.w.length();et>.01&&x.q.premultiply(new we().setFromAxisAngle(x.w.clone().divideScalar(et),et*F)).normalize();let j=new N(0,1,0).applyQuaternion(x.q),ot=new N(1,0,0).applyQuaternion(x.q),Et=Xt(x.p.x,x.p.z),at=Et+(j.y>0?.075:.078)*Math.abs(j.y)+.1*Math.abs(ot.y)+.36*Math.abs(new N(0,0,1).applyQuaternion(x.q).y);if(x.p.y<at){x.p.y+=Math.min(at-x.p.y,.02),x.v.y<0&&(x.v.y*=-.32);let dt=new N(0,j.y>=-.05?1:-1,0),Rt=j.clone().cross(dt);x.w.multiplyScalar(Math.exp(-F*9)).addScaledVector(Rt,F*90);let yt=Math.exp(-F*(j.y>.9?.5:2.6));x.v.x*=yt,x.v.z*=yt}{let dt=x.p.x,Rt=x.p.z;li(x.p,.2),x.p.x!==dt&&(x.v.x*=-.4),x.p.z!==Rt&&(x.v.z*=-.4)}}s.position.copy(x.p),s.quaternion.copy(x.q),r.rotation.z*=.9,w+=x.v.length()*F}else{let k=g.airT,et=k/Math.max(.2,g.airFor),j=g.mode==="air"&&g.popped,ot=g.trick?.34:.62,Et=j?ot*P(0,.07,k)*(1-P(.1,.52,et))-.05*Math.sin(Math.min(1,Math.max(0,(et-.55)/.45))*Math.PI):0;_+=(Et-_)*(1-Math.exp(-F*48)),F===0&&(_=Et);let at=j?.24*Math.sin(Math.max(0,_))*Math.exp(-k*7):0,dt=g.trick?mc[g.trick]:null,Rt=g.turn*g.turn*(3-2*g.turn)*.35+g.turn*.65,yt=dt?Rt*6.2832*dt.roll*g.g:0,wt=dt?Rt*6.2832*dt.yaw*g.g:0,$t=g.h+g.yo,Ht=g.mode==="ground"&&g.y>-.05?Math.exp(-((g.z%.8+.8)%.8*g.v*9))*.0022:0,le=g.mode==="ground"?Math.atan((Xt(g.x+Math.sin(g.h)*.18,g.z-Math.cos(g.h)*.18)-Xt(g.x-Math.sin(g.h)*.18,g.z+Math.cos(g.h)*.18))/.36):0;T+=((Math.abs(le)<(Ir(g.x,g.z)?.45:.2)?le:0)-T)*(1-Math.exp(-F*25)),s.position.set(g.x,g.y+.075+at+Ht+Math.sin(Math.abs(g.tilt))*.18,g.z),L.position.copy(s.position),L.rotation.set(_+g.tilt+T,-$t,0,"YXZ"),z.rotation.z=r.rotation.z=-g.lean*.42,L.updateMatrixWorld(!0),s.rotation.set((_+g.tilt+T)*(g.par?-1:1),-$t-wt-g.par*Math.PI,yt*(g.par?-1:1),"YXZ"),g.par&&(r.rotation.z*=-1),wt&&(s.rotation.x*=Math.cos(wt)),w+=g.v*F*(g.mode==="grind"?.1:1)*(g.par?-1:1)}s.updateMatrixWorld(!0),a.forEach(k=>k.rotation.x=-w/.026),e.doll||(n.position.set(g.x,g.y,g.z),n.rotation.set(0,-g.h-g.yo,0)),F>0&&e.update(F,z.matrixWorld,new N(g.x,g.y,g.z)),e.doll&&(n.position.copy(e.X[0]),n.position.y-=.3),a.forEach((k,et)=>{let j=k.matrixWorld.elements;e.balls[et].set(j[12],j[13],j[14],.034)})};return{F:l,side:mt,swing:()=>ee(-mt.to,!0),shots:p,drop:O,bump:U,thumb:X,pass:B,slip:At,over:Ft,past:Mt,pole:it,poke:pt,mishap:ue,n1:S,sm:P,recut:fe,reset:zt,again:D,step:F=>{if(mp(F),A!==g.take){fe();return}let k=n.position.clone();for(R(F),h.step(F,n.position),f.step(F,n.position,e.balls.slice(0,4),i.wet*(i.sky==="snow"?0:1)),u.step(F,e,f,i.sky==="snow"),e.doll&&F>0?v.lerp(n.position.clone().sub(k).divideScalar(F),Math.min(1,F*9)):v.set(Math.sin(g.th)*g.v,0,-Math.cos(g.th)*g.v),d.push({t:g.t,p:n.position.clone(),h:g.th});d.length>2&&d[1].t<g.t-.13;)d.shift();if(Zt(F),O.on){K(F);return}Bt(F);let et=Ve(p[i.shot]||p.follow),j=d[0].p.clone().addScaledVector(v,.12);l.h+=Math.atan2(Math.sin(d[0].h-l.h),Math.cos(d[0].h-l.h))*(1-Math.exp(-F*2.4));let ot=g.mode==="ground"?g.c:g.mode==="air"&&g.popped?.7:0;l.low+=(ot-l.low)*(1-Math.exp(-F*7));let Et=v.length(),at=Math.pow(Math.max(0,Math.sin(g.t*2.6)),3)*Math.min(1,Et/3),dt=1-(g.mode==="air"?.075:.105)*l.low,Rt=y([et.o[0]*dt,0,et.o[2]*dt],l.h),yt=j.clone().add(Rt),wt=Xt(l.p.x,l.p.z),$t=Xt(n.position.x,n.position.z),Ht=Math.max(wt,-.12,$t>.6?$t:-1,n.position.y-1);yt.y=Ht+et.o[1]-.06*l.low+at*.035+S(g.t*1.1)*.02+Math.max(0,n.position.y-Math.max(0,Ht))*.18,yt.x+=S(g.t*.8+4)*.05,yt.z+=S(g.t*.7+9)*.08;let le=U.want>0?U.post:null;if(le&&(yt.x=le.x+.04,yt.z-=.12),U.t<.55&&yt.copy(l.p).addScaledVector(v,-.24),B.on){B.t+=F;let Y=B.v.clone().normalize(),nt=-Y.z,ht=Y.x,lt=l.p.x-n.position.x,Ut=l.p.z-n.position.z,ae=lt*nt+Ut*ht,oe=lt*Y.x+Ut*Y.z;B.v.multiplyScalar(Math.exp(-F*(oe>.3?1.7:.25))),v.copy(B.v);let Kt=Math.max(0,.62-Math.abs(ae))*B.side*(Math.abs(oe)<1.6?1:0);yt.set(l.p.x+B.v.x*.24+nt*Kt,yt.y+.05,l.p.z+B.v.z*.24+ht*Kt)}for(let Y of Le){let nt=yt.x-Y.x,ht=yt.z-Y.z;if(Math.abs(ht)>3||Y.h<.5||Y===le)continue;let lt=Math.hypot(nt,ht),Ut=Y.r+.26;lt<Ut&&(yt.x=Y.x+nt/lt*Ut,yt.z=Y.z+ht/lt*Ut)}l.v.addScaledVector(yt.clone().sub(l.p).multiplyScalar(46).sub(l.v.clone().sub(v).multiplyScalar(11)),F),l.p.addScaledVector(l.v,F);let H=wt+.07;l.p.y<H&&(l.p.y+=(H-l.p.y)*Math.min(1,F*30),l.v.y=Math.max(l.v.y,0));for(let Y of Le){let nt=l.p.x-Y.x,ht=l.p.z-Y.z;if(Math.abs(ht)>3||Y.h<.5)continue;let lt=Math.hypot(nt,ht),Ut=Y.r+.16;if(lt<Ut){let ae=nt/lt,oe=ht/lt,Kt=-(l.v.x*ae+l.v.z*oe);l.p.x=Y.x+ae*Ut,l.p.z=Y.z+oe*Ut,Kt>.9&&U.t>1&&i.trip+U.want>0&&(U.t=0,U.want=0,U.post=Y,U.s=Math.sign(ae)||1,l.v.set(ae*Kt*.22,.5,oe*Kt*.22),l.kick=1,sn.push("clang"))}}if(li(l.p,.3),e.doll&&l.p.distanceTo(x.p)<.42){l.kick=1;let nt=l.p.clone().sub(x.p).normalize();x.v.addScaledVector(nt,-1.5),l.v.addScaledVector(nt,1.2)}l.kick*=Math.exp(-F*5);let vt=y(et.l,l.h);vt.y-=(et.dip||0)*l.low,e.doll&&(vt.y*=.35);{let Y=U.want>0||U.t<.5?U.post:null,nt=Y?Math.hypot(Y.x-l.p.x,Y.z-l.p.z):9;if(B.on){let ht=B.v.clone().normalize(),lt=(l.p.x-n.position.x)*ht.x+(l.p.z-n.position.z)*ht.z,Ut=P(.15,1.5,lt),ae=n.position.clone();ae.y+=.22;let oe=l.p.clone().addScaledVector(ht,2.2);oe.y=l.p.y-.05;let Kt=l.a.clone().sub(l.p).setY(0),ze=ae.clone().sub(l.p).setY(0),on=Math.atan2(Kt.x,-Kt.z),Bn=Math.atan2(ze.x,-ze.z);if(Ut>0){let Ji=on+Math.atan2(Math.sin(Bn-on),Math.cos(Bn-on))*(1-Math.exp(-F*6.5*Ut)),Qe=Math.max(.6,ze.length());l.a.set(l.p.x+Math.sin(Ji)*Qe,l.a.y+(ae.y-l.a.y)*Math.min(1,F*5),l.p.z-Math.cos(Ji)*Qe)}else l.a.lerp(oe.lerp(ae,P(-.7,-1.6,lt)*.6),1-Math.exp(-F*7))}else l.a.lerp(j.add(vt),1-Math.exp(-F*11));Y&&nt<2.4&&l.a.lerp(new N(Y.x,l.p.y+.35,Y.z),1-Math.exp(-F*(U.t<.5?9:5)))}l.roll=et.r+S(g.t*.9+2)*.035+g.lean*.12+Math.sin(g.t*47)*l.kick*.1},aim:()=>{let F=Math.exp(-((l.p.z%.8+.8)%.8*l.v.length()*4)),k=Math.min(1,l.v.length()/3),et=(Math.sin(g.t*191)+Math.sin(g.t*263+1))*.5,j=(.0016+.004*F)*k+l.kick*.03;if(i.rigid){let ot=p[i.shot];l.p.copy(n.position).add(m(ot.o)),l.a.copy(n.position).add(m(ot.l))}if(o.position.copy(l.p),o.position.y+=et*j*.6,o.up.set(Math.sin(l.roll),Math.cos(l.roll),0),O.on?o.quaternion.copy(O.box.q):o.lookAt(l.a.x+et*j,l.a.y+Math.sin(g.t*229)*j*1.4,l.a.z),U.t<1.6&&!O.on){let ot=Math.exp(-U.t*3.6),Et=1-Math.exp(-U.t*45);o.rotateZ(U.s*Et*ot*(.3+.22*Math.sin(U.t*31))),o.rotateY(U.s*Et*ot*.16*Math.cos(U.t*23)),o.rotateX(Et*ot*.3*Math.cos(U.t*19))}o.updateMatrixWorld(!0),c.position.set(o.position.x,0,o.position.z)}}}var Dc=52,ke=null,Mn=null,Lu=0,Vp=-1,Gp=-1,Jn=new URLSearchParams(location.search).has("phone")||matchMedia("(pointer: coarse)").matches&&navigator.maxTouchPoints>0;function Hp(){ke=Mn=null}function Wp(){if(Jn){if(ke){let i=(ke.cx-ke.x)/Dc,t=(ke.cy-ke.y)/Dc;Math.abs(i)>.16&&(xt.steer=Math.sign(i)*Math.min(1,(Math.abs(i)-.16)/.84)),t<-.5&&(xt.push=!0),t>.6&&(xt.brake=!0)}if(xt.now<Gp&&(xt.push=!0),Mn)if(!Mn.air)xt.crouch=!0;else{let i=Mn.cx-Mn.x,t=Mn.cy-Mn.y;Math.abs(i)>18&&Math.abs(i)>Math.abs(t)&&(xt.spin=Math.sign(i)),Math.abs(t)>18&&Math.abs(t)>=Math.abs(i)&&(xt.on[t>0?"down":"up"]=!0)}xt.now<Vp&&Lu&&(xt.spin=Lu)}}function qp(i){if(!Jn)return;document.body.classList.add("phone");let t=document.createElement("div"),e=document.createElement("div"),n=[0,1].map(()=>{let a=document.createElement("i");return a.className="nub",a.hidden=!0,t.append(a),a});t.id="pad",e.id="bar",document.body.append(t,e);for(let[a,o]of i.buttons){let c=document.createElement("button");c.textContent=a,c.onclick=()=>{i.wake(),o()},e.append(c)}let s=()=>{[ke,Mn].forEach((a,o)=>{if(n[o].hidden=!a,a){let c=a.cx-a.x,h=a.cy-a.y,f=Math.hypot(c,h)||1,u=Math.min(1,Dc/f);n[o].style.cssText=`left:${a.x}px;top:${a.y}px;--x:${c*u}px;--y:${h*u}px`}})};t.addEventListener("pointerdown",a=>{a.preventDefault(),i.wake();try{t.setPointerCapture(a.pointerId)}catch{}let o={id:a.pointerId,x:a.clientX,y:a.clientY,cx:a.clientX,cy:a.clientY,air:g.mode!=="ground"&&g.mode!=="grind",at:a.timeStamp};if(g.mode==="slam"&&g.slamT>.5){i.again();return}a.clientX<innerWidth/2?ke=ke||o:Mn=Mn||o,setTimeout(()=>{i.help.hidden=!0},5e3),i.read(),s()}),t.addEventListener("pointermove",a=>{let o=ke?.id===a.pointerId?ke:Mn?.id===a.pointerId?Mn:null;o&&(o.cx=a.clientX,o.cy=a.clientY,s())});let r=a=>{if(i.wake(),ke?.id===a.pointerId)a.timeStamp-ke.at<220&&Math.hypot(ke.cx-ke.x,ke.cy-ke.y)<12&&(Gp=xt.now+.06),ke=null;else if(Mn?.id===a.pointerId){let o=Mn;if(Mn=null,!o.air&&a.type==="pointerup"){let c=a.clientX-o.x,h=a.clientY-o.y,f=Math.hypot(c,h);f>26&&(c<-.38*f&&(xt.at.left=xt.now),c>.38*f&&(xt.at.right=xt.now),h<-.38*f&&(xt.at.up=xt.now),h>.38*f&&(xt.at.down=xt.now));let u=ke?(ke.cx-ke.x)/Dc:0;Math.abs(u)>.95&&(Lu=Math.sign(u),Vp=xt.now+.14)}}else return;i.read(),s()};t.addEventListener("pointerup",r),t.addEventListener("pointercancel",r);for(let a of["touchstart","touchmove","gesturestart","dblclick","contextmenu"])t.addEventListener(a,o=>o.preventDefault(),{passive:!1})}var Zi=i=>440*Math.pow(2,(i-69)/12),Uu=["Last bus","Liffey dub","Wet granite","off"],Du=[87,74,166],w2=[.17,.1,0],Xp=[[[38,53,57,60,64],[43,53,57,59,64],[36,52,55,59,62],[45,55,58,61,64]],[[33,57,60,64],[33,57,60,64],[38,57,62,65],[40,56,59,62]],[[40,55,59,62,66],[40,55,59,62,66],[36,55,59,64,66],[38,54,57,61,64]]],S2=[[74,0,0,72,0,69,0,0,67,0,69,0,0,0,0,0],[0,0,71,0,0,69,0,67,0,0,64,0,0,0,0,0],[0,0,0,67,0,0,71,0,74,0,0,72,0,71,0,0],[0,0,69,0,0,0,67,0,0,64,0,0,61,0,0,0]],Uc=class{constructor(t,e){this.A=t;q(this,"tune",0);q(this,"step",0);q(this,"next",0);q(this,"bus");q(this,"lp");q(this,"echo");q(this,"send");q(this,"noise");q(this,"r",9);q(this,"mst");let n=()=>t.createGain();this.mst=n(),this.mst.gain.value=.5,this.lp=t.createBiquadFilter(),this.lp.type="lowpass",this.lp.frequency.value=9e3,this.bus=n(),this.send=n(),this.echo=t.createDelay(2);let s=n(),r=t.createBiquadFilter();s.gain.value=.46,r.type="bandpass",r.frequency.value=1100,r.Q.value=.4,this.send.connect(this.echo).connect(r).connect(s).connect(this.echo),r.connect(this.bus),this.bus.connect(this.lp).connect(this.mst).connect(e),this.noise=t.createBuffer(1,t.sampleRate,t.sampleRate);let a=this.noise.getChannelData(0);for(let o=0;o<a.length;o++)a[o]=this.R()*2-1;this.pick(0)}R(){return this.r=this.r*16807%2147483647,this.r/2147483647}pick(t){this.tune=t,this.step=0,this.next=0,t<3&&this.echo.delayTime.setTargetAtTime(60/Du[t]*(t===1?.75:t?1:.75),this.A.currentTime,.05)}env(t,e,n,s,r=this.bus){let a=this.A.createGain();return a.gain.setValueAtTime(1e-4,t),a.gain.linearRampToValueAtTime(e,t+n),a.gain.exponentialRampToValueAtTime(4e-4,t+n+s),a.connect(r),a}osc(t,e,n,s,r){let a=this.A.createOscillator();return a.type=t,a.frequency.setValueAtTime(e,n),a.connect(r),a.start(n),a.stop(s),a}hiss(t,e,n,s,r,a,o=this.bus){let c=this.A.createBufferSource(),h=this.A.createBiquadFilter();c.buffer=this.noise,h.type=e,h.frequency.value=n,h.Q.value=s,c.connect(h).connect(this.env(t,r,.001,a,o)),c.start(t,this.R()*.6,a+.05)}kick(t,e=1){this.osc("sine",150,t,t+.4,this.env(t,.85*e,.002,.3)).frequency.exponentialRampToValueAtTime(46,t+.09),this.hiss(t,"lowpass",1800,.5,.25*e,.015)}snare(t,e=1){this.hiss(t,"bandpass",1900,.5,.62*e,.15),this.hiss(t,"highpass",5e3,.5,.16*e,.09),this.osc("triangle",215,t,t+.15,this.env(t,.32*e,.001,.1)).frequency.exponentialRampToValueAtTime(150,t+.1)}hat(t,e=1,n=.035){this.hiss(t,"highpass",7800,.7,.24*e,n)}bass(t,e,n,s=1){let r=this.A.createBiquadFilter(),a=this.env(e,.5*s,.012,n);r.type="lowpass",r.frequency.setValueAtTime(620,e),r.frequency.exponentialRampToValueAtTime(190,e+.22),r.connect(a),this.osc("triangle",Zi(t),e,e+n+.1,r),this.osc("sine",Zi(t),e,e+n+.1,r)}keys(t,e,n,s,r=.25){let a=this.A,o=this.env(e,s,.006,n),c=a.createGain(),h=a.createGain(),f=this.osc("sine",Zi(t),e,e+n+.1,o);if(f.detune.value=(this.R()-.5)*9,c.gain.setValueAtTime(Zi(t)*1.3,e),c.gain.exponentialRampToValueAtTime(Zi(t)*.12,e+.5),h.gain.setValueAtTime(Zi(t)*.5,e),h.gain.exponentialRampToValueAtTime(1,e+.06),this.osc("sine",Zi(t),e,e+n+.1,c),this.osc("sine",Zi(t)*7,e,e+.2,h),c.connect(f.frequency),h.connect(f.frequency),r){let u=a.createGain();u.gain.value=r,o.connect(u).connect(this.send)}}pad(t,e,n,s){let r=this.A.createBiquadFilter(),a=this.A.createGain();r.type="lowpass",r.frequency.value=850,a.gain.setValueAtTime(1e-4,e),a.gain.linearRampToValueAtTime(s,e+n*.3),a.gain.linearRampToValueAtTime(1e-4,e+n*1.1),r.connect(a).connect(this.bus);for(let o of[-7,6])this.osc("sawtooth",Zi(t),e,e+n*1.12,r).detune.value=o}play(t,e){let n=this.tune,s=e%16,r=Math.floor(e/16),a=Xp[n][r%4],o=60/Du[n]/4,c=Math.floor(r/4)%6,h=r%16===15&&s>=8,f=u=>u[s]!=="."&&u[s]!==void 0;if(n===0){if(r>1&&!h&&(f(r%2?"x.....x..xx.....":"x......x..x.....")&&this.kick(t),f("....x.......x...")&&this.snare(t),f(".......x.x......")&&r%2&&this.snare(t,.16),s%2===0&&this.hat(t,s%4?.8:.5,s===14&&r%4===3?.16:.035)),(s===0||s===10)&&a.slice(1).forEach((l,d)=>this.keys(l,t+d*.012,s?o*5:o*11,s?.055:.085)),r>1&&(s===0&&this.bass(a[0],t,o*6),s===7&&this.bass(a[0]+12,t,o*1.6,.7),s===10&&this.bass(a[0]+7,t,o*3,.85),s===14&&this.bass(Xp[0][(r+1)%4][0]+1,t,o*1.7,.7)),c===2||c===3||c===5){let l=S2[r%4][s];l&&this.keys(l+12,t,o*6,.07,.5)}this.R()<.22&&this.hiss(t+this.R()*o,"highpass",3e3,1,.035*this.R(),.004)}if(n===1){r>0&&!h&&(s===8&&(this.kick(t),this.snare(t,.55)),s%4===2&&this.hat(t,.9,.05),s%4===0&&s&&this.hat(t,.4),s===15&&r%4===3&&(this.snare(t,.4),this.hiss(t,"bandpass",1500,2,.35,.1,this.send))),(s===4||s===12)&&a.slice(1).forEach(d=>{this.keys(d,t,.13,.1,r%4===3?1.1:.35),this.keys(d+12,t,.09,.04,.3)});let l={0:0,3:0,6:7,8:12,11:7,14:3};s in l&&!(r%4===3&&s>8)&&this.bass(a[0]+(a[0]===40&&l[s]===3?4:l[s]),t,o*2.6,1.15),c>1&&s===2&&r%2===0&&this.keys([76,74,72,71][Math.floor(r/2)%4],t,o*7,.075,.9),c>1&&s===7&&r%2===0&&this.keys(69,t,o*7,.065,.9)}n===2&&(r>3&&!h?(f(r%4===3?"x.x.......x..x..":"x.x.......xx....")&&this.kick(t,.9),f(r%4===3?"....x..x.x....x.":"....x..x.x..x..x")&&this.snare(t,s===4||s===12?.85:.28),s%2===0&&this.hat(t,s%4?.75:.45)):s%4===0&&this.hat(t,.4),s===0&&a.slice(1).forEach(l=>this.pad(l,t,o*16,.022)),r>3&&(s===0&&this.bass(a[0],t,o*9,1.1),s===10&&this.bass(a[0]+7,t,o*4,.9)),c>0&&[0,3,6,10,13].includes(s)&&this.keys(a[1+(s+r)%4]+12,t,o*5,.055,.5))}tick(t=.22){if(this.tune>2)return;let e=this.A.currentTime,n=60/Du[this.tune]/4;for(this.next<e&&(this.next=e+.06);this.next<e+t;)this.play(this.next+(this.step%2?n*w2[this.tune]:0),this.step),this.step++,this.next+=n}mood(t){let e=this.A.currentTime;this.lp.frequency.setTargetAtTime(t?320:9e3,e,t?.05:.25)}};var Re=null,vs,zu,Zp,Fu,Nc,Yp=0,Io=!1,$i=null,Vr=0,Nu=(i,t,e)=>{let n=Re.createBufferSource(),s=Re.createBiquadFilter(),r=Re.createGain();return n.buffer=Nc,n.loop=!0,s.type=i,s.frequency.value=t,s.Q.value=e,r.gain.value=0,n.connect(s).connect(r).connect(vs),n.start(),[s,r]};function Gr(){if(Re){Re.state==="suspended"&&Re.resume();return}Re=new AudioContext,vs=Re.createGain(),vs.gain.value=.5;let i=Re.createDynamicsCompressor();vs.connect(i).connect(Re.destination),Nc=Re.createBuffer(1,Re.sampleRate*2,Re.sampleRate);let t=Nc.getChannelData(0),e=1;for(let n=0;n<t.length;n++)e=e*16807%2147483647,t[n]=e/1073741823-1;zu=Nu("bandpass",700,.5),Zp=Nu("lowpass",160,.7),Fu=Nu("bandpass",2300,1.4),$i=new Uc(Re,i),$i.pick(Vr)}var Ou=()=>(Vr=(Vr+1)%Uu.length,$i&&$i.pick(Vr),Uu[Vr]),$p=(i,t)=>{Vr=i,$i.pick(i),$i.step=t},Kp=()=>(Io=!Io,Re&&(vs.gain.value=Io?0:.5,$i.mst.gain.value=Io?0:.5),Io),Te=(i,t,e,n,s=0,r="bandpass")=>{if(!Re)return;let a=Re.currentTime,o=Re.createBufferSource(),c=Re.createBiquadFilter(),h=Re.createGain();if(o.buffer=Nc,c.type=r,c.frequency.value=i,c.Q.value=t,h.gain.setValueAtTime(e,a),h.gain.exponentialRampToValueAtTime(8e-4,a+n),o.connect(c).connect(h).connect(vs),o.start(a,g.t*7.3%1.5,n+.02),s){let f=Re.createOscillator(),u=Re.createGain();f.frequency.setValueAtTime(s,a),f.frequency.exponentialRampToValueAtTime(s*.6,a+n),u.gain.setValueAtTime(e*.7,a),u.gain.exponentialRampToValueAtTime(8e-4,a+n),f.connect(u).connect(vs),f.start(a),f.stop(a+n+.02)}},T2=()=>{if(!Re)return;let i=2+Math.floor(g.t*7%2);for(let t=0;t<i;t++){let e=Re.currentTime+t*.19+g.t*3.7%1*.1,n=Re.createOscillator(),s=Re.createBiquadFilter(),r=Re.createGain();n.type="sawtooth",n.frequency.setValueAtTime(820,e),n.frequency.linearRampToValueAtTime(1250,e+.05),n.frequency.exponentialRampToValueAtTime(700,e+.17),s.type="bandpass",s.frequency.value=2100,s.Q.value=2.5,r.gain.setValueAtTime(1e-4,e),r.gain.linearRampToValueAtTime(.14,e+.03),r.gain.exponentialRampToValueAtTime(6e-4,e+.18),n.connect(s).connect(r).connect(vs),n.start(e),n.stop(e+.2)}};function Bu(){let i=sn.splice(0);if(!Re)return i;$i.tick(),$i.mood(g.mode==="slam");let t=Re.currentTime,e=g.mode==="ground",n=g.y<-.05,s=g.v,r=e&&g.sur?1:0,a=(o,c)=>o.setTargetAtTime(c,t,.03);if(a(zu[1].gain,e?Math.min(.55,s*(n?.1:.055))*(1-.45*g.snow):0),a(zu[0].frequency,((r?330:n?420:780)+s*90)*(1-.4*g.snow)),a(Zp[1].gain,e?Math.min(.9,s*(r?.2:.11)):0),a(Fu[1].gain,g.mode==="grind"?.34+s*.03:0),a(Fu[0].frequency,g.slide?620+s*60:1700+s*180),e&&(!n||r)){let o=Math.floor((g.z+.2)/(g.sur==="tin"?1.5:.8));o!==Yp&&(Yp=o,s>.4&&(r?Te(620,1.6,.16+s*.03,.07,g.sur==="tin"?92:128):Te(1500,2,(.1+s*.02)*(1-.8*g.snow),.035,190)))}for(let o of i)o==="pop"&&(Te(1900,1.1,1,.07,320),Te(500,.8,.6,.05)),o==="land"&&g.snow>.3?(Te(340,.6,.4+g.landHit*.6,.2,90),Te(1100,.5,.22,.16)):o==="land"&&(Te(900,.8,.35+g.landHit*.8,.1,130),Te(2600,2,.3,.04)),o==="catch"&&Te(1400,2,.4,.04,260),o==="grind"&&Te(3e3,3,.7,.16,640),o==="slide"&&Te(700,1,.7,.2,210),o==="trip"&&(Te(420,.8,.9,.16,120),Te(1300,.7,.35,.3)),o==="clang"&&(Te(2100,9,1,.5,430),Te(760,6,.7,.35,210),Te(300,1,.8,.09)),o==="skid"&&(Te(900,.7,.5,.35),Te(1500,.6,.3,.5)),o==="thumb"&&(Te(260,.8,.5,.14),Te(520,.7,.25,.3)),o==="clack"&&(Te(2600,2.2,1,.05,940),Te(520,1,.9,.12,210)),o==="cone"&&Te(620,1.4,.7,.1,170),o==="tock"&&Te(800,2,.22,.05,240),o==="boing"&&Te(180,1,.9,.22,95),o==="gull"&&T2(),o==="push"&&(g.snow>.3?(Te(620,.7,.34,.24),Te(2400,.8,.12,.18)):Te(1100,.6,.28,.13)),o==="slam"&&(Te(240,.7,1.2,.28,80),Te(1500,1,.6,.12));return i}var A2=["mattress","santa","tree"],E2=["pipe","kegs","kayak","sofa","pallets"],Ki=-46,Lo=34,Do=yn-9,ku=Nn+9,R2="#map{position:fixed;inset:0;z-index:8;display:grid;place-items:center;background:#000c;touch-action:none}#map[hidden]{display:none}#map canvas{cursor:pointer;display:block}#map button{position:absolute;right:calc(env(safe-area-inset-right) + 14px);top:calc(env(safe-area-inset-top) + 14px);font:inherit;font-size:14px;color:#fff;background:none;border:1.5px solid #fff;border-radius:99px;padding:9px 18px;min-height:40px;cursor:pointer}";function Jp({go:i,filmer:t,set:e}){let n=document.createElement("style");n.textContent=R2,document.head.append(n);let s=document.createElement("div");s.id="map",s.hidden=!0;let r=document.createElement("canvas"),a=document.createElement("button");a.textContent="Close",s.append(r,a),document.body.append(s);let o=2,c=0,h=!1,f=v=>(v-Ki)*o,u=v=>(v-Do)*o,l=()=>{let v=innerHeight-24,x=74;o=Math.min(v/(ku-Do),(innerWidth-20)/(Lo-Ki+2*x/2.2)),c=(Lo-Ki)*o;let p=Math.min(3,devicePixelRatio||1),m=(ku-Do)*o,S=c+x*2;r.width=S*p,r.height=m*p,r.style.width=S+"px",r.style.height=m+"px";let b=r.getContext("2d");b.setTransform(p,0,0,p,x*p,0);let y=(_,T,L,E,z)=>{b.fillStyle=z,b.fillRect(f(Math.min(_,T)),u(Math.min(L,E)),Math.abs(T-_)*o,Math.abs(E-L)*o)},P=(_,T,L)=>{b.strokeStyle=T,b.lineWidth=L,b.beginPath(),_.forEach(([E,z],O)=>O?b.lineTo(f(E),u(z)):b.moveTo(f(E),u(z))),b.stroke()};b.save(),b.beginPath(),b.rect(0,0,c,m),b.clip(),y(Ki,Lo,Do,ku,"#1b1a19"),y(Ki,Lo,cu[1],cu[0],"#22323a");for(let[_,T,L]of[[9,9+Er,fs.w],[-37-Er,-37,fs.e]])for(let[E,z]of L)y(_,T,E,z,"#4b4945");y(-37,9,yn,Nn,"#6d6962"),y(Wi[0],Wi[1],yn,Nn,"#3b3a39"),y(Wi[2],Wi[3],yn,Nn,"#3b3a39");for(let _ of Wi)P([[_,yn],[_,Nn]],"#a29c90",Math.max(.7,.25*o));for(let _ of[-11.5,-12.9])P([[_,yn],[_,Nn]],"#777",.6);y(9,27,-26,18,"#8d877b"),y(4.6,9,-12.5,3.9,"#8d877b"),b.restore();let w=nn.x;for(let _ of sc)y(_.x0,_.x1,_.z0,_.z1,"#d79a4a");y(w-1.2,w+1.2,nn.s,nn.n,"#e8e2d2");for(let[_,T,L]of rc)y(_-.9,_+.9,T-L,T,"#d79a4a");let A=(_,T,L,E)=>{b.fillStyle=E,b.beginPath(),b.arc(f(_),u(T),L,0,7),b.fill()};for(let _ of ic)E2.includes(_.k)?(b.lineCap="round",P([[_.x,_.z-_.l/2],[_.x,_.z+_.l/2]],"#6fb3c9",3),b.lineCap="butt"):A2.includes(_.k)&&A(_.x,_.z,2.6,"#9bb27a");for(let _ of Le)A(_.x,_.z,Math.max(.8,_.r*o),"#111");for(let _ of bo)A(Yn,_.z,3.2,"#cfcac0");A(Yn,Rr,3.6,"#fff"),b.font="12px ui-sans-serif,system-ui",b.textBaseline="middle";let I=(_,T,L,E,z="#ddd8cd")=>{let O=E?-6:c+6;b.textAlign=E?"right":"left",b.fillStyle=z,b.fillText(_,O,u(L)),P([[(E?-2:c+2)/o+Ki,L],[T,L]],"#ffffff40",.8)};I("GPO",27,-4,!1),I("Spire",Yn,Rr,!0),I("Tram",w-1.2,-9.5,!0),I("River",Ki,-256,!0),I("Bridge",9,-256,!1),b.textAlign="left",[["#d79a4a","ramps"],["#6fb3c9","slides"],["#9bb27a","soft"],["#cfcac0","statues"]].forEach(([_,T],L)=>{let E=m-74+L*18;b.fillStyle=_,b.beginPath(),b.arc(c+11,E,4,0,7),b.fill(),b.fillStyle="#ddd8cd",b.fillText(T,c+21,E)});let M=t();b.strokeStyle="#fff",b.lineWidth=1.4,b.beginPath(),b.arc(f(M.x),u(M.z),3,0,7),b.stroke(),b.save(),b.translate(f(g.x),u(g.z)),b.rotate(g.h),b.fillStyle="#ff4a3a",b.strokeStyle="#000",b.lineWidth=1,b.beginPath(),b.moveTo(0,-9),b.lineTo(6,7),b.lineTo(0,4),b.lineTo(-6,7),b.closePath(),b.fill(),b.stroke(),b.restore()},d={get open(){return!s.hidden},show(v=s.hidden){v!==!s.hidden&&(v?(h=e.pause,e.pause=!0,s.hidden=!1,l()):(s.hidden=!0,e.pause=h))},at:v=>{let x=r.getBoundingClientRect();return{x:(v.clientX-x.left-(x.width-c)/2)/o+Ki,z:(v.clientY-x.top)/o+Do}}};return a.onclick=v=>{v.stopPropagation(),d.show(!1)},s.addEventListener("click",v=>{if(v.target!==r)return d.show(!1);let{x,z:p}=d.at(v);if(x<Ki||x>Lo)return d.show(!1);for(p=Math.max(yn+6,Math.min(Nn-2,p));Mi(x,p);)x+=x>0?-.5:.5;d.show(!1),i(x,p)}),addEventListener("resize",()=>{d.open&&l()}),d}function Qp({set:i,live:t,game:e,looks:n,sharp:s}){let{recut:r,reset:a,again:o,mishap:c}=e,h=document.getElementById("panel"),f=[["src","Sharpness",.3,1],["circle","Circle size",.4,.6],["angle","Lens angle",50,74],["wet","Wetness",0,1],["decay","Decay",0,2],["burn","Burn",0,2],["dirt","Dirt",0,2],["plants","Plants",0,2],["fog","Haze",0,4],["blur","Motion blur",0,2],["ca","Colour fringe",0,.1],["drops","Drops on lens",0,1],["shade","Contact shade",0,2],["noise","Noise",0,3],["lamp","Camera light",0,4],["expo","Exposure",.3,2],["slow","Slow motion",.1,1]];for(let[M,_,T,L]of f){let E=document.createElement("label");E.innerHTML=`<span>${_}</span><input type=range min=${T} max=${L} step=${(L-T)/100} value=${i[M]}><i>${i[M]}</i>`;let z=E.querySelector("input");z.oninput=()=>{i[M]=+z.value,M==="src"&&s?.(),E.querySelector("i").textContent=(+z.value).toFixed(2)},h.append(E)}let u=document.createElement("p");h.append(u);let l=[[-.7,4],[.95,-54],[.9,-70],[.9,-92],[.3,-143],[.4,-187],[.5,-235],[-16,-110]].map(([M,_])=>({x:M,z:_,h:0,v:4.4})),d=0,v=document.getElementById("note"),x=0,p=M=>{v.textContent=M,v.hidden=!1,clearTimeout(x),x=setTimeout(()=>{v.hidden=!0},1800)},m=()=>{let M=ja[(ja.indexOf(i.sky)+1)%ja.length];i.sky=M,i.wet=Vi[M].wet;let _=f.findIndex(L=>L[0]==="wet"),T=h.children[_];T&&(T.querySelector("input").value=i.wet,T.querySelector("i").textContent=i.wet.toFixed(2)),p("Weather: "+Vi[M].name)},S=document.getElementById("help"),b=new Set,y=null,P=0,w=Jp({set:i,filmer:()=>e.F.p,go:(M,_)=>{g.spot={x:M,z:_,h:0,v:3},a(),t.have=!1}}),A=()=>{let M=_=>b.has(_);xt.steer=(M("KeyD")?1:0)-(M("KeyA")?1:0),xt.push=M("KeyW"),xt.brake=M("KeyS"),xt.crouch=M("Space"),xt.spin=(M("KeyE")?1:0)-(M("KeyQ")?1:0);for(let _ of["left","right","up","down"])xt.on[_]=M("Arrow"+_[0].toUpperCase()+_.slice(1))};return addEventListener("keydown",M=>{if(M.metaKey||M.ctrlKey||(Gr(),/^(Space|Arrow)/.test(M.code)&&M.preventDefault(),M.repeat))return;b.add(M.code),A(),M.code.startsWith("Arrow")&&(xt.at[M.code.slice(5).toLowerCase()]=xt.now),(M.code==="KeyW"||M.code==="Space")&&(P||(P=1,setTimeout(()=>{P===1&&(S.hidden=!0)},6e3)));let _="follow side front wide ground".split(" ")[+M.key-1];_&&(i.shot=_,r(),t.have=!1),M.key==="p"&&(h.hidden=!h.hidden),M.key==="n"&&(i.hour=i.hour==="night"?"afternoon":"night"),M.key==="c"&&m(),M.key==="v"&&e.swing(),M.key==="t"&&(i.tape=(i.tape+1)%3),M.key==="r"&&o(),M.key==="f"&&c(),M.key==="b"&&g.mode==="ground"&&(g.spot={x:g.x,z:g.z,h:g.h,v:4.4}),M.key==="m"&&w.show(),M.key==="u"&&p(Kp()?"Sound off":"Sound on"),M.key==="k"&&p("Music: "+Ou()),M.key==="g"&&(i.look=(i.look+1)%n.length,p("Look: "+n[i.look])),M.key==="j"&&(g.spot={...l[d=(d+1)%l.length]},a(),t.have=!1),M.key==="Escape"&&(w.open?w.show(!1):i.pause=!i.pause),M.key==="h"&&(P=2,S.hidden=!S.hidden)}),addEventListener("keyup",M=>{b.delete(M.code),A(),M.code.startsWith("Arrow")&&(xt.at[M.code.slice(5).toLowerCase()]=xt.now)}),addEventListener("blur",()=>{b.clear(),Hp(),A()}),Jn&&(S.innerHTML="Left thumb: slide to lean, up to push, down to brake<br>Right thumb: hold, then let go to pop. Slide it and let go for a trick<br>In the air, hold right and pull sideways to slide on an edge"),qp({wake:Gr,again:o,read:()=>A(),help:S,buttons:[["Again",o],["Map",()=>w.show(!0)],["Place",()=>{g.spot={...l[d=(d+1)%l.length]},a(),t.have=!1}],["Light",()=>{i.hour=i.hour==="night"?"afternoon":"night"}],["Weather",m],["Filmer",c],["Music",()=>p("Music: "+Ou())],["Speed",()=>{h.hidden=!h.hidden}]]}),{map:w,busy:()=>w.open||!h.hidden,pn:h,sl:f,ms:u,readPad:()=>{let M=[...navigator.getGamepads()].find(O=>O&&O.mapping==="standard");if(!M){y&&(y=null,A());return}let _=O=>M.buttons[O]?.pressed,T=M.axes[0],L=M.axes[2],E=M.axes[3],z=y||{};A(),Math.abs(T)>.14&&(xt.steer=T),_(0)&&(xt.push=!0),_(1)&&(xt.brake=!0),(E>.55||z.down&&E>.25)&&(xt.crouch=!0),(z.down&&!xt.crouch||g.mode==="air"&&g.airT<.12)&&Math.abs(L)>.4&&(xt.at[L<0?"left":"right"]=xt.now),_(4)&&(xt.spin=-1),_(5)&&(xt.spin=1),["up","down","left","right"].forEach((O,U)=>{_(12+U)&&(xt.on[O]=!0,xt.at[O]=xt.now)}),_(3)&&!z.y&&o(),y={down:xt.crouch&&!b.has("Space"),y:_(3)}},readKeys:A,tell:p,hasPad:()=>!!y}}var C2=[[0,"M4 34 C16 30 26 24 30 10 C36 14 38 20 37 26 C48 14 46 -8 34 -30 C58 -18 70 2 66 24 C74 18 78 8 76 -4 C90 8 94 20 92 28 L118 24 L112 64 L80 62 L74 176 L38 170 L46 62 L8 70 Z"],[112,"M10 30 C22 24 28 12 24 -4 C38 4 42 14 42 22 C52 10 52 -4 46 -18 C66 -6 74 12 72 26 C96 28 108 44 106 66 C104 86 94 98 80 104 L112 170 L74 176 L52 114 L48 172 L12 170 Z M50 56 L48 88 C62 90 70 84 71 72 C72 60 64 55 50 56 Z"],[222,"M36 34 C46 26 50 14 44 -6 C56 2 60 10 60 18 C72 0 70 -22 58 -46 C84 -30 96 -4 90 24 L118 172 L80 176 L75 140 L46 140 L36 174 L0 168 Z M62 70 L52 112 L71 112 Z"],[340,"M98 34 L92 70 C78 62 60 60 52 64 C44 69 48 76 60 81 C88 92 106 106 104 134 C102 164 74 180 44 176 C28 174 12 168 2 160 L10 122 C26 136 48 142 60 137 C70 132 66 124 54 119 C28 109 10 96 12 70 C14 48 26 38 40 32 C50 26 52 12 44 -4 C60 4 66 14 66 24 C76 14 76 2 72 -10 C88 2 98 18 98 34 Z"],[452,"M8 30 C22 24 28 10 22 -12 C40 0 48 14 46 30 L42 84 L74 84 L78 30 C84 18 82 0 70 -26 C96 -10 108 10 106 32 C116 26 122 16 122 4 C134 18 136 30 130 42 L112 178 L70 172 L74 122 L40 120 L36 172 L0 176 Z"]],P2=()=>`<svg viewBox="-14 -58 616 250" role="img" aria-label="Trash">${C2.map(([i,t],e)=>`<path transform="translate(${i} ${[6,0,-4,0,6][e]}) rotate(${[-3,-1,0,1,3][e]} 55 90)" d="${t}"/>`).join("")}</svg>`,On=(i,t=1)=>`<b class="${t?"on":""}">${i}</b>`,Hr=(i,t,e,n=0)=>`<svg class="hand" viewBox="0 0 220 110"><rect x="2" y="2" width="216" height="106" rx="14"/><path class="mid" d="M110 10V100"/><circle cx="${i?165:55}" cy="55" r="${n?24:15}"/>${t||e?`<path class="go" d="M${i?165:55} 55 l${t*34} ${e*34} m${-t*9-e*6} ${-e*9-t*6} l${t*9+e*6} ${e*9+t*6} l${-t*9+e*6} ${-e*9+t*6}"/>`:""}</svg>`,Uo=[["Push",On("W")+On("S"),"W pushes. S brakes.",Hr(0,0,-1),"Left thumb. Slide up to push, down to brake."],["Lean",On("A")+On("D"),"A and D steer.",Hr(0,1,0),"Left thumb. Slide sideways to steer."],["Pop",On("Space"),"Hold it, then let go. That is an ollie.",Hr(1,0,0,1),"Right thumb. Hold, then let go. That is an ollie."],["Tricks",On("Space")+On("\u2190")+On("\u2192")+On("\u2193")+On("\u2191"),"Press an arrow as you let go of Space. Left kickflip, right heelflip, down shuvit, up 360 shuvit.",Hr(1,-1,0),"Right thumb. Hold, slide, let go. Left kickflip, right heelflip, down shuvit, up 360 shuvit."],["Slide",On("Q")+On("E"),"In the air, hold Q or E near an edge.",Hr(1,1,0),"In the air, hold the right thumb and pull sideways near an edge."],["Fall over",On("R"),"You will, and you get up where you fell. R does it sooner.",Hr(1,0,0,1),"You will. Tap to get back up."]],I2=`#open{position:fixed;inset:0;z-index:9;display:grid;place-items:center;cursor:pointer;touch-action:manipulation;-webkit-user-select:none;user-select:none;-webkit-tap-highlight-color:transparent;background:radial-gradient(circle,#0003,#000a)}#open svg[role]{width:min(66vw,96vh,760px);overflow:visible;fill:#0000;stroke:#fff;stroke-width:5;stroke-linejoin:round}#open{transition:opacity .45s}#open svg[role]{transition:transform .45s ease-in}#open.off{opacity:0;pointer-events:none}#open.off svg[role]{transform:scale(1.12)}#open .go{position:absolute;left:0;right:0;margin:0;display:flex;gap:12px;align-items:center;justify-content:center;top:calc(50% + min(14vw,20vh,160px));font-size:16px;color:#fff}#open .go svg{width:30px;height:46px;fill:none;stroke:#fff;stroke-width:2;stroke-linecap:round;stroke-linejoin:round;animation:slide 1.6s ease-in-out infinite}#open .go.no{animation:no .3s}@keyframes slide{0%{transform:translateY(7px);opacity:0}35%,65%{opacity:1}100%{transform:translateY(-7px);opacity:0}}@keyframes no{25%{transform:translateX(-7px)}75%{transform:translateX(7px)}}@media (prefers-reduced-motion:reduce){#open .go *{animation:none}}
#open.back{pointer-events:none;background:radial-gradient(circle,#0002,#0007);animation:come .6s}#open.back.held{pointer-events:auto}#open.back #noob{pointer-events:auto}@keyframes come{from{opacity:0}}
#noob{position:absolute;bottom:calc(env(safe-area-inset-bottom) + 18px);left:50%;transform:translateX(-50%);font:inherit;font-size:13px;color:#fff;background:none;border:1.5px solid #fff;border-radius:99px;padding:9px 22px;min-height:40px;cursor:pointer}body.menu #by{z-index:10}@media (min-width:761px) and (max-width:1900px){#noob{bottom:76px}}@media (min-width:761px) and (max-width:1900px) and (max-height:620px),(min-width:761px) and (max-width:1000px){#noob{left:auto;right:calc(env(safe-area-inset-right) + 18px);bottom:108px;transform:none}}@media (min-width:761px) and (max-width:1000px){body.menu:not(.phone) #cam{bottom:160px}}@media (max-width:760px){#open svg[role],#open .go{transition:transform .45s ease-in,opacity .35s}body:has(#by.on) #open svg[role],body:has(#by.on) #open .go{opacity:.15}}#noob:focus-visible,#guide button:focus-visible{outline:2px solid #fff;outline-offset:3px}
#guide{width:min(88vw,430px);text-align:center;color:#fff;background:#000c;border:1px solid #fff5;border-radius:6px;padding:26px 24px 20px;box-sizing:border-box;cursor:default}#guide h2{font-size:26px;line-height:1.1;margin:0 0 18px}#guide .k{min-height:112px;display:flex;gap:8px;align-items:center;justify-content:center}#guide b{min-width:44px;height:44px;box-sizing:border-box;padding:0 12px;line-height:42px;border:1px solid #fff;border-radius:5px;font-size:17px;font-weight:500}#guide .t{font-size:16px;line-height:1.45;min-height:70px;margin:16px 0 14px;position:static;opacity:1}#guide .n{display:flex;justify-content:space-between;align-items:center}#guide button{font:inherit;font-size:14px;color:#fff;background:none;border:1.5px solid #fff;border-radius:99px;padding:10px 18px;min-width:88px;cursor:pointer}#guide button.q{border-color:#0000;opacity:.8}.hand{width:220px;fill:none;stroke:#fff8;stroke-width:2}.hand circle{fill:#fff;stroke:none}.hand .go{stroke:#fff;stroke-width:3}`;function jp({wake:i,reset:t,set:e,busy:n}){let s=new URLSearchParams(location.search),r={open:!0,start:()=>{},noob:()=>{}};if(s.has("go"))return r.open=!1,r;let a=document.createElement("style");a.textContent=I2,document.head.append(a);let o=document.createElement("div");o.id="open",document.body.append(o);let c=0,h=!1,f=performance.now();document.getElementById("help").hidden=!0;let u=document.getElementById("bar");u&&(u.style.visibility="hidden");let l=-1,d=0,v=E=>document.body.classList.toggle("menu",E),x=E=>!!E.target?.closest?.("#by"),p=()=>{l=-1,v(r.open||e.pause),o.innerHTML=P2()+`<p class="go"><svg viewBox="0 0 22 34" role="img" aria-label="${Jn?"Slide up to go":"Up arrow or W to go forward"}"><path d="M11 32V3M3 11l8-8 8 8"/></svg></p><button id="noob">Noob</button>`,o.querySelector("button").onclick=E=>{E.stopPropagation(),r.noob()}},m=()=>{h=!1,v(!1),f=performance.now(),o.classList.add("off"),clearTimeout(c),c=setTimeout(()=>o.remove(),500),u&&(u.style.visibility="")};r.start=()=>{r.open&&(r.open=!1,m(),cancelAnimationFrame(d),i(),e.pause=!1,removeEventListener("keydown",P,!0),g.mode!=="ground"&&t())};let S=()=>{if(!r.open)return;r.start();let E=z=>dispatchEvent(new KeyboardEvent(z,{code:"KeyW",key:"w"}));E("keydown"),setTimeout(()=>E("keyup"),450)},b=()=>{let E=o.querySelector(".go");E&&(E.classList.remove("no"),E.offsetWidth,E.classList.add("no"))},y=E=>{l=E,v(!1);let[z,O,U,X,B]=Uo[E];o.innerHTML=`<div id="guide"><h2>${z}</h2><div class="k">${Jn?X:O}</div><p class="t">${Jn?B:U}</p><div class="n"><button class="q">${E?"Back":"Close"}</button><span>${E+1} / ${Uo.length}</span><button>${E<Uo.length-1?"Next":"Skate"}</button></div></div>`;let[st,ct]=o.querySelectorAll("button");st.onclick=ft=>{ft.stopPropagation(),E?y(E-1):p()},ct.onclick=ft=>{ft.stopPropagation(),E<Uo.length-1?y(E+1):S()},ct.focus({preventScroll:!0})};r.noob=()=>{i(),h&&(h=!1,r.open=!0,e.pause=!1,o.className="",addEventListener("keydown",P,!0),A()),y(0)};let P=E=>{if(E.metaKey||E.ctrlKey||E.altKey||/^(Tab|Shift|Meta|Control|Alt)/.test(E.key))return;let z=document.activeElement,O=E.key==="Enter"||E.code==="Space";if(l<0&&(z?.id==="noob"||x(E))&&O){E.stopImmediatePropagation();return}if(l<0&&E.code==="KeyW"){r.start();return}if(E.preventDefault(),E.stopImmediatePropagation(),!E.repeat){if(l<0){E.key==="ArrowUp"?S():b();return}E.key==="Escape"?p():E.key==="ArrowLeft"||E.key==="Backspace"?l?y(l-1):p():O&&z?.closest("#guide")?z.click():l<Uo.length-1?y(l+1):S()}};addEventListener("keydown",P,!0);let w=-1;o.addEventListener("pointerdown",E=>{w=l<0&&!E.target.closest("button")?E.clientY:-1}),o.addEventListener("pointermove",E=>{!h&&w>=0&&w-E.clientY>18&&(w=-1,S())}),o.style.touchAction="none",o.addEventListener("click",()=>{h?(e.pause=!1,m()):l<0&&S()});let A=()=>{d=requestAnimationFrame(A);for(let E of navigator.getGamepads?.()||[])if(E&&l<0&&E.buttons.some(z=>z.pressed)){S();return}};A(),p();let I=new Set,M=()=>{h=!0,clearTimeout(c),p(),o.className=e.pause?"back held":"back",document.body.append(o),u&&(u.style.visibility="hidden"),document.getElementById("help").hidden=!0},_=/^(Key[WASDQER]|Arrow.*|Space|Enter)$/;addEventListener("keydown",E=>{if(I.add(E.code),f=performance.now(),h&&x(E)&&/^(Space|Enter)$/.test(E.code)){E.stopImmediatePropagation();return}if(!(!h||E.metaKey||E.ctrlKey||E.altKey||E.target?.id==="noob"&&/^(Space|Enter)$/.test(E.code))){if(e.pause){if(!_.test(E.code))return;e.pause=!1}m()}},!0),addEventListener("keyup",E=>{I.delete(E.code),f=performance.now()},!0),addEventListener("blur",()=>I.clear());let T=0;addEventListener("pointerdown",E=>{T++,f=performance.now(),h&&!e.pause&&!E.target.closest?.("#noob")&&m()},!0);for(let E of["pointerup","pointercancel"])addEventListener(E,()=>{T=Math.max(0,T-1),f=performance.now()},!0);let L=()=>{if(r.open){f=performance.now();return}if(h&&!e.pause&&o.classList.contains("held")){m();return}let E=[...navigator.getGamepads?.()||[]].some(z=>z&&(z.buttons.some(O=>O.pressed)||z.axes.some(O=>Math.abs(O)>.3)));if(document.hidden||I.size||T||E||n?.()||!e.pause&&g.mode!=="ground"){f=performance.now(),h&&(n?.()||E&&!e.pause)&&m();return}if(h){e.pause!==o.classList.contains("held")&&(e.pause?(o.classList.add("held"),v(!0)):m());return}(e.pause||performance.now()-f>3e3)&&M()};return setInterval(L,100),addEventListener("keydown",L),r}var tm={0:"ehhhhhe",1:"464444e",2:"eh8421v",3:"v848ghe",4:"8ca9v88",5:"v1fgghe",6:"c21fhhe",7:"vg84222",8:"ehhehhe",9:"ehhug86",A:"ehhvhhh",B:"fhhfhhf",C:"eh111he",D:"79hhh97",E:"v11f11v",F:"v11f111",G:"eh1thhu",J:"s888896",L:"111111v",M:"hrllhhh",N:"hhjlphh",O:"ehhhhhe",P:"fhhf111",R:"fhhf59h",S:"u11eggf",T:"v444444",U:"hhhhhhe",V:"hhhhha4",Y:"hhha444",":":"0440440",".":"0000066","/":"0g84210"," ":"0000000"},L2="JAN FEB MAR APR MAY JUN JUL AUG SEP OCT NOV DEC".split(" "),Vu=i=>String(Math.floor(i)).padStart(2,"0");function em({set:i,start:t}){let e=document.createElement("canvas"),n=Jn?300:400,s=n*3/4,r=3,a=e.getContext("2d");e.width=n*r,e.height=s*r,e.id="osd",e.setAttribute("aria-hidden","true");let o=document.createElement("style");o.textContent="#osd{position:absolute;inset:0;margin:auto;width:min(100vw,133.333vh);height:auto;aspect-ratio:4/3;pointer-events:none;opacity:.92}#osd[hidden]{display:none}#cam{position:fixed;right:10px;bottom:10px;z-index:10;width:40px;height:32px;padding:0;display:grid;place-items:center;background:none;border:0;color:#fff;opacity:.45;cursor:pointer;transition:opacity .2s}#cam:hover,#cam:focus-visible,#cam[aria-pressed=true]{opacity:1}#cam:focus-visible{outline:2px solid #fff;outline-offset:1px;border-radius:6px}#cam svg{width:26px;height:18px;fill:none;stroke:currentColor;stroke-width:1.6;stroke-linejoin:round}body.phone #cam{bottom:auto;top:calc(env(safe-area-inset-top) + 48px);width:44px;height:44px}@media (orientation:landscape){body.phone #cam{right:auto;left:calc(env(safe-area-inset-left) + 6px);top:6px}}#cam circle{stroke:none;fill:currentColor}#cam[aria-pressed=true] circle{fill:#ff3b30}",document.head.append(o),document.getElementById("c").after(e);let c=(y,P,w,A=!1)=>{A&&(P-=y.length*6-1);for(let I of y){let M=tm[I]||tm[" "];for(let _=0;_<7;_++){let T=parseInt(M[_],32);for(let L=0;L<5;L++)T>>L&1&&a.rect((P+L)*r,(w+_)*r,r,r)}P+=6}},h=(y,P="#fff")=>{for(let[w,A]of[[r*.9,"#000b"],[0,P]])a.save(),a.translate(w,w),a.beginPath(),y(),a.fillStyle=A,a.fill(),a.restore()},f=!1,u=0,l=performance.now(),d="",v=n*.13,x=s*.1,p=()=>{let y=performance.now(),P=(y-l)/1e3;l=y;let w=i.pause||t.open;if(!f)return;!w&&!document.hidden&&P<2&&(u+=P);let A=i.hour==="night",I=(A?22*60+14:15*60+52)+Math.floor(u/60),M=new Date,_=Math.floor(I/60)%24,T=`${_<12?"AM":"PM"} ${String(_%12||12).padStart(2," ")}:${Vu(I%60)}`,L=`${L2[M.getMonth()]} ${String(M.getDate()).padStart(2," ")} ${M.getFullYear()}`,E=`${Math.floor(u/3600)}:${Vu(u/60%60)}:${Vu(u%60)}`,z=w||y%1200<750,O=Math.max(1,4-Math.floor(u/600)),U=[T,L,E,z,w,O].join();U!==d&&(d=U,a.clearRect(0,0,e.width,e.height),w?h(()=>{a.rect((v+1)*r,x*r,2*r,7*r),a.rect((v+5)*r,x*r,2*r,7*r),c("PAUSE",v+12,x)}):(z&&h(()=>a.arc((v+4)*r,(x+3.5)*r,3.4*r,0,7),"#ff2a20"),h(()=>c("REC",v+12,x))),h(()=>{c(E,n-v,x,!0),c("SP",n-v-22,x+12,!0);let X=n-v-17,B=x+12;a.rect(X*r,B*r,15*r,r),a.rect(X*r,(B+6)*r,15*r,r),a.rect(X*r,(B+1)*r,r,5*r),a.rect((X+14)*r,(B+1)*r,r,5*r),a.rect((X+15)*r,(B+2)*r,r,3*r);for(let At=0;At<O;At++)a.rect((X+2+At*3)*r,(B+2)*r,2*r,3*r);c(T,v,s-x-19),c(L,v,s-x-7);let st=n*.27,ct=s*.27,ft=9;for(let[At,Ft]of[[-1,-1],[1,-1],[-1,1],[1,1]]){let tt=n/2+At*(n/2-st),K=s/2+Ft*(s/2-ct);a.rect(Math.min(tt,tt-At*ft)*r,K*r,ft*r,r*.8),a.rect(tt*r,Math.min(K,K-Ft*ft)*r,r*.8,ft*r)}}))},m=document.createElement("button");m.id="cam",m.innerHTML='<svg viewBox="0 0 26 18" aria-hidden="true"><rect x="1" y="2" width="16" height="14" rx="3"/><path d="M17 8l7-4v10l-7-4"/><circle cx="6" cy="7" r="2.2"/></svg>',m.setAttribute("aria-label","Camera mode"),m.title="Camera mode (O)";let S=(y=!f)=>{f=y,e.hidden=!f,d="",m.setAttribute("aria-pressed",String(f));try{localStorage.setItem("trash.camera",f?"1":"")}catch{}f&&(document.getElementById("help").hidden=!0),p()};m.onclick=()=>{S(),m.blur()},document.body.append(m),addEventListener("keydown",y=>{y.key.toLowerCase()==="o"&&!y.repeat&&!y.metaKey&&!y.ctrlKey&&!t.open&&S()}),setInterval(p,120);let b="";try{b=localStorage.getItem("trash.camera")||""}catch{}return S(!!b),{turn:S,get on(){return f},get tape(){return u}}}var Ws=new URLSearchParams(location.search),zc=Ws.has("test"),Yt={src:.34,wet:.62,fog:1,decay:1.45,burn:1,dirt:1.35,plants:1,blur:1,ca:.055,drops:.35,trip:zc?0:1,sides:zc?0:1,noise:1.15,expo:1,hour:"afternoon",sky:"wet",lamp:1,rigid:0,circle:.565,angle:68,tape:1,look:0,mirror:.5,shot:"follow",slow:1,pause:!1};for(let[i,t]of Ws)i in Yt&&(Yt[i]=isNaN(+t)?t:+t);var D2=1440,nm=720,im=540,om=new URL(import.meta.url).search,Wr=async i=>{let t=await fetch(i+om);if(!t.ok)throw Error(i+" is missing ("+t.status+")");return t.arrayBuffer()},sm=()=>new Promise(i=>setTimeout(i,0));async function U2(){let i=document.getElementById("say"),t=Q=>{window.stage=Q},e=document.getElementById("c");t("graphics");let n=new Pa({canvas:e,antialias:!1,alpha:!1,depth:!1,stencil:!1,powerPreference:"high-performance"}),s=n.getContext();e.addEventListener("webglcontextlost",Q=>{Q.preventDefault(),window.stopped?.("the phone took the graphics away")}),n.outputColorSpace=ls,n.toneMapping=gi,n.setPixelRatio(1),n.setSize(nm,im,!1),n.autoClear=!0,n.info.autoReset=!1,t("files");let[r,a,o,c,h,f,u,l]=await Promise.all([Wr("street-lite.bin"),Wr("skater-lite.bin"),Wr("board.bin"),Wr("clothes-lite.bin"),Wr("hands-lite.bin"),Wr("face-lite.bin"),rm("skin.webp"),rm("sun-winter.png","none")]);t("street");let d=new br,v=new yr,x=new Ee(new se().setAttribute("position",new ce([-1,-1,0,3,-1,0,-1,3,0],3)));x.frustumCulled=!1,d.add(x);let p=(Q,_t,Pt={},Jt={})=>new Ba({glslVersion:va,vertexShader:"precision highp float;"+Q,fragmentShader:_t,uniforms:Pt,...Jt}),m=(Q,_t)=>p(md,Q,_t,{depthTest:!1,depthWrite:!1}),S=(Q,_t,Pt=0)=>{x.material=Q,n.setRenderTarget(_t,Pt),n.render(d,v)},b=(Q,_t,Pt={})=>new Ln(Q,_t,{depthBuffer:!1,type:In,format:gn,colorSpace:ii,minFilter:qe,magFilter:qe,generateMipmaps:!1,...Pt}),y={generateMipmaps:!0,minFilter:pi},P=new ba(512,512,16,{depthBuffer:!1});Object.assign(P.texture,{type:In,format:gn,minFilter:qe,magFilter:qe,wrapS:as,wrapT:as,generateMipmaps:!1,anisotropy:4});for(let Q=0;Q<16;Q++){Q===15&&(P.texture.generateMipmaps=!0,P.texture.minFilter=pi);let _t=m(xd(Q),{});S(_t,P,Q),_t.dispose(),Q%4===3&&await sm()}n.setRenderTarget(null);{let Q=n.properties.get(P.texture);s.activeTexture(s.TEXTURE0),s.bindTexture(s.TEXTURE_2D_ARRAY,Q.__webglTexture),s.generateMipmap(s.TEXTURE_2D_ARRAY),s.texParameteri(s.TEXTURE_2D_ARRAY,s.TEXTURE_MIN_FILTER,s.LINEAR_MIPMAP_LINEAR);let _t=s.getExtension("EXT_texture_filter_anisotropic");_t&&s.texParameterf(s.TEXTURE_2D_ARRAY,_t.TEXTURE_MAX_ANISOTROPY_EXT,4),s.bindTexture(s.TEXTURE_2D_ARRAY,null),n.state.reset()}let w=b(256,128,{...y,wrapS:as}),A=b(1024,512,{wrapS:as}),I=b(6,1),M=(Q,_t={})=>{let Pt=new vn(Q);return Object.assign(Pt,{flipY:!1,colorSpace:ii,generateMipmaps:!1,minFilter:qe,needsUpdate:!0,..._t}),Pt},_=M(l),T=M(u,{...y,anisotropy:4,flipY:!0}),L=(()=>{let Q=document.createElement("canvas");return Q.width=Q.height=1024,Q.getContext("2d").drawImage(Sp(),0,0,1024,1024),M(Q,y)})(),E=Zd(new Uint8Array(r)),z=new DataView(E.buffer,E.byteOffset),O=z.getUint32(0,!0),U=JSON.parse(new TextDecoder().decode(E.subarray(4,4+O))),X=E.byteOffset+4+O,B=E.buffer,[st,ct,ft,At]=U.vol,Ft=new uo(new Uint8Array(B,X+st,ct*ft*At*4),ct,ft,At);Object.assign(Ft,{format:gn,type:In,minFilter:qe,magFilter:qe,unpackAlignment:1,needsUpdate:!0});let tt=new Ln(512,512,{depthBuffer:!0,minFilter:fn,magFilter:fn});tt.depthTexture=new _r(512,512,Oi),tt.depthTexture.compareFunction=Xa,tt.depthTexture.minFilter=tt.depthTexture.magFilter=qe;let K=Q=>({value:Q}),pt=new N,it={cam:K(new N),S:K(pt),SUN:K(new N),amb:K(Array.from({length:6},()=>new N)),night:K(0),snow:K(0),mood:K(0),fogk:K(1),cl:K(0),key:K(new Me),area:K(new Me(...U.area)),shade:K(_),env:K(w.texture),near:K(tt.depthTexture),mn:K(new re),vol:K(Ft),tiles:K(P.texture),time:K(0),f:K(400),wet:K(0),ru:K(new Me)},Mt=(Q,_t,Pt={},Jt={})=>p(Q,_t,{...it,...Pt},{side:Hn,...Jt}),Ot="",Nt=Ka.afternoon,ue=m(yd,{S:it.S,night:it.night,mood:it.mood,res:K(new Ct),street:K(0)}),Zt=m(_d,{env:it.env}),mt=()=>{let Q=Yt.hour+Yt.sky;if(Q===Ot)return;Ot=Q;let _t=Vi[Yt.sky]||Vi.wet;Nt=Kd(Yt.hour,Yt.sky),pt.copy(Nt.sun),it.SUN.value.set(Nt.light[0],Nt.light[1],Nt.light[2]),it.night.value=Nt.light[3],it.snow.value=_t.snow,it.mood.value=_t.mood,F.visible=!!_t.snow;for(let[Jt,pe]of[[w,1],[A,0]])ue.uniforms.res.value.set(Jt.width,Jt.height),ue.uniforms.street.value=pe,S(ue,Jt);S(Zt,I);let Pt=new Uint8Array(24);n.readRenderTargetPixels(I,0,0,6,1,Pt),it.amb.value.forEach((Jt,pe)=>Jt.set((Pt[pe*4]/255)**2*4,(Pt[pe*4+1]/255)**2*4,(Pt[pe*4+2]/255)**2*4)),n.setRenderTarget(null)},V=new br;V.matrixWorldAutoUpdate=!0;let Ve=Mt($a,jh),jt=Mt($a,Md),ee=Mt($a,wd),Bt=Mt(Sd,Td,{names:K(L)}),fe=[Ve,jt,ee,Bt],zt=new Map;for(let Q of U.cells){let _t=Q.m===3?24:16,Pt=Q.n,Jt=new DataView(B,X+Q.at,Pt*_t),pe=new Int16Array(Pt*4),Vt=new Int8Array(Pt*4),Qt=new Uint8Array(Pt*4),me=new Uint8Array(Pt*4),We=Q.m===3?new Uint16Array(Pt*4):null;for(let Be=0;Be<Pt;Be++){let jn=Be*_t;for(let Ze=0;Ze<3;Ze++)pe[Be*4+Ze]=Jt.getInt16(jn+Ze*2,!0),Vt[Be*4+Ze]=Jt.getInt8(jn+8+Ze);for(let Ze=0;Ze<4;Ze++)Qt[Be*4+Ze]=Jt.getUint8(jn+12+Ze);if(me[Be*4]=Jt.getUint8(jn+6),me[Be*4+1]=Jt.getUint8(jn+7),We)for(let Ze=0;Ze<3;Ze++)We[Be*4+Ze]=Jt.getUint16(jn+16+Ze*2,!0)}let Oe=new se,xe=(Be,jn,Ze)=>{let mm=new Dn(jn,4);Oe.setAttribute(Be,new An(mm,Ze,0,!0))};xe("position",pe,3),xe("normal",Vt,3),xe("color",Qt,4),xe("kind",me,2),We&&xe("rp",We,3),Oe.setIndex(new kt(Q.b?new Uint32Array(B.slice(X+Q.ix,X+Q.ix+Q.i*4)):new Uint16Array(B.slice(X+Q.ix,X+Q.ix+Q.i*2)),1)),Oe.boundingSphere=new vi(new N,Math.hypot(...[0,1,2].map(Be=>(Q.hi[Be]-Q.lo[Be])/2))/Q.s);let cn=new Ee(Oe,fe[Q.m]);cn.position.fromArray(Q.o),cn.scale.setScalar(Q.s),cn.updateMatrixWorld(),cn.matrixAutoUpdate=!1,V.add(cn);let _s=zt.get(Q.key);_s||zt.set(Q.key,_s={box:new si(new N(...Q.lo),new N(...Q.hi)),m:[null,null]}),_s.m[Q.lod]=cn}await sm();let D=Q=>{for(let _t of zt.values()){let Pt=_t.box.distanceToPoint(C.position)<Q,Jt=Pt?_t.m[0]:_t.m[1];for(let pe of _t.m)pe&&(pe.visible=pe===Jt,pe.renderOrder=2+Math.min(40,Math.floor(_t.box.distanceToPoint(C.position)/6)))}};{let Q=p(bd.replace("uniform mat4 modelMatrix","in mat4 instanceMatrix; uniform mat4 modelMatrix"),jh,it,{side:Hn});U.trees.forEach(([_t,Pt,Jt,pe],Vt)=>{let Qt=new se,me=new Dn(new Float32Array(B,X+_t,Pt*6),6);Qt.setAttribute("position",new An(me,3,0)),Qt.setAttribute("normal",new An(me,3,3)),Qt.setIndex(new kt(new Uint16Array(B,X+Jt,pe),1));let We=U.place.filter(xe=>xe[0]===Vt),Oe=new La(Qt,Q,We.length);We.forEach((xe,cn)=>Oe.setMatrixAt(cn,new re().compose(new N(xe[1],xe[2],xe[3]),new we().setFromEuler(new Tn(0,xe[4],0)),new N(xe[5],xe[6],xe[7])))),Oe.frustumCulled=!1,V.add(Oe)})}let R=new mo(new se().setAttribute("position",new kt(new Float32Array(B,X+U.pts[0],U.pts[1]*3),3)),Mt(Ud,Nd));R.frustumCulled=!1,V.add(R);let Z=Mt(nu,Ld,{leaf:K(M(Pp(512),{...y,premultiplyAlpha:!1}))}),rt=Ip(.42).map(Q=>{let _t=new Ee(Q,Z);return Q.computeBoundingSphere(),V.add(_t),_t});{let Q=new Ee(_u().glass,Mt(nu.replace("*.02","*0."),Dd));Q.geometry.computeBoundingSphere(),V.add(Q)}let F=(()=>{let Q=new Float32Array(7200),_t=5;for(let Jt=0;Jt<Q.length;Jt++)Q[Jt]=(_t=_t*16807%2147483647)/2147483647;let Pt=new mo(new se().setAttribute("position",new kt(Q,3)),Mt(zd,Fd,{},{transparent:!0,depthWrite:!1,blending:Va,blendSrc:ao,blendDst:co,blendSrcAlpha:Ga,blendDstAlpha:Ha}));return Pt.frustumCulled=!1,Pt.renderOrder=5,V.add(Pt),Pt})(),k=b(8,8,{...y,depthBuffer:!0}),et=b(8,8,{...y,depthBuffer:!0,samples:Ws.has("msaa")?+Ws.get("msaa"):4}),j=Array.from({length:8},()=>new Me),ot={mir:K(k.texture),mv:K(new re),mh:K(0),balls:K(j)},Et=ap(),at=[Et.pave,Et.tar].map((Q,_t)=>{let Pt=new Ee(Q,Mt(Ad,Ed,{...ot,tar:K(_t)}));return Pt.frustumCulled=!1,V.add(Pt),Pt}),dt=new wc;{let Q=new Ee(dt.g,Mt(Rd,Cd,{},{transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2,blending:Va,blendSrc:Vh,blendDst:kh,blendSrcAlpha:Ga,blendDstAlpha:Ha}));Q.frustumCulled=!1,V.add(Q),at.push(Q)}let Rt=new Ee(new Us(390,32,16),Mt(iu,Od,{dome:K(A.texture)},{depthWrite:!1}));Rt.renderOrder=99;let yt=new Ee(new se,Mt(iu,Bd));yt.renderOrder=-9,yt.frustumCulled=!1,yt.matrixAutoUpdate=!1,yt.visible=!1,V.add(yt);let wt="",$t=Q=>{yt.matrix.copy(Q.matrixWorld),yt.matrixWorld.copy(Q.matrixWorld)};Rt.frustumCulled=!1,V.add(Rt),Lp();let Ht=Q=>{if(Q.attributes.kind)return Q;let _t=Q.attributes.position.count,Pt=Q.attributes.vc.array,Jt=new Uint8Array(_t*4),pe=new Uint8Array(_t*4);for(let Vt=0;Vt<_t;Vt++){let Qt=wp(13,Pt[Vt*2],0,0);for(let me=0;me<3;me++)Jt[Vt*4+me]=Math.sqrt(Qt[me+1])*255;Jt[Vt*4+3]=255,pe[Vt*4]=Qt[0],pe[Vt*4+1]=Qt[4]*255}return Q.setAttribute("color",new kt(Jt,4,!0)),Q.setAttribute("kind",new kt(pe,4,!0)),Q},le=new vc((Q,_t)=>{let Pt=new Ee(Ht(Q),Ve);return(_t||V).add(Pt),Pt},V),H=new _c;H.big=1.45;{let Q=new Ee(Ht(H.g),Ve);Q.frustumCulled=!1,V.add(Q)}t("skater");let vt=new Uint32Array(a,0,2)[0],Y=new Uint32Array(a,0,2)[1],nt=new Rc(new Float32Array(a,8,63)),ht=new se,lt=40;{let Q=(Qt,me,We,Oe,xe,cn)=>ht.setAttribute(Qt,new An(new Dn(me,xe),Oe,We,cn)),_t=a.slice(260,260+vt*lt),Pt=new Int16Array(_t),Jt=new Int8Array(_t),pe=new Uint8Array(_t);Q("position",Pt,0,3,20,!0),Q("rp",Pt,8,3,20,!0),Q("normal",Jt,24,3,40,!0),Q("bi",pe,32,4,40,!1),Q("wt",pe,36,4,40,!0);let Vt=new Uint8Array(vt*4);for(let Qt=0;Qt<vt;Qt++)Vt[Qt*4]=pe[Qt*lt+27],Vt[Qt*4+1]=pe[Qt*lt+31];ht.setAttribute("vc",new An(new Dn(Vt,4),2,0,!0)),ht.setIndex(new kt(new Uint16Array(a.slice(260+vt*lt,260+vt*lt+Y*2)),1))}let Ut=K(0),ae={rows:K(nt.rows)},oe=new Ee(ht,Mt(tu,Pd,{...ae,skin:K(T),coat:Ut})),Kt=new Cc(c,!0),ze=new Ee(Kt.geo,oe.material),on=new Pc(h,!0),Bn=new Ee(on.geo,oe.material),Ji=new Ic(f,!0),Qe=new Ee(Ji.geo,oe.material);Bn.frustumCulled=Qe.frustumCulled=!1,oe.frustumCulled=ze.frustumCulled=!1,V.add(oe,ze,Bn,Qe);let qr=Mt(tu,su,ae),No=Mt(eu,su),Ei=new Ke,kn=new Ke,qs=new Ke,Ri=new Ke;V.add(kn),kn.add(Ri),Ri.add(qs),Ri.position.y=-.075;let Xs=jd(o,!0),Xr=Mt(eu,Id),Yr=[],zo=(Q,_t)=>{let Pt=new Ee(Q,Xr);return Pt.frustumCulled=!1,_t.add(Pt),Yr.push(Pt),Pt};zo(Xs.deck,qs);let Fc=Xs.at.map(Q=>{let _t=zo(Xs.wheel,Ri);return _t.position.set(Q[0],Q[1],Q[2]),_t}),C=new un(100,1,.04,900),G=new un(100,1,.04,900),$=new po(-2.6,2.6,2.6,-2.6,.5,60),J=new br,W={have:!1},ut=kp({set:Yt,live:W,body:nt,rig:Ei,boardG:kn,deckG:qs,wheels:Fc,cam:C,dome:Rt,things:le,bits:H,snow:dt}),{F:Tt,shots:Lt,drop:It,bump:Wt,thumb:qt,n1:Dt,sm:he,reset:be,step:Ae,aim:je}=ut,ne=()=>K(new Me),bt={cam:it.cam,night:it.night,time:it.time,scn:K(et.texture),lens:ne(),fx:ne(),th:ne(),thc:ne(),g0:ne(),g1:ne(),g2:ne(),g3:ne(),sa:ne(),res:K(new Ct(nm,im)),tanS:K(new Ct),inv:K(new re),prev:K(new re),expo:K(1),noise:K(1),mode:K(1)},Qn=m(kd,bt),de=()=>{let Q=Yt.circle,_t=Yt.angle*Math.PI/180,Pt=-.006,Jt=.004;bt.lens.value.set(Q,_t,Pt,Jt);let pe=Math.tan(_t),Vt=(.5+Math.abs(Pt))/Q,Qt=(.375+.75*Math.abs(Jt))/Q,me=pe*Math.min(1,Vt)*1.03,We=Math.min(1,Qt)*_t,Oe=Math.max(Math.tan(We),pe*Math.min(1,Qt))*1.03;bt.tanS.value.set(me,Oe);{let Be=[me,Oe,Q,_t].join();if(Be!==wt){wt=Be;let jn=Dp(me,Oe,Q,_t);yt.geometry.dispose(),yt.geometry=jn.g,yt.visible=jn.share>0&&!Ws.has("noveil")}}let xe=Q*D2/_t,cn=Math.round(2*me*xe*Yt.src),_s=Math.round(2*Oe*xe*Yt.src);it.f.value=xe*Yt.src,(et.width!==cn||et.height!==_s)&&(et.setSize(cn,_s),k.setSize(Math.max(64,Math.round(cn*Yt.mirror)),Math.max(48,Math.round(_s*Yt.mirror))));for(let Be of[C,G])Be.near=It.on?.014:.04,Be.fov=2*Math.atan(Oe)*180/Math.PI,Be.aspect=me/Oe,Be.updateProjectionMatrix()},Rn=()=>{let Q=Ei.position,_t=pt.clone();if(it.night.value>.5){let Qt=Math.min(15,Math.max(-3,Math.round((2-Q.z)/18))),me=new N(-2.02,8.1,2-18*Qt);it.key.value.set(me.x,me.y,me.z,1-Math.min(1,Math.max(0,(Math.abs(Q.z-me.z)-7.6)/1.2))),_t.copy(me).sub(new N(Q.x,.4,Q.z)).normalize()}let Pt=new N(Q.x,.9,Q.z);$.position.copy(Pt).addScaledVector(_t,30),$.up.set(0,1,0),$.lookAt(Pt),$.updateMatrixWorld(!0),it.mn.value.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse.copy($.matrixWorld).invert());let Jt=kn.parent,pe=oe.material,Vt=it.near.value;it.near.value=null,J.add(kn,oe,ze,Bn,Qe),oe.material=ze.material=Bn.material=Qe.material=qr;for(let Qt of Yr)Qt.material=No;n.setRenderTarget(tt),n.render(J,$),oe.material=ze.material=Bn.material=Qe.material=pe;for(let Qt of Yr)Qt.material=Xr;Jt.add(kn,oe,ze,Bn,Qe),it.near.value=Vt},hi=new re,tn=new re,xs=0,ve=(Q=1/60)=>{xs++,Kt.update(nt,Q,g.take),nt.hands(),on.update(nt.shape,Q,g.take),Ji.update(nt.X[4],nt.R[4],C.position,!!nt.doll,Q,g.take),n.info.reset(),mt(),de(),je(),Ei.updateMatrixWorld(!0);let _t=it.night.value;it.wet.value=Yt.wet,Ut.value=dt.coat,it.ru.value.set(Yt.decay,Yt.burn,Yt.dirt,Yt.plants);{let Vt=C.matrixWorld.elements;H.face(C.position,new N(Vt[0],Vt[1],Vt[2]),new N(Vt[4],Vt[5],Vt[6]),Yt.sky==="snow"?0:Yt.burn*.8,g.t)}it.fogk.value=Yt.fog*Nt.fog,it.cl.value=Yt.lamp*1.5,it.cam.value.copy(C.position),it.time.value=g.t%1e3;{let Vt=Ja[Qa[Yt.look]][Yt.hour]||Ja[Qa[0]].afternoon;[bt.g0,bt.g1,bt.g2,bt.g3].forEach((xe,cn)=>xe.value.fromArray(Vt,cn*4));let Qt=pt.clone().transformDirection(C.matrixWorldInverse.copy(C.matrixWorld).invert()),me=Math.acos(Math.max(-1,Math.min(1,-Qt.z))),We=bt.lens.value,Oe=me/We.y*We.x/Math.max(1e-4,Math.hypot(Qt.x,Qt.y));bt.sa.value.set(.5+We.z+Qt.x*Oe,.5+We.w-Qt.y*Oe*4/3,me<We.y*1.02&&_t<.5&&it.mood.value!==1?1:0,0)}bt.expo.value=Yt.expo*Nt.expo*(1+Dt(g.t*.5)*.03),bt.noise.value=Yt.noise*Nt.noise*(1+(It.on||Wt.t<1?Tt.kick*2.5:0)),bt.mode.value=Yt.tape;for(let Vt=0;Vt<8;Vt++)j[Vt].copy(nt.balls[Vt]);bt.inv.value.copy(C.matrixWorld);let Pt=new re().set(1/bt.tanS.value.x,0,0,0,0,1/bt.tanS.value.y,0,0,0,0,1,0,0,0,-1,0);hi.multiplyMatrices(Pt,C.matrixWorld.clone().invert());let Jt=!W.have;Jt&&(tn.copy(hi),W.have=!0),bt.prev.value.copy(tn),tn.copy(hi),bt.fx.value.set(Yt.blur*Math.min(1.4,1/60/Math.max(Q,.004))*.8,Yt.ca,Yt.wet?Yt.drops:0,0);{let Vt=qt.t,Qt=he(0,.28,Vt)*(1-he(1.35,1.75,Vt)),me=Math.sin(Vt*9)*.02+Math.sin(Vt*23)*.006;bt.th.value.set(qt.s*(.5-.3*Qt+me),.44-.2*Qt+me*.6,Qt,Vt<1.5?he(.2,.6,Vt):Math.max(0,1-(Vt-1.5)/5)),_t>.5?bt.thc.value.set(.06,.031,.02,qt.s):bt.thc.value.set(.175,.092,.072,qt.s)}Rn();let pe=Math.min(0,Xt(Ei.position.x,Ei.position.z));if(ot.mh.value+=(pe-ot.mh.value)*(Jt?1:Math.min(1,Q*14)),Yt.wet>.05){let Vt=C.matrixWorld.elements,Qt=new N(-Vt[8],-Vt[9],-Vt[10]);G.position.set(C.position.x,2*ot.mh.value-C.position.y,C.position.z),G.up.set(Vt[4],-Vt[5],Vt[6]),G.lookAt(G.position.x+Qt.x,G.position.y-Qt.y,G.position.z+Qt.z),G.updateMatrixWorld(!0),G.matrixWorldInverse.copy(G.matrixWorld).invert(),ot.mv.value.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),D(14);for(let xe of at)xe.visible=!1;for(let xe of rt)xe.visible=!1;let me=F.visible;F.visible=!1;let We=it.f.value;it.f.value*=Yt.mirror;let Oe=ot.mir.value;ot.mir.value=null,it.cam.value.copy(G.position),n.setRenderTarget(k),$t(G),n.render(V,G),it.cam.value.copy(C.position),ot.mir.value=Oe,it.f.value=We,F.visible=me;for(let xe of at)xe.visible=!0;for(let xe of rt)xe.visible=!0}D(42),n.setRenderTarget(et),C.updateMatrixWorld(!0),$t(C),n.render(V,C),S(Qn,null)};be(),de(),t("first picture"),ve();{let Q=s.getError();Q&&console.warn("gl error",Q)}let an=window.X={lite:!0,snow:dt,clothes:Kt,skM:oe,rig:Ei,bits:H,things:le,sun:pt,u:it,lu:bt,scene:V,ground:at,sound:Bu,wake:Gr,cue:$p,events:sn,...ut,set:Yt,S:g,F:Tt,R:n,cam:C,render:ve,input:xt,body:nt,boardG:kn,aim:Q=>{Lt.film=Q,Yt.shot="film"},fresh:()=>{W.have=!1},wait:async()=>{let Q=new Uint8Array(4);s.readPixels(0,0,1,1,s.RGBA,s.UNSIGNED_BYTE,Q)},size:()=>[et.width,et.height],count:()=>n.info.render.triangles,go(Q,_t){Yt.shot=Q,g.spot={x:Math.abs(_t+4)<30?-.7:.1,z:_t+5.5,h:0,v:4.4},g.t=3,g.coast=!0,be();let Pt=0;for(;g.z>_t&&Pt++<2e3;)Ae(1/120);W.have=!1,je(),ve();for(let Jt=0;Jt<2;Jt++)Ae(1/60),ve();g.coast=!1}},ui=[[.5,.5],[.42,.5],[.36,.5],[.31,.45],[.27,.4],[.23,.35],[.19,.3]],Fe=2,dn=[],wn=0,ys=-1,Zr=!1,am=0,$r={on:!zc&&!Ws.has("src")},Fo=Q=>{Fe=Math.max(0,Math.min(ui.length-1,Q)),[Yt.src,Yt.mirror]=ui[Fe],dn=[]};$r.on&&Fo(Ws.has("low")||window.wasKilled?6:2);let cm=Q=>{if(!$r.on||Q>250){dn=[];return}if(dn.push(Q),dn.length<50)return;let _t=dn.slice(8).sort((Jt,pe)=>Jt-pe)[21],Pt=Zr?33.4:16.7;dn=[],_t>Pt*1.15?(wn=0,Fe<ui.length-1?(ys=Fe,Fo(Fe+(_t>Pt*1.7?2:1))):!Zr&&_t>21&&(Zr=!0,ys=-1,Fo(3))):++wn>12&&Fe&&Fe-1!==ys?(wn=0,Fo(Fe-1)):wn>80&&(wn=0,ys=-1)};an.auto=$r;let{pn:lm,ms:hm,readPad:um,readKeys:fm,hasPad:dm,busy:pm}=Qp({set:Yt,live:W,game:ut,looks:Qa,sharp:()=>{$r.on=!1}});if(window.ready?.(),i.hidden=!0,zc){an.ready=!0;return}let Oo=performance.now(),Oc=16.7,Gu=g.take,Bc=0,kc=jp({set:Yt,wake:Gr,reset:be,busy:pm});an.start=kc,an.camera=em({set:Yt,start:kc});let Hu=Q=>{if(requestAnimationFrame(Hu),document.hidden||Zr&&(am^=1))return;cm(Q-Oo);let _t=Math.min(.05,(Q-Oo)/1e3);if(Oc+=(Q-Oo-Oc)*.05,Oo=Q,!Yt.pause){for(kc.open||(um(),Jn&&(dm()||fm(),Wp())),Bc+=_t*Yt.slow;Bc>=1/120;)Ae(1/120),Bc-=1/120;Gu!==g.take&&(W.have=!1,Gu=g.take),Bu()}ve(_t),lm.hidden||(hm.textContent=`light version, ${Oc.toFixed(1)} ms${$r.on?", auto step "+(Fe+1)+" of "+ui.length:""}${Zr?", steady 30":""}, ${et.width} x ${et.height}, ${Math.round(n.info.render.triangles/1e3)}k triangles, ${(g.v*3.6).toFixed(0)} km/h`)};requestAnimationFrame(Hu),an.ready=!0}function rm(i,t){return new Promise((e,n)=>{let s=new Image;s.onload=()=>e(s),s.onerror=()=>n(Error(i+" is missing")),s.src=i+om})}U2().catch(i=>{console.error(i),window.stopped?.(i.message||String(i))});export{Yt as set};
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
