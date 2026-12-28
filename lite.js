var Kp=Object.defineProperty;var Qp=(i,t,e)=>t in i?Kp(i,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):i[t]=e;var et=(i,t,e)=>Qp(i,typeof t!="symbol"?t+"":t,e);var Ah="170";var jp=0,Lu=1,tm=2;var Ff=1,em=2,Ui=3,cs=0,Sn=1,Hn=2,os=0,hr=1,Du=2,Uu=3,Nu=4,Eh=5,Cs=100,nm=101,im=102,sm=103,rm=104,Rh=200,Ch=201,om=202,am=203,io=204,so=205,cm=206,lm=207,hm=208,um=209,fm=210,dm=211,pm=212,mm=213,gm=214,al=0,cl=1,ll=2,pr=3,hl=4,ul=5,fl=6,dl=7,Of=0,vm=1,xm=2,xi=0,ym=1,_m=2,bm=3,Mm=4,wm=5,Sm=6,Tm=7;var Bf=300,mr=301,gr=302,pl=303,ml=304,za=306,ls=1e3,Ls=1001,gl=1002,un=1003,Am=1004;var Uo=1005;var qe=1006,Rc=1007;var gi=1008;var In=1009,kf=1010,Vf=1011,ro=1012,Ph=1013,Oi=1014,vi=1015,po=1016,Ih=1017,Lh=1018,vr=1020,Gf=35902,Hf=1021,Wf=1022,mn=1023,qf=1024,Xf=1025,ur=1026,xr=1027,Dh=1028,Uh=1029,Yf=1030,Nh=1031;var zh=1033,oa=33776,aa=33777,ca=33778,la=33779,vl=35840,xl=35841,yl=35842,_l=35843,bl=36196,Ml=37492,wl=37496,Sl=37808,Tl=37809,Al=37810,El=37811,Rl=37812,Cl=37813,Pl=37814,Il=37815,Ll=37816,Dl=37817,Ul=37818,Nl=37819,zl=37820,Fl=37821,ha=36492,Ol=36494,Bl=36495,Zf=36283,kl=36284,Vl=36285,Gl=36286;var ua=2300,Hl=2301,Cc=2302,zu=2400,Fu=2401,Ou=2402;var Em=3200,Rm=3201;var Cm=0,Pm=1,ri="",Gn="srgb",us="srgb-linear",Fa="linear",Ee="srgb";var Zs=7680;var Bu=519,Im=512,Lm=513,Dm=514,Oa=515,Um=516,Nm=517,zm=518,Fm=519,Wl=35044,Os=35048;var fa="300 es",zi=2e3,da=2001,hs=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},cn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Pc=Math.PI/180,ql=180/Math.PI;function as(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(cn[i&255]+cn[i>>8&255]+cn[i>>16&255]+cn[i>>24&255]+"-"+cn[t&255]+cn[t>>8&255]+"-"+cn[t>>16&15|64]+cn[t>>24&255]+"-"+cn[e&63|128]+cn[e>>8&255]+"-"+cn[e>>16&255]+cn[e>>24&255]+cn[n&255]+cn[n>>8&255]+cn[n>>16&255]+cn[n>>24&255]).toLowerCase()}function tn(i,t,e){return Math.max(t,Math.min(e,i))}function Om(i,t){return(i%t+t)%t}function Ic(i,t,e){return(1-e)*i+e*t}function mi(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Re(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Tt=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(tn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Qt=class i{constructor(t,e,n,s,r,a,o,c,h){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,c,h)}set(t,e,n,s,r,a,o,c,h){let f=this.elements;return f[0]=t,f[1]=s,f[2]=o,f[3]=e,f[4]=r,f[5]=c,f[6]=n,f[7]=a,f[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],c=n[6],h=n[1],f=n[4],l=n[7],u=n[2],d=n[5],m=n[8],x=s[0],g=s[3],p=s[6],S=s[1],b=s[4],y=s[7],C=s[2],w=s[5],A=s[8];return r[0]=a*x+o*S+c*C,r[3]=a*g+o*b+c*w,r[6]=a*p+o*y+c*A,r[1]=h*x+f*S+l*C,r[4]=h*g+f*b+l*w,r[7]=h*p+f*y+l*A,r[2]=u*x+d*S+m*C,r[5]=u*g+d*b+m*w,r[8]=u*p+d*y+m*A,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],h=t[7],f=t[8];return e*a*f-e*o*h-n*r*f+n*o*c+s*r*h-s*a*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],h=t[7],f=t[8],l=f*a-o*h,u=o*c-f*r,d=h*r-a*c,m=e*l+n*u+s*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/m;return t[0]=l*x,t[1]=(s*h-f*n)*x,t[2]=(o*n-s*a)*x,t[3]=u*x,t[4]=(f*e-s*c)*x,t[5]=(s*r-o*e)*x,t[6]=d*x,t[7]=(n*c-h*e)*x,t[8]=(a*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let c=Math.cos(r),h=Math.sin(r);return this.set(n*c,n*h,-n*(c*a+h*o)+a+t,-s*h,s*c,-s*(-h*a+c*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(Lc.makeScale(t,e)),this}rotate(t){return this.premultiply(Lc.makeRotation(-t)),this}translate(t,e){return this.premultiply(Lc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Lc=new Qt;function $f(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function pa(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Bm(){let i=pa("canvas");return i.style.display="block",i}var ku={};function Qr(i){i in ku||(ku[i]=!0,console.warn(i))}function km(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function Vm(i){let t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Gm(i){let t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var de={enabled:!0,workingColorSpace:us,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===Ee&&(i.r=Fi(i.r),i.g=Fi(i.g),i.b=Fi(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===Ee&&(i.r=fr(i.r),i.g=fr(i.g),i.b=fr(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===ri?Fa:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function Fi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function fr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Vu=[.64,.33,.3,.6,.15,.06],Gu=[.2126,.7152,.0722],Hu=[.3127,.329],Wu=new Qt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),qu=new Qt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);de.define({[us]:{primaries:Vu,whitePoint:Hu,transfer:Fa,toXYZ:Wu,fromXYZ:qu,luminanceCoefficients:Gu,workingColorSpaceConfig:{unpackColorSpace:Gn},outputColorSpaceConfig:{drawingBufferColorSpace:Gn}},[Gn]:{primaries:Vu,whitePoint:Hu,transfer:Ee,toXYZ:Wu,fromXYZ:qu,luminanceCoefficients:Gu,outputColorSpaceConfig:{drawingBufferColorSpace:Gn}}});var $s,Xl=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{$s===void 0&&($s=pa("canvas")),$s.width=t.width,$s.height=t.height;let n=$s.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=$s}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=pa("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Fi(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Fi(e[n]/255)*255):e[n]=Fi(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Hm=0,ma=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Hm++}),this.uuid=as(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Dc(s[a].image)):r.push(Dc(s[a]))}else r=Dc(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Dc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Xl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Wm=0,gn=class i extends hs{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Ls,s=Ls,r=qe,a=gi,o=mn,c=In,h=i.DEFAULT_ANISOTROPY,f=ri){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Wm++}),this.uuid=as(),this.name="",this.source=new ma(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=h,this.format=o,this.internalFormat=null,this.type=c,this.offset=new Tt(0,0),this.repeat=new Tt(1,1),this.center=new Tt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Qt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Bf)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ls:t.x=t.x-Math.floor(t.x);break;case Ls:t.x=t.x<0?0:1;break;case gl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ls:t.y=t.y-Math.floor(t.y);break;case Ls:t.y=t.y<0?0:1;break;case gl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};gn.DEFAULT_IMAGE=null;gn.DEFAULT_MAPPING=Bf;gn.DEFAULT_ANISOTROPY=1;var _e=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,h=c[0],f=c[4],l=c[8],u=c[1],d=c[5],m=c[9],x=c[2],g=c[6],p=c[10];if(Math.abs(f-u)<.01&&Math.abs(l-x)<.01&&Math.abs(m-g)<.01){if(Math.abs(f+u)<.1&&Math.abs(l+x)<.1&&Math.abs(m+g)<.1&&Math.abs(h+d+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let b=(h+1)/2,y=(d+1)/2,C=(p+1)/2,w=(f+u)/4,A=(l+x)/4,I=(m+g)/4;return b>y&&b>C?b<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(b),s=w/n,r=A/n):y>C?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=w/s,r=I/s):C<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(C),n=A/r,s=I/r),this.set(n,s,r,e),this}let S=Math.sqrt((g-m)*(g-m)+(l-x)*(l-x)+(u-f)*(u-f));return Math.abs(S)<.001&&(S=1),this.x=(g-m)/S,this.y=(l-x)/S,this.z=(u-f)/S,this.w=Math.acos((h+d+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Yl=class extends hs{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new _e(0,0,t,e),this.scissorTest=!1,this.viewport=new _e(0,0,t,e);let s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:qe,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new gn(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new ma(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ln=class extends Yl{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},oo=class extends gn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=un,this.minFilter=un,this.wrapR=Ls,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}},ga=class extends Ln{constructor(t=1,e=1,n=1,s={}){super(t,e,s),this.isWebGLArrayRenderTarget=!0,this.depth=n,this.texture=new oo(null,t,e,n),this.texture.isRenderTargetTexture=!0}},ao=class extends gn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=un,this.minFilter=un,this.wrapR=Ls,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var be=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let c=n[s+0],h=n[s+1],f=n[s+2],l=n[s+3],u=r[a+0],d=r[a+1],m=r[a+2],x=r[a+3];if(o===0){t[e+0]=c,t[e+1]=h,t[e+2]=f,t[e+3]=l;return}if(o===1){t[e+0]=u,t[e+1]=d,t[e+2]=m,t[e+3]=x;return}if(l!==x||c!==u||h!==d||f!==m){let g=1-o,p=c*u+h*d+f*m+l*x,S=p>=0?1:-1,b=1-p*p;if(b>Number.EPSILON){let C=Math.sqrt(b),w=Math.atan2(C,p*S);g=Math.sin(g*w)/C,o=Math.sin(o*w)/C}let y=o*S;if(c=c*g+u*y,h=h*g+d*y,f=f*g+m*y,l=l*g+x*y,g===1-o){let C=1/Math.sqrt(c*c+h*h+f*f+l*l);c*=C,h*=C,f*=C,l*=C}}t[e]=c,t[e+1]=h,t[e+2]=f,t[e+3]=l}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],c=n[s+1],h=n[s+2],f=n[s+3],l=r[a],u=r[a+1],d=r[a+2],m=r[a+3];return t[e]=o*m+f*l+c*d-h*u,t[e+1]=c*m+f*u+h*l-o*d,t[e+2]=h*m+f*d+o*u-c*l,t[e+3]=f*m-o*l-c*u-h*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,c=Math.sin,h=o(n/2),f=o(s/2),l=o(r/2),u=c(n/2),d=c(s/2),m=c(r/2);switch(a){case"XYZ":this._x=u*f*l+h*d*m,this._y=h*d*l-u*f*m,this._z=h*f*m+u*d*l,this._w=h*f*l-u*d*m;break;case"YXZ":this._x=u*f*l+h*d*m,this._y=h*d*l-u*f*m,this._z=h*f*m-u*d*l,this._w=h*f*l+u*d*m;break;case"ZXY":this._x=u*f*l-h*d*m,this._y=h*d*l+u*f*m,this._z=h*f*m+u*d*l,this._w=h*f*l-u*d*m;break;case"ZYX":this._x=u*f*l-h*d*m,this._y=h*d*l+u*f*m,this._z=h*f*m-u*d*l,this._w=h*f*l+u*d*m;break;case"YZX":this._x=u*f*l+h*d*m,this._y=h*d*l+u*f*m,this._z=h*f*m-u*d*l,this._w=h*f*l-u*d*m;break;case"XZY":this._x=u*f*l-h*d*m,this._y=h*d*l-u*f*m,this._z=h*f*m+u*d*l,this._w=h*f*l+u*d*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],c=e[9],h=e[2],f=e[6],l=e[10],u=n+o+l;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(f-c)*d,this._y=(r-h)*d,this._z=(a-s)*d}else if(n>o&&n>l){let d=2*Math.sqrt(1+n-o-l);this._w=(f-c)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+h)/d}else if(o>l){let d=2*Math.sqrt(1+o-n-l);this._w=(r-h)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(c+f)/d}else{let d=2*Math.sqrt(1+l-n-o);this._w=(a-s)/d,this._x=(r+h)/d,this._y=(c+f)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(tn(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,c=e._y,h=e._z,f=e._w;return this._x=n*f+a*o+s*h-r*c,this._y=s*f+a*c+r*o-n*h,this._z=r*f+a*h+n*c-s*o,this._w=a*f-n*o-s*c-r*h,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,a=this._w,o=a*t._w+n*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;let c=1-o*o;if(c<=Number.EPSILON){let d=1-e;return this._w=d*a+e*this._w,this._x=d*n+e*this._x,this._y=d*s+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}let h=Math.sqrt(c),f=Math.atan2(h,o),l=Math.sin((1-e)*f)/h,u=Math.sin(e*f)/h;return this._w=a*l+this._w*u,this._x=n*l+this._x*u,this._y=s*l+this._y*u,this._z=r*l+this._z*u,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},z=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Xu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Xu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,c=t.w,h=2*(a*s-o*n),f=2*(o*e-r*s),l=2*(r*n-a*e);return this.x=e+c*h+a*l-o*f,this.y=n+c*f+o*h-r*l,this.z=s+c*l+r*f-a*h,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,c=e.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Uc.copy(this).projectOnVector(t),this.sub(Uc)}reflect(t){return this.sub(Uc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(tn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Uc=new z,Xu=new be,oi=class{constructor(t=new z(1/0,1/0,1/0),e=new z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(ni.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(ni.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=ni.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,ni):ni.fromBufferAttribute(r,a),ni.applyMatrix4(t.matrixWorld),this.expandByPoint(ni);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),No.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),No.copy(n.boundingBox)),No.applyMatrix4(t.matrixWorld),this.union(No)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,ni),ni.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Xr),zo.subVectors(this.max,Xr),Js.subVectors(t.a,Xr),Ks.subVectors(t.b,Xr),Qs.subVectors(t.c,Xr),ts.subVectors(Ks,Js),es.subVectors(Qs,Ks),Ms.subVectors(Js,Qs);let e=[0,-ts.z,ts.y,0,-es.z,es.y,0,-Ms.z,Ms.y,ts.z,0,-ts.x,es.z,0,-es.x,Ms.z,0,-Ms.x,-ts.y,ts.x,0,-es.y,es.x,0,-Ms.y,Ms.x,0];return!Nc(e,Js,Ks,Qs,zo)||(e=[1,0,0,0,1,0,0,0,1],!Nc(e,Js,Ks,Qs,zo))?!1:(Fo.crossVectors(ts,es),e=[Fo.x,Fo.y,Fo.z],Nc(e,Js,Ks,Qs,zo))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ni).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ni).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ci[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ci[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ci[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ci[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ci[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ci[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ci[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ci[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ci),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},Ci=[new z,new z,new z,new z,new z,new z,new z,new z],ni=new z,No=new oi,Js=new z,Ks=new z,Qs=new z,ts=new z,es=new z,Ms=new z,Xr=new z,zo=new z,Fo=new z,ws=new z;function Nc(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){ws.fromArray(i,r);let o=s.x*Math.abs(ws.x)+s.y*Math.abs(ws.y)+s.z*Math.abs(ws.z),c=t.dot(ws),h=e.dot(ws),f=n.dot(ws);if(Math.max(-Math.max(c,h,f),Math.min(c,h,f))>o)return!1}return!0}var qm=new oi,Yr=new z,zc=new z,yi=class{constructor(t=new z,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):qm.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Yr.subVectors(t,this.center);let e=Yr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Yr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(zc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Yr.copy(t.center).add(zc)),this.expandByPoint(Yr.copy(t.center).sub(zc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},Pi=new z,Fc=new z,Oo=new z,ns=new z,Oc=new z,Bo=new z,Bc=new z,va=class{constructor(t=new z,e=new z(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Pi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Pi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Pi.copy(this.origin).addScaledVector(this.direction,e),Pi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Fc.copy(t).add(e).multiplyScalar(.5),Oo.copy(e).sub(t).normalize(),ns.copy(this.origin).sub(Fc);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Oo),o=ns.dot(this.direction),c=-ns.dot(Oo),h=ns.lengthSq(),f=Math.abs(1-a*a),l,u,d,m;if(f>0)if(l=a*c-o,u=a*o-c,m=r*f,l>=0)if(u>=-m)if(u<=m){let x=1/f;l*=x,u*=x,d=l*(l+a*u+2*o)+u*(a*l+u+2*c)+h}else u=r,l=Math.max(0,-(a*u+o)),d=-l*l+u*(u+2*c)+h;else u=-r,l=Math.max(0,-(a*u+o)),d=-l*l+u*(u+2*c)+h;else u<=-m?(l=Math.max(0,-(-a*r+o)),u=l>0?-r:Math.min(Math.max(-r,-c),r),d=-l*l+u*(u+2*c)+h):u<=m?(l=0,u=Math.min(Math.max(-r,-c),r),d=u*(u+2*c)+h):(l=Math.max(0,-(a*r+o)),u=l>0?r:Math.min(Math.max(-r,-c),r),d=-l*l+u*(u+2*c)+h);else u=a>0?-r:r,l=Math.max(0,-(a*u+o)),d=-l*l+u*(u+2*c)+h;return n&&n.copy(this.origin).addScaledVector(this.direction,l),s&&s.copy(Fc).addScaledVector(Oo,u),d}intersectSphere(t,e){Pi.subVectors(t.center,this.origin);let n=Pi.dot(this.direction),s=Pi.dot(Pi)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,c,h=1/this.direction.x,f=1/this.direction.y,l=1/this.direction.z,u=this.origin;return h>=0?(n=(t.min.x-u.x)*h,s=(t.max.x-u.x)*h):(n=(t.max.x-u.x)*h,s=(t.min.x-u.x)*h),f>=0?(r=(t.min.y-u.y)*f,a=(t.max.y-u.y)*f):(r=(t.max.y-u.y)*f,a=(t.min.y-u.y)*f),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),l>=0?(o=(t.min.z-u.z)*l,c=(t.max.z-u.z)*l):(o=(t.max.z-u.z)*l,c=(t.min.z-u.z)*l),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Pi)!==null}intersectTriangle(t,e,n,s,r){Oc.subVectors(e,t),Bo.subVectors(n,t),Bc.crossVectors(Oc,Bo);let a=this.direction.dot(Bc),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;ns.subVectors(this.origin,t);let c=o*this.direction.dot(Bo.crossVectors(ns,Bo));if(c<0)return null;let h=o*this.direction.dot(Oc.cross(ns));if(h<0||c+h>a)return null;let f=-o*ns.dot(Bc);return f<0?null:this.at(f/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},se=class i{constructor(t,e,n,s,r,a,o,c,h,f,l,u,d,m,x,g){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,c,h,f,l,u,d,m,x,g)}set(t,e,n,s,r,a,o,c,h,f,l,u,d,m,x,g){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=c,p[2]=h,p[6]=f,p[10]=l,p[14]=u,p[3]=d,p[7]=m,p[11]=x,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/js.setFromMatrixColumn(t,0).length(),r=1/js.setFromMatrixColumn(t,1).length(),a=1/js.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),h=Math.sin(s),f=Math.cos(r),l=Math.sin(r);if(t.order==="XYZ"){let u=a*f,d=a*l,m=o*f,x=o*l;e[0]=c*f,e[4]=-c*l,e[8]=h,e[1]=d+m*h,e[5]=u-x*h,e[9]=-o*c,e[2]=x-u*h,e[6]=m+d*h,e[10]=a*c}else if(t.order==="YXZ"){let u=c*f,d=c*l,m=h*f,x=h*l;e[0]=u+x*o,e[4]=m*o-d,e[8]=a*h,e[1]=a*l,e[5]=a*f,e[9]=-o,e[2]=d*o-m,e[6]=x+u*o,e[10]=a*c}else if(t.order==="ZXY"){let u=c*f,d=c*l,m=h*f,x=h*l;e[0]=u-x*o,e[4]=-a*l,e[8]=m+d*o,e[1]=d+m*o,e[5]=a*f,e[9]=x-u*o,e[2]=-a*h,e[6]=o,e[10]=a*c}else if(t.order==="ZYX"){let u=a*f,d=a*l,m=o*f,x=o*l;e[0]=c*f,e[4]=m*h-d,e[8]=u*h+x,e[1]=c*l,e[5]=x*h+u,e[9]=d*h-m,e[2]=-h,e[6]=o*c,e[10]=a*c}else if(t.order==="YZX"){let u=a*c,d=a*h,m=o*c,x=o*h;e[0]=c*f,e[4]=x-u*l,e[8]=m*l+d,e[1]=l,e[5]=a*f,e[9]=-o*f,e[2]=-h*f,e[6]=d*l+m,e[10]=u-x*l}else if(t.order==="XZY"){let u=a*c,d=a*h,m=o*c,x=o*h;e[0]=c*f,e[4]=-l,e[8]=h*f,e[1]=u*l+x,e[5]=a*f,e[9]=d*l-m,e[2]=m*l-d,e[6]=o*f,e[10]=x*l+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Xm,t,Ym)}lookAt(t,e,n){let s=this.elements;return Cn.subVectors(t,e),Cn.lengthSq()===0&&(Cn.z=1),Cn.normalize(),is.crossVectors(n,Cn),is.lengthSq()===0&&(Math.abs(n.z)===1?Cn.x+=1e-4:Cn.z+=1e-4,Cn.normalize(),is.crossVectors(n,Cn)),is.normalize(),ko.crossVectors(Cn,is),s[0]=is.x,s[4]=ko.x,s[8]=Cn.x,s[1]=is.y,s[5]=ko.y,s[9]=Cn.y,s[2]=is.z,s[6]=ko.z,s[10]=Cn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],c=n[8],h=n[12],f=n[1],l=n[5],u=n[9],d=n[13],m=n[2],x=n[6],g=n[10],p=n[14],S=n[3],b=n[7],y=n[11],C=n[15],w=s[0],A=s[4],I=s[8],M=s[12],_=s[1],T=s[5],D=s[9],P=s[13],U=s[2],F=s[6],O=s[10],Z=s[14],q=s[3],it=s[7],gt=s[11],wt=s[15];return r[0]=a*w+o*_+c*U+h*q,r[4]=a*A+o*T+c*F+h*it,r[8]=a*I+o*D+c*O+h*gt,r[12]=a*M+o*P+c*Z+h*wt,r[1]=f*w+l*_+u*U+d*q,r[5]=f*A+l*T+u*F+d*it,r[9]=f*I+l*D+u*O+d*gt,r[13]=f*M+l*P+u*Z+d*wt,r[2]=m*w+x*_+g*U+p*q,r[6]=m*A+x*T+g*F+p*it,r[10]=m*I+x*D+g*O+p*gt,r[14]=m*M+x*P+g*Z+p*wt,r[3]=S*w+b*_+y*U+C*q,r[7]=S*A+b*T+y*F+C*it,r[11]=S*I+b*D+y*O+C*gt,r[15]=S*M+b*P+y*Z+C*wt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],c=t[9],h=t[13],f=t[2],l=t[6],u=t[10],d=t[14],m=t[3],x=t[7],g=t[11],p=t[15];return m*(+r*c*l-s*h*l-r*o*u+n*h*u+s*o*d-n*c*d)+x*(+e*c*d-e*h*u+r*a*u-s*a*d+s*h*f-r*c*f)+g*(+e*h*l-e*o*d-r*a*l+n*a*d+r*o*f-n*h*f)+p*(-s*o*f-e*c*l+e*o*u+s*a*l-n*a*u+n*c*f)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],h=t[7],f=t[8],l=t[9],u=t[10],d=t[11],m=t[12],x=t[13],g=t[14],p=t[15],S=l*g*h-x*u*h+x*c*d-o*g*d-l*c*p+o*u*p,b=m*u*h-f*g*h-m*c*d+a*g*d+f*c*p-a*u*p,y=f*x*h-m*l*h+m*o*d-a*x*d-f*o*p+a*l*p,C=m*l*c-f*x*c-m*o*u+a*x*u+f*o*g-a*l*g,w=e*S+n*b+s*y+r*C;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/w;return t[0]=S*A,t[1]=(x*u*r-l*g*r-x*s*d+n*g*d+l*s*p-n*u*p)*A,t[2]=(o*g*r-x*c*r+x*s*h-n*g*h-o*s*p+n*c*p)*A,t[3]=(l*c*r-o*u*r-l*s*h+n*u*h+o*s*d-n*c*d)*A,t[4]=b*A,t[5]=(f*g*r-m*u*r+m*s*d-e*g*d-f*s*p+e*u*p)*A,t[6]=(m*c*r-a*g*r-m*s*h+e*g*h+a*s*p-e*c*p)*A,t[7]=(a*u*r-f*c*r+f*s*h-e*u*h-a*s*d+e*c*d)*A,t[8]=y*A,t[9]=(m*l*r-f*x*r-m*n*d+e*x*d+f*n*p-e*l*p)*A,t[10]=(a*x*r-m*o*r+m*n*h-e*x*h-a*n*p+e*o*p)*A,t[11]=(f*o*r-a*l*r-f*n*h+e*l*h+a*n*d-e*o*d)*A,t[12]=C*A,t[13]=(f*x*s-m*l*s+m*n*u-e*x*u-f*n*g+e*l*g)*A,t[14]=(m*o*s-a*x*s-m*n*c+e*x*c+a*n*g-e*o*g)*A,t[15]=(a*l*s-f*o*s+f*n*c-e*l*c-a*n*u+e*o*u)*A,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,c=t.z,h=r*a,f=r*o;return this.set(h*a+n,h*o-s*c,h*c+s*o,0,h*o+s*c,f*o+n,f*c-s*a,0,h*c-s*o,f*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,c=e._w,h=r+r,f=a+a,l=o+o,u=r*h,d=r*f,m=r*l,x=a*f,g=a*l,p=o*l,S=c*h,b=c*f,y=c*l,C=n.x,w=n.y,A=n.z;return s[0]=(1-(x+p))*C,s[1]=(d+y)*C,s[2]=(m-b)*C,s[3]=0,s[4]=(d-y)*w,s[5]=(1-(u+p))*w,s[6]=(g+S)*w,s[7]=0,s[8]=(m+b)*A,s[9]=(g-S)*A,s[10]=(1-(u+x))*A,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=js.set(s[0],s[1],s[2]).length(),a=js.set(s[4],s[5],s[6]).length(),o=js.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],ii.copy(this);let h=1/r,f=1/a,l=1/o;return ii.elements[0]*=h,ii.elements[1]*=h,ii.elements[2]*=h,ii.elements[4]*=f,ii.elements[5]*=f,ii.elements[6]*=f,ii.elements[8]*=l,ii.elements[9]*=l,ii.elements[10]*=l,e.setFromRotationMatrix(ii),n.x=r,n.y=a,n.z=o,this}makePerspective(t,e,n,s,r,a,o=zi){let c=this.elements,h=2*r/(e-t),f=2*r/(n-s),l=(e+t)/(e-t),u=(n+s)/(n-s),d,m;if(o===zi)d=-(a+r)/(a-r),m=-2*a*r/(a-r);else if(o===da)d=-a/(a-r),m=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=l,c[12]=0,c[1]=0,c[5]=f,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=d,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=zi){let c=this.elements,h=1/(e-t),f=1/(n-s),l=1/(a-r),u=(e+t)*h,d=(n+s)*f,m,x;if(o===zi)m=(a+r)*l,x=-2*l;else if(o===da)m=r*l,x=-1*l;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=2*h,c[4]=0,c[8]=0,c[12]=-u,c[1]=0,c[5]=2*f,c[9]=0,c[13]=-d,c[2]=0,c[6]=0,c[10]=x,c[14]=-m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},js=new z,ii=new se,Xm=new z(0,0,0),Ym=new z(1,1,1),is=new z,ko=new z,Cn=new z,Yu=new se,Zu=new be,Tn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],c=s[1],h=s[5],f=s[9],l=s[2],u=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(tn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-f,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,h),this._z=0);break;case"YXZ":this._x=Math.asin(-tn(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(c,h)):(this._y=Math.atan2(-l,r),this._z=0);break;case"ZXY":this._x=Math.asin(tn(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-l,d),this._z=Math.atan2(-a,h)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-tn(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,h));break;case"YZX":this._z=Math.asin(tn(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-f,h),this._y=Math.atan2(-l,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-tn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,h),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-f,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Yu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Yu,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Zu.setFromEuler(this),this.setFromQuaternion(Zu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Tn.DEFAULT_ORDER="XYZ";var xa=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Zm=0,$u=new z,tr=new be,Ii=new se,Vo=new z,Zr=new z,$m=new z,Jm=new be,Ju=new z(1,0,0),Ku=new z(0,1,0),Qu=new z(0,0,1),ju={type:"added"},Km={type:"removed"},er={type:"childadded",child:null},kc={type:"childremoved",child:null},Wn=class i extends hs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Zm++}),this.uuid=as(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new z,e=new Tn,n=new be,s=new z(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new se},normalMatrix:{value:new Qt}}),this.matrix=new se,this.matrixWorld=new se,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new xa,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return tr.setFromAxisAngle(t,e),this.quaternion.multiply(tr),this}rotateOnWorldAxis(t,e){return tr.setFromAxisAngle(t,e),this.quaternion.premultiply(tr),this}rotateX(t){return this.rotateOnAxis(Ju,t)}rotateY(t){return this.rotateOnAxis(Ku,t)}rotateZ(t){return this.rotateOnAxis(Qu,t)}translateOnAxis(t,e){return $u.copy(t).applyQuaternion(this.quaternion),this.position.add($u.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Ju,t)}translateY(t){return this.translateOnAxis(Ku,t)}translateZ(t){return this.translateOnAxis(Qu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ii.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Vo.copy(t):Vo.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Zr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ii.lookAt(Zr,Vo,this.up):Ii.lookAt(Vo,Zr,this.up),this.quaternion.setFromRotationMatrix(Ii),s&&(Ii.extractRotation(s.matrixWorld),tr.setFromRotationMatrix(Ii),this.quaternion.premultiply(tr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(ju),er.child=t,this.dispatchEvent(er),er.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Km),kc.child=t,this.dispatchEvent(kc),kc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ii.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ii.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ii),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(ju),er.child=t,this.dispatchEvent(er),er.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Zr,t,$m),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Zr,Jm,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let h=0,f=c.length;h<f;h++){let l=c[h];r(t.shapes,l)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,h=this.material.length;c<h;c++)o.push(r(t.materials,this.material[c]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(t.animations,c))}}if(e){let o=a(t.geometries),c=a(t.materials),h=a(t.textures),f=a(t.images),l=a(t.shapes),u=a(t.skeletons),d=a(t.animations),m=a(t.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),h.length>0&&(n.textures=h),f.length>0&&(n.images=f),l.length>0&&(n.shapes=l),u.length>0&&(n.skeletons=u),d.length>0&&(n.animations=d),m.length>0&&(n.nodes=m)}return n.object=s,n;function a(o){let c=[];for(let h in o){let f=o[h];delete f.metadata,c.push(f)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};Wn.DEFAULT_UP=new z(0,1,0);Wn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Wn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var si=new z,Li=new z,Vc=new z,Di=new z,nr=new z,ir=new z,tf=new z,Gc=new z,Hc=new z,Wc=new z,qc=new _e,Xc=new _e,Yc=new _e,Ps=class i{constructor(t=new z,e=new z,n=new z){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),si.subVectors(t,e),s.cross(si);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){si.subVectors(s,e),Li.subVectors(n,e),Vc.subVectors(t,e);let a=si.dot(si),o=si.dot(Li),c=si.dot(Vc),h=Li.dot(Li),f=Li.dot(Vc),l=a*h-o*o;if(l===0)return r.set(0,0,0),null;let u=1/l,d=(h*c-o*f)*u,m=(a*f-o*c)*u;return r.set(1-d-m,m,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Di)===null?!1:Di.x>=0&&Di.y>=0&&Di.x+Di.y<=1}static getInterpolation(t,e,n,s,r,a,o,c){return this.getBarycoord(t,e,n,s,Di)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Di.x),c.addScaledVector(a,Di.y),c.addScaledVector(o,Di.z),c)}static getInterpolatedAttribute(t,e,n,s,r,a){return qc.setScalar(0),Xc.setScalar(0),Yc.setScalar(0),qc.fromBufferAttribute(t,e),Xc.fromBufferAttribute(t,n),Yc.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(qc,r.x),a.addScaledVector(Xc,r.y),a.addScaledVector(Yc,r.z),a}static isFrontFacing(t,e,n,s){return si.subVectors(n,e),Li.subVectors(t,e),si.cross(Li).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return si.subVectors(this.c,this.b),Li.subVectors(this.a,this.b),si.cross(Li).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;nr.subVectors(s,n),ir.subVectors(r,n),Gc.subVectors(t,n);let c=nr.dot(Gc),h=ir.dot(Gc);if(c<=0&&h<=0)return e.copy(n);Hc.subVectors(t,s);let f=nr.dot(Hc),l=ir.dot(Hc);if(f>=0&&l<=f)return e.copy(s);let u=c*l-f*h;if(u<=0&&c>=0&&f<=0)return a=c/(c-f),e.copy(n).addScaledVector(nr,a);Wc.subVectors(t,r);let d=nr.dot(Wc),m=ir.dot(Wc);if(m>=0&&d<=m)return e.copy(r);let x=d*h-c*m;if(x<=0&&h>=0&&m<=0)return o=h/(h-m),e.copy(n).addScaledVector(ir,o);let g=f*m-d*l;if(g<=0&&l-f>=0&&d-m>=0)return tf.subVectors(r,s),o=(l-f)/(l-f+(d-m)),e.copy(s).addScaledVector(tf,o);let p=1/(g+x+u);return a=x*p,o=u*p,e.copy(n).addScaledVector(nr,a).addScaledVector(ir,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Jf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ss={h:0,s:0,l:0},Go={h:0,s:0,l:0};function Zc(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var ve=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Gn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,de.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=de.workingColorSpace){return this.r=t,this.g=e,this.b=n,de.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=de.workingColorSpace){if(t=Om(t,1),e=tn(e,0,1),n=tn(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Zc(a,r,t+1/3),this.g=Zc(a,r,t),this.b=Zc(a,r,t-1/3)}return de.toWorkingColorSpace(this,s),this}setStyle(t,e=Gn){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Gn){let n=Jf[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Fi(t.r),this.g=Fi(t.g),this.b=Fi(t.b),this}copyLinearToSRGB(t){return this.r=fr(t.r),this.g=fr(t.g),this.b=fr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Gn){return de.fromWorkingColorSpace(ln.copy(this),t),Math.round(tn(ln.r*255,0,255))*65536+Math.round(tn(ln.g*255,0,255))*256+Math.round(tn(ln.b*255,0,255))}getHexString(t=Gn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=de.workingColorSpace){de.fromWorkingColorSpace(ln.copy(this),e);let n=ln.r,s=ln.g,r=ln.b,a=Math.max(n,s,r),o=Math.min(n,s,r),c,h,f=(o+a)/2;if(o===a)c=0,h=0;else{let l=a-o;switch(h=f<=.5?l/(a+o):l/(2-a-o),a){case n:c=(s-r)/l+(s<r?6:0);break;case s:c=(r-n)/l+2;break;case r:c=(n-s)/l+4;break}c/=6}return t.h=c,t.s=h,t.l=f,t}getRGB(t,e=de.workingColorSpace){return de.fromWorkingColorSpace(ln.copy(this),e),t.r=ln.r,t.g=ln.g,t.b=ln.b,t}getStyle(t=Gn){de.fromWorkingColorSpace(ln.copy(this),t);let e=ln.r,n=ln.g,s=ln.b;return t!==Gn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(ss),this.setHSL(ss.h+t,ss.s+e,ss.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(ss),t.getHSL(Go);let n=Ic(ss.h,Go.h,e),s=Ic(ss.s,Go.s,e),r=Ic(ss.l,Go.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ln=new ve;ve.NAMES=Jf;var Qm=0,Ds=class extends hs{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Qm++}),this.uuid=as(),this.name="",this.blending=hr,this.side=cs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=io,this.blendDst=so,this.blendEquation=Cs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ve(0,0,0),this.blendAlpha=0,this.depthFunc=pr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Bu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Zs,this.stencilZFail=Zs,this.stencilZPass=Zs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==hr&&(n.blending=this.blending),this.side!==cs&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==io&&(n.blendSrc=this.blendSrc),this.blendDst!==so&&(n.blendDst=this.blendDst),this.blendEquation!==Cs&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==pr&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Bu&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Zs&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Zs&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Zs&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},ya=class extends Ds{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new ve(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Tn,this.combine=Of,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Ve=new z,Ho=new Tt,Kt=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Wl,this.updateRanges=[],this.gpuType=vi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Ho.fromBufferAttribute(this,e),Ho.applyMatrix3(t),this.setXY(e,Ho.x,Ho.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ve.fromBufferAttribute(this,e),Ve.applyMatrix3(t),this.setXYZ(e,Ve.x,Ve.y,Ve.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ve.fromBufferAttribute(this,e),Ve.applyMatrix4(t),this.setXYZ(e,Ve.x,Ve.y,Ve.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ve.fromBufferAttribute(this,e),Ve.applyNormalMatrix(t),this.setXYZ(e,Ve.x,Ve.y,Ve.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ve.fromBufferAttribute(this,e),Ve.transformDirection(t),this.setXYZ(e,Ve.x,Ve.y,Ve.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=mi(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Re(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=mi(e,this.array)),e}setX(t,e){return this.normalized&&(e=Re(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=mi(e,this.array)),e}setY(t,e){return this.normalized&&(e=Re(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=mi(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Re(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=mi(e,this.array)),e}setW(t,e){return this.normalized&&(e=Re(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Re(e,this.array),n=Re(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=Re(e,this.array),n=Re(n,this.array),s=Re(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=Re(e,this.array),n=Re(n,this.array),s=Re(s,this.array),r=Re(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Wl&&(t.usage=this.usage),t}};var _a=class extends Kt{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var ba=class extends Kt{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var oe=class extends Kt{constructor(t,e,n){super(new Float32Array(t),e,n)}},jm=0,Vn=new se,$c=new Wn,sr=new z,Pn=new oi,$r=new oi,Je=new z,ce=class i extends hs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:jm++}),this.uuid=as(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new($f(t)?ba:_a)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Qt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Vn.makeRotationFromQuaternion(t),this.applyMatrix4(Vn),this}rotateX(t){return Vn.makeRotationX(t),this.applyMatrix4(Vn),this}rotateY(t){return Vn.makeRotationY(t),this.applyMatrix4(Vn),this}rotateZ(t){return Vn.makeRotationZ(t),this.applyMatrix4(Vn),this}translate(t,e,n){return Vn.makeTranslation(t,e,n),this.applyMatrix4(Vn),this}scale(t,e,n){return Vn.makeScale(t,e,n),this.applyMatrix4(Vn),this}lookAt(t){return $c.lookAt(t),$c.updateMatrix(),this.applyMatrix4($c.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(sr).negate(),this.translate(sr.x,sr.y,sr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new oe(n,3))}else{for(let n=0,s=e.count;n<s;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new oi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new z(-1/0,-1/0,-1/0),new z(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Pn.setFromBufferAttribute(r),this.morphTargetsRelative?(Je.addVectors(this.boundingBox.min,Pn.min),this.boundingBox.expandByPoint(Je),Je.addVectors(this.boundingBox.max,Pn.max),this.boundingBox.expandByPoint(Je)):(this.boundingBox.expandByPoint(Pn.min),this.boundingBox.expandByPoint(Pn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new yi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new z,1/0);return}if(t){let n=this.boundingSphere.center;if(Pn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];$r.setFromBufferAttribute(o),this.morphTargetsRelative?(Je.addVectors(Pn.min,$r.min),Pn.expandByPoint(Je),Je.addVectors(Pn.max,$r.max),Pn.expandByPoint(Je)):(Pn.expandByPoint($r.min),Pn.expandByPoint($r.max))}Pn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)Je.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Je));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],c=this.morphTargetsRelative;for(let h=0,f=o.count;h<f;h++)Je.fromBufferAttribute(o,h),c&&(sr.fromBufferAttribute(t,h),Je.add(sr)),s=Math.max(s,n.distanceToSquared(Je))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Kt(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],c=[];for(let I=0;I<n.count;I++)o[I]=new z,c[I]=new z;let h=new z,f=new z,l=new z,u=new Tt,d=new Tt,m=new Tt,x=new z,g=new z;function p(I,M,_){h.fromBufferAttribute(n,I),f.fromBufferAttribute(n,M),l.fromBufferAttribute(n,_),u.fromBufferAttribute(r,I),d.fromBufferAttribute(r,M),m.fromBufferAttribute(r,_),f.sub(h),l.sub(h),d.sub(u),m.sub(u);let T=1/(d.x*m.y-m.x*d.y);isFinite(T)&&(x.copy(f).multiplyScalar(m.y).addScaledVector(l,-d.y).multiplyScalar(T),g.copy(l).multiplyScalar(d.x).addScaledVector(f,-m.x).multiplyScalar(T),o[I].add(x),o[M].add(x),o[_].add(x),c[I].add(g),c[M].add(g),c[_].add(g))}let S=this.groups;S.length===0&&(S=[{start:0,count:t.count}]);for(let I=0,M=S.length;I<M;++I){let _=S[I],T=_.start,D=_.count;for(let P=T,U=T+D;P<U;P+=3)p(t.getX(P+0),t.getX(P+1),t.getX(P+2))}let b=new z,y=new z,C=new z,w=new z;function A(I){C.fromBufferAttribute(s,I),w.copy(C);let M=o[I];b.copy(M),b.sub(C.multiplyScalar(C.dot(M))).normalize(),y.crossVectors(w,M);let T=y.dot(c[I])<0?-1:1;a.setXYZW(I,b.x,b.y,b.z,T)}for(let I=0,M=S.length;I<M;++I){let _=S[I],T=_.start,D=_.count;for(let P=T,U=T+D;P<U;P+=3)A(t.getX(P+0)),A(t.getX(P+1)),A(t.getX(P+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Kt(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,d=n.count;u<d;u++)n.setXYZ(u,0,0,0);let s=new z,r=new z,a=new z,o=new z,c=new z,h=new z,f=new z,l=new z;if(t)for(let u=0,d=t.count;u<d;u+=3){let m=t.getX(u+0),x=t.getX(u+1),g=t.getX(u+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,x),a.fromBufferAttribute(e,g),f.subVectors(a,r),l.subVectors(s,r),f.cross(l),o.fromBufferAttribute(n,m),c.fromBufferAttribute(n,x),h.fromBufferAttribute(n,g),o.add(f),c.add(f),h.add(f),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(g,h.x,h.y,h.z)}else for(let u=0,d=e.count;u<d;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),f.subVectors(a,r),l.subVectors(s,r),f.cross(l),n.setXYZ(u+0,f.x,f.y,f.z),n.setXYZ(u+1,f.x,f.y,f.z),n.setXYZ(u+2,f.x,f.y,f.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Je.fromBufferAttribute(t,e),Je.normalize(),t.setXYZ(e,Je.x,Je.y,Je.z)}toNonIndexed(){function t(o,c){let h=o.array,f=o.itemSize,l=o.normalized,u=new h.constructor(c.length*f),d=0,m=0;for(let x=0,g=c.length;x<g;x++){o.isInterleavedBufferAttribute?d=c[x]*o.data.stride+o.offset:d=c[x]*f;for(let p=0;p<f;p++)u[m++]=h[d++]}return new Kt(u,f,l)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let c=s[o],h=t(c,n);e.setAttribute(o,h)}let r=this.morphAttributes;for(let o in r){let c=[],h=r[o];for(let f=0,l=h.length;f<l;f++){let u=h[f],d=t(u,n);c.push(d)}e.morphAttributes[o]=c}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let h=a[o];e.addGroup(h.start,h.count,h.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let h in c)c[h]!==void 0&&(t[h]=c[h]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let h=n[c];t.data.attributes[c]=h.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let h=this.morphAttributes[c],f=[];for(let l=0,u=h.length;l<u;l++){let d=h[l];f.push(d.toJSON(t.data))}f.length>0&&(s[c]=f,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let s=t.attributes;for(let h in s){let f=s[h];this.setAttribute(h,f.clone(e))}let r=t.morphAttributes;for(let h in r){let f=[],l=r[h];for(let u=0,d=l.length;u<d;u++)f.push(l[u].clone(e));this.morphAttributes[h]=f}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let h=0,f=a.length;h<f;h++){let l=a[h];this.addGroup(l.start,l.count,l.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},ef=new se,Ss=new va,Wo=new yi,nf=new z,qo=new z,Xo=new z,Yo=new z,Jc=new z,Zo=new z,sf=new z,$o=new z,Pe=class extends Wn{constructor(t=new ce,e=new ya){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){Zo.set(0,0,0);for(let c=0,h=r.length;c<h;c++){let f=o[c],l=r[c];f!==0&&(Jc.fromBufferAttribute(l,t),a?Zo.addScaledVector(Jc,f):Zo.addScaledVector(Jc.sub(e),f))}e.add(Zo)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Wo.copy(n.boundingSphere),Wo.applyMatrix4(r),Ss.copy(t.ray).recast(t.near),!(Wo.containsPoint(Ss.origin)===!1&&(Ss.intersectSphere(Wo,nf)===null||Ss.origin.distanceToSquared(nf)>(t.far-t.near)**2))&&(ef.copy(r).invert(),Ss.copy(t.ray).applyMatrix4(ef),!(n.boundingBox!==null&&Ss.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Ss)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,h=r.attributes.uv,f=r.attributes.uv1,l=r.attributes.normal,u=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,x=u.length;m<x;m++){let g=u[m],p=a[g.materialIndex],S=Math.max(g.start,d.start),b=Math.min(o.count,Math.min(g.start+g.count,d.start+d.count));for(let y=S,C=b;y<C;y+=3){let w=o.getX(y),A=o.getX(y+1),I=o.getX(y+2);s=Jo(this,p,t,n,h,f,l,w,A,I),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,d.start),x=Math.min(o.count,d.start+d.count);for(let g=m,p=x;g<p;g+=3){let S=o.getX(g),b=o.getX(g+1),y=o.getX(g+2);s=Jo(this,a,t,n,h,f,l,S,b,y),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let m=0,x=u.length;m<x;m++){let g=u[m],p=a[g.materialIndex],S=Math.max(g.start,d.start),b=Math.min(c.count,Math.min(g.start+g.count,d.start+d.count));for(let y=S,C=b;y<C;y+=3){let w=y,A=y+1,I=y+2;s=Jo(this,p,t,n,h,f,l,w,A,I),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,d.start),x=Math.min(c.count,d.start+d.count);for(let g=m,p=x;g<p;g+=3){let S=g,b=g+1,y=g+2;s=Jo(this,a,t,n,h,f,l,S,b,y),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function t0(i,t,e,n,s,r,a,o){let c;if(t.side===Sn?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,t.side===cs,o),c===null)return null;$o.copy(o),$o.applyMatrix4(i.matrixWorld);let h=e.ray.origin.distanceTo($o);return h<e.near||h>e.far?null:{distance:h,point:$o.clone(),object:i}}function Jo(i,t,e,n,s,r,a,o,c,h){i.getVertexPosition(o,qo),i.getVertexPosition(c,Xo),i.getVertexPosition(h,Yo);let f=t0(i,t,e,n,qo,Xo,Yo,sf);if(f){let l=new z;Ps.getBarycoord(sf,qo,Xo,Yo,l),s&&(f.uv=Ps.getInterpolatedAttribute(s,o,c,h,l,new Tt)),r&&(f.uv1=Ps.getInterpolatedAttribute(r,o,c,h,l,new Tt)),a&&(f.normal=Ps.getInterpolatedAttribute(a,o,c,h,l,new z),f.normal.dot(n.direction)>0&&f.normal.multiplyScalar(-1));let u={a:o,b:c,c:h,normal:new z,materialIndex:0};Ps.getNormal(qo,Xo,Yo,u.normal),f.face=u,f.barycoord=l}return f}var Us=class i extends ce{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],h=[],f=[],l=[],u=0,d=0;m("z","y","x",-1,-1,n,e,t,a,r,0),m("z","y","x",1,-1,n,e,-t,a,r,1),m("x","z","y",1,1,t,n,e,s,a,2),m("x","z","y",1,-1,t,n,-e,s,a,3),m("x","y","z",1,-1,t,e,n,s,r,4),m("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new oe(h,3)),this.setAttribute("normal",new oe(f,3)),this.setAttribute("uv",new oe(l,2));function m(x,g,p,S,b,y,C,w,A,I,M){let _=y/A,T=C/I,D=y/2,P=C/2,U=w/2,F=A+1,O=I+1,Z=0,q=0,it=new z;for(let gt=0;gt<O;gt++){let wt=gt*T-P;for(let It=0;It<F;It++){let Wt=It*_-D;it[x]=Wt*S,it[g]=wt*b,it[p]=U,h.push(it.x,it.y,it.z),it[x]=0,it[g]=0,it[p]=w>0?1:-1,f.push(it.x,it.y,it.z),l.push(It/A),l.push(1-gt/I),Z+=1}}for(let gt=0;gt<I;gt++)for(let wt=0;wt<A;wt++){let It=u+wt+F*gt,Wt=u+wt+F*(gt+1),X=u+(wt+1)+F*(gt+1),at=u+(wt+1)+F*gt;c.push(It,Wt,at),c.push(Wt,X,at),q+=6}o.addGroup(d,q,M),d+=q,u+=Z}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function yr(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function pn(i){let t={};for(let e=0;e<i.length;e++){let n=yr(i[e]);for(let s in n)t[s]=n[s]}return t}function e0(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Kf(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:de.workingColorSpace}var n0={clone:yr,merge:pn},i0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,s0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ai=class extends Ds{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=i0,this.fragmentShader=s0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=yr(t.uniforms),this.uniformsGroups=e0(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},_r=class extends Wn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new se,this.projectionMatrix=new se,this.projectionMatrixInverse=new se,this.coordinateSystem=zi}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},rs=new z,rf=new Tt,of=new Tt,hn=class extends _r{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=ql*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Pc*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ql*2*Math.atan(Math.tan(Pc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){rs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(rs.x,rs.y).multiplyScalar(-t/rs.z),rs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(rs.x,rs.y).multiplyScalar(-t/rs.z)}getViewSize(t,e){return this.getViewBounds(t,rf,of),e.subVectors(of,rf)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Pc*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,h=a.fullHeight;r+=a.offsetX*s/c,e-=a.offsetY*n/h,s*=a.width/c,n*=a.height/h}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},rr=-90,or=1,Zl=class extends Wn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new hn(rr,or,t,e);s.layers=this.layers,this.add(s);let r=new hn(rr,or,t,e);r.layers=this.layers,this.add(r);let a=new hn(rr,or,t,e);a.layers=this.layers,this.add(a);let o=new hn(rr,or,t,e);o.layers=this.layers,this.add(o);let c=new hn(rr,or,t,e);c.layers=this.layers,this.add(c);let h=new hn(rr,or,t,e);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,c]=e;for(let h of e)this.remove(h);if(t===zi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===da)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let h of e)this.add(h),h.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,h,f]=this.children,l=t.getRenderTarget(),u=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,a),t.setRenderTarget(n,2,s),t.render(e,o),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,h),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,s),t.render(e,f),t.setRenderTarget(l,u,d),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},Ma=class extends gn{constructor(t,e,n,s,r,a,o,c,h,f){t=t!==void 0?t:[],e=e!==void 0?e:mr,super(t,e,n,s,r,a,o,c,h,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},$l=class extends Ln{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Ma(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:qe}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Us(5,5,5),r=new ai({name:"CubemapFromEquirect",uniforms:yr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Sn,blending:os});r.uniforms.tEquirect.value=e;let a=new Pe(s,r),o=e.minFilter;return e.minFilter===gi&&(e.minFilter=qe),new Zl(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,n,s){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},Kc=new z,r0=new z,o0=new Qt,Ni=class{constructor(t=new z(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Kc.subVectors(n,e).cross(r0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(Kc),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||o0.getNormalMatrix(t),s=this.coplanarPoint(Kc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ts=new yi,Ko=new z,wa=class{constructor(t=new Ni,e=new Ni,n=new Ni,s=new Ni,r=new Ni,a=new Ni){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=zi){let n=this.planes,s=t.elements,r=s[0],a=s[1],o=s[2],c=s[3],h=s[4],f=s[5],l=s[6],u=s[7],d=s[8],m=s[9],x=s[10],g=s[11],p=s[12],S=s[13],b=s[14],y=s[15];if(n[0].setComponents(c-r,u-h,g-d,y-p).normalize(),n[1].setComponents(c+r,u+h,g+d,y+p).normalize(),n[2].setComponents(c+a,u+f,g+m,y+S).normalize(),n[3].setComponents(c-a,u-f,g-m,y-S).normalize(),n[4].setComponents(c-o,u-l,g-x,y-b).normalize(),e===zi)n[5].setComponents(c+o,u+l,g+x,y+b).normalize();else if(e===da)n[5].setComponents(o,l,x,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ts.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ts.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ts)}intersectsSprite(t){return Ts.center.set(0,0,0),Ts.radius=.7071067811865476,Ts.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ts)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Ko.x=s.normal.x>0?t.max.x:t.min.x,Ko.y=s.normal.y>0?t.max.y:t.min.y,Ko.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Ko)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Qf(){let i=null,t=!1,e=null,n=null;function s(r,a){e(r,a),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function a0(i){let t=new WeakMap;function e(o,c){let h=o.array,f=o.usage,l=h.byteLength,u=i.createBuffer();i.bindBuffer(c,u),i.bufferData(c,h,f),o.onUploadCallback();let d;if(h instanceof Float32Array)d=i.FLOAT;else if(h instanceof Uint16Array)o.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)d=i.SHORT;else if(h instanceof Uint32Array)d=i.UNSIGNED_INT;else if(h instanceof Int32Array)d=i.INT;else if(h instanceof Int8Array)d=i.BYTE;else if(h instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:u,type:d,bytesPerElement:h.BYTES_PER_ELEMENT,version:o.version,size:l}}function n(o,c,h){let f=c.array,l=c.updateRanges;if(i.bindBuffer(h,o),l.length===0)i.bufferSubData(h,0,f);else{l.sort((d,m)=>d.start-m.start);let u=0;for(let d=1;d<l.length;d++){let m=l[u],x=l[d];x.start<=m.start+m.count+1?m.count=Math.max(m.count,x.start+x.count-m.start):(++u,l[u]=x)}l.length=u+1;for(let d=0,m=l.length;d<m;d++){let x=l[d];i.bufferSubData(h,x.start*f.BYTES_PER_ELEMENT,f,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=t.get(o);c&&(i.deleteBuffer(c.buffer),t.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let f=t.get(o);(!f||f.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let h=t.get(o);if(h===void 0)t.set(o,e(o,c));else if(h.version<o.version){if(h.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,o,c),h.version=o.version}}return{get:s,remove:r,update:a}}var co=class i extends ce{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),c=Math.floor(s),h=o+1,f=c+1,l=t/o,u=e/c,d=[],m=[],x=[],g=[];for(let p=0;p<f;p++){let S=p*u-a;for(let b=0;b<h;b++){let y=b*l-r;m.push(y,-S,0),x.push(0,0,1),g.push(b/o),g.push(1-p/c)}}for(let p=0;p<c;p++)for(let S=0;S<o;S++){let b=S+h*p,y=S+h*(p+1),C=S+1+h*(p+1),w=S+1+h*p;d.push(b,y,w),d.push(y,C,w)}this.setIndex(d),this.setAttribute("position",new oe(m,3)),this.setAttribute("normal",new oe(x,3)),this.setAttribute("uv",new oe(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},c0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,l0=`#ifdef USE_ALPHAHASH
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
#endif`,h0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,u0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,f0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,d0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,p0=`#ifdef USE_AOMAP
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
#endif`,m0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,g0=`#ifdef USE_BATCHING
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
#endif`,v0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,x0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,y0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,_0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,b0=`#ifdef USE_IRIDESCENCE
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
#endif`,M0=`#ifdef USE_BUMPMAP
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
#endif`,w0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,S0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,T0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,A0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,E0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,R0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,C0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,P0=`#if defined( USE_COLOR_ALPHA )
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
#endif`,I0=`#define PI 3.141592653589793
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
} // validated`,L0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,D0=`vec3 transformedNormal = objectNormal;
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
#endif`,U0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,N0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,z0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,F0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,O0="gl_FragColor = linearToOutputTexel( gl_FragColor );",B0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,k0=`#ifdef USE_ENVMAP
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
#endif`,V0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,G0=`#ifdef USE_ENVMAP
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
#endif`,H0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,W0=`#ifdef USE_ENVMAP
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
#endif`,q0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,X0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Y0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Z0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,$0=`#ifdef USE_GRADIENTMAP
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
}`,J0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,K0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Q0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,j0=`uniform bool receiveShadow;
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
#endif`,t1=`#ifdef USE_ENVMAP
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
#endif`,e1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,n1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,i1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,s1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,r1=`PhysicalMaterial material;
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
#endif`,o1=`struct PhysicalMaterial {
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
}`,a1=`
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
#endif`,c1=`#if defined( RE_IndirectDiffuse )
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
#endif`,l1=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,h1=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,u1=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,f1=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,d1=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,p1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,m1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,g1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,v1=`#if defined( USE_POINTS_UV )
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
#endif`,x1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,y1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,_1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,b1=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,M1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,w1=`#ifdef USE_MORPHTARGETS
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
#endif`,S1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,T1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,A1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,E1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,R1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,C1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,P1=`#ifdef USE_NORMALMAP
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
#endif`,I1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,L1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,D1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,U1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,N1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,z1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,F1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,O1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,B1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,k1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,V1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,G1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,H1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,W1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,q1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,X1=`float getShadowMask() {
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
}`,Y1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Z1=`#ifdef USE_SKINNING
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
#endif`,$1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,J1=`#ifdef USE_SKINNING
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
#endif`,K1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Q1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,j1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,eg=`#ifdef USE_TRANSMISSION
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
#endif`,ng=`#ifdef USE_TRANSMISSION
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
#endif`,ig=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,sg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,rg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,og=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,ag=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,cg=`uniform sampler2D t2D;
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
}`,lg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,hg=`#ifdef ENVMAP_TYPE_CUBE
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
}`,ug=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,fg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,dg=`#include <common>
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
}`,pg=`#if DEPTH_PACKING == 3200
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
}`,mg=`#define DISTANCE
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
}`,gg=`#define DISTANCE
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
}`,vg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,xg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,yg=`uniform float scale;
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
}`,_g=`uniform vec3 diffuse;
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
}`,bg=`#include <common>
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
}`,Mg=`uniform vec3 diffuse;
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
}`,wg=`#define LAMBERT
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
}`,Sg=`#define LAMBERT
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
}`,Tg=`#define MATCAP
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
}`,Ag=`#define MATCAP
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
}`,Eg=`#define NORMAL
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
}`,Rg=`#define NORMAL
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
}`,Cg=`#define PHONG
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
}`,Pg=`#define PHONG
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
}`,Ig=`#define STANDARD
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
}`,Lg=`#define STANDARD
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
}`,Dg=`#define TOON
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
}`,Ug=`#define TOON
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
}`,Ng=`uniform float size;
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
}`,zg=`uniform vec3 diffuse;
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
}`,Fg=`#include <common>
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
}`,Og=`uniform vec3 color;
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
}`,Bg=`uniform float rotation;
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
}`,kg=`uniform vec3 diffuse;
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
}`,ne={alphahash_fragment:c0,alphahash_pars_fragment:l0,alphamap_fragment:h0,alphamap_pars_fragment:u0,alphatest_fragment:f0,alphatest_pars_fragment:d0,aomap_fragment:p0,aomap_pars_fragment:m0,batching_pars_vertex:g0,batching_vertex:v0,begin_vertex:x0,beginnormal_vertex:y0,bsdfs:_0,iridescence_fragment:b0,bumpmap_pars_fragment:M0,clipping_planes_fragment:w0,clipping_planes_pars_fragment:S0,clipping_planes_pars_vertex:T0,clipping_planes_vertex:A0,color_fragment:E0,color_pars_fragment:R0,color_pars_vertex:C0,color_vertex:P0,common:I0,cube_uv_reflection_fragment:L0,defaultnormal_vertex:D0,displacementmap_pars_vertex:U0,displacementmap_vertex:N0,emissivemap_fragment:z0,emissivemap_pars_fragment:F0,colorspace_fragment:O0,colorspace_pars_fragment:B0,envmap_fragment:k0,envmap_common_pars_fragment:V0,envmap_pars_fragment:G0,envmap_pars_vertex:H0,envmap_physical_pars_fragment:t1,envmap_vertex:W0,fog_vertex:q0,fog_pars_vertex:X0,fog_fragment:Y0,fog_pars_fragment:Z0,gradientmap_pars_fragment:$0,lightmap_pars_fragment:J0,lights_lambert_fragment:K0,lights_lambert_pars_fragment:Q0,lights_pars_begin:j0,lights_toon_fragment:e1,lights_toon_pars_fragment:n1,lights_phong_fragment:i1,lights_phong_pars_fragment:s1,lights_physical_fragment:r1,lights_physical_pars_fragment:o1,lights_fragment_begin:a1,lights_fragment_maps:c1,lights_fragment_end:l1,logdepthbuf_fragment:h1,logdepthbuf_pars_fragment:u1,logdepthbuf_pars_vertex:f1,logdepthbuf_vertex:d1,map_fragment:p1,map_pars_fragment:m1,map_particle_fragment:g1,map_particle_pars_fragment:v1,metalnessmap_fragment:x1,metalnessmap_pars_fragment:y1,morphinstance_vertex:_1,morphcolor_vertex:b1,morphnormal_vertex:M1,morphtarget_pars_vertex:w1,morphtarget_vertex:S1,normal_fragment_begin:T1,normal_fragment_maps:A1,normal_pars_fragment:E1,normal_pars_vertex:R1,normal_vertex:C1,normalmap_pars_fragment:P1,clearcoat_normal_fragment_begin:I1,clearcoat_normal_fragment_maps:L1,clearcoat_pars_fragment:D1,iridescence_pars_fragment:U1,opaque_fragment:N1,packing:z1,premultiplied_alpha_fragment:F1,project_vertex:O1,dithering_fragment:B1,dithering_pars_fragment:k1,roughnessmap_fragment:V1,roughnessmap_pars_fragment:G1,shadowmap_pars_fragment:H1,shadowmap_pars_vertex:W1,shadowmap_vertex:q1,shadowmask_pars_fragment:X1,skinbase_vertex:Y1,skinning_pars_vertex:Z1,skinning_vertex:$1,skinnormal_vertex:J1,specularmap_fragment:K1,specularmap_pars_fragment:Q1,tonemapping_fragment:j1,tonemapping_pars_fragment:tg,transmission_fragment:eg,transmission_pars_fragment:ng,uv_pars_fragment:ig,uv_pars_vertex:sg,uv_vertex:rg,worldpos_vertex:og,background_vert:ag,background_frag:cg,backgroundCube_vert:lg,backgroundCube_frag:hg,cube_vert:ug,cube_frag:fg,depth_vert:dg,depth_frag:pg,distanceRGBA_vert:mg,distanceRGBA_frag:gg,equirect_vert:vg,equirect_frag:xg,linedashed_vert:yg,linedashed_frag:_g,meshbasic_vert:bg,meshbasic_frag:Mg,meshlambert_vert:wg,meshlambert_frag:Sg,meshmatcap_vert:Tg,meshmatcap_frag:Ag,meshnormal_vert:Eg,meshnormal_frag:Rg,meshphong_vert:Cg,meshphong_frag:Pg,meshphysical_vert:Ig,meshphysical_frag:Lg,meshtoon_vert:Dg,meshtoon_frag:Ug,points_vert:Ng,points_frag:zg,shadow_vert:Fg,shadow_frag:Og,sprite_vert:Bg,sprite_frag:kg},yt={common:{diffuse:{value:new ve(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Qt},alphaMap:{value:null},alphaMapTransform:{value:new Qt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Qt}},envmap:{envMap:{value:null},envMapRotation:{value:new Qt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Qt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Qt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Qt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Qt},normalScale:{value:new Tt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Qt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Qt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Qt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Qt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ve(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ve(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Qt},alphaTest:{value:0},uvTransform:{value:new Qt}},sprite:{diffuse:{value:new ve(16777215)},opacity:{value:1},center:{value:new Tt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Qt},alphaMap:{value:null},alphaMapTransform:{value:new Qt},alphaTest:{value:0}}},pi={basic:{uniforms:pn([yt.common,yt.specularmap,yt.envmap,yt.aomap,yt.lightmap,yt.fog]),vertexShader:ne.meshbasic_vert,fragmentShader:ne.meshbasic_frag},lambert:{uniforms:pn([yt.common,yt.specularmap,yt.envmap,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.fog,yt.lights,{emissive:{value:new ve(0)}}]),vertexShader:ne.meshlambert_vert,fragmentShader:ne.meshlambert_frag},phong:{uniforms:pn([yt.common,yt.specularmap,yt.envmap,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.fog,yt.lights,{emissive:{value:new ve(0)},specular:{value:new ve(1118481)},shininess:{value:30}}]),vertexShader:ne.meshphong_vert,fragmentShader:ne.meshphong_frag},standard:{uniforms:pn([yt.common,yt.envmap,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.roughnessmap,yt.metalnessmap,yt.fog,yt.lights,{emissive:{value:new ve(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ne.meshphysical_vert,fragmentShader:ne.meshphysical_frag},toon:{uniforms:pn([yt.common,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.gradientmap,yt.fog,yt.lights,{emissive:{value:new ve(0)}}]),vertexShader:ne.meshtoon_vert,fragmentShader:ne.meshtoon_frag},matcap:{uniforms:pn([yt.common,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.fog,{matcap:{value:null}}]),vertexShader:ne.meshmatcap_vert,fragmentShader:ne.meshmatcap_frag},points:{uniforms:pn([yt.points,yt.fog]),vertexShader:ne.points_vert,fragmentShader:ne.points_frag},dashed:{uniforms:pn([yt.common,yt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ne.linedashed_vert,fragmentShader:ne.linedashed_frag},depth:{uniforms:pn([yt.common,yt.displacementmap]),vertexShader:ne.depth_vert,fragmentShader:ne.depth_frag},normal:{uniforms:pn([yt.common,yt.bumpmap,yt.normalmap,yt.displacementmap,{opacity:{value:1}}]),vertexShader:ne.meshnormal_vert,fragmentShader:ne.meshnormal_frag},sprite:{uniforms:pn([yt.sprite,yt.fog]),vertexShader:ne.sprite_vert,fragmentShader:ne.sprite_frag},background:{uniforms:{uvTransform:{value:new Qt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ne.background_vert,fragmentShader:ne.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Qt}},vertexShader:ne.backgroundCube_vert,fragmentShader:ne.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ne.cube_vert,fragmentShader:ne.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ne.equirect_vert,fragmentShader:ne.equirect_frag},distanceRGBA:{uniforms:pn([yt.common,yt.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ne.distanceRGBA_vert,fragmentShader:ne.distanceRGBA_frag},shadow:{uniforms:pn([yt.lights,yt.fog,{color:{value:new ve(0)},opacity:{value:1}}]),vertexShader:ne.shadow_vert,fragmentShader:ne.shadow_frag}};pi.physical={uniforms:pn([pi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Qt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Qt},clearcoatNormalScale:{value:new Tt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Qt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Qt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Qt},sheen:{value:0},sheenColor:{value:new ve(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Qt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Qt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Qt},transmissionSamplerSize:{value:new Tt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Qt},attenuationDistance:{value:0},attenuationColor:{value:new ve(0)},specularColor:{value:new ve(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Qt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Qt},anisotropyVector:{value:new Tt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Qt}}]),vertexShader:ne.meshphysical_vert,fragmentShader:ne.meshphysical_frag};var Qo={r:0,b:0,g:0},As=new Tn,Vg=new se;function Gg(i,t,e,n,s,r,a){let o=new ve(0),c=r===!0?0:1,h,f,l=null,u=0,d=null;function m(S){let b=S.isScene===!0?S.background:null;return b&&b.isTexture&&(b=(S.backgroundBlurriness>0?e:t).get(b)),b}function x(S){let b=!1,y=m(S);y===null?p(o,c):y&&y.isColor&&(p(y,1),b=!0);let C=i.xr.getEnvironmentBlendMode();C==="additive"?n.buffers.color.setClear(0,0,0,1,a):C==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||b)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(S,b){let y=m(b);y&&(y.isCubeTexture||y.mapping===za)?(f===void 0&&(f=new Pe(new Us(1,1,1),new ai({name:"BackgroundCubeMaterial",uniforms:yr(pi.backgroundCube.uniforms),vertexShader:pi.backgroundCube.vertexShader,fragmentShader:pi.backgroundCube.fragmentShader,side:Sn,depthTest:!1,depthWrite:!1,fog:!1})),f.geometry.deleteAttribute("normal"),f.geometry.deleteAttribute("uv"),f.onBeforeRender=function(C,w,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(f.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(f)),As.copy(b.backgroundRotation),As.x*=-1,As.y*=-1,As.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(As.y*=-1,As.z*=-1),f.material.uniforms.envMap.value=y,f.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,f.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,f.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,f.material.uniforms.backgroundRotation.value.setFromMatrix4(Vg.makeRotationFromEuler(As)),f.material.toneMapped=de.getTransfer(y.colorSpace)!==Ee,(l!==y||u!==y.version||d!==i.toneMapping)&&(f.material.needsUpdate=!0,l=y,u=y.version,d=i.toneMapping),f.layers.enableAll(),S.unshift(f,f.geometry,f.material,0,0,null)):y&&y.isTexture&&(h===void 0&&(h=new Pe(new co(2,2),new ai({name:"BackgroundMaterial",uniforms:yr(pi.background.uniforms),vertexShader:pi.background.vertexShader,fragmentShader:pi.background.fragmentShader,side:cs,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),Object.defineProperty(h.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(h)),h.material.uniforms.t2D.value=y,h.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,h.material.toneMapped=de.getTransfer(y.colorSpace)!==Ee,y.matrixAutoUpdate===!0&&y.updateMatrix(),h.material.uniforms.uvTransform.value.copy(y.matrix),(l!==y||u!==y.version||d!==i.toneMapping)&&(h.material.needsUpdate=!0,l=y,u=y.version,d=i.toneMapping),h.layers.enableAll(),S.unshift(h,h.geometry,h.material,0,0,null))}function p(S,b){S.getRGB(Qo,Kf(i)),n.buffers.color.setClear(Qo.r,Qo.g,Qo.b,b,a)}return{getClearColor:function(){return o},setClearColor:function(S,b=1){o.set(S),c=b,p(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(S){c=S,p(o,c)},render:x,addToRenderList:g}}function Hg(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,a=!1;function o(_,T,D,P,U){let F=!1,O=l(P,D,T);r!==O&&(r=O,h(r.object)),F=d(_,P,D,U),F&&m(_,P,D,U),U!==null&&t.update(U,i.ELEMENT_ARRAY_BUFFER),(F||a)&&(a=!1,y(_,T,D,P),U!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(U).buffer))}function c(){return i.createVertexArray()}function h(_){return i.bindVertexArray(_)}function f(_){return i.deleteVertexArray(_)}function l(_,T,D){let P=D.wireframe===!0,U=n[_.id];U===void 0&&(U={},n[_.id]=U);let F=U[T.id];F===void 0&&(F={},U[T.id]=F);let O=F[P];return O===void 0&&(O=u(c()),F[P]=O),O}function u(_){let T=[],D=[],P=[];for(let U=0;U<e;U++)T[U]=0,D[U]=0,P[U]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:T,enabledAttributes:D,attributeDivisors:P,object:_,attributes:{},index:null}}function d(_,T,D,P){let U=r.attributes,F=T.attributes,O=0,Z=D.getAttributes();for(let q in Z)if(Z[q].location>=0){let gt=U[q],wt=F[q];if(wt===void 0&&(q==="instanceMatrix"&&_.instanceMatrix&&(wt=_.instanceMatrix),q==="instanceColor"&&_.instanceColor&&(wt=_.instanceColor)),gt===void 0||gt.attribute!==wt||wt&&gt.data!==wt.data)return!0;O++}return r.attributesNum!==O||r.index!==P}function m(_,T,D,P){let U={},F=T.attributes,O=0,Z=D.getAttributes();for(let q in Z)if(Z[q].location>=0){let gt=F[q];gt===void 0&&(q==="instanceMatrix"&&_.instanceMatrix&&(gt=_.instanceMatrix),q==="instanceColor"&&_.instanceColor&&(gt=_.instanceColor));let wt={};wt.attribute=gt,gt&&gt.data&&(wt.data=gt.data),U[q]=wt,O++}r.attributes=U,r.attributesNum=O,r.index=P}function x(){let _=r.newAttributes;for(let T=0,D=_.length;T<D;T++)_[T]=0}function g(_){p(_,0)}function p(_,T){let D=r.newAttributes,P=r.enabledAttributes,U=r.attributeDivisors;D[_]=1,P[_]===0&&(i.enableVertexAttribArray(_),P[_]=1),U[_]!==T&&(i.vertexAttribDivisor(_,T),U[_]=T)}function S(){let _=r.newAttributes,T=r.enabledAttributes;for(let D=0,P=T.length;D<P;D++)T[D]!==_[D]&&(i.disableVertexAttribArray(D),T[D]=0)}function b(_,T,D,P,U,F,O){O===!0?i.vertexAttribIPointer(_,T,D,U,F):i.vertexAttribPointer(_,T,D,P,U,F)}function y(_,T,D,P){x();let U=P.attributes,F=D.getAttributes(),O=T.defaultAttributeValues;for(let Z in F){let q=F[Z];if(q.location>=0){let it=U[Z];if(it===void 0&&(Z==="instanceMatrix"&&_.instanceMatrix&&(it=_.instanceMatrix),Z==="instanceColor"&&_.instanceColor&&(it=_.instanceColor)),it!==void 0){let gt=it.normalized,wt=it.itemSize,It=t.get(it);if(It===void 0)continue;let Wt=It.buffer,X=It.type,at=It.bytesPerElement,st=X===i.INT||X===i.UNSIGNED_INT||it.gpuType===Ph;if(it.isInterleavedBufferAttribute){let ct=it.data,Lt=ct.stride,Ct=it.offset;if(ct.isInstancedInterleavedBuffer){for(let qt=0;qt<q.locationSize;qt++)p(q.location+qt,ct.meshPerAttribute);_.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=ct.meshPerAttribute*ct.count)}else for(let qt=0;qt<q.locationSize;qt++)g(q.location+qt);i.bindBuffer(i.ARRAY_BUFFER,Wt);for(let qt=0;qt<q.locationSize;qt++)b(q.location+qt,wt/q.locationSize,X,gt,Lt*at,(Ct+wt/q.locationSize*qt)*at,st)}else{if(it.isInstancedBufferAttribute){for(let ct=0;ct<q.locationSize;ct++)p(q.location+ct,it.meshPerAttribute);_.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=it.meshPerAttribute*it.count)}else for(let ct=0;ct<q.locationSize;ct++)g(q.location+ct);i.bindBuffer(i.ARRAY_BUFFER,Wt);for(let ct=0;ct<q.locationSize;ct++)b(q.location+ct,wt/q.locationSize,X,gt,wt*at,wt/q.locationSize*ct*at,st)}}else if(O!==void 0){let gt=O[Z];if(gt!==void 0)switch(gt.length){case 2:i.vertexAttrib2fv(q.location,gt);break;case 3:i.vertexAttrib3fv(q.location,gt);break;case 4:i.vertexAttrib4fv(q.location,gt);break;default:i.vertexAttrib1fv(q.location,gt)}}}}S()}function C(){I();for(let _ in n){let T=n[_];for(let D in T){let P=T[D];for(let U in P)f(P[U].object),delete P[U];delete T[D]}delete n[_]}}function w(_){if(n[_.id]===void 0)return;let T=n[_.id];for(let D in T){let P=T[D];for(let U in P)f(P[U].object),delete P[U];delete T[D]}delete n[_.id]}function A(_){for(let T in n){let D=n[T];if(D[_.id]===void 0)continue;let P=D[_.id];for(let U in P)f(P[U].object),delete P[U];delete D[_.id]}}function I(){M(),a=!0,r!==s&&(r=s,h(r.object))}function M(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:I,resetDefaultState:M,dispose:C,releaseStatesOfGeometry:w,releaseStatesOfProgram:A,initAttributes:x,enableAttribute:g,disableUnusedAttributes:S}}function Wg(i,t,e){let n;function s(h){n=h}function r(h,f){i.drawArrays(n,h,f),e.update(f,n,1)}function a(h,f,l){l!==0&&(i.drawArraysInstanced(n,h,f,l),e.update(f,n,l))}function o(h,f,l){if(l===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,h,0,f,0,l);let d=0;for(let m=0;m<l;m++)d+=f[m];e.update(d,n,1)}function c(h,f,l,u){if(l===0)return;let d=t.get("WEBGL_multi_draw");if(d===null)for(let m=0;m<h.length;m++)a(h[m],f[m],u[m]);else{d.multiDrawArraysInstancedWEBGL(n,h,0,f,0,u,0,l);let m=0;for(let x=0;x<l;x++)m+=f[x]*u[x];e.update(m,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function qg(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let A=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(A){return!(A!==mn&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(A){let I=A===po&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(A!==In&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==vi&&!I)}function c(A){if(A==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=e.precision!==void 0?e.precision:"highp",f=c(h);f!==h&&(console.warn("THREE.WebGLRenderer:",h,"not supported, using",f,"instead."),h=f);let l=e.logarithmicDepthBuffer===!0,u=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),S=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),b=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),C=m>0,w=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:h,logarithmicDepthBuffer:l,reverseDepthBuffer:u,maxTextures:d,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:S,maxVaryings:b,maxFragmentUniforms:y,vertexTextures:C,maxSamples:w}}function Xg(i){let t=this,e=null,n=0,s=!1,r=!1,a=new Ni,o=new Qt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(l,u){let d=l.length!==0||u||n!==0||s;return s=u,n=l.length,d},this.beginShadows=function(){r=!0,f(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(l,u){e=f(l,u,0)},this.setState=function(l,u,d){let m=l.clippingPlanes,x=l.clipIntersection,g=l.clipShadows,p=i.get(l);if(!s||m===null||m.length===0||r&&!g)r?f(null):h();else{let S=r?0:n,b=S*4,y=p.clippingState||null;c.value=y,y=f(m,u,b,d);for(let C=0;C!==b;++C)y[C]=e[C];p.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=S}};function h(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function f(l,u,d,m){let x=l!==null?l.length:0,g=null;if(x!==0){if(g=c.value,m!==!0||g===null){let p=d+x*4,S=u.matrixWorldInverse;o.getNormalMatrix(S),(g===null||g.length<p)&&(g=new Float32Array(p));for(let b=0,y=d;b!==x;++b,y+=4)a.copy(l[b]).applyMatrix4(S,o),a.normal.toArray(g,y),g[y+3]=a.constant}c.value=g,c.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,g}}function Yg(i){let t=new WeakMap;function e(a,o){return o===pl?a.mapping=mr:o===ml&&(a.mapping=gr),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===pl||o===ml)if(t.has(a)){let c=t.get(a).texture;return e(c,a.mapping)}else{let c=a.image;if(c&&c.height>0){let h=new $l(c.height);return h.fromEquirectangularTexture(i,a),t.set(a,h),a.addEventListener("dispose",s),e(h.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let c=t.get(o);c!==void 0&&(t.delete(o),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var lo=class extends _r{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let h=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=h*this.view.offsetX,a=r+h*this.view.width,o-=f*this.view.offsetY,c=o-f*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},lr=4,af=[.125,.215,.35,.446,.526,.582],Is=20,Qc=new lo,cf=new ve,jc=null,tl=0,el=0,nl=!1,Rs=(1+Math.sqrt(5))/2,ar=1/Rs,lf=[new z(-Rs,ar,0),new z(Rs,ar,0),new z(-ar,0,Rs),new z(ar,0,Rs),new z(0,Rs,-ar),new z(0,Rs,ar),new z(-1,1,-1),new z(1,1,-1),new z(-1,1,1),new z(1,1,1)],Sa=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){jc=this._renderer.getRenderTarget(),tl=this._renderer.getActiveCubeFace(),el=this._renderer.getActiveMipmapLevel(),nl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ff(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=uf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(jc,tl,el),this._renderer.xr.enabled=nl,t.scissorTest=!1,jo(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===mr||t.mapping===gr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),jc=this._renderer.getRenderTarget(),tl=this._renderer.getActiveCubeFace(),el=this._renderer.getActiveMipmapLevel(),nl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:qe,minFilter:qe,generateMipmaps:!1,type:po,format:mn,colorSpace:us,depthBuffer:!1},s=hf(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=hf(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Zg(r)),this._blurMaterial=$g(r,t,e)}return s}_compileMaterial(t){let e=new Pe(this._lodPlanes[0],t);this._renderer.compile(e,Qc)}_sceneToCubeUV(t,e,n,s){let o=new hn(90,1,e,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],f=this._renderer,l=f.autoClear,u=f.toneMapping;f.getClearColor(cf),f.toneMapping=xi,f.autoClear=!1;let d=new ya({name:"PMREM.Background",side:Sn,depthWrite:!1,depthTest:!1}),m=new Pe(new Us,d),x=!1,g=t.background;g?g.isColor&&(d.color.copy(g),t.background=null,x=!0):(d.color.copy(cf),x=!0);for(let p=0;p<6;p++){let S=p%3;S===0?(o.up.set(0,c[p],0),o.lookAt(h[p],0,0)):S===1?(o.up.set(0,0,c[p]),o.lookAt(0,h[p],0)):(o.up.set(0,c[p],0),o.lookAt(0,0,h[p]));let b=this._cubeSize;jo(s,S*b,p>2?b:0,b,b),f.setRenderTarget(s),x&&f.render(m,o),f.render(t,o)}m.geometry.dispose(),m.material.dispose(),f.toneMapping=u,f.autoClear=l,t.background=g}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===mr||t.mapping===gr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=ff()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=uf());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new Pe(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;let c=this._cubeSize;jo(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(a,Qc)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=lf[(s-r-1)%lf.length];this._blur(t,r-1,r,a,o)}e.autoClear=n}_blur(t,e,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,s,"latitudinal",r),this._halfBlur(a,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,a,o){let c=this._renderer,h=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let f=3,l=new Pe(this._lodPlanes[s],h),u=h.uniforms,d=this._sizeLods[n]-1,m=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Is-1),x=r/m,g=isFinite(r)?1+Math.floor(f*x):Is;g>Is&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Is}`);let p=[],S=0;for(let A=0;A<Is;++A){let I=A/x,M=Math.exp(-I*I/2);p.push(M),A===0?S+=M:A<g&&(S+=2*M)}for(let A=0;A<p.length;A++)p[A]=p[A]/S;u.envMap.value=t.texture,u.samples.value=g,u.weights.value=p,u.latitudinal.value=a==="latitudinal",o&&(u.poleAxis.value=o);let{_lodMax:b}=this;u.dTheta.value=m,u.mipInt.value=b-n;let y=this._sizeLods[s],C=3*y*(s>b-lr?s-b+lr:0),w=4*(this._cubeSize-y);jo(e,C,w,3*y,2*y),c.setRenderTarget(e),c.render(l,Qc)}};function Zg(i){let t=[],e=[],n=[],s=i,r=i-lr+1+af.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);e.push(o);let c=1/o;a>i-lr?c=af[a-i+lr-1]:a===0&&(c=0),n.push(c);let h=1/(o-2),f=-h,l=1+h,u=[f,f,l,f,l,l,f,f,l,l,f,l],d=6,m=6,x=3,g=2,p=1,S=new Float32Array(x*m*d),b=new Float32Array(g*m*d),y=new Float32Array(p*m*d);for(let w=0;w<d;w++){let A=w%3*2/3-1,I=w>2?0:-1,M=[A,I,0,A+2/3,I,0,A+2/3,I+1,0,A,I,0,A+2/3,I+1,0,A,I+1,0];S.set(M,x*m*w),b.set(u,g*m*w);let _=[w,w,w,w,w,w];y.set(_,p*m*w)}let C=new ce;C.setAttribute("position",new Kt(S,x)),C.setAttribute("uv",new Kt(b,g)),C.setAttribute("faceIndex",new Kt(y,p)),t.push(C),s>lr&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function hf(i,t,e){let n=new Ln(i,t,e);return n.texture.mapping=za,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function jo(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function $g(i,t,e){let n=new Float32Array(Is),s=new z(0,1,0);return new ai({name:"SphericalGaussianBlur",defines:{n:Is,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Fh(),fragmentShader:`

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
		`,blending:os,depthTest:!1,depthWrite:!1})}function uf(){return new ai({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Fh(),fragmentShader:`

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
		`,blending:os,depthTest:!1,depthWrite:!1})}function ff(){return new ai({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Fh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:os,depthTest:!1,depthWrite:!1})}function Fh(){return`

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
	`}function Jg(i){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){let c=o.mapping,h=c===pl||c===ml,f=c===mr||c===gr;if(h||f){let l=t.get(o),u=l!==void 0?l.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==u)return e===null&&(e=new Sa(i)),l=h?e.fromEquirectangular(o,l):e.fromCubemap(o,l),l.texture.pmremVersion=o.pmremVersion,t.set(o,l),l.texture;if(l!==void 0)return l.texture;{let d=o.image;return h&&d&&d.height>0||f&&d&&s(d)?(e===null&&(e=new Sa(i)),l=h?e.fromEquirectangular(o):e.fromCubemap(o),l.texture.pmremVersion=o.pmremVersion,t.set(o,l),o.addEventListener("dispose",r),l.texture):null}}}return o}function s(o){let c=0,h=6;for(let f=0;f<h;f++)o[f]!==void 0&&c++;return c===h}function r(o){let c=o.target;c.removeEventListener("dispose",r);let h=t.get(c);h!==void 0&&(t.delete(c),h.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function Kg(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Qr("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Qg(i,t,e,n){let s={},r=new WeakMap;function a(l){let u=l.target;u.index!==null&&t.remove(u.index);for(let m in u.attributes)t.remove(u.attributes[m]);for(let m in u.morphAttributes){let x=u.morphAttributes[m];for(let g=0,p=x.length;g<p;g++)t.remove(x[g])}u.removeEventListener("dispose",a),delete s[u.id];let d=r.get(u);d&&(t.remove(d),r.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function o(l,u){return s[u.id]===!0||(u.addEventListener("dispose",a),s[u.id]=!0,e.memory.geometries++),u}function c(l){let u=l.attributes;for(let m in u)t.update(u[m],i.ARRAY_BUFFER);let d=l.morphAttributes;for(let m in d){let x=d[m];for(let g=0,p=x.length;g<p;g++)t.update(x[g],i.ARRAY_BUFFER)}}function h(l){let u=[],d=l.index,m=l.attributes.position,x=0;if(d!==null){let S=d.array;x=d.version;for(let b=0,y=S.length;b<y;b+=3){let C=S[b+0],w=S[b+1],A=S[b+2];u.push(C,w,w,A,A,C)}}else if(m!==void 0){let S=m.array;x=m.version;for(let b=0,y=S.length/3-1;b<y;b+=3){let C=b+0,w=b+1,A=b+2;u.push(C,w,w,A,A,C)}}else return;let g=new($f(u)?ba:_a)(u,1);g.version=x;let p=r.get(l);p&&t.remove(p),r.set(l,g)}function f(l){let u=r.get(l);if(u){let d=l.index;d!==null&&u.version<d.version&&h(l)}else h(l);return r.get(l)}return{get:o,update:c,getWireframeAttribute:f}}function jg(i,t,e){let n;function s(u){n=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function c(u,d){i.drawElements(n,d,r,u*a),e.update(d,n,1)}function h(u,d,m){m!==0&&(i.drawElementsInstanced(n,d,r,u*a,m),e.update(d,n,m))}function f(u,d,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,u,0,m);let g=0;for(let p=0;p<m;p++)g+=d[p];e.update(g,n,1)}function l(u,d,m,x){if(m===0)return;let g=t.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<u.length;p++)h(u[p]/a,d[p],x[p]);else{g.multiDrawElementsInstancedWEBGL(n,d,0,r,u,0,x,0,m);let p=0;for(let S=0;S<m;S++)p+=d[S]*x[S];e.update(p,n,1)}}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=h,this.renderMultiDraw=f,this.renderMultiDrawInstances=l}function tv(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function ev(i,t,e){let n=new WeakMap,s=new _e;function r(a,o,c){let h=a.morphTargetInfluences,f=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,l=f!==void 0?f.length:0,u=n.get(o);if(u===void 0||u.count!==l){let M=function(){A.dispose(),n.delete(o),o.removeEventListener("dispose",M)};u!==void 0&&u.texture.dispose();let d=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],S=o.morphAttributes.color||[],b=0;d===!0&&(b=1),m===!0&&(b=2),x===!0&&(b=3);let y=o.attributes.position.count*b,C=1;y>t.maxTextureSize&&(C=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let w=new Float32Array(y*C*4*l),A=new oo(w,y,C,l);A.type=vi,A.needsUpdate=!0;let I=b*4;for(let _=0;_<l;_++){let T=g[_],D=p[_],P=S[_],U=y*C*4*_;for(let F=0;F<T.count;F++){let O=F*I;d===!0&&(s.fromBufferAttribute(T,F),w[U+O+0]=s.x,w[U+O+1]=s.y,w[U+O+2]=s.z,w[U+O+3]=0),m===!0&&(s.fromBufferAttribute(D,F),w[U+O+4]=s.x,w[U+O+5]=s.y,w[U+O+6]=s.z,w[U+O+7]=0),x===!0&&(s.fromBufferAttribute(P,F),w[U+O+8]=s.x,w[U+O+9]=s.y,w[U+O+10]=s.z,w[U+O+11]=P.itemSize===4?s.w:1)}}u={count:l,texture:A,size:new Tt(y,C)},n.set(o,u),o.addEventListener("dispose",M)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let d=0;for(let x=0;x<h.length;x++)d+=h[x];let m=o.morphTargetsRelative?1:1-d;c.getUniforms().setValue(i,"morphTargetBaseInfluence",m),c.getUniforms().setValue(i,"morphTargetInfluences",h)}c.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function nv(i,t,e,n){let s=new WeakMap;function r(c){let h=n.render.frame,f=c.geometry,l=t.get(c,f);if(s.get(l)!==h&&(t.update(l),s.set(l,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),s.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,h))),c.isSkinnedMesh){let u=c.skeleton;s.get(u)!==h&&(u.update(),s.set(u,h))}return l}function a(){s=new WeakMap}function o(c){let h=c.target;h.removeEventListener("dispose",o),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:r,dispose:a}}var br=class extends gn{constructor(t,e,n,s,r,a,o,c,h,f=ur){if(f!==ur&&f!==xr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&f===ur&&(n=Oi),n===void 0&&f===xr&&(n=vr),super(null,s,r,a,o,c,f,n,h),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:un,this.minFilter=c!==void 0?c:un,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},jf=new gn,df=new br(1,1),td=new oo,ed=new ao,nd=new Ma,pf=[],mf=[],gf=new Float32Array(16),vf=new Float32Array(9),xf=new Float32Array(4);function Tr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=pf[s];if(r===void 0&&(r=new Float32Array(s),pf[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function Xe(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Ye(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Ba(i,t){let e=mf[t];e===void 0&&(e=new Int32Array(t),mf[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function iv(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function sv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Xe(e,t))return;i.uniform2fv(this.addr,t),Ye(e,t)}}function rv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Xe(e,t))return;i.uniform3fv(this.addr,t),Ye(e,t)}}function ov(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Xe(e,t))return;i.uniform4fv(this.addr,t),Ye(e,t)}}function av(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Xe(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Ye(e,t)}else{if(Xe(e,n))return;xf.set(n),i.uniformMatrix2fv(this.addr,!1,xf),Ye(e,n)}}function cv(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Xe(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Ye(e,t)}else{if(Xe(e,n))return;vf.set(n),i.uniformMatrix3fv(this.addr,!1,vf),Ye(e,n)}}function lv(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Xe(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Ye(e,t)}else{if(Xe(e,n))return;gf.set(n),i.uniformMatrix4fv(this.addr,!1,gf),Ye(e,n)}}function hv(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function uv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Xe(e,t))return;i.uniform2iv(this.addr,t),Ye(e,t)}}function fv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Xe(e,t))return;i.uniform3iv(this.addr,t),Ye(e,t)}}function dv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Xe(e,t))return;i.uniform4iv(this.addr,t),Ye(e,t)}}function pv(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function mv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Xe(e,t))return;i.uniform2uiv(this.addr,t),Ye(e,t)}}function gv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Xe(e,t))return;i.uniform3uiv(this.addr,t),Ye(e,t)}}function vv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Xe(e,t))return;i.uniform4uiv(this.addr,t),Ye(e,t)}}function xv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(df.compareFunction=Oa,r=df):r=jf,e.setTexture2D(t||r,s)}function yv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||ed,s)}function _v(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||nd,s)}function bv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||td,s)}function Mv(i){switch(i){case 5126:return iv;case 35664:return sv;case 35665:return rv;case 35666:return ov;case 35674:return av;case 35675:return cv;case 35676:return lv;case 5124:case 35670:return hv;case 35667:case 35671:return uv;case 35668:case 35672:return fv;case 35669:case 35673:return dv;case 5125:return pv;case 36294:return mv;case 36295:return gv;case 36296:return vv;case 35678:case 36198:case 36298:case 36306:case 35682:return xv;case 35679:case 36299:case 36307:return yv;case 35680:case 36300:case 36308:case 36293:return _v;case 36289:case 36303:case 36311:case 36292:return bv}}function wv(i,t){i.uniform1fv(this.addr,t)}function Sv(i,t){let e=Tr(t,this.size,2);i.uniform2fv(this.addr,e)}function Tv(i,t){let e=Tr(t,this.size,3);i.uniform3fv(this.addr,e)}function Av(i,t){let e=Tr(t,this.size,4);i.uniform4fv(this.addr,e)}function Ev(i,t){let e=Tr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Rv(i,t){let e=Tr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Cv(i,t){let e=Tr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Pv(i,t){i.uniform1iv(this.addr,t)}function Iv(i,t){i.uniform2iv(this.addr,t)}function Lv(i,t){i.uniform3iv(this.addr,t)}function Dv(i,t){i.uniform4iv(this.addr,t)}function Uv(i,t){i.uniform1uiv(this.addr,t)}function Nv(i,t){i.uniform2uiv(this.addr,t)}function zv(i,t){i.uniform3uiv(this.addr,t)}function Fv(i,t){i.uniform4uiv(this.addr,t)}function Ov(i,t,e){let n=this.cache,s=t.length,r=Ba(e,s);Xe(n,r)||(i.uniform1iv(this.addr,r),Ye(n,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||jf,r[a])}function Bv(i,t,e){let n=this.cache,s=t.length,r=Ba(e,s);Xe(n,r)||(i.uniform1iv(this.addr,r),Ye(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||ed,r[a])}function kv(i,t,e){let n=this.cache,s=t.length,r=Ba(e,s);Xe(n,r)||(i.uniform1iv(this.addr,r),Ye(n,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||nd,r[a])}function Vv(i,t,e){let n=this.cache,s=t.length,r=Ba(e,s);Xe(n,r)||(i.uniform1iv(this.addr,r),Ye(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||td,r[a])}function Gv(i){switch(i){case 5126:return wv;case 35664:return Sv;case 35665:return Tv;case 35666:return Av;case 35674:return Ev;case 35675:return Rv;case 35676:return Cv;case 5124:case 35670:return Pv;case 35667:case 35671:return Iv;case 35668:case 35672:return Lv;case 35669:case 35673:return Dv;case 5125:return Uv;case 36294:return Nv;case 36295:return zv;case 36296:return Fv;case 35678:case 36198:case 36298:case 36306:case 35682:return Ov;case 35679:case 36299:case 36307:return Bv;case 35680:case 36300:case 36308:case 36293:return kv;case 36289:case 36303:case 36311:case 36292:return Vv}}var Jl=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Mv(e.type)}},Kl=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Gv(e.type)}},Ql=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},il=/(\w+)(\])?(\[|\.)?/g;function yf(i,t){i.seq.push(t),i.map[t.id]=t}function Hv(i,t,e){let n=i.name,s=n.length;for(il.lastIndex=0;;){let r=il.exec(n),a=il.lastIndex,o=r[1],c=r[2]==="]",h=r[3];if(c&&(o=o|0),h===void 0||h==="["&&a+2===s){yf(e,h===void 0?new Jl(o,i,t):new Kl(o,i,t));break}else{let l=e.map[o];l===void 0&&(l=new Ql(o),yf(e,l)),e=l}}}var dr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);Hv(r,a,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function _f(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Wv=37297,qv=0;function Xv(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var bf=new Qt;function Yv(i){de._getMatrix(bf,de.workingColorSpace,i);let t=`mat3( ${bf.elements.map(e=>e.toFixed(4))} )`;switch(de.getTransfer(i)){case Fa:return[t,"LinearTransferOETF"];case Ee:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Mf(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+Xv(i.getShaderSource(t),a)}else return s}function Zv(i,t){let e=Yv(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function $v(i,t){let e;switch(t){case ym:e="Linear";break;case _m:e="Reinhard";break;case bm:e="Cineon";break;case Mm:e="ACESFilmic";break;case Sm:e="AgX";break;case Tm:e="Neutral";break;case wm:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var ta=new z;function Jv(){de.getLuminanceCoefficients(ta);let i=ta.x.toFixed(4),t=ta.y.toFixed(4),e=ta.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Kv(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(jr).join(`
`)}function Qv(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function jv(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function jr(i){return i!==""}function wf(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Sf(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var tx=/^[ \t]*#include +<([\w\d./]+)>/gm;function jl(i){return i.replace(tx,nx)}var ex=new Map;function nx(i,t){let e=ne[t];if(e===void 0){let n=ex.get(t);if(n!==void 0)e=ne[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return jl(e)}var ix=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Tf(i){return i.replace(ix,sx)}function sx(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Af(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function rx(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Ff?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===em?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Ui&&(t="SHADOWMAP_TYPE_VSM"),t}function ox(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case mr:case gr:t="ENVMAP_TYPE_CUBE";break;case za:t="ENVMAP_TYPE_CUBE_UV";break}return t}function ax(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case gr:t="ENVMAP_MODE_REFRACTION";break}return t}function cx(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Of:t="ENVMAP_BLENDING_MULTIPLY";break;case vm:t="ENVMAP_BLENDING_MIX";break;case xm:t="ENVMAP_BLENDING_ADD";break}return t}function lx(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:n,maxMip:e}}function hx(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,c=rx(e),h=ox(e),f=ax(e),l=cx(e),u=lx(e),d=Kv(e),m=Qv(r),x=s.createProgram(),g,p,S=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(jr).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(jr).join(`
`),p.length>0&&(p+=`
`)):(g=[Af(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+f:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(jr).join(`
`),p=[Af(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",e.envMap?"#define "+l:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==xi?"#define TONE_MAPPING":"",e.toneMapping!==xi?ne.tonemapping_pars_fragment:"",e.toneMapping!==xi?$v("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ne.colorspace_pars_fragment,Zv("linearToOutputTexel",e.outputColorSpace),Jv(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(jr).join(`
`)),a=jl(a),a=wf(a,e),a=Sf(a,e),o=jl(o),o=wf(o,e),o=Sf(o,e),a=Tf(a),o=Tf(o),e.isRawShaderMaterial!==!0&&(S=`#version 300 es
`,g=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",e.glslVersion===fa?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===fa?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let b=S+g+a,y=S+p+o,C=_f(s,s.VERTEX_SHADER,b),w=_f(s,s.FRAGMENT_SHADER,y);s.attachShader(x,C),s.attachShader(x,w),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function A(T){if(i.debug.checkShaderErrors){let D=s.getProgramInfoLog(x).trim(),P=s.getShaderInfoLog(C).trim(),U=s.getShaderInfoLog(w).trim(),F=!0,O=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(F=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,C,w);else{let Z=Mf(s,C,"vertex"),q=Mf(s,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+D+`
`+Z+`
`+q)}else D!==""?console.warn("THREE.WebGLProgram: Program Info Log:",D):(P===""||U==="")&&(O=!1);O&&(T.diagnostics={runnable:F,programLog:D,vertexShader:{log:P,prefix:g},fragmentShader:{log:U,prefix:p}})}s.deleteShader(C),s.deleteShader(w),I=new dr(s,x),M=jv(s,x)}let I;this.getUniforms=function(){return I===void 0&&A(this),I};let M;this.getAttributes=function(){return M===void 0&&A(this),M};let _=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return _===!1&&(_=s.getProgramParameter(x,Wv)),_},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=qv++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=C,this.fragmentShader=w,this}var ux=0,th=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new eh(t),e.set(t,n)),n}},eh=class{constructor(t){this.id=ux++,this.code=t,this.usedTimes=0}};function fx(i,t,e,n,s,r,a){let o=new xa,c=new th,h=new Set,f=[],l=s.logarithmicDepthBuffer,u=s.vertexTextures,d=s.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(M){return h.add(M),M===0?"uv":`uv${M}`}function g(M,_,T,D,P){let U=D.fog,F=P.geometry,O=M.isMeshStandardMaterial?D.environment:null,Z=(M.isMeshStandardMaterial?e:t).get(M.envMap||O),q=Z&&Z.mapping===za?Z.image.height:null,it=m[M.type];M.precision!==null&&(d=s.getMaxPrecision(M.precision),d!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",d,"instead."));let gt=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,wt=gt!==void 0?gt.length:0,It=0;F.morphAttributes.position!==void 0&&(It=1),F.morphAttributes.normal!==void 0&&(It=2),F.morphAttributes.color!==void 0&&(It=3);let Wt,X,at,st;if(it){let ee=pi[it];Wt=ee.vertexShader,X=ee.fragmentShader}else Wt=M.vertexShader,X=M.fragmentShader,c.update(M),at=c.getVertexShaderID(M),st=c.getFragmentShaderID(M);let ct=i.getRenderTarget(),Lt=i.state.buffers.depth.getReversed(),Ct=P.isInstancedMesh===!0,qt=P.isBatchedMesh===!0,ye=!!M.map,ht=!!M.matcap,Gt=!!Z,G=!!M.aoMap,He=!!M.lightMap,te=!!M.bumpMap,re=!!M.normalMap,Dt=!!M.displacementMap,pe=!!M.emissiveMap,Ft=!!M.metalnessMap,L=!!M.roughnessMap,E=M.anisotropy>0,Y=M.clearcoat>0,N=M.dispersion>0,k=M.iridescence>0,B=M.sheen>0,tt=M.transmission>0,nt=E&&!!M.anisotropyMap,lt=Y&&!!M.clearcoatMap,zt=Y&&!!M.clearcoatNormalMap,rt=Y&&!!M.clearcoatRoughnessMap,dt=k&&!!M.iridescenceMap,_t=k&&!!M.iridescenceThicknessMap,Ut=B&&!!M.sheenColorMap,bt=B&&!!M.sheenRoughnessMap,Jt=!!M.specularMap,Bt=!!M.specularColorMap,le=!!M.specularIntensityMap,V=tt&&!!M.transmissionMap,ot=tt&&!!M.thicknessMap,$=!!M.gradientMap,j=!!M.alphaMap,pt=M.alphaTest>0,ut=!!M.alphaHash,Nt=!!M.extensions,ie=xi;M.toneMapped&&(ct===null||ct.isXRRenderTarget===!0)&&(ie=i.toneMapping);let we={shaderID:it,shaderType:M.type,shaderName:M.name,vertexShader:Wt,fragmentShader:X,defines:M.defines,customVertexShaderID:at,customFragmentShaderID:st,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:d,batching:qt,batchingColor:qt&&P._colorsTexture!==null,instancing:Ct,instancingColor:Ct&&P.instanceColor!==null,instancingMorph:Ct&&P.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:ct===null?i.outputColorSpace:ct.isXRRenderTarget===!0?ct.texture.colorSpace:us,alphaToCoverage:!!M.alphaToCoverage,map:ye,matcap:ht,envMap:Gt,envMapMode:Gt&&Z.mapping,envMapCubeUVHeight:q,aoMap:G,lightMap:He,bumpMap:te,normalMap:re,displacementMap:u&&Dt,emissiveMap:pe,normalMapObjectSpace:re&&M.normalMapType===Pm,normalMapTangentSpace:re&&M.normalMapType===Cm,metalnessMap:Ft,roughnessMap:L,anisotropy:E,anisotropyMap:nt,clearcoat:Y,clearcoatMap:lt,clearcoatNormalMap:zt,clearcoatRoughnessMap:rt,dispersion:N,iridescence:k,iridescenceMap:dt,iridescenceThicknessMap:_t,sheen:B,sheenColorMap:Ut,sheenRoughnessMap:bt,specularMap:Jt,specularColorMap:Bt,specularIntensityMap:le,transmission:tt,transmissionMap:V,thicknessMap:ot,gradientMap:$,opaque:M.transparent===!1&&M.blending===hr&&M.alphaToCoverage===!1,alphaMap:j,alphaTest:pt,alphaHash:ut,combine:M.combine,mapUv:ye&&x(M.map.channel),aoMapUv:G&&x(M.aoMap.channel),lightMapUv:He&&x(M.lightMap.channel),bumpMapUv:te&&x(M.bumpMap.channel),normalMapUv:re&&x(M.normalMap.channel),displacementMapUv:Dt&&x(M.displacementMap.channel),emissiveMapUv:pe&&x(M.emissiveMap.channel),metalnessMapUv:Ft&&x(M.metalnessMap.channel),roughnessMapUv:L&&x(M.roughnessMap.channel),anisotropyMapUv:nt&&x(M.anisotropyMap.channel),clearcoatMapUv:lt&&x(M.clearcoatMap.channel),clearcoatNormalMapUv:zt&&x(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:rt&&x(M.clearcoatRoughnessMap.channel),iridescenceMapUv:dt&&x(M.iridescenceMap.channel),iridescenceThicknessMapUv:_t&&x(M.iridescenceThicknessMap.channel),sheenColorMapUv:Ut&&x(M.sheenColorMap.channel),sheenRoughnessMapUv:bt&&x(M.sheenRoughnessMap.channel),specularMapUv:Jt&&x(M.specularMap.channel),specularColorMapUv:Bt&&x(M.specularColorMap.channel),specularIntensityMapUv:le&&x(M.specularIntensityMap.channel),transmissionMapUv:V&&x(M.transmissionMap.channel),thicknessMapUv:ot&&x(M.thicknessMap.channel),alphaMapUv:j&&x(M.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(re||E),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!F.attributes.uv&&(ye||j),fog:!!U,useFog:M.fog===!0,fogExp2:!!U&&U.isFogExp2,flatShading:M.flatShading===!0,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:l,reverseDepthBuffer:Lt,skinning:P.isSkinnedMesh===!0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:wt,morphTextureStride:It,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbes:_.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:M.dithering,shadowMapEnabled:i.shadowMap.enabled&&T.length>0,shadowMapType:i.shadowMap.type,toneMapping:ie,decodeVideoTexture:ye&&M.map.isVideoTexture===!0&&de.getTransfer(M.map.colorSpace)===Ee,decodeVideoTextureEmissive:pe&&M.emissiveMap.isVideoTexture===!0&&de.getTransfer(M.emissiveMap.colorSpace)===Ee,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===Hn,flipSided:M.side===Sn,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:Nt&&M.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Nt&&M.extensions.multiDraw===!0||qt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return we.vertexUv1s=h.has(1),we.vertexUv2s=h.has(2),we.vertexUv3s=h.has(3),h.clear(),we}function p(M){let _=[];if(M.shaderID?_.push(M.shaderID):(_.push(M.customVertexShaderID),_.push(M.customFragmentShaderID)),M.defines!==void 0)for(let T in M.defines)_.push(T),_.push(M.defines[T]);return M.isRawShaderMaterial===!1&&(S(_,M),b(_,M),_.push(i.outputColorSpace)),_.push(M.customProgramCacheKey),_.join()}function S(M,_){M.push(_.precision),M.push(_.outputColorSpace),M.push(_.envMapMode),M.push(_.envMapCubeUVHeight),M.push(_.mapUv),M.push(_.alphaMapUv),M.push(_.lightMapUv),M.push(_.aoMapUv),M.push(_.bumpMapUv),M.push(_.normalMapUv),M.push(_.displacementMapUv),M.push(_.emissiveMapUv),M.push(_.metalnessMapUv),M.push(_.roughnessMapUv),M.push(_.anisotropyMapUv),M.push(_.clearcoatMapUv),M.push(_.clearcoatNormalMapUv),M.push(_.clearcoatRoughnessMapUv),M.push(_.iridescenceMapUv),M.push(_.iridescenceThicknessMapUv),M.push(_.sheenColorMapUv),M.push(_.sheenRoughnessMapUv),M.push(_.specularMapUv),M.push(_.specularColorMapUv),M.push(_.specularIntensityMapUv),M.push(_.transmissionMapUv),M.push(_.thicknessMapUv),M.push(_.combine),M.push(_.fogExp2),M.push(_.sizeAttenuation),M.push(_.morphTargetsCount),M.push(_.morphAttributeCount),M.push(_.numDirLights),M.push(_.numPointLights),M.push(_.numSpotLights),M.push(_.numSpotLightMaps),M.push(_.numHemiLights),M.push(_.numRectAreaLights),M.push(_.numDirLightShadows),M.push(_.numPointLightShadows),M.push(_.numSpotLightShadows),M.push(_.numSpotLightShadowsWithMaps),M.push(_.numLightProbes),M.push(_.shadowMapType),M.push(_.toneMapping),M.push(_.numClippingPlanes),M.push(_.numClipIntersection),M.push(_.depthPacking)}function b(M,_){o.disableAll(),_.supportsVertexTextures&&o.enable(0),_.instancing&&o.enable(1),_.instancingColor&&o.enable(2),_.instancingMorph&&o.enable(3),_.matcap&&o.enable(4),_.envMap&&o.enable(5),_.normalMapObjectSpace&&o.enable(6),_.normalMapTangentSpace&&o.enable(7),_.clearcoat&&o.enable(8),_.iridescence&&o.enable(9),_.alphaTest&&o.enable(10),_.vertexColors&&o.enable(11),_.vertexAlphas&&o.enable(12),_.vertexUv1s&&o.enable(13),_.vertexUv2s&&o.enable(14),_.vertexUv3s&&o.enable(15),_.vertexTangents&&o.enable(16),_.anisotropy&&o.enable(17),_.alphaHash&&o.enable(18),_.batching&&o.enable(19),_.dispersion&&o.enable(20),_.batchingColor&&o.enable(21),M.push(o.mask),o.disableAll(),_.fog&&o.enable(0),_.useFog&&o.enable(1),_.flatShading&&o.enable(2),_.logarithmicDepthBuffer&&o.enable(3),_.reverseDepthBuffer&&o.enable(4),_.skinning&&o.enable(5),_.morphTargets&&o.enable(6),_.morphNormals&&o.enable(7),_.morphColors&&o.enable(8),_.premultipliedAlpha&&o.enable(9),_.shadowMapEnabled&&o.enable(10),_.doubleSided&&o.enable(11),_.flipSided&&o.enable(12),_.useDepthPacking&&o.enable(13),_.dithering&&o.enable(14),_.transmission&&o.enable(15),_.sheen&&o.enable(16),_.opaque&&o.enable(17),_.pointsUvs&&o.enable(18),_.decodeVideoTexture&&o.enable(19),_.decodeVideoTextureEmissive&&o.enable(20),_.alphaToCoverage&&o.enable(21),M.push(o.mask)}function y(M){let _=m[M.type],T;if(_){let D=pi[_];T=n0.clone(D.uniforms)}else T=M.uniforms;return T}function C(M,_){let T;for(let D=0,P=f.length;D<P;D++){let U=f[D];if(U.cacheKey===_){T=U,++T.usedTimes;break}}return T===void 0&&(T=new hx(i,_,M,r),f.push(T)),T}function w(M){if(--M.usedTimes===0){let _=f.indexOf(M);f[_]=f[f.length-1],f.pop(),M.destroy()}}function A(M){c.remove(M)}function I(){c.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:y,acquireProgram:C,releaseProgram:w,releaseShaderCache:A,programs:f,dispose:I}}function dx(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,c){i.get(a)[o]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function px(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Ef(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Rf(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(l,u,d,m,x,g){let p=i[t];return p===void 0?(p={id:l.id,object:l,geometry:u,material:d,groupOrder:m,renderOrder:l.renderOrder,z:x,group:g},i[t]=p):(p.id=l.id,p.object=l,p.geometry=u,p.material=d,p.groupOrder=m,p.renderOrder=l.renderOrder,p.z=x,p.group=g),t++,p}function o(l,u,d,m,x,g){let p=a(l,u,d,m,x,g);d.transmission>0?n.push(p):d.transparent===!0?s.push(p):e.push(p)}function c(l,u,d,m,x,g){let p=a(l,u,d,m,x,g);d.transmission>0?n.unshift(p):d.transparent===!0?s.unshift(p):e.unshift(p)}function h(l,u){e.length>1&&e.sort(l||px),n.length>1&&n.sort(u||Ef),s.length>1&&s.sort(u||Ef)}function f(){for(let l=t,u=i.length;l<u;l++){let d=i[l];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:o,unshift:c,finish:f,sort:h}}function mx(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new Rf,i.set(n,[a])):s>=r.length?(a=new Rf,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function gx(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new z,color:new ve};break;case"SpotLight":e={position:new z,direction:new z,color:new ve,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new z,color:new ve,distance:0,decay:0};break;case"HemisphereLight":e={direction:new z,skyColor:new ve,groundColor:new ve};break;case"RectAreaLight":e={color:new ve,position:new z,halfWidth:new z,halfHeight:new z};break}return i[t.id]=e,e}}}function vx(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Tt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Tt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Tt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var xx=0;function yx(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function _x(i){let t=new gx,e=vx(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)n.probe.push(new z);let s=new z,r=new se,a=new se;function o(h){let f=0,l=0,u=0;for(let M=0;M<9;M++)n.probe[M].set(0,0,0);let d=0,m=0,x=0,g=0,p=0,S=0,b=0,y=0,C=0,w=0,A=0;h.sort(yx);for(let M=0,_=h.length;M<_;M++){let T=h[M],D=T.color,P=T.intensity,U=T.distance,F=T.shadow&&T.shadow.map?T.shadow.map.texture:null;if(T.isAmbientLight)f+=D.r*P,l+=D.g*P,u+=D.b*P;else if(T.isLightProbe){for(let O=0;O<9;O++)n.probe[O].addScaledVector(T.sh.coefficients[O],P);A++}else if(T.isDirectionalLight){let O=t.get(T);if(O.color.copy(T.color).multiplyScalar(T.intensity),T.castShadow){let Z=T.shadow,q=e.get(T);q.shadowIntensity=Z.intensity,q.shadowBias=Z.bias,q.shadowNormalBias=Z.normalBias,q.shadowRadius=Z.radius,q.shadowMapSize=Z.mapSize,n.directionalShadow[d]=q,n.directionalShadowMap[d]=F,n.directionalShadowMatrix[d]=T.shadow.matrix,S++}n.directional[d]=O,d++}else if(T.isSpotLight){let O=t.get(T);O.position.setFromMatrixPosition(T.matrixWorld),O.color.copy(D).multiplyScalar(P),O.distance=U,O.coneCos=Math.cos(T.angle),O.penumbraCos=Math.cos(T.angle*(1-T.penumbra)),O.decay=T.decay,n.spot[x]=O;let Z=T.shadow;if(T.map&&(n.spotLightMap[C]=T.map,C++,Z.updateMatrices(T),T.castShadow&&w++),n.spotLightMatrix[x]=Z.matrix,T.castShadow){let q=e.get(T);q.shadowIntensity=Z.intensity,q.shadowBias=Z.bias,q.shadowNormalBias=Z.normalBias,q.shadowRadius=Z.radius,q.shadowMapSize=Z.mapSize,n.spotShadow[x]=q,n.spotShadowMap[x]=F,y++}x++}else if(T.isRectAreaLight){let O=t.get(T);O.color.copy(D).multiplyScalar(P),O.halfWidth.set(T.width*.5,0,0),O.halfHeight.set(0,T.height*.5,0),n.rectArea[g]=O,g++}else if(T.isPointLight){let O=t.get(T);if(O.color.copy(T.color).multiplyScalar(T.intensity),O.distance=T.distance,O.decay=T.decay,T.castShadow){let Z=T.shadow,q=e.get(T);q.shadowIntensity=Z.intensity,q.shadowBias=Z.bias,q.shadowNormalBias=Z.normalBias,q.shadowRadius=Z.radius,q.shadowMapSize=Z.mapSize,q.shadowCameraNear=Z.camera.near,q.shadowCameraFar=Z.camera.far,n.pointShadow[m]=q,n.pointShadowMap[m]=F,n.pointShadowMatrix[m]=T.shadow.matrix,b++}n.point[m]=O,m++}else if(T.isHemisphereLight){let O=t.get(T);O.skyColor.copy(T.color).multiplyScalar(P),O.groundColor.copy(T.groundColor).multiplyScalar(P),n.hemi[p]=O,p++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=yt.LTC_FLOAT_1,n.rectAreaLTC2=yt.LTC_FLOAT_2):(n.rectAreaLTC1=yt.LTC_HALF_1,n.rectAreaLTC2=yt.LTC_HALF_2)),n.ambient[0]=f,n.ambient[1]=l,n.ambient[2]=u;let I=n.hash;(I.directionalLength!==d||I.pointLength!==m||I.spotLength!==x||I.rectAreaLength!==g||I.hemiLength!==p||I.numDirectionalShadows!==S||I.numPointShadows!==b||I.numSpotShadows!==y||I.numSpotMaps!==C||I.numLightProbes!==A)&&(n.directional.length=d,n.spot.length=x,n.rectArea.length=g,n.point.length=m,n.hemi.length=p,n.directionalShadow.length=S,n.directionalShadowMap.length=S,n.pointShadow.length=b,n.pointShadowMap.length=b,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=S,n.pointShadowMatrix.length=b,n.spotLightMatrix.length=y+C-w,n.spotLightMap.length=C,n.numSpotLightShadowsWithMaps=w,n.numLightProbes=A,I.directionalLength=d,I.pointLength=m,I.spotLength=x,I.rectAreaLength=g,I.hemiLength=p,I.numDirectionalShadows=S,I.numPointShadows=b,I.numSpotShadows=y,I.numSpotMaps=C,I.numLightProbes=A,n.version=xx++)}function c(h,f){let l=0,u=0,d=0,m=0,x=0,g=f.matrixWorldInverse;for(let p=0,S=h.length;p<S;p++){let b=h[p];if(b.isDirectionalLight){let y=n.directional[l];y.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(g),l++}else if(b.isSpotLight){let y=n.spot[d];y.position.setFromMatrixPosition(b.matrixWorld),y.position.applyMatrix4(g),y.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(g),d++}else if(b.isRectAreaLight){let y=n.rectArea[m];y.position.setFromMatrixPosition(b.matrixWorld),y.position.applyMatrix4(g),a.identity(),r.copy(b.matrixWorld),r.premultiply(g),a.extractRotation(r),y.halfWidth.set(b.width*.5,0,0),y.halfHeight.set(0,b.height*.5,0),y.halfWidth.applyMatrix4(a),y.halfHeight.applyMatrix4(a),m++}else if(b.isPointLight){let y=n.point[u];y.position.setFromMatrixPosition(b.matrixWorld),y.position.applyMatrix4(g),u++}else if(b.isHemisphereLight){let y=n.hemi[x];y.direction.setFromMatrixPosition(b.matrixWorld),y.direction.transformDirection(g),x++}}}return{setup:o,setupView:c,state:n}}function Cf(i){let t=new _x(i),e=[],n=[];function s(f){h.camera=f,e.length=0,n.length=0}function r(f){e.push(f)}function a(f){n.push(f)}function o(){t.setup(e)}function c(f){t.setupView(e,f)}let h={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:h,setupLights:o,setupLightsView:c,pushLight:r,pushShadow:a}}function bx(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new Cf(i),t.set(s,[o])):r>=a.length?(o=new Cf(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var nh=class extends Ds{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Em,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},ih=class extends Ds{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},Mx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,wx=`uniform sampler2D shadow_pass;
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
}`;function Sx(i,t,e){let n=new wa,s=new Tt,r=new Tt,a=new _e,o=new nh({depthPacking:Rm}),c=new ih,h={},f=e.maxTextureSize,l={[cs]:Sn,[Sn]:cs,[Hn]:Hn},u=new ai({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Tt},radius:{value:4}},vertexShader:Mx,fragmentShader:wx}),d=u.clone();d.defines.HORIZONTAL_PASS=1;let m=new ce;m.setAttribute("position",new Kt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Pe(m,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ff;let p=this.type;this.render=function(w,A,I){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||w.length===0)return;let M=i.getRenderTarget(),_=i.getActiveCubeFace(),T=i.getActiveMipmapLevel(),D=i.state;D.setBlending(os),D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);let P=p!==Ui&&this.type===Ui,U=p===Ui&&this.type!==Ui;for(let F=0,O=w.length;F<O;F++){let Z=w[F],q=Z.shadow;if(q===void 0){console.warn("THREE.WebGLShadowMap:",Z,"has no shadow.");continue}if(q.autoUpdate===!1&&q.needsUpdate===!1)continue;s.copy(q.mapSize);let it=q.getFrameExtents();if(s.multiply(it),r.copy(q.mapSize),(s.x>f||s.y>f)&&(s.x>f&&(r.x=Math.floor(f/it.x),s.x=r.x*it.x,q.mapSize.x=r.x),s.y>f&&(r.y=Math.floor(f/it.y),s.y=r.y*it.y,q.mapSize.y=r.y)),q.map===null||P===!0||U===!0){let wt=this.type!==Ui?{minFilter:un,magFilter:un}:{};q.map!==null&&q.map.dispose(),q.map=new Ln(s.x,s.y,wt),q.map.texture.name=Z.name+".shadowMap",q.camera.updateProjectionMatrix()}i.setRenderTarget(q.map),i.clear();let gt=q.getViewportCount();for(let wt=0;wt<gt;wt++){let It=q.getViewport(wt);a.set(r.x*It.x,r.y*It.y,r.x*It.z,r.y*It.w),D.viewport(a),q.updateMatrices(Z,wt),n=q.getFrustum(),y(A,I,q.camera,Z,this.type)}q.isPointLightShadow!==!0&&this.type===Ui&&S(q,I),q.needsUpdate=!1}p=this.type,g.needsUpdate=!1,i.setRenderTarget(M,_,T)};function S(w,A){let I=t.update(x);u.defines.VSM_SAMPLES!==w.blurSamples&&(u.defines.VSM_SAMPLES=w.blurSamples,d.defines.VSM_SAMPLES=w.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new Ln(s.x,s.y)),u.uniforms.shadow_pass.value=w.map.texture,u.uniforms.resolution.value=w.mapSize,u.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(A,null,I,u,x,null),d.uniforms.shadow_pass.value=w.mapPass.texture,d.uniforms.resolution.value=w.mapSize,d.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(A,null,I,d,x,null)}function b(w,A,I,M){let _=null,T=I.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(T!==void 0)_=T;else if(_=I.isPointLight===!0?c:o,i.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0){let D=_.uuid,P=A.uuid,U=h[D];U===void 0&&(U={},h[D]=U);let F=U[P];F===void 0&&(F=_.clone(),U[P]=F,A.addEventListener("dispose",C)),_=F}if(_.visible=A.visible,_.wireframe=A.wireframe,M===Ui?_.side=A.shadowSide!==null?A.shadowSide:A.side:_.side=A.shadowSide!==null?A.shadowSide:l[A.side],_.alphaMap=A.alphaMap,_.alphaTest=A.alphaTest,_.map=A.map,_.clipShadows=A.clipShadows,_.clippingPlanes=A.clippingPlanes,_.clipIntersection=A.clipIntersection,_.displacementMap=A.displacementMap,_.displacementScale=A.displacementScale,_.displacementBias=A.displacementBias,_.wireframeLinewidth=A.wireframeLinewidth,_.linewidth=A.linewidth,I.isPointLight===!0&&_.isMeshDistanceMaterial===!0){let D=i.properties.get(_);D.light=I}return _}function y(w,A,I,M,_){if(w.visible===!1)return;if(w.layers.test(A.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&_===Ui)&&(!w.frustumCulled||n.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse,w.matrixWorld);let P=t.update(w),U=w.material;if(Array.isArray(U)){let F=P.groups;for(let O=0,Z=F.length;O<Z;O++){let q=F[O],it=U[q.materialIndex];if(it&&it.visible){let gt=b(w,it,M,_);w.onBeforeShadow(i,w,A,I,P,gt,q),i.renderBufferDirect(I,null,P,gt,w,q),w.onAfterShadow(i,w,A,I,P,gt,q)}}}else if(U.visible){let F=b(w,U,M,_);w.onBeforeShadow(i,w,A,I,P,F,null),i.renderBufferDirect(I,null,P,F,w,null),w.onAfterShadow(i,w,A,I,P,F,null)}}let D=w.children;for(let P=0,U=D.length;P<U;P++)y(D[P],A,I,M,_)}function C(w){w.target.removeEventListener("dispose",C);for(let I in h){let M=h[I],_=w.target.uuid;_ in M&&(M[_].dispose(),delete M[_])}}}var Tx={[al]:cl,[ll]:fl,[hl]:dl,[pr]:ul,[cl]:al,[fl]:ll,[dl]:hl,[ul]:pr};function Ax(i,t){function e(){let V=!1,ot=new _e,$=null,j=new _e(0,0,0,0);return{setMask:function(pt){$!==pt&&!V&&(i.colorMask(pt,pt,pt,pt),$=pt)},setLocked:function(pt){V=pt},setClear:function(pt,ut,Nt,ie,we){we===!0&&(pt*=ie,ut*=ie,Nt*=ie),ot.set(pt,ut,Nt,ie),j.equals(ot)===!1&&(i.clearColor(pt,ut,Nt,ie),j.copy(ot))},reset:function(){V=!1,$=null,j.set(-1,0,0,0)}}}function n(){let V=!1,ot=!1,$=null,j=null,pt=null;return{setReversed:function(ut){if(ot!==ut){let Nt=t.get("EXT_clip_control");ot?Nt.clipControlEXT(Nt.LOWER_LEFT_EXT,Nt.ZERO_TO_ONE_EXT):Nt.clipControlEXT(Nt.LOWER_LEFT_EXT,Nt.NEGATIVE_ONE_TO_ONE_EXT);let ie=pt;pt=null,this.setClear(ie)}ot=ut},getReversed:function(){return ot},setTest:function(ut){ut?ct(i.DEPTH_TEST):Lt(i.DEPTH_TEST)},setMask:function(ut){$!==ut&&!V&&(i.depthMask(ut),$=ut)},setFunc:function(ut){if(ot&&(ut=Tx[ut]),j!==ut){switch(ut){case al:i.depthFunc(i.NEVER);break;case cl:i.depthFunc(i.ALWAYS);break;case ll:i.depthFunc(i.LESS);break;case pr:i.depthFunc(i.LEQUAL);break;case hl:i.depthFunc(i.EQUAL);break;case ul:i.depthFunc(i.GEQUAL);break;case fl:i.depthFunc(i.GREATER);break;case dl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}j=ut}},setLocked:function(ut){V=ut},setClear:function(ut){pt!==ut&&(ot&&(ut=1-ut),i.clearDepth(ut),pt=ut)},reset:function(){V=!1,$=null,j=null,pt=null,ot=!1}}}function s(){let V=!1,ot=null,$=null,j=null,pt=null,ut=null,Nt=null,ie=null,we=null;return{setTest:function(ee){V||(ee?ct(i.STENCIL_TEST):Lt(i.STENCIL_TEST))},setMask:function(ee){ot!==ee&&!V&&(i.stencilMask(ee),ot=ee)},setFunc:function(ee,je,bn){($!==ee||j!==je||pt!==bn)&&(i.stencilFunc(ee,je,bn),$=ee,j=je,pt=bn)},setOp:function(ee,je,bn){(ut!==ee||Nt!==je||ie!==bn)&&(i.stencilOp(ee,je,bn),ut=ee,Nt=je,ie=bn)},setLocked:function(ee){V=ee},setClear:function(ee){we!==ee&&(i.clearStencil(ee),we=ee)},reset:function(){V=!1,ot=null,$=null,j=null,pt=null,ut=null,Nt=null,ie=null,we=null}}}let r=new e,a=new n,o=new s,c=new WeakMap,h=new WeakMap,f={},l={},u=new WeakMap,d=[],m=null,x=!1,g=null,p=null,S=null,b=null,y=null,C=null,w=null,A=new ve(0,0,0),I=0,M=!1,_=null,T=null,D=null,P=null,U=null,F=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),O=!1,Z=0,q=i.getParameter(i.VERSION);q.indexOf("WebGL")!==-1?(Z=parseFloat(/^WebGL (\d)/.exec(q)[1]),O=Z>=1):q.indexOf("OpenGL ES")!==-1&&(Z=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),O=Z>=2);let it=null,gt={},wt=i.getParameter(i.SCISSOR_BOX),It=i.getParameter(i.VIEWPORT),Wt=new _e().fromArray(wt),X=new _e().fromArray(It);function at(V,ot,$,j){let pt=new Uint8Array(4),ut=i.createTexture();i.bindTexture(V,ut),i.texParameteri(V,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(V,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Nt=0;Nt<$;Nt++)V===i.TEXTURE_3D||V===i.TEXTURE_2D_ARRAY?i.texImage3D(ot,0,i.RGBA,1,1,j,0,i.RGBA,i.UNSIGNED_BYTE,pt):i.texImage2D(ot+Nt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,pt);return ut}let st={};st[i.TEXTURE_2D]=at(i.TEXTURE_2D,i.TEXTURE_2D,1),st[i.TEXTURE_CUBE_MAP]=at(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),st[i.TEXTURE_2D_ARRAY]=at(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),st[i.TEXTURE_3D]=at(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ct(i.DEPTH_TEST),a.setFunc(pr),te(!1),re(Lu),ct(i.CULL_FACE),G(os);function ct(V){f[V]!==!0&&(i.enable(V),f[V]=!0)}function Lt(V){f[V]!==!1&&(i.disable(V),f[V]=!1)}function Ct(V,ot){return l[V]!==ot?(i.bindFramebuffer(V,ot),l[V]=ot,V===i.DRAW_FRAMEBUFFER&&(l[i.FRAMEBUFFER]=ot),V===i.FRAMEBUFFER&&(l[i.DRAW_FRAMEBUFFER]=ot),!0):!1}function qt(V,ot){let $=d,j=!1;if(V){$=u.get(ot),$===void 0&&($=[],u.set(ot,$));let pt=V.textures;if($.length!==pt.length||$[0]!==i.COLOR_ATTACHMENT0){for(let ut=0,Nt=pt.length;ut<Nt;ut++)$[ut]=i.COLOR_ATTACHMENT0+ut;$.length=pt.length,j=!0}}else $[0]!==i.BACK&&($[0]=i.BACK,j=!0);j&&i.drawBuffers($)}function ye(V){return m!==V?(i.useProgram(V),m=V,!0):!1}let ht={[Cs]:i.FUNC_ADD,[nm]:i.FUNC_SUBTRACT,[im]:i.FUNC_REVERSE_SUBTRACT};ht[sm]=i.MIN,ht[rm]=i.MAX;let Gt={[Rh]:i.ZERO,[Ch]:i.ONE,[om]:i.SRC_COLOR,[io]:i.SRC_ALPHA,[fm]:i.SRC_ALPHA_SATURATE,[hm]:i.DST_COLOR,[cm]:i.DST_ALPHA,[am]:i.ONE_MINUS_SRC_COLOR,[so]:i.ONE_MINUS_SRC_ALPHA,[um]:i.ONE_MINUS_DST_COLOR,[lm]:i.ONE_MINUS_DST_ALPHA,[dm]:i.CONSTANT_COLOR,[pm]:i.ONE_MINUS_CONSTANT_COLOR,[mm]:i.CONSTANT_ALPHA,[gm]:i.ONE_MINUS_CONSTANT_ALPHA};function G(V,ot,$,j,pt,ut,Nt,ie,we,ee){if(V===os){x===!0&&(Lt(i.BLEND),x=!1);return}if(x===!1&&(ct(i.BLEND),x=!0),V!==Eh){if(V!==g||ee!==M){if((p!==Cs||y!==Cs)&&(i.blendEquation(i.FUNC_ADD),p=Cs,y=Cs),ee)switch(V){case hr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Du:i.blendFunc(i.ONE,i.ONE);break;case Uu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Nu:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",V);break}else switch(V){case hr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Du:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Uu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Nu:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",V);break}S=null,b=null,C=null,w=null,A.set(0,0,0),I=0,g=V,M=ee}return}pt=pt||ot,ut=ut||$,Nt=Nt||j,(ot!==p||pt!==y)&&(i.blendEquationSeparate(ht[ot],ht[pt]),p=ot,y=pt),($!==S||j!==b||ut!==C||Nt!==w)&&(i.blendFuncSeparate(Gt[$],Gt[j],Gt[ut],Gt[Nt]),S=$,b=j,C=ut,w=Nt),(ie.equals(A)===!1||we!==I)&&(i.blendColor(ie.r,ie.g,ie.b,we),A.copy(ie),I=we),g=V,M=!1}function He(V,ot){V.side===Hn?Lt(i.CULL_FACE):ct(i.CULL_FACE);let $=V.side===Sn;ot&&($=!$),te($),V.blending===hr&&V.transparent===!1?G(os):G(V.blending,V.blendEquation,V.blendSrc,V.blendDst,V.blendEquationAlpha,V.blendSrcAlpha,V.blendDstAlpha,V.blendColor,V.blendAlpha,V.premultipliedAlpha),a.setFunc(V.depthFunc),a.setTest(V.depthTest),a.setMask(V.depthWrite),r.setMask(V.colorWrite);let j=V.stencilWrite;o.setTest(j),j&&(o.setMask(V.stencilWriteMask),o.setFunc(V.stencilFunc,V.stencilRef,V.stencilFuncMask),o.setOp(V.stencilFail,V.stencilZFail,V.stencilZPass)),pe(V.polygonOffset,V.polygonOffsetFactor,V.polygonOffsetUnits),V.alphaToCoverage===!0?ct(i.SAMPLE_ALPHA_TO_COVERAGE):Lt(i.SAMPLE_ALPHA_TO_COVERAGE)}function te(V){_!==V&&(V?i.frontFace(i.CW):i.frontFace(i.CCW),_=V)}function re(V){V!==jp?(ct(i.CULL_FACE),V!==T&&(V===Lu?i.cullFace(i.BACK):V===tm?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Lt(i.CULL_FACE),T=V}function Dt(V){V!==D&&(O&&i.lineWidth(V),D=V)}function pe(V,ot,$){V?(ct(i.POLYGON_OFFSET_FILL),(P!==ot||U!==$)&&(i.polygonOffset(ot,$),P=ot,U=$)):Lt(i.POLYGON_OFFSET_FILL)}function Ft(V){V?ct(i.SCISSOR_TEST):Lt(i.SCISSOR_TEST)}function L(V){V===void 0&&(V=i.TEXTURE0+F-1),it!==V&&(i.activeTexture(V),it=V)}function E(V,ot,$){$===void 0&&(it===null?$=i.TEXTURE0+F-1:$=it);let j=gt[$];j===void 0&&(j={type:void 0,texture:void 0},gt[$]=j),(j.type!==V||j.texture!==ot)&&(it!==$&&(i.activeTexture($),it=$),i.bindTexture(V,ot||st[V]),j.type=V,j.texture=ot)}function Y(){let V=gt[it];V!==void 0&&V.type!==void 0&&(i.bindTexture(V.type,null),V.type=void 0,V.texture=void 0)}function N(){try{i.compressedTexImage2D.apply(i,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function k(){try{i.compressedTexImage3D.apply(i,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function B(){try{i.texSubImage2D.apply(i,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function tt(){try{i.texSubImage3D.apply(i,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function nt(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function lt(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function zt(){try{i.texStorage2D.apply(i,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function rt(){try{i.texStorage3D.apply(i,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function dt(){try{i.texImage2D.apply(i,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function _t(){try{i.texImage3D.apply(i,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Ut(V){Wt.equals(V)===!1&&(i.scissor(V.x,V.y,V.z,V.w),Wt.copy(V))}function bt(V){X.equals(V)===!1&&(i.viewport(V.x,V.y,V.z,V.w),X.copy(V))}function Jt(V,ot){let $=h.get(ot);$===void 0&&($=new WeakMap,h.set(ot,$));let j=$.get(V);j===void 0&&(j=i.getUniformBlockIndex(ot,V.name),$.set(V,j))}function Bt(V,ot){let j=h.get(ot).get(V);c.get(ot)!==j&&(i.uniformBlockBinding(ot,j,V.__bindingPointIndex),c.set(ot,j))}function le(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),f={},it=null,gt={},l={},u=new WeakMap,d=[],m=null,x=!1,g=null,p=null,S=null,b=null,y=null,C=null,w=null,A=new ve(0,0,0),I=0,M=!1,_=null,T=null,D=null,P=null,U=null,Wt.set(0,0,i.canvas.width,i.canvas.height),X.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ct,disable:Lt,bindFramebuffer:Ct,drawBuffers:qt,useProgram:ye,setBlending:G,setMaterial:He,setFlipSided:te,setCullFace:re,setLineWidth:Dt,setPolygonOffset:pe,setScissorTest:Ft,activeTexture:L,bindTexture:E,unbindTexture:Y,compressedTexImage2D:N,compressedTexImage3D:k,texImage2D:dt,texImage3D:_t,updateUBOMapping:Jt,uniformBlockBinding:Bt,texStorage2D:zt,texStorage3D:rt,texSubImage2D:B,texSubImage3D:tt,compressedTexSubImage2D:nt,compressedTexSubImage3D:lt,scissor:Ut,viewport:bt,reset:le}}function Pf(i,t,e,n){let s=Ex(n);switch(e){case Hf:return i*t;case qf:return i*t;case Xf:return i*t*2;case Dh:return i*t/s.components*s.byteLength;case Uh:return i*t/s.components*s.byteLength;case Yf:return i*t*2/s.components*s.byteLength;case Nh:return i*t*2/s.components*s.byteLength;case Wf:return i*t*3/s.components*s.byteLength;case mn:return i*t*4/s.components*s.byteLength;case zh:return i*t*4/s.components*s.byteLength;case oa:case aa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ca:case la:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case xl:case _l:return Math.max(i,16)*Math.max(t,8)/4;case vl:case yl:return Math.max(i,8)*Math.max(t,8)/2;case bl:case Ml:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case wl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Sl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Tl:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Al:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case El:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Rl:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Cl:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Pl:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Il:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Ll:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Dl:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Ul:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Nl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case zl:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Fl:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case ha:case Ol:case Bl:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Zf:case kl:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Vl:case Gl:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Ex(i){switch(i){case In:case kf:return{byteLength:1,components:1};case ro:case Vf:case po:return{byteLength:2,components:1};case Ih:case Lh:return{byteLength:2,components:4};case Oi:case Ph:case vi:return{byteLength:4,components:1};case Gf:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function Rx(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new Tt,f=new WeakMap,l,u=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(L,E){return d?new OffscreenCanvas(L,E):pa("canvas")}function x(L,E,Y){let N=1,k=Ft(L);if((k.width>Y||k.height>Y)&&(N=Y/Math.max(k.width,k.height)),N<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){let B=Math.floor(N*k.width),tt=Math.floor(N*k.height);l===void 0&&(l=m(B,tt));let nt=E?m(B,tt):l;return nt.width=B,nt.height=tt,nt.getContext("2d").drawImage(L,0,0,B,tt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+k.width+"x"+k.height+") to ("+B+"x"+tt+")."),nt}else return"data"in L&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+k.width+"x"+k.height+")."),L;return L}function g(L){return L.generateMipmaps}function p(L){i.generateMipmap(L)}function S(L){return L.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?i.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function b(L,E,Y,N,k=!1){if(L!==null){if(i[L]!==void 0)return i[L];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let B=E;if(E===i.RED&&(Y===i.FLOAT&&(B=i.R32F),Y===i.HALF_FLOAT&&(B=i.R16F),Y===i.UNSIGNED_BYTE&&(B=i.R8)),E===i.RED_INTEGER&&(Y===i.UNSIGNED_BYTE&&(B=i.R8UI),Y===i.UNSIGNED_SHORT&&(B=i.R16UI),Y===i.UNSIGNED_INT&&(B=i.R32UI),Y===i.BYTE&&(B=i.R8I),Y===i.SHORT&&(B=i.R16I),Y===i.INT&&(B=i.R32I)),E===i.RG&&(Y===i.FLOAT&&(B=i.RG32F),Y===i.HALF_FLOAT&&(B=i.RG16F),Y===i.UNSIGNED_BYTE&&(B=i.RG8)),E===i.RG_INTEGER&&(Y===i.UNSIGNED_BYTE&&(B=i.RG8UI),Y===i.UNSIGNED_SHORT&&(B=i.RG16UI),Y===i.UNSIGNED_INT&&(B=i.RG32UI),Y===i.BYTE&&(B=i.RG8I),Y===i.SHORT&&(B=i.RG16I),Y===i.INT&&(B=i.RG32I)),E===i.RGB_INTEGER&&(Y===i.UNSIGNED_BYTE&&(B=i.RGB8UI),Y===i.UNSIGNED_SHORT&&(B=i.RGB16UI),Y===i.UNSIGNED_INT&&(B=i.RGB32UI),Y===i.BYTE&&(B=i.RGB8I),Y===i.SHORT&&(B=i.RGB16I),Y===i.INT&&(B=i.RGB32I)),E===i.RGBA_INTEGER&&(Y===i.UNSIGNED_BYTE&&(B=i.RGBA8UI),Y===i.UNSIGNED_SHORT&&(B=i.RGBA16UI),Y===i.UNSIGNED_INT&&(B=i.RGBA32UI),Y===i.BYTE&&(B=i.RGBA8I),Y===i.SHORT&&(B=i.RGBA16I),Y===i.INT&&(B=i.RGBA32I)),E===i.RGB&&Y===i.UNSIGNED_INT_5_9_9_9_REV&&(B=i.RGB9_E5),E===i.RGBA){let tt=k?Fa:de.getTransfer(N);Y===i.FLOAT&&(B=i.RGBA32F),Y===i.HALF_FLOAT&&(B=i.RGBA16F),Y===i.UNSIGNED_BYTE&&(B=tt===Ee?i.SRGB8_ALPHA8:i.RGBA8),Y===i.UNSIGNED_SHORT_4_4_4_4&&(B=i.RGBA4),Y===i.UNSIGNED_SHORT_5_5_5_1&&(B=i.RGB5_A1)}return(B===i.R16F||B===i.R32F||B===i.RG16F||B===i.RG32F||B===i.RGBA16F||B===i.RGBA32F)&&t.get("EXT_color_buffer_float"),B}function y(L,E){let Y;return L?E===null||E===Oi||E===vr?Y=i.DEPTH24_STENCIL8:E===vi?Y=i.DEPTH32F_STENCIL8:E===ro&&(Y=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===Oi||E===vr?Y=i.DEPTH_COMPONENT24:E===vi?Y=i.DEPTH_COMPONENT32F:E===ro&&(Y=i.DEPTH_COMPONENT16),Y}function C(L,E){return g(L)===!0||L.isFramebufferTexture&&L.minFilter!==un&&L.minFilter!==qe?Math.log2(Math.max(E.width,E.height))+1:L.mipmaps!==void 0&&L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?E.mipmaps.length:1}function w(L){let E=L.target;E.removeEventListener("dispose",w),I(E),E.isVideoTexture&&f.delete(E)}function A(L){let E=L.target;E.removeEventListener("dispose",A),_(E)}function I(L){let E=n.get(L);if(E.__webglInit===void 0)return;let Y=L.source,N=u.get(Y);if(N){let k=N[E.__cacheKey];k.usedTimes--,k.usedTimes===0&&M(L),Object.keys(N).length===0&&u.delete(Y)}n.remove(L)}function M(L){let E=n.get(L);i.deleteTexture(E.__webglTexture);let Y=L.source,N=u.get(Y);delete N[E.__cacheKey],a.memory.textures--}function _(L){let E=n.get(L);if(L.depthTexture&&(L.depthTexture.dispose(),n.remove(L.depthTexture)),L.isWebGLCubeRenderTarget)for(let N=0;N<6;N++){if(Array.isArray(E.__webglFramebuffer[N]))for(let k=0;k<E.__webglFramebuffer[N].length;k++)i.deleteFramebuffer(E.__webglFramebuffer[N][k]);else i.deleteFramebuffer(E.__webglFramebuffer[N]);E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer[N])}else{if(Array.isArray(E.__webglFramebuffer))for(let N=0;N<E.__webglFramebuffer.length;N++)i.deleteFramebuffer(E.__webglFramebuffer[N]);else i.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&i.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let N=0;N<E.__webglColorRenderbuffer.length;N++)E.__webglColorRenderbuffer[N]&&i.deleteRenderbuffer(E.__webglColorRenderbuffer[N]);E.__webglDepthRenderbuffer&&i.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let Y=L.textures;for(let N=0,k=Y.length;N<k;N++){let B=n.get(Y[N]);B.__webglTexture&&(i.deleteTexture(B.__webglTexture),a.memory.textures--),n.remove(Y[N])}n.remove(L)}let T=0;function D(){T=0}function P(){let L=T;return L>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+L+" texture units while this GPU supports only "+s.maxTextures),T+=1,L}function U(L){let E=[];return E.push(L.wrapS),E.push(L.wrapT),E.push(L.wrapR||0),E.push(L.magFilter),E.push(L.minFilter),E.push(L.anisotropy),E.push(L.internalFormat),E.push(L.format),E.push(L.type),E.push(L.generateMipmaps),E.push(L.premultiplyAlpha),E.push(L.flipY),E.push(L.unpackAlignment),E.push(L.colorSpace),E.join()}function F(L,E){let Y=n.get(L);if(L.isVideoTexture&&Dt(L),L.isRenderTargetTexture===!1&&L.version>0&&Y.__version!==L.version){let N=L.image;if(N===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(N.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{X(Y,L,E);return}}e.bindTexture(i.TEXTURE_2D,Y.__webglTexture,i.TEXTURE0+E)}function O(L,E){let Y=n.get(L);if(L.version>0&&Y.__version!==L.version){X(Y,L,E);return}e.bindTexture(i.TEXTURE_2D_ARRAY,Y.__webglTexture,i.TEXTURE0+E)}function Z(L,E){let Y=n.get(L);if(L.version>0&&Y.__version!==L.version){X(Y,L,E);return}e.bindTexture(i.TEXTURE_3D,Y.__webglTexture,i.TEXTURE0+E)}function q(L,E){let Y=n.get(L);if(L.version>0&&Y.__version!==L.version){at(Y,L,E);return}e.bindTexture(i.TEXTURE_CUBE_MAP,Y.__webglTexture,i.TEXTURE0+E)}let it={[ls]:i.REPEAT,[Ls]:i.CLAMP_TO_EDGE,[gl]:i.MIRRORED_REPEAT},gt={[un]:i.NEAREST,[Am]:i.NEAREST_MIPMAP_NEAREST,[Uo]:i.NEAREST_MIPMAP_LINEAR,[qe]:i.LINEAR,[Rc]:i.LINEAR_MIPMAP_NEAREST,[gi]:i.LINEAR_MIPMAP_LINEAR},wt={[Im]:i.NEVER,[Fm]:i.ALWAYS,[Lm]:i.LESS,[Oa]:i.LEQUAL,[Dm]:i.EQUAL,[zm]:i.GEQUAL,[Um]:i.GREATER,[Nm]:i.NOTEQUAL};function It(L,E){if(E.type===vi&&t.has("OES_texture_float_linear")===!1&&(E.magFilter===qe||E.magFilter===Rc||E.magFilter===Uo||E.magFilter===gi||E.minFilter===qe||E.minFilter===Rc||E.minFilter===Uo||E.minFilter===gi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(L,i.TEXTURE_WRAP_S,it[E.wrapS]),i.texParameteri(L,i.TEXTURE_WRAP_T,it[E.wrapT]),(L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY)&&i.texParameteri(L,i.TEXTURE_WRAP_R,it[E.wrapR]),i.texParameteri(L,i.TEXTURE_MAG_FILTER,gt[E.magFilter]),i.texParameteri(L,i.TEXTURE_MIN_FILTER,gt[E.minFilter]),E.compareFunction&&(i.texParameteri(L,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(L,i.TEXTURE_COMPARE_FUNC,wt[E.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===un||E.minFilter!==Uo&&E.minFilter!==gi||E.type===vi&&t.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||n.get(E).__currentAnisotropy){let Y=t.get("EXT_texture_filter_anisotropic");i.texParameterf(L,Y.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy}}}function Wt(L,E){let Y=!1;L.__webglInit===void 0&&(L.__webglInit=!0,E.addEventListener("dispose",w));let N=E.source,k=u.get(N);k===void 0&&(k={},u.set(N,k));let B=U(E);if(B!==L.__cacheKey){k[B]===void 0&&(k[B]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,Y=!0),k[B].usedTimes++;let tt=k[L.__cacheKey];tt!==void 0&&(k[L.__cacheKey].usedTimes--,tt.usedTimes===0&&M(E)),L.__cacheKey=B,L.__webglTexture=k[B].texture}return Y}function X(L,E,Y){let N=i.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(N=i.TEXTURE_2D_ARRAY),E.isData3DTexture&&(N=i.TEXTURE_3D);let k=Wt(L,E),B=E.source;e.bindTexture(N,L.__webglTexture,i.TEXTURE0+Y);let tt=n.get(B);if(B.version!==tt.__version||k===!0){e.activeTexture(i.TEXTURE0+Y);let nt=de.getPrimaries(de.workingColorSpace),lt=E.colorSpace===ri?null:de.getPrimaries(E.colorSpace),zt=E.colorSpace===ri||nt===lt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,zt);let rt=x(E.image,!1,s.maxTextureSize);rt=pe(E,rt);let dt=r.convert(E.format,E.colorSpace),_t=r.convert(E.type),Ut=b(E.internalFormat,dt,_t,E.colorSpace,E.isVideoTexture);It(N,E);let bt,Jt=E.mipmaps,Bt=E.isVideoTexture!==!0,le=tt.__version===void 0||k===!0,V=B.dataReady,ot=C(E,rt);if(E.isDepthTexture)Ut=y(E.format===xr,E.type),le&&(Bt?e.texStorage2D(i.TEXTURE_2D,1,Ut,rt.width,rt.height):e.texImage2D(i.TEXTURE_2D,0,Ut,rt.width,rt.height,0,dt,_t,null));else if(E.isDataTexture)if(Jt.length>0){Bt&&le&&e.texStorage2D(i.TEXTURE_2D,ot,Ut,Jt[0].width,Jt[0].height);for(let $=0,j=Jt.length;$<j;$++)bt=Jt[$],Bt?V&&e.texSubImage2D(i.TEXTURE_2D,$,0,0,bt.width,bt.height,dt,_t,bt.data):e.texImage2D(i.TEXTURE_2D,$,Ut,bt.width,bt.height,0,dt,_t,bt.data);E.generateMipmaps=!1}else Bt?(le&&e.texStorage2D(i.TEXTURE_2D,ot,Ut,rt.width,rt.height),V&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,rt.width,rt.height,dt,_t,rt.data)):e.texImage2D(i.TEXTURE_2D,0,Ut,rt.width,rt.height,0,dt,_t,rt.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){Bt&&le&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ot,Ut,Jt[0].width,Jt[0].height,rt.depth);for(let $=0,j=Jt.length;$<j;$++)if(bt=Jt[$],E.format!==mn)if(dt!==null)if(Bt){if(V)if(E.layerUpdates.size>0){let pt=Pf(bt.width,bt.height,E.format,E.type);for(let ut of E.layerUpdates){let Nt=bt.data.subarray(ut*pt/bt.data.BYTES_PER_ELEMENT,(ut+1)*pt/bt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,$,0,0,ut,bt.width,bt.height,1,dt,Nt)}E.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,$,0,0,0,bt.width,bt.height,rt.depth,dt,bt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,$,Ut,bt.width,bt.height,rt.depth,0,bt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Bt?V&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,$,0,0,0,bt.width,bt.height,rt.depth,dt,_t,bt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,$,Ut,bt.width,bt.height,rt.depth,0,dt,_t,bt.data)}else{Bt&&le&&e.texStorage2D(i.TEXTURE_2D,ot,Ut,Jt[0].width,Jt[0].height);for(let $=0,j=Jt.length;$<j;$++)bt=Jt[$],E.format!==mn?dt!==null?Bt?V&&e.compressedTexSubImage2D(i.TEXTURE_2D,$,0,0,bt.width,bt.height,dt,bt.data):e.compressedTexImage2D(i.TEXTURE_2D,$,Ut,bt.width,bt.height,0,bt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Bt?V&&e.texSubImage2D(i.TEXTURE_2D,$,0,0,bt.width,bt.height,dt,_t,bt.data):e.texImage2D(i.TEXTURE_2D,$,Ut,bt.width,bt.height,0,dt,_t,bt.data)}else if(E.isDataArrayTexture)if(Bt){if(le&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ot,Ut,rt.width,rt.height,rt.depth),V)if(E.layerUpdates.size>0){let $=Pf(rt.width,rt.height,E.format,E.type);for(let j of E.layerUpdates){let pt=rt.data.subarray(j*$/rt.data.BYTES_PER_ELEMENT,(j+1)*$/rt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,j,rt.width,rt.height,1,dt,_t,pt)}E.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,rt.width,rt.height,rt.depth,dt,_t,rt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Ut,rt.width,rt.height,rt.depth,0,dt,_t,rt.data);else if(E.isData3DTexture)Bt?(le&&e.texStorage3D(i.TEXTURE_3D,ot,Ut,rt.width,rt.height,rt.depth),V&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,rt.width,rt.height,rt.depth,dt,_t,rt.data)):e.texImage3D(i.TEXTURE_3D,0,Ut,rt.width,rt.height,rt.depth,0,dt,_t,rt.data);else if(E.isFramebufferTexture){if(le)if(Bt)e.texStorage2D(i.TEXTURE_2D,ot,Ut,rt.width,rt.height);else{let $=rt.width,j=rt.height;for(let pt=0;pt<ot;pt++)e.texImage2D(i.TEXTURE_2D,pt,Ut,$,j,0,dt,_t,null),$>>=1,j>>=1}}else if(Jt.length>0){if(Bt&&le){let $=Ft(Jt[0]);e.texStorage2D(i.TEXTURE_2D,ot,Ut,$.width,$.height)}for(let $=0,j=Jt.length;$<j;$++)bt=Jt[$],Bt?V&&e.texSubImage2D(i.TEXTURE_2D,$,0,0,dt,_t,bt):e.texImage2D(i.TEXTURE_2D,$,Ut,dt,_t,bt);E.generateMipmaps=!1}else if(Bt){if(le){let $=Ft(rt);e.texStorage2D(i.TEXTURE_2D,ot,Ut,$.width,$.height)}V&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,dt,_t,rt)}else e.texImage2D(i.TEXTURE_2D,0,Ut,dt,_t,rt);g(E)&&p(N),tt.__version=B.version,E.onUpdate&&E.onUpdate(E)}L.__version=E.version}function at(L,E,Y){if(E.image.length!==6)return;let N=Wt(L,E),k=E.source;e.bindTexture(i.TEXTURE_CUBE_MAP,L.__webglTexture,i.TEXTURE0+Y);let B=n.get(k);if(k.version!==B.__version||N===!0){e.activeTexture(i.TEXTURE0+Y);let tt=de.getPrimaries(de.workingColorSpace),nt=E.colorSpace===ri?null:de.getPrimaries(E.colorSpace),lt=E.colorSpace===ri||tt===nt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,lt);let zt=E.isCompressedTexture||E.image[0].isCompressedTexture,rt=E.image[0]&&E.image[0].isDataTexture,dt=[];for(let j=0;j<6;j++)!zt&&!rt?dt[j]=x(E.image[j],!0,s.maxCubemapSize):dt[j]=rt?E.image[j].image:E.image[j],dt[j]=pe(E,dt[j]);let _t=dt[0],Ut=r.convert(E.format,E.colorSpace),bt=r.convert(E.type),Jt=b(E.internalFormat,Ut,bt,E.colorSpace),Bt=E.isVideoTexture!==!0,le=B.__version===void 0||N===!0,V=k.dataReady,ot=C(E,_t);It(i.TEXTURE_CUBE_MAP,E);let $;if(zt){Bt&&le&&e.texStorage2D(i.TEXTURE_CUBE_MAP,ot,Jt,_t.width,_t.height);for(let j=0;j<6;j++){$=dt[j].mipmaps;for(let pt=0;pt<$.length;pt++){let ut=$[pt];E.format!==mn?Ut!==null?Bt?V&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,pt,0,0,ut.width,ut.height,Ut,ut.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,pt,Jt,ut.width,ut.height,0,ut.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Bt?V&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,pt,0,0,ut.width,ut.height,Ut,bt,ut.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,pt,Jt,ut.width,ut.height,0,Ut,bt,ut.data)}}}else{if($=E.mipmaps,Bt&&le){$.length>0&&ot++;let j=Ft(dt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,ot,Jt,j.width,j.height)}for(let j=0;j<6;j++)if(rt){Bt?V&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,dt[j].width,dt[j].height,Ut,bt,dt[j].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,Jt,dt[j].width,dt[j].height,0,Ut,bt,dt[j].data);for(let pt=0;pt<$.length;pt++){let Nt=$[pt].image[j].image;Bt?V&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,pt+1,0,0,Nt.width,Nt.height,Ut,bt,Nt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,pt+1,Jt,Nt.width,Nt.height,0,Ut,bt,Nt.data)}}else{Bt?V&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,Ut,bt,dt[j]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,Jt,Ut,bt,dt[j]);for(let pt=0;pt<$.length;pt++){let ut=$[pt];Bt?V&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,pt+1,0,0,Ut,bt,ut.image[j]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,pt+1,Jt,Ut,bt,ut.image[j])}}}g(E)&&p(i.TEXTURE_CUBE_MAP),B.__version=k.version,E.onUpdate&&E.onUpdate(E)}L.__version=E.version}function st(L,E,Y,N,k,B){let tt=r.convert(Y.format,Y.colorSpace),nt=r.convert(Y.type),lt=b(Y.internalFormat,tt,nt,Y.colorSpace),zt=n.get(E),rt=n.get(Y);if(rt.__renderTarget=E,!zt.__hasExternalTextures){let dt=Math.max(1,E.width>>B),_t=Math.max(1,E.height>>B);k===i.TEXTURE_3D||k===i.TEXTURE_2D_ARRAY?e.texImage3D(k,B,lt,dt,_t,E.depth,0,tt,nt,null):e.texImage2D(k,B,lt,dt,_t,0,tt,nt,null)}e.bindFramebuffer(i.FRAMEBUFFER,L),re(E)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,N,k,rt.__webglTexture,0,te(E)):(k===i.TEXTURE_2D||k>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&k<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,N,k,rt.__webglTexture,B),e.bindFramebuffer(i.FRAMEBUFFER,null)}function ct(L,E,Y){if(i.bindRenderbuffer(i.RENDERBUFFER,L),E.depthBuffer){let N=E.depthTexture,k=N&&N.isDepthTexture?N.type:null,B=y(E.stencilBuffer,k),tt=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,nt=te(E);re(E)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,nt,B,E.width,E.height):Y?i.renderbufferStorageMultisample(i.RENDERBUFFER,nt,B,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,B,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,tt,i.RENDERBUFFER,L)}else{let N=E.textures;for(let k=0;k<N.length;k++){let B=N[k],tt=r.convert(B.format,B.colorSpace),nt=r.convert(B.type),lt=b(B.internalFormat,tt,nt,B.colorSpace),zt=te(E);Y&&re(E)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,zt,lt,E.width,E.height):re(E)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,zt,lt,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,lt,E.width,E.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Lt(L,E){if(E&&E.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,L),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let N=n.get(E.depthTexture);N.__renderTarget=E,(!N.__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),F(E.depthTexture,0);let k=N.__webglTexture,B=te(E);if(E.depthTexture.format===ur)re(E)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,k,0,B):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,k,0);else if(E.depthTexture.format===xr)re(E)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,k,0,B):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,k,0);else throw new Error("Unknown depthTexture format")}function Ct(L){let E=n.get(L),Y=L.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==L.depthTexture){let N=L.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),N){let k=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,N.removeEventListener("dispose",k)};N.addEventListener("dispose",k),E.__depthDisposeCallback=k}E.__boundDepthTexture=N}if(L.depthTexture&&!E.__autoAllocateDepthBuffer){if(Y)throw new Error("target.depthTexture not supported in Cube render targets");Lt(E.__webglFramebuffer,L)}else if(Y){E.__webglDepthbuffer=[];for(let N=0;N<6;N++)if(e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[N]),E.__webglDepthbuffer[N]===void 0)E.__webglDepthbuffer[N]=i.createRenderbuffer(),ct(E.__webglDepthbuffer[N],L,!1);else{let k=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,B=E.__webglDepthbuffer[N];i.bindRenderbuffer(i.RENDERBUFFER,B),i.framebufferRenderbuffer(i.FRAMEBUFFER,k,i.RENDERBUFFER,B)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=i.createRenderbuffer(),ct(E.__webglDepthbuffer,L,!1);else{let N=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,k=E.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,k),i.framebufferRenderbuffer(i.FRAMEBUFFER,N,i.RENDERBUFFER,k)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function qt(L,E,Y){let N=n.get(L);E!==void 0&&st(N.__webglFramebuffer,L,L.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),Y!==void 0&&Ct(L)}function ye(L){let E=L.texture,Y=n.get(L),N=n.get(E);L.addEventListener("dispose",A);let k=L.textures,B=L.isWebGLCubeRenderTarget===!0,tt=k.length>1;if(tt||(N.__webglTexture===void 0&&(N.__webglTexture=i.createTexture()),N.__version=E.version,a.memory.textures++),B){Y.__webglFramebuffer=[];for(let nt=0;nt<6;nt++)if(E.mipmaps&&E.mipmaps.length>0){Y.__webglFramebuffer[nt]=[];for(let lt=0;lt<E.mipmaps.length;lt++)Y.__webglFramebuffer[nt][lt]=i.createFramebuffer()}else Y.__webglFramebuffer[nt]=i.createFramebuffer()}else{if(E.mipmaps&&E.mipmaps.length>0){Y.__webglFramebuffer=[];for(let nt=0;nt<E.mipmaps.length;nt++)Y.__webglFramebuffer[nt]=i.createFramebuffer()}else Y.__webglFramebuffer=i.createFramebuffer();if(tt)for(let nt=0,lt=k.length;nt<lt;nt++){let zt=n.get(k[nt]);zt.__webglTexture===void 0&&(zt.__webglTexture=i.createTexture(),a.memory.textures++)}if(L.samples>0&&re(L)===!1){Y.__webglMultisampledFramebuffer=i.createFramebuffer(),Y.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,Y.__webglMultisampledFramebuffer);for(let nt=0;nt<k.length;nt++){let lt=k[nt];Y.__webglColorRenderbuffer[nt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,Y.__webglColorRenderbuffer[nt]);let zt=r.convert(lt.format,lt.colorSpace),rt=r.convert(lt.type),dt=b(lt.internalFormat,zt,rt,lt.colorSpace,L.isXRRenderTarget===!0),_t=te(L);i.renderbufferStorageMultisample(i.RENDERBUFFER,_t,dt,L.width,L.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+nt,i.RENDERBUFFER,Y.__webglColorRenderbuffer[nt])}i.bindRenderbuffer(i.RENDERBUFFER,null),L.depthBuffer&&(Y.__webglDepthRenderbuffer=i.createRenderbuffer(),ct(Y.__webglDepthRenderbuffer,L,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(B){e.bindTexture(i.TEXTURE_CUBE_MAP,N.__webglTexture),It(i.TEXTURE_CUBE_MAP,E);for(let nt=0;nt<6;nt++)if(E.mipmaps&&E.mipmaps.length>0)for(let lt=0;lt<E.mipmaps.length;lt++)st(Y.__webglFramebuffer[nt][lt],L,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,lt);else st(Y.__webglFramebuffer[nt],L,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0);g(E)&&p(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(tt){for(let nt=0,lt=k.length;nt<lt;nt++){let zt=k[nt],rt=n.get(zt);e.bindTexture(i.TEXTURE_2D,rt.__webglTexture),It(i.TEXTURE_2D,zt),st(Y.__webglFramebuffer,L,zt,i.COLOR_ATTACHMENT0+nt,i.TEXTURE_2D,0),g(zt)&&p(i.TEXTURE_2D)}e.unbindTexture()}else{let nt=i.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(nt=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(nt,N.__webglTexture),It(nt,E),E.mipmaps&&E.mipmaps.length>0)for(let lt=0;lt<E.mipmaps.length;lt++)st(Y.__webglFramebuffer[lt],L,E,i.COLOR_ATTACHMENT0,nt,lt);else st(Y.__webglFramebuffer,L,E,i.COLOR_ATTACHMENT0,nt,0);g(E)&&p(nt),e.unbindTexture()}L.depthBuffer&&Ct(L)}function ht(L){let E=L.textures;for(let Y=0,N=E.length;Y<N;Y++){let k=E[Y];if(g(k)){let B=S(L),tt=n.get(k).__webglTexture;e.bindTexture(B,tt),p(B),e.unbindTexture()}}}let Gt=[],G=[];function He(L){if(L.samples>0){if(re(L)===!1){let E=L.textures,Y=L.width,N=L.height,k=i.COLOR_BUFFER_BIT,B=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,tt=n.get(L),nt=E.length>1;if(nt)for(let lt=0;lt<E.length;lt++)e.bindFramebuffer(i.FRAMEBUFFER,tt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+lt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,tt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+lt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,tt.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,tt.__webglFramebuffer);for(let lt=0;lt<E.length;lt++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(k|=i.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(k|=i.STENCIL_BUFFER_BIT)),nt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,tt.__webglColorRenderbuffer[lt]);let zt=n.get(E[lt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,zt,0)}i.blitFramebuffer(0,0,Y,N,0,0,Y,N,k,i.NEAREST),c===!0&&(Gt.length=0,G.length=0,Gt.push(i.COLOR_ATTACHMENT0+lt),L.depthBuffer&&L.resolveDepthBuffer===!1&&(Gt.push(B),G.push(B),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,G)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Gt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),nt)for(let lt=0;lt<E.length;lt++){e.bindFramebuffer(i.FRAMEBUFFER,tt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+lt,i.RENDERBUFFER,tt.__webglColorRenderbuffer[lt]);let zt=n.get(E[lt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,tt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+lt,i.TEXTURE_2D,zt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,tt.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.resolveDepthBuffer===!1&&c){let E=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[E])}}}function te(L){return Math.min(s.maxSamples,L.samples)}function re(L){let E=n.get(L);return L.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function Dt(L){let E=a.render.frame;f.get(L)!==E&&(f.set(L,E),L.update())}function pe(L,E){let Y=L.colorSpace,N=L.format,k=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||Y!==us&&Y!==ri&&(de.getTransfer(Y)===Ee?(N!==mn||k!==In)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",Y)),E}function Ft(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(h.width=L.naturalWidth||L.width,h.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(h.width=L.displayWidth,h.height=L.displayHeight):(h.width=L.width,h.height=L.height),h}this.allocateTextureUnit=P,this.resetTextureUnits=D,this.setTexture2D=F,this.setTexture2DArray=O,this.setTexture3D=Z,this.setTextureCube=q,this.rebindTextures=qt,this.setupRenderTarget=ye,this.updateRenderTargetMipmap=ht,this.updateMultisampleRenderTarget=He,this.setupDepthRenderbuffer=Ct,this.setupFrameBufferTexture=st,this.useMultisampledRTT=re}function Cx(i,t){function e(n,s=ri){let r,a=de.getTransfer(s);if(n===In)return i.UNSIGNED_BYTE;if(n===Ih)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Lh)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Gf)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===kf)return i.BYTE;if(n===Vf)return i.SHORT;if(n===ro)return i.UNSIGNED_SHORT;if(n===Ph)return i.INT;if(n===Oi)return i.UNSIGNED_INT;if(n===vi)return i.FLOAT;if(n===po)return i.HALF_FLOAT;if(n===Hf)return i.ALPHA;if(n===Wf)return i.RGB;if(n===mn)return i.RGBA;if(n===qf)return i.LUMINANCE;if(n===Xf)return i.LUMINANCE_ALPHA;if(n===ur)return i.DEPTH_COMPONENT;if(n===xr)return i.DEPTH_STENCIL;if(n===Dh)return i.RED;if(n===Uh)return i.RED_INTEGER;if(n===Yf)return i.RG;if(n===Nh)return i.RG_INTEGER;if(n===zh)return i.RGBA_INTEGER;if(n===oa||n===aa||n===ca||n===la)if(a===Ee)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===oa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===aa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ca)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===la)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===oa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===aa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ca)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===la)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===vl||n===xl||n===yl||n===_l)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===vl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===xl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===yl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===_l)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===bl||n===Ml||n===wl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===bl||n===Ml)return a===Ee?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===wl)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Sl||n===Tl||n===Al||n===El||n===Rl||n===Cl||n===Pl||n===Il||n===Ll||n===Dl||n===Ul||n===Nl||n===zl||n===Fl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Sl)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Tl)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Al)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===El)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Rl)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Cl)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Pl)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Il)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ll)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Dl)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ul)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Nl)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===zl)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Fl)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ha||n===Ol||n===Bl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===ha)return a===Ee?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ol)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Bl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Zf||n===kl||n===Vl||n===Gl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===ha)return r.COMPRESSED_RED_RGTC1_EXT;if(n===kl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Vl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Gl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===vr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var sh=class extends hn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},Ke=class extends Wn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Px={type:"move"},to=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ke,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ke,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ke,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new z),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,h=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(h&&t.hand){a=!0;for(let x of t.hand.values()){let g=e.getJointPose(x,n),p=this._getHandJoint(h,x);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let f=h.joints["index-finger-tip"],l=h.joints["thumb-tip"],u=f.position.distanceTo(l.position),d=.02,m=.005;h.inputState.pinching&&u>d+m?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!h.inputState.pinching&&u<=d-m&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Px)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),h!==null&&(h.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Ke;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Ix=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Lx=`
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

}`,rh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let s=new gn,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new ai({vertexShader:Ix,fragmentShader:Lx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Pe(new co(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},oh=class extends hs{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",c=1,h=null,f=null,l=null,u=null,d=null,m=null,x=new rh,g=e.getContextAttributes(),p=null,S=null,b=[],y=[],C=new Tt,w=null,A=new hn;A.viewport=new _e;let I=new hn;I.viewport=new _e;let M=[A,I],_=new sh,T=null,D=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let at=b[X];return at===void 0&&(at=new to,b[X]=at),at.getTargetRaySpace()},this.getControllerGrip=function(X){let at=b[X];return at===void 0&&(at=new to,b[X]=at),at.getGripSpace()},this.getHand=function(X){let at=b[X];return at===void 0&&(at=new to,b[X]=at),at.getHandSpace()};function P(X){let at=y.indexOf(X.inputSource);if(at===-1)return;let st=b[at];st!==void 0&&(st.update(X.inputSource,X.frame,h||a),st.dispatchEvent({type:X.type,data:X.inputSource}))}function U(){s.removeEventListener("select",P),s.removeEventListener("selectstart",P),s.removeEventListener("selectend",P),s.removeEventListener("squeeze",P),s.removeEventListener("squeezestart",P),s.removeEventListener("squeezeend",P),s.removeEventListener("end",U),s.removeEventListener("inputsourceschange",F);for(let X=0;X<b.length;X++){let at=y[X];at!==null&&(y[X]=null,b[X].disconnect(at))}T=null,D=null,x.reset(),t.setRenderTarget(p),d=null,u=null,l=null,s=null,S=null,Wt.stop(),n.isPresenting=!1,t.setPixelRatio(w),t.setSize(C.width,C.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){r=X,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){o=X,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||a},this.setReferenceSpace=function(X){h=X},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return l},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(X){if(s=X,s!==null){if(p=t.getRenderTarget(),s.addEventListener("select",P),s.addEventListener("selectstart",P),s.addEventListener("selectend",P),s.addEventListener("squeeze",P),s.addEventListener("squeezestart",P),s.addEventListener("squeezeend",P),s.addEventListener("end",U),s.addEventListener("inputsourceschange",F),g.xrCompatible!==!0&&await e.makeXRCompatible(),w=t.getPixelRatio(),t.getSize(C),s.renderState.layers===void 0){let at={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,at),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),S=new Ln(d.framebufferWidth,d.framebufferHeight,{format:mn,type:In,colorSpace:t.outputColorSpace,stencilBuffer:g.stencil})}else{let at=null,st=null,ct=null;g.depth&&(ct=g.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,at=g.stencil?xr:ur,st=g.stencil?vr:Oi);let Lt={colorFormat:e.RGBA8,depthFormat:ct,scaleFactor:r};l=new XRWebGLBinding(s,e),u=l.createProjectionLayer(Lt),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),S=new Ln(u.textureWidth,u.textureHeight,{format:mn,type:In,depthTexture:new br(u.textureWidth,u.textureHeight,st,void 0,void 0,void 0,void 0,void 0,void 0,at),stencilBuffer:g.stencil,colorSpace:t.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(c),h=null,a=await s.requestReferenceSpace(o),Wt.setContext(s),Wt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function F(X){for(let at=0;at<X.removed.length;at++){let st=X.removed[at],ct=y.indexOf(st);ct>=0&&(y[ct]=null,b[ct].disconnect(st))}for(let at=0;at<X.added.length;at++){let st=X.added[at],ct=y.indexOf(st);if(ct===-1){for(let Ct=0;Ct<b.length;Ct++)if(Ct>=y.length){y.push(st),ct=Ct;break}else if(y[Ct]===null){y[Ct]=st,ct=Ct;break}if(ct===-1)break}let Lt=b[ct];Lt&&Lt.connect(st)}}let O=new z,Z=new z;function q(X,at,st){O.setFromMatrixPosition(at.matrixWorld),Z.setFromMatrixPosition(st.matrixWorld);let ct=O.distanceTo(Z),Lt=at.projectionMatrix.elements,Ct=st.projectionMatrix.elements,qt=Lt[14]/(Lt[10]-1),ye=Lt[14]/(Lt[10]+1),ht=(Lt[9]+1)/Lt[5],Gt=(Lt[9]-1)/Lt[5],G=(Lt[8]-1)/Lt[0],He=(Ct[8]+1)/Ct[0],te=qt*G,re=qt*He,Dt=ct/(-G+He),pe=Dt*-G;if(at.matrixWorld.decompose(X.position,X.quaternion,X.scale),X.translateX(pe),X.translateZ(Dt),X.matrixWorld.compose(X.position,X.quaternion,X.scale),X.matrixWorldInverse.copy(X.matrixWorld).invert(),Lt[10]===-1)X.projectionMatrix.copy(at.projectionMatrix),X.projectionMatrixInverse.copy(at.projectionMatrixInverse);else{let Ft=qt+Dt,L=ye+Dt,E=te-pe,Y=re+(ct-pe),N=ht*ye/L*Ft,k=Gt*ye/L*Ft;X.projectionMatrix.makePerspective(E,Y,N,k,Ft,L),X.projectionMatrixInverse.copy(X.projectionMatrix).invert()}}function it(X,at){at===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(at.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(s===null)return;let at=X.near,st=X.far;x.texture!==null&&(x.depthNear>0&&(at=x.depthNear),x.depthFar>0&&(st=x.depthFar)),_.near=I.near=A.near=at,_.far=I.far=A.far=st,(T!==_.near||D!==_.far)&&(s.updateRenderState({depthNear:_.near,depthFar:_.far}),T=_.near,D=_.far),A.layers.mask=X.layers.mask|2,I.layers.mask=X.layers.mask|4,_.layers.mask=A.layers.mask|I.layers.mask;let ct=X.parent,Lt=_.cameras;it(_,ct);for(let Ct=0;Ct<Lt.length;Ct++)it(Lt[Ct],ct);Lt.length===2?q(_,A,I):_.projectionMatrix.copy(A.projectionMatrix),gt(X,_,ct)};function gt(X,at,st){st===null?X.matrix.copy(at.matrixWorld):(X.matrix.copy(st.matrixWorld),X.matrix.invert(),X.matrix.multiply(at.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(at.projectionMatrix),X.projectionMatrixInverse.copy(at.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=ql*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return _},this.getFoveation=function(){if(!(u===null&&d===null))return c},this.setFoveation=function(X){c=X,u!==null&&(u.fixedFoveation=X),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=X)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(_)};let wt=null;function It(X,at){if(f=at.getViewerPose(h||a),m=at,f!==null){let st=f.views;d!==null&&(t.setRenderTargetFramebuffer(S,d.framebuffer),t.setRenderTarget(S));let ct=!1;st.length!==_.cameras.length&&(_.cameras.length=0,ct=!0);for(let Ct=0;Ct<st.length;Ct++){let qt=st[Ct],ye=null;if(d!==null)ye=d.getViewport(qt);else{let Gt=l.getViewSubImage(u,qt);ye=Gt.viewport,Ct===0&&(t.setRenderTargetTextures(S,Gt.colorTexture,u.ignoreDepthValues?void 0:Gt.depthStencilTexture),t.setRenderTarget(S))}let ht=M[Ct];ht===void 0&&(ht=new hn,ht.layers.enable(Ct),ht.viewport=new _e,M[Ct]=ht),ht.matrix.fromArray(qt.transform.matrix),ht.matrix.decompose(ht.position,ht.quaternion,ht.scale),ht.projectionMatrix.fromArray(qt.projectionMatrix),ht.projectionMatrixInverse.copy(ht.projectionMatrix).invert(),ht.viewport.set(ye.x,ye.y,ye.width,ye.height),Ct===0&&(_.matrix.copy(ht.matrix),_.matrix.decompose(_.position,_.quaternion,_.scale)),ct===!0&&_.cameras.push(ht)}let Lt=s.enabledFeatures;if(Lt&&Lt.includes("depth-sensing")){let Ct=l.getDepthInformation(st[0]);Ct&&Ct.isValid&&Ct.texture&&x.init(t,Ct,s.renderState)}}for(let st=0;st<b.length;st++){let ct=y[st],Lt=b[st];ct!==null&&Lt!==void 0&&Lt.update(ct,at,h||a)}wt&&wt(X,at),at.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:at}),m=null}let Wt=new Qf;Wt.setAnimationLoop(It),this.setAnimationLoop=function(X){wt=X},this.dispose=function(){}}},Es=new Tn,Dx=new se;function Ux(i,t){function e(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,Kf(i)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,S,b,y){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(g,p):p.isMeshToonMaterial?(r(g,p),l(g,p)):p.isMeshPhongMaterial?(r(g,p),f(g,p)):p.isMeshStandardMaterial?(r(g,p),u(g,p),p.isMeshPhysicalMaterial&&d(g,p,y)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),x(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(a(g,p),p.isLineDashedMaterial&&o(g,p)):p.isPointsMaterial?c(g,p,S,b):p.isSpriteMaterial?h(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,e(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===Sn&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,e(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===Sn&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,e(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,e(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let S=t.get(p),b=S.envMap,y=S.envMapRotation;b&&(g.envMap.value=b,Es.copy(y),Es.x*=-1,Es.y*=-1,Es.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(Es.y*=-1,Es.z*=-1),g.envMapRotation.value.setFromMatrix4(Dx.makeRotationFromEuler(Es)),g.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,g.aoMapTransform))}function a(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform))}function o(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function c(g,p,S,b){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*S,g.scale.value=b*.5,p.map&&(g.map.value=p.map,e(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function f(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function l(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function u(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function d(g,p,S){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Sn&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=S.texture,g.transmissionSamplerSize.value.set(S.width,S.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function x(g,p){let S=t.get(p).light;g.referencePosition.value.setFromMatrixPosition(S.matrixWorld),g.nearDistance.value=S.shadow.camera.near,g.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Nx(i,t,e,n){let s={},r={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(S,b){let y=b.program;n.uniformBlockBinding(S,y)}function h(S,b){let y=s[S.id];y===void 0&&(m(S),y=f(S),s[S.id]=y,S.addEventListener("dispose",g));let C=b.program;n.updateUBOMapping(S,C);let w=t.render.frame;r[S.id]!==w&&(u(S),r[S.id]=w)}function f(S){let b=l();S.__bindingPointIndex=b;let y=i.createBuffer(),C=S.__size,w=S.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,C,w),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,b,y),y}function l(){for(let S=0;S<o;S++)if(a.indexOf(S)===-1)return a.push(S),S;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(S){let b=s[S.id],y=S.uniforms,C=S.__cache;i.bindBuffer(i.UNIFORM_BUFFER,b);for(let w=0,A=y.length;w<A;w++){let I=Array.isArray(y[w])?y[w]:[y[w]];for(let M=0,_=I.length;M<_;M++){let T=I[M];if(d(T,w,M,C)===!0){let D=T.__offset,P=Array.isArray(T.value)?T.value:[T.value],U=0;for(let F=0;F<P.length;F++){let O=P[F],Z=x(O);typeof O=="number"||typeof O=="boolean"?(T.__data[0]=O,i.bufferSubData(i.UNIFORM_BUFFER,D+U,T.__data)):O.isMatrix3?(T.__data[0]=O.elements[0],T.__data[1]=O.elements[1],T.__data[2]=O.elements[2],T.__data[3]=0,T.__data[4]=O.elements[3],T.__data[5]=O.elements[4],T.__data[6]=O.elements[5],T.__data[7]=0,T.__data[8]=O.elements[6],T.__data[9]=O.elements[7],T.__data[10]=O.elements[8],T.__data[11]=0):(O.toArray(T.__data,U),U+=Z.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,D,T.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(S,b,y,C){let w=S.value,A=b+"_"+y;if(C[A]===void 0)return typeof w=="number"||typeof w=="boolean"?C[A]=w:C[A]=w.clone(),!0;{let I=C[A];if(typeof w=="number"||typeof w=="boolean"){if(I!==w)return C[A]=w,!0}else if(I.equals(w)===!1)return I.copy(w),!0}return!1}function m(S){let b=S.uniforms,y=0,C=16;for(let A=0,I=b.length;A<I;A++){let M=Array.isArray(b[A])?b[A]:[b[A]];for(let _=0,T=M.length;_<T;_++){let D=M[_],P=Array.isArray(D.value)?D.value:[D.value];for(let U=0,F=P.length;U<F;U++){let O=P[U],Z=x(O),q=y%C,it=q%Z.boundary,gt=q+it;y+=it,gt!==0&&C-gt<Z.storage&&(y+=C-gt),D.__data=new Float32Array(Z.storage/Float32Array.BYTES_PER_ELEMENT),D.__offset=y,y+=Z.storage}}}let w=y%C;return w>0&&(y+=C-w),S.__size=y,S.__cache={},this}function x(S){let b={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(b.boundary=4,b.storage=4):S.isVector2?(b.boundary=8,b.storage=8):S.isVector3||S.isColor?(b.boundary=16,b.storage=12):S.isVector4?(b.boundary=16,b.storage=16):S.isMatrix3?(b.boundary=48,b.storage=48):S.isMatrix4?(b.boundary=64,b.storage=64):S.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",S),b}function g(S){let b=S.target;b.removeEventListener("dispose",g);let y=a.indexOf(b.__bindingPointIndex);a.splice(y,1),i.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function p(){for(let S in s)i.deleteBuffer(s[S]);a=[],s={},r={}}return{bind:c,update:h,dispose:p}}var Ta=class{constructor(t={}){let{canvas:e=Bm(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:h=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:l=!1,reverseDepthBuffer:u=!1}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=a;let m=new Uint32Array(4),x=new Int32Array(4),g=null,p=null,S=[],b=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Gn,this.toneMapping=xi,this.toneMappingExposure=1;let y=this,C=!1,w=0,A=0,I=null,M=-1,_=null,T=new _e,D=new _e,P=null,U=new ve(0),F=0,O=e.width,Z=e.height,q=1,it=null,gt=null,wt=new _e(0,0,O,Z),It=new _e(0,0,O,Z),Wt=!1,X=new wa,at=!1,st=!1,ct=new se,Lt=new se,Ct=new z,qt=new _e,ye={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ht=!1;function Gt(){return I===null?q:1}let G=n;function He(R,H){return e.getContext(R,H)}try{let R={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:h,powerPreference:f,failIfMajorPerformanceCaveat:l};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Ah}`),e.addEventListener("webglcontextlost",j,!1),e.addEventListener("webglcontextrestored",pt,!1),e.addEventListener("webglcontextcreationerror",ut,!1),G===null){let H="webgl2";if(G=He(H,R),G===null)throw He(H)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(R){throw console.error("THREE.WebGLRenderer: "+R.message),R}let te,re,Dt,pe,Ft,L,E,Y,N,k,B,tt,nt,lt,zt,rt,dt,_t,Ut,bt,Jt,Bt,le,V;function ot(){te=new Kg(G),te.init(),Bt=new Cx(G,te),re=new qg(G,te,t,Bt),Dt=new Ax(G,te),re.reverseDepthBuffer&&u&&Dt.buffers.depth.setReversed(!0),pe=new tv(G),Ft=new dx,L=new Rx(G,te,Dt,Ft,re,Bt,pe),E=new Yg(y),Y=new Jg(y),N=new a0(G),le=new Hg(G,N),k=new Qg(G,N,pe,le),B=new nv(G,k,N,pe),Ut=new ev(G,re,L),rt=new Xg(Ft),tt=new fx(y,E,Y,te,re,le,rt),nt=new Ux(y,Ft),lt=new mx,zt=new bx(te),_t=new Gg(y,E,Y,Dt,B,d,c),dt=new Sx(y,B,re),V=new Nx(G,pe,re,Dt),bt=new Wg(G,te,pe),Jt=new jg(G,te,pe),pe.programs=tt.programs,y.capabilities=re,y.extensions=te,y.properties=Ft,y.renderLists=lt,y.shadowMap=dt,y.state=Dt,y.info=pe}ot();let $=new oh(y,G);this.xr=$,this.getContext=function(){return G},this.getContextAttributes=function(){return G.getContextAttributes()},this.forceContextLoss=function(){let R=te.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=te.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return q},this.setPixelRatio=function(R){R!==void 0&&(q=R,this.setSize(O,Z,!1))},this.getSize=function(R){return R.set(O,Z)},this.setSize=function(R,H,J=!0){if($.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}O=R,Z=H,e.width=Math.floor(R*q),e.height=Math.floor(H*q),J===!0&&(e.style.width=R+"px",e.style.height=H+"px"),this.setViewport(0,0,R,H)},this.getDrawingBufferSize=function(R){return R.set(O*q,Z*q).floor()},this.setDrawingBufferSize=function(R,H,J){O=R,Z=H,q=J,e.width=Math.floor(R*J),e.height=Math.floor(H*J),this.setViewport(0,0,R,H)},this.getCurrentViewport=function(R){return R.copy(T)},this.getViewport=function(R){return R.copy(wt)},this.setViewport=function(R,H,J,K){R.isVector4?wt.set(R.x,R.y,R.z,R.w):wt.set(R,H,J,K),Dt.viewport(T.copy(wt).multiplyScalar(q).round())},this.getScissor=function(R){return R.copy(It)},this.setScissor=function(R,H,J,K){R.isVector4?It.set(R.x,R.y,R.z,R.w):It.set(R,H,J,K),Dt.scissor(D.copy(It).multiplyScalar(q).round())},this.getScissorTest=function(){return Wt},this.setScissorTest=function(R){Dt.setScissorTest(Wt=R)},this.setOpaqueSort=function(R){it=R},this.setTransparentSort=function(R){gt=R},this.getClearColor=function(R){return R.copy(_t.getClearColor())},this.setClearColor=function(){_t.setClearColor.apply(_t,arguments)},this.getClearAlpha=function(){return _t.getClearAlpha()},this.setClearAlpha=function(){_t.setClearAlpha.apply(_t,arguments)},this.clear=function(R=!0,H=!0,J=!0){let K=0;if(R){let W=!1;if(I!==null){let ft=I.texture.format;W=ft===zh||ft===Nh||ft===Uh}if(W){let ft=I.texture.type,Mt=ft===In||ft===Oi||ft===ro||ft===vr||ft===Ih||ft===Lh,At=_t.getClearColor(),Et=_t.getClearAlpha(),Ht=At.r,Xt=At.g,St=At.b;Mt?(m[0]=Ht,m[1]=Xt,m[2]=St,m[3]=Et,G.clearBufferuiv(G.COLOR,0,m)):(x[0]=Ht,x[1]=Xt,x[2]=St,x[3]=Et,G.clearBufferiv(G.COLOR,0,x))}else K|=G.COLOR_BUFFER_BIT}H&&(K|=G.DEPTH_BUFFER_BIT),J&&(K|=G.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),G.clear(K)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",j,!1),e.removeEventListener("webglcontextrestored",pt,!1),e.removeEventListener("webglcontextcreationerror",ut,!1),lt.dispose(),zt.dispose(),Ft.dispose(),E.dispose(),Y.dispose(),B.dispose(),le.dispose(),V.dispose(),tt.dispose(),$.dispose(),$.removeEventListener("sessionstart",Bn),$.removeEventListener("sessionend",En),Kn.stop()};function j(R){R.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),C=!0}function pt(){console.log("THREE.WebGLRenderer: Context Restored."),C=!1;let R=pe.autoReset,H=dt.enabled,J=dt.autoUpdate,K=dt.needsUpdate,W=dt.type;ot(),pe.autoReset=R,dt.enabled=H,dt.autoUpdate=J,dt.needsUpdate=K,dt.type=W}function ut(R){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function Nt(R){let H=R.target;H.removeEventListener("dispose",Nt),ie(H)}function ie(R){we(R),Ft.remove(R)}function we(R){let H=Ft.get(R).programs;H!==void 0&&(H.forEach(function(J){tt.releaseProgram(J)}),R.isShaderMaterial&&tt.releaseShaderCache(R))}this.renderBufferDirect=function(R,H,J,K,W,ft){H===null&&(H=ye);let Mt=W.isMesh&&W.matrixWorld.determinant()<0,At=di(R,H,J,K,W);Dt.setMaterial(K,Mt);let Et=J.index,Ht=1;if(K.wireframe===!0){if(Et=k.getWireframeAttribute(J),Et===void 0)return;Ht=2}let Xt=J.drawRange,St=J.attributes.position,Ot=Xt.start*Ht,Te=(Xt.start+Xt.count)*Ht;ft!==null&&(Ot=Math.max(Ot,ft.start*Ht),Te=Math.min(Te,(ft.start+ft.count)*Ht)),Et!==null?(Ot=Math.max(Ot,0),Te=Math.min(Te,Et.count)):St!=null&&(Ot=Math.max(Ot,0),Te=Math.min(Te,St.count));let Ae=Te-Ot;if(Ae<0||Ae===1/0)return;le.setup(W,K,At,J,Et);let rn,he=bt;if(Et!==null&&(rn=N.get(Et),he=Jt,he.setIndex(rn)),W.isMesh)K.wireframe===!0?(Dt.setLineWidth(K.wireframeLinewidth*Gt()),he.setMode(G.LINES)):he.setMode(G.TRIANGLES);else if(W.isLine){let Pt=K.linewidth;Pt===void 0&&(Pt=1),Dt.setLineWidth(Pt*Gt()),W.isLineSegments?he.setMode(G.LINES):W.isLineLoop?he.setMode(G.LINE_LOOP):he.setMode(G.LINE_STRIP)}else W.isPoints?he.setMode(G.POINTS):W.isSprite&&he.setMode(G.TRIANGLES);if(W.isBatchedMesh)if(W._multiDrawInstances!==null)he.renderMultiDrawInstances(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount,W._multiDrawInstances);else if(te.get("WEBGL_multi_draw"))he.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{let Pt=W._multiDrawStarts,Qn=W._multiDrawCounts,ae=W._multiDrawCount,on=Et?N.get(Et).bytesPerElement:1,jn=Ft.get(K).currentProgram.getUniforms();for(let Ne=0;Ne<ae;Ne++)jn.setValue(G,"_gl_DrawID",Ne),he.render(Pt[Ne]/on,Qn[Ne])}else if(W.isInstancedMesh)he.renderInstances(Ot,Ae,W.count);else if(J.isInstancedBufferGeometry){let Pt=J._maxInstanceCount!==void 0?J._maxInstanceCount:1/0,Qn=Math.min(J.instanceCount,Pt);he.renderInstances(Ot,Ae,Qn)}else he.render(Ot,Ae)};function ee(R,H,J){R.transparent===!0&&R.side===Hn&&R.forceSinglePass===!1?(R.side=Sn,R.needsUpdate=!0,Ys(R,H,J),R.side=cs,R.needsUpdate=!0,Ys(R,H,J),R.side=Hn):Ys(R,H,J)}this.compile=function(R,H,J=null){J===null&&(J=R),p=zt.get(J),p.init(H),b.push(p),J.traverseVisible(function(W){W.isLight&&W.layers.test(H.layers)&&(p.pushLight(W),W.castShadow&&p.pushShadow(W))}),R!==J&&R.traverseVisible(function(W){W.isLight&&W.layers.test(H.layers)&&(p.pushLight(W),W.castShadow&&p.pushShadow(W))}),p.setupLights();let K=new Set;return R.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;let ft=W.material;if(ft)if(Array.isArray(ft))for(let Mt=0;Mt<ft.length;Mt++){let At=ft[Mt];ee(At,J,W),K.add(At)}else ee(ft,J,W),K.add(ft)}),b.pop(),p=null,K},this.compileAsync=function(R,H,J=null){let K=this.compile(R,H,J);return new Promise(W=>{function ft(){if(K.forEach(function(Mt){Ft.get(Mt).currentProgram.isReady()&&K.delete(Mt)}),K.size===0){W(R);return}setTimeout(ft,10)}te.get("KHR_parallel_shader_compile")!==null?ft():setTimeout(ft,10)})};let je=null;function bn(R){je&&je(R)}function Bn(){Kn.stop()}function En(){Kn.start()}let Kn=new Qf;Kn.setAnimationLoop(bn),typeof self<"u"&&Kn.setContext(self),this.setAnimationLoop=function(R){je=R,$.setAnimationLoop(R),R===null?Kn.stop():Kn.start()},$.addEventListener("sessionstart",Bn),$.addEventListener("sessionend",En),this.render=function(R,H){if(H!==void 0&&H.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),H.parent===null&&H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),$.enabled===!0&&$.isPresenting===!0&&($.cameraAutoUpdate===!0&&$.updateCamera(H),H=$.getCamera()),R.isScene===!0&&R.onBeforeRender(y,R,H,I),p=zt.get(R,b.length),p.init(H),b.push(p),Lt.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),X.setFromProjectionMatrix(Lt),st=this.localClippingEnabled,at=rt.init(this.clippingPlanes,st),g=lt.get(R,S.length),g.init(),S.push(g),$.enabled===!0&&$.isPresenting===!0){let ft=y.xr.getDepthSensingMesh();ft!==null&&Qi(ft,H,-1/0,y.sortObjects)}Qi(R,H,0,y.sortObjects),g.finish(),y.sortObjects===!0&&g.sort(it,gt),ht=$.enabled===!1||$.isPresenting===!1||$.hasDepthSensing()===!1,ht&&_t.addToRenderList(g,R),this.info.render.frame++,at===!0&&rt.beginShadows();let J=p.state.shadowsArray;dt.render(J,R,H),at===!0&&rt.endShadows(),this.info.autoReset===!0&&this.info.reset();let K=g.opaque,W=g.transmissive;if(p.setupLights(),H.isArrayCamera){let ft=H.cameras;if(W.length>0)for(let Mt=0,At=ft.length;Mt<At;Mt++){let Et=ft[Mt];Wr(K,W,R,Et)}ht&&_t.render(R);for(let Mt=0,At=ft.length;Mt<At;Mt++){let Et=ft[Mt];Xs(g,R,Et,Et.viewport)}}else W.length>0&&Wr(K,W,R,H),ht&&_t.render(R),Xs(g,R,H);I!==null&&(L.updateMultisampleRenderTarget(I),L.updateRenderTargetMipmap(I)),R.isScene===!0&&R.onAfterRender(y,R,H),le.resetDefaultState(),M=-1,_=null,b.pop(),b.length>0?(p=b[b.length-1],at===!0&&rt.setGlobalState(y.clippingPlanes,p.state.camera)):p=null,S.pop(),S.length>0?g=S[S.length-1]:g=null};function Qi(R,H,J,K){if(R.visible===!1)return;if(R.layers.test(H.layers)){if(R.isGroup)J=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(H);else if(R.isLight)p.pushLight(R),R.castShadow&&p.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||X.intersectsSprite(R)){K&&qt.setFromMatrixPosition(R.matrixWorld).applyMatrix4(Lt);let Mt=B.update(R),At=R.material;At.visible&&g.push(R,Mt,At,J,qt.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||X.intersectsObject(R))){let Mt=B.update(R),At=R.material;if(K&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),qt.copy(R.boundingSphere.center)):(Mt.boundingSphere===null&&Mt.computeBoundingSphere(),qt.copy(Mt.boundingSphere.center)),qt.applyMatrix4(R.matrixWorld).applyMatrix4(Lt)),Array.isArray(At)){let Et=Mt.groups;for(let Ht=0,Xt=Et.length;Ht<Xt;Ht++){let St=Et[Ht],Ot=At[St.materialIndex];Ot&&Ot.visible&&g.push(R,Mt,Ot,J,qt.z,St)}}else At.visible&&g.push(R,Mt,At,J,qt.z,null)}}let ft=R.children;for(let Mt=0,At=ft.length;Mt<At;Mt++)Qi(ft[Mt],H,J,K)}function Xs(R,H,J,K){let W=R.opaque,ft=R.transmissive,Mt=R.transparent;p.setupLightsView(J),at===!0&&rt.setGlobalState(y.clippingPlanes,J),K&&Dt.viewport(T.copy(K)),W.length>0&&ji(W,H,J),ft.length>0&&ji(ft,H,J),Mt.length>0&&ji(Mt,H,J),Dt.buffers.depth.setTest(!0),Dt.buffers.depth.setMask(!0),Dt.buffers.color.setMask(!0),Dt.setPolygonOffset(!1)}function Wr(R,H,J,K){if((J.isScene===!0?J.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[K.id]===void 0&&(p.state.transmissionRenderTarget[K.id]=new Ln(1,1,{generateMipmaps:!0,type:te.has("EXT_color_buffer_half_float")||te.has("EXT_color_buffer_float")?po:In,minFilter:gi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:de.workingColorSpace}));let ft=p.state.transmissionRenderTarget[K.id],Mt=K.viewport||T;ft.setSize(Mt.z,Mt.w);let At=y.getRenderTarget();y.setRenderTarget(ft),y.getClearColor(U),F=y.getClearAlpha(),F<1&&y.setClearColor(16777215,.5),y.clear(),ht&&_t.render(J);let Et=y.toneMapping;y.toneMapping=xi;let Ht=K.viewport;if(K.viewport!==void 0&&(K.viewport=void 0),p.setupLightsView(K),at===!0&&rt.setGlobalState(y.clippingPlanes,K),ji(R,J,K),L.updateMultisampleRenderTarget(ft),L.updateRenderTargetMipmap(ft),te.has("WEBGL_multisampled_render_to_texture")===!1){let Xt=!1;for(let St=0,Ot=H.length;St<Ot;St++){let Te=H[St],Ae=Te.object,rn=Te.geometry,he=Te.material,Pt=Te.group;if(he.side===Hn&&Ae.layers.test(K.layers)){let Qn=he.side;he.side=Sn,he.needsUpdate=!0,qr(Ae,J,K,rn,he,Pt),he.side=Qn,he.needsUpdate=!0,Xt=!0}}Xt===!0&&(L.updateMultisampleRenderTarget(ft),L.updateRenderTargetMipmap(ft))}y.setRenderTarget(At),y.setClearColor(U,F),Ht!==void 0&&(K.viewport=Ht),y.toneMapping=Et}function ji(R,H,J){let K=H.isScene===!0?H.overrideMaterial:null;for(let W=0,ft=R.length;W<ft;W++){let Mt=R[W],At=Mt.object,Et=Mt.geometry,Ht=K===null?Mt.material:K,Xt=Mt.group;At.layers.test(J.layers)&&qr(At,H,J,Et,Ht,Xt)}}function qr(R,H,J,K,W,ft){R.onBeforeRender(y,H,J,K,W,ft),R.modelViewMatrix.multiplyMatrices(J.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),W.onBeforeRender(y,H,J,K,R,ft),W.transparent===!0&&W.side===Hn&&W.forceSinglePass===!1?(W.side=Sn,W.needsUpdate=!0,y.renderBufferDirect(J,H,K,W,R,ft),W.side=cs,W.needsUpdate=!0,y.renderBufferDirect(J,H,K,W,R,ft),W.side=Hn):y.renderBufferDirect(J,H,K,W,R,ft),R.onAfterRender(y,H,J,K,W,ft)}function Ys(R,H,J){H.isScene!==!0&&(H=ye);let K=Ft.get(R),W=p.state.lights,ft=p.state.shadowsArray,Mt=W.state.version,At=tt.getParameters(R,W.state,ft,H,J),Et=tt.getProgramCacheKey(At),Ht=K.programs;K.environment=R.isMeshStandardMaterial?H.environment:null,K.fog=H.fog,K.envMap=(R.isMeshStandardMaterial?Y:E).get(R.envMap||K.environment),K.envMapRotation=K.environment!==null&&R.envMap===null?H.environmentRotation:R.envMapRotation,Ht===void 0&&(R.addEventListener("dispose",Nt),Ht=new Map,K.programs=Ht);let Xt=Ht.get(Et);if(Xt!==void 0){if(K.currentProgram===Xt&&K.lightsStateVersion===Mt)return Ze(R,At),Xt}else At.uniforms=tt.getUniforms(R),R.onBeforeCompile(At,y),Xt=tt.acquireProgram(At,Et),Ht.set(Et,Xt),K.uniforms=At.uniforms;let St=K.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(St.clippingPlanes=rt.uniform),Ze(R,At),K.needsLights=Ri(R),K.lightsStateVersion=Mt,K.needsLights&&(St.ambientLightColor.value=W.state.ambient,St.lightProbe.value=W.state.probe,St.directionalLights.value=W.state.directional,St.directionalLightShadows.value=W.state.directionalShadow,St.spotLights.value=W.state.spot,St.spotLightShadows.value=W.state.spotShadow,St.rectAreaLights.value=W.state.rectArea,St.ltc_1.value=W.state.rectAreaLTC1,St.ltc_2.value=W.state.rectAreaLTC2,St.pointLights.value=W.state.point,St.pointLightShadows.value=W.state.pointShadow,St.hemisphereLights.value=W.state.hemi,St.directionalShadowMap.value=W.state.directionalShadowMap,St.directionalShadowMatrix.value=W.state.directionalShadowMatrix,St.spotShadowMap.value=W.state.spotShadowMap,St.spotLightMatrix.value=W.state.spotLightMatrix,St.spotLightMap.value=W.state.spotLightMap,St.pointShadowMap.value=W.state.pointShadowMap,St.pointShadowMatrix.value=W.state.pointShadowMatrix),K.currentProgram=Xt,K.uniformsList=null,Xt}function Ue(R){if(R.uniformsList===null){let H=R.currentProgram.getUniforms();R.uniformsList=dr.seqWithValue(H.seq,R.uniforms)}return R.uniformsList}function Ze(R,H){let J=Ft.get(R);J.outputColorSpace=H.outputColorSpace,J.batching=H.batching,J.batchingColor=H.batchingColor,J.instancing=H.instancing,J.instancingColor=H.instancingColor,J.instancingMorph=H.instancingMorph,J.skinning=H.skinning,J.morphTargets=H.morphTargets,J.morphNormals=H.morphNormals,J.morphColors=H.morphColors,J.morphTargetsCount=H.morphTargetsCount,J.numClippingPlanes=H.numClippingPlanes,J.numIntersection=H.numClipIntersection,J.vertexAlphas=H.vertexAlphas,J.vertexTangents=H.vertexTangents,J.toneMapping=H.toneMapping}function di(R,H,J,K,W){H.isScene!==!0&&(H=ye),L.resetTextureUnits();let ft=H.fog,Mt=K.isMeshStandardMaterial?H.environment:null,At=I===null?y.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:us,Et=(K.isMeshStandardMaterial?Y:E).get(K.envMap||Mt),Ht=K.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,Xt=!!J.attributes.tangent&&(!!K.normalMap||K.anisotropy>0),St=!!J.morphAttributes.position,Ot=!!J.morphAttributes.normal,Te=!!J.morphAttributes.color,Ae=xi;K.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&(Ae=y.toneMapping);let rn=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,he=rn!==void 0?rn.length:0,Pt=Ft.get(K),Qn=p.state.lights;if(at===!0&&(st===!0||R!==_)){let Mn=R===_&&K.id===M;rt.setState(K,R,Mn)}let ae=!1;K.version===Pt.__version?(Pt.needsLights&&Pt.lightsStateVersion!==Qn.state.version||Pt.outputColorSpace!==At||W.isBatchedMesh&&Pt.batching===!1||!W.isBatchedMesh&&Pt.batching===!0||W.isBatchedMesh&&Pt.batchingColor===!0&&W.colorTexture===null||W.isBatchedMesh&&Pt.batchingColor===!1&&W.colorTexture!==null||W.isInstancedMesh&&Pt.instancing===!1||!W.isInstancedMesh&&Pt.instancing===!0||W.isSkinnedMesh&&Pt.skinning===!1||!W.isSkinnedMesh&&Pt.skinning===!0||W.isInstancedMesh&&Pt.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&Pt.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&Pt.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&Pt.instancingMorph===!1&&W.morphTexture!==null||Pt.envMap!==Et||K.fog===!0&&Pt.fog!==ft||Pt.numClippingPlanes!==void 0&&(Pt.numClippingPlanes!==rt.numPlanes||Pt.numIntersection!==rt.numIntersection)||Pt.vertexAlphas!==Ht||Pt.vertexTangents!==Xt||Pt.morphTargets!==St||Pt.morphNormals!==Ot||Pt.morphColors!==Te||Pt.toneMapping!==Ae||Pt.morphTargetsCount!==he)&&(ae=!0):(ae=!0,Pt.__version=K.version);let on=Pt.currentProgram;ae===!0&&(on=Ys(K,H,W));let jn=!1,Ne=!1,kn=!1,me=on.getUniforms(),fn=Pt.uniforms;if(Dt.useProgram(on.program)&&(jn=!0,Ne=!0,kn=!0),K.id!==M&&(M=K.id,Ne=!0),jn||_!==R){Dt.buffers.depth.getReversed()?(ct.copy(R.projectionMatrix),Vm(ct),Gm(ct),me.setValue(G,"projectionMatrix",ct)):me.setValue(G,"projectionMatrix",R.projectionMatrix),me.setValue(G,"viewMatrix",R.matrixWorldInverse);let wn=me.map.cameraPosition;wn!==void 0&&wn.setValue(G,Ct.setFromMatrixPosition(R.matrixWorld)),re.logarithmicDepthBuffer&&me.setValue(G,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(K.isMeshPhongMaterial||K.isMeshToonMaterial||K.isMeshLambertMaterial||K.isMeshBasicMaterial||K.isMeshStandardMaterial||K.isShaderMaterial)&&me.setValue(G,"isOrthographic",R.isOrthographicCamera===!0),_!==R&&(_=R,Ne=!0,kn=!0)}if(W.isSkinnedMesh){me.setOptional(G,W,"bindMatrix"),me.setOptional(G,W,"bindMatrixInverse");let Mn=W.skeleton;Mn&&(Mn.boneTexture===null&&Mn.computeBoneTexture(),me.setValue(G,"boneTexture",Mn.boneTexture,L))}W.isBatchedMesh&&(me.setOptional(G,W,"batchingTexture"),me.setValue(G,"batchingTexture",W._matricesTexture,L),me.setOptional(G,W,"batchingIdTexture"),me.setValue(G,"batchingIdTexture",W._indirectTexture,L),me.setOptional(G,W,"batchingColorTexture"),W._colorsTexture!==null&&me.setValue(G,"batchingColorTexture",W._colorsTexture,L));let ti=J.morphAttributes;if((ti.position!==void 0||ti.normal!==void 0||ti.color!==void 0)&&Ut.update(W,J,on),(Ne||Pt.receiveShadow!==W.receiveShadow)&&(Pt.receiveShadow=W.receiveShadow,me.setValue(G,"receiveShadow",W.receiveShadow)),K.isMeshGouraudMaterial&&K.envMap!==null&&(fn.envMap.value=Et,fn.flipEnvMap.value=Et.isCubeTexture&&Et.isRenderTargetTexture===!1?-1:1),K.isMeshStandardMaterial&&K.envMap===null&&H.environment!==null&&(fn.envMapIntensity.value=H.environmentIntensity),Ne&&(me.setValue(G,"toneMappingExposure",y.toneMappingExposure),Pt.needsLights&&Io(fn,kn),ft&&K.fog===!0&&nt.refreshFogUniforms(fn,ft),nt.refreshMaterialUniforms(fn,K,q,Z,p.state.transmissionRenderTarget[R.id]),dr.upload(G,Ue(Pt),fn,L)),K.isShaderMaterial&&K.uniformsNeedUpdate===!0&&(dr.upload(G,Ue(Pt),fn,L),K.uniformsNeedUpdate=!1),K.isSpriteMaterial&&me.setValue(G,"center",W.center),me.setValue(G,"modelViewMatrix",W.modelViewMatrix),me.setValue(G,"normalMatrix",W.normalMatrix),me.setValue(G,"modelMatrix",W.matrixWorld),K.isShaderMaterial||K.isRawShaderMaterial){let Mn=K.uniformsGroups;for(let wn=0,Rn=Mn.length;wn<Rn;wn++){let Lo=Mn[wn];V.update(Lo,on),V.bind(Lo,on)}}return on}function Io(R,H){R.ambientLightColor.needsUpdate=H,R.lightProbe.needsUpdate=H,R.directionalLights.needsUpdate=H,R.directionalLightShadows.needsUpdate=H,R.pointLights.needsUpdate=H,R.pointLightShadows.needsUpdate=H,R.spotLights.needsUpdate=H,R.spotLightShadows.needsUpdate=H,R.rectAreaLights.needsUpdate=H,R.hemisphereLights.needsUpdate=H}function Ri(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(R,H,J){Ft.get(R.texture).__webglTexture=H,Ft.get(R.depthTexture).__webglTexture=J;let K=Ft.get(R);K.__hasExternalTextures=!0,K.__autoAllocateDepthBuffer=J===void 0,K.__autoAllocateDepthBuffer||te.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),K.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(R,H){let J=Ft.get(R);J.__webglFramebuffer=H,J.__useDefaultFramebuffer=H===void 0},this.setRenderTarget=function(R,H=0,J=0){I=R,w=H,A=J;let K=!0,W=null,ft=!1,Mt=!1;if(R){let Et=Ft.get(R);if(Et.__useDefaultFramebuffer!==void 0)Dt.bindFramebuffer(G.FRAMEBUFFER,null),K=!1;else if(Et.__webglFramebuffer===void 0)L.setupRenderTarget(R);else if(Et.__hasExternalTextures)L.rebindTextures(R,Ft.get(R.texture).__webglTexture,Ft.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let St=R.depthTexture;if(Et.__boundDepthTexture!==St){if(St!==null&&Ft.has(St)&&(R.width!==St.image.width||R.height!==St.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");L.setupDepthRenderbuffer(R)}}let Ht=R.texture;(Ht.isData3DTexture||Ht.isDataArrayTexture||Ht.isCompressedArrayTexture)&&(Mt=!0);let Xt=Ft.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(Xt[H])?W=Xt[H][J]:W=Xt[H],ft=!0):R.samples>0&&L.useMultisampledRTT(R)===!1?W=Ft.get(R).__webglMultisampledFramebuffer:Array.isArray(Xt)?W=Xt[J]:W=Xt,T.copy(R.viewport),D.copy(R.scissor),P=R.scissorTest}else T.copy(wt).multiplyScalar(q).floor(),D.copy(It).multiplyScalar(q).floor(),P=Wt;if(Dt.bindFramebuffer(G.FRAMEBUFFER,W)&&K&&Dt.drawBuffers(R,W),Dt.viewport(T),Dt.scissor(D),Dt.setScissorTest(P),ft){let Et=Ft.get(R.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_CUBE_MAP_POSITIVE_X+H,Et.__webglTexture,J)}else if(Mt){let Et=Ft.get(R.texture),Ht=H||0;G.framebufferTextureLayer(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,Et.__webglTexture,J||0,Ht)}M=-1},this.readRenderTargetPixels=function(R,H,J,K,W,ft,Mt){if(!(R&&R.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let At=Ft.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Mt!==void 0&&(At=At[Mt]),At){Dt.bindFramebuffer(G.FRAMEBUFFER,At);try{let Et=R.texture,Ht=Et.format,Xt=Et.type;if(!re.textureFormatReadable(Ht)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!re.textureTypeReadable(Xt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}H>=0&&H<=R.width-K&&J>=0&&J<=R.height-W&&G.readPixels(H,J,K,W,Bt.convert(Ht),Bt.convert(Xt),ft)}finally{let Et=I!==null?Ft.get(I).__webglFramebuffer:null;Dt.bindFramebuffer(G.FRAMEBUFFER,Et)}}},this.readRenderTargetPixelsAsync=async function(R,H,J,K,W,ft,Mt){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let At=Ft.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Mt!==void 0&&(At=At[Mt]),At){let Et=R.texture,Ht=Et.format,Xt=Et.type;if(!re.textureFormatReadable(Ht))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!re.textureTypeReadable(Xt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(H>=0&&H<=R.width-K&&J>=0&&J<=R.height-W){Dt.bindFramebuffer(G.FRAMEBUFFER,At);let St=G.createBuffer();G.bindBuffer(G.PIXEL_PACK_BUFFER,St),G.bufferData(G.PIXEL_PACK_BUFFER,ft.byteLength,G.STREAM_READ),G.readPixels(H,J,K,W,Bt.convert(Ht),Bt.convert(Xt),0);let Ot=I!==null?Ft.get(I).__webglFramebuffer:null;Dt.bindFramebuffer(G.FRAMEBUFFER,Ot);let Te=G.fenceSync(G.SYNC_GPU_COMMANDS_COMPLETE,0);return G.flush(),await km(G,Te,4),G.bindBuffer(G.PIXEL_PACK_BUFFER,St),G.getBufferSubData(G.PIXEL_PACK_BUFFER,0,ft),G.deleteBuffer(St),G.deleteSync(Te),ft}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(R,H=null,J=0){R.isTexture!==!0&&(Qr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),H=arguments[0]||null,R=arguments[1]);let K=Math.pow(2,-J),W=Math.floor(R.image.width*K),ft=Math.floor(R.image.height*K),Mt=H!==null?H.x:0,At=H!==null?H.y:0;L.setTexture2D(R,0),G.copyTexSubImage2D(G.TEXTURE_2D,J,0,0,Mt,At,W,ft),Dt.unbindTexture()},this.copyTextureToTexture=function(R,H,J=null,K=null,W=0){R.isTexture!==!0&&(Qr("WebGLRenderer: copyTextureToTexture function signature has changed."),K=arguments[0]||null,R=arguments[1],H=arguments[2],W=arguments[3]||0,J=null);let ft,Mt,At,Et,Ht,Xt,St,Ot,Te,Ae=R.isCompressedTexture?R.mipmaps[W]:R.image;J!==null?(ft=J.max.x-J.min.x,Mt=J.max.y-J.min.y,At=J.isBox3?J.max.z-J.min.z:1,Et=J.min.x,Ht=J.min.y,Xt=J.isBox3?J.min.z:0):(ft=Ae.width,Mt=Ae.height,At=Ae.depth||1,Et=0,Ht=0,Xt=0),K!==null?(St=K.x,Ot=K.y,Te=K.z):(St=0,Ot=0,Te=0);let rn=Bt.convert(H.format),he=Bt.convert(H.type),Pt;H.isData3DTexture?(L.setTexture3D(H,0),Pt=G.TEXTURE_3D):H.isDataArrayTexture||H.isCompressedArrayTexture?(L.setTexture2DArray(H,0),Pt=G.TEXTURE_2D_ARRAY):(L.setTexture2D(H,0),Pt=G.TEXTURE_2D),G.pixelStorei(G.UNPACK_FLIP_Y_WEBGL,H.flipY),G.pixelStorei(G.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),G.pixelStorei(G.UNPACK_ALIGNMENT,H.unpackAlignment);let Qn=G.getParameter(G.UNPACK_ROW_LENGTH),ae=G.getParameter(G.UNPACK_IMAGE_HEIGHT),on=G.getParameter(G.UNPACK_SKIP_PIXELS),jn=G.getParameter(G.UNPACK_SKIP_ROWS),Ne=G.getParameter(G.UNPACK_SKIP_IMAGES);G.pixelStorei(G.UNPACK_ROW_LENGTH,Ae.width),G.pixelStorei(G.UNPACK_IMAGE_HEIGHT,Ae.height),G.pixelStorei(G.UNPACK_SKIP_PIXELS,Et),G.pixelStorei(G.UNPACK_SKIP_ROWS,Ht),G.pixelStorei(G.UNPACK_SKIP_IMAGES,Xt);let kn=R.isDataArrayTexture||R.isData3DTexture,me=H.isDataArrayTexture||H.isData3DTexture;if(R.isRenderTargetTexture||R.isDepthTexture){let fn=Ft.get(R),ti=Ft.get(H),Mn=Ft.get(fn.__renderTarget),wn=Ft.get(ti.__renderTarget);Dt.bindFramebuffer(G.READ_FRAMEBUFFER,Mn.__webglFramebuffer),Dt.bindFramebuffer(G.DRAW_FRAMEBUFFER,wn.__webglFramebuffer);for(let Rn=0;Rn<At;Rn++)kn&&G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Ft.get(R).__webglTexture,W,Xt+Rn),R.isDepthTexture?(me&&G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Ft.get(H).__webglTexture,W,Te+Rn),G.blitFramebuffer(Et,Ht,ft,Mt,St,Ot,ft,Mt,G.DEPTH_BUFFER_BIT,G.NEAREST)):me?G.copyTexSubImage3D(Pt,W,St,Ot,Te+Rn,Et,Ht,ft,Mt):G.copyTexSubImage2D(Pt,W,St,Ot,Te+Rn,Et,Ht,ft,Mt);Dt.bindFramebuffer(G.READ_FRAMEBUFFER,null),Dt.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else me?R.isDataTexture||R.isData3DTexture?G.texSubImage3D(Pt,W,St,Ot,Te,ft,Mt,At,rn,he,Ae.data):H.isCompressedArrayTexture?G.compressedTexSubImage3D(Pt,W,St,Ot,Te,ft,Mt,At,rn,Ae.data):G.texSubImage3D(Pt,W,St,Ot,Te,ft,Mt,At,rn,he,Ae):R.isDataTexture?G.texSubImage2D(G.TEXTURE_2D,W,St,Ot,ft,Mt,rn,he,Ae.data):R.isCompressedTexture?G.compressedTexSubImage2D(G.TEXTURE_2D,W,St,Ot,Ae.width,Ae.height,rn,Ae.data):G.texSubImage2D(G.TEXTURE_2D,W,St,Ot,ft,Mt,rn,he,Ae);G.pixelStorei(G.UNPACK_ROW_LENGTH,Qn),G.pixelStorei(G.UNPACK_IMAGE_HEIGHT,ae),G.pixelStorei(G.UNPACK_SKIP_PIXELS,on),G.pixelStorei(G.UNPACK_SKIP_ROWS,jn),G.pixelStorei(G.UNPACK_SKIP_IMAGES,Ne),W===0&&H.generateMipmaps&&G.generateMipmap(Pt),Dt.unbindTexture()},this.copyTextureToTexture3D=function(R,H,J=null,K=null,W=0){return R.isTexture!==!0&&(Qr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),J=arguments[0]||null,K=arguments[1]||null,R=arguments[2],H=arguments[3],W=arguments[4]||0),Qr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(R,H,J,K,W)},this.initRenderTarget=function(R){Ft.get(R).__webglFramebuffer===void 0&&L.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?L.setTextureCube(R,0):R.isData3DTexture?L.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?L.setTexture2DArray(R,0):L.setTexture2D(R,0),Dt.unbindTexture()},this.resetState=function(){w=0,A=0,I=null,Dt.reset(),le.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return zi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=de._getDrawingBufferColorSpace(t),e.unpackColorSpace=de._getUnpackColorSpace()}};var Mr=class extends Wn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Tn,this.environmentIntensity=1,this.environmentRotation=new Tn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},ci=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Wl,this.updateRanges=[],this.version=0,this.uuid=as()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=as()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=as()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},dn=new z,qn=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)dn.fromBufferAttribute(this,e),dn.applyMatrix4(t),this.setXYZ(e,dn.x,dn.y,dn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)dn.fromBufferAttribute(this,e),dn.applyNormalMatrix(t),this.setXYZ(e,dn.x,dn.y,dn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)dn.fromBufferAttribute(this,e),dn.transformDirection(t),this.setXYZ(e,dn.x,dn.y,dn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=mi(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Re(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=Re(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=Re(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=Re(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=Re(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=mi(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=mi(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=mi(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=mi(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=Re(e,this.array),n=Re(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=Re(e,this.array),n=Re(n,this.array),s=Re(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=Re(e,this.array),n=Re(n,this.array),s=Re(s,this.array),r=Re(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Kt(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};var ah=class extends gn{constructor(t=null,e=1,n=1,s,r,a,o,c,h=un,f=un,l,u){super(null,a,o,c,h,f,s,r,l,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Aa=class extends Kt{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},cr=new se,If=new se,ea=[],Lf=new oi,zx=new se,Jr=new Pe,Kr=new yi,Ea=class extends Pe{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Aa(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,zx)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new oi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,cr),Lf.copy(t.boundingBox).applyMatrix4(cr),this.boundingBox.union(Lf)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new yi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,cr),Kr.copy(t.boundingSphere).applyMatrix4(cr),this.boundingSphere.union(Kr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Jr.geometry=this.geometry,Jr.material=this.material,Jr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Kr.copy(this.boundingSphere),Kr.applyMatrix4(n),t.ray.intersectsSphere(Kr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,cr),If.multiplyMatrices(n,cr),Jr.matrixWorld=If,Jr.raycast(t,ea);for(let a=0,o=ea.length;a<o;a++){let c=ea[a];c.instanceId=r,c.object=this,e.push(c)}ea.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Aa(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new ah(new Float32Array(s*this.count),s,this.count,Dh,vi));let r=this.morphTexture.source.data.data,a=0;for(let h=0;h<n.length;h++)a+=n[h];let o=this.geometry.morphTargetsRelative?1:1-a,c=s*t;r[c]=o,r.set(n,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var ch=class extends Ds{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new ve(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Df=new se,lh=new va,na=new yi,ia=new z,ho=class extends Wn{constructor(t=new ce,e=new ch){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),na.copy(n.boundingSphere),na.applyMatrix4(s),na.radius+=r,t.ray.intersectsSphere(na)===!1)return;Df.copy(s).invert(),lh.copy(t.ray).applyMatrix4(Df);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,h=n.index,l=n.attributes.position;if(h!==null){let u=Math.max(0,a.start),d=Math.min(h.count,a.start+a.count);for(let m=u,x=d;m<x;m++){let g=h.getX(m);ia.fromBufferAttribute(l,g),Uf(ia,g,c,s,t,e,this)}}else{let u=Math.max(0,a.start),d=Math.min(l.count,a.start+a.count);for(let m=u,x=d;m<x;m++)ia.fromBufferAttribute(l,m),Uf(ia,m,c,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Uf(i,t,e,n,s,r,a){let o=lh.distanceSqToPoint(i);if(o<e){let c=new z;lh.closestPointToPoint(i,c),c.applyMatrix4(n);let h=s.ray.origin.distanceTo(c);if(h<s.near||h>s.far)return;r.push({distance:h,distanceToRay:Math.sqrt(o),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var Xn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,c=r-1,h;for(;o<=c;)if(s=Math.floor(o+(c-o)/2),h=n[s]-a,h<0)o=s+1;else if(h>0)c=s-1;else{c=s;break}if(s=c,n[s]===a)return s/(r-1);let f=n[s],u=n[s+1]-f,d=(a-f)/u;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),c=e||(a.isVector2?new Tt:new z);return c.copy(o).sub(a).normalize(),c}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){let n=new z,s=[],r=[],a=[],o=new z,c=new se;for(let d=0;d<=t;d++){let m=d/t;s[d]=this.getTangentAt(m,new z)}r[0]=new z,a[0]=new z;let h=Number.MAX_VALUE,f=Math.abs(s[0].x),l=Math.abs(s[0].y),u=Math.abs(s[0].z);f<=h&&(h=f,n.set(1,0,0)),l<=h&&(h=l,n.set(0,1,0)),u<=h&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(s[d-1],s[d]),o.length()>Number.EPSILON){o.normalize();let m=Math.acos(tn(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(o,m))}a[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(tn(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(d=-d);for(let m=1;m<=t;m++)r[m].applyMatrix4(c.makeRotationAxis(s[m],d*m)),a[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},uo=class extends Xn{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(t,e=new Tt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(o),h=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let f=Math.cos(this.aRotation),l=Math.sin(this.aRotation),u=c-this.aX,d=h-this.aY;c=u*f-d*l+this.aX,h=u*l+d*f+this.aY}return n.set(c,h)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},hh=class extends uo{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Oh(){let i=0,t=0,e=0,n=0;function s(r,a,o,c){i=r,t=o,e=-3*r+3*a-2*o-c,n=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,h){s(a,o,h*(o-r),h*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,h,f,l){let u=(a-r)/h-(o-r)/(h+f)+(o-a)/f,d=(o-a)/f-(c-a)/(f+l)+(c-o)/l;u*=f,d*=f,s(a,o,u,d)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}var sa=new z,sl=new Oh,rl=new Oh,ol=new Oh,uh=class extends Xn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new z){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let h,f;this.closed||o>0?h=s[(o-1)%r]:(sa.subVectors(s[0],s[1]).add(s[0]),h=sa);let l=s[o%r],u=s[(o+1)%r];if(this.closed||o+2<r?f=s[(o+2)%r]:(sa.subVectors(s[r-1],s[r-2]).add(s[r-1]),f=sa),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,m=Math.pow(h.distanceToSquared(l),d),x=Math.pow(l.distanceToSquared(u),d),g=Math.pow(u.distanceToSquared(f),d);x<1e-4&&(x=1),m<1e-4&&(m=x),g<1e-4&&(g=x),sl.initNonuniformCatmullRom(h.x,l.x,u.x,f.x,m,x,g),rl.initNonuniformCatmullRom(h.y,l.y,u.y,f.y,m,x,g),ol.initNonuniformCatmullRom(h.z,l.z,u.z,f.z,m,x,g)}else this.curveType==="catmullrom"&&(sl.initCatmullRom(h.x,l.x,u.x,f.x,this.tension),rl.initCatmullRom(h.y,l.y,u.y,f.y,this.tension),ol.initCatmullRom(h.z,l.z,u.z,f.z,this.tension));return n.set(sl.calc(c),rl.calc(c),ol.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new z().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Nf(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,o=i*i,c=i*o;return(2*e-2*n+r+a)*c+(-3*e+3*n-2*r-a)*o+r*i+e}function Fx(i,t){let e=1-i;return e*e*t}function Ox(i,t){return 2*(1-i)*i*t}function Bx(i,t){return i*i*t}function eo(i,t,e,n){return Fx(i,t)+Ox(i,e)+Bx(i,n)}function kx(i,t){let e=1-i;return e*e*e*t}function Vx(i,t){let e=1-i;return 3*e*e*i*t}function Gx(i,t){return 3*(1-i)*i*i*t}function Hx(i,t){return i*i*i*t}function no(i,t,e,n,s){return kx(i,t)+Vx(i,e)+Gx(i,n)+Hx(i,s)}var Ra=class extends Xn{constructor(t=new Tt,e=new Tt,n=new Tt,s=new Tt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new Tt){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(no(t,s.x,r.x,a.x,o.x),no(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},fh=class extends Xn{constructor(t=new z,e=new z,n=new z,s=new z){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new z){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(no(t,s.x,r.x,a.x,o.x),no(t,s.y,r.y,a.y,o.y),no(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ca=class extends Xn{constructor(t=new Tt,e=new Tt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Tt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Tt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},dh=class extends Xn{constructor(t=new z,e=new z){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new z){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new z){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Pa=class extends Xn{constructor(t=new Tt,e=new Tt,n=new Tt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Tt){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(eo(t,s.x,r.x,a.x),eo(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ph=class extends Xn{constructor(t=new z,e=new z,n=new z){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new z){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(eo(t,s.x,r.x,a.x),eo(t,s.y,r.y,a.y),eo(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ia=class extends Xn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Tt){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,c=s[a===0?a:a-1],h=s[a],f=s[a>s.length-2?s.length-1:a+1],l=s[a>s.length-3?s.length-1:a+2];return n.set(Nf(o,c.x,h.x,f.x,l.x),Nf(o,c.y,h.y,f.y,l.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new Tt().fromArray(s))}return this}},zf=Object.freeze({__proto__:null,ArcCurve:hh,CatmullRomCurve3:uh,CubicBezierCurve:Ra,CubicBezierCurve3:fh,EllipseCurve:uo,LineCurve:Ca,LineCurve3:dh,QuadraticBezierCurve:Pa,QuadraticBezierCurve3:ph,SplineCurve:Ia}),mh=class extends Xn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new zf[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],c=o.getLength(),h=c===0?0:1-a/c;return o.getPointAt(h,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,c=a.getPoints(o);for(let h=0;h<c.length;h++){let f=c[h];n&&n.equals(f)||(e.push(f),n=f)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new zf[s.type]().fromJSON(s))}return this}},fo=class extends mh{constructor(t){super(),this.type="Path",this.currentPoint=new Tt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Ca(this.currentPoint.clone(),new Tt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new Pa(this.currentPoint.clone(),new Tt(t,e),new Tt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){let o=new Ra(this.currentPoint.clone(),new Tt(t,e),new Tt(n,s),new Tt(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Ia(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){let o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+o,e+c,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,c){let h=this.currentPoint.x,f=this.currentPoint.y;return this.absellipse(t+h,e+f,n,s,r,a,o,c),this}absellipse(t,e,n,s,r,a,o,c){let h=new uo(t,e,n,s,r,a,o,c);if(this.curves.length>0){let l=h.getPoint(0);l.equals(this.currentPoint)||this.lineTo(l.x,l.y)}this.curves.push(h);let f=h.getPoint(1);return this.currentPoint.copy(f),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},wr=class i extends ce{constructor(t=[new Tt(0,-.5),new Tt(.5,0),new Tt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=tn(s,0,Math.PI*2);let r=[],a=[],o=[],c=[],h=[],f=1/e,l=new z,u=new Tt,d=new z,m=new z,x=new z,g=0,p=0;for(let S=0;S<=t.length-1;S++)switch(S){case 0:g=t[S+1].x-t[S].x,p=t[S+1].y-t[S].y,d.x=p*1,d.y=-g,d.z=p*0,x.copy(d),d.normalize(),c.push(d.x,d.y,d.z);break;case t.length-1:c.push(x.x,x.y,x.z);break;default:g=t[S+1].x-t[S].x,p=t[S+1].y-t[S].y,d.x=p*1,d.y=-g,d.z=p*0,m.copy(d),d.x+=x.x,d.y+=x.y,d.z+=x.z,d.normalize(),c.push(d.x,d.y,d.z),x.copy(m)}for(let S=0;S<=e;S++){let b=n+S*f*s,y=Math.sin(b),C=Math.cos(b);for(let w=0;w<=t.length-1;w++){l.x=t[w].x*y,l.y=t[w].y,l.z=t[w].x*C,a.push(l.x,l.y,l.z),u.x=S/e,u.y=w/(t.length-1),o.push(u.x,u.y);let A=c[3*w+0]*y,I=c[3*w+1],M=c[3*w+0]*C;h.push(A,I,M)}}for(let S=0;S<e;S++)for(let b=0;b<t.length-1;b++){let y=b+S*t.length,C=y,w=y+t.length,A=y+t.length+1,I=y+1;r.push(C,w,I),r.push(A,I,w)}this.setIndex(r),this.setAttribute("position",new oe(a,3)),this.setAttribute("uv",new oe(o,2)),this.setAttribute("normal",new oe(h,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}},La=class i extends wr{constructor(t=1,e=1,n=4,s=8){let r=new fo;r.absarc(0,-e/2,t,Math.PI*1.5,0),r.absarc(0,e/2,t,0,Math.PI*.5),super(r.getPoints(n),s),this.type="CapsuleGeometry",this.parameters={radius:t,length:e,capSegments:n,radialSegments:s}}static fromJSON(t){return new i(t.radius,t.length,t.capSegments,t.radialSegments)}};var _i=class i extends ce{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};let h=this;s=Math.floor(s),r=Math.floor(r);let f=[],l=[],u=[],d=[],m=0,x=[],g=n/2,p=0;S(),a===!1&&(t>0&&b(!0),e>0&&b(!1)),this.setIndex(f),this.setAttribute("position",new oe(l,3)),this.setAttribute("normal",new oe(u,3)),this.setAttribute("uv",new oe(d,2));function S(){let y=new z,C=new z,w=0,A=(e-t)/n;for(let I=0;I<=r;I++){let M=[],_=I/r,T=_*(e-t)+t;for(let D=0;D<=s;D++){let P=D/s,U=P*c+o,F=Math.sin(U),O=Math.cos(U);C.x=T*F,C.y=-_*n+g,C.z=T*O,l.push(C.x,C.y,C.z),y.set(F,A,O).normalize(),u.push(y.x,y.y,y.z),d.push(P,1-_),M.push(m++)}x.push(M)}for(let I=0;I<s;I++)for(let M=0;M<r;M++){let _=x[M][I],T=x[M+1][I],D=x[M+1][I+1],P=x[M][I+1];(t>0||M!==0)&&(f.push(_,T,P),w+=3),(e>0||M!==r-1)&&(f.push(T,D,P),w+=3)}h.addGroup(p,w,0),p+=w}function b(y){let C=m,w=new Tt,A=new z,I=0,M=y===!0?t:e,_=y===!0?1:-1;for(let D=1;D<=s;D++)l.push(0,g*_,0),u.push(0,_,0),d.push(.5,.5),m++;let T=m;for(let D=0;D<=s;D++){let U=D/s*c+o,F=Math.cos(U),O=Math.sin(U);A.x=M*O,A.y=g*_,A.z=M*F,l.push(A.x,A.y,A.z),u.push(0,_,0),w.x=F*.5+.5,w.y=O*.5*_+.5,d.push(w.x,w.y),m++}for(let D=0;D<s;D++){let P=C+D,U=T+D;y===!0?f.push(U,U+1,P):f.push(U+1,U,P),I+=3}h.addGroup(p,I,y===!0?1:2),p+=I}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Da=class i extends _i{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Ns=class i extends ce{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(a+o,Math.PI),h=0,f=[],l=new z,u=new z,d=[],m=[],x=[],g=[];for(let p=0;p<=n;p++){let S=[],b=p/n,y=0;p===0&&a===0?y=.5/e:p===n&&c===Math.PI&&(y=-.5/e);for(let C=0;C<=e;C++){let w=C/e;l.x=-t*Math.cos(s+w*r)*Math.sin(a+b*o),l.y=t*Math.cos(a+b*o),l.z=t*Math.sin(s+w*r)*Math.sin(a+b*o),m.push(l.x,l.y,l.z),u.copy(l).normalize(),x.push(u.x,u.y,u.z),g.push(w+y,1-b),S.push(h++)}f.push(S)}for(let p=0;p<n;p++)for(let S=0;S<e;S++){let b=f[p][S+1],y=f[p][S],C=f[p+1][S],w=f[p+1][S+1];(p!==0||a>0)&&d.push(b,y,w),(p!==n-1||c<Math.PI)&&d.push(y,C,w)}this.setIndex(d),this.setAttribute("position",new oe(m,3)),this.setAttribute("normal",new oe(x,3)),this.setAttribute("uv",new oe(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Ua=class extends ai{static get type(){return"RawShaderMaterial"}constructor(t){super(t),this.isRawShaderMaterial=!0}};function ra(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Wx(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Sr=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},gh=class extends Sr{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:zu,endingEnd:zu}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Fu:r=t,o=2*e-n;break;case Ou:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Fu:a=t,c=2*n-e;break;case Ou:a=1,c=n+s[1]-s[0];break;default:a=t-1,c=e}let h=(n-e)*.5,f=this.valueSize;this._weightPrev=h/(e-o),this._weightNext=h/(c-n),this._offsetPrev=r*f,this._offsetNext=a*f}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,h=c-o,f=this._offsetPrev,l=this._offsetNext,u=this._weightPrev,d=this._weightNext,m=(n-e)/(s-e),x=m*m,g=x*m,p=-u*g+2*u*x-u*m,S=(1+u)*g+(-1.5-2*u)*x+(-.5+u)*m+1,b=(-1-d)*g+(1.5+d)*x+.5*m,y=d*g-d*x;for(let C=0;C!==o;++C)r[C]=p*a[f+C]+S*a[h+C]+b*a[c+C]+y*a[l+C];return r}},vh=class extends Sr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,h=c-o,f=(n-e)/(s-e),l=1-f;for(let u=0;u!==o;++u)r[u]=a[h+u]*l+a[c+u]*f;return r}},xh=class extends Sr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},li=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=ra(e,this.TimeBufferType),this.values=ra(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:ra(t.times,Array),values:ra(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new xh(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new vh(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new gh(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case ua:e=this.InterpolantFactoryMethodDiscrete;break;case Hl:e=this.InterpolantFactoryMethodLinear;break;case Cc:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ua;case this.InterpolantFactoryMethodLinear:return Hl;case this.InterpolantFactoryMethodSmooth:return Cc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,c),t=!1;break}if(a!==null&&a>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,c,a),t=!1;break}a=c}if(s!==void 0&&Wx(s))for(let o=0,c=s.length;o!==c;++o){let h=s[o];if(isNaN(h)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,h),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Cc,r=t.length-1,a=1;for(let o=1;o<r;++o){let c=!1,h=t[o],f=t[o+1];if(h!==f&&(o!==1||h!==t[0]))if(s)c=!0;else{let l=o*n,u=l-n,d=l+n;for(let m=0;m!==n;++m){let x=e[l+m];if(x!==e[u+m]||x!==e[d+m]){c=!0;break}}}if(c){if(o!==a){t[a]=t[o];let l=o*n,u=a*n;for(let d=0;d!==n;++d)e[u+d]=e[l+d]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,c=a*n,h=0;h!==n;++h)e[c+h]=e[o+h];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};li.prototype.TimeBufferType=Float32Array;li.prototype.ValueBufferType=Float32Array;li.prototype.DefaultInterpolation=Hl;var zs=class extends li{constructor(t,e,n){super(t,e,n)}};zs.prototype.ValueTypeName="bool";zs.prototype.ValueBufferType=Array;zs.prototype.DefaultInterpolation=ua;zs.prototype.InterpolantFactoryMethodLinear=void 0;zs.prototype.InterpolantFactoryMethodSmooth=void 0;var yh=class extends li{};yh.prototype.ValueTypeName="color";var _h=class extends li{};_h.prototype.ValueTypeName="number";var bh=class extends Sr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-e)/(s-e),h=t*o;for(let f=h+o;h!==f;h+=4)be.slerpFlat(r,0,a,h-o,a,h,c);return r}},Na=class extends li{InterpolantFactoryMethodLinear(t){return new bh(this.times,this.values,this.getValueSize(),t)}};Na.prototype.ValueTypeName="quaternion";Na.prototype.InterpolantFactoryMethodSmooth=void 0;var Fs=class extends li{constructor(t,e,n){super(t,e,n)}};Fs.prototype.ValueTypeName="string";Fs.prototype.ValueBufferType=Array;Fs.prototype.DefaultInterpolation=ua;Fs.prototype.InterpolantFactoryMethodLinear=void 0;Fs.prototype.InterpolantFactoryMethodSmooth=void 0;var Mh=class extends li{};Mh.prototype.ValueTypeName="vector";var wh=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,c,h=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(f){o++,r===!1&&s.onStart!==void 0&&s.onStart(f,a,o),r=!0},this.itemEnd=function(f){a++,s.onProgress!==void 0&&s.onProgress(f,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(f){s.onError!==void 0&&s.onError(f)},this.resolveURL=function(f){return c?c(f):f},this.setURLModifier=function(f){return c=f,this},this.addHandler=function(f,l){return h.push(f,l),this},this.removeHandler=function(f){let l=h.indexOf(f);return l!==-1&&h.splice(l,2),this},this.getHandler=function(f){for(let l=0,u=h.length;l<u;l+=2){let d=h[l],m=h[l+1];if(d.global&&(d.lastIndex=0),d.test(f))return m}return null}}},qx=new wh,Sh=class{constructor(t){this.manager=t!==void 0?t:qx,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};Sh.DEFAULT_MATERIAL_NAME="__DEFAULT";var Bh="\\[\\]\\.:\\/",Xx=new RegExp("["+Bh+"]","g"),kh="[^"+Bh+"]",Yx="[^"+Bh.replace("\\.","")+"]",Zx=/((?:WC+[\/:])*)/.source.replace("WC",kh),$x=/(WCOD+)?/.source.replace("WCOD",Yx),Jx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",kh),Kx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",kh),Qx=new RegExp("^"+Zx+$x+Jx+Kx+"$"),jx=["material","materials","bones","map"],Th=class{constructor(t,e,n){let s=n||De.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},De=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Xx,"")}static parseTrackName(t){let e=Qx.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);jx.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let c=n(o.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let h=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let f=0;f<t.length;f++)if(t[f].name===h){h=f;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(h!==void 0){if(t[h]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[h]}}let a=t[s];if(a===void 0){let h=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+h+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};De.Composite=Th;De.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};De.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};De.prototype.GetterByBindingType=[De.prototype._getValue_direct,De.prototype._getValue_array,De.prototype._getValue_arrayElement,De.prototype._getValue_toArray];De.prototype.SetterByBindingTypeAndVersioning=[[De.prototype._setValue_direct,De.prototype._setValue_direct_setNeedsUpdate,De.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[De.prototype._setValue_array,De.prototype._setValue_array_setNeedsUpdate,De.prototype._setValue_array_setMatrixWorldNeedsUpdate],[De.prototype._setValue_arrayElement,De.prototype._setValue_arrayElement_setNeedsUpdate,De.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[De.prototype._setValue_fromArray,De.prototype._setValue_fromArray_setNeedsUpdate,De.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var g2=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Ah}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Ah);var bi=`precision highp float; precision highp int; precision highp sampler2DArray; precision highp sampler3D; precision highp sampler2DShadow;
#define PI 3.14159265
float h11(float p){ p=fract(p*.1031); p*=p+33.33; p*=p+p; return fract(p); }
float h21(vec2 p){ vec3 q=fract(vec3(p.xyx)*.1031); q+=dot(q,q.yzx+33.33); return fract((q.x+q.y)*q.z); }
vec2 h22(vec2 p){ vec3 q=fract(vec3(p.xyx)*vec3(.1031,.1030,.0973)); q+=dot(q,q.yzx+33.33); return fract((q.xx+q.yz)*q.zy); }
float vn(vec2 p,float per){ vec2 i=floor(p),f=fract(p),u=f*f*(3.-2.*f); return mix(mix(h21(mod(i,per)),h21(mod(i+vec2(1.,0.),per)),u.x),mix(h21(mod(i+vec2(0.,1.),per)),h21(mod(i+vec2(1.,1.),per)),u.x),u.y); }
float fb(vec2 p,float per,int n){ float a=.5,s=0.; for(int i=0;i<n;i++){ s+=a*vn(p,per); p*=2.; per*=2.; a*=.5; } return s; }
vec2 eq(vec3 d){ return vec2(atan(d.x,-d.z)/(2.*PI)+.5,acos(clamp(d.y,-1.,1.))/PI); }
`,id="in vec3 position; void main(){ gl_Position=vec4(position.xy,0.,1.); }",sd=`vec3 vor(vec2 p,float per){ vec2 i=floor(p),f=fract(p); float d1=9.,d2=9.,id=0.; for(int y=-1;y<=1;y++) for(int x=-1;x<=1;x++){ vec2 g=vec2(x,y),c=mod(i+g,per),r=g+h22(c+7.3)-f; float d=dot(r,r); if(d<d1){ d2=d1; d1=d; id=h21(c+3.1); } else if(d<d2) d2=d; } return vec3(sqrt(d1),sqrt(d2),id); }
vec4 blocks(vec2 p,vec2 s,float cols,float rows,float seed){ float row=floor(p.y/s.y),rr=mod(row,rows),x=p.x/s.x+.5*mod(rr,2.),k=floor(x); vec2 q=vec2(fract(x)*s.x,fract(p.y/s.y)*s.y); float e=min(min(q.x,s.x-q.x),min(q.y,s.y-q.y)); return vec4(e,h21(vec2(rr,mod(k,cols))+seed),q); }
`,rd=[2,1.88,4,3.44,3.1,3,4.08,5.12,4,4,2.4,.68,1.44,40,2,4],ty=["a=.82+.36*fb(p*8.,16.,4); h=vn(p*40.,80.)*.001;","vec4 b=blocks(p,vec2(.235,.0783),8.,24.,2.); float j=smoothstep(.003,.008,b.x); a=mix(1.5,.72+.56*b.y,j)*(.85+.3*vn(p*60.,112.8)); h=j*.006+(b.y-.5)*.002;","a=.86+.28*fb(p*1.5,6.,5); a*=mix(1.,.72,smoothstep(.60,.66,fb(p*2.+3.,8.,5))*.6); h=fb(p*12.,48.,4)*.004;","vec4 b=blocks(p,vec2(.86,.43),4.,8.,5.); float j=smoothstep(.002,.011,b.x); a=mix(.52,.82+.32*b.y,j)*(.8+.4*fb(p*8.,27.52,4)); h=j*.008;","float e=abs(fract(p.y/1.55)-.5)*1.55; float e2=abs(fract(p.x/1.55)-.5)*1.55; float j=smoothstep(.772,.764,max(e,e2)); a=mix(.6,1.,j)*(.82+.36*fb(p*4.,12.4,5)); h=j*.006;","a=.74+.5*fb(vec2(p.x*4.,p.y*2.),12.,5); h=fb(p*20.,60.,3)*.003;","vec4 b=blocks(p,vec2(1.02,.408),4.,10.,7.); float j=smoothstep(0.,.006,b.x); a=mix(.62,.84+.28*b.y,j)*(.78+.44*fb(p*7.,28.56,4)); h=j*.005;","vec4 b=blocks(p,vec2(1.28,.64),4.,8.,9.); float j=smoothstep(.004,.030,b.x); a=mix(.24,.84+.28*b.y,j)*(.78+.44*fb(p*7.,35.84,4)); h=j*.030;","float row=floor(p.y/.5),n=h11(row*3.7+1.)>.5?5.:4.,L=4./n,x=p.x+h11(row*9.1+2.)*L,k=floor(x/L); vec2 q=vec2(x-k*L,p.y-row*.5); float e=min(min(q.x,L-q.x),min(q.y,.5-q.y))-(vn(p*30.,120.)-.5)*.006, id=h21(vec2(row,mod(k,n))+4.),j=smoothstep(0.,.010,e-.002); vec3 g=vor(p*90.,360.); a=.80+.42*g.z; a*=mix(.78,1.12,h11(id*31.))*(.78+.44*fb(p*3.,12.,5)); vec3 v=vor(p*2.75,11.); float gm=smoothstep(.040,.030,v.x)*step(.4,v.z); a=mix(a,.28+.6*step(.86,v.z),gm*.8); a=mix(.16,a*mix(.72,1.,smoothstep(0.,.03,e)),j); h=(j-1.)*.007+(id-.5)*.002+(vn(p*60.,240.)-.5)*.0016+(vn(p*7.,28.)-.5)*.002;","vec3 g=vor(p*70.,280.); float s=1.-smoothstep(.2,.6,g.x); a=.62+1.0*s*g.z*g.z+.3*vn(p*110.,440.); a*=.72+.6*fb(p*2.,8.,5); float ck=smoothstep(.006,.002,abs(fb(p*1.5+2.,6.,5)-.47))*smoothstep(.45,.6,vn(p,4.)); a*=1.-.7*ck; h=s*.004*g.z+(fb(p*8.,32.,4)-.5)*.004;","vec4 b=blocks(p,vec2(.3,.1333),8.,18.,3.); a=.7+.6*b.y; a*=smoothstep(0.,.006,b.x)*.5+.5; h=b.w*.05;","float s=fract(p.y/.085); a=(.62+.38*smoothstep(0.,.35,s)*smoothstep(1.,.75,s))*1.05; h=sin(s*PI)*.012;","a=1.;h=0.;","","float n1=vn(p*26.,52.),n2=vn(p*41.,82.); a=.4+1.5*n1*n2+.5*smoothstep(.62,.72,n1); h=n1*.04;","a=.94+.10*fb(p*2.,8.,5); h=fb(p*2.,8.,4)*.05+fb(p*14.,56.,3)*.006;"],od=i=>bi+sd+`out vec4 o; const float M=${rd[i].toFixed(3)}; `+(i===13?"void main(){ vec2 p=gl_FragCoord.xy/512.; o=vec4(fb(p*8.+3.,8.,6),fb(p*16.+9.,16.,6),fb(p*32.+5.,32.,5),fb(p*8.+40.,8.,6)); }":`
void at(vec2 p,out float a,out float h){ a=1.;h=0.; ${ty[i]} }
void main(){ vec2 p=gl_FragCoord.xy/512.*M; float a,h,a1,hx,hy; at(p,a,h); float e=M/512.; at(p+vec2(e,0.),a1,hx); at(p+vec2(0.,e),a1,hy); o=vec4(clamp(a*.5,0.,1.),clamp(vec2(h-hx,h-hy)/e*.7,-1.,1.)*.5+.5,clamp(h*60.+.5,0.,1.)); }`),ad=bi+`uniform vec3 S; uniform float night,mood; out vec4 o;
vec3 sky(vec3 d){ float y=max(d.y,0.),mu=max(dot(d,S),0.); vec2 q=d.xz/(y+.16); float n=fb(q*.9+vec2(3.7,1.2),4096.,5)+.35*fb(q*3.1+9.,4096.,3),cl=smoothstep(.50,.86,n)*smoothstep(0.,.10,y);
  if(night>.5){ vec3 c=mix(vec3(.060,.041,.030),vec3(.0065,.0085,.0165),pow(clamp(y*1.5,0.,1.),.45)); if(mood>.5) return mix(vec3(.085,.062,.048),vec3(.050,.040,.036),y)*(.8+.4*n); return mix(c,vec3(.034,.027,.025),cl*.75); }
  if(mood>.5) return mix(vec3(.62,.63,.66),vec3(.46,.48,.53),smoothstep(0.,.8,y))*(.82+.34*n)+vec3(.10,.06,.03)*pow(mu,4.);
  vec3 c=mix(vec3(.50,.47,.46),vec3(.085,.135,.25),sqrt(clamp(y*1.35,0.,1.))); c+=vec3(1.,.50,.20)*(.55*pow(mu,5.)+1.6*pow(mu,40.))*exp(-y*2.6); vec3 lit=mix(vec3(.13,.145,.185),vec3(.95,.50,.30),smoothstep(.1,.98,dot(d,S))*exp(-y*1.4))*(1.2-.5*smoothstep(.75,1.1,n)); return mix(c,lit,cl*.88); }
uniform vec2 res; uniform float street;
void main(){ vec2 u=gl_FragCoord.xy/res; float ph=(u.x-.5)*2.*PI,th=u.y*PI; vec3 d=vec3(sin(ph)*sin(th),cos(th),-cos(ph)*sin(th)); vec3 c=sky(vec3(d.x,street>.5?d.y:abs(d.y),d.z));
  if(street>.5){ float wd=1e5; if(d.x>1e-4) wd=9./d.x; if(d.x<-1e-4) wd=37./-d.x; float hy=1.+d.y*wd,hz=d.z*wd,tall=15.5+3.*h11(floor(hz/11.)+2.);
    if(hy<tall&&abs(hz)<230.&&d.y>-.02){ float id=h21(floor(vec2(hz/3.,hy/3.6))); if(night>.5){ c=mix(vec3(.014,.012,.011),vec3(.05,.035,.02),step(.8,id))+vec3(.42,.29,.17)*smoothstep(4.2,2.5,hy)*(.35+.65*id); c=mix(c,vec3(.055,.04,.03),1.-exp(-abs(hz)*.007)); } else { c=mix(vec3(.055,.056,.062),vec3(.10,.102,.112),id); if(d.x<0.&&mood!=1.) c+=vec3(.95,.52,.26)*.55*smoothstep(10.,13.,hy); c=mix(c,vec3(.42,.39,.38),1.-exp(-abs(hz)*.006)); } }
    if(d.y<0.){ vec3 g=night>.5?vec3(.030,.023,.016):vec3(.082,.080,.082); if(mood>.5) g*=3.6; c=mix(c,g,smoothstep(0.,.05,-d.y)); } }
  o=vec4(sqrt(clamp(c,0.,4.)*.25),1.); }`,cd=bi+"uniform sampler2D env; out vec4 o; void main(){ int i=int(gl_FragCoord.x); vec3 n=i==0?vec3(1,0,0):i==1?vec3(-1,0,0):i==2?vec3(0,1,0):i==3?vec3(0,-1,0):i==4?vec3(0,0,1):vec3(0,0,-1); vec3 c=vec3(0.); for(int k=0;k<48;k++){ float y=1.-(float(k)+.5)/24.,r=sqrt(1.-y*y),a=float(k)*2.39996; vec3 d=normalize(n*1.001+vec3(r*cos(a),y,r*sin(a))); vec3 e=textureLod(env,eq(d),3.).rgb; c+=e*e*4.; } o=vec4(sqrt(c/48.*.25),1.); }",Bi=bi+`uniform vec3 cam,S,SUN,amb[6]; uniform float night,snow,fogk,cl; uniform vec4 ru; uniform vec4 key,area; uniform sampler2D shade; uniform sampler2D env; uniform sampler2DShadow near; uniform mat4 mn; uniform sampler3D vol; uniform sampler2DArray tiles;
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
`,ka=`vec4 nz(vec2 p){ return texture(tiles,vec3(p,13.)); } vec3 mossy(vec2 p,float tone){ float a=texture(tiles,vec3(p*.6,14.)).r; return mix(vec3(.035,.044,.013),vec3(.115,.128,.040),clamp(a*1.3-.15,0.,1.))*mix(vec3(1.),vec3(1.25,.92,.7),smoothstep(.55,.7,tone)); }
float more(float p){ return p>1.?(p-1.)*.085:(p-1.)*.40; }
float fires(vec2 q,float side,float k){ float c=q.x/7.,i=floor(c),h=h21(vec2(i+200.,side*17.+3.)),on=smoothstep(0.,.06,k*.46-h); if(on<=0.) return 0.; float y0=3.45*floor(fract(h*97.)*2.4),dy=q.y-y0-1.5,dx=abs(c-i-.5-(fract(h*53.)-.5)*.18)*7.,n=nz(q*.1125+h*2.5).r-.49,m=nz(vec2(q.x*.16,q.y*.044)+h*6.).g-.49,hw=1.35+.26*clamp(dy,0.,4.)+.5*step(y0,.1); return on*smoothstep(hw+.75,hw-.75,dx+n*2.6+m*2.2)*smoothstep(-1.5,-.5,dy+n)*exp(-max(dy-1.2+n*3.,0.)*.21); }
vec2 scorched(vec2 p,float k,float n0){ if(k<.01) return vec2(0.); vec2 c=p/vec2(9.,13.),i=floor(c); float h=h21(i+305.),r=.8+1.7*fract(h*37.),n=n0-.49,d=length((c-i-.5-(h22(i+209.)-.5)*.4)*vec2(9.,10.))/r+n*2.2,on=smoothstep(0.,.05,k*.40-h),t=length(vec2(max(abs(p.x+12.2)-1.2,0.),max(abs(p.y+9.2)-2.4*k,0.)))/2.4+n*2.4+max(1.-k,0.)*2.; return vec2(max(on*smoothstep(1.,.3,d),smoothstep(1.,.15,t)),max(on*smoothstep(.4,.9,d)*smoothstep(1.9,1.1,d),smoothstep(.4,.9,t)*smoothstep(1.8,1.1,t))); }
float charred(vec3 P,float big,float fin){ return P.z<-22.?0.:clamp(smoothstep(1.4,-.5,abs(P.z+9.2)-(.6+2.5*ru.y)+(big-.47)*7.+(fin-.47)*2.)*min(ru.y*2.,1.),0.,1.); }
bool within(vec3 P){ return abs(P.x+12.2)<1.135&&P.y<2.42&&P.y>-.2&&P.z<5.6&&P.z>-24.6; }
`,fs="uniform mat4 modelMatrix,viewMatrix,projectionMatrix; in vec3 position; in vec3 normal; out vec3 P,Ng; ",Va="in vec4 color; in vec2 kind; flat out vec2 K; out vec4 C; "+fs+"void main(){ vec4 w=modelMatrix*vec4(position,1.); P=w.xyz; Ng=mat3(modelMatrix)*normal; K=vec2(kind.x*255.,kind.y); C=color; gl_Position=projectionMatrix*viewMatrix*w; }",ld="flat out vec2 K; out vec4 C; "+fs+"void main(){ mat4 m=modelMatrix*instanceMatrix; vec4 w=m*vec4(position,1.); P=w.xyz; Ng=mat3(m)*normal; K=vec2(0.); C=vec4(.308,.286,.257,1.); gl_Position=projectionMatrix*viewMatrix*w; }",Vh=Bi+ka+`in vec3 P,Ng; flat in vec2 K; in vec4 C; out vec4 o; uniform float wet; const float SZ[16]=float[16](${rd.map(i=>i.toFixed(3)).join(",")});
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
  o=done(c,P,D,1.); }`,hd=Bi+ka+`in vec3 P,Ng; flat in vec2 K; in vec4 C; out vec4 o;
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
  N=normalize(N+(vec3(vn(q*2.3,4096.),vn(q*2.1+4.,4096.),vn(q*2.7+8.,4096.))-.5)*.035); float gnd=portic(P,g); vec3 c=lit(P,g,V,D,al,.8,gnd,0.); float nv=max(dot(N,V),.03),F=.04+.96*pow(1.-nv,5.); c+=F*sp*envAt(reflect(-V,N),1.)*gnd*gnd; o=done(c+em,P,D,1.); }`,ud=Bi+"in vec3 P,Ng; flat in vec2 K; in vec4 C; out vec4 o; void main(){ float v=C.g*255.; vec3 k=v>2.5?vec3(.95,.97,1.):v>1.5?vec3(1.,.06,.03):v>.5?vec3(1.,.96,.88):vec3(1.,.80,.55); float D=distance(P,cam); o=vec4(sqrt(clamp(k*C.r*255.*mix(.10,1.,night),0.,4.)*.25),D/(D+6.)); }",fd="in vec4 color; in vec3 rp; in vec2 kind; flat out float I; out vec3 R; "+fs+"void main(){ vec4 w=modelMatrix*vec4(position,1.); P=w.xyz; Ng=normal; I=kind.x*255.; R=vec3(rp.xy,rp.z*16.); gl_Position=projectionMatrix*viewMatrix*w; }",dd=Bi+`in vec3 P,Ng,R; flat in float I; out vec4 o; uniform sampler2D names; const vec3 PC[16]=vec3[16](vec3(.035,.09,.06),vec3(.16,.025,.022),vec3(.022,.035,.085),vec3(.30,.27,.20),vec3(.028,.028,.030),vec3(.32,.17,.030),vec3(.10,.032,.06),vec3(.05,.13,.15),vec3(.34,.33,.31),vec3(.13,.075,.04),vec3(.022,.055,.035),vec3(.24,.035,.030),vec3(.035,.06,.13),vec3(.20,.19,.17),vec3(.05,.045,.04),vec3(.33,.24,.05));
void main(){ float k=floor(R.z+.5); vec2 u=vec2((mod(k,2.)+R.x)*.5,(floor(k*.5)+R.y)/8.); float t=texture(names,u).r; vec3 b=PC[int(I+.5)%16]; float lum=dot(b,vec3(.3,.6,.1)); vec3 ink=lum>.15?vec3(.05,.035,.03):vec3(.62,.56,.40); float w=smoothstep(.35,.60,texture(tiles,vec3(P.zy*vec2(.12,.2),13.)).b); vec3 V=cam-P; float D=length(V); vec3 c=lit(P,normalize(Ng),V/D,D,mix(b*(.75+.4*w),ink,t*(.55+.45*w)),1.,1.,.2)+ink*t*night*.9*step(.45,fract(floor(I+.5)*.37))*step(lum,.15); o=done(c,P,D,1.); }`,pd=fs+"void main(){ P=position; Ng=vec3(0.,1.,0.); gl_Position=projectionMatrix*viewMatrix*vec4(position,1.); }",md=Bi+ka+`in vec3 P,Ng; out vec4 o; uniform float wet,tar,mh,time; uniform sampler2D mir; uniform mat4 mv; uniform vec4 balls[8];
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
  o=done(c,P,D,1.); }`,ey="uniform vec4 rows[63]; in vec4 bi,wt; in vec3 rp; in vec2 vc; vec4 row(float r){ return rows[int(bi.x*3.+r)]*wt.x+rows[int(bi.y*3.+r)]*wt.y+rows[int(bi.z*3.+r)]*wt.z+rows[int(bi.w*3.+r)]*wt.w; }",Gh=ey+"out vec3 R; out vec2 M; "+fs+"void main(){ vec3 g=position*2.; float m=vc.x*12.75; vec4 p=vec4(g,1.); vec3 n=normal; vec4 a=row(0.),b=row(1.),c=row(2.); P=vec3(dot(a,p),dot(b,p),dot(c,p)); Ng=vec3(dot(a.xyz,n),dot(b.xyz,n),dot(c.xyz,n)); R=rp*2.; M=vec2(m,vc.y); gl_Position=projectionMatrix*viewMatrix*vec4(P,1.); }",gd=Bi+`in vec3 P,Ng,R; in vec2 M; out vec4 o; uniform sampler2D skin;
void main(){ vec3 V0=cam-P; float D=length(V0); vec3 V=V0/D,N=normalize(Ng); if(dot(N,V)<0.) N=-N; float m=M.x,ao=M.y,sp=0.,sss=0.,fz=0.; vec3 al; vec4 nz=texture(tiles,vec3((R.xy+R.zy)*.9,13.)); float bl=nz.g-.47,e=smoothstep(.9,.35,D);
  if(m<1.9){ bool hood=m<.9; bool rib=fract(m)>.25; al=hood?vec3(.150,.148,.150):vec3(.085,.084,.085); al*=1.+bl*.5+(h21(floor((R.xy+R.zz)*1200.))-.5)*.24*e; if(rib){ float f=smoothstep(1.6,.5,D); al*=1.-.16*f+.20*f*sin(R.x*1250.); } else { float s=abs(R.z); al*=1.-.55*smoothstep(.0030,.0006,s); if(!hood) al=mix(al,vec3(.25,.245,.23)*(.62+.75*smoothstep(.30,.62,nz.g)),smoothstep(.0105,.0092,-R.z)*step(.0004,-R.z)); } { float gm=texture(tiles,vec3((R.xy+R.zy)*.62+.3,13.)).g; al*=mix(1.,.62,smoothstep(.44,.62,gm)); al=mix(al,vec3(.095,.082,.062)*(.7+.6*gm),clamp((hood?0.:smoothstep(.62,.05,R.y))*smoothstep(.36,.58,gm)*.75+smoothstep(.58,.70,gm)*.35,0.,1.)); } fz=1.; }
  else if(m<2.5){ vec3 t=texture(skin,R.xy).rgb; t*=t; al=mix(vec3(dot(t,vec3(.33))),t,.72)*vec3(.90,.84,.82); sss=1.; sp=.12; }
  else if(m<3.5){ al=vec3(.032,.032,.036)*(1.+bl*1.4); al=mix(al,vec3(.13,.12,.11),smoothstep(.52,.70,nz.b)*smoothstep(.06,.16,R.y)*.6); al=mix(al,vec3(.33,.32,.29),step(.046,R.z)*step(abs(R.x),.0235)*step(.08,R.y)*step(R.y,.152)*step(.45,fract((R.y-.036)/.0145+.25))); }
  else if(m<4.5) al=vec3(.31,.295,.26)*(1.-.45*smoothstep(.0012,.0004,abs(R.z-.018))); else if(m<5.5) al=vec3(.33,.32,.295); else if(m<6.5){ vec4 t=texture(skin,R.xy); if(t.a<.38) discard; al=t.rgb*t.rgb*.75; sp=.15; } else if(m<7.5){ al=texture(skin,R.xy).rgb; al*=al*.85; sp=.8; } else if(m<8.5){ vec4 t=texture(skin,R.xy); if(t.a<.16) discard; al=t.rgb*t.rgb*.32; } else al=vec3(.50);
  al*=.82; vec3 c=lit(P,N,V,D,al,ao*ao,portic(P,N)*hemmed(P,N)*mix(.8,1.,smoothstep(-.6,.7,N.y)),sp); if(fz>0.) c+=al*ambient(N)*.10*pow(1.-max(dot(N,V),0.),3.); if(sss>0.) c+=al*vec3(.5,.24,.16)*(night>.5?.03:.05); if(sp>.5) c+=.05*envAt(reflect(-V,N),2.); o=done(c,P,D,-1.); }`,Hh="in vec2 vc; out vec3 L; out vec2 M; "+fs+"void main(){ vec4 w=modelMatrix*vec4(position,1.); P=w.xyz; Ng=mat3(modelMatrix)*normal; L=position; M=vc; gl_Position=projectionMatrix*viewMatrix*w; }",vd=Bi+`in vec3 P,Ng,L; in vec2 M; out vec4 o; void main(){ vec3 V0=cam-P; float D=length(V0); vec3 V=V0/D,N=normalize(Ng); if(dot(N,V)<0.) N=-N; float m=M.x,sp=0.; vec3 al; if(m<.5){ float pl=m/.45*7.,pk=floor(pl); al=pk==2.?vec3(.30,.05,.035):pk==4.?vec3(.05,.10,.16):mix(vec3(.47,.33,.19),vec3(.36,.24,.14),fract(pk*.5)*2.); al*=(.72+.5*vn(vec2(L.z*160.,pl*2.),4096.))*mix(1.,.35,smoothstep(.40,.60,vn(vec2(L.z*26.,3.),4096.))); } else if(m<1.5) al=vec3(.022)+.05*vn(L.xz*900.,4096.)+.05*smoothstep(.55,.8,fb(L.xz*7.,4096.,3)); else if(m<2.5){ al=mix(vec3(.03,.12,.085),vec3(.56,.50,.40),step(.5,fract(L.z*2.2+L.x*1.6))); al=mix(al,vec3(.44,.32,.20),smoothstep(.52,.60,vn(vec2(L.x*22.,L.z*130.),4096.))*.8); sp=.2; } else if(m<3.5){ float g=vn(L.xz*60.+L.yy*40.,999.); al=vec3(.105)*(.6+.7*g); sp=.35+.7*g; } else if(m<4.5){ float r=length(L.yz),an=atan(L.y,L.z); al=vec3(.37,.345,.275)*(.7+.5*vn(L.yz*50.,999.)); al=mix(al,vec3(.13,.11,.09),smoothstep(.0245,.0262,r)*.75); al=mix(al,vec3(.035),.85*step(.011,abs(L.x))*step(abs(r-.0170),.0013)*step(.45,fract(an*2.2+floor(an*1.1)*.3))*step(.35,fract(an*.4775))); sp=.05; } else if(m<5.5){ al=vec3(fract(m)>.1?.02:.12); sp=fract(m)>.1?.1:.6; } else { al=vec3(.17,.022,.016); sp=.08; }
  vec3 c=lit(P,N,V,D,al*.85,M.y,portic(P,N)*hemmed(P,N),sp*.6); if(sp>.5) c+=.15*M.y*hemmed(P,N)*envAt(reflect(-V,N),3.); o=done(c,P,D,-1.); }`,Wh="in vec3 rp; out vec3 R; "+fs+"uniform float time; void main(){ P=position+vec3(sin(time*1.3+position.x*2.+position.y),sin(time*1.7+position.z*3.)*.5,cos(time*1.1+position.z*2.))*.02; Ng=normal; R=rp; gl_Position=projectionMatrix*viewMatrix*vec4(P,1.); }",xd=Bi+"in vec3 P,Ng,R; out vec4 o; uniform sampler2D leaf; void main(){ vec4 t=texture(leaf,R.xy); if(t.a<.35||vn(P.xz*.8+vec2(P.y*.4,3.),4096.)>ru.w*1.02||abs(P.x+12.2)<2.&&abs(P.z+9.2)<(1.2+2.4*ru.y)*min(ru.y*3.,1.)+(vn(P.zy*1.7,4096.)-.5)*2.) discard; vec3 V0=cam-P; float D=length(V0); vec3 V=V0/D,N=normalize(Ng); float d=fract(R.z),v=floor(R.z)/8.; vec3 al=t.rgb*t.rgb*mix(vec3(.62,.72,.60),vec3(1.25,.98,.62),v); if(abs(P.x+12.2)<1.12&&P.y<2.35&&P.z<5.8&&P.z>-24.8) d*=.35; else al=mix(al,vec3(.8,.82,.86),snow*.35); vec3 c=lit(P,N,V,D,al,d,1.,0.); c+=al*vec3(1.,1.05,.45)*SUN*.05*d*pow(max(dot(-V,S),0.)*.5+.5,2.); o=done(c,P,D,1.); }",yd=Bi+ka+sd+`in vec3 P,Ng,R; out vec4 o; void main(){ vec3 V0=cam-P; float D=length(V0); vec3 V=V0/D,N=normalize(Ng); if(dot(N,V)<0.) N=-N; vec2 q=abs(N.z)>.72?P.xy:P.zy; float id=floor(R.z),h=h11(id*1.37+.7); vec2 u=R.xy; float ed=min(min(u.x,1.-u.x),min(u.y,1.-u.y)*1.2); vec3 g=vor(q*vec2(2.3,1.9)+h*40.+(nz(q*.37+h).rg-.5)*.6,4096.); float big=nz(q*.1+R.z*.37).r-.02,amt=h<.72-.30*ru.x?-1.:h<.90-.20*ru.x?.62:1.15; if(charred(P,big,nz(q).r)>.3||h11(g.z*91.+h*7.)<amt*smoothstep(0.,.13,ed-.02*g.z)) discard;
  float ds=clamp(smoothstep(.30,.72,big+.12)+.55*smoothstep(.35,0.,u.y)+.12,0.,1.); vec3 al=mix(vec3(.012,.013,.013),vec3(.15,.135,.105)*(.7+.6*nz(q).r),ds*.85); al=mix(al,vec3(.42,.44,.43),smoothstep(.030,.008,g.y-g.x)*step(-.5,amt)*.7); al=mix(al,mossy(q,.5),smoothstep(.62,.72,big+.35*smoothstep(.3,0.,u.y))*.8); vec3 c=lit(P,N,V,D,al,.85,1.,0.); c+=(.04+.96*pow(1.-max(dot(N,V),.03),5.))*(1.-.8*ds)*envAt(reflect(-V,N),1.); o=done(c,P,D,1.); }`,_d="uniform mat4 viewMatrix,projectionMatrix; uniform float f,night; in vec3 position; out float B; void main(){ gl_Position=projectionMatrix*viewMatrix*vec4(position,1.); float s=.040*f/gl_Position.w; gl_PointSize=max(s,1.6); if(night<.5&&s<2.2) gl_Position=vec4(2.,2.,2.,1.); B=min(1.,s*s/2.56)*mix(.9,9.,night); }",bd=bi+"in float B; out vec4 o; void main(){ vec2 q=gl_PointCoord-.5; if(dot(q,q)>.25) discard; o=vec4(sqrt(clamp(vec3(1.,.90,.72)*B,0.,4.)*.25),.8); }",Md="uniform mat4 viewMatrix,projectionMatrix; uniform vec3 cam; uniform float f,time; in vec3 position; out float B; void main(){ vec3 bx=vec3(16.,9.,16.),p=position*bx; p+=vec3(sin(time*.7+position.y*40.)*.5+time*.5,-time*(1.1+position.x*.7),cos(time*.6+position.x*40.)*.5); p=mod(p-cam+bx*.5,bx)-bx*.5+cam; gl_Position=projectionMatrix*viewMatrix*vec4(p,1.); float s=(.016+.014*position.z)*f/max(gl_Position.w,.2)*smoothstep(.25,1.6,gl_Position.w); gl_PointSize=clamp(s,1.4,40.); B=min(1.,s*s/2.)*step(0.,p.y); }",wd=bi+"uniform float night; in float B; out vec4 o; void main(){ vec2 q=gl_PointCoord-.5; float a=smoothstep(.25,.05,dot(q,q))*B*.85; if(a<.02) discard; o=vec4(vec3(mix(.50,.26,night)),a); }",Sd=bi+"uniform vec3 S,cam; uniform float night,mood; uniform sampler2D dome; in vec3 P; out vec4 o; void main(){ vec3 d=normalize(P-cam),e=textureLod(dome,eq(d),0.).rgb,c=e*e*4.; float k=max(dot(d,S),0.); if(mood!=1.) c+=(1.-night)*vec3(1.,.72,.44)*(4.*smoothstep(.9996,.9999,k)+2.*pow(k,900.)); o=vec4(sqrt(clamp(c,0.,4.)*.25),.99); }",Td=bi+"uniform vec3 cam; uniform sampler2D env; in vec3 P; out vec4 o; void main(){ o=vec4(textureLod(env,eq(normalize(P-cam)),3.).rgb,.985); }",qh=fs+"void main(){ vec4 w=modelMatrix*vec4(position,1.); P=w.xyz; Ng=normal; gl_Position=projectionMatrix*viewMatrix*w; }",Xh=bi+"out vec4 o; void main(){ o=vec4(1.); }",Ad=bi+`uniform sampler2D scn; uniform vec4 lens,fx,th,thc,g0,g1,g2,g3,sa; uniform vec2 res,tanS; uniform mat4 inv,prev; uniform vec3 cam; uniform float expo,time,noise,night,mode; out vec4 o;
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
  vec2 s=floor(gl_FragCoord.xy)+vec2(fract(time*7.13)*911.,fract(time*3.71)*577.); float n=(h21(vec2(floor(s.x*.5),s.y))*1.3+h21(s+31.)*.35+vn(s*vec2(.22,.45),4096.)*.7-1.175)*noise*(.014+.026*(1.-Y)); vec2 cn=(h22(floor(s*vec2(.16,.5)))-.5)*noise*.040; Y=clamp(Y+n,0.,1.); cb+=cn.x; cr+=cn.y; if(mode>.5) Y*=1.-.02*mod(line,2.); o=vec4(clamp(vec3(Y+cr*1.403,Y-cb*.344-cr*.714,Y+cb*1.773),0.,1.),1.); }`;var Un=Uint8Array,Ar=Uint16Array,iy=Int32Array,Ed=new Un([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),Rd=new Un([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),sy=new Un([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),Cd=function(i,t){for(var e=new Ar(31),n=0;n<31;++n)e[n]=t+=1<<i[n-1];for(var s=new iy(e[30]),n=1;n<30;++n)for(var r=e[n];r<e[n+1];++r)s[r]=r-e[n]<<5|n;return{b:e,r:s}},Pd=Cd(Ed,2),Id=Pd.b,ry=Pd.r;Id[28]=258,ry[258]=28;var Ld=Cd(Rd,0),oy=Ld.b,v2=Ld.r,$h=new Ar(32768);for(xe=0;xe<32768;++xe)ki=(xe&43690)>>1|(xe&21845)<<1,ki=(ki&52428)>>2|(ki&13107)<<2,ki=(ki&61680)>>4|(ki&3855)<<4,$h[xe]=((ki&65280)>>8|(ki&255)<<8)>>1;var ki,xe,mo=function(i,t,e){for(var n=i.length,s=0,r=new Ar(t);s<n;++s)i[s]&&++r[i[s]-1];var a=new Ar(t);for(s=1;s<t;++s)a[s]=a[s-1]+r[s-1]<<1;var o;if(e){o=new Ar(1<<t);var c=15-t;for(s=0;s<n;++s)if(i[s])for(var h=s<<4|i[s],f=t-i[s],l=a[i[s]-1]++<<f,u=l|(1<<f)-1;l<=u;++l)o[$h[l]>>c]=h}else for(o=new Ar(n),s=0;s<n;++s)i[s]&&(o[s]=$h[a[i[s]-1]++]>>15-i[s]);return o},go=new Un(288);for(xe=0;xe<144;++xe)go[xe]=8;var xe;for(xe=144;xe<256;++xe)go[xe]=9;var xe;for(xe=256;xe<280;++xe)go[xe]=7;var xe;for(xe=280;xe<288;++xe)go[xe]=8;var xe,Dd=new Un(32);for(xe=0;xe<32;++xe)Dd[xe]=5;var xe;var ay=mo(go,9,1);var cy=mo(Dd,5,1),Yh=function(i){for(var t=i[0],e=1;e<i.length;++e)i[e]>t&&(t=i[e]);return t},hi=function(i,t,e){var n=t/8|0;return(i[n]|i[n+1]<<8)>>(t&7)&e},Zh=function(i,t){var e=t/8|0;return(i[e]|i[e+1]<<8|i[e+2]<<16)>>(t&7)},ly=function(i){return(i+7)/8|0},hy=function(i,t,e){return(t==null||t<0)&&(t=0),(e==null||e>i.length)&&(e=i.length),new Un(i.subarray(t,e))};var uy=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","extra field too long","date not in range 1980-2099","filename too long","stream finishing","invalid zip data"],ui=function(i,t,e){var n=new Error(t||uy[i]);if(n.code=i,Error.captureStackTrace&&Error.captureStackTrace(n,ui),!e)throw n;return n},fy=function(i,t,e,n){var s=i.length,r=n?n.length:0;if(!s||t.f&&!t.l)return e||new Un(0);var a=!e,o=a||t.i!=2,c=t.i;a&&(e=new Un(s*3));var h=function(ye){var ht=e.length;if(ye>ht){var Gt=new Un(Math.max(ht*2,ye));Gt.set(e),e=Gt}},f=t.f||0,l=t.p||0,u=t.b||0,d=t.l,m=t.d,x=t.m,g=t.n,p=s*8;do{if(!d){f=hi(i,l,1);var S=hi(i,l+1,3);if(l+=3,S)if(S==1)d=ay,m=cy,x=9,g=5;else if(S==2){var w=hi(i,l,31)+257,A=hi(i,l+10,15)+4,I=w+hi(i,l+5,31)+1;l+=14;for(var M=new Un(I),_=new Un(19),T=0;T<A;++T)_[sy[T]]=hi(i,l+T*3,7);l+=A*3;for(var D=Yh(_),P=(1<<D)-1,U=mo(_,D,1),T=0;T<I;){var F=U[hi(i,l,P)];l+=F&15;var b=F>>4;if(b<16)M[T++]=b;else{var O=0,Z=0;for(b==16?(Z=3+hi(i,l,3),l+=2,O=M[T-1]):b==17?(Z=3+hi(i,l,7),l+=3):b==18&&(Z=11+hi(i,l,127),l+=7);Z--;)M[T++]=O}}var q=M.subarray(0,w),it=M.subarray(w);x=Yh(q),g=Yh(it),d=mo(q,x,1),m=mo(it,g,1)}else ui(1);else{var b=ly(l)+4,y=i[b-4]|i[b-3]<<8,C=b+y;if(C>s){c&&ui(0);break}o&&h(u+y),e.set(i.subarray(b,C),u),t.b=u+=y,t.p=l=C*8,t.f=f;continue}if(l>p){c&&ui(0);break}}o&&h(u+131072);for(var gt=(1<<x)-1,wt=(1<<g)-1,It=l;;It=l){var O=d[Zh(i,l)&gt],Wt=O>>4;if(l+=O&15,l>p){c&&ui(0);break}if(O||ui(2),Wt<256)e[u++]=Wt;else if(Wt==256){It=l,d=null;break}else{var X=Wt-254;if(Wt>264){var T=Wt-257,at=Ed[T];X=hi(i,l,(1<<at)-1)+Id[T],l+=at}var st=m[Zh(i,l)&wt],ct=st>>4;st||ui(3),l+=st&15;var it=oy[ct];if(ct>3){var at=Rd[ct];it+=Zh(i,l)&(1<<at)-1,l+=at}if(l>p){c&&ui(0);break}o&&h(u+131072);var Lt=u+X;if(u<it){var Ct=r-it,qt=Math.min(it,Lt);for(Ct+u<0&&ui(3);u<qt;++u)e[u]=n[Ct+u]}for(;u<Lt;++u)e[u]=e[u-it]}}t.l=d,t.p=It,t.b=u,t.f=f,d&&(f=1,t.m=x,t.d=m,t.n=g)}while(!f);return u!=e.length&&a?hy(e,0,u):e.subarray(0,u)};var dy=new Un(0);var py=function(i){(i[0]!=31||i[1]!=139||i[2]!=8)&&ui(6,"invalid gzip data");var t=i[3],e=10;t&4&&(e+=(i[10]|i[11]<<8)+2);for(var n=(t>>3&1)+(t>>4&1);n>0;n-=!i[e++]);return e+(t&2)},my=function(i){var t=i.length;return(i[t-4]|i[t-3]<<8|i[t-2]<<16|i[t-1]<<24)>>>0};function Ud(i,t){var e=py(i);return e+8>i.length&&ui(6,"invalid gzip data"),fy(i.subarray(e,-8),{i:2},t&&t.out||new Un(my(i)),t&&t.dictionary)}var gy=typeof TextDecoder<"u"&&new TextDecoder,vy=0;try{gy.decode(dy,{stream:!0}),vy=1}catch{}var Nd=(i,t)=>{let e=i*Math.PI/180,n=t*Math.PI/180;return new z(Math.sin(n)*Math.cos(e),Math.sin(e),-Math.cos(n)*Math.cos(e))},Ga={afternoon:{sun:Nd(5.2,53.5),light:[8.4,4.9,2.5,0],expo:1.55,noise:1,fog:1},night:{sun:Nd(60,40),light:[0,0,0,1],expo:1.5,noise:1.35,fog:1}},Ha={"Grim tape":{afternoon:[1.38,.95,.8,.72,1,.97,1.02,.045,1.015,1,.955,.06,.08,.066,.08,1.15],night:[1.28,.7,.82,.6,.99,.98,1.05,.045,1.01,1,.97,.05,.07,.058,.07,1.15]},"Worn tape":{afternoon:[1.05,.9,.55,.26,1.1,1.01,.8,.03,1.06,1.02,.85,0,.11,.092,.066,1.2],night:[1.05,.7,.55,.28,1.08,1.02,.82,.035,1.06,1.02,.85,0,.095,.08,.058,1.2]},"Warm tape":{afternoon:[1.36,1.1,.6,1,1.02,1.02,.92,.045,1.04,1,.93,.18,.06,.05,.05,.7],night:[1.22,.8,.62,.85,.94,.99,1.08,.05,1.02,.995,.97,.1,.055,.046,.052,.7]}},Wa=Object.keys(Ha),Vi={wet:{name:"After rain",wet:.62,snow:0,mood:0,fog:1},dry:{name:"Dry",wet:0,snow:0,mood:0,fog:.7},snow:{name:"Snow",wet:.18,snow:1,mood:1,fog:2.2}},qa=Object.keys(Vi),zd=(i,t)=>{let e=Ga[i]||Ga.afternoon,n=Vi[t]||Vi.wet;return e.light[3]<.5?n.mood===1?{...e,light:[.5,.46,.44,0],expo:.8,noise:1,fog:n.fog}:{...e,fog:e.fog*n.fog}:{...e,fog:e.fog*n.fog,expo:e.expo*(n.snow?.72:1)}};var Gi=(i,t,e=1)=>{let n=i.attributes.position.count,s=new Float32Array(n*2);for(let r=0;r<n;r++)s[r*2]=t,s[r*2+1]=e;return i.setAttribute("vc",new Kt(s,2)),i.deleteAttribute("uv"),i},Xa=i=>{let t=[],e=[],n=[],s=[],r=0;for(let o of i){let c=o.attributes.position,h=o.attributes.normal,f=o.attributes.vc;for(let l=0;l<c.count;l++)t.push(c.getX(l),c.getY(l),c.getZ(l)),e.push(h.getX(l),h.getY(l),h.getZ(l)),n.push(f.getX(l),f.getY(l));if(o.index)for(let l=0;l<o.index.count;l++)s.push(o.index.getX(l)+r);else for(let l=0;l<c.count;l++)s.push(l+r);r+=c.count}let a=new ce;return a.setAttribute("position",new oe(t,3)),a.setAttribute("normal",new oe(e,3)),a.setAttribute("vc",new oe(n,2)),a.setIndex(s),a},ds=(i,t,e,n,s,r,a=0)=>Gi(new Us(i,t,e).translate(n,s,r),a);var Mi={z:-4.3,bay:4.49,wall:9,col:4.9};function Bd(i,t=!1){let e=new Uint32Array(i,0,8),n=[],s=32,r=a=>a+3&-4;for(let a=0;a<4;a++){let o=e[a*2],c=e[a*2+1],h=s,f=h+r(o*12);if(s=f+r(c*2),a>1!==t)continue;let l=new DataView(i,h,o*12),u=new Float32Array(o*3),d=new Float32Array(o*3),m=new Float32Array(o*2);for(let g=0;g<o;g++){for(let p=0;p<3;p++)u[g*3+p]=l.getInt16(g*12+p*2,!0)/65534,d[g*3+p]=l.getInt8(g*12+6+p)/127;m[g*2]=l.getUint8(g*12+9)/20,m[g*2+1]=l.getUint8(g*12+10)/255}let x=new ce;x.setAttribute("position",new Kt(u,3)),x.setAttribute("normal",new Kt(d,3)),x.setAttribute("vc",new Kt(m,2)),x.setIndex(new Kt(new Uint16Array(i.slice(f,f+c*2)),1)),n.push(x)}return{deck:n[0],wheel:n[1],at:[-.181,.181].flatMap(a=>[-.0885,.0885].map(o=>[o,.026,a]))}}var Wi=[-2.4,-14,-22,-32],Jh=[-232,-280],vn=-291,Nn=72,Za=[[31,42],[-48,-39],[-138.5,-126.5],[-231,-219]],Hi=1.5,ms={w:[[29.7,43],[-51,-38.2],[-138.6,-126.4],[-231.2,-218.6],[-292,-281]],e:[[29.7,43],[-69.6,-62.4],[-138.6,-126.4],[-231.2,-218.6],[-292,-281]]},Rr=45,vo=[{n:"larkin",z:-47},{n:"gray",z:-109},{n:"obrien",z:-143},{n:"oconnell",z:-196}],Yn=-18.1,Cr=36,Kh=(i,t,e,n,s,r="granite")=>({x0:i,x1:t,z0:e,z1:n,y:s,kind:r}),Bs=(i,t,e)=>Kh(Yn-t,Yn+t,i-t,i+t,e,"step"),ze=(i,t,e,n=0,s=0)=>({k:i,x:t,z:e,l:n,v:s}),$a=[ze("pipe",1,-13.5,7),ze("chips",.3,-27.5),ze("cases",.5,-35),ze("sofa",1.25,-62.5,2.1),ze("mattress",.9,-76,2),ze("tree",.4,-86),ze("kegs",.9,-101,4.2),ze("santa",.6,-114),ze("pallets",.7,-151,3.6),ze("sofa",1.3,-166,2.1,1),ze("chips",.4,-182),ze("cases",.4,-193),ze("kegs",.8,-209,4.2),ze("kayak",.5,-243,4.4),ze("chips",.8,-263),ze("santa",.6,-272),ze("tree",-17.6,-100),ze("kegs",-16,-118,3.6),ze("mattress",-19.6,-160,2),ze("pipe",-8.4,-62,7),ze("sofa",-26,-90,2.1),ze("pallets",-34.4,-25,3.6),ze("kegs",-34.3,-100,4.2)],Gd=[[.1,-8.4],[2.3,-8.8],[2.4,-18.4],[.2,-18.8],[-.1,-119],[1.2,-121],[-.1,-123],[1.2,-125],[-7.2,-57],[-9.7,-57.2],[-7.2,-67],[-9.6,-66.8],[.2,-237],[1.4,-238.6],[-15.4,-114]],Hd=[[-.05,-27.2],[.7,-27.9],[.35,-26.9],[.9,-27.2],[0,-182.4],[.75,-181.6],[.5,-182.6],[.4,-263.4],[1.15,-262.6],[.75,-262.4],[-11.4,-1.5,3.3],[-12.9,-2.2,3.3],[-11.5,-14.2,3.3],[-13,-15,3.3],[1.9,9.5],[2.3,10.1],[-6.3,3.4],[-5.8,2.7],[-6.9,2.9],[Yn,-196.1,11.25],[Yn,-46.95,5.55]],Pr=[Bs(-47,1.5,.34),Bs(-109,1.9,.2),Bs(-109,1.45,.4),Bs(-143,1.9,.2),Bs(-143,1.45,.4),Bs(-196,3.7,.18),Bs(-196,3.1,.36)],Le=[],Qh=[],ps=(i,t,e,n,s,r,a,o=!1)=>{let c=Math.hypot(e-i,n-t);Qh.push({ax:i,az:t,ux:(e-i)/c,uz:(n-t)/c,len:c,y:s,nx:r,nz:a,rail:o})};{let i=[Nn+90,...Za.flatMap(t=>[t[1]+Hi,t[0]-Hi]),vn-60];for(let[t,e]of[[-2.4,-1],[-14,1],[-22,-1],[-32,1]])for(let n=0;n<i.length;n+=2)ps(t,i[n],t,i[n+1],0,e,0)}for(let i of Pr)ps(i.x0,i.z1,i.x0,i.z0,i.y,-1,0),i.kind!=="none"&&(ps(i.x1,i.z1,i.x1,i.z0,i.y,1,0),i.x1-i.x0>1.5&&(ps(i.x0,i.z0,i.x1,i.z0,i.y,0,-1),ps(i.x0,i.z1,i.x1,i.z1,i.y,0,1)));for(let i of $a){let{x:t,z:e,l:n}=i,s=(a,o,c,h,f="prop")=>Pr.push(Kh(t+a,t+o,e-c/2,e+c/2,h,f)),r=(a,o,c,h=-1)=>ps(t+a,e+n/2,t+a,e-n/2,o,h,0,c);i.k==="pipe"&&(s(-.1,.1,n,.335),s(1.9,2.05,4.3,1.05),r(0,.335,!0)),i.k==="kegs"&&(s(-.1,.1,n,.405),r(0,.405,!0)),i.k==="kayak"&&(s(-.12,.12,n*.92,.35),r(0,.35,!0)),i.k==="sofa"&&(s(-.3,.32,n,.41),s(.32,.56,n,.82),r(-.3,.41,!1)),i.k==="pallets"&&(s(-.4,.4,n,.29),r(-.4,.29,!1),r(.4,.29,!1,1)),i.k==="mattress"&&s(-.7,.7,n,.19,"soft"),i.k==="santa"&&s(-.7,.8,.62,.3,"soft"),i.k==="tree"&&s(-.75,.85,.62,.36,"soft"),i.k==="cases"&&s(-.8,1,.44,.25)}var en={x:-12.2,w:1.2,top:3.3,n:6,s:-25,dip:-18,low:2.52},Qe=en.x,Er=(i,t,e,n,s="roof",r=1.2)=>({x0:Qe-r,x1:Qe+r,z0:i,z1:t,y0:e,y1:n,k:s}),Ja=[Er(4.4,16.4,3.3,-.12,"ramp",1),Er(-35.4,-23.4,-.12,2.67,"ramp",1)],Ka=[[.5,-31.9,1.6,.4],[.4,-83,1.6,.42],[.6,-110.9,1.6,.42],[.4,-178.9,1.6,.36],[.4,-190.3,1.6,.38],[-7.2,-21,1.9,.55],[-7.6,-80,1.9,.55],[-27,-58,1.9,.55],[-18,-84,1.6,.42]],Qa=[Er(en.dip,4.4,3.3,3.3),Er(-23.4,en.dip,2.67,3.3),Er(4.4,en.n,2.6,3.3),Er(en.s,-23.4,2,2.67),...Ja,...Ka.map(([i,t,e,n])=>{let s=i<-2.4&&i>-14||i<-22?-.12:0;return{x0:i-.62,x1:i+.62,z0:t-e,z1:t,y0:s+n,y1:s,k:"kick"}})];Qa[2].y0=3.3;Qa[2].y1=2.6;for(let i of[-1,1])ps(Qe+i*1.1,4.2,Qe+i*1.1,en.dip,3.3,i,0);var Ge={x:Qe+.55,z0:-10.4,z1:-7,y:3.62};Pr.push(Kh(Ge.x-.3,Ge.x+.3,Ge.z0,Ge.z1,Ge.y,"vent"));for(let i of[-1,1])ps(Ge.x+i*.3,Ge.z1,Ge.x+i*.3,Ge.z0,Ge.y,i,0);var jh=Pr,ja=Qa,Ir=i=>{jh=Pr.filter(t=>t.z0<i+9&&t.z1>i-9),ja=Qa.filter(t=>t.z0<i+9&&t.z1>i-9)},Ya=(i,t)=>i.y0+(i.y1-i.y0)*(t-i.z0)/(i.z1-i.z0),tu=(i,t)=>{let e=null,n=-9;for(let s of ja)i>s.x0&&i<s.x1&&t>=s.z0&&t<s.z1&&Ya(s,t)>n&&(e=s,n=Ya(s,t));return e},Lr=(i,t)=>{let e=tu(i,t);return e?(e.y1-e.y0)/(e.z1-e.z0):0},Vd=i=>{for(let t of Za)if(i>t[0]-Hi&&i<t[1]+Hi)return-.12*Math.max(0,t[0]-i,i-t[1])/Hi;return-.12},jt=(i,t)=>{let e=i>-2.4?0:i>-14?Vd(t):i>-22?0:i>-32?Vd(t):0;for(let n of jh)i>n.x0&&i<n.x1&&t>n.z0&&t<n.z1&&n.y>e&&(e=n.y);for(let n of ja)i>n.x0&&i<n.x1&&t>=n.z0&&t<n.z1&&(e=Math.max(e,Ya(n,t)));return e},wi=(i,t)=>{if(i<=8.45&&i>=-36.45)return!1;if(i>9+Rr||i<-37-Rr)return!0;for(let e of ms[i>0?"w":"e"])if(t>e[0]+.15&&t<e[1]-.15)return!1;return!0},fi=(i,t)=>{if(i.y!==void 0&&i.x<Qe+1.8&&i.x>Qe-1.8)for(let a of ja){if(a.k==="kick"||i.z<a.z0||i.z>a.z1)continue;let o=i.x-Qe,c=(a.x1-a.x0)/2+t;Math.abs(o)<c&&i.y<Ya(a,i.z)-.3&&(i.x=Qe+(o<0?-c:c))}let e=8.9-t,n=-36.9+t;if(i.x<=e&&i.x>=n)return;let s=i.x>0,r=s?i.x-e:n-i.x;for(let a of ms[s?"w":"e"]){let o=a[0]+t,c=a[1]-t;if(i.z>=o&&i.z<=c)return;let h=Math.max(o-i.z,i.z-c);if(h<1.2&&h<r){i.z=i.z<o?o:c;return}}i.x=s?e:n},Wd=(i,t)=>jh.some(e=>e.kind==="soft"&&i>e.x0&&i<e.x1&&t>e.z0&&t<e.z1);var tc=180,ec=-345,nc=-231.4,ic=-280.6,qd=i=>{let t=[],e=[],n=[];for(let[r,a,o]of i)for(let c=0;c+1<o.length;c++){let h=t.length/3,[f,l]=o[c],[u,d]=o[c+1];t.push(r,l,f,a,l,f,r,d,u,a,d,u);for(let m=0;m<4;m++)e.push(0,1,0);n.push(h,h+1,h+2,h+1,h+3,h+2)}let s=new ce;return s.setAttribute("position",new oe(t,3)),s.setAttribute("normal",new oe(e,3)),s.setIndex(n),s};function Yd(){let i=[],t=[],e=(n,s,r,a,o=0)=>[n,s,[[r,o],[a,o]]];i.push(e(-2.1,90,tc,nc),e(-2.1,9.2,nc,ic),e(-2.1,90,ic,ec),e(-120,-32.3,tc,nc),e(-37.2,-32.3,nc,ic),e(-120,-32.3,ic,ec),e(-21.7,-14.3,tc,ec));for(let[n,s]of[[-14,-2.4],[-32,-22]]){let r=tc;for(let[a,o]of Za)t.push([n,s,[[r,-.12],[o+Hi,-.12],[o,0]]]),i.push(e(n,s,o,a)),t.push([n,s,[[a,0],[a-Hi,-.12]]]),r=a-Hi;t.push(e(n,s,r,ec,-.12))}for(let n of[1,0])for(let[s,r]of ms[n?"w":"e"]){let a=(s+r)/2,o=Math.min(3.3,(r-s)/2-1.2);t.push(n?e(14,88,a+o,a-o,.004):e(-118,-42,a+o,a-o,.004))}return{pave:qd(i),tar:qd(t)}}var Xd={cap:5,side:12},Zd=(i,t,e,n)=>{let s=new z(...i),r=new z(...t),a=s.distanceTo(r),o=new La(1,1,Xd.cap,Xd.side),c=o.attributes.position;for(let h=0;h<c.count;h++){let f=c.getY(h),l=Math.min(1,Math.max(0,f+.5)),u=e+(n-e)*l;c.setXYZ(h,c.getX(h)*u,f>.5?a/2+(f-.5)*u:f<-.5?-a/2+(f+.5)*u:f*a,c.getZ(h)*u)}return o.computeVertexNormals(),o.applyQuaternion(new be().setFromUnitVectors(new z(0,1,0),r.clone().sub(s).normalize())).translate((s.x+r.x)/2,(s.y+r.y)/2,(s.z+r.z)/2),Gi(o,0)};var gs=9.81,ac={kickflip:{roll:1,yaw:0,t:.36},heelflip:{roll:-1,yaw:0,t:.36},shuvit:{roll:0,yaw:.5,t:.34},"360 shuvit":{roll:0,yaw:1,t:.46},"varial kickflip":{roll:1,yaw:.5,t:.4},"varial heelflip":{roll:-1,yaw:.5,t:.4},"360 flip":{roll:1,yaw:1,t:.47},"laser flip":{roll:-1,yaw:1,t:.47}},yy=.07,_y=.46,Xi=Math.PI,sc={x:-12.2,z:30,h:0,v:4.4},by={left:0,right:0,up:0,down:0},xt={steer:0,push:!1,brake:!1,crouch:!1,spin:0,on:{...by},at:{left:-9,right:-9,up:-9,down:-9},now:0},tp={vy:0,lean:0,steer:0,c:0,mode:"ground",push:-1,rest:9,pushed:!1,brake:0,airT:0,airFor:.5,popped:!1,power:0,trick:"",turn:0,spin:0,spun:0,unwind:!1,edge:null,along:0,dir:1,offX:0,offZ:0,slide:0,side:0,tilt:0,man:0,manT:0,landT:9,landHit:0,up:0,sur:"",slamT:0,why:"",combo:[],g:1,par:0,yo:0},v={t:0,take:0,x:sc.x,y:0,z:sc.z,v:sc.v,h:0,th:0,held:!1,last:"",again:-1,coast:!1,spot:{...sc},...tp},nn=[],Si=i=>{nn.push(i),nn.length>40&&nn.shift()},Dr=i=>Math.atan2(Math.sin(i),Math.cos(i)),qi=(i,t)=>1-Math.exp(-i*t);function xo(){let i=v.spot;Ir(i.z),Object.assign(v,tp,{combo:[],x:i.x,z:i.z,y:jt(i.x,i.z),v:i.v,h:i.h,th:i.h,held:xt.crouch,pushed:xt.push,take:v.take+1}),Si("reset")}var My=(i,t,e,n)=>{let s=Math.sin(e),r=-Math.cos(e),a=jt(i,t);for(let o=0;o<=n;o+=.12){let c=i+s*o,h=t+r*o,f=jt(c,h);if(wi(c,h)||h<vn+1||h>Nn-1||Math.abs(f-a)>.02+Math.abs(Lr(c,h))*.16)return!1;a=f;for(let l of Le)if(Math.abs(c-l.x)<2&&Math.hypot(c-l.x,h-l.z)<l.r+.24)return!1}return!0};function eu(){Ir(v.z);let i=v.x,t=v.z,e=v.th,n=jt(i,t),s=Math.sin(e),r=Math.cos(e),a=1e9,o=[0,0,0];for(let h of[6,3,1.5]){for(let f of[0,.5,1,1.7,2.6])for(let l of[0,.5,-.5,1.1,-1.1,1.8,-1.8]){let u=i-s*f+r*l,d=t+r*f+s*l;if(!(Math.abs(jt(u,d)-n)>.5||wi(u,d)))for(let m of[0,.3,-.3,.8,-.8,1.57,-1.57,Xi]){let x=f+Math.abs(l)*.8+Math.abs(m)*1.1;x<a&&My(u,d,e+m,h)&&(a=x,o=[u,d,e+m])}}if(a<1e9)break}if(a===1e9){xo();return}let c=v.spot;v.spot={x:o[0],z:o[1],h:Dr(o[2]),v:2.4},xo(),v.spot=c,v.again=v.take}function ks(i){v.mode!=="slam"&&(v.mode="slam",v.why=i,v.slamT=0,v.push=-1,v.combo=[],v.last="slam",Si("slam"))}var oc=(i,t)=>{v.mode="air",v.vy=i,v.airT=0,v.popped=t,v.push=-1,v.rest=9,v.trick="",v.turn=0,v.spin=0,v.spun=0,v.man=0,v.manT=0;let e=Math.max(0,v.y-jt(v.x+Math.sin(v.th)*v.v*.4,v.z-Math.cos(v.th)*v.v*.4));v.airFor=(i+Math.sqrt(i*i+2*gs*e))/gs},Jd=i=>{v.power=v.c;let t=v.mode==="ground"?Math.max(0,v.up)*v.v:0;oc((1.55+1.6*v.c)*i+t,!0),v.c=0,Si("pop")},rc=i=>xt.on[i]||xt.now-xt.at[i]<.2,wy=()=>{let i=rc("left"),t=rc("right"),e=rc("up"),n=rc("down");return i&&e?"360 flip":t&&e?"laser flip":i&&n?"varial kickflip":t&&n?"varial heelflip":i?"kickflip":t?"heelflip":e?"360 shuvit":n?"shuvit":""},Kd=()=>{v.trick&&ac[v.trick].yaw===.5&&(v.par^=1);let i=v.spin&&Math.abs(v.spun)>.8*Xi,t=(i?(v.spin*v.g<0?"frontside 180":"backside 180")+(v.trick?" "+v.trick:""):v.trick)||"",e=v.h+v.yo;return i&&(v.g*=-1,v.par^=1,v.h=e-Xi*v.spin,v.yo=0),v.trick="",v.turn=0,v.spin=0,v.spun=0,t},Sy=i=>{let t=v.h+v.yo;v.h=v.h+Dr(i-v.h),v.yo=t-v.h};function ep(i){if(v.t+=i,xt.now+=i,v.landT+=i,Ir(v.z),v.mode==="slam"){v.slamT+=i,v.slamT>2.6&&eu();return}v.yo*=Math.exp(-i*16);let t=v.held&&!xt.crouch,e=xt.push&&!v.pushed;if(v.pushed=xt.push,v.steer+=(xt.steer-v.steer)*qi(9,i),xt.crouch?(v.c=Math.min(1,v.c+i/.3),(v.push>.5||v.push<.12)&&(v.push=-1)):t||(v.c=Math.max(0,v.c-i/.25)),v.held=xt.crouch,v.mode==="ground"){let o=v.steer*3.3*Math.min(1,v.v)/(1+v.v*.42);v.h+=o*i,v.th=v.h,v.lean+=(Math.atan(v.v*o/gs)-v.lean)*qi(12,i);let c=v.y<-.05?.28:.12;v.coast||(v.v=Math.max(0,v.v-(c+.009*v.v*v.v)*i));{let f=tu(v.x,v.z);v.sur=f?f.k==="roof"?"tin":"wood":"",v.up=f?-Math.cos(v.th)*(f.y1-f.y0)/(f.z1-f.z0):0,v.up>0?v.v>3.2&&(v.v=Math.max(3.2,v.v-gs*.3*v.up*i)):v.up<0&&v.v>.3&&v.v<8&&(v.v-=gs*.45*v.up*i)}if(v.push<0&&(v.rest+=i,xt.push&&!xt.crouch&&!v.man&&v.landT>.18&&(e||v.rest>(v.v<2.2?.15:1.7))&&v.v<6.6&&(v.push=0)),v.push>=0){let f=v.push;v.push+=i/.92,f<.2&&v.push>=.2&&Si("push"),v.push>.2&&v.push<.52&&(v.v+=3.7*Math.max(0,1-v.v/8.2)*i/(.32*.92)),v.push>=1&&(v.push=-1,v.rest=0)}v.brake+=((xt.brake&&v.push<0&&!xt.crouch?1:0)-v.brake)*qi(12,i),v.v=Math.max(0,v.v-3.4*v.brake*i);let h=v.push<0&&!xt.crouch&&v.brake<.1&&v.v>.8?xt.on.down?1:xt.on.up?-1:0:0;if(!v.man&&h&&v.landT>.02&&(v.man=h,v.manT=0),v.man){let f=Math.abs(v.tilt),l=h===v.man;v.manT+=i;let u=l?f<.2?1.5:.32:-.55;v.tilt=v.man*Math.max(0,Math.min(.42,f+u*i)),f>.4&&(v.v=Math.max(0,v.v-3*i)),!l&&v.tilt===0&&(v.manT>.6&&v.combo.push(v.man>0?"manual":"nose manual"),v.man=0,v.landT=.1,Si("land"))}else v.tilt*=Math.exp(-i*14);v.combo.length&&!v.man&&v.landT>.3&&!xt.crouch&&(v.last=v.combo.join(" + "),v.combo=[]),t&&(v.man&&v.manT>.6&&v.combo.push(v.man>0?"manual":"nose manual"),v.brake=0,Jd(1))}else if(v.mode==="air"){if(v.airT+=i,v.vy-=gs*i,v.y+=v.vy*i,v.lean*=Math.exp(-i*6),v.tilt*=Math.exp(-i*10),v.popped&&!v.trick&&v.airT>.045&&v.airT<.13){let o=wy();o&&(v.trick=o,Si("flick"))}if(v.popped&&!v.spin&&!v.unwind&&v.airT<.13&&xt.spin&&(v.spin=xt.spin),v.spin){let o=Math.min(1,v.airT/_y),c=v.spin*Xi*(o*.6+.4*o*o*(3-2*o));v.h+=c-v.spun,v.spun=c}else if(v.unwind)Ty(i);else{let o=v.h+v.steer*1.5*i;Math.abs(Dr(o-v.th))<.45&&(v.h=o)}if(v.trick){let o=v.turn;v.turn=Math.min(1,Math.max(0,(v.airT-yy)/ac[v.trick].t)),o<1&&v.turn>=1&&Si("catch")}}else if(v.mode==="grind"){let o=v.edge;v.v=Math.max(0,v.v-(v.slide?1.5:1.1)*i);let c=Math.atan2(o.ux*v.dir,-o.uz*v.dir),h=c+v.slide*Xi/2;v.th=c,v.h+=Dr(h-v.h)*qi(16,i),v.lean*=Math.exp(-i*8);let f=v.combo[v.combo.length-1],l=f==="5-0"?.19:f==="nosegrind"?-.19:0;v.tilt+=(l-v.tilt)*qi(14,i),v.y+=(o.y-(v.slide?.081:.014)-v.y)*qi(30,i);let u=v.x-(o.ax+o.ux*v.along),d=v.z-(o.az+o.uz*v.along);u+=(v.offX-u)*qi(18,i),d+=(v.offZ-d)*qi(18,i),v.along+=v.dir*v.v*i,v.x=o.ax+o.ux*v.along+u,v.z=o.az+o.uz*v.along+d,v.side=Math.abs(xt.steer)>.5?v.side+i:0;let m=v.side>.16,x=v.along<-.1||v.along>o.len+.1;if(t||m||x||v.v<.3){let g=Math.sign(xt.steer),p=v.slide;v.edge=null,v.slide=0,v.y=o.y+(p?0:.03),m&&(v.th+=g*.22,v.x+=Math.cos(v.th)*g*.06,v.z+=Math.sin(v.th)*g*.06,p||(v.h=v.th)),t?Jd(.85):oc(m?1.1:p?1:.5,!1),v.unwind=!!p,v.side=0}else jd();if(v.mode==="grind"){Qd();return}}let n=Math.sin(v.th),s=-Math.cos(v.th),r=v.x+n*v.v*i,a=v.z+s*v.v*i;if(v.mode==="ground"){let o=jt(r,a),c=r+n*.2,h=a+s*.2,f=Math.max(o,jt(c,h)),l=Math.max(Math.abs(Lr(r,a)),Math.abs(Lr(c,h)));if(f>v.y+.035+l*.26){if(v.v>1){ks(f>v.y+.7?"wall":"kerb");return}v.v=0;return}o<v.y-.02-l*v.v*i*1.3?oc(Math.max(0,v.up)*v.v,!1):v.y=o}else if(v.mode==="air"){let o=jt(r,a);if(v.popped&&v.vy<.3&&(!v.trick||v.turn>.9))for(let c of Qh){let h=v.y-c.y;if(h<-.05||h>.065)continue;let f=r-c.ax,l=a-c.az,u=f*c.ux+l*c.uz;if(u<0||u>c.len)continue;let d=f*c.uz-l*c.ux,m=n*c.ux+s*c.uz;if(Math.abs(d)>(c.rail?.2:.17)||Math.abs(m)<.86)continue;let x=v.spin&&Math.abs(v.spun)>.8*Xi,g=x?0:v.spin||xt.spin,p=Kd();p&&v.combo.push(p),v.dir=Math.sign(m),v.th=Math.atan2(c.ux*v.dir,-c.uz*v.dir),v.slide=g,v.offX=v.offZ=0;let S=xt.on.down?"5-0":xt.on.up?"nosegrind":"50-50";if(g){let b=v.th+g*Xi/2,y=Math.sin(b),C=-Math.cos(b),w=0;c.rail?w=xt.on.up?1:xt.on.down?-1:0:w=y*c.nx+C*c.nz<0?1:-1,S=w>0?"noseslide":w<0?"tailslide":"boardslide",v.offX=-w*y*.285,v.offZ=-w*C*.285}v.combo.push(S),v.mode="grind",v.edge=c,v.along=u,v.side=0,v.vy=0,v.landT=0,v.landHit=.5,v.unwind=!1,Si(g?"slide":"grind"),v.x=r,v.z=a;return}if(o>v.y+.06&&jt(v.x,v.z)<o-.03&&!v.unwind){ks("edge");return}if(v.y<=o&&v.vy<=0){let c=-v.vy;if(v.y=o,c>7&&!v.popped){ks("a long way down");return}if(v.trick&&v.turn<.9){ks("not round in time");return}if(v.spin&&Math.abs(v.spun)<.8*Xi){ks("not round in time");return}v.landHit=Math.min(1,c/3.2);let h=v.popped&&!v.trick&&!v.spin,f=Kd();if(f?v.combo.push(f):h&&!v.combo.length&&v.combo.push("ollie"),v.v*=Math.max(.7,Math.cos(Dr(v.h-v.th))),Sy(v.th),v.mode="ground",v.vy=0,v.landT=0,v.unwind=!1,Wd(r,a)&&v.v>.8){let l=v.landHit;oc(Math.min(3.5,1.9+c*.5),!0),v.power=.6,v.landHit=l,v.combo.push("bounce"),Si("boing")}else Si("land")}}if(v.x=r,v.z=a,jd(),v.mode!=="slam"){if(wi(v.x,v.z)){let o=v.x-n*v.v*i,c=v.z-s*v.v*i,h=!wi(o,v.z),f=v.v*Math.abs(h?n:s);if(h?v.x=o:v.z=c,f>1){ks("wall");return}v.v*=.97}Qd()}}var Ty=i=>{v.h+=Dr(v.th-v.h)*qi(13,i)},Qd=()=>{if(v.z<vn||v.z>Nn){let i=v.spot;v.spot={x:v.x,z:v.z<vn?vn+3:Nn-3,h:v.z<vn?Xi:0,v:3},xo(),v.spot=i,v.again=v.take}},jd=()=>{for(let i of Le){let t=v.x-i.x,e=v.z-i.z;if(Math.abs(t)>4||Math.abs(e)>4)continue;let n=Math.hypot(t,e),s=i.r+(v.mode==="grind"?.1:.17);if(n<s&&v.y<i.h){if(v.v>1.2){ks("post");return}v.v=0,v.x=i.x+t/n*s,v.z=i.z+e/n*s}}};var ip=Math.PI;var sp=6;var Ay=8;var Vs=13;var cc=(i,t,e,n,s,r,a,o=18)=>Gi(new Ns(1,o,Math.ceil(o*.7)).scale(i,t,e).translate(n,s,r),a);var Ey=(i,t,e,n,s)=>{let r=Zd(i,t,e,n),a=r.attributes.vc.array;for(let o=0;o<a.length;o+=2)a[o]=s;return r};var Ry=()=>Xa([ds(.3,.03,.3,0,.015,0,Vs),Gi(new _i(.022,.115,.46,20).translate(0,.26,0),Ay),Gi(new _i(.062,.083,.1,20,1,!0).translate(0,.29,0).scale(1.03,1,1.03),sp)]),np=(i=sp,t=15,e=16)=>({body:Xa([cc(.065,.062,.15,0,.17,0,i,12),cc(.043,.043,.05,0,.27,-.115,i,10),Ey([0,.2,-.08],[0,.26,-.11],.045,.036,i),Gi(new Da(.014,.06,6).rotateX(-ip/2).translate(0,.262,-.185),e),ds(.07,.012,.11,0,.18,.18,Vs),ds(.008,.11,.008,-.025,.055,.01,e),ds(.008,.11,.008,.025,.055,.01,e),ds(.03,.006,.045,-.025,.003,-.01,e),ds(.03,.006,.045,.025,.003,-.01,e),cc(.007,.007,.007,.034,.282,-.14,Vs,5),cc(.007,.007,.007,-.034,.282,-.14,Vs,5)]),wing:(()=>{let n=[0,0,-.07,.22,.02,-.09,.5,0,.02,.3,.005,.06,0,0,.09],s=new ce;return s.setAttribute("position",new oe(n,3)),s.setIndex([0,1,4,1,3,4,1,2,3]),s.computeVertexNormals(),Gi(s,t)})()}),Cy=[[-12,-6,9,7,0],[-12,-6,10.5,9,1.2],[-11,-8,8.2,6,3.4],[-17,34,24,9,0],[-17,34,27,12,2.2],[-15,-60,15,13,1],[-13,-62,17,10,4],[-18,-120,14,9,2],[-18,-196,13,6,0],[-18,-196,14.5,8,3],[-10,-250,9,12,1],[-14,-256,11,9,4]],lc=class{constructor(t,e){et(this,"cones",[]);et(this,"gulls",[]);et(this,"take",-1);let n=Ry(),s=np(),r=np(Vs,Vs,Vs);for(let[a,o]of Gd){let c=t(n);this.cones.push({m:c,x:a,z:o,p:c.position,v:new z,w:new z,on:!1})}[...Hd,...Cy.map(a=>[a[0],a[1],a[2],a[3],a[4]])].forEach(([a,o,c,h,f],l)=>{let u=h?l%3?r:s:(c||0)>3&&c<4||a<-5?r:s,d=new Ke;e.add(d);let m=[1,-1].map(x=>{let g=new Ke;g.position.set(x*.04,.2,-.02);let p=t(u.wing,g);return p.scale.x=x,d.add(g),g});t(u.body,d),this.gulls.push({o:d,wings:m,x:a,z:o,y:c||0,s:l*1.7,fly:-1,v:new z,h:l*2.3,ring:h,t:f||0})}),this.reset()}reset(){for(let t of this.cones)t.p.set(t.x,jt(t.x,t.z),t.z),t.m.quaternion.identity(),t.on=!1,t.v.set(0,0,0);for(let t of this.gulls)t.fly=-1,t.o.position.set(t.x,t.y||jt(t.x,t.z),t.z),t.o.visible=!0}step(t,e){this.take!==v.take&&(this.take=v.take,v.again!==v.take&&this.reset());let n=Math.sin(v.th),s=-Math.cos(v.th),r=new be,a=new z;for(let o of this.cones){if(Math.abs(o.p.z-e.z)>14)continue;let c=o.p.x-e.x,h=o.p.z-e.z;if(Math.hypot(c,h)<.33&&e.y<o.p.y+.42&&!o.on&&v.v>.5){o.on=!0;let d=Math.sign(c*-s+h*n)||1;o.v.set(n*v.v*1.05-s*d*1.3,1.5+v.v*.22,s*v.v*1.05+n*d*1.3),o.w.set(s*9,d*4,-n*9),nn.push("cone")}if(!o.on)continue;o.v.y-=9.81*t,o.p.addScaledVector(o.v,t);let l=o.w.length();l>.05&&o.m.quaternion.premultiply(r.setFromAxisAngle(a.copy(o.w).divideScalar(l),l*t)).normalize(),a.set(0,1,0).applyQuaternion(o.m.quaternion);let u=jt(o.p.x,o.p.z)+.11*(1-Math.abs(a.y))+(a.y<0?.46*-a.y:0);if(o.p.y<u){o.p.y=u,o.v.y<-.6?(o.v.y*=-.38,nn.push("tock")):o.v.y=0,o.v.x*=1-3.2*t,o.v.z*=1-3.2*t,o.w.multiplyScalar(1-5*t);let d=new z(a.x,0,a.z);d.lengthSq()>.001&&o.w.addScaledVector(a.clone().cross(d.normalize()),t*30*Math.abs(a.y)),o.v.length()<.06&&o.v.set(0,0,0)}}for(let o of this.gulls){let c=o.o.position;if(o.ring){o.t+=t*(3.1+.5*Math.sin(o.h))/o.ring;let u=Math.cos(o.t),d=Math.sin(o.t),m=Math.max(0,Math.sin(o.t*2.3+o.h));c.set(o.x+u*o.ring,o.y+Math.sin(o.t*1.7+o.h)*1.3,o.z+d*o.ring*1.3),o.o.rotation.set(0,-o.t+ip,-.28,"YXZ");let x=Math.sin(v.t*13+o.h)*.6*m+.12;o.wings.forEach((g,p)=>g.rotation.set(0,0,(p?-1:1)*x,"YXZ"));continue}if(Math.abs(c.z-e.z)>40)continue;o.s+=t;let h=c.x-e.x,f=c.z-e.z,l=Math.hypot(h,f);if(o.fly<0){let u=Math.pow(Math.max(0,Math.sin(o.s*2.1+o.h)),6);o.o.rotation.set(-u*.75,o.h+Math.sin(o.s*.4)*.8,0,"YXZ"),o.wings.forEach((d,m)=>d.rotation.set(0,(m?1:-1)*1.35,(m?1:-1)*-.25,"YXZ")),l<2.3&&(!o.y||Math.abs(e.y-o.y)<1)&&v.v>.4&&(o.fly=0,o.v.set(h/l*1.6+n*1.8+Math.sin(o.h)*.8,2+Math.sin(o.h*3)*.5,f/l*1.6+s*2.4),nn.push("gull"))}else{o.fly+=t,o.v.y+=(1.6-o.v.y)*t,o.v.x*=1+.25*t,o.v.z*=1+.25*t,c.addScaledVector(o.v,t),o.o.rotation.set(.25,Math.atan2(-o.v.x,-o.v.z),0,"YXZ");let u=Math.sin(o.fly*24+o.h)*.85;o.wings.forEach((d,m)=>d.rotation.set(0,0,(m?-1:1)*(u+.15),"YXZ")),o.fly>9&&(o.o.visible=!1)}}}};var nu=520,hc=420,rp=30,fc=i=>i-Math.floor(i),An=i=>fc(Math.sin(i*127.1+11.7)*43758.5453),uc=(i,t)=>{let e=fc(i*.1031),n=fc(t*.1031),s=e,r=e*(n+33.33)+n*(s+33.33)+s*(e+33.33);return e+=r,n+=r,s+=r,fc((e+n)*s)},Py=(i,t,e)=>{let n=Math.floor(i),s=Math.floor(t),r=i-n,a=t-s,o=r*r*(3-2*r),c=a*a*(3-2*a),h=m=>(m%e+e)%e,f=uc(h(n),h(s)),l=uc(h(n+1),h(s)),u=uc(h(n),h(s+1)),d=uc(h(n+1),h(s+1));return(f+(l-f)*o)*(1-c)+(u+(d-u)*o)*c},op=(i,t,e,n=32)=>{let s=0,r=.5;for(let a=0;a<e;a++)s+=r*Py(i,t,n),i*=2,t*=2,n*=2,r*=.5;return s},ap=(i,t,e)=>e<.02?0:Math.min(1,Math.max(0,(op(i*.32+20,t*.32+20,5)*.78+op(i*1.7+5,t*1.7+5,4)*.34-.05-(.8-.26*e))/.035)),dc=class{constructor(){et(this,"g",new ce);et(this,"p");et(this,"n");et(this,"vc");et(this,"fly",[]);et(this,"next",0);et(this,"lit",[]);et(this,"due",0);et(this,"was","");et(this,"go",[0,0]);et(this,"big",1);et(this,"t",0);let t=(nu+hc)*3+rp*12;this.p=new Float32Array(t*3),this.n=new Float32Array(t*3),this.vc=new Float32Array(t*2);let e=0,n=(s,r)=>{for(let a=0;a<r;a++)this.vc[e*2]=s,this.vc[e*2+1]=.5,e++};for(let s=0;s<nu;s++)n(An(s+3)<.55?22:23,3);for(let s=0;s<hc;s++)n(s%5<3?24:21,3),this.fly.push({p:[0,-9,0],v:[0,0,0],t:0,r:0,m:s%5<3?0:1});for(let s=0;s<rp;s++){let r=s%3===0?25:s%3===1?26:27;n(r,12);let a=r===27?.035+.03*An(s):r===26?.07+.04*An(s):.1+.05*An(s);this.lit.push({x:0,y:-9,z:1e4,vx:0,vy:0,vz:0,a:An(s+50)*6.28,b:0,c:0,w:a,h:a*(1.1+.4*An(s+9)),k:.4+An(s+77),bend:.15+.5*An(s+31)})}this.g.setAttribute("position",new Kt(this.p,3).setUsage(Os)),this.g.setAttribute("normal",new Kt(this.n,3).setUsage(Os)),this.g.setAttribute("vc",new Kt(this.vc,2))}throw(t,e,n,s,r,a,o,c){for(let h=0;h<hc;h++){let f=this.fly[this.next=(this.next+1)%hc];if(f.m===t){f.p=[e,n,s],f.v=[r,a,o],f.t=.75,f.r=c;return}}}step(t,e,n,s){this.t+=t;let r=this.t;if(t<=0)return;let a=this.was==="air"&&v.mode==="ground";this.was=v.mode,this.go=[Math.sin(v.th)*v.v,-Math.cos(v.th)*v.v];let o=Math.sin(v.th),c=-Math.cos(v.th),h=()=>An(this.due+=1.37),f=v.mode==="ground";if(f&&v.v>1.1){let l=n[Math.floor(h()*4)%4],u=ap(l.x,l.z,s),d=s>.02?.3*s+u*1.4:.03;for(let m=0;m<8;m++)if(h()<d*v.v*t*60*.22){let x=(h()-.5)*2,g=.35+h()*(.5+u*1.1),p=-.15-h()*.35;this.throw(s>.02?0:1,l.x,l.y-.025+h()*.02,l.z,o*v.v*(.55+p)+c*x*(.35+u*.7),g*Math.min(1.3,v.v/4),c*v.v*(.55+p)-o*x*(.35+u*.7),.0032+.0052*h())}}if(a||f&&xt.brake&&v.v>1&&h()<t*50)for(let l=0;l<(a?44:1);l++){let u=n[l%4],d=h()*6.28,m=ap(u.x,u.z,s),x=.3+h()*(.8+m);this.throw(s>.02&&h()<.5+m?0:1,u.x,u.y-.02,u.z,o*v.v*.6+Math.cos(d)*x,.4+h()*(.7+m),c*v.v*.6+Math.sin(d)*x,.003+.005*h())}for(let l of this.fly)if(!(l.t<=0)){l.t-=t,l.v[1]-=9.81*t;for(let u=0;u<3;u++)l.p[u]+=l.v[u]*t;l.v[1]<0&&l.p[1]<jt(l.p[0],l.p[2])+.004&&(l.t=0)}this.lit.forEach((l,u)=>{let d=l.x-e.x,m=l.z-e.z,x=Math.hypot(d,m),g=d*o+m*c;if(x>30||g<-9){let M=l.z>9e3,_=M?-4+h()*28:15+h()*13,T=(h()-.5)*18;l.x=Math.max(-36,Math.min(8.4,e.x+o*_-c*T)),l.z=e.z+c*_+o*T,l.vx=l.vz=l.vy=0;let D={x:l.x,z:l.z};fi(D,.3),l.x=D.x,l.z=D.z,l.y=jt(l.x,l.z),l.b=l.c=0;return}let p=Math.max(0,Math.sin(r*.41+l.x*.11+l.z*.06)+.6*Math.sin(r*1.13+l.z*.2)-.55+.3*An(u)),S=jt(l.x,l.z),b=l.y<S+.012,y=.55*p*l.k,C=2.3*p*l.k;x<.75&&v.v>1.5&&(l.vy=Math.max(l.vy,.9*l.k),y+=d/x*2,C+=m/x*2+c*v.v*.5);let w=1-Math.exp(-t*(b?2.2:1.3));l.vx+=(y-l.vx)*w,l.vz+=(C-l.vz)*w;let A=Math.hypot(l.vx,l.vz);if(A<.22&&b){l.vx=l.vz=0;let M=Math.exp(-t*9);l.b=Math.round(l.b/Math.PI)*Math.PI*(1-M)+l.b*M,l.y=S+.004;return}b&&A>.5&&h()<t*5&&(l.vy=.25+.5*A*h()),l.vy-=3.2*t,l.y=Math.max(S+.004,l.y+l.vy*t),l.y<=S+.0041&&l.vy<0&&(l.vy=0),l.b+=A*t*(b?5:8)*l.k,l.a+=t*A*(l.k-.8);let I={x:l.x+l.vx*t,z:l.z+l.vz*t};fi(I,.15),l.x=I.x,l.z=I.z})}face(t,e,n,s,r){let{p:a,n:o}=this,c=0,h=(f,l,u,d,m,x=1)=>{for(let g=0;g<3;g++){let p=m+g*2.094,S=Math.cos(p)*d,b=Math.sin(p)*d*x;a[c]=f+e.x*S+n.x*b,o[c]=e.y*-.3,a[c+1]=l+e.y*S+n.y*b,o[c+1]=.9,a[c+2]=u+e.z*S+n.z*b,o[c+2]=.3,c+=3}};for(let f=0;f<nu;f++){let l=An(f*3+1),u=An(f*3+2),d=An(f*3+3),m=11,x=5.5;if(An(f+900)>s*.62){h(0,-99,0,0,0);continue}let g=(A,I,M)=>{let _=A-I+M*.5;return _-M*Math.floor(_/M)-M*.5+I},p=g(l*m+Math.sin(r*.5+u*40)*.5+r*.22,t.x,m),S=g(u*x-r*(.16+l*.22)+Math.sin(r*1.3+d*30)*.06,t.y+1.5,x),b=g(d*m+Math.cos(r*.43+l*40)*.5+r*.5,t.z,m),y=Math.hypot(p-t.x,S-t.y,b-t.z),C=Math.min(1,Math.max(0,(y-.3)/1.4)),w=r*(1.2+3*l)+f;h(p,S<.01?-99:S,b,(.0048+.0125*d*d)*C*this.big,w,.35+.65*Math.abs(Math.sin(w*.7)))}for(let f of this.fly)if(f.t<=0)h(0,-99,0,0,0);else{let l=Math.hypot(f.p[0]-t.x,f.p[1]-t.y,f.p[2]-t.z),u=f.r*this.big*Math.min(1,Math.max(.3,l/.6));if(f.m){h(f.p[0],f.p[1],f.p[2],u*.8,f.t*20);continue}let d=[f.v[0]-this.go[0],f.v[1],f.v[2]-this.go[1]],m=d[0]*e.x+d[1]*e.y+d[2]*e.z,x=d[0]*n.x+d[1]*n.y+d[2]*n.z,g=Math.hypot(m,x)||1,p=-x/g*u*.45,S=m/g*u*.45,b=.016;for(let[y,C,w]of[[0,p,S],[0,-p,-S],[b,0,0]])a[c]=f.p[0]-d[0]*y+e.x*C+n.x*w,a[c+1]=f.p[1]-d[1]*y+e.y*C+n.y*w,a[c+2]=f.p[2]-d[2]*y+e.z*C+n.z*w,o[c]=0,o[c+1]=1,o[c+2]=0,c+=3}for(let f of this.lit){let l=Math.cos(f.a),u=Math.sin(f.a),d=Math.cos(f.b),m=Math.sin(f.b),x=(A,I)=>{let M=f.bend*A*A*f.w*1.4+.3*f.bend*I*I*f.w,_=A*f.w*.5,T=I*f.h*.5,D=M*d-T*m,P=M*m+T*d;return[f.x+_*l+P*u,f.y+Math.abs(m)*f.h*.5+D*Math.sign(d||1)+.002,f.z-_*u+P*l]},g=(A,I,M)=>{let _=[I[0]-A[0],I[1]-A[1],I[2]-A[2]],T=[M[0]-A[0],M[1]-A[1],M[2]-A[2]],D=_[1]*T[2]-_[2]*T[1],P=_[2]*T[0]-_[0]*T[2],U=_[0]*T[1]-_[1]*T[0],F=(Math.hypot(D,P,U)||1)*(P<0?-1:1);D/=F,P/=F,U/=F;for(let O of[A,I,M])a[c]=O[0],a[c+1]=O[1],a[c+2]=O[2],o[c]=D,o[c+1]=P,o[c+2]=U,c+=3},p=x(-1,-1),S=x(0,-1),b=x(1,-.85),y=x(-.92,1),C=x(.1,1.05),w=x(1,.9);g(p,y,S),g(S,y,C),g(S,C,b),g(b,C,w)}this.g.attributes.position.needsUpdate=this.g.attributes.normal.needsUpdate=!0}};var iu=i=>i-Math.floor(i),Iy=i=>{let t=iu(i*.1031);return t*=t+33.33,t*=t+t,iu(t)};var Ly=[[.035,.09,.06],[.16,.025,.022],[.022,.035,.085],[.3,.27,.2],[.028,.028,.03],[.32,.17,.03],[.1,.032,.06],[.05,.13,.15],[.34,.33,.31],[.13,.075,.04],[.022,.055,.035],[.24,.035,.03],[.035,.06,.13],[.2,.19,.17],[.05,.045,.04],[.33,.24,.05]],pc=(i,t,e)=>i.map((n,s)=>n+(t[s]-n)*e),Dy={1:[.78,.5,.035],2:[.42,.42,.41],3:[.46,.045,.04],4:[.6,.58,.54],5:[.58,.03,.026],6:[.76,.75,.72],7:[.045,.11,.042],8:[.82,.17,.02],10:[.48,.36,.22],11:[.05,.36,.37],12:[.7,.2,.33],13:[.022,.022,.022],14:[.66,.4,.28],15:[.36,.38,.41],16:[.8,.48,.05],17:[.8,.6,.2],18:[.8,.2,.015],19:[.85,.62,.16],20:[.1,.23,.15],21:[.1,.075,.055],22:[.34,.33,.32],23:[.03,.029,.028],24:[.46,.48,.52],25:[.5,.47,.41],26:[.17,.095,.04],27:[.3,.31,.33]},cp=[[.42,.385,.435],[.095,.055,.15],[.66,.36,.035],[.03,.03,.031],[0,0,0],[.1,.08,.06],[.08,.05,.12],[.66,.36,.035],[.022,.021,.02],[.42,.41,.38],[.23,.19,.14],[.36,.37,.36],[.25,.24,.23],[.25,.25,.245]],lp=(i,t,e,n)=>{let s=iu(e),r=Math.floor(e)%16,a=(Math.round(t)%20+20)%20,o;if(i===0)o=t>.5?[5,.3,.28,.25,0]:[5,.5,.47,.42,0];else if(i===1)o=[8,.3,.295,.285,.3];else if(i===4){let c=Iy(t*1.7);o=c>.62?[1,.2,.125,.1,0]:[4,...pc([.24,.22,.19],[.34,.32,.29],c),0]}else if(i===5)o=[0,.095,.082,.066,0];else if(i===6)o=[0,.032,.036,.034,.5];else if(i===7)o=[n<4.72?7:6,.38,.37,.355,0];else if(i===12)o=[0,.3,.3,.31,.8];else if(i===11)o=[0,.03,.028,.02,1];else if(i===13)o=[0,...Dy[Math.round(t)]||[.3,.3,.3],[1,2,8,11,12,19,24].includes(Math.round(t))?.5:0];else if(i===10)o=t<.5?[3,.42,.425,.43,.1]:t<1.5?[8,.15,.073,.06,.5]:t<4.5?[14,.22,.17,.09,0]:t<5.5?[4,.33,.325,.316,.2]:[0,.05,.045,.04,.4];else if(i===14){let c=Ly[Math.floor(e)%16];a===0?o=r===0||r===3?[1,...r===3?pc([.27,.215,.14],[.33,.27,.19],s):pc([.21,.085,.055],[.29,.125,.08],s),0]:r===1?[2,...[[.46,.42,.33],[.36,.37,.36],[.42,.3,.23],[.3,.35,.36],[.5,.49,.45]][Math.floor(s*5.5)%5],0]:r===2?[3,.33,.322,.305,0]:[4,.29,.285,.27,0]:a===1?o=[5,...pc([.4,.385,.35],[.29,.28,.26],s),0]:a===4||a===9?o=[0,...c,.5]:a===11?o=[0,...c.map(h=>h*1.2+.04),0]:a===5?o=[0,.44,.43,.4,.2]:a===6?o=[10,.075,.08,.09,.3]:a===7?o=[0,.035,.037,.036,.4]:a===8?o=[11,.27,.28,.28,.3]:o=[0,.24,.11,.07,0]}else if(i===17){let c=Math.round(t);o=[30+c,...cp[c]||cp[0],[0,1,2,7,11,13].includes(c)?.35:0]}else o=[0,.3,.3,.3,0];return o};var Uy=["THE WET GULL","GRAND FRYERS","DAMP & SONS","LAST BUS BAR","CURTAINS CURTAINS","NO BOTHER TRAVEL","SLIGHTLY USED","LUCKY SEVENS","THE OTHER CHIPPER","GRAND SO CAFE","HALF PRICE HATS","SOUND OUT RECORDS","MIND YOUR STEP SHOES","BIG COAT LITTLE COAT","CLOSING DOWN SINCE 91","PHONE CARDS"];function hp(){let i=document.createElement("canvas");i.width=i.height=2048;let t=i.getContext("2d");t.fillStyle="#000",t.fillRect(0,0,2048,2048),t.fillStyle="#fff",t.textAlign="center",t.textBaseline="middle";let e=["bold 92px Georgia, serif",'900 88px "Arial Black", Arial, sans-serif',"italic bold 96px Georgia, serif",'bold 92px "Trebuchet MS", Arial, sans-serif'];return Uy.forEach((n,s)=>{t.font=e[s%4],t.fillText(n,512+s%2*1024,Math.floor(s/2)*256+128,940)}),i}var Ur=0,up=1,yo=2,_o=3,fp=4,su=5,mc=6,ru=7,Nr=8,dp=9;var Ny=11,zy=12,Gs=13,au=41,mt=()=>(au=au*16807%2147483647)/2147483647,vs=(i,t)=>[i[0]-t[0],i[1]-t[1],i[2]-t[2]],bo=(i,t)=>[i[1]*t[2]-i[2]*t[1],i[2]*t[0]-i[0]*t[2],i[0]*t[1]-i[1]*t[0]],wo=class{constructor(){et(this,"p",[]);et(this,"n",[]);et(this,"c",[]);et(this,"r",[]);et(this,"i",[]);et(this,"bend",t=>t)}quad(t,e,n=0,s,r=[0,0,1,0,1,1,0,1],a){let o=t.map(this.bend),c=this.p.length/3,h=bo(vs(o[1],o[0]),vs(o[3],o[0]));Math.hypot(...h)<1e-9&&(h=bo(vs(o[2],o[1]),vs(o[3],o[1])));let f=Math.hypot(...h)||1,l=s&&h[0]*s[0]+h[1]*s[1]+h[2]*s[2]<0?-1:1;o.forEach((u,d)=>{this.p.push(...u);let m=a?a[d]:h.map(x=>x/f*l);this.n.push(...m),this.c.push(e,n),this.r.push(r[d*2],r[d*2+1],n)}),this.i.push(c,c+1,c+2,c,c+2,c+3)}box(t,e,n,s,r,a,o,c=mt(),h){let f=h||(m=>m),l=(m,x,g)=>f([m,x,g]),u=l((t+e)/2,(n+s)/2,(r+a)/2),d=m=>{let x=[0,1,2].map(g=>(m[0][g]+m[2][g])/2);this.quad(m,o,c,vs(x,u))};d([l(t,n,r),l(t,n,a),l(t,s,a),l(t,s,r)]),d([l(e,n,r),l(e,n,a),l(e,s,a),l(e,s,r)]),d([l(t,s,r),l(e,s,r),l(e,s,a),l(t,s,a)]),d([l(t,n,r),l(e,n,r),l(e,n,a),l(t,n,a)]),d([l(t,n,r),l(e,n,r),l(e,s,r),l(t,s,r)]),d([l(t,n,a),l(e,n,a),l(e,s,a),l(t,s,a)])}bar(t,e,n,s,r=6,a=mt()){let o=vs(e,t),c=Math.hypot(...o),h=o.map(m=>m/c),f=Math.abs(h[1])>.9?[1,0,0]:[0,1,0],l=bo(h,f),u=Math.hypot(...l);l=l.map(m=>m/u);let d=bo(h,l);for(let m=0;m<r;m++){let x=b=>{let y=b/r*6.2832,C=Math.cos(y),w=Math.sin(y);return l.map((A,I)=>A*C+d[I]*w)},g=x(m),p=x(m+1),S=(b,y)=>b.map((C,w)=>C+y[w]*n);this.quad([S(t,g),S(t,p),S(e,p),S(e,g)],s,a,g,void 0,[g,p,p,g])}}done(){let t=new ce;return t.setAttribute("position",new oe(this.p,3)),t.setAttribute("normal",new oe(this.n,3)),t.setAttribute("vc",new oe(this.c,2)),t.setAttribute("rp",new oe(this.r,3)),t.setIndex(this.i),t}},Mo=i=>i>=en.dip?0:(i-en.dip)*(3.3-2.67)/(en.dip+23.4),Ti=[[.8,6],[-5.7,.3],[-12.2,-6.2],[-17.5,-12.7],[-25,-18]],Vt={low:.06,floor:.24,belt:.86,sill:.99,top:2.34,band:2.52},ou=1.2,Fy=.06,zn=[[1.2,Vt.band],[1.195,2.72],[1.165,2.92],[1.09,3.1],[.96,3.23],[.78,3.285],[.5,3.3]];function cu(){let i=new wo,t=new wo,e=0,n=u=>Qe+u,s=0,r=0;i.bend=t.bend=u=>{let d=u[2]-s;return[u[0]+d*r,u[1]+Mo(u[2]),u[2]]};let a=(u,d)=>{e++,t.quad(u,fp,e+.5,d)},o=(u,d,m=Ur)=>{for(let x of[-1,1])for(let g=0;g+1<zn.length;g++){let[p,S]=zn[g],[b,y]=zn[g+1],C=g?[zn[g+1][1]-zn[g-1][1],zn[g-1][0]-zn[g+1][0]]:[1,0],w=Math.min(zn.length-1,g+2),A=g+2>zn.length-1?[0,1]:[zn[w][1]-zn[g][1],zn[g][0]-zn[w][0]],I=M=>{let _=Math.hypot(...M);return[x*M[0]/_,M[1]/_,0]};i.quad([[n(x*p),S,u],[n(x*p),S,d],[n(x*b),y,d],[n(x*b),y,u]],m,.5,void 0,void 0,[I(C),I(C),I(A),I(A)])}i.quad([[n(-.5),3.3,u],[n(.5),3.3,u],[n(.5),3.3,d],[n(-.5),3.3,d]],m,.5,[0,1,0])},c=(u,d,m)=>{let x=n(d*.7),g=(mt()-.5)*.1;if(mt()<.16){i.box(x-.24,x+.24,.3,.42,u-.5,u-.02,mc,mt(),S=>[S[0]+d*-.3,S[1],S[2]]);return}i.box(x-.4,x+.4,.58,.68,u-.21,u+.21,mc),i.box(x-.4,x+.4,.66,1.24,u+m*.2-.035,u+m*.2+.035,mc,mt(),S=>[S[0],S[1],S[2]+(S[1]-.66)*(m*.16+g)]),i.box(x-.3,x+.3,Vt.floor,.58,u-.03,u+.03,Nr),i.bar([x-d*.4,1.22,u+m*.3],[x-d*.4,1.36,u+m*.3],.016,ru,5)},h=(u,d)=>{i.box(n(-1.13),n(1.13),Vt.low+.06,Vt.floor,u,d,su,.5),i.quad([[n(-1.13),2.4,u],[n(1.13),2.4,u],[n(1.13),2.4,d],[n(-1.13),2.4,d]],dp,.5,[0,-1,0]);for(let m=u+.7;m<d;m+=1.55)for(let x of[-1,1])if(mt()<.8){let g=mt()<.2?.4:0;i.bar([n(x*.36),Vt.floor,m],[n(x*(.36-g)),2.4-g*.5,m+g],.017,ru,6)}for(let m of[-1,1])i.bar([n(m*.42),2.14,u+.2],[n(m*.42),2.14,d-.2],.015,ru,5);for(let m=0;m<2;m++){let x=u+.8+mt()*(d-u-1.6),g=(mt()-.5)*.8,p=.5+mt()*.7;i.box(n(g-.28),n(g+.28),2.36,2.38,x,x+1.2,dp,mt(),S=>[S[0],S[1]-(S[2]-x)*p,S[2]])}for(let m=0;m<9;m++)Oy(i,n((mt()-.5)*1.9),Vt.floor,u+mt()*(d-u),.12+mt()*.3,.03+mt()*.07)},f=(u,d,m)=>{let x=d,g=n(u*ou),p=n(u*(ou-Fy)),S=(y,C,w,A,I,M=0)=>i.box(Math.min(g,p)-(u<0?M:0),Math.max(g,p)+(u>0?M:0),w,A,y,C,I,.5),b=n(u*(ou-.03));for(let[y,C]of m){let w=x-C,A=x;if(x=w,y==="p"){S(w,A,Vt.low,Vt.top,Ur);continue}if(y==="w"){S(w,A,Vt.low,Vt.belt,Ur),S(w,A,Vt.belt,Vt.sill,yo,.004);let I=(w+A)/2,M=C>1.8?[[w,I-.02],[I+.02,A]]:[[w,A]];C>1.8&&S(I-.02,I+.02,Vt.sill,Vt.top,_o);for(let[_,T]of M)a([[b,Vt.sill,_],[b,Vt.sill,T],[b,Vt.top,T],[b,Vt.top,_]],[u,0,0])}if(y==="d"){let I=mt(),M=(w+A)/2;S(w,A,Vt.low,Vt.floor,yo,.004);for(let _ of[-1,1]){let T=I<.4?C*.42*(_>0?1:.8):I<.65&&_>0?.3:0,D=(_<0?w:M)+_*T,P=(_<0?M:A)+_*T,U=u*(T?.05:-.01),F=I>.85&&_>0?.16:0,O=q=>[q[0]+U+u*F*(q[1]-Vt.floor)*-.4,q[1],q[2]+F*(q[1]-1)],Z=(q,it,gt,wt)=>i.box(Math.min(b,b+u*.03),Math.max(b,b+u*.03),gt,wt,q,it,_o,.5,O);Z(D,D+.05,Vt.floor,Vt.top),Z(P-.05,P,Vt.floor,Vt.top),Z(D,P,Vt.floor,Vt.floor+.1),Z(D,P,Vt.top-.08,Vt.top),a([[b,Vt.floor+.1,D+.05],[b,Vt.floor+.1,P-.05],[b,Vt.top-.08,P-.05],[b,Vt.top-.08,D+.05]].map(O),[u,0,0])}}}},l=(u,d,m,x)=>{s=(u+d)/2,r=[0,.008,-.012,.01,-.004][x];let g=d-u,p=m.reduce((b,y)=>b+y[1],0),S=m.map(([b,y])=>[b,y*g/p]);for(let b of[-1,1])f(b,d,S),i.quad([[n(b*1.204),Vt.top,u],[n(b*1.204),Vt.top,d],[n(b*1.204),Vt.band-.05,d],[n(b*1.204),Vt.band-.05,u]],up,.5,[b,0,0]),i.quad([[n(b*1.206),Vt.band-.05,u],[n(b*1.206),Vt.band-.05,d],[n(b*1.206),Vt.band,d],[n(b*1.206),Vt.band,u]],yo,.5,[b,0,0]);o(u,d),h(u,d);for(let b=d-.9,y=0;b>u+.5;b-=1,y++)for(let C of[-1,1])S.reduce((A,[I,M])=>{let _=A.z-M;return I==="d"&&b<A.z+.25&&b>_-.25&&(A.hit=!0),A.z=_,A},{z:d,hit:!1}).hit||c(b,C,y%2?1:-1);i.box(n(-1),n(1),-.06,Vt.low+.06,u+.3,d-.3,Nr)};l(Ti[1][0],Ti[1][1],[["p",.2],["d",1.4],["w",2.6],["p",.12],["d",1.4],["p",.2]],1),l(Ti[2][0],Ti[2][1],[["p",.2],["w",1.3],["p",.1],["w",2.6],["p",.1],["w",1.3],["p",.2]],2),l(Ti[3][0],Ti[3][1],[["p",.15],["d",1.4],["w",1.7],["d",1.4],["p",.15]],3);for(let u=0;u<4;u++){let d=Ti[u][0],m=Ti[u+1][1],x=7;s=0,r=0;for(let g=0;g<x;g++){let p=m+(d-m)*g/x,S=m+(d-m)*(g+1)/x,b=g%2?1.1:1.15;for(let y of[-1,1])i.box(n(y>0?b-.05:-b),n(y>0?b:-b+.05),.12,2.95,p,S,_o);i.box(n(-1.08),n(1.08),g%2?3.12:3.2,g%2?3.24:3.285,p,S,_o)}i.box(n(-1.05),n(1.05),.1,Vt.floor,m,d,su,.5)}for(let u of[1,-1]){let d=u>0?en.n:en.s,m=d-u*2.5;s=0,r=0;let x=T=>d-u*T,g=18,p=[Vt.low,.32,.58,.8,.88,.99,1.02,1.5,2,2.45,2.72,2.95,3.12,3.24,3.3],S=T=>T<.62?.06+.1*Math.pow(Math.abs(T-.42)/.4,2):T<1?.08+(T-.62)*.55:.29+(T-1)*.62+Math.max(0,T-2.75)**2*1.6,b=T=>T>2.6?1.2-Math.pow((T-2.6)/.7,2.6)*.34:1.2-Math.max(0,.5-T)*.22,y=(T,D)=>{let P=Math.sin(T*Math.PI/2),U=Math.abs(P),F=b(D),O=S(D),Z=1-Math.pow(1-Math.pow(U,3.4),.5);return[n(P*F),D,x(O+(1.75-O*.5)*Z*.75+Math.pow(U,2)*.12)]},C=(T,D)=>{let U=vs(y(Math.min(.999,T+.01),D),y(Math.max(-.999,T-.01),D)),F=vs(y(T,Math.min(3.299,D+.01)),y(T,D-.01)),O=bo(U,F),Z=Math.hypot(...O)||1;O=O.map(it=>it/Z);let q=[T,.15,u];return O[0]*q[0]+O[1]*q[1]+O[2]*q[2]<0?O.map(it=>-it):O};for(let T=0;T+1<p.length;T++)for(let D=0;D<g;D++){let P=(D/g*2-1)*.985,U=((D+1)/g*2-1)*.985,F=p[T],O=p[T+1],Z=Math.abs((P+U)/2),q=[y(P,F),y(U,F),y(U,O),y(P,O)];F>=1.01&&O<=2.73&&Z<.64||i.quad(q,F>=.79&&O<=.995?yo:F>=.98&&O<=2.73?_o:Ur,.5,void 0,void 0,[C(P,F),C(U,F),C(U,O),C(P,O)])}e++;let w=Math.round(g*.18),A=[1.02,1.5,2,2.45,2.72];for(let T=0;T<4;T++)for(let D=w;D<g-w;D++){let P=O=>(O/g*2-1)*.985,U=O=>(O-w)/(g-2*w),F=O=>(O-1.02)/1.7;t.quad([y(P(D),A[T]),y(P(D+1),A[T]),y(P(D+1),A[T+1]),y(P(D),A[T+1])],fp,e+.5,void 0,[U(D),F(A[T]),U(D+1),F(A[T]),U(D+1),F(A[T+1]),U(D),F(A[T+1])],[C(P(D),A[T]),C(P(D+1),A[T]),C(P(D+1),A[T+1]),C(P(D),A[T+1])])}for(let T of[-1,1]){let D=[-1,1].includes(T)?y(T*.985,1.5):[0];for(let P=0;P+1<p.length;P++){let U=p[P],F=p[P+1],O=y(T*.985,U),Z=y(T*.985,F);U>=.98&&F<=2.46||i.quad([O,[n(T*b(U)),U,m],[n(T*b(F)),F,m],Z],U>=.79&&F<=.995?yo:U>=2.4&&F<2.8?up:Ur,.5,[T,0,0])}a([[n(T*1.185),1,m],[n(T*1.185),1,D[2]],[n(T*1.185),2.45,D[2]],[n(T*1.185),2.45,m]],[T,0,0])}let I=x(1.55);i.quad([[n(-.86),3.3,I],[n(.86),3.3,I],[n(.86),3.3,m],[n(-.86),3.3,m]],Ur,.5,[0,1,0]);for(let T of[-1,1]){let D=y(T*.56,.84);pp(i,D[0],D[1]-.02,D[2]+u*.012,T,u),pp(i,y(T*.42,.42)[0],.42,y(T*.42,.42)[2]+u*.01,T,u,.5)}i.bar([n(.1),1.04,x(.3)],[n(-.45),1.62,x(.7)],.012,Nr,5),i.box(n(-.9),n(.9),Vt.floor,.92,u>0?x(.95):x(.55),u>0?x(.55):x(.95),Nr),i.box(n(-.22),n(.22),Vt.floor,1.35,Math.min(x(1.5),x(1.8)),Math.max(x(1.5),x(1.8)),mc);let M=u>0?Ti[0][0]:m,_=u>0?m:Ti[4][1];l(M,_,u>0?[["p",.12],["d",1.3],["p",.1],["w",1.2]]:[["p",.15],["w",2.2],["d",1.4],["p",.1]],u>0?0:4),i.box(n(-1.12),n(1.12),Vt.low,Vt.floor,Math.min(m,x(.6)),Math.max(m,x(.6)),su,.5)}s=0,r=0,i.box(Ge.x-.3,Ge.x+.3,3.29,Ge.y,Ge.z0,Ge.z1,Gs,.4);for(let u=Ge.z0+.3;u<Ge.z1;u+=.34)i.box(Ge.x-.305,Ge.x+.305,3.4,3.52,u,u+.05,Nr);for(let u of[-1,1])i.box(n(u*1.1)-.03,n(u*1.1)+.03,3.1,3.3,en.dip,4.2,Gs,.6);i.box(n(-.75),n(-.25),3.29,3.31,-3.6,-2.7,Gs,.2),i.bar([n(-.8),3.33,-13.4],[n(-.8),3.33,-16.4],.03,Nr,6),i.bar([n(-.95),3.35,-13.2],[n(-1.5),4.3,-14.6],.022,Gs,6),i.bar([n(-1.5),4.3,-14.6],[n(-1.62),3,-15.9],.018,Gs,6),i.bar([n(-1.9),4.32,-14.6],[n(-1.1),4.28,-14.6],.02,Gs,6);for(let u of[3.6,2,-7.6,-10.8,-14,-16.2])for(let d of[-1,1]){let m=new _i(.27,.27,.09,18).rotateZ(Math.PI/2),x=m.attributes.position,g=m.attributes.normal,p=m.index;for(let S=0;S<p.count;S+=3){let b=[0,1,2].map(C=>{let w=p.getX(S+C);return[x.getX(w)+n(d*.74),x.getY(w)+.15,x.getZ(w)+u]}),y=[0,1,2].map(C=>{let w=p.getX(S+C);return[g.getX(w),g.getY(w),g.getZ(w)]});i.quad([b[0],b[1],b[2],b[2]],Gs,.9,void 0,void 0,[y[0],y[1],y[2],y[2]])}}return{solid:i.done(),glass:t.done()}}var pp=(i,t,e,n,s,r,a=1)=>{for(let c=0;c<12;c++){let h=c/12*6.2832,f=(c+1)/12*6.2832,l=(u,d)=>[t+Math.cos(u)*.15*d*a,e+Math.sin(u)*.085*d*a,n-r*Math.cos(u)*s*.07*d*a];i.quad([[t,e,n+r*.02],l(h,1),l(f,1),l(f,1)],Ny,a<1?.9:.2,[0,0,r])}},Oy=(i,t,e,n,s,r,a=zy)=>{let c=mt(),h=Array.from({length:9},()=>.75+mt()*.5),f=(l,u)=>{let d=l/9*6.2832,m=s*u*h[l%9];return[t+Math.cos(d)*m,e+r*(1-u)*(.8+.4*h[(l+3)%9])+.002,n+Math.sin(d)*m*1.25]};for(let l=0;l<9;l++)i.quad([f(l,1),f(l+1,1),f(l+1,.45),f(l,.45)],a,c,[0,1,0]),i.quad([f(l,.45),f(l+1,.45),[t,e+r,n],[t,e+r,n]],a,c,[0,1,0])};var mp=[40,12,-16,-46,-78,-112,-150,-186,-214].map(i=>({x:-14.75,z:i,r:.1,h:6}));function gp(i=1024){let t=document.createElement("canvas");t.width=t.height=i;let e=t.getContext("2d"),n=77,s=()=>(n=n*16807%2147483647)/2147483647,r=i/2;e.globalAlpha=.004,e.fillStyle="#48562c",e.fillRect(0,0,i,i),e.globalAlpha=1;let a=(c,h)=>{e.save(),e.beginPath(),e.rect(c%2*r,Math.floor(c/2)*r,r,r),e.clip(),e.translate(c%2*r,Math.floor(c/2)*r),h(),e.restore()},o=(c,h,f,l)=>{let u=62+s()*58;e.save(),e.translate(c,h),e.rotate(l),e.fillStyle=`rgb(${u*.66|0},${u|0},${u*.42|0})`,e.beginPath();for(let[d,[m,x]]of[[0,-1],[.28,-.45],[.92,-.38],[.55,.12],[.62,.62],[0,.5],[-.62,.62],[-.55,.12],[-.92,-.38],[-.28,-.45]].entries())d?e.lineTo(m*f,x*f):e.moveTo(m*f,x*f);e.fill(),e.strokeStyle="rgba(170,185,130,.5)",e.lineWidth=f*.06,e.beginPath();for(let[d,m]of[[0,-.9],[.7,-.3],[-.7,-.3]])e.moveTo(0,.45*f),e.lineTo(d*f,m*f);e.stroke(),e.restore()};return a(0,()=>{for(let c=0;c<46;c++){let h=s()*6.283,f=Math.sqrt(s())*r*.4;o(r/2+Math.cos(h)*f,r/2+Math.sin(h)*f,r*(.055+.045*s()),s()*6.28)}}),a(1,()=>{for(let c=0;c<3;c++){let h=r*(.25+.25*c),f=r*(.65+.3*s());e.strokeStyle="#3a3324",e.lineWidth=r*.01,e.beginPath(),e.moveTo(h,0);let l=s()*6;for(let u=0;u<f;u+=6)e.lineTo(h+Math.sin(u*.02+l)*r*.03,u);e.stroke();for(let u=0;u<f;u+=r*.052)o(h+Math.sin(u*.02+l)*r*.03+(s()-.5)*r*.1,u,r*(.05-.025*u/f),Math.PI+(s()-.5)*1.6)}}),a(2,()=>{for(let c=0;c<64;c++){let h=r*(.18+.64*s()),f=h+(s()-.5)*r*.62,l=r*(.35+.6*s()),u=70+s()*70,d=s()<.45;e.strokeStyle=d?`rgb(${u*1.35|0},${u*1.15|0},${u*.62|0})`:`rgb(${u*.7|0},${u|0},${u*.38|0})`,e.lineWidth=r*(.008+.008*s()),e.beginPath(),e.moveTo(h,r),e.quadraticCurveTo(h+(f-h)*.2,r-l*.6,f,r-l),e.stroke()}}),a(3,()=>{for(let c=0;c<4;c++){let h=r*(.3+.13*c),f=r*(.6+.32*s()),l=(s()-.5)*.5;e.strokeStyle="#6b5a38",e.lineWidth=r*.01,e.beginPath(),e.moveTo(h,r),e.lineTo(h+l*f,r-f),e.stroke();for(let u=.25;u<1;u+=.09){let d=s()<.5?-1:1,m=h+l*f*u,x=r-f*u,g=r*.13*(1.1-u);e.beginPath(),e.moveTo(m,x),e.lineTo(m+d*g,x-g*.9),e.stroke(),e.fillStyle=s()<.5?"#8a7444":"#5d6a34",e.beginPath(),e.ellipse(m+d*g,x-g*.9,r*.022,r*.012,d,0,6.3),e.fill()}}}),t}function vp(i=1){au=97;let t=new Map,e=c=>{let h=Math.floor(c/46),f=t.get(h);return f||t.set(h,f=new wo),f},n=(c,h,f,l,u,d,m=mt()<.5)=>{let x=e(c[2]),g=x.p.length/3,p=u%2*.5,S=Math.floor(u/2)*.5,b=Math.min(.96,d)+Math.floor(mt()*8),y=m?-1:1;for(let[C,w]of[[-1,-1],[1,-1],[1,1],[-1,1]])x.p.push(c[0]+h[0]*C+f[0]*w,c[1]+h[1]*C+f[1]*w,c[2]+h[2]*C+f[2]*w),x.n.push(...l),x.c.push(0,w),x.r.push(p+.25+C*y*.245,S+.25-w*.245,b);x.i.push(g,g+1,g+2,g,g+2,g+3)},s=(c,h,f,l=2,u)=>{Ir(h);let d=u??jt(c,h),m=mt()*3.14;for(let x=0;x<2;x++){let g=m+x*1.45,p=f*(.7+mt()*.5);n([c,d+f*.47,h],[Math.cos(g)*p,0,Math.sin(g)*p],[(mt()-.5)*f*.2,f*.5,(mt()-.5)*f*.2],[0,1,0],l,.62+mt()*.3)}},r=c=>Math.round(c*i),a=(c,h,f,l,u,d=0)=>{let m=(mt()-.5)*(d?.3:6),x=(mt()-.5)*.5,g=[x*u*.5,Math.sin(m)*u,Math.cos(m)*u],p=[l*u*(d?.1:.25),Math.cos(m)*u,-Math.sin(m)*u];n([c+l*(.03+mt()*.1),h,f],g,p,[l*.8,.45,0],d,.45+mt()*.5)},o=[[2.6,-3.4],[-1,-5.2],[-6.5,-4.6],[-13.4,-4],[-20.5,-3]];for(let[c,h]of[[1,1],[-1,1.2]])for(let[f,l]of o)for(let u=0;u<r(64*h);u++){let d=Math.pow(mt(),1.4),m=f+(mt()+mt()-1)*Math.abs(l)*.55,x=3.18-d*(1.2+1.5*Math.abs(Math.sin(m*1.9))),g=Mo(m);x>2.9?n([Qe+c*(1.1+mt()*.08),x+g+.02,m],[0,0,.2],[c*.16,-.1,0],[c*.5,.85,0],0,.7+mt()*.25):a(Qe+c*1.2,x+g,m,c,.13+mt()*.14,mt()<.3?1:0)}for(let c=0;c<r(120);c++){let h=5-mt()*29,f=mt()<.5?-1:1;s(Qe+f*(1.26+mt()*.22),h,.14+mt()*.24,mt()<.16?3:2,-.12)}for(let c=0;c<r(46);c++){let h=3-mt()*26,f=mt()<.5?-1:1,l=.72+mt()*.32;s(Qe+f*l,h,.1+mt()*.16,2,3.27+Mo(h))}for(let c=0;c<r(70);c++){let h=4-mt()*28;s(Qe+(mt()-.5)*2,h,.16+mt()*.34,mt()<.4?3:mt()<.3?0:2,Vt.floor+Mo(h)-.02)}for(let c=0;c<r(40);c++){let h=3-mt()*26,f=mt()<.5?-1:1;n([Qe+f*(.5+mt()*.6),2.1+Mo(h),h],[.02,0,.22],[0,.3,0],[f,.2,0],1,.3)}for(let c=0;c<r(520);c++){let h=70-mt()*300;h<5.5&&h>-25.5||s(Qe+(mt()-.5)*2.7,h,.07+mt()*mt()*.26)}Wi.forEach((c,h)=>{for(let f=0;f<r(h?300:420);f++){let l=72-mt()*300,u=h%2?1:-1,d=mt()<.8;s(c+u*(d?.05+mt()*.16:-.32),l,.07+mt()*mt()*.28,mt()<.1?3:2)}});for(let[c,h]of[[8.86,-1],[-36.9,1]])for(let f=0;f<r(420);f++){let l=70-mt()*298;l<-38&&l>-51.3||l<43&&l>29.6||l<-62&&l>-69.8&&c<0||l<-126&&l>-139||Math.sin(l*.37)+Math.sin(l*.91+2)<-.2||s(c+h*mt()*.25,l,.1+mt()*mt()*.5,mt()<.25?3:2)}for(let[c,h]of[[1.5,7.6],[-1.5,4.6],[2.5,3]]){let f=Mi.z+c*Mi.bay;for(let l=0;l<r(h*46);l++){let u=Math.pow(mt(),1.25),d=.2+u*h,m=Math.PI+1.1*Math.sin(d*.8+c)+(mt()-.5)*(2.8-2*u),x=.62+mt()*.05,g=Math.cos(m),p=Math.sin(m),S=.12+mt()*.13,b=mt()*6;n([Mi.col+g*(x+.02),d,f+p*(x+.02)],[-p*S*Math.cos(b)+g*.03,Math.sin(b)*S,g*S*Math.cos(b)],[p*S*Math.sin(b)+g*S*.3,Math.cos(b)*S,-g*S*Math.sin(b)+p*S*.3],[g*.85,.4,p*.85],0,.5+.45*mt())}}for(let c=0;c<r(520);c++){let h=Math.pow(mt(),1.3),f=27-Math.pow(mt(),1.5)*(6.5-3*h),l=h*9.5;a(Mi.wall-.02,l+.1,f,-1,.16+mt()*.16,mt()<.2?1:0)}for(let c=0;c<r(420);c++){let h=Math.floor(mt()*5),f=[-52.2,-96,-124,-141,-206][h],l=Math.pow(mt(),1.2),u=[8,11,7,12,9][h];a(h?8.98:8.4,.2+l*u,f-(h===0?0:1)*mt()*3+(mt()-.5)*(3.2-2*l),-1,.18+mt()*.2,mt()<.25?1:0)}return[...t.values()].map(c=>c.done())}var By=[[-17,52],[-18.6,64],[-16.4,-9],[-18.6,-20],[-16.6,-33],[-18.8,-55],[-17,-64],[-18.6,-73],[-17,-91],[-19,-123],[-17,-157],[-18.6,-165],[-17.2,-180],[-18.4,-212],[-1.1,-57],[-1.1,-71],[-1.1,-92],[-1.1,-111],[-1.1,-158],[-1.1,-190],[-1.1,-204],[20,-49.8],[28,-49.8]],lu=[];for(let i=-3;i<16;i++)lu.push([-2.02,2-18*i]),i!==7&&i!==12&&lu.push([-18,-7-18*i]);function xp(){let i=Mi.z;Le.push(...mp),Le.push({x:-1.65,z:-40.2,r:.16,h:3.3},{x:11,z:-49.3,r:.08,h:7},{x:12.6,z:-49.9,r:.7,h:1.6});for(let t=0;t<8;t++)Le.push({x:15.4+t*1.56,z:-48.6,r:.7,h:1});for(let[t,e]of lu)Le.push({x:t,z:e,r:.15,h:8});for(let t=0;t<6;t++)Le.push({x:-2.1,z:-24.5-t*1.6,r:.07,h:1});for(let[t,e]of By)Le.push({x:t,z:e,r:.24,h:5});for(let t=-2.5;t<=2.5;t++)Le.push({x:Mi.col,z:i+t*Mi.bay,r:.82,h:12});Le.push({x:Yn,z:Cr,r:1.5,h:99});for(let t of vo)Le.push({x:Yn,z:t.z,r:t.n==="oconnell"?2.5:.95,h:9})}function yp(i,t,e,n,s=.043){let c=[],h=(u,d)=>{let m=(u/72*2-1)*i,x=(d/54*2-1)*t,g=Math.hypot(m,x)||1e-6,p=Math.atan(g)/n*e;return p>e*1.06||Math.abs(m/g*p)>.53||Math.abs(x/g*p)>.405},f=0;for(let u=0;u<54;u++){let d=-1;for(let m=0;m<=72;m++)if(m<72&&h(m,u)&&h(m+1,u)&&h(m,u+1)&&h(m+1,u+1))f++,d<0&&(d=m);else if(d>=0){let g=w=>(w/72*2-1)*i*s*(w===0||w===72?1.02:1),p=w=>(w/54*2-1)*t*s*(w===0||w===54?1.02:1),S=g(d),b=g(m),y=p(u),C=p(u+1);c.push(S,y,-s,b,y,-s,b,C,-s,S,y,-s,b,C,-s,S,C,-s),d=-1}}let l=new ce;return l.setAttribute("position",new oe(c.length?c:[0,0,1,0,0,1,0,0,1],3)),l.setAttribute("normal",new oe(new Array(c.length||9).fill(0),3)),{g:l,share:f/(72*54)}}var Fe=(i=0,t=0,e=0)=>new z(i,t,e);var xs=()=>new be,ky="root spine chest neck head clavL armL foreL handL finL legL shinL footL clavR armR foreR handR finR legR shinR footR".split(" "),hu=[-1,0,1,2,3,2,5,6,7,8,0,10,11,2,13,14,15,16,0,18,19],Ce={};ky.forEach((i,t)=>Ce[i]=t);var zr=Fe(0,1,0),Fr=Fe(0,0,1),Or=(i,t=0,e=1)=>Math.min(e,Math.max(t,i)),Me=(i,t,e)=>{let n=Or((e-i)/(t-i));return n*n*(3-2*n)},xn=(i,t,e)=>i+(t-i)*e,Vy=new se,So=Fe(),uu=Fe(),_p=Fe(),bp=(i,t)=>(So.copy(i).normalize(),uu.copy(t).addScaledVector(So,-t.dot(So)).normalize(),_p.crossVectors(So,uu),xs().setFromRotationMatrix(Vy.makeBasis(So,uu,_p))),Hs=(i,t,e,n)=>bp(e,n).multiply(bp(i,t).invert()),Zn=(...i)=>i.flat(),Yi=[[.52,.85,.15],[-.1,1,.1]],Zi=[[.35,-.75,-.5],[-.2,-.6,-.8]],To=Zn([-.03,-.155,.735],[.04,.3,.95],[.2,.95,-.3],[.08,.56,.83],[.3,.8,-.52],[.12,.5,.86],[.42,.78,-.42],[.24,.34,.91],[.74,.6,-.2],[.13,.05,.99],[.9,.42,-.16],[.27,.26,-.36],[-.42,-.02,-.13],...Yi,...Zi),Gy=Zn([-.02,-.11,.905],[.02,.16,.98],[.2,.97,-.16],[.04,.27,.96],[.28,.9,-.27],[.06,.24,.97],[.4,.88,-.25],[.12,.18,.98],[.72,.66,-.15],[.06,.03,.99],[.92,.38,-.08],[.24,.2,-.42],[-.34,.02,-.34],...Yi,...Zi),fu=Zn([-.02,-.2,.56],[.05,.52,.85],[.18,.86,-.52],[.1,.78,.63],[.26,.62,-.74],[.16,.7,.7],[.4,.62,-.66],[.28,.4,.87],[.76,.55,-.3],[.16,.1,.98],[.92,.34,-.2],[.24,.22,-.44],[-.38,.1,-.32],...Yi,...Zi),Mp=Zn([-.02,-.09,.9],[0,.1,.99],[.24,.96,-.1],[0,.16,.98],[.34,.92,-.12],[.02,.16,.98],[.46,.88,-.12],[.12,.24,.96],[.78,.6,-.22],[.1,.1,.98],[.9,.38,-.24],[.34,.3,.1],[-.4,.12,.14],...Yi,...Zi),du=Zn([-.02,-.14,.6],[.04,.34,.94],[.22,.92,-.34],[.08,.52,.85],[.3,.82,-.48],[.12,.46,.88],[.44,.78,-.42],[.24,.36,.9],[.78,.55,-.34],[.16,.14,.97],[.88,.34,-.36],[.38,.32,.04],[-.46,.06,.1],...Yi,...Zi),Hy=Zn([-.02,-.19,.58],[.05,.46,.88],[.2,.88,-.46],[.1,.7,.7],[.28,.7,-.66],[.14,.62,.76],[.42,.68,-.58],[.24,.38,.89],[.78,.54,-.3],[.14,.1,.98],[.9,.36,-.24],[.4,.3,-.2],[-.48,.06,-.1],...Yi,...Zi),Wy=Zn([-.03,-.15,.7],[.04,.32,.94],[.2,.94,-.32],[.06,.52,.85],[.3,.82,-.48],[.08,.46,.88],[.44,.78,-.42],[.2,.34,.92],[.78,.56,-.26],[.12,.08,.99],[.9,.38,-.2],[.38,.34,-.06],[-.48,.12,.02],...Yi,...Zi),qy=Zn([.1,-.03,.8],[.26,.06,.96],[.9,.42,-.24],[.46,.08,.88],[.86,.3,-.4],[.42,.06,.9],[.88,.2,-.4],[.3,.04,.95],[.96,.14,-.24],[.08,.02,.99],[.98,.12,-.06],[-.18,-.16,-.44],[.24,.16,-.4],[1,.25,.15],[1,.15,.1],[-.5,-.5,-.5],[-.6,-.1,-.8]),Xy=Zn([.14,-.03,.84],[.34,.04,.94],[.92,.38,-.3],[.54,.06,.84],[.84,.26,-.46],[.48,.04,.88],[.88,.2,-.44],[.32,.04,.94],[.96,.14,-.24],[.08,.02,.99],[.98,.12,-.06],[.3,-.1,-.36],[-.36,.16,-.34],[1,.25,.15],[1,.15,.1],[-.5,-.5,-.5],[-.6,-.1,-.8]),Yy=Zn([-.17,-.14,.74],[-.16,.3,.94],[.24,.92,-.3],[-.06,.48,.87],[.34,.82,-.46],[.02,.42,.9],[.48,.78,-.4],[.22,.3,.92],[.8,.54,-.26],[.12,.06,.99],[.92,.36,-.18],[.4,.32,.04],[-.46,.1,.06],...Yi,...Zi),pu=Zn([-.03,-.035,1.035],[0,.07,.99],[.3,.95,-.05],[-.02,.05,.99],[.42,.9,-.03],[.01,.15,.98],[.52,.84,-.12],[.1,.16,.98],[.84,.52,-.08],[.06,.04,.99],[.97,.22,-.06],[.09,.05,-.485],[-.1,.03,-.485],[.45,.88,.1],[.12,1,.1],[.25,-.95,-.1],[-.25,-.95,-.1]),Zy=Zn([-.02,-.085,.925],[.02,.22,.97],[.26,.95,-.2],[.04,.32,.95],[.34,.9,-.26],[.06,.28,.95],[.46,.86,-.24],[.14,.22,.96],[.82,.55,-.16],[.08,.04,.99],[.95,.28,-.08],[.44,.2,-.12],[-.46,.04,-.1],...Yi,...Zi),gc=[{at:4,b:[.15,-.035,.1],look:[.93,.3,-.12],len:2.2,rub:.018},{at:1,a:[.172,.004,.15],b:[.165,-.004,.146],len:7.5},{look:[.1,.98,-.05],len:1.9},{at:0,a:[.155,.06,.115],b:[.155,.06,.115],look:[.55,.62,-.55],len:2,rub:.03},{hip:[-.05,.01,-.02],len:4},{at:4,a:[.085,-.115,.15],look:[.8,.5,-.2],len:1.6,rub:.012},{look:[.62,.42,-.66],len:1.4},{at:0,a:[.2,.05,.015],b:[.2,.05,.015],look:[.8,.45,-.35],len:1.9,rub:.025}],vc=i=>{let t=Math.max(0,Math.abs(i)-.227);return t<.043?t*t/.23:.008+(t-.043)*.394},mu=To.length,Ai=(i,t,e)=>i.map((n,s)=>n+(t[s]-n)*e),xc=class{constructor(t){et(this,"J",[]);et(this,"rows",Array.from({length:63},()=>new _e));et(this,"bend",Fe());et(this,"balls",Array.from({length:12},()=>new _e(0,-99,0,.01)));et(this,"X",Array.from({length:21},()=>Fe()));et(this,"R",Array.from({length:21},()=>xs()));et(this,"p",[...To]);et(this,"d",new Array(mu).fill(0));et(this,"hold",[1,1]);et(this,"yaw",[.55,.05]);et(this,"ff",[.125,-.2]);et(this,"g",1);et(this,"doll",null);et(this,"near",[0,0]);et(this,"grip",[0,0]);et(this,"shape",[{easy:1},{easy:1}]);et(this,"frame",xs());et(this,"at",Fe());et(this,"ay",0);et(this,"bal",0);et(this,"calm",0);et(this,"wait",2.2);et(this,"gt",-1);et(this,"gk",0);et(this,"gn",0);et(this,"hid",0);for(let e=0;e<21;e++)this.J.push(Fe(t[e*3],t[e*3+1],t[e*3+2]));this.ay=this.J[Ce.footL].y}reset(){this.p=[...pu],this.bal=this.calm=0,this.wait=2.2,this.gt=-1,this.d.fill(0),this.hold=[1,1],this.yaw=[.55,.05],this.ff=[.125,-.2],this.g=1,this.doll=null}swap(){this.g=v.g;for(let t of[this.p,this.d]){for(let e=0;e<mu;e+=3)t[e]=-t[e];for(let[e,n]of[[11,12],[13,14],[15,16]])for(let s=0;s<3;s++){let r=t[e*3+s];t[e*3+s]=t[n*3+s],t[n*3+s]=r}}this.hold.reverse(),this.yaw=[-this.yaw[1],-this.yaw[0]],this.ff=[-this.ff[1],-this.ff[0]]}want(){if(v.mode==="air"){if(!v.popped)return[Ai(To,du,.4),13];let a=v.airT,o=a/Math.max(.2,v.airFor);return a<.075?[Mp,30]:[o<.62?du:Ai(du,Ai(To,Mp,.45),Me(.62,.95,o)),17]}if(v.mode==="grind"){let a=Ai(Wy,fu,v.c*.8);if(a[0]-=v.tilt*.5,v.slide){let o=v.th-v.h,c=Math.cos(o),h=Math.sin(o)*v.g,f=h<-.3?[.8,.1]:[c*.6+.1,h];a[24]=f[0],a[25]=f[1],a[30]=f[0],a[31]=f[1]}return[a,12]}if(v.landT<.16)return[Ai(To,Hy,Or(.35+v.landHit)),24];if(v.push>=0){let a=v.push;return[Ai(qy,Xy,Me(.22,.5,a)*(1-Me(.62,.85,a))).map((o,c)=>xn(o,pu[c],Me(.66,1,a))),13]}if(v.man){let a=[...Yy];return v.man<0&&(a[0]=.13,a[3]=.12,a[9]=.1,a[15]=.14),a[2]+=Math.sin(v.t*3.1)*.012,a[35]+=Math.sin(v.t*4.3)*.1,a[38]+=Math.sin(v.t*3.7+1)*.12,[Ai(a,fu,v.c*.7),11]}let t=v.t,e=Ai(Ai(pu,Gy,.4*Me(5,8,v.v)),Zy,this.bal),n=v.lean*v.g,s=1-this.bal;e[0]+=Math.sin(t*.61)*.022*s,e[2]+=Math.sin(t*1.7)*.005-Math.abs(Math.sin(t*.61))*.01,e[4]+=Math.sin(t*.47+1)*.03;for(let[a,o]of[[33,0],[36,1.9]])e[a]+=Math.sin(t*1.23+o)*.022,e[a+1]+=Math.sin(t*.97+o)*.018,e[a+2]+=.02*Math.sin(t*1.7+o)*this.bal;if(e[31]+=.16*Math.sin(t*.39)+.1*Math.sin(t*.83+2),e[32]+=.07*Math.sin(t*.53+1),e[35]+=n*.18*this.bal,e[38]+=n*.2*this.bal,e[34]-=n*.1,e[37]-=n*.1,e[1]-=n*.06,this.near[0]=this.near[1]=this.grip[0]=this.grip[1]=0,this.gt>=0){let a=gc[this.gk],o=Me(0,.42,this.gt)*(1-Me(a.len-.5,a.len,this.gt))*this.calm,c=(a.rub||0)*Math.sin(this.gt*9)*Me(.4,.7,this.gt);for(let[h,f]of[[a.a,33],[a.b,36]])if(h){let l=f===33==this.g>0,u=a.at,d=Fe(h[0]*(l?1:-1),h[1]+c,h[2]).applyQuaternion(this.R[u]).add(this.X[u]).sub(this.X[l?Ce.armL:Ce.armR]).applyQuaternion(this.frame.clone().invert()),m=[-d.z,d.x*this.g,d.y];for(let x=0;x<3;x++)e[f+x]=xn(e[f+x],m[x],o);if(this.gk!==1&&(this.grip[l?0:1]=o),u===4){let x=f===33?45:48,g=[f===33?.45:-.55,-.15,-.85];for(let p=0;p<3;p++)e[x+p]=xn(e[x+p],g[p],Me(0,.3,o));this.near[l?0:1]=o}if(u===1){let x=f===33?45:48,g=[f===33?.75:-.75,-.6,-.25];for(let p=0;p<3;p++)e[x+p]=xn(e[x+p],g[p],Me(0,.4,o))}}if(a.look)for(let h=0;h<3;h++)e[30+h]=xn(e[30+h],a.look[h],o),e[24+h]=xn(e[24+h],a.look[h],o*.45);if(a.hip)for(let h=0;h<3;h++)e[h]+=a.hip[h]*o}return e[2]-=v.brake*.07,e[0]-=v.brake*.1,e[33]+=v.brake*.16,e[35]+=v.brake*.14,[Ai(e,fu,Me(0,.85,v.c)),v.c>.02?14:v.landT<.9?6.5:6+5*this.bal]}idle(t){this.hid=this.gt>=0&&this.gk===1?Me(.55,.95,Me(0,.42,this.gt)*(1-Me(gc[1].len-.5,gc[1].len,this.gt))*this.calm):0;let e=v.mode==="ground"&&v.push<0&&v.c<.02&&!v.man&&v.brake<.05&&v.landT>1;this.bal+=(Me(.05,.34,Math.abs(v.lean)+Math.abs(v.steer)*.1+(v.landT<.8?.1:0))-this.bal)*(1-Math.exp(-t*7)),this.calm+=((e&&this.bal<.3?1:0)-this.calm)*(1-Math.exp(-t*(e?4:16))),this.gt>=0?(this.gt+=t,(this.gt>gc[this.gk].len||this.calm<.05)&&(this.gt=-1,this.wait=1.4+2.8*(this.gn*.618%1))):e&&this.bal<.15&&(this.wait-=t,this.wait<0&&(this.gk=[0,2,1,6,3,4,5,2,7,1,0,4][this.gn++%12],this.gt=0))}hands(){let t=v.mode==="air"?1:0,e=v.mode==="grind"?1:0,n=v.push>=0?1:0,s=Me(.1,.8,v.c),r=Math.max(t,e*.9,v.man?.9:0,s*.75,this.bal*.8);this.shape=[0,1].map(a=>{if(this.doll)return{wide:1};let o=a===0==this.g>0,c=this.grip[a],h=this.hid,f=Math.max(0,1-c-h),l=r*(o?1:.8),u=n*(o?.55:.7)*(1-t);return{grip:c,flat:h,open:f*l*(1-u),fist:f*u,easy:f*(1-l)*(1-u)+.001}})}update(t,e,n){if(this.doll){this.doll.step(t),this.fromDoll(),this.finish();return}this.idle(t);let[s,r]=this.want();for(let P=0;P<mu;P++){let U=r*r*(s[P]-this.p[P])-2*r*.86*this.d[P];this.d[P]+=U*t,this.p[P]+=this.d[P]*t}this.g!==v.g&&this.swap();let a=this.g,o=v.h+v.yo,c=(P,U,F)=>Fe(U*a,F,-P),h=this.frame.setFromEuler(new Tn(0,-o,-v.lean,"YXZ")),f=this.at.copy(n),l=this.p,u=P=>c(l[P*3],l[P*3+1],l[P*3+2]).applyQuaternion(h),d=u(0).add(f).add(Fe(0,-.027,0)),m=xs(),x=Fe(),g=Fe();e.decompose(x,m,g);let p=v.push,S=v.mode==="air",b=p>=0?Me(.02,.16,p)*(1-Me(.72,.95,p)):0,y=p>=0?Me(0,.15,p)*(1-Me(.78,1,p)):0,C=S&&v.trick!=="",w=Math.max(v.c,v.man>0?1:0,S&&v.popped&&v.airT<.2?1:0),A=v.airT/Math.max(.2,v.airFor),I=xs().setFromEuler(new Tn(0,-o,0)),M=[],_=[],T=[];for(let P of[0,1]){let U=P?v.man<0?-.17:xn(-.205,-.285,w):v.man<0?.275:S&&v.popped?xn(.205,.15,Me(.35,.9,A)):xn(.125,.115,w),F=P?xn(.06,0,w)+b*1.3+v.brake*.8:xn(xn(.55,.42,w),1.38,y),O=1-Math.exp(-t*(S?22:13));this.ff[P]+=((P?U:xn(U,.11,y))-this.ff[P])*O,this.yaw[P]+=(F-this.yaw[P])*(1-Math.exp(-t*16));let Z=C?1-Me(0,.16,v.turn)+Me(P?.8:.74,1,v.turn):S?1:P?1-Math.max(b,v.brake):1;this.hold[P]=C||p>=0||v.brake>.01?Z:this.hold[P]+(Z-this.hold[P])*(1-Math.exp(-t*26));let q=this.hold[P],it=this.ff[P],gt=this.yaw[P],wt=(vc(it+.045)-vc(it-.045))/.09,It=c(-wt,0,1).normalize(),Wt=c(Math.sin(gt),Math.cos(gt),0),X=Wt.clone().addScaledVector(It,-Wt.dot(It)).normalize(),at=c(it,0,.0965+(vc(it+.045)+vc(it-.045))/2).addScaledVector(It,this.ay).addScaledVector(X,-.065).applyMatrix4(e);It.applyQuaternion(m),X.applyQuaternion(m);let st,ct=zr.clone(),Lt=Wt.applyQuaternion(I);if(S||p<0&&v.brake<=.01)st=at.clone().addScaledVector(zr,P?.15:.17);else{let Ct=Me(.18,.56,p),qt=p>=0?.1*(1-Me(.08,.2,p))+.2*Me(.52,.66,p):0;st=p<0?c(-.2,.13,0):c(xn(.16,-.52,Ct)+.25*Me(.62,.9,p),.125,0),st.applyQuaternion(I).add(f),st.y=jt(st.x,st.z)+this.ay+.002+qt,st.y>f.y+.32&&(st.y=f.y+this.ay),p>.5&&ct.add(c(.7*Me(.5,.64,p)*(1-Me(.7,.9,p)),0,0).applyQuaternion(I))}M.push(at.lerp(st,1-q)),_.push(ct.lerp(It,q).normalize()),T.push(Lt.lerp(X,q).normalize())}let D=(P,U)=>a>0?[P,U]:[U,P];a<0&&(M.reverse(),_.reverse(),T.reverse());for(let P=0;P<3;P++)for(let U of[0,1]){let F=Ce[U?"legR":"legL"],O=this.J[F].clone().sub(this.J[0]).applyQuaternion(Hs(zr,Fr,u(1),u(2))).add(d),Z=this.J[F].distanceTo(this.J[F+1])+this.J[F+1].distanceTo(this.J[F+2]),q=O.distanceTo(M[U])-Z*.985;q>0&&d.add(M[U].clone().sub(O).normalize().multiplyScalar(q))}this.solve(d,[1,3,5,7,9].map(P=>[u(P),u(P+1)]),D(u(11),u(12)),!1,D(u(15),u(16)),M,D(u(13),u(14)),_,T),this.finish()}solve(t,e,n,s,r,a,o,c,h){let{J:f,X:l,R:u}=this;e.forEach(([m,x],g)=>u[g].copy(Hs(zr,Fr,m,x))),l[0].copy(t);let d=m=>l[m].copy(f[m]).sub(f[hu[m]]).applyQuaternion(u[hu[m]]).add(l[hu[m]]);for(let m of[1,2,3,4])d(m);for(let m of[0,1]){let x=m?Ce.clavR:Ce.clavL,g=x+1;d(x),u[x].copy(u[2]).multiply(xs().setFromAxisAngle(Fr,m?.08:-.1)),d(g),this.limb(g,s?n[m].clone():n[m].clone().add(l[g]),r[m],Fr),this.wrist(g,m),d(g+3);{let b=f[g+3].clone().sub(f[g+2]).normalize(),y=Fe(m?-.678:.678,.696,.236),C=xn(.5,.12,this.hid);u[g+3].copy(u[g+2]).multiply(xs().setFromAxisAngle(b.clone().cross(y).normalize(),-C))}let p=m?Ce.legR:Ce.legL;d(p);let S=this.limb(p,a[m],o[m],Fe(0,0,-1));m?this.bend.y=S:this.bend.x=S,u[p+2].copy(Hs(zr,Fr,c[m],h[m]))}}wrist(t,e){let{J:n,X:s,R:r}=this,a=e?-1:1,o=t+1,c=t+2,h=n[c+1].clone().sub(n[c]).normalize(),f=Fe(a*.678,.696,.236),l=s[c].clone().sub(s[o]).normalize(),u=s[c].clone().sub(s[t]).normalize(),d=Me(-.88,-.35,u.y),m=r[2],x=Fe(a*(1-d)+a*.35*d,.95*d,.42*(1-d)).applyQuaternion(m),g=l.clone();this.near[e]>0&&!this.doll&&x.lerp(s[c].clone().sub(s[4]).normalize(),this.near[e]),g.addScaledVector(x,-.1).normalize();let p=Hs(h,f,g,x),S=this.doll?0:this.hid;S>0&&(p=p.slerp(Hs(h,f,Fe(-a*.95,-.2,-.1).applyQuaternion(r[1]),Fe(a*.1,.08,1).applyQuaternion(r[1])),S));let b=r[o].clone().invert().multiply(p),y=n[c].clone().sub(n[o]).normalize(),C=2*Math.atan2(b.x*y.x+b.y*y.y+b.z*y.z,b.w),w=Math.atan2(Math.sin(C),Math.cos(C));r[o].multiply(xs().setFromAxisAngle(y,Or(w,-2.2,2.2)*.5)),r[c].copy(p)}limb(t,e,n,s){let{J:r,X:a,R:o}=this,c=t+1,h=t+2,f=r[c].distanceTo(r[t]),l=r[h].distanceTo(r[c]),u=a[t],d=e.clone().sub(u),m=Or(d.length(),.12,(f+l)*.995);d.normalize();let x=(f*f-l*l+m*m)/(2*m),g=Math.sqrt(Math.max(f*f-x*x,1e-5)),p=n.clone().addScaledVector(d,-n.dot(d));p.lengthSq()<1e-6&&p.set(d.y,-d.x,.01),p.normalize(),a[c].copy(u).addScaledVector(d,x).addScaledVector(p,g),a[h].copy(u).addScaledVector(d,m);let S=a[c].clone().sub(u).normalize(),b=a[h].clone().sub(a[c]).normalize(),y=S.clone().cross(b).normalize(),C=r[c].clone().sub(r[t]).normalize(),w=r[h].clone().sub(r[c]).normalize();return o[t].copy(Hs(C,C.clone().cross(s),S,y)),o[c].copy(Hs(w,w.clone().cross(s),b,y)),Math.acos(Or(S.dot(b),-1,1))*57.3}finish(){let{J:t,X:e,R:n,rows:s,balls:r}=this,a=new se,o=Fe(1,1,1);for(let h=0;h<21;h++){a.compose(e[h],n[h],o);let f=a.elements,l=t[h];for(let u=0;u<3;u++)s[h*3+u].set(f[u],f[4+u],f[8+u],f[12+u]-f[u]*l.x-f[4+u]*l.y-f[8+u]*l.z)}let c=(h,f,l,u=0)=>r[h].set(f.x,f.y+u,f.z,l);c(4,e[Ce.footL],.062,-.04),c(5,e[Ce.footR],.062,-.04),c(6,e[0],.2),c(7,e[2],.2),c(8,e[4],.12,.08),c(9,e[Ce.shinL],.085),c(10,e[Ce.shinR],.085),c(11,e[Ce.handR],.05)}fall(t){this.doll=new gu(this,t)}fromDoll(){let t=this.doll.p,e=(g,p)=>t[g].clone().sub(t[p]),n=e(1,0).normalize(),s=e(9,12),r=e(3,6),a=s.clone().cross(n).normalize(),o=r.clone().cross(n).normalize(),c=e(2,1).normalize(),h=r.clone().cross(c).normalize(),f=a.clone().add(o).normalize(),l=(g,p,S,b,y)=>t[p].clone().sub(t[g].clone().add(t[S]).multiplyScalar(.5)).addScaledVector(b,y),u=(g,p)=>t[p].clone().sub(t[g]).normalize(),d=u(11,15),m=u(14,16),x=(g,p,S)=>t[g].clone().sub(t[p]).addScaledVector(S,-t[g].clone().sub(t[p]).dot(S)).normalize();this.solve(t[0].clone(),[[n,a],[n,f],[n,o],[c,h],[c,h]],[t[5],t[8]],!0,[l(3,4,5,o,-.03),l(6,7,8,o,-.03)],[t[11],t[14]],[l(9,10,11,a,.05),l(12,13,14,a,.05)],[x(10,11,d),x(13,14,m)],[d,m])}},gu=class{constructor(t,e){et(this,"p");et(this,"q");et(this,"st",[]);et(this,"r",[.12,.13,.1,.07,.045,.04,.07,.045,.04,.09,.06,.06,.09,.06,.06,.035,.035]);et(this,"hit",0);let n=t.X,s=u=>Fr.clone().applyQuaternion(t.R[u]).multiplyScalar(.13).add(n[u]).add(Fe(0,-.02,0)),r=[0,2,4,Ce.armL,Ce.foreL,Ce.handL,Ce.armR,Ce.foreR,Ce.handR,Ce.legL,Ce.shinL,Ce.footL,Ce.legR,Ce.shinR,Ce.footR];this.p=r.map(u=>n[u].clone()),this.p[2].add(zr.clone().applyQuaternion(t.R[4]).multiplyScalar(.09)),this.p.push(s(Ce.footL),s(Ce.footR));let a=(u,d)=>this.p[u].distanceTo(this.p[d]),o=(...u)=>u.forEach(([d,m])=>this.st.push([d,m,a(d,m),0])),c=(u,d,m)=>this.st.push([u,d,m,1]),h=(u,d,m)=>this.st.push([u,d,m,2]);o([0,1],[0,9],[0,12],[9,12],[1,3],[1,6],[3,6],[1,2],[3,4],[4,5],[6,7],[7,8],[9,10],[10,11],[12,13],[13,14],[11,15],[14,16],[1,9],[1,12],[0,3],[0,6]),c(2,3,.2),c(2,6,.2),c(2,0,.5),c(3,5,.22),c(6,8,.22),c(9,11,.34),c(12,14,.34),c(10,13,.14),c(11,14,.14),c(1,10,.3),c(1,13,.3),c(10,15,.3),c(13,16,.3),c(5,0,.16),c(8,0,.16),h(10,15,.46),h(13,16,.46);let f=this.p[0].y-.5,l=1/120;this.q=this.p.map((u,d)=>{let m=Or((u.y-f)/1.1,-.4,1.1),x=.35+.85*m,g=d===5||d===8?1.25:1;return u.clone().addScaledVector(e,-l*x*g).add(Fe(0,-l*.35*m,0))})}step(t){let{p:e,q:n,r:s}=this,r=gs*t*t;for(let a=0;a<e.length;a++){let o=e[a],c=n[a],h=o.x+(o.x-c.x)*.9985,f=o.y+(o.y-c.y)*.9985-r,l=o.z+(o.z-c.z)*.9985;c.copy(o),o.set(h,f,l)}for(let a=0;a<14;a++){for(let[f,l,u,d]of this.st){let m=e[f],x=e[l],g=x.x-m.x,p=x.y-m.y,S=x.z-m.z,b=Math.hypot(g,p,S)+1e-9;if(d===1&&b>u||d===2&&b<u)continue;let y=f<2?.35:1,C=l<2?.35:1,w=(b-u)/b/(y+C);m.x+=g*w*y,m.y+=p*w*y,m.z+=S*w*y,x.x-=g*w*C,x.y-=p*w*C,x.z-=S*w*C}let o=e[9].clone().sub(e[12]),c=e[1].clone().sub(e[0]),h=o.cross(c).normalize();for(let[f,l,u,d]of[[9,10,11,1],[12,13,14,1],[3,4,5,-1],[6,7,8,-1]]){let m=(e[l].x-(e[f].x+e[u].x)/2)*h.x+(e[l].y-(e[f].y+e[u].y)/2)*h.y+(e[l].z-(e[f].z+e[u].z)/2)*h.z,x=.02-m*d;x>0&&(e[l].addScaledVector(h,x*d*.3),e[f].addScaledVector(h,-x*d*.1),e[u].addScaledVector(h,-x*d*.1))}for(let f=0;f<e.length;f++){let l=e[f],u=n[f],d=jt(l.x,l.z)+s[f];if(l.y<d){if(d-l.y>.13){l.x=u.x,l.z=u.z;continue}let m=a?0:f<3||f===9||f===12?.03:.045;a===0&&(this.hit=Math.max(this.hit,(u.y-l.y)/t)),l.y=d,u.y<d-.002&&(u.y=d-.002),u.x+=(l.x-u.x)*m,u.z+=(l.z-u.z)*m,u.y>l.y&&(u.y=l.y+(u.y-l.y)*.3)}for(let m of Le){let x=l.x-m.x,g=l.z-m.z,p=Math.hypot(x,g),S=m.r+s[f];p<S&&l.y<m.h&&(l.x=m.x+x/p*S,l.z=m.z+g/p*S)}fi(l,s[f])}}}};var wp=[-1,0,1,2,3,2,5,6,7,8,0,10,11,2,13,14,15,16,0,18,19],$y=[0,1,2,3,4,13,14,15,16,17,18,19,20,5,6,7,8,9,10,11,12],Jy=[[[1,1],[2,1],[3,.4],[4,.4],[6,.35],[14,.35],[7,.15],[15,.15],[10,.35],[18,.35]],[[6,1],[7,1.2],[2,.3]],[[14,1],[15,1.2],[2,.3]],[[10,1],[11,1]],[[18,1],[19,1]]],yc=class{constructor(t,e){et(this,"geo",new ce);et(this,"n");et(this,"r");et(this,"np");et(this,"P");et(this,"pose",[]);et(this,"off");et(this,"tw");et(this,"to");et(this,"tri");et(this,"at");et(this,"nr");et(this,"ao");et(this,"buf");et(this,"out");et(this,"part",[]);et(this,"w",Array.from({length:5},()=>new Float32Array(20)));et(this,"d",Array.from({length:5},()=>new Float32Array(20)));et(this,"trail",new z);et(this,"tv",new z);et(this,"last",new z(1e9));et(this,"k");et(this,"fresh",!0);et(this,"take",-1);let[n,s,r,a]=new Uint32Array(t,0,4),o=16;this.n=n,this.r=s,this.np=a,this.k=e?.5:1,this.P=new Float32Array(t,o,n*4),o+=n*16;let c=new Float32Array(t,o,a*84);o+=a*336;let h=new Float32Array(t,o,s*3).map(y=>y*this.k);o+=s*12,this.off=new Int16Array(t,o,a*n*4),o+=a*n*8,this.tw=new Uint16Array(t,o,n),o+=n*2,this.to=new Uint16Array(t,o,s),o+=s*2;let f=new Uint16Array(t,o,r);o+=r*2,o+=(4-o%4)%4;let l=new Uint8Array(t,o,n*4),u=new Uint8Array(t,o+n*4,n*4),d=new Uint8Array(t,o+n*8,s);for(let y=0;y<a;y++)this.pose.push(c.slice(y*84,y*84+84));for(let y=0;y<a;y++){let C=this.pose[y],w=new Float32Array(84);for(let A=0;A<21;A++){let I=$y[A]*4;w[A*4]=C[I],w[A*4+1]=-C[I+1],w[A*4+2]=-C[I+2],w[A*4+3]=C[I+3]}this.pose.push(w)}this.tri=new Uint32Array(r);for(let y=0;y<r;y++)this.tri[y]=this.to[f[y]];this.at=new Float32Array(n*3),this.nr=new Float32Array(n*3),this.ao=new Float32Array(n);let m=y=>y>=6&&y<=9?1:y>=14&&y<=17?2:y>=10&&y<=12?3:y>=18?4:0,x=[[],[],[],[],[]];for(let y=0;y<n;y++){let C=[0,0,0,0,0];for(let A=0;A<4;A++)C[m(l[y*4+A])]+=u[y*4+A]/255;let w=0;for(let A=0;A<5;A++)C[A]<.02?C[A]=0:w+=C[A];for(let A=0;A<5;A++)C[A]&&x[A].push([y,C[A]/w])}this.part=x.map(y=>({v:Uint16Array.from(y,C=>C[0]),w:Float32Array.from(y,C=>C[1])})),this.out=new Float32Array(s*8),this.buf=new ci(this.out,8),this.buf.setUsage(Os);let g=this.geo,p=(y,C,w)=>g.setAttribute(y,new qn(this.buf,C,w));p("position",3,0),p("normal",3,3),p("vc",2,6);let S=new Float32Array(s*4),b=new Float32Array(s*4);for(let y=0;y<s;y++){let C=this.to[y];for(let w=0;w<4;w++)S[y*4+w]=l[C*4+w],b[y*4+w]=u[C*4+w]/255;this.out[y*8+6]=d[y]/20/(e?12.75:1)}g.setAttribute("bi",new Kt(S,4)),g.setAttribute("wt",new Kt(b,4)),g.setAttribute("rp",new Kt(h,3)),g.setIndex(new Kt(new Uint16Array(f),1))}update(t,e,n=0){n!==this.take&&(this.take=n,this.fresh=!0);let{n:s,np:r,P:a,off:o,tw:c,at:h,nr:f,ao:l,tri:u,to:d,out:m,k:x}=this,g=t.R,p=new be,S=[];for(let w=0;w<21;w++)wp[w]>=0?p.copy(g[wp[w]]).invert().multiply(g[w]):p.copy(g[w]),S.push([p.x,p.y,p.z,p.w]);let b=t.X[2],y=b.distanceTo(this.last)>1.5||this.fresh;this.fresh=!1,this.last.copy(b),e=Math.min(e,.05);for(let w=0;w<5;w++){let A=new Float32Array(r*2),I=0,M=0;for(let D=0;D<r*2;D++){let P=0,U=this.pose[D];for(let[F,O]of Jy[w]){let Z=S[F],q=Math.min(1,Math.abs(Z[0]*U[F*4]+Z[1]*U[F*4+1]+Z[2]*U[F*4+2]+Z[3]*U[F*4+3])),it=2*Math.acos(q);P+=O*it*it}A[D]=1/((P+.03)*(P+.03)),M=Math.max(M,A[D])}for(let D=0;D<r*2;D++)A[D]=Math.max(0,A[D]-M*.04),I+=A[D];let _=this.w[w],T=this.d[w];for(let D=0;D<r*2;D++){let P=A[D]/I;if(y)_[D]=P,T[D]=0;else for(let U=0;U<2;U++)T[D]+=((P-_[D])*210-T[D]*17)*e/2,_[D]+=T[D]*e/2}}if(y)this.trail.copy(b),this.tv.set(0,0,0);else for(let w=0;w<3;w++){let A=e/3;this.tv.addScaledVector(b.clone().sub(this.trail),420*A).multiplyScalar(Math.exp(-A*19)),this.trail.addScaledVector(this.tv,A)}let C=this.trail.clone().sub(b).clampLength(0,.03).applyQuaternion(p.copy(g[1]).invert());for(let w=0;w<s;w++){let A=a[w*4+3]*.8;h[w*3]=a[w*4]+C.x*A,h[w*3+1]=a[w*4+1]+C.y*A,h[w*3+2]=a[w*4+2]+C.z*A,l[w]=0}f.fill(0);for(let w=0;w<5;w++){let{v:A,w:I}=this.part[w],M=this.w[w];for(let _=0;_<r*2;_++){let T=M[_];if(Math.abs(T)<.004)continue;let D=_>=r,P=_%r*s*4,U=T*.5/32767,F=D?-U:U,O=T/32767;for(let Z=0,q=A.length;Z<q;Z++){let it=A[Z],gt=I[Z],wt=P+(D?c[it]:it)*4,It=it*3;h[It]+=o[wt]*F*gt,h[It+1]+=o[wt+1]*U*gt,h[It+2]+=o[wt+2]*U*gt,l[it]+=o[wt+3]*O*gt}}}for(let w=0,A=u.length;w<A;w+=3){let I=u[w]*3,M=u[w+1]*3,_=u[w+2]*3,T=h[M]-h[I],D=h[M+1]-h[I+1],P=h[M+2]-h[I+2],U=h[_]-h[I],F=h[_+1]-h[I+1],O=h[_+2]-h[I+2],Z=D*O-P*F,q=P*U-T*O,it=T*F-D*U;f[I]+=Z,f[I+1]+=q,f[I+2]+=it,f[M]+=Z,f[M+1]+=q,f[M+2]+=it,f[_]+=Z,f[_+1]+=q,f[_+2]+=it}for(let w=0;w<s;w++){let A=w*3,I=1/(Math.sqrt(f[A]*f[A]+f[A+1]*f[A+1]+f[A+2]*f[A+2])||1);f[A]*=I,f[A+1]*=I,f[A+2]*=I}for(let w=0,A=this.r;w<A;w++){let I=d[w]*3,M=w*8;m[M]=h[I]*x,m[M+1]=h[I+1]*x,m[M+2]=h[I+2]*x,m[M+3]=f[I],m[M+4]=f[I+1],m[M+5]=f[I+2],m[M+7]=l[d[w]]}this.buf.needsUpdate=!0}};var Ky={easy:[2,6,10,14,2,16,30,15,-1,24,36,18,-1,30,40,20,-3,33,40,20],open:[10,-4,2,4,8,3,14,7,1,5,17,9,-5,9,20,10,-13,7,17,9],wide:[18,-8,-2,-4,13,-10,8,3,3,-8,8,4,-8,-7,9,5,-20,-10,8,4],fist:[-6,18,24,26,1,52,66,32,0,58,72,36,0,62,74,36,0,64,70,34],flat:[-4,6,6,8,0,6,10,5,0,7,11,6,0,8,12,6,1,8,12,6],grip:[-8,16,14,26,0,46,46,20,0,50,50,24,0,54,56,28,0,56,58,28]},_c=class{constructor(t,e){et(this,"geo",new ce);et(this,"n");et(this,"left");et(this,"m");et(this,"rig");et(this,"P");et(this,"ix");et(this,"wl");et(this,"b");et(this,"out");et(this,"buf");et(this,"nr");et(this,"a",[new Float32Array(20),new Float32Array(20)]);et(this,"d",[new Float32Array(20),new Float32Array(20)]);et(this,"k");et(this,"first",!0);et(this,"t",0);et(this,"take",-1);let[n,s,r,a]=new Uint32Array(t,0,4),o=16;this.n=n,this.left=s,this.m=a,this.k=e?.5:1,this.rig=new Float32Array(t,o,180),o+=720,this.P=new Float32Array(t,o,n*12),o+=n*48,this.ix=new Uint16Array(t,o,r),o+=r*2,this.wl=new Uint16Array(t,o,n),o+=n*2,this.b=new Uint8Array(t,o,n*4),this.nr=new Float32Array(a*3),this.out=new Float32Array(n*8),this.buf=new ci(this.out,8),this.buf.setUsage(Os);let c=(u,d,m)=>this.geo.setAttribute(u,new qn(this.buf,d,m));c("position",3,0),c("normal",3,3),c("vc",2,6);let h=new Float32Array(n*4),f=new Float32Array(n*4),l=new Float32Array(n*3);for(let u=0;u<n;u++){let d=u*12,m=Math.min(1,this.P[d+6]),x=u<s?8:16;h[u*4]=x,h[u*4+1]=x-1,f[u*4]=1-m,f[u*4+1]=m;for(let g=0;g<3;g++)l[u*3+g]=this.P[d+3+g]*this.k;this.out[u*8+6]=2/(e?12.75:1),this.out[u*8+7]=this.P[d+7]}this.geo.setAttribute("bi",new Kt(h,4)),this.geo.setAttribute("wt",new Kt(f,4)),this.geo.setAttribute("rp",new Kt(l,3)),this.geo.setIndex(new Kt(new Uint16Array(this.ix),1))}update(t,e,n=0){n!==this.take&&(this.take=n,this.first=!0),e=Math.min(e,.05),this.t+=e;let{n:s,left:r,P:a,b:o,wl:c,nr:h,out:f,ix:l,k:u,rig:d}=this,m=[0,1].map(()=>Array.from({length:16},()=>new se)),x=new z,g=new be,p=new be,S=new z,b=new z(1,1,1);for(let y=0;y<2;y++){let C=this.a[y],w=this.d[y],A=t[y];for(let _=0;_<20;_++){let T=0,D=0;for(let U in A)T+=Ky[U][_]*A[U],D+=A[U];T/=D||1;let P=_>>2;if(_%4&&(T+=Math.sin(this.t*(.7+P*.13)+P*1.9+y*2.4)*2.2+(y?1.5:-1.5)*(P-2)),this.first)C[_]=T,w[_]=0;else{let U=150-P*14;w[_]+=((T-C[_])*U-w[_]*19)*e,C[_]+=w[_]*e}}let I=y*90,M=y?-1:1;for(let _=0;_<5;_++)for(let T=0;T<3;T++){let D=I+(_*3+T)*3;S.fromArray(d,D),x.fromArray(d,D+45),g.setFromAxisAngle(x,-C[_*4+1+T]*Math.PI/180),T||(x.set(.678*M,.696,.236).normalize(),g.premultiply(p.setFromAxisAngle(x,-M*C[_*4]*Math.PI/180)));let P=m[y][1+_*3+T];P.compose(S,g,b),P.multiply(new se().makeTranslation(-S.x,-S.y,-S.z)),T&&P.premultiply(m[y][_*3+T])}}this.first=!1;for(let y=0;y<s;y++){let C=y*12,w=a[C],A=a[C+1],I=a[C+2],M=m[y<r?0:1],_=0,T=0,D=0;for(let U=0;U<4;U++){let F=a[C+8+U];if(F<.002)continue;let O=M[o[y*4+U]].elements;_+=F*(O[0]*w+O[4]*A+O[8]*I+O[12]),T+=F*(O[1]*w+O[5]*A+O[9]*I+O[13]),D+=F*(O[2]*w+O[6]*A+O[10]*I+O[14])}let P=y*8;f[P]=_*u,f[P+1]=T*u,f[P+2]=D*u}h.fill(0);for(let y=0;y<l.length;y+=3){let C=l[y]*8,w=l[y+1]*8,A=l[y+2]*8,I=f[w]-f[C],M=f[w+1]-f[C+1],_=f[w+2]-f[C+2],T=f[A]-f[C],D=f[A+1]-f[C+1],P=f[A+2]-f[C+2],U=M*P-_*D,F=_*T-I*P,O=I*D-M*T;for(let Z=0;Z<3;Z++){let q=c[l[y+Z]]*3;h[q]+=U,h[q+1]+=F,h[q+2]+=O}}for(let y=0;y<s;y++){let C=c[y]*3,w=y*8,A=1/(Math.hypot(h[C],h[C+1],h[C+2])||1);f[w+3]=h[C]*A,f[w+4]=h[C+1]*A,f[w+5]=h[C+2]*A}this.buf.needsUpdate=!0}};var sn=z,$n=.055,Jn=.065,Fn=.13,kr=1.6,Qy=9.81,jy=.55,t2=[[-$n,-Jn,-Fn],[$n,-Jn,-Fn],[-$n,Jn,-Fn],[$n,Jn,-Fn],[-$n,-Jn,Fn],[$n,-Jn,Fn],[-$n,Jn,Fn],[$n,Jn,Fn],[0,.165,-.075],[0,.165,.075]].map(i=>new sn(i[0],i[1],i[2])),e2=new sn(3/(kr*(Jn*Jn+Fn*Fn)),3/(kr*($n*$n+Fn*Fn)),3/(kr*($n*$n+Jn*Jn))).multiplyScalar(.8),yn=new sn,vu=new sn,Br=new sn,Ws=new sn,bc=new sn,Sp=new be,n2=new be,xu=new sn(0,0,-Fn-.005),ys=class{constructor(){et(this,"p",new sn);et(this,"v",new sn);et(this,"q",new be);et(this,"w",new sn);et(this,"hits",0);et(this,"knock",0);et(this,"still",0);et(this,"soft",1)}copy(t){return this.p.copy(t.p),this.v.copy(t.v),this.q.copy(t.q),this.w.copy(t.w),this.hits=0,this.knock=0,this.still=0,this.soft=t.soft,this}inv(t){return t.applyQuaternion(Sp).multiply(e2).applyQuaternion(this.q)}push(t,e,n){vu.copy(this.w).cross(yn).add(this.v);let s=vu.dot(t);if(s>=0)return 0;Br.copy(yn).cross(t);let r=1/kr+this.inv(Br).cross(yn).dot(t),a=-(1+(s<-.7?e:0))*s/r;bc.copy(t).multiplyScalar(a),Ws.copy(vu).addScaledVector(t,-s);let o=Ws.length();if(o>1e-4){Ws.divideScalar(o),Br.copy(yn).cross(Ws);let c=1/kr+this.inv(Br).cross(yn).dot(Ws);bc.addScaledVector(Ws,-Math.min(n*a,o/c))}return this.v.addScaledVector(bc,1/kr),Br.copy(yn).cross(bc),this.w.add(this.inv(Br)),-s}step(t,e){let s=t/4;for(let r=0;r<4;r++){this.v.y-=Qy*s,this.p.addScaledVector(this.v,s);let a=this.w.length();a>1e-4&&this.q.premultiply(n2.setFromAxisAngle(Ws.copy(this.w).divideScalar(a),a*s)).normalize(),Sp.copy(this.q).invert();let o=0,c=0;for(let l of t2){yn.copy(l).applyQuaternion(this.q);let u=this.p.x+yn.x,d=this.p.y+yn.y,m=this.p.z+yn.z,x=jt(u,m)-d;if(x<=0)continue;if(x>.14){this.p.x-=this.v.x*s*2,this.p.z-=this.v.z*s*2,this.v.x*=-.3,this.v.z*=-.3;break}c++,o=Math.max(o,x);let g=this.push(i2,.34*this.soft,jy);g>.7&&(this.hits++,this.knock=Math.max(this.knock,g))}if(o&&(this.p.y+=Math.max(0,o-.001)*.5),c>(this.soft<1?0:2)){let l=Math.exp(-s*(this.soft<1?3:5));this.w.multiplyScalar(l),this.v.multiplyScalar(l)}if(e)for(let l of e){yn.copy(l).sub(this.p);let u=yn.length();if(u>.23||u<.001)continue;let d=Tp.copy(yn).divideScalar(-u);yn.setLength(Math.min(u,.09)),this.push(d,.1,.3),this.p.addScaledVector(d,(.23-u)*.3)}for(let l of Le){let u=this.p.x-l.x,d=this.p.z-l.z;if(Math.abs(d)>2)continue;let m=Math.hypot(u,d),x=l.r+.1;m<x&&this.p.y<l.h&&(yn.set(-u/m*.09,0,-d/m*.09),this.push(Tp.set(u/m,0,d/m),.35,.3),this.p.x=l.x+u/m*x,this.p.z=l.z+d/m*x)}let h=this.p.x,f=this.p.z;fi(this.p,.16),this.p.x!==h&&(this.v.x*=-.3),this.p.z!==f&&(this.v.z*=-.3)}this.still=this.v.lengthSq()+this.w.lengthSq()*.01<.004?this.still+t:0}lens(t){return t.copy(xu).applyQuaternion(this.q).add(this.p)}},i2=new sn(0,1,0),Tp=new sn,yu=(i,t,e,n,s,r)=>{let a=new ys().copy(i),o=-1e9;t(a,0);let c=new sn,h=new sn,f=new sn,l=new sn,u=new ys;for(let d=0;d<e;d++){u.copy(i),t(u,d);let m=u.w.clone(),x=u.v.clone();for(let p=0;p<s*60;p++)u.step(1/60);c.set(0,0,-1).applyQuaternion(u.q),h.set(0,1,0).applyQuaternion(u.q),u.lens(l),f.copy(n).sub(l).normalize();let g=c.dot(f)*2-Math.max(0,-c.y-.22)*5-Math.max(0,c.y-.5)*2.5+(Math.abs(h.y)<.8?r:0)-(l.y-jt(l.x,l.z)<.03?3:0)-d*.01;g>o&&(o=g,a=new ys().copy(i),a.v.copy(x),a.w.copy(m))}return a.score=o,a};function Ap({set:i,live:t,body:e,rig:n,boardG:s,deckG:r,wheels:a,cam:o,dome:c,things:h,bits:f}){let l={p:new z,v:new z,a:new z,h:0,roll:0,kick:0,low:0},u=[],d=new z,m={p:new z,v:new z,w:new z,q:new be,down:0},x={follow:{o:[-.58,.24,1.02],l:[.1,.74,-.14],r:-.05},side:{o:[1.1,.22,-.34],l:[0,.78,.02],r:.07},front:{o:[.58,.22,-1.08],l:[.04,.8,.06],r:.05},wide:{o:[-.95,.34,1.75],l:[.35,.62,-.5],r:-.03},gpo:{o:[-17,1.6,-.4],l:[7,5.6,-.4],r:0},corner:{o:[-1.2,1.5,3.2],l:[2.2,2.2,-3],r:0},lane:{o:[-1.6,1.4,1],l:[3,1.9,-1.4],r:0},face:{o:[.38,1.1,-.62],l:[.1,1.36,-.14],r:0},sun:{o:[-1,.5,1],l:[1.5,.75,-1],r:0},near:{o:[-1.5,.95,-1],l:[.9,.1,-3.6],r:0},prop:{o:[-.7,.62,1],l:[1.3,.3,-2.6],r:0},house:{o:[-1.6,1.3,1.5],l:[6,4,-4.5],r:0},over:{o:[-6,1.7,3],l:[-14,3.2,-8],r:0},side2:{o:[-2.5,1.6,1],l:[9,.6,-5],r:0},gest:{o:[.62,1.22,-.34],l:[0,1.22,0],r:0},feet:{o:[.55,.62,-.05],l:[0,.1,-.02],r:0},ground:{o:[-.42,.16,.62],l:[.1,.12,-.6],r:-.04}},g=N=>new z(N[0],N[1],N[2]),p=N=>Math.sin(N*1.7)*.5+Math.sin(N*3.1+1.3)*.3+Math.sin(N*7.3+.4)*.2,S=new z(0,1,0),b=(N,k)=>g(N).applyAxisAngle(S,-k),y=(N,k,B)=>{let tt=Math.min(1,Math.max(0,(B-N)/(k-N)));return tt*tt*(3-2*tt)},C=0,w=-1,A=0,I=!1,M=0,_=0,T=new Ke,D=new Ke,P=new Ke;T.add(D),D.add(P),D.position.y=-.075;let U={on:!1,kind:"",t:0,n:0,wait:32,hit:0,box:new ys,turn:0},F={t:9,s:1,want:0,post:null},O={t:9,s:1},Z={on:!1,t:0,v:new z,side:1},q=()=>{let N=Math.sin(v.th),k=-Math.cos(v.th);if(wi(v.x+N*13,v.z+k*13))return!1;for(let B=1;B<14;B+=.35){let tt=v.x+N*B,nt=v.z+k*B;if(Math.abs(jt(tt,nt)-v.y)>.05||Le.some(lt=>Math.hypot(tt-lt.x,nt-lt.z)<lt.r+.4))return!1}return!0},it=(N,k)=>{U.on=!0,U.kind=N,U.t=U.hit=0,U.n++,U.box=k,O.t=9,F.t=9,F.want=0,nn.push("trip")},gt=()=>{let N=new ys;return N.q.copy(o.quaternion),N.p.copy(l.p).sub(xu.clone().applyQuaternion(N.q)),N},wt=()=>{if(U.on)return;let N=new z(Math.sin(l.h),0,-Math.cos(l.h)),k=new z(-N.z,0,N.x),B=n.position.clone().addScaledVector(d,2.4);B.y+=.6,it("slip",yu(gt(),(tt,nt)=>{let lt=nt%2?-1:1,zt=nt/24;tt.v.copy(l.v).multiplyScalar(.75).addScaledVector(k,lt*(.15+.3*zt)),tt.v.y=2+.7*(nt*7%5)/5,tt.w.copy(k).multiplyScalar(-(5.5+5*(nt*5%7)/7)).addScaledVector(N,lt*(1.2+3.5*(nt*3%4)/4)).addScaledVector(S,lt*.8)},24,B,2.2,.7))},It=()=>{if(U.on)return;let N=n.position.clone(),k=N.clone().sub(l.p).setY(0),B=Math.max(.3,k.length()),tt=k.divideScalar(B),nt=new z(-tt.z,0,tt.x),lt=N.clone();lt.y=jt(lt.x,lt.z)+.2,it("over",yu(gt(),(zt,rt)=>{let dt=rt%2?-1:1,_t=.6+.03*(rt%5),Ut=B+.75+.12*(rt%4);zt.v.copy(tt).multiplyScalar(Ut/_t).addScaledVector(nt,dt*.12),zt.v.y=Wt*_t/2+(.1-l.p.y+jt(N.x,N.z))/_t,zt.soft=.35,zt.w.copy(nt).multiplyScalar(-(.9+.42*(rt*5%6))).addScaledVector(tt,dt*.55*(rt%4)).addScaledVector(S,dt*.5*(rt%3))},24,lt,1.9,.5))},Wt=9.81,X=N=>{let k=U,B=k.box,tt=B.hits;k.t+=N,B.knock=0,k.kind==="slip"&&k.t>2.9&&!e.doll?(B.p.y+=N*(k.t-2.9)*4,B.v.y=0,B.w.set(1.4,.5,.3),B.q.premultiply(new be().setFromAxisAngle(new z(1,.3,0).normalize(),N*(k.t-2.9)*5)).normalize()):B.step(N,k.kind==="over"&&k.t>.1?e.X:void 0),(B.knock>.8&&B.hits>tt&&k.t-k.last>.05||B.hits&&!k.hit)&&(l.kick=Math.min(1,B.knock*.3),nn.push("clack"),k.last=k.t),k.hit=B.hits,B.lens(l.p),l.p.y=Math.max(l.p.y,jt(l.p.x,l.p.z)+.06),l.v.copy(B.v),l.kick*=Math.exp(-N*7),k.t>3.2&&!e.doll&&v.mode==="ground"&&v.push<0&&(Dt(),t.have=!1)},at=()=>{O.t=0,O.s*=-1,nn.push("thumb")},st=()=>{let N=Math.sin(l.h),k=-Math.cos(l.h),B=Le.filter(tt=>tt.h>.9).map(tt=>{let nt=tt.x-l.p.x,lt=tt.z-l.p.z;return{p:tt,a:nt*N+lt*k,b:Math.abs(-nt*k+lt*N)}}).filter(tt=>tt.a>2.2&&tt.a<6&&tt.b<tt.p.r+1.3&&((tt.p.x-n.position.x)*-k+(tt.p.z-n.position.z)*N)*-Math.sign(ht.k)<-.25-tt.p.r).sort((tt,nt)=>tt.a-nt.a)[0];return!B||Gt()?!1:(F.want=2.2,F.post=B.p,!0)},ct=()=>{if(U.on||Z.on)return;let N=new z(Math.sin(l.h),0,-Math.cos(l.h)),k=Math.max(3.2,Math.min(5,Math.hypot(l.v.x,l.v.z))),B=l.p.x-n.position.x,tt=l.p.z-n.position.z;Z.on=!0,Z.t=0,Z.v.copy(N).multiplyScalar(k),Z.side=Math.sign(B*-N.z+tt*N.x)||-1,nn.push("skid")},Lt=["thumb","slip","pole"],Ct=N=>N==="thumb"?(at(),!0):N==="pole"?st():(wt(),!0),qt=()=>{if(!U.on){if(v.mode==="slam"){(U.alt=!U.alt)?ct():It();return}for(let N=0;N<3;N++)if(Ct(Lt[U.turn++%3]))return}},ye=N=>{O.t+=N,F.t+=N,F.want-=N;let k=v.mode==="slam";if(k&&!I&&A++,I=k,!i.trip||U.on)return;if(k){let tt=A%9;v.slamT<.5&&!Z.on&&((tt===2||tt===7)&&v.slamT>.08?ct():tt===5&&v.slamT>.42&&It());return}if(v.v>2.4&&v.mode==="ground"&&(U.wait-=N),U.wait>0||v.v<3||v.mode!=="ground"||v.c||v.push>=0||v.man||Math.abs(v.lean)>.06)return;let B=Lt[U.turn%3];B==="slip"&&!q()||(Ct(B)?(U.turn++,U.wait=30+U.turn*37%35):U.wait<-25&&U.turn++)},ht={k:-1,to:-1,from:-1,t:1,hold:3.5,n:0,fix:void 0,acc:0,th:0,want:0,wt:0},Gt=()=>ht.t<1,G=(N,k=ht.k)=>{if(!(N.o[2]>0)||Math.abs(N.o[0])>N.o[2])return N;let B=Math.atan2(-N.o[0],N.o[2]),tt=Math.hypot(N.o[0],N.o[2])*(1+.13*(1-k*k));return{o:[Math.sin(B*k)*tt,N.o[1],Math.cos(B*k)*tt],l:[-N.l[0]*k,N.l[1],N.l[2]],r:-N.r*k}},He=(N,k)=>{let B=G(x.follow,N),tt=b(B.o,v.th),nt=n.position.x+d.x*k+tt.x,lt=n.position.z+d.z*k+tt.z;return!wi(nt,lt)&&Math.abs(nt)<36&&nt<8.6&&Math.abs(jt(nt,lt)-jt(n.position.x+d.x*k,n.position.z+d.z*k))<.3&&!Le.some(zt=>zt.h>.3&&Math.hypot(nt-zt.x,lt-zt.z)<zt.r+.3)},te=(N,k=!1)=>{if(N===ht.to||Gt())return!1;if(!k){for(let B=0;B<=10;B++)if(!He(ht.k+(N-ht.k)*B/10,B*.16))return!1;for(let B=1.6;B<3.4;B+=.15)if(!He(N,B))return!1}return ht.from=ht.k,ht.to=N,ht.t=0,ht.n++,ht.hold=2.2,ht.want=0,!0},re=N=>{let k=v.th-ht.th;if(k=Math.atan2(Math.sin(k),Math.cos(k)),ht.th=v.th,Math.abs(k)>.3?ht.acc=ht.want=0:v.mode==="ground"&&(ht.acc=ht.acc*Math.exp(-N/1.3)+k),ht.wt-=N,ht.wt<0&&(ht.want=0),Math.abs(ht.acc)>.24&&(ht.want=ht.acc>0?-1:1,ht.wt=2.5),ht.fix!==void 0){ht.k=ht.to=ht.fix?1:-1,ht.t=1;return}if(Gt()){ht.t=Math.min(1,ht.t+N/1.45*(v.mode==="ground"&&!v.c?1:.35)),ht.k=ht.from+(ht.to-ht.from)*ht.t*ht.t*ht.t*(ht.t*(ht.t*6-15)+10);return}if(i.sides&&(ht.hold-=N,!(v.mode!=="ground"||v.c||v.man||v.v<1.2||U.on||Z.on||F.want>0||F.t<2||O.t<2||l.kick>.1))){if(ht.want&&ht.want!==ht.to&&ht.hold<0){te(ht.want);return}!ht.want&&ht.hold<0&&!He(ht.to,.5)&&!He(ht.to,.9)&&te(-ht.to)}},Dt=()=>{U.on=!1,Gt()&&(ht.k=ht.to,ht.t=1),U.last=-1,Z.on=!1,F.want=0,F.t=9,u.length=0;let N=G(x[i.shot]||x.follow);e.reset(),L(0),d.set(Math.sin(v.th)*v.v,0,-Math.cos(v.th)*v.v);for(let k=0;k<50;k++)L(1/120);l.h=v.h,l.p.copy(n.position).add(b(N.o,l.h)),fi(l.p,.3),l.v.copy(d),l.a.copy(n.position).add(b(N.l,l.h)),l.kick=l.low=0,w=v.take},pe=()=>{xo(),Dt()},Ft=()=>{v.mode==="slam"?(eu(),Dt()):pe()},L=N=>{if(v.mode==="slam"){if(!e.doll){let k=new z(Math.sin(v.th),0,-Math.cos(v.th));e.fall(k.clone().multiplyScalar(v.v*(v.why==="post"||v.why==="wall"||v.why==="edge"?.45:1)).add(new z(0,Math.max(v.vy*.5,.4),0))),m.p.copy(s.position),m.q.copy(s.quaternion),m.v.copy(k).multiplyScalar(v.why==="kerb"||v.why==="post"||v.why==="wall"?-v.v*.18:v.v*.55).add(new z(k.z*-.5,1.5,k.x*.5)),m.w.set(3*k.z,2.2,5),m.down=0}for(let k=0;N>0&&k<1;k++){m.v.y-=9.81*N,m.p.addScaledVector(m.v,N);let B=m.w.length();B>.01&&m.q.premultiply(new be().setFromAxisAngle(m.w.clone().divideScalar(B),B*N)).normalize();let tt=new z(0,1,0).applyQuaternion(m.q),nt=new z(1,0,0).applyQuaternion(m.q),lt=jt(m.p.x,m.p.z),zt=lt+(tt.y>0?.075:.078)*Math.abs(tt.y)+.1*Math.abs(nt.y)+.36*Math.abs(new z(0,0,1).applyQuaternion(m.q).y);if(m.p.y<zt){m.p.y+=Math.min(zt-m.p.y,.02),m.v.y<0&&(m.v.y*=-.32);let rt=new z(0,tt.y>=-.05?1:-1,0),dt=tt.clone().cross(rt);m.w.multiplyScalar(Math.exp(-N*9)).addScaledVector(dt,N*90);let _t=Math.exp(-N*(tt.y>.9?.5:2.6));m.v.x*=_t,m.v.z*=_t}{let rt=m.p.x,dt=m.p.z;fi(m.p,.2),m.p.x!==rt&&(m.v.x*=-.4),m.p.z!==dt&&(m.v.z*=-.4)}}s.position.copy(m.p),s.quaternion.copy(m.q),r.rotation.z*=.9,C+=m.v.length()*N}else{let k=v.airT,B=k/Math.max(.2,v.airFor),tt=v.mode==="air"&&v.popped,nt=v.trick?.34:.62,lt=tt?nt*y(0,.07,k)*(1-y(.1,.52,B))-.05*Math.sin(Math.min(1,Math.max(0,(B-.55)/.45))*Math.PI):0;M+=(lt-M)*(1-Math.exp(-N*48)),N===0&&(M=lt);let zt=tt?.24*Math.sin(Math.max(0,M))*Math.exp(-k*7):0,rt=v.trick?ac[v.trick]:null,dt=v.turn*v.turn*(3-2*v.turn)*.35+v.turn*.65,_t=rt?dt*6.2832*rt.roll*v.g:0,Ut=rt?dt*6.2832*rt.yaw*v.g:0,bt=v.h+v.yo,Jt=v.mode==="ground"&&v.y>-.05?Math.exp(-((v.z%.8+.8)%.8*v.v*9))*.0022:0,Bt=v.mode==="ground"?Math.atan((jt(v.x+Math.sin(v.h)*.18,v.z-Math.cos(v.h)*.18)-jt(v.x-Math.sin(v.h)*.18,v.z+Math.cos(v.h)*.18))/.36):0;_+=((Math.abs(Bt)<(Lr(v.x,v.z)?.45:.2)?Bt:0)-_)*(1-Math.exp(-N*25)),s.position.set(v.x,v.y+.075+zt+Jt+Math.sin(Math.abs(v.tilt))*.18,v.z),T.position.copy(s.position),T.rotation.set(M+v.tilt+_,-bt,0,"YXZ"),P.rotation.z=r.rotation.z=-v.lean*.42,T.updateMatrixWorld(!0),s.rotation.set((M+v.tilt+_)*(v.par?-1:1),-bt-Ut-v.par*Math.PI,_t*(v.par?-1:1),"YXZ"),v.par&&(r.rotation.z*=-1),Ut&&(s.rotation.x*=Math.cos(Ut)),C+=v.v*N*(v.mode==="grind"?.1:1)*(v.par?-1:1)}s.updateMatrixWorld(!0),a.forEach(k=>k.rotation.x=-C/.026),e.doll||(n.position.set(v.x,v.y,v.z),n.rotation.set(0,-v.h-v.yo,0)),N>0&&e.update(N,P.matrixWorld,new z(v.x,v.y,v.z)),e.doll&&(n.position.copy(e.X[0]),n.position.y-=.3),a.forEach((k,B)=>{let tt=k.matrixWorld.elements;e.balls[B].set(tt[12],tt[13],tt[14],.034)})};return{F:l,side:ht,swing:()=>te(-ht.to,!0),shots:x,drop:U,bump:F,thumb:O,pass:Z,slip:wt,over:It,past:ct,pole:st,poke:at,mishap:qt,n1:p,sm:y,recut:Dt,reset:pe,again:Ft,step:N=>{if(ep(N),w!==v.take){Dt();return}let k=n.position.clone();for(L(N),h.step(N,n.position),f.step(N,n.position,e.balls.slice(0,4),i.wet*(i.sky==="snow"?0:1)),e.doll&&N>0?d.lerp(n.position.clone().sub(k).divideScalar(N),Math.min(1,N*9)):d.set(Math.sin(v.th)*v.v,0,-Math.cos(v.th)*v.v),u.push({t:v.t,p:n.position.clone(),h:v.th});u.length>2&&u[1].t<v.t-.13;)u.shift();if(ye(N),U.on){X(N);return}re(N);let B=G(x[i.shot]||x.follow),tt=u[0].p.clone().addScaledVector(d,.12);l.h+=Math.atan2(Math.sin(u[0].h-l.h),Math.cos(u[0].h-l.h))*(1-Math.exp(-N*2.4));let nt=v.mode==="ground"?v.c:v.mode==="air"&&v.popped?.7:0;l.low+=(nt-l.low)*(1-Math.exp(-N*7));let lt=d.length(),zt=Math.pow(Math.max(0,Math.sin(v.t*2.6)),3)*Math.min(1,lt/3),rt=1-.13*l.low,dt=b([B.o[0]*rt,0,B.o[2]*rt],l.h),_t=tt.clone().add(dt),Ut=jt(l.p.x,l.p.z),bt=jt(n.position.x,n.position.z),Jt=Math.max(Ut,-.12,bt>.6?bt:-1,n.position.y-1);_t.y=Jt+B.o[1]-.06*l.low+zt*.035+p(v.t*1.1)*.02+Math.max(0,n.position.y-Math.max(0,Jt))*.18,_t.x+=p(v.t*.8+4)*.05,_t.z+=p(v.t*.7+9)*.08;let Bt=F.want>0?F.post:null;if(Bt&&(_t.x=Bt.x+.04,_t.z-=.12),F.t<.55&&_t.copy(l.p).addScaledVector(d,-.24),Z.on){Z.t+=N;let ot=Z.v.clone().normalize(),$=-ot.z,j=ot.x,pt=l.p.x-n.position.x,ut=l.p.z-n.position.z,Nt=pt*$+ut*j,ie=pt*ot.x+ut*ot.z;Z.v.multiplyScalar(Math.exp(-N*(ie>.3?1.7:.25))),d.copy(Z.v);let we=Math.max(0,.62-Math.abs(Nt))*Z.side*(Math.abs(ie)<1.6?1:0);_t.set(l.p.x+Z.v.x*.24+$*we,_t.y+.05,l.p.z+Z.v.z*.24+j*we)}for(let ot of Le){let $=_t.x-ot.x,j=_t.z-ot.z;if(Math.abs(j)>3||ot.h<.5||ot===Bt)continue;let pt=Math.hypot($,j),ut=ot.r+.26;pt<ut&&(_t.x=ot.x+$/pt*ut,_t.z=ot.z+j/pt*ut)}l.v.addScaledVector(_t.clone().sub(l.p).multiplyScalar(46).sub(l.v.clone().sub(d).multiplyScalar(11)),N),l.p.addScaledVector(l.v,N);let le=Ut+.07;l.p.y<le&&(l.p.y+=(le-l.p.y)*Math.min(1,N*30),l.v.y=Math.max(l.v.y,0));for(let ot of Le){let $=l.p.x-ot.x,j=l.p.z-ot.z;if(Math.abs(j)>3||ot.h<.5)continue;let pt=Math.hypot($,j),ut=ot.r+.16;if(pt<ut){let Nt=$/pt,ie=j/pt,we=-(l.v.x*Nt+l.v.z*ie);l.p.x=ot.x+Nt*ut,l.p.z=ot.z+ie*ut,we>.9&&F.t>1&&i.trip+F.want>0&&(F.t=0,F.want=0,F.post=ot,F.s=Math.sign(Nt)||1,l.v.set(Nt*we*.22,.5,ie*we*.22),l.kick=1,nn.push("clang"))}}if(fi(l.p,.3),e.doll&&l.p.distanceTo(m.p)<.42){l.kick=1;let $=l.p.clone().sub(m.p).normalize();m.v.addScaledVector($,-1.5),l.v.addScaledVector($,1.2)}l.kick*=Math.exp(-N*5);let V=b(B.l,l.h);e.doll&&(V.y*=.35);{let ot=F.want>0||F.t<.5?F.post:null,$=ot?Math.hypot(ot.x-l.p.x,ot.z-l.p.z):9;if(Z.on){let j=Z.v.clone().normalize(),pt=(l.p.x-n.position.x)*j.x+(l.p.z-n.position.z)*j.z,ut=y(.15,1.5,pt),Nt=n.position.clone();Nt.y+=.22;let ie=l.p.clone().addScaledVector(j,2.2);ie.y=l.p.y-.05;let we=l.a.clone().sub(l.p).setY(0),ee=Nt.clone().sub(l.p).setY(0),je=Math.atan2(we.x,-we.z),bn=Math.atan2(ee.x,-ee.z);if(ut>0){let Bn=je+Math.atan2(Math.sin(bn-je),Math.cos(bn-je))*(1-Math.exp(-N*6.5*ut)),En=Math.max(.6,ee.length());l.a.set(l.p.x+Math.sin(Bn)*En,l.a.y+(Nt.y-l.a.y)*Math.min(1,N*5),l.p.z-Math.cos(Bn)*En)}else l.a.lerp(ie.lerp(Nt,y(-.7,-1.6,pt)*.6),1-Math.exp(-N*7))}else l.a.lerp(tt.add(V),1-Math.exp(-N*11));ot&&$<2.4&&l.a.lerp(new z(ot.x,l.p.y+.35,ot.z),1-Math.exp(-N*(F.t<.5?9:5)))}l.roll=B.r+p(v.t*.9+2)*.035+v.lean*.12+Math.sin(v.t*47)*l.kick*.1},aim:()=>{let N=Math.exp(-((l.p.z%.8+.8)%.8*l.v.length()*4)),k=Math.min(1,l.v.length()/3),B=(Math.sin(v.t*191)+Math.sin(v.t*263+1))*.5,tt=(.0016+.004*N)*k+l.kick*.03;if(i.rigid){let nt=x[i.shot];l.p.copy(n.position).add(g(nt.o)),l.a.copy(n.position).add(g(nt.l))}if(o.position.copy(l.p),o.position.y+=B*tt*.6,o.up.set(Math.sin(l.roll),Math.cos(l.roll),0),U.on?o.quaternion.copy(U.box.q):o.lookAt(l.a.x+B*tt,l.a.y+Math.sin(v.t*229)*tt*1.4,l.a.z),F.t<1.6&&!U.on){let nt=Math.exp(-F.t*3.6),lt=1-Math.exp(-F.t*45);o.rotateZ(F.s*lt*nt*(.3+.22*Math.sin(F.t*31))),o.rotateY(F.s*lt*nt*.16*Math.cos(F.t*23)),o.rotateX(lt*nt*.3*Math.cos(F.t*19))}o.updateMatrixWorld(!0),c.position.set(o.position.x,0,o.position.z)}}}var Mc=52,ke=null,_n=null,_u=0,Ep=-1,Rp=-1,Ei=new URLSearchParams(location.search).has("phone")||matchMedia("(pointer: coarse)").matches&&navigator.maxTouchPoints>0;function Cp(){ke=_n=null}function Pp(){if(Ei){if(ke){let i=(ke.cx-ke.x)/Mc,t=(ke.cy-ke.y)/Mc;Math.abs(i)>.16&&(xt.steer=Math.sign(i)*Math.min(1,(Math.abs(i)-.16)/.84)),t<-.5&&(xt.push=!0),t>.6&&(xt.brake=!0)}if(xt.now<Rp&&(xt.push=!0),_n)if(!_n.air)xt.crouch=!0;else{let i=_n.cx-_n.x,t=_n.cy-_n.y;Math.abs(i)>18&&Math.abs(i)>Math.abs(t)&&(xt.spin=Math.sign(i)),Math.abs(t)>18&&Math.abs(t)>=Math.abs(i)&&(xt.on[t>0?"down":"up"]=!0)}xt.now<Ep&&_u&&(xt.spin=_u)}}function Ip(i){if(!Ei)return;document.body.classList.add("phone");let t=document.createElement("div"),e=document.createElement("div"),n=[0,1].map(()=>{let a=document.createElement("i");return a.className="nub",a.hidden=!0,t.append(a),a});t.id="pad",e.id="bar",document.body.append(t,e);for(let[a,o]of i.buttons){let c=document.createElement("button");c.textContent=a,c.onclick=()=>{i.wake(),o()},e.append(c)}let s=()=>{[ke,_n].forEach((a,o)=>{if(n[o].hidden=!a,a){let c=a.cx-a.x,h=a.cy-a.y,f=Math.hypot(c,h)||1,l=Math.min(1,Mc/f);n[o].style.cssText=`left:${a.x}px;top:${a.y}px;--x:${c*l}px;--y:${h*l}px`}})};t.addEventListener("pointerdown",a=>{a.preventDefault(),i.wake();try{t.setPointerCapture(a.pointerId)}catch{}let o={id:a.pointerId,x:a.clientX,y:a.clientY,cx:a.clientX,cy:a.clientY,air:v.mode!=="ground"&&v.mode!=="grind",at:a.timeStamp};if(v.mode==="slam"&&v.slamT>.5){i.again();return}a.clientX<innerWidth/2?ke=ke||o:_n=_n||o,setTimeout(()=>{i.help.hidden=!0},5e3),i.read(),s()}),t.addEventListener("pointermove",a=>{let o=ke?.id===a.pointerId?ke:_n?.id===a.pointerId?_n:null;o&&(o.cx=a.clientX,o.cy=a.clientY,s())});let r=a=>{if(i.wake(),ke?.id===a.pointerId)a.timeStamp-ke.at<220&&Math.hypot(ke.cx-ke.x,ke.cy-ke.y)<12&&(Rp=xt.now+.06),ke=null;else if(_n?.id===a.pointerId){let o=_n;if(_n=null,!o.air&&a.type==="pointerup"){let c=a.clientX-o.x,h=a.clientY-o.y,f=Math.hypot(c,h);f>26&&(c<-.38*f&&(xt.at.left=xt.now),c>.38*f&&(xt.at.right=xt.now),h<-.38*f&&(xt.at.up=xt.now),h>.38*f&&(xt.at.down=xt.now));let l=ke?(ke.cx-ke.x)/Mc:0;Math.abs(l)>.95&&(_u=Math.sign(l),Ep=xt.now+.14)}}else return;i.read(),s()};t.addEventListener("pointerup",r),t.addEventListener("pointercancel",r);for(let a of["touchstart","touchmove","gesturestart","dblclick","contextmenu"])t.addEventListener(a,o=>o.preventDefault(),{passive:!1})}var $i=i=>440*Math.pow(2,(i-69)/12),Mu=["Last bus","Liffey dub","Wet granite","off"],bu=[87,74,166],s2=[.17,.1,0],Lp=[[[38,53,57,60,64],[43,53,57,59,64],[36,52,55,59,62],[45,55,58,61,64]],[[33,57,60,64],[33,57,60,64],[38,57,62,65],[40,56,59,62]],[[40,55,59,62,66],[40,55,59,62,66],[36,55,59,64,66],[38,54,57,61,64]]],r2=[[74,0,0,72,0,69,0,0,67,0,69,0,0,0,0,0],[0,0,71,0,0,69,0,67,0,0,64,0,0,0,0,0],[0,0,0,67,0,0,71,0,74,0,0,72,0,71,0,0],[0,0,69,0,0,0,67,0,0,64,0,0,61,0,0,0]],wc=class{constructor(t,e){this.A=t;et(this,"tune",0);et(this,"step",0);et(this,"next",0);et(this,"bus");et(this,"lp");et(this,"echo");et(this,"send");et(this,"noise");et(this,"r",9);et(this,"mst");let n=()=>t.createGain();this.mst=n(),this.mst.gain.value=.5,this.lp=t.createBiquadFilter(),this.lp.type="lowpass",this.lp.frequency.value=9e3,this.bus=n(),this.send=n(),this.echo=t.createDelay(2);let s=n(),r=t.createBiquadFilter();s.gain.value=.46,r.type="bandpass",r.frequency.value=1100,r.Q.value=.4,this.send.connect(this.echo).connect(r).connect(s).connect(this.echo),r.connect(this.bus),this.bus.connect(this.lp).connect(this.mst).connect(e),this.noise=t.createBuffer(1,t.sampleRate,t.sampleRate);let a=this.noise.getChannelData(0);for(let o=0;o<a.length;o++)a[o]=this.R()*2-1;this.pick(0)}R(){return this.r=this.r*16807%2147483647,this.r/2147483647}pick(t){this.tune=t,this.step=0,this.next=0,t<3&&this.echo.delayTime.setTargetAtTime(60/bu[t]*(t===1?.75:t?1:.75),this.A.currentTime,.05)}env(t,e,n,s,r=this.bus){let a=this.A.createGain();return a.gain.setValueAtTime(1e-4,t),a.gain.linearRampToValueAtTime(e,t+n),a.gain.exponentialRampToValueAtTime(4e-4,t+n+s),a.connect(r),a}osc(t,e,n,s,r){let a=this.A.createOscillator();return a.type=t,a.frequency.setValueAtTime(e,n),a.connect(r),a.start(n),a.stop(s),a}hiss(t,e,n,s,r,a,o=this.bus){let c=this.A.createBufferSource(),h=this.A.createBiquadFilter();c.buffer=this.noise,h.type=e,h.frequency.value=n,h.Q.value=s,c.connect(h).connect(this.env(t,r,.001,a,o)),c.start(t,this.R()*.6,a+.05)}kick(t,e=1){this.osc("sine",150,t,t+.4,this.env(t,.85*e,.002,.3)).frequency.exponentialRampToValueAtTime(46,t+.09),this.hiss(t,"lowpass",1800,.5,.25*e,.015)}snare(t,e=1){this.hiss(t,"bandpass",1900,.5,.62*e,.15),this.hiss(t,"highpass",5e3,.5,.16*e,.09),this.osc("triangle",215,t,t+.15,this.env(t,.32*e,.001,.1)).frequency.exponentialRampToValueAtTime(150,t+.1)}hat(t,e=1,n=.035){this.hiss(t,"highpass",7800,.7,.24*e,n)}bass(t,e,n,s=1){let r=this.A.createBiquadFilter(),a=this.env(e,.5*s,.012,n);r.type="lowpass",r.frequency.setValueAtTime(620,e),r.frequency.exponentialRampToValueAtTime(190,e+.22),r.connect(a),this.osc("triangle",$i(t),e,e+n+.1,r),this.osc("sine",$i(t),e,e+n+.1,r)}keys(t,e,n,s,r=.25){let a=this.A,o=this.env(e,s,.006,n),c=a.createGain(),h=a.createGain(),f=this.osc("sine",$i(t),e,e+n+.1,o);if(f.detune.value=(this.R()-.5)*9,c.gain.setValueAtTime($i(t)*1.3,e),c.gain.exponentialRampToValueAtTime($i(t)*.12,e+.5),h.gain.setValueAtTime($i(t)*.5,e),h.gain.exponentialRampToValueAtTime(1,e+.06),this.osc("sine",$i(t),e,e+n+.1,c),this.osc("sine",$i(t)*7,e,e+.2,h),c.connect(f.frequency),h.connect(f.frequency),r){let l=a.createGain();l.gain.value=r,o.connect(l).connect(this.send)}}pad(t,e,n,s){let r=this.A.createBiquadFilter(),a=this.A.createGain();r.type="lowpass",r.frequency.value=850,a.gain.setValueAtTime(1e-4,e),a.gain.linearRampToValueAtTime(s,e+n*.3),a.gain.linearRampToValueAtTime(1e-4,e+n*1.1),r.connect(a).connect(this.bus);for(let o of[-7,6])this.osc("sawtooth",$i(t),e,e+n*1.12,r).detune.value=o}play(t,e){let n=this.tune,s=e%16,r=Math.floor(e/16),a=Lp[n][r%4],o=60/bu[n]/4,c=Math.floor(r/4)%6,h=r%16===15&&s>=8,f=l=>l[s]!=="."&&l[s]!==void 0;if(n===0){if(r>1&&!h&&(f(r%2?"x.....x..xx.....":"x......x..x.....")&&this.kick(t),f("....x.......x...")&&this.snare(t),f(".......x.x......")&&r%2&&this.snare(t,.16),s%2===0&&this.hat(t,s%4?.8:.5,s===14&&r%4===3?.16:.035)),(s===0||s===10)&&a.slice(1).forEach((u,d)=>this.keys(u,t+d*.012,s?o*5:o*11,s?.055:.085)),r>1&&(s===0&&this.bass(a[0],t,o*6),s===7&&this.bass(a[0]+12,t,o*1.6,.7),s===10&&this.bass(a[0]+7,t,o*3,.85),s===14&&this.bass(Lp[0][(r+1)%4][0]+1,t,o*1.7,.7)),c===2||c===3||c===5){let u=r2[r%4][s];u&&this.keys(u+12,t,o*6,.07,.5)}this.R()<.22&&this.hiss(t+this.R()*o,"highpass",3e3,1,.035*this.R(),.004)}if(n===1){r>0&&!h&&(s===8&&(this.kick(t),this.snare(t,.55)),s%4===2&&this.hat(t,.9,.05),s%4===0&&s&&this.hat(t,.4),s===15&&r%4===3&&(this.snare(t,.4),this.hiss(t,"bandpass",1500,2,.35,.1,this.send))),(s===4||s===12)&&a.slice(1).forEach(d=>{this.keys(d,t,.13,.1,r%4===3?1.1:.35),this.keys(d+12,t,.09,.04,.3)});let u={0:0,3:0,6:7,8:12,11:7,14:3};s in u&&!(r%4===3&&s>8)&&this.bass(a[0]+(a[0]===40&&u[s]===3?4:u[s]),t,o*2.6,1.15),c>1&&s===2&&r%2===0&&this.keys([76,74,72,71][Math.floor(r/2)%4],t,o*7,.075,.9),c>1&&s===7&&r%2===0&&this.keys(69,t,o*7,.065,.9)}n===2&&(r>3&&!h?(f(r%4===3?"x.x.......x..x..":"x.x.......xx....")&&this.kick(t,.9),f(r%4===3?"....x..x.x....x.":"....x..x.x..x..x")&&this.snare(t,s===4||s===12?.85:.28),s%2===0&&this.hat(t,s%4?.75:.45)):s%4===0&&this.hat(t,.4),s===0&&a.slice(1).forEach(u=>this.pad(u,t,o*16,.022)),r>3&&(s===0&&this.bass(a[0],t,o*9,1.1),s===10&&this.bass(a[0]+7,t,o*4,.9)),c>0&&[0,3,6,10,13].includes(s)&&this.keys(a[1+(s+r)%4]+12,t,o*5,.055,.5))}tick(t=.22){if(this.tune>2)return;let e=this.A.currentTime,n=60/bu[this.tune]/4;for(this.next<e&&(this.next=e+.06);this.next<e+t;)this.play(this.next+(this.step%2?n*s2[this.tune]:0),this.step),this.step++,this.next+=n}mood(t){let e=this.A.currentTime;this.lp.frequency.setTargetAtTime(t?320:9e3,e,t?.05:.25)}};var Se=null,_s,Su,Up,Tu,Sc,Dp=0,Ao=!1,Ji=null,Vr=0,wu=(i,t,e)=>{let n=Se.createBufferSource(),s=Se.createBiquadFilter(),r=Se.createGain();return n.buffer=Sc,n.loop=!0,s.type=i,s.frequency.value=t,s.Q.value=e,r.gain.value=0,n.connect(s).connect(r).connect(_s),n.start(),[s,r]};function Gr(){if(Se){Se.state==="suspended"&&Se.resume();return}Se=new AudioContext,_s=Se.createGain(),_s.gain.value=.5;let i=Se.createDynamicsCompressor();_s.connect(i).connect(Se.destination),Sc=Se.createBuffer(1,Se.sampleRate*2,Se.sampleRate);let t=Sc.getChannelData(0),e=1;for(let n=0;n<t.length;n++)e=e*16807%2147483647,t[n]=e/1073741823-1;Su=wu("bandpass",700,.5),Up=wu("lowpass",160,.7),Tu=wu("bandpass",2300,1.4),Ji=new wc(Se,i),Ji.pick(Vr)}var Au=()=>(Vr=(Vr+1)%Mu.length,Ji&&Ji.pick(Vr),Mu[Vr]),Np=(i,t)=>{Vr=i,Ji.pick(i),Ji.step=t},zp=()=>(Ao=!Ao,Se&&(_s.gain.value=Ao?0:.5,Ji.mst.gain.value=Ao?0:.5),Ao),Ie=(i,t,e,n,s=0,r="bandpass")=>{if(!Se)return;let a=Se.currentTime,o=Se.createBufferSource(),c=Se.createBiquadFilter(),h=Se.createGain();if(o.buffer=Sc,c.type=r,c.frequency.value=i,c.Q.value=t,h.gain.setValueAtTime(e,a),h.gain.exponentialRampToValueAtTime(8e-4,a+n),o.connect(c).connect(h).connect(_s),o.start(a,v.t*7.3%1.5,n+.02),s){let f=Se.createOscillator(),l=Se.createGain();f.frequency.setValueAtTime(s,a),f.frequency.exponentialRampToValueAtTime(s*.6,a+n),l.gain.setValueAtTime(e*.7,a),l.gain.exponentialRampToValueAtTime(8e-4,a+n),f.connect(l).connect(_s),f.start(a),f.stop(a+n+.02)}},o2=()=>{if(!Se)return;let i=2+Math.floor(v.t*7%2);for(let t=0;t<i;t++){let e=Se.currentTime+t*.19+v.t*3.7%1*.1,n=Se.createOscillator(),s=Se.createBiquadFilter(),r=Se.createGain();n.type="sawtooth",n.frequency.setValueAtTime(820,e),n.frequency.linearRampToValueAtTime(1250,e+.05),n.frequency.exponentialRampToValueAtTime(700,e+.17),s.type="bandpass",s.frequency.value=2100,s.Q.value=2.5,r.gain.setValueAtTime(1e-4,e),r.gain.linearRampToValueAtTime(.14,e+.03),r.gain.exponentialRampToValueAtTime(6e-4,e+.18),n.connect(s).connect(r).connect(_s),n.start(e),n.stop(e+.2)}};function Eu(){let i=nn.splice(0);if(!Se)return i;Ji.tick(),Ji.mood(v.mode==="slam");let t=Se.currentTime,e=v.mode==="ground",n=v.y<-.05,s=v.v,r=e&&v.sur?1:0,a=(o,c)=>o.setTargetAtTime(c,t,.03);if(a(Su[1].gain,e?Math.min(.55,s*(n?.1:.055)):0),a(Su[0].frequency,(r?330:n?420:780)+s*90),a(Up[1].gain,e?Math.min(.9,s*(r?.2:.11)):0),a(Tu[1].gain,v.mode==="grind"?.34+s*.03:0),a(Tu[0].frequency,v.slide?620+s*60:1700+s*180),e&&(!n||r)){let o=Math.floor((v.z+.2)/(v.sur==="tin"?1.5:.8));o!==Dp&&(Dp=o,s>.4&&(r?Ie(620,1.6,.16+s*.03,.07,v.sur==="tin"?92:128):Ie(1500,2,.1+s*.02,.035,190)))}for(let o of i)o==="pop"&&(Ie(1900,1.1,1,.07,320),Ie(500,.8,.6,.05)),o==="land"&&(Ie(900,.8,.35+v.landHit*.8,.1,130),Ie(2600,2,.3,.04)),o==="catch"&&Ie(1400,2,.4,.04,260),o==="grind"&&Ie(3e3,3,.7,.16,640),o==="slide"&&Ie(700,1,.7,.2,210),o==="trip"&&(Ie(420,.8,.9,.16,120),Ie(1300,.7,.35,.3)),o==="clang"&&(Ie(2100,9,1,.5,430),Ie(760,6,.7,.35,210),Ie(300,1,.8,.09)),o==="skid"&&(Ie(900,.7,.5,.35),Ie(1500,.6,.3,.5)),o==="thumb"&&(Ie(260,.8,.5,.14),Ie(520,.7,.25,.3)),o==="clack"&&(Ie(2600,2.2,1,.05,940),Ie(520,1,.9,.12,210)),o==="cone"&&Ie(620,1.4,.7,.1,170),o==="tock"&&Ie(800,2,.22,.05,240),o==="boing"&&Ie(180,1,.9,.22,95),o==="gull"&&o2(),o==="push"&&Ie(1100,.6,.28,.13),o==="slam"&&(Ie(240,.7,1.2,.28,80),Ie(1500,1,.6,.12));return i}var a2=["mattress","santa","tree"],c2=["pipe","kegs","kayak","sofa","pallets"],Ki=-46,Eo=34,Ro=vn-9,Ru=Nn+9,l2="#map{position:fixed;inset:0;z-index:8;display:grid;place-items:center;background:#000c;touch-action:none}#map[hidden]{display:none}#map canvas{cursor:pointer;display:block}#map button{position:absolute;right:calc(env(safe-area-inset-right) + 14px);top:calc(env(safe-area-inset-top) + 14px);font:inherit;font-size:14px;color:#fff;background:none;border:1.5px solid #fff;border-radius:99px;padding:9px 18px;min-height:40px;cursor:pointer}";function Fp({go:i,filmer:t,set:e}){let n=document.createElement("style");n.textContent=l2,document.head.append(n);let s=document.createElement("div");s.id="map",s.hidden=!0;let r=document.createElement("canvas"),a=document.createElement("button");a.textContent="Close",s.append(r,a),document.body.append(s);let o=2,c=0,h=!1,f=m=>(m-Ki)*o,l=m=>(m-Ro)*o,u=()=>{let m=innerHeight-24,x=74;o=Math.min(m/(Ru-Ro),(innerWidth-20)/(Eo-Ki+2*x/2.2)),c=(Eo-Ki)*o;let g=Math.min(3,devicePixelRatio||1),p=(Ru-Ro)*o,S=c+x*2;r.width=S*g,r.height=p*g,r.style.width=S+"px",r.style.height=p+"px";let b=r.getContext("2d");b.setTransform(g,0,0,g,x*g,0);let y=(_,T,D,P,U)=>{b.fillStyle=U,b.fillRect(f(Math.min(_,T)),l(Math.min(D,P)),Math.abs(T-_)*o,Math.abs(P-D)*o)},C=(_,T,D)=>{b.strokeStyle=T,b.lineWidth=D,b.beginPath(),_.forEach(([P,U],F)=>F?b.lineTo(f(P),l(U)):b.moveTo(f(P),l(U))),b.stroke()};b.save(),b.beginPath(),b.rect(0,0,c,p),b.clip(),y(Ki,Eo,Ro,Ru,"#1b1a19"),y(Ki,Eo,Jh[1],Jh[0],"#22323a");for(let[_,T,D]of[[9,9+Rr,ms.w],[-37-Rr,-37,ms.e]])for(let[P,U]of D)y(_,T,P,U,"#4b4945");y(-37,9,vn,Nn,"#6d6962"),y(Wi[0],Wi[1],vn,Nn,"#3b3a39"),y(Wi[2],Wi[3],vn,Nn,"#3b3a39");for(let _ of Wi)C([[_,vn],[_,Nn]],"#a29c90",Math.max(.7,.25*o));for(let _ of[-11.5,-12.9])C([[_,vn],[_,Nn]],"#777",.6);y(9,27,-26,18,"#8d877b"),y(4.6,9,-12.5,3.9,"#8d877b"),b.restore();let w=en.x;for(let _ of Ja)y(_.x0,_.x1,_.z0,_.z1,"#d79a4a");y(w-1.2,w+1.2,en.s,en.n,"#e8e2d2");for(let[_,T,D]of Ka)y(_-.9,_+.9,T-D,T,"#d79a4a");let A=(_,T,D,P)=>{b.fillStyle=P,b.beginPath(),b.arc(f(_),l(T),D,0,7),b.fill()};for(let _ of $a)c2.includes(_.k)?(b.lineCap="round",C([[_.x,_.z-_.l/2],[_.x,_.z+_.l/2]],"#6fb3c9",3),b.lineCap="butt"):a2.includes(_.k)&&A(_.x,_.z,2.6,"#9bb27a");for(let _ of Le)A(_.x,_.z,Math.max(.8,_.r*o),"#111");for(let _ of vo)A(Yn,_.z,3.2,"#cfcac0");A(Yn,Cr,3.6,"#fff"),b.font="12px ui-sans-serif,system-ui",b.textBaseline="middle";let I=(_,T,D,P,U="#ddd8cd")=>{let F=P?-6:c+6;b.textAlign=P?"right":"left",b.fillStyle=U,b.fillText(_,F,l(D)),C([[(P?-2:c+2)/o+Ki,D],[T,D]],"#ffffff40",.8)};I("GPO",27,-4,!1),I("Spire",Yn,Cr,!0),I("Tram",w-1.2,-9.5,!0),I("River",Ki,-256,!0),I("Bridge",9,-256,!1),b.textAlign="left",[["#d79a4a","ramps"],["#6fb3c9","slides"],["#9bb27a","soft"],["#cfcac0","statues"]].forEach(([_,T],D)=>{let P=p-74+D*18;b.fillStyle=_,b.beginPath(),b.arc(c+11,P,4,0,7),b.fill(),b.fillStyle="#ddd8cd",b.fillText(T,c+21,P)});let M=t();b.strokeStyle="#fff",b.lineWidth=1.4,b.beginPath(),b.arc(f(M.x),l(M.z),3,0,7),b.stroke(),b.save(),b.translate(f(v.x),l(v.z)),b.rotate(v.h),b.fillStyle="#ff4a3a",b.strokeStyle="#000",b.lineWidth=1,b.beginPath(),b.moveTo(0,-9),b.lineTo(6,7),b.lineTo(0,4),b.lineTo(-6,7),b.closePath(),b.fill(),b.stroke(),b.restore()},d={get open(){return!s.hidden},show(m=s.hidden){m!==!s.hidden&&(m?(h=e.pause,e.pause=!0,s.hidden=!1,u()):(s.hidden=!0,e.pause=h))},at:m=>{let x=r.getBoundingClientRect();return{x:(m.clientX-x.left-(x.width-c)/2)/o+Ki,z:(m.clientY-x.top)/o+Ro}}};return a.onclick=m=>{m.stopPropagation(),d.show(!1)},s.addEventListener("click",m=>{if(m.target!==r)return d.show(!1);let{x,z:g}=d.at(m);if(x<Ki||x>Eo)return d.show(!1);for(g=Math.max(vn+6,Math.min(Nn-2,g));wi(x,g);)x+=x>0?-.5:.5;d.show(!1),i(x,g)}),addEventListener("resize",()=>{d.open&&u()}),d}function Op({set:i,live:t,game:e,looks:n,sharp:s}){let{recut:r,reset:a,again:o,mishap:c}=e,h=document.getElementById("panel"),f=[["src","Sharpness",.3,1],["circle","Circle size",.4,.6],["angle","Lens angle",50,74],["wet","Wetness",0,1],["decay","Decay",0,2],["burn","Burn",0,2],["dirt","Dirt",0,2],["plants","Plants",0,2],["fog","Haze",0,4],["blur","Motion blur",0,2],["ca","Colour fringe",0,.1],["drops","Drops on lens",0,1],["shade","Contact shade",0,2],["noise","Noise",0,3],["lamp","Camera light",0,4],["expo","Exposure",.3,2],["slow","Slow motion",.1,1]];for(let[M,_,T,D]of f){let P=document.createElement("label");P.innerHTML=`<span>${_}</span><input type=range min=${T} max=${D} step=${(D-T)/100} value=${i[M]}><i>${i[M]}</i>`;let U=P.querySelector("input");U.oninput=()=>{i[M]=+U.value,M==="src"&&s?.(),P.querySelector("i").textContent=(+U.value).toFixed(2)},h.append(P)}let l=document.createElement("p");h.append(l);let u=[[-.7,4],[.95,-54],[.9,-70],[.9,-92],[.3,-143],[.4,-187],[.5,-235],[-16,-110]].map(([M,_])=>({x:M,z:_,h:0,v:4.4})),d=0,m=document.getElementById("note"),x=0,g=M=>{m.textContent=M,m.hidden=!1,clearTimeout(x),x=setTimeout(()=>{m.hidden=!0},1800)},p=()=>{let M=qa[(qa.indexOf(i.sky)+1)%qa.length];i.sky=M,i.wet=Vi[M].wet;let _=f.findIndex(D=>D[0]==="wet"),T=h.children[_];T&&(T.querySelector("input").value=i.wet,T.querySelector("i").textContent=i.wet.toFixed(2)),g("Weather: "+Vi[M].name)},S=document.getElementById("help"),b=new Set,y=null,C=0,w=Fp({set:i,filmer:()=>e.F.p,go:(M,_)=>{v.spot={x:M,z:_,h:0,v:3},a(),t.have=!1}}),A=()=>{let M=_=>b.has(_);xt.steer=(M("KeyD")?1:0)-(M("KeyA")?1:0),xt.push=M("KeyW"),xt.brake=M("KeyS"),xt.crouch=M("Space"),xt.spin=(M("KeyE")?1:0)-(M("KeyQ")?1:0);for(let _ of["left","right","up","down"])xt.on[_]=M("Arrow"+_[0].toUpperCase()+_.slice(1))};return addEventListener("keydown",M=>{if(M.metaKey||M.ctrlKey||(Gr(),/^(Space|Arrow)/.test(M.code)&&M.preventDefault(),M.repeat))return;b.add(M.code),A(),M.code.startsWith("Arrow")&&(xt.at[M.code.slice(5).toLowerCase()]=xt.now),(M.code==="KeyW"||M.code==="Space")&&(C||(C=1,setTimeout(()=>{C===1&&(S.hidden=!0)},6e3)));let _="follow side front wide ground".split(" ")[+M.key-1];_&&(i.shot=_,r(),t.have=!1),M.key==="p"&&(h.hidden=!h.hidden),M.key==="n"&&(i.hour=i.hour==="night"?"afternoon":"night"),M.key==="c"&&p(),M.key==="v"&&e.swing(),M.key==="t"&&(i.tape=(i.tape+1)%3),M.key==="r"&&o(),M.key==="f"&&c(),M.key==="b"&&v.mode==="ground"&&(v.spot={x:v.x,z:v.z,h:v.h,v:4.4}),M.key==="m"&&w.show(),M.key==="u"&&g(zp()?"Sound off":"Sound on"),M.key==="k"&&g("Music: "+Au()),M.key==="g"&&(i.look=(i.look+1)%n.length,g("Look: "+n[i.look])),M.key==="j"&&(v.spot={...u[d=(d+1)%u.length]},a(),t.have=!1),M.key==="Escape"&&(w.open?w.show(!1):i.pause=!i.pause),M.key==="h"&&(C=2,S.hidden=!S.hidden)}),addEventListener("keyup",M=>{b.delete(M.code),A(),M.code.startsWith("Arrow")&&(xt.at[M.code.slice(5).toLowerCase()]=xt.now)}),addEventListener("blur",()=>{b.clear(),Cp(),A()}),Ei&&(S.innerHTML="Left thumb: slide to lean, up to push, down to brake<br>Right thumb: hold, then let go to pop. Slide it and let go for a trick<br>In the air, hold right and pull sideways to slide on an edge"),Ip({wake:Gr,again:o,read:()=>A(),help:S,buttons:[["Again",o],["Map",()=>w.show(!0)],["Place",()=>{v.spot={...u[d=(d+1)%u.length]},a(),t.have=!1}],["Light",()=>{i.hour=i.hour==="night"?"afternoon":"night"}],["Weather",p],["Filmer",c],["Music",()=>g("Music: "+Au())],["Speed",()=>{h.hidden=!h.hidden}]]}),{map:w,pn:h,sl:f,ms:l,readPad:()=>{let M=[...navigator.getGamepads()].find(F=>F&&F.mapping==="standard");if(!M){y&&(y=null,A());return}let _=F=>M.buttons[F]?.pressed,T=M.axes[0],D=M.axes[2],P=M.axes[3],U=y||{};A(),Math.abs(T)>.14&&(xt.steer=T),_(0)&&(xt.push=!0),_(1)&&(xt.brake=!0),(P>.55||U.down&&P>.25)&&(xt.crouch=!0),(U.down&&!xt.crouch||v.mode==="air"&&v.airT<.12)&&Math.abs(D)>.4&&(xt.at[D<0?"left":"right"]=xt.now),_(4)&&(xt.spin=-1),_(5)&&(xt.spin=1),["up","down","left","right"].forEach((F,O)=>{_(12+O)&&(xt.on[F]=!0,xt.at[F]=xt.now)}),_(3)&&!U.y&&o(),y={down:xt.crouch&&!b.has("Space"),y:_(3)}},readKeys:A,tell:g,hasPad:()=>!!y}}var h2=[[0,"M4 34 C16 30 26 24 30 10 C36 14 38 20 37 26 C48 14 46 -8 34 -30 C58 -18 70 2 66 24 C74 18 78 8 76 -4 C90 8 94 20 92 28 L118 24 L112 64 L80 62 L74 176 L38 170 L46 62 L8 70 Z"],[112,"M10 30 C22 24 28 12 24 -4 C38 4 42 14 42 22 C52 10 52 -4 46 -18 C66 -6 74 12 72 26 C96 28 108 44 106 66 C104 86 94 98 80 104 L112 170 L74 176 L52 114 L48 172 L12 170 Z M50 56 L48 88 C62 90 70 84 71 72 C72 60 64 55 50 56 Z"],[222,"M36 34 C46 26 50 14 44 -6 C56 2 60 10 60 18 C72 0 70 -22 58 -46 C84 -30 96 -4 90 24 L118 172 L80 176 L75 140 L46 140 L36 174 L0 168 Z M62 70 L52 112 L71 112 Z"],[340,"M98 34 L92 70 C78 62 60 60 52 64 C44 69 48 76 60 81 C88 92 106 106 104 134 C102 164 74 180 44 176 C28 174 12 168 2 160 L10 122 C26 136 48 142 60 137 C70 132 66 124 54 119 C28 109 10 96 12 70 C14 48 26 38 40 32 C50 26 52 12 44 -4 C60 4 66 14 66 24 C76 14 76 2 72 -10 C88 2 98 18 98 34 Z"],[452,"M8 30 C22 24 28 10 22 -12 C40 0 48 14 46 30 L42 84 L74 84 L78 30 C84 18 82 0 70 -26 C96 -10 108 10 106 32 C116 26 122 16 122 4 C134 18 136 30 130 42 L112 178 L70 172 L74 122 L40 120 L36 172 L0 176 Z"]],u2=()=>`<svg viewBox="-14 -58 616 250" role="img" aria-label="Trash">${h2.map(([i,t],e)=>`<path transform="translate(${i} ${[6,0,-4,0,6][e]}) rotate(${[-3,-1,0,1,3][e]} 55 90)" d="${t}"/>`).join("")}</svg>`,On=(i,t=1)=>`<b class="${t?"on":""}">${i}</b>`,Hr=(i,t,e,n=0)=>`<svg class="hand" viewBox="0 0 220 110"><rect x="2" y="2" width="216" height="106" rx="14"/><path class="mid" d="M110 10V100"/><circle cx="${i?165:55}" cy="55" r="${n?24:15}"/>${t||e?`<path class="go" d="M${i?165:55} 55 l${t*34} ${e*34} m${-t*9-e*6} ${-e*9-t*6} l${t*9+e*6} ${e*9+t*6} l${-t*9+e*6} ${-e*9+t*6}"/>`:""}</svg>`,Co=[["Push",On("W")+On("S"),"W pushes. S brakes.",Hr(0,0,-1),"Left thumb. Slide up to push, down to brake."],["Lean",On("A")+On("D"),"A and D steer.",Hr(0,1,0),"Left thumb. Slide sideways to steer."],["Pop",On("Space"),"Hold it, then let go. That is an ollie.",Hr(1,0,0,1),"Right thumb. Hold, then let go. That is an ollie."],["Tricks",On("Space")+On("\u2190")+On("\u2192")+On("\u2193")+On("\u2191"),"Press an arrow as you let go of Space. Left kickflip, right heelflip, down shuvit, up 360 shuvit.",Hr(1,-1,0),"Right thumb. Hold, slide, let go. Left kickflip, right heelflip, down shuvit, up 360 shuvit."],["Slide",On("Q")+On("E"),"In the air, hold Q or E near an edge.",Hr(1,1,0),"In the air, hold the right thumb and pull sideways near an edge."],["Fall over",On("R"),"You will, and you get up where you fell. R does it sooner.",Hr(1,0,0,1),"You will. Tap to get back up."]],f2=`#open{position:fixed;inset:0;z-index:9;display:grid;place-items:center;cursor:pointer;touch-action:manipulation;-webkit-user-select:none;user-select:none;-webkit-tap-highlight-color:transparent;background:radial-gradient(circle,#0003,#000a)}#open svg[role]{width:min(66vw,96vh,760px);overflow:visible;fill:#0000;stroke:#fff;stroke-width:5;stroke-linejoin:round}#open{transition:opacity .45s}#open svg[role]{transition:transform .45s ease-in}#open.off{opacity:0;pointer-events:none}#open.off svg[role]{transform:scale(1.12)}#open .go{position:absolute;left:0;right:0;margin:0;display:flex;gap:12px;align-items:center;justify-content:center;top:calc(50% + min(14vw,20vh,160px));font-size:16px;color:#fff}#open .go svg{width:30px;height:46px;fill:none;stroke:#fff;stroke-width:2;stroke-linecap:round;stroke-linejoin:round;animation:slide 1.6s ease-in-out infinite}#open .go.no{animation:no .3s}@keyframes slide{0%{transform:translateY(7px);opacity:0}35%,65%{opacity:1}100%{transform:translateY(-7px);opacity:0}}@keyframes no{25%{transform:translateX(-7px)}75%{transform:translateX(7px)}}@media (prefers-reduced-motion:reduce){#open .go *{animation:none}}
#noob{position:absolute;bottom:calc(env(safe-area-inset-bottom) + 18px);left:50%;transform:translateX(-50%);font:inherit;font-size:13px;color:#fff;background:none;border:1.5px solid #fff;border-radius:99px;padding:9px 22px;min-height:40px;cursor:pointer}#noob:focus-visible,#guide button:focus-visible{outline:2px solid #fff;outline-offset:3px}
#guide{width:min(88vw,430px);text-align:center;color:#fff;background:#000c;border:1px solid #fff5;border-radius:6px;padding:26px 24px 20px;box-sizing:border-box;cursor:default}#guide h2{font-size:26px;line-height:1.1;margin:0 0 18px}#guide .k{min-height:112px;display:flex;gap:8px;align-items:center;justify-content:center}#guide b{min-width:44px;height:44px;box-sizing:border-box;padding:0 12px;line-height:42px;border:1px solid #fff;border-radius:5px;font-size:17px;font-weight:500}#guide .t{font-size:16px;line-height:1.45;min-height:70px;margin:16px 0 14px;position:static;opacity:1}#guide .n{display:flex;justify-content:space-between;align-items:center}#guide button{font:inherit;font-size:14px;color:#fff;background:none;border:1.5px solid #fff;border-radius:99px;padding:10px 18px;min-width:88px;cursor:pointer}#guide button.q{border-color:#0000;opacity:.8}.hand{width:220px;fill:none;stroke:#fff8;stroke-width:2}.hand circle{fill:#fff;stroke:none}.hand .go{stroke:#fff;stroke-width:3}`;function Bp({wake:i,reset:t,set:e}){let n=new URLSearchParams(location.search),s={open:!0,start:()=>{},noob:()=>{}};if(n.has("go"))return s.open=!1,s;let r=document.createElement("style");r.textContent=f2,document.head.append(r);let a=document.createElement("div");a.id="open",document.body.append(a),document.getElementById("help").hidden=!0;let o=document.getElementById("bar");o&&(o.style.visibility="hidden");let c=-1,h=0,f=()=>{c=-1,a.innerHTML=u2()+`<p class="go"><svg viewBox="0 0 22 34" role="img" aria-label="${Ei?"Slide up to go":"Up arrow or W to go forward"}"><path d="M11 32V3M3 11l8-8 8 8"/></svg></p><button id="noob">Noob</button>`,a.querySelector("button").onclick=p=>{p.stopPropagation(),s.noob()}};s.start=()=>{s.open&&(s.open=!1,cancelAnimationFrame(h),i(),e.pause=!1,a.classList.add("off"),setTimeout(()=>a.remove(),500),o&&(o.style.visibility=""),removeEventListener("keydown",m,!0),v.mode!=="ground"&&t())};let l=()=>{if(!s.open)return;s.start();let p=S=>dispatchEvent(new KeyboardEvent(S,{code:"KeyW",key:"w"}));p("keydown"),setTimeout(()=>p("keyup"),450)},u=()=>{let p=a.querySelector(".go");p&&(p.classList.remove("no"),p.offsetWidth,p.classList.add("no"))},d=p=>{c=p;let[S,b,y,C,w]=Co[p];a.innerHTML=`<div id="guide"><h2>${S}</h2><div class="k">${Ei?C:b}</div><p class="t">${Ei?w:y}</p><div class="n"><button class="q">${p?"Back":"Close"}</button><span>${p+1} / ${Co.length}</span><button>${p<Co.length-1?"Next":"Skate"}</button></div></div>`;let[A,I]=a.querySelectorAll("button");A.onclick=M=>{M.stopPropagation(),p?d(p-1):f()},I.onclick=M=>{M.stopPropagation(),p<Co.length-1?d(p+1):l()},I.focus({preventScroll:!0})};s.noob=()=>{i(),d(0)};let m=p=>{if(p.metaKey||p.ctrlKey||p.altKey||/^(Tab|Shift|Meta|Control|Alt)/.test(p.key))return;let S=document.activeElement,b=p.key==="Enter"||p.code==="Space";if(c<0&&S?.id==="noob"&&b){p.stopImmediatePropagation();return}if(c<0&&p.code==="KeyW"){s.start();return}if(p.preventDefault(),p.stopImmediatePropagation(),!p.repeat){if(c<0){p.key==="ArrowUp"?l():u();return}p.key==="Escape"?f():p.key==="ArrowLeft"||p.key==="Backspace"?c?d(c-1):f():b&&S?.closest("#guide")?S.click():c<Co.length-1?d(c+1):l()}};addEventListener("keydown",m,!0);let x=-1;a.addEventListener("pointerdown",p=>{x=c<0&&!p.target.closest("button")?p.clientY:-1}),a.addEventListener("pointermove",p=>{x>=0&&x-p.clientY>18&&(x=-1,l())}),a.style.touchAction="none",a.addEventListener("click",()=>{c<0&&l()});let g=()=>{h=requestAnimationFrame(g);for(let p of navigator.getGamepads?.()||[])if(p&&c<0&&p.buttons.some(S=>S.pressed)){l();return}};return g(),f(),s}var qs=new URLSearchParams(location.search),Tc=qs.has("test"),Yt={src:.34,wet:.62,fog:1,decay:1.45,burn:1,dirt:1.35,plants:1,blur:1,ca:.055,drops:.35,trip:Tc?0:1,sides:Tc?0:1,noise:1.15,expo:1,hour:"afternoon",sky:"wet",lamp:1,rigid:0,circle:.565,angle:68,tape:1,look:0,mirror:.5,shot:"follow",slow:1,pause:!1};for(let[i,t]of qs)i in Yt&&(Yt[i]=isNaN(+t)?t:+t);var d2=1440,kp=720,Vp=540,Wp=new URL(import.meta.url).search,Po=async i=>{let t=await fetch(i+Wp);if(!t.ok)throw Error(i+" is missing ("+t.status+")");return t.arrayBuffer()},Gp=()=>new Promise(i=>setTimeout(i,0));async function p2(){let i=document.getElementById("say"),t=Q=>{window.stage=Q},e=document.getElementById("c");t("graphics");let n=new Ta({canvas:e,antialias:!1,alpha:!1,depth:!1,stencil:!1,powerPreference:"high-performance"}),s=n.getContext();e.addEventListener("webglcontextlost",Q=>{Q.preventDefault(),window.stopped?.("the phone took the graphics away")}),n.outputColorSpace=us,n.toneMapping=xi,n.setPixelRatio(1),n.setSize(kp,Vp,!1),n.autoClear=!0,n.info.autoReset=!1,t("files");let[r,a,o,c,h,f,l]=await Promise.all([Po("street-lite.bin"),Po("skater-lite.bin"),Po("board.bin"),Po("clothes-lite.bin"),Po("hands-lite.bin"),Hp("skin.webp"),Hp("sun-winter.png","none")]);t("street");let u=new Mr,d=new _r,m=new Pe(new ce().setAttribute("position",new oe([-1,-1,0,3,-1,0,-1,3,0],3)));m.frustumCulled=!1,u.add(m);let x=(Q,vt,Rt={},Zt={})=>new Ua({glslVersion:fa,vertexShader:"precision highp float;"+Q,fragmentShader:vt,uniforms:Rt,...Zt}),g=(Q,vt)=>x(id,Q,vt,{depthTest:!1,depthWrite:!1}),p=(Q,vt,Rt=0)=>{m.material=Q,n.setRenderTarget(vt,Rt),n.render(u,d)},S=(Q,vt,Rt={})=>new Ln(Q,vt,{depthBuffer:!1,type:In,format:mn,colorSpace:ri,minFilter:qe,magFilter:qe,generateMipmaps:!1,...Rt}),b={generateMipmaps:!0,minFilter:gi},y=new ga(512,512,16,{depthBuffer:!1});Object.assign(y.texture,{type:In,format:mn,minFilter:qe,magFilter:qe,wrapS:ls,wrapT:ls,generateMipmaps:!1,anisotropy:4});for(let Q=0;Q<16;Q++){Q===15&&(y.texture.generateMipmaps=!0,y.texture.minFilter=gi);let vt=g(od(Q),{});p(vt,y,Q),vt.dispose(),Q%4===3&&await Gp()}n.setRenderTarget(null);{let Q=n.properties.get(y.texture);s.activeTexture(s.TEXTURE0),s.bindTexture(s.TEXTURE_2D_ARRAY,Q.__webglTexture),s.generateMipmap(s.TEXTURE_2D_ARRAY),s.texParameteri(s.TEXTURE_2D_ARRAY,s.TEXTURE_MIN_FILTER,s.LINEAR_MIPMAP_LINEAR);let vt=s.getExtension("EXT_texture_filter_anisotropic");vt&&s.texParameterf(s.TEXTURE_2D_ARRAY,vt.TEXTURE_MAX_ANISOTROPY_EXT,4),s.bindTexture(s.TEXTURE_2D_ARRAY,null),n.state.reset()}let C=S(256,128,{...b,wrapS:ls}),w=S(1024,512,{wrapS:ls}),A=S(6,1),I=(Q,vt={})=>{let Rt=new gn(Q);return Object.assign(Rt,{flipY:!1,colorSpace:ri,generateMipmaps:!1,minFilter:qe,needsUpdate:!0,...vt}),Rt},M=I(l),_=I(f,{...b,anisotropy:4,flipY:!0}),T=(()=>{let Q=document.createElement("canvas");return Q.width=Q.height=1024,Q.getContext("2d").drawImage(hp(),0,0,1024,1024),I(Q,b)})(),D=Ud(new Uint8Array(r)),P=new DataView(D.buffer,D.byteOffset),U=P.getUint32(0,!0),F=JSON.parse(new TextDecoder().decode(D.subarray(4,4+U))),O=D.byteOffset+4+U,Z=D.buffer,[q,it,gt,wt]=F.vol,It=new ao(new Uint8Array(Z,O+q,it*gt*wt*4),it,gt,wt);Object.assign(It,{format:mn,type:In,minFilter:qe,magFilter:qe,unpackAlignment:1,needsUpdate:!0});let Wt=new Ln(512,512,{depthBuffer:!0,minFilter:un,magFilter:un});Wt.depthTexture=new br(512,512,Oi),Wt.depthTexture.compareFunction=Oa,Wt.depthTexture.minFilter=Wt.depthTexture.magFilter=qe;let X=Q=>({value:Q}),at=new z,st={cam:X(new z),S:X(at),SUN:X(new z),amb:X(Array.from({length:6},()=>new z)),night:X(0),snow:X(0),mood:X(0),fogk:X(1),cl:X(0),key:X(new _e),area:X(new _e(...F.area)),shade:X(M),env:X(C.texture),near:X(Wt.depthTexture),mn:X(new se),vol:X(It),tiles:X(y.texture),time:X(0),f:X(400),wet:X(0),ru:X(new _e)},ct=(Q,vt,Rt={},Zt={})=>x(Q,vt,{...st,...Rt},{side:Hn,...Zt}),Lt="",Ct=Ga.afternoon,qt=g(ad,{S:st.S,night:st.night,mood:st.mood,res:X(new Tt),street:X(0)}),ye=g(cd,{env:st.env}),ht=()=>{let Q=Yt.hour+Yt.sky;if(Q===Lt)return;Lt=Q;let vt=Vi[Yt.sky]||Vi.wet;Ct=zd(Yt.hour,Yt.sky),at.copy(Ct.sun),st.SUN.value.set(Ct.light[0],Ct.light[1],Ct.light[2]),st.night.value=Ct.light[3],st.snow.value=vt.snow,st.mood.value=vt.mood,N.visible=!!vt.snow;for(let[Zt,ue]of[[C,1],[w,0]])qt.uniforms.res.value.set(Zt.width,Zt.height),qt.uniforms.street.value=ue,p(qt,Zt);p(ye,A);let Rt=new Uint8Array(24);n.readRenderTargetPixels(A,0,0,6,1,Rt),st.amb.value.forEach((Zt,ue)=>Zt.set((Rt[ue*4]/255)**2*4,(Rt[ue*4+1]/255)**2*4,(Rt[ue*4+2]/255)**2*4)),n.setRenderTarget(null)},Gt=new Mr;Gt.matrixWorldAutoUpdate=!0;let G=ct(Va,Vh),He=ct(Va,hd),te=ct(Va,ud),re=ct(fd,dd,{names:X(T)}),Dt=[G,He,te,re],pe=new Map;for(let Q of F.cells){let vt=Q.m===3?24:16,Rt=Q.n,Zt=new DataView(Z,O+Q.at,Rt*vt),ue=new Int16Array(Rt*4),kt=new Int8Array(Rt*4),$t=new Uint8Array(Rt*4),fe=new Uint8Array(Rt*4),We=Q.m===3?new Uint16Array(Rt*4):null;for(let Be=0;Be<Rt;Be++){let ei=Be*vt;for(let $e=0;$e<3;$e++)ue[Be*4+$e]=Zt.getInt16(ei+$e*2,!0),kt[Be*4+$e]=Zt.getInt8(ei+8+$e);for(let $e=0;$e<4;$e++)$t[Be*4+$e]=Zt.getUint8(ei+12+$e);if(fe[Be*4]=Zt.getUint8(ei+6),fe[Be*4+1]=Zt.getUint8(ei+7),We)for(let $e=0;$e<3;$e++)We[Be*4+$e]=Zt.getUint16(ei+16+$e*2,!0)}let Oe=new ce,ge=(Be,ei,$e)=>{let Jp=new ci(ei,4);Oe.setAttribute(Be,new qn(Jp,$e,0,!0))};ge("position",ue,3),ge("normal",kt,3),ge("color",$t,4),ge("kind",fe,2),We&&ge("rp",We,3),Oe.setIndex(new Kt(Q.b?new Uint32Array(Z.slice(O+Q.ix,O+Q.ix+Q.i*4)):new Uint16Array(Z.slice(O+Q.ix,O+Q.ix+Q.i*2)),1)),Oe.boundingSphere=new yi(new z,Math.hypot(...[0,1,2].map(Be=>(Q.hi[Be]-Q.lo[Be])/2))/Q.s);let an=new Pe(Oe,Dt[Q.m]);an.position.fromArray(Q.o),an.scale.setScalar(Q.s),an.updateMatrixWorld(),an.matrixAutoUpdate=!1,Gt.add(an);let bs=pe.get(Q.key);bs||pe.set(Q.key,bs={box:new oi(new z(...Q.lo),new z(...Q.hi)),m:[null,null]}),bs.m[Q.lod]=an}await Gp();let Ft=Q=>{for(let vt of pe.values()){let Rt=vt.box.distanceToPoint(Ue.position)<Q,Zt=Rt?vt.m[0]:vt.m[1];for(let ue of vt.m)ue&&(ue.visible=ue===Zt,ue.renderOrder=2+Math.min(40,Math.floor(vt.box.distanceToPoint(Ue.position)/6)))}};{let Q=x(ld.replace("uniform mat4 modelMatrix","in mat4 instanceMatrix; uniform mat4 modelMatrix"),Vh,st,{side:Hn});F.trees.forEach(([vt,Rt,Zt,ue],kt)=>{let $t=new ce,fe=new ci(new Float32Array(Z,O+vt,Rt*6),6);$t.setAttribute("position",new qn(fe,3,0)),$t.setAttribute("normal",new qn(fe,3,3)),$t.setIndex(new Kt(new Uint16Array(Z,O+Zt,ue),1));let We=F.place.filter(ge=>ge[0]===kt),Oe=new Ea($t,Q,We.length);We.forEach((ge,an)=>Oe.setMatrixAt(an,new se().compose(new z(ge[1],ge[2],ge[3]),new be().setFromEuler(new Tn(0,ge[4],0)),new z(ge[5],ge[6],ge[7])))),Oe.frustumCulled=!1,Gt.add(Oe)})}let L=new ho(new ce().setAttribute("position",new Kt(new Float32Array(Z,O+F.pts[0],F.pts[1]*3),3)),ct(_d,bd));L.frustumCulled=!1,Gt.add(L);let E=ct(Wh,xd,{leaf:X(I(gp(512),{...b,premultiplyAlpha:!1}))}),Y=vp(.42).map(Q=>{let vt=new Pe(Q,E);return Q.computeBoundingSphere(),Gt.add(vt),vt});{let Q=new Pe(cu().glass,ct(Wh.replace("*.02","*0."),yd));Q.geometry.computeBoundingSphere(),Gt.add(Q)}let N=(()=>{let Q=new Float32Array(7200),vt=5;for(let Zt=0;Zt<Q.length;Zt++)Q[Zt]=(vt=vt*16807%2147483647)/2147483647;let Rt=new ho(new ce().setAttribute("position",new Kt(Q,3)),ct(Md,wd,{},{transparent:!0,depthWrite:!1,blending:Eh,blendSrc:io,blendDst:so,blendSrcAlpha:Rh,blendDstAlpha:Ch}));return Rt.frustumCulled=!1,Rt.renderOrder=5,Gt.add(Rt),Rt})(),k=S(8,8,{...b,depthBuffer:!0}),B=S(8,8,{...b,depthBuffer:!0,samples:qs.has("msaa")?+qs.get("msaa"):4}),tt=Array.from({length:8},()=>new _e),nt={mir:X(k.texture),mv:X(new se),mh:X(0),balls:X(tt)},lt=Yd(),zt=[lt.pave,lt.tar].map((Q,vt)=>{let Rt=new Pe(Q,ct(pd,md,{...nt,tar:X(vt)}));return Rt.frustumCulled=!1,Gt.add(Rt),Rt}),rt=new Pe(new Ns(390,32,16),ct(qh,Sd,{dome:X(w.texture)},{depthWrite:!1}));rt.renderOrder=99;let dt=new Pe(new ce,ct(qh,Td));dt.renderOrder=-9,dt.frustumCulled=!1,dt.matrixAutoUpdate=!1,dt.visible=!1,Gt.add(dt);let _t="",Ut=Q=>{dt.matrix.copy(Q.matrixWorld),dt.matrixWorld.copy(Q.matrixWorld)};rt.frustumCulled=!1,Gt.add(rt),xp();let bt=Q=>{if(Q.attributes.kind)return Q;let vt=Q.attributes.position.count,Rt=Q.attributes.vc.array,Zt=new Uint8Array(vt*4),ue=new Uint8Array(vt*4);for(let kt=0;kt<vt;kt++){let $t=lp(13,Rt[kt*2],0,0);for(let fe=0;fe<3;fe++)Zt[kt*4+fe]=Math.sqrt($t[fe+1])*255;Zt[kt*4+3]=255,ue[kt*4]=$t[0],ue[kt*4+1]=$t[4]*255}return Q.setAttribute("color",new Kt(Zt,4,!0)),Q.setAttribute("kind",new Kt(ue,4,!0)),Q},Jt=new lc((Q,vt)=>{let Rt=new Pe(bt(Q),G);return(vt||Gt).add(Rt),Rt},Gt),Bt=new dc;Bt.big=1.45;{let Q=new Pe(bt(Bt.g),G);Q.frustumCulled=!1,Gt.add(Q)}t("skater");let le=new Uint32Array(a,0,2)[0],V=new Uint32Array(a,0,2)[1],ot=new xc(new Float32Array(a,8,63)),$=new ce,j=40;{let Q=($t,fe,We,Oe,ge,an)=>$.setAttribute($t,new qn(new ci(fe,ge),Oe,We,an)),vt=a.slice(260,260+le*j),Rt=new Int16Array(vt),Zt=new Int8Array(vt),ue=new Uint8Array(vt);Q("position",Rt,0,3,20,!0),Q("rp",Rt,8,3,20,!0),Q("normal",Zt,24,3,40,!0),Q("bi",ue,32,4,40,!1),Q("wt",ue,36,4,40,!0);let kt=new Uint8Array(le*4);for(let $t=0;$t<le;$t++)kt[$t*4]=ue[$t*j+27],kt[$t*4+1]=ue[$t*j+31];$.setAttribute("vc",new qn(new ci(kt,4),2,0,!0)),$.setIndex(new Kt(new Uint16Array(a.slice(260+le*j,260+le*j+V*2)),1))}let pt={rows:X(ot.rows)},ut=new Pe($,ct(Gh,gd,{...pt,skin:X(_)})),Nt=new yc(c,!0),ie=new Pe(Nt.geo,ut.material),we=new _c(h,!0),ee=new Pe(we.geo,ut.material);ee.frustumCulled=!1,ut.frustumCulled=ie.frustumCulled=!1,Gt.add(ut,ie,ee);let je=ct(Gh,Xh,pt),bn=ct(Hh,Xh),Bn=new Ke,En=new Ke,Kn=new Ke,Qi=new Ke;Gt.add(En),En.add(Qi),Qi.add(Kn),Qi.position.y=-.075;let Xs=Bd(o,!0),Wr=ct(Hh,vd),ji=[],qr=(Q,vt)=>{let Rt=new Pe(Q,Wr);return Rt.frustumCulled=!1,vt.add(Rt),ji.push(Rt),Rt};qr(Xs.deck,Kn);let Ys=Xs.at.map(Q=>{let vt=qr(Xs.wheel,Qi);return vt.position.set(Q[0],Q[1],Q[2]),vt}),Ue=new hn(100,1,.04,900),Ze=new hn(100,1,.04,900),di=new lo(-2.6,2.6,2.6,-2.6,.5,60),Io=new Mr,Ri={have:!1},R=Ap({set:Yt,live:Ri,body:ot,rig:Bn,boardG:En,deckG:Kn,wheels:Ys,cam:Ue,dome:rt,things:Jt,bits:Bt}),{F:H,shots:J,drop:K,bump:W,thumb:ft,n1:Mt,sm:At,reset:Et,step:Ht,aim:Xt}=R,St=()=>X(new _e),Ot={cam:st.cam,night:st.night,time:st.time,scn:X(B.texture),lens:St(),fx:St(),th:St(),thc:St(),g0:St(),g1:St(),g2:St(),g3:St(),sa:St(),res:X(new Tt(kp,Vp)),tanS:X(new Tt),inv:X(new se),prev:X(new se),expo:X(1),noise:X(1),mode:X(1)},Te=g(Ad,Ot),Ae=()=>{let Q=Yt.circle,vt=Yt.angle*Math.PI/180,Rt=-.006,Zt=.004;Ot.lens.value.set(Q,vt,Rt,Zt);let ue=Math.tan(vt),kt=(.5+Math.abs(Rt))/Q,$t=(.375+.75*Math.abs(Zt))/Q,fe=ue*Math.min(1,kt)*1.03,We=Math.min(1,$t)*vt,Oe=Math.max(Math.tan(We),ue*Math.min(1,$t))*1.03;Ot.tanS.value.set(fe,Oe);{let Be=[fe,Oe,Q,vt].join();if(Be!==_t){_t=Be;let ei=yp(fe,Oe,Q,vt);dt.geometry.dispose(),dt.geometry=ei.g,dt.visible=ei.share>0&&!qs.has("noveil")}}let ge=Q*d2/vt,an=Math.round(2*fe*ge*Yt.src),bs=Math.round(2*Oe*ge*Yt.src);st.f.value=ge*Yt.src,(B.width!==an||B.height!==bs)&&(B.setSize(an,bs),k.setSize(Math.max(64,Math.round(an*Yt.mirror)),Math.max(48,Math.round(bs*Yt.mirror))));for(let Be of[Ue,Ze])Be.near=K.on?.014:.04,Be.fov=2*Math.atan(Oe)*180/Math.PI,Be.aspect=fe/Oe,Be.updateProjectionMatrix()},rn=()=>{let Q=Bn.position,vt=at.clone();if(st.night.value>.5){let $t=Math.min(15,Math.max(-3,Math.round((2-Q.z)/18))),fe=new z(-2.02,8.1,2-18*$t);st.key.value.set(fe.x,fe.y,fe.z,1-Math.min(1,Math.max(0,(Math.abs(Q.z-fe.z)-7.6)/1.2))),vt.copy(fe).sub(new z(Q.x,.4,Q.z)).normalize()}let Rt=new z(Q.x,.9,Q.z);di.position.copy(Rt).addScaledVector(vt,30),di.up.set(0,1,0),di.lookAt(Rt),di.updateMatrixWorld(!0),st.mn.value.multiplyMatrices(di.projectionMatrix,di.matrixWorldInverse.copy(di.matrixWorld).invert());let Zt=En.parent,ue=ut.material,kt=st.near.value;st.near.value=null,Io.add(En,ut,ie,ee),ut.material=ie.material=ee.material=je;for(let $t of ji)$t.material=bn;n.setRenderTarget(Wt),n.render(Io,di),ut.material=ie.material=ee.material=ue;for(let $t of ji)$t.material=Wr;Zt.add(En,ut,ie,ee),st.near.value=kt},he=new se,Pt=new se,Qn=0,ae=(Q=1/60)=>{Qn++,Nt.update(ot,Q,v.take),ot.hands(),we.update(ot.shape,Q,v.take),n.info.reset(),ht(),Ae(),Xt(),Bn.updateMatrixWorld(!0);let vt=st.night.value;st.wet.value=Yt.wet,st.ru.value.set(Yt.decay,Yt.burn,Yt.dirt,Yt.plants);{let kt=Ue.matrixWorld.elements;Bt.face(Ue.position,new z(kt[0],kt[1],kt[2]),new z(kt[4],kt[5],kt[6]),Yt.sky==="snow"?0:Yt.burn*.8,v.t)}st.fogk.value=Yt.fog*Ct.fog,st.cl.value=Yt.lamp*1.5,st.cam.value.copy(Ue.position),st.time.value=v.t%1e3;{let kt=Ha[Wa[Yt.look]][Yt.hour]||Ha[Wa[0]].afternoon;[Ot.g0,Ot.g1,Ot.g2,Ot.g3].forEach((ge,an)=>ge.value.fromArray(kt,an*4));let $t=at.clone().transformDirection(Ue.matrixWorldInverse.copy(Ue.matrixWorld).invert()),fe=Math.acos(Math.max(-1,Math.min(1,-$t.z))),We=Ot.lens.value,Oe=fe/We.y*We.x/Math.max(1e-4,Math.hypot($t.x,$t.y));Ot.sa.value.set(.5+We.z+$t.x*Oe,.5+We.w-$t.y*Oe*4/3,fe<We.y*1.02&&vt<.5&&st.mood.value!==1?1:0,0)}Ot.expo.value=Yt.expo*Ct.expo*(1+Mt(v.t*.5)*.03),Ot.noise.value=Yt.noise*Ct.noise*(1+(K.on||W.t<1?H.kick*2.5:0)),Ot.mode.value=Yt.tape;for(let kt=0;kt<8;kt++)tt[kt].copy(ot.balls[kt]);Ot.inv.value.copy(Ue.matrixWorld);let Rt=new se().set(1/Ot.tanS.value.x,0,0,0,0,1/Ot.tanS.value.y,0,0,0,0,1,0,0,0,-1,0);he.multiplyMatrices(Rt,Ue.matrixWorld.clone().invert());let Zt=!Ri.have;Zt&&(Pt.copy(he),Ri.have=!0),Ot.prev.value.copy(Pt),Pt.copy(he),Ot.fx.value.set(Yt.blur*Math.min(1.4,1/60/Math.max(Q,.004))*.8,Yt.ca,Yt.wet?Yt.drops:0,0);{let kt=ft.t,$t=At(0,.28,kt)*(1-At(1.35,1.75,kt)),fe=Math.sin(kt*9)*.02+Math.sin(kt*23)*.006;Ot.th.value.set(ft.s*(.5-.3*$t+fe),.44-.2*$t+fe*.6,$t,kt<1.5?At(.2,.6,kt):Math.max(0,1-(kt-1.5)/5)),vt>.5?Ot.thc.value.set(.06,.031,.02,ft.s):Ot.thc.value.set(.175,.092,.072,ft.s)}rn();let ue=Math.min(0,jt(Bn.position.x,Bn.position.z));if(nt.mh.value+=(ue-nt.mh.value)*(Zt?1:Math.min(1,Q*14)),Yt.wet>.05){let kt=Ue.matrixWorld.elements,$t=new z(-kt[8],-kt[9],-kt[10]);Ze.position.set(Ue.position.x,2*nt.mh.value-Ue.position.y,Ue.position.z),Ze.up.set(kt[4],-kt[5],kt[6]),Ze.lookAt(Ze.position.x+$t.x,Ze.position.y-$t.y,Ze.position.z+$t.z),Ze.updateMatrixWorld(!0),Ze.matrixWorldInverse.copy(Ze.matrixWorld).invert(),nt.mv.value.multiplyMatrices(Ze.projectionMatrix,Ze.matrixWorldInverse),Ft(14);for(let ge of zt)ge.visible=!1;for(let ge of Y)ge.visible=!1;let fe=N.visible;N.visible=!1;let We=st.f.value;st.f.value*=Yt.mirror;let Oe=nt.mir.value;nt.mir.value=null,st.cam.value.copy(Ze.position),n.setRenderTarget(k),Ut(Ze),n.render(Gt,Ze),st.cam.value.copy(Ue.position),nt.mir.value=Oe,st.f.value=We,N.visible=fe;for(let ge of zt)ge.visible=!0;for(let ge of Y)ge.visible=!0}Ft(42),n.setRenderTarget(B),Ue.updateMatrixWorld(!0),Ut(Ue),n.render(Gt,Ue),p(Te,null)};Et(),Ae(),t("first picture"),ae();{let Q=s.getError();Q&&console.warn("gl error",Q)}let on=window.X={lite:!0,clothes:Nt,skM:ut,rig:Bn,bits:Bt,things:Jt,sun:at,u:st,lu:Ot,scene:Gt,ground:zt,sound:Eu,wake:Gr,cue:Np,events:nn,...R,set:Yt,S:v,F:H,R:n,cam:Ue,render:ae,input:xt,body:ot,boardG:En,aim:Q=>{J.film=Q,Yt.shot="film"},fresh:()=>{Ri.have=!1},wait:async()=>{let Q=new Uint8Array(4);s.readPixels(0,0,1,1,s.RGBA,s.UNSIGNED_BYTE,Q)},size:()=>[B.width,B.height],count:()=>n.info.render.triangles,go(Q,vt){Yt.shot=Q,v.spot={x:Math.abs(vt+4)<30?-.7:.1,z:vt+5.5,h:0,v:4.4},v.t=3,v.coast=!0,Et();let Rt=0;for(;v.z>vt&&Rt++<2e3;)Ht(1/120);Ri.have=!1,Xt(),ae();for(let Zt=0;Zt<2;Zt++)Ht(1/60),ae();v.coast=!1}},jn=[[.5,.5],[.42,.5],[.36,.5],[.31,.45],[.27,.4],[.23,.35],[.19,.3]],Ne=2,kn=[],me=0,fn=-1,ti=!1,Mn=0,wn={on:!Tc&&!qs.has("src")},Rn=Q=>{Ne=Math.max(0,Math.min(jn.length-1,Q)),[Yt.src,Yt.mirror]=jn[Ne],kn=[]};wn.on&&Rn(qs.has("low")||window.wasKilled?6:2);let Lo=Q=>{if(!wn.on||Q>250){kn=[];return}if(kn.push(Q),kn.length<50)return;let vt=kn.slice(8).sort((Zt,ue)=>Zt-ue)[21],Rt=ti?33.4:16.7;kn=[],vt>Rt*1.15?(me=0,Ne<jn.length-1?(fn=Ne,Rn(Ne+(vt>Rt*1.7?2:1))):!ti&&vt>21&&(ti=!0,fn=-1,Rn(3))):++me>12&&Ne&&Ne-1!==fn?(me=0,Rn(Ne-1)):me>80&&(me=0,fn=-1)};on.auto=wn;let{pn:qp,ms:Xp,readPad:Yp,readKeys:Zp,hasPad:$p}=Op({set:Yt,live:Ri,game:R,looks:Wa,sharp:()=>{wn.on=!1}});if(window.ready?.(),i.hidden=!0,Tc){on.ready=!0;return}let Do=performance.now(),Ac=16.7,Cu=v.take,Ec=0,Pu=Bp({set:Yt,wake:Gr,reset:Et});on.start=Pu;let Iu=Q=>{if(requestAnimationFrame(Iu),document.hidden||ti&&(Mn^=1))return;Lo(Q-Do);let vt=Math.min(.05,(Q-Do)/1e3);if(Ac+=(Q-Do-Ac)*.05,Do=Q,!Yt.pause){for(Pu.open||(Yp(),Ei&&($p()||Zp(),Pp())),Ec+=vt*Yt.slow;Ec>=1/120;)Ht(1/120),Ec-=1/120;Cu!==v.take&&(Ri.have=!1,Cu=v.take),Eu()}ae(vt),qp.hidden||(Xp.textContent=`light version, ${Ac.toFixed(1)} ms${wn.on?", auto step "+(Ne+1)+" of "+jn.length:""}${ti?", steady 30":""}, ${B.width} x ${B.height}, ${Math.round(n.info.render.triangles/1e3)}k triangles, ${(v.v*3.6).toFixed(0)} km/h`)};requestAnimationFrame(Iu),on.ready=!0}function Hp(i,t){return new Promise((e,n)=>{let s=new Image;s.onload=()=>e(s),s.onerror=()=>n(Error(i+" is missing")),s.src=i+Wp})}p2().catch(i=>{console.error(i),window.stopped?.(i.message||String(i))});export{Yt as set};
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
