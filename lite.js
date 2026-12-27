var Dd=Object.defineProperty;var Ud=(i,t,e)=>t in i?Dd(i,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):i[t]=e;var Bt=(i,t,e)=>Ud(i,typeof t!="symbol"?t+"":t,e);var Dl="170";var Nd=0,Uh=1,Fd=2;var Ou=1,zd=2,ui=3,zi=0,pn=1,Pn=2,Ni=0,Vs=1,Nh=2,Fh=3,zh=4,Ul=5,ss=100,Od=101,Bd=102,kd=103,Vd=104,Nl=200,Fl=201,Gd=202,Hd=203,Cr=204,Pr=205,Wd=206,qd=207,Xd=208,Yd=209,Zd=210,$d=211,Jd=212,Kd=213,Qd=214,pc=0,mc=1,gc=2,qs=3,vc=4,xc=5,yc=6,_c=7,Bu=0,jd=1,tp=2,ei=0,ep=1,np=2,ip=3,sp=4,rp=5,op=6,ap=7;var ku=300,Xs=301,Ys=302,Mc=303,bc=304,sa=306,Oi=1e3,as=1001,Sc=1002,nn=1003,cp=1004;var eo=1005;var ke=1006,Na=1007;var jn=1008;var _n=1009,Vu=1010,Gu=1011,Ir=1012,zl=1013,mi=1014,ti=1015,Br=1016,Ol=1017,Bl=1018,Zs=1020,Hu=35902,Wu=1021,qu=1022,hn=1023,Xu=1024,Yu=1025,Gs=1026,$s=1027,kl=1028,Vl=1029,Zu=1030,Gl=1031;var Hl=1033,Ro=33776,Co=33777,Po=33778,Io=33779,wc=35840,Tc=35841,Ac=35842,Ec=35843,Rc=36196,Cc=37492,Pc=37496,Ic=37808,Lc=37809,Dc=37810,Uc=37811,Nc=37812,Fc=37813,zc=37814,Oc=37815,Bc=37816,kc=37817,Vc=37818,Gc=37819,Hc=37820,Wc=37821,Lo=36492,qc=36494,Xc=36495,$u=36283,Yc=36284,Zc=36285,$c=36286;var Do=2300,Jc=2301,Fa=2302,Oh=2400,Bh=2401,kh=2402;var lp=3200,hp=3201;var up=0,fp=1,Hn="",Cn="srgb",Vi="srgb-linear",ra="linear",ve="srgb";var Ts=7680;var Vh=519,dp=512,pp=513,mp=514,oa=515,gp=516,vp=517,xp=518,yp=519,Kc=35044;var Uo="300 es",di=2e3,No=2001,Bi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},je=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var za=Math.PI/180,Qc=180/Math.PI;function Fi(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(je[i&255]+je[i>>8&255]+je[i>>16&255]+je[i>>24&255]+"-"+je[t&255]+je[t>>8&255]+"-"+je[t>>16&15|64]+je[t>>24&255]+"-"+je[e&63|128]+je[e>>8&255]+"-"+je[e>>16&255]+je[e>>24&255]+je[n&255]+je[n>>8&255]+je[n>>16&255]+je[n>>24&255]).toLowerCase()}function Ze(i,t,e){return Math.max(t,Math.min(e,i))}function _p(i,t){return(i%t+t)%t}function Oa(i,t,e){return(1-e)*i+e*t}function Qn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function xe(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Pt=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ze(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Jt=class i{constructor(t,e,n,s,r,o,a,c,h){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,h)}set(t,e,n,s,r,o,a,c,h){let l=this.elements;return l[0]=t,l[1]=s,l[2]=a,l[3]=e,l[4]=r,l[5]=c,l[6]=n,l[7]=o,l[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],h=n[1],l=n[4],u=n[7],f=n[2],p=n[5],v=n[8],x=s[0],g=s[3],d=s[6],S=s[1],T=s[4],_=s[7],D=s[2],R=s[5],E=s[8];return r[0]=o*x+a*S+c*D,r[3]=o*g+a*T+c*R,r[6]=o*d+a*_+c*E,r[1]=h*x+l*S+u*D,r[4]=h*g+l*T+u*R,r[7]=h*d+l*_+u*E,r[2]=f*x+p*S+v*D,r[5]=f*g+p*T+v*R,r[8]=f*d+p*_+v*E,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],h=t[7],l=t[8];return e*o*l-e*a*h-n*r*l+n*a*c+s*r*h-s*o*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],h=t[7],l=t[8],u=l*o-a*h,f=a*c-l*r,p=h*r-o*c,v=e*u+n*f+s*p;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/v;return t[0]=u*x,t[1]=(s*h-l*n)*x,t[2]=(a*n-s*o)*x,t[3]=f*x,t[4]=(l*e-s*c)*x,t[5]=(s*r-a*e)*x,t[6]=p*x,t[7]=(n*c-h*e)*x,t[8]=(o*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let c=Math.cos(r),h=Math.sin(r);return this.set(n*c,n*h,-n*(c*o+h*a)+o+t,-s*h,s*c,-s*(-h*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Ba.makeScale(t,e)),this}rotate(t){return this.premultiply(Ba.makeRotation(-t)),this}translate(t,e){return this.premultiply(Ba.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Ba=new Jt;function Ju(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Fo(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Mp(){let i=Fo("canvas");return i.style.display="block",i}var Gh={};function wr(i){i in Gh||(Gh[i]=!0,console.warn(i))}function bp(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function Sp(i){let t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function wp(i){let t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var ae={enabled:!0,workingColorSpace:Vi,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===ve&&(i.r=pi(i.r),i.g=pi(i.g),i.b=pi(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===ve&&(i.r=Hs(i.r),i.g=Hs(i.g),i.b=Hs(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Hn?ra:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function pi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Hs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Hh=[.64,.33,.3,.6,.15,.06],Wh=[.2126,.7152,.0722],qh=[.3127,.329],Xh=new Jt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Yh=new Jt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);ae.define({[Vi]:{primaries:Hh,whitePoint:qh,transfer:ra,toXYZ:Xh,fromXYZ:Yh,luminanceCoefficients:Wh,workingColorSpaceConfig:{unpackColorSpace:Cn},outputColorSpaceConfig:{drawingBufferColorSpace:Cn}},[Cn]:{primaries:Hh,whitePoint:qh,transfer:ve,toXYZ:Xh,fromXYZ:Yh,luminanceCoefficients:Wh,outputColorSpaceConfig:{drawingBufferColorSpace:Cn}}});var As,jc=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{As===void 0&&(As=Fo("canvas")),As.width=t.width,As.height=t.height;let n=As.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=As}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Fo("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=pi(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(pi(e[n]/255)*255):e[n]=pi(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Tp=0,zo=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Tp++}),this.uuid=Fi(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(ka(s[o].image)):r.push(ka(s[o]))}else r=ka(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function ka(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?jc.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Ap=0,un=class i extends Bi{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=as,s=as,r=ke,o=jn,a=hn,c=_n,h=i.DEFAULT_ANISOTROPY,l=Hn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ap++}),this.uuid=Fi(),this.name="",this.source=new zo(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=h,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Pt(0,0),this.repeat=new Pt(1,1),this.center=new Pt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Jt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=l,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==ku)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Oi:t.x=t.x-Math.floor(t.x);break;case as:t.x=t.x<0?0:1;break;case Sc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Oi:t.y=t.y-Math.floor(t.y);break;case as:t.y=t.y<0?0:1;break;case Sc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};un.DEFAULT_IMAGE=null;un.DEFAULT_MAPPING=ku;un.DEFAULT_ANISOTROPY=1;var me=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,h=c[0],l=c[4],u=c[8],f=c[1],p=c[5],v=c[9],x=c[2],g=c[6],d=c[10];if(Math.abs(l-f)<.01&&Math.abs(u-x)<.01&&Math.abs(v-g)<.01){if(Math.abs(l+f)<.1&&Math.abs(u+x)<.1&&Math.abs(v+g)<.1&&Math.abs(h+p+d-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let T=(h+1)/2,_=(p+1)/2,D=(d+1)/2,R=(l+f)/4,E=(u+x)/4,L=(v+g)/4;return T>_&&T>D?T<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(T),s=R/n,r=E/n):_>D?_<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),n=R/s,r=L/s):D<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(D),n=E/r,s=L/r),this.set(n,s,r,e),this}let S=Math.sqrt((g-v)*(g-v)+(u-x)*(u-x)+(f-l)*(f-l));return Math.abs(S)<.001&&(S=1),this.x=(g-v)/S,this.y=(u-x)/S,this.z=(f-l)/S,this.w=Math.acos((h+p+d-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},tl=class extends Bi{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new me(0,0,t,e),this.scissorTest=!1,this.viewport=new me(0,0,t,e);let s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ke,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new un(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new zo(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Mn=class extends tl{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Lr=class extends un{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=nn,this.minFilter=nn,this.wrapR=as,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}},Oo=class extends Mn{constructor(t=1,e=1,n=1,s={}){super(t,e,s),this.isWebGLArrayRenderTarget=!0,this.depth=n,this.texture=new Lr(null,t,e,n),this.texture.isRenderTargetTexture=!0}},Dr=class extends un{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=nn,this.minFilter=nn,this.wrapR=as,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ae=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let c=n[s+0],h=n[s+1],l=n[s+2],u=n[s+3],f=r[o+0],p=r[o+1],v=r[o+2],x=r[o+3];if(a===0){t[e+0]=c,t[e+1]=h,t[e+2]=l,t[e+3]=u;return}if(a===1){t[e+0]=f,t[e+1]=p,t[e+2]=v,t[e+3]=x;return}if(u!==x||c!==f||h!==p||l!==v){let g=1-a,d=c*f+h*p+l*v+u*x,S=d>=0?1:-1,T=1-d*d;if(T>Number.EPSILON){let D=Math.sqrt(T),R=Math.atan2(D,d*S);g=Math.sin(g*R)/D,a=Math.sin(a*R)/D}let _=a*S;if(c=c*g+f*_,h=h*g+p*_,l=l*g+v*_,u=u*g+x*_,g===1-a){let D=1/Math.sqrt(c*c+h*h+l*l+u*u);c*=D,h*=D,l*=D,u*=D}}t[e]=c,t[e+1]=h,t[e+2]=l,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],c=n[s+1],h=n[s+2],l=n[s+3],u=r[o],f=r[o+1],p=r[o+2],v=r[o+3];return t[e]=a*v+l*u+c*p-h*f,t[e+1]=c*v+l*f+h*u-a*p,t[e+2]=h*v+l*p+a*f-c*u,t[e+3]=l*v-a*u-c*f-h*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,h=a(n/2),l=a(s/2),u=a(r/2),f=c(n/2),p=c(s/2),v=c(r/2);switch(o){case"XYZ":this._x=f*l*u+h*p*v,this._y=h*p*u-f*l*v,this._z=h*l*v+f*p*u,this._w=h*l*u-f*p*v;break;case"YXZ":this._x=f*l*u+h*p*v,this._y=h*p*u-f*l*v,this._z=h*l*v-f*p*u,this._w=h*l*u+f*p*v;break;case"ZXY":this._x=f*l*u-h*p*v,this._y=h*p*u+f*l*v,this._z=h*l*v+f*p*u,this._w=h*l*u-f*p*v;break;case"ZYX":this._x=f*l*u-h*p*v,this._y=h*p*u+f*l*v,this._z=h*l*v-f*p*u,this._w=h*l*u+f*p*v;break;case"YZX":this._x=f*l*u+h*p*v,this._y=h*p*u+f*l*v,this._z=h*l*v-f*p*u,this._w=h*l*u-f*p*v;break;case"XZY":this._x=f*l*u-h*p*v,this._y=h*p*u-f*l*v,this._z=h*l*v+f*p*u,this._w=h*l*u+f*p*v;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],h=e[2],l=e[6],u=e[10],f=n+a+u;if(f>0){let p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(l-c)*p,this._y=(r-h)*p,this._z=(o-s)*p}else if(n>a&&n>u){let p=2*Math.sqrt(1+n-a-u);this._w=(l-c)/p,this._x=.25*p,this._y=(s+o)/p,this._z=(r+h)/p}else if(a>u){let p=2*Math.sqrt(1+a-n-u);this._w=(r-h)/p,this._x=(s+o)/p,this._y=.25*p,this._z=(c+l)/p}else{let p=2*Math.sqrt(1+u-n-a);this._w=(o-s)/p,this._x=(r+h)/p,this._y=(c+l)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ze(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,h=e._z,l=e._w;return this._x=n*l+o*a+s*h-r*c,this._y=s*l+o*c+r*a-n*h,this._z=r*l+o*h+n*c-s*a,this._w=o*l-n*a-s*c-r*h,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let p=1-e;return this._w=p*o+e*this._w,this._x=p*n+e*this._x,this._y=p*s+e*this._y,this._z=p*r+e*this._z,this.normalize(),this}let h=Math.sqrt(c),l=Math.atan2(h,a),u=Math.sin((1-e)*l)/h,f=Math.sin(e*l)/h;return this._w=o*u+this._w*f,this._x=n*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},C=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Zh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Zh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,h=2*(o*s-a*n),l=2*(a*e-r*s),u=2*(r*n-o*e);return this.x=e+c*h+o*u-a*l,this.y=n+c*l+a*h-r*u,this.z=s+c*u+r*l-o*h,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Va.copy(this).projectOnVector(t),this.sub(Va)}reflect(t){return this.sub(Va.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ze(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Va=new C,Zh=new Ae,Wn=class{constructor(t=new C(1/0,1/0,1/0),e=new C(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(kn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(kn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=kn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,kn):kn.fromBufferAttribute(r,o),kn.applyMatrix4(t.matrixWorld),this.expandByPoint(kn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),no.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),no.copy(n.boundingBox)),no.applyMatrix4(t.matrixWorld),this.union(no)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,kn),kn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(xr),io.subVectors(this.max,xr),Es.subVectors(t.a,xr),Rs.subVectors(t.b,xr),Cs.subVectors(t.c,xr),Ci.subVectors(Rs,Es),Pi.subVectors(Cs,Rs),Ki.subVectors(Es,Cs);let e=[0,-Ci.z,Ci.y,0,-Pi.z,Pi.y,0,-Ki.z,Ki.y,Ci.z,0,-Ci.x,Pi.z,0,-Pi.x,Ki.z,0,-Ki.x,-Ci.y,Ci.x,0,-Pi.y,Pi.x,0,-Ki.y,Ki.x,0];return!Ga(e,Es,Rs,Cs,io)||(e=[1,0,0,0,1,0,0,0,1],!Ga(e,Es,Rs,Cs,io))?!1:(so.crossVectors(Ci,Pi),e=[so.x,so.y,so.z],Ga(e,Es,Rs,Cs,io))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,kn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(kn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(oi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),oi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),oi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),oi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),oi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),oi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),oi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),oi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(oi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},oi=[new C,new C,new C,new C,new C,new C,new C,new C],kn=new C,no=new Wn,Es=new C,Rs=new C,Cs=new C,Ci=new C,Pi=new C,Ki=new C,xr=new C,io=new C,so=new C,Qi=new C;function Ga(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Qi.fromArray(i,r);let a=s.x*Math.abs(Qi.x)+s.y*Math.abs(Qi.y)+s.z*Math.abs(Qi.z),c=t.dot(Qi),h=e.dot(Qi),l=n.dot(Qi);if(Math.max(-Math.max(c,h,l),Math.min(c,h,l))>a)return!1}return!0}var Ep=new Wn,yr=new C,Ha=new C,ni=class{constructor(t=new C,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Ep.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;yr.subVectors(t,this.center);let e=yr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(yr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Ha.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(yr.copy(t.center).add(Ha)),this.expandByPoint(yr.copy(t.center).sub(Ha))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},ai=new C,Wa=new C,ro=new C,Ii=new C,qa=new C,oo=new C,Xa=new C,Bo=class{constructor(t=new C,e=new C(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ai)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ai.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ai.copy(this.origin).addScaledVector(this.direction,e),ai.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Wa.copy(t).add(e).multiplyScalar(.5),ro.copy(e).sub(t).normalize(),Ii.copy(this.origin).sub(Wa);let r=t.distanceTo(e)*.5,o=-this.direction.dot(ro),a=Ii.dot(this.direction),c=-Ii.dot(ro),h=Ii.lengthSq(),l=Math.abs(1-o*o),u,f,p,v;if(l>0)if(u=o*c-a,f=o*a-c,v=r*l,u>=0)if(f>=-v)if(f<=v){let x=1/l;u*=x,f*=x,p=u*(u+o*f+2*a)+f*(o*u+f+2*c)+h}else f=r,u=Math.max(0,-(o*f+a)),p=-u*u+f*(f+2*c)+h;else f=-r,u=Math.max(0,-(o*f+a)),p=-u*u+f*(f+2*c)+h;else f<=-v?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-c),r),p=-u*u+f*(f+2*c)+h):f<=v?(u=0,f=Math.min(Math.max(-r,-c),r),p=f*(f+2*c)+h):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-c),r),p=-u*u+f*(f+2*c)+h);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),p=-u*u+f*(f+2*c)+h;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Wa).addScaledVector(ro,f),p}intersectSphere(t,e){ai.subVectors(t.center,this.origin);let n=ai.dot(this.direction),s=ai.dot(ai)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,c,h=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,f=this.origin;return h>=0?(n=(t.min.x-f.x)*h,s=(t.max.x-f.x)*h):(n=(t.max.x-f.x)*h,s=(t.min.x-f.x)*h),l>=0?(r=(t.min.y-f.y)*l,o=(t.max.y-f.y)*l):(r=(t.max.y-f.y)*l,o=(t.min.y-f.y)*l),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-f.z)*u,c=(t.max.z-f.z)*u):(a=(t.max.z-f.z)*u,c=(t.min.z-f.z)*u),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,ai)!==null}intersectTriangle(t,e,n,s,r){qa.subVectors(e,t),oo.subVectors(n,t),Xa.crossVectors(qa,oo);let o=this.direction.dot(Xa),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Ii.subVectors(this.origin,t);let c=a*this.direction.dot(oo.crossVectors(Ii,oo));if(c<0)return null;let h=a*this.direction.dot(qa.cross(Ii));if(h<0||c+h>o)return null;let l=-a*Ii.dot(Xa);return l<0?null:this.at(l/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ee=class i{constructor(t,e,n,s,r,o,a,c,h,l,u,f,p,v,x,g){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,h,l,u,f,p,v,x,g)}set(t,e,n,s,r,o,a,c,h,l,u,f,p,v,x,g){let d=this.elements;return d[0]=t,d[4]=e,d[8]=n,d[12]=s,d[1]=r,d[5]=o,d[9]=a,d[13]=c,d[2]=h,d[6]=l,d[10]=u,d[14]=f,d[3]=p,d[7]=v,d[11]=x,d[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/Ps.setFromMatrixColumn(t,0).length(),r=1/Ps.setFromMatrixColumn(t,1).length(),o=1/Ps.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),h=Math.sin(s),l=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let f=o*l,p=o*u,v=a*l,x=a*u;e[0]=c*l,e[4]=-c*u,e[8]=h,e[1]=p+v*h,e[5]=f-x*h,e[9]=-a*c,e[2]=x-f*h,e[6]=v+p*h,e[10]=o*c}else if(t.order==="YXZ"){let f=c*l,p=c*u,v=h*l,x=h*u;e[0]=f+x*a,e[4]=v*a-p,e[8]=o*h,e[1]=o*u,e[5]=o*l,e[9]=-a,e[2]=p*a-v,e[6]=x+f*a,e[10]=o*c}else if(t.order==="ZXY"){let f=c*l,p=c*u,v=h*l,x=h*u;e[0]=f-x*a,e[4]=-o*u,e[8]=v+p*a,e[1]=p+v*a,e[5]=o*l,e[9]=x-f*a,e[2]=-o*h,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let f=o*l,p=o*u,v=a*l,x=a*u;e[0]=c*l,e[4]=v*h-p,e[8]=f*h+x,e[1]=c*u,e[5]=x*h+f,e[9]=p*h-v,e[2]=-h,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let f=o*c,p=o*h,v=a*c,x=a*h;e[0]=c*l,e[4]=x-f*u,e[8]=v*u+p,e[1]=u,e[5]=o*l,e[9]=-a*l,e[2]=-h*l,e[6]=p*u+v,e[10]=f-x*u}else if(t.order==="XZY"){let f=o*c,p=o*h,v=a*c,x=a*h;e[0]=c*l,e[4]=-u,e[8]=h*l,e[1]=f*u+x,e[5]=o*l,e[9]=p*u-v,e[2]=v*u-p,e[6]=a*l,e[10]=x*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Rp,t,Cp)}lookAt(t,e,n){let s=this.elements;return xn.subVectors(t,e),xn.lengthSq()===0&&(xn.z=1),xn.normalize(),Li.crossVectors(n,xn),Li.lengthSq()===0&&(Math.abs(n.z)===1?xn.x+=1e-4:xn.z+=1e-4,xn.normalize(),Li.crossVectors(n,xn)),Li.normalize(),ao.crossVectors(xn,Li),s[0]=Li.x,s[4]=ao.x,s[8]=xn.x,s[1]=Li.y,s[5]=ao.y,s[9]=xn.y,s[2]=Li.z,s[6]=ao.z,s[10]=xn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],h=n[12],l=n[1],u=n[5],f=n[9],p=n[13],v=n[2],x=n[6],g=n[10],d=n[14],S=n[3],T=n[7],_=n[11],D=n[15],R=s[0],E=s[4],L=s[8],w=s[12],M=s[1],I=s[5],G=s[9],P=s[13],F=s[2],J=s[6],V=s[10],st=s[14],W=s[3],rt=s[7],vt=s[11],Et=s[15];return r[0]=o*R+a*M+c*F+h*W,r[4]=o*E+a*I+c*J+h*rt,r[8]=o*L+a*G+c*V+h*vt,r[12]=o*w+a*P+c*st+h*Et,r[1]=l*R+u*M+f*F+p*W,r[5]=l*E+u*I+f*J+p*rt,r[9]=l*L+u*G+f*V+p*vt,r[13]=l*w+u*P+f*st+p*Et,r[2]=v*R+x*M+g*F+d*W,r[6]=v*E+x*I+g*J+d*rt,r[10]=v*L+x*G+g*V+d*vt,r[14]=v*w+x*P+g*st+d*Et,r[3]=S*R+T*M+_*F+D*W,r[7]=S*E+T*I+_*J+D*rt,r[11]=S*L+T*G+_*V+D*vt,r[15]=S*w+T*P+_*st+D*Et,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],h=t[13],l=t[2],u=t[6],f=t[10],p=t[14],v=t[3],x=t[7],g=t[11],d=t[15];return v*(+r*c*u-s*h*u-r*a*f+n*h*f+s*a*p-n*c*p)+x*(+e*c*p-e*h*f+r*o*f-s*o*p+s*h*l-r*c*l)+g*(+e*h*u-e*a*p-r*o*u+n*o*p+r*a*l-n*h*l)+d*(-s*a*l-e*c*u+e*a*f+s*o*u-n*o*f+n*c*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],h=t[7],l=t[8],u=t[9],f=t[10],p=t[11],v=t[12],x=t[13],g=t[14],d=t[15],S=u*g*h-x*f*h+x*c*p-a*g*p-u*c*d+a*f*d,T=v*f*h-l*g*h-v*c*p+o*g*p+l*c*d-o*f*d,_=l*x*h-v*u*h+v*a*p-o*x*p-l*a*d+o*u*d,D=v*u*c-l*x*c-v*a*f+o*x*f+l*a*g-o*u*g,R=e*S+n*T+s*_+r*D;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let E=1/R;return t[0]=S*E,t[1]=(x*f*r-u*g*r-x*s*p+n*g*p+u*s*d-n*f*d)*E,t[2]=(a*g*r-x*c*r+x*s*h-n*g*h-a*s*d+n*c*d)*E,t[3]=(u*c*r-a*f*r-u*s*h+n*f*h+a*s*p-n*c*p)*E,t[4]=T*E,t[5]=(l*g*r-v*f*r+v*s*p-e*g*p-l*s*d+e*f*d)*E,t[6]=(v*c*r-o*g*r-v*s*h+e*g*h+o*s*d-e*c*d)*E,t[7]=(o*f*r-l*c*r+l*s*h-e*f*h-o*s*p+e*c*p)*E,t[8]=_*E,t[9]=(v*u*r-l*x*r-v*n*p+e*x*p+l*n*d-e*u*d)*E,t[10]=(o*x*r-v*a*r+v*n*h-e*x*h-o*n*d+e*a*d)*E,t[11]=(l*a*r-o*u*r-l*n*h+e*u*h+o*n*p-e*a*p)*E,t[12]=D*E,t[13]=(l*x*s-v*u*s+v*n*f-e*x*f-l*n*g+e*u*g)*E,t[14]=(v*a*s-o*x*s-v*n*c+e*x*c+o*n*g-e*a*g)*E,t[15]=(o*u*s-l*a*s+l*n*c-e*u*c-o*n*f+e*a*f)*E,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,h=r*o,l=r*a;return this.set(h*o+n,h*a-s*c,h*c+s*a,0,h*a+s*c,l*a+n,l*c-s*o,0,h*c-s*a,l*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,h=r+r,l=o+o,u=a+a,f=r*h,p=r*l,v=r*u,x=o*l,g=o*u,d=a*u,S=c*h,T=c*l,_=c*u,D=n.x,R=n.y,E=n.z;return s[0]=(1-(x+d))*D,s[1]=(p+_)*D,s[2]=(v-T)*D,s[3]=0,s[4]=(p-_)*R,s[5]=(1-(f+d))*R,s[6]=(g+S)*R,s[7]=0,s[8]=(v+T)*E,s[9]=(g-S)*E,s[10]=(1-(f+x))*E,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=Ps.set(s[0],s[1],s[2]).length(),o=Ps.set(s[4],s[5],s[6]).length(),a=Ps.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Vn.copy(this);let h=1/r,l=1/o,u=1/a;return Vn.elements[0]*=h,Vn.elements[1]*=h,Vn.elements[2]*=h,Vn.elements[4]*=l,Vn.elements[5]*=l,Vn.elements[6]*=l,Vn.elements[8]*=u,Vn.elements[9]*=u,Vn.elements[10]*=u,e.setFromRotationMatrix(Vn),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=di){let c=this.elements,h=2*r/(e-t),l=2*r/(n-s),u=(e+t)/(e-t),f=(n+s)/(n-s),p,v;if(a===di)p=-(o+r)/(o-r),v=-2*o*r/(o-r);else if(a===No)p=-o/(o-r),v=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=l,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=di){let c=this.elements,h=1/(e-t),l=1/(n-s),u=1/(o-r),f=(e+t)*h,p=(n+s)*l,v,x;if(a===di)v=(o+r)*u,x=-2*u;else if(a===No)v=r*u,x=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*h,c[4]=0,c[8]=0,c[12]=-f,c[1]=0,c[5]=2*l,c[9]=0,c[13]=-p,c[2]=0,c[6]=0,c[10]=x,c[14]=-v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Ps=new C,Vn=new ee,Rp=new C(0,0,0),Cp=new C(1,1,1),Li=new C,ao=new C,xn=new C,$h=new ee,Jh=new Ae,mn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],h=s[5],l=s[9],u=s[2],f=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(Ze(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-l,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,h),this._z=0);break;case"YXZ":this._x=Math.asin(-Ze(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(c,h)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ze(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-o,h)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Ze(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,h));break;case"YZX":this._z=Math.asin(Ze(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-l,h),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-Ze(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,h),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-l,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return $h.makeRotationFromQuaternion(t),this.setFromRotationMatrix($h,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Jh.setFromEuler(this),this.setFromQuaternion(Jh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};mn.DEFAULT_ORDER="XYZ";var ko=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Pp=0,Kh=new C,Is=new Ae,ci=new ee,co=new C,_r=new C,Ip=new C,Lp=new Ae,Qh=new C(1,0,0),jh=new C(0,1,0),tu=new C(0,0,1),eu={type:"added"},Dp={type:"removed"},Ls={type:"childadded",child:null},Ya={type:"childremoved",child:null},In=class i extends Bi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Pp++}),this.uuid=Fi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new C,e=new mn,n=new Ae,s=new C(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ee},normalMatrix:{value:new Jt}}),this.matrix=new ee,this.matrixWorld=new ee,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ko,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Is.setFromAxisAngle(t,e),this.quaternion.multiply(Is),this}rotateOnWorldAxis(t,e){return Is.setFromAxisAngle(t,e),this.quaternion.premultiply(Is),this}rotateX(t){return this.rotateOnAxis(Qh,t)}rotateY(t){return this.rotateOnAxis(jh,t)}rotateZ(t){return this.rotateOnAxis(tu,t)}translateOnAxis(t,e){return Kh.copy(t).applyQuaternion(this.quaternion),this.position.add(Kh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Qh,t)}translateY(t){return this.translateOnAxis(jh,t)}translateZ(t){return this.translateOnAxis(tu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ci.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?co.copy(t):co.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),_r.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ci.lookAt(_r,co,this.up):ci.lookAt(co,_r,this.up),this.quaternion.setFromRotationMatrix(ci),s&&(ci.extractRotation(s.matrixWorld),Is.setFromRotationMatrix(ci),this.quaternion.premultiply(Is.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(eu),Ls.child=t,this.dispatchEvent(Ls),Ls.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Dp),Ya.child=t,this.dispatchEvent(Ya),Ya.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ci.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ci.multiply(t.parent.matrixWorld)),t.applyMatrix4(ci),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(eu),Ls.child=t,this.dispatchEvent(Ls),Ls.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_r,t,Ip),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_r,Lp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let h=0,l=c.length;h<l;h++){let u=c[h];r(t.shapes,u)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,h=this.material.length;c<h;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),h=o(t.textures),l=o(t.images),u=o(t.shapes),f=o(t.skeletons),p=o(t.animations),v=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),h.length>0&&(n.textures=h),l.length>0&&(n.images=l),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),p.length>0&&(n.animations=p),v.length>0&&(n.nodes=v)}return n.object=s,n;function o(a){let c=[];for(let h in a){let l=a[h];delete l.metadata,c.push(l)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};In.DEFAULT_UP=new C(0,1,0);In.DEFAULT_MATRIX_AUTO_UPDATE=!0;In.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Gn=new C,li=new C,Za=new C,hi=new C,Ds=new C,Us=new C,nu=new C,$a=new C,Ja=new C,Ka=new C,Qa=new me,ja=new me,tc=new me,rs=class i{constructor(t=new C,e=new C,n=new C){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Gn.subVectors(t,e),s.cross(Gn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Gn.subVectors(s,e),li.subVectors(n,e),Za.subVectors(t,e);let o=Gn.dot(Gn),a=Gn.dot(li),c=Gn.dot(Za),h=li.dot(li),l=li.dot(Za),u=o*h-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,p=(h*c-a*l)*f,v=(o*l-a*c)*f;return r.set(1-p-v,v,p)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,hi)===null?!1:hi.x>=0&&hi.y>=0&&hi.x+hi.y<=1}static getInterpolation(t,e,n,s,r,o,a,c){return this.getBarycoord(t,e,n,s,hi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,hi.x),c.addScaledVector(o,hi.y),c.addScaledVector(a,hi.z),c)}static getInterpolatedAttribute(t,e,n,s,r,o){return Qa.setScalar(0),ja.setScalar(0),tc.setScalar(0),Qa.fromBufferAttribute(t,e),ja.fromBufferAttribute(t,n),tc.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Qa,r.x),o.addScaledVector(ja,r.y),o.addScaledVector(tc,r.z),o}static isFrontFacing(t,e,n,s){return Gn.subVectors(n,e),li.subVectors(t,e),Gn.cross(li).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Gn.subVectors(this.c,this.b),li.subVectors(this.a,this.b),Gn.cross(li).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;Ds.subVectors(s,n),Us.subVectors(r,n),$a.subVectors(t,n);let c=Ds.dot($a),h=Us.dot($a);if(c<=0&&h<=0)return e.copy(n);Ja.subVectors(t,s);let l=Ds.dot(Ja),u=Us.dot(Ja);if(l>=0&&u<=l)return e.copy(s);let f=c*u-l*h;if(f<=0&&c>=0&&l<=0)return o=c/(c-l),e.copy(n).addScaledVector(Ds,o);Ka.subVectors(t,r);let p=Ds.dot(Ka),v=Us.dot(Ka);if(v>=0&&p<=v)return e.copy(r);let x=p*h-c*v;if(x<=0&&h>=0&&v<=0)return a=h/(h-v),e.copy(n).addScaledVector(Us,a);let g=l*v-p*u;if(g<=0&&u-l>=0&&p-v>=0)return nu.subVectors(r,s),a=(u-l)/(u-l+(p-v)),e.copy(s).addScaledVector(nu,a);let d=1/(g+x+f);return o=x*d,a=f*d,e.copy(n).addScaledVector(Ds,o).addScaledVector(Us,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Ku={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Di={h:0,s:0,l:0},lo={h:0,s:0,l:0};function ec(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var de=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Cn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ae.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=ae.workingColorSpace){return this.r=t,this.g=e,this.b=n,ae.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=ae.workingColorSpace){if(t=_p(t,1),e=Ze(e,0,1),n=Ze(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=ec(o,r,t+1/3),this.g=ec(o,r,t),this.b=ec(o,r,t-1/3)}return ae.toWorkingColorSpace(this,s),this}setStyle(t,e=Cn){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Cn){let n=Ku[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=pi(t.r),this.g=pi(t.g),this.b=pi(t.b),this}copyLinearToSRGB(t){return this.r=Hs(t.r),this.g=Hs(t.g),this.b=Hs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Cn){return ae.fromWorkingColorSpace(tn.copy(this),t),Math.round(Ze(tn.r*255,0,255))*65536+Math.round(Ze(tn.g*255,0,255))*256+Math.round(Ze(tn.b*255,0,255))}getHexString(t=Cn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ae.workingColorSpace){ae.fromWorkingColorSpace(tn.copy(this),e);let n=tn.r,s=tn.g,r=tn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,h,l=(a+o)/2;if(a===o)c=0,h=0;else{let u=o-a;switch(h=l<=.5?u/(o+a):u/(2-o-a),o){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return t.h=c,t.s=h,t.l=l,t}getRGB(t,e=ae.workingColorSpace){return ae.fromWorkingColorSpace(tn.copy(this),e),t.r=tn.r,t.g=tn.g,t.b=tn.b,t}getStyle(t=Cn){ae.fromWorkingColorSpace(tn.copy(this),t);let e=tn.r,n=tn.g,s=tn.b;return t!==Cn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Di),this.setHSL(Di.h+t,Di.s+e,Di.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Di),t.getHSL(lo);let n=Oa(Di.h,lo.h,e),s=Oa(Di.s,lo.s,e),r=Oa(Di.l,lo.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},tn=new de;de.NAMES=Ku;var Up=0,cs=class extends Bi{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Up++}),this.uuid=Fi(),this.name="",this.blending=Vs,this.side=zi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Cr,this.blendDst=Pr,this.blendEquation=ss,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new de(0,0,0),this.blendAlpha=0,this.depthFunc=qs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Vh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ts,this.stencilZFail=Ts,this.stencilZPass=Ts,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Vs&&(n.blending=this.blending),this.side!==zi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Cr&&(n.blendSrc=this.blendSrc),this.blendDst!==Pr&&(n.blendDst=this.blendDst),this.blendEquation!==ss&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==qs&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Vh&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ts&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ts&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ts&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Vo=class extends cs{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new de(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new mn,this.combine=Bu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Ne=new C,ho=new Pt,Ce=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Kc,this.updateRanges=[],this.gpuType=ti,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)ho.fromBufferAttribute(this,e),ho.applyMatrix3(t),this.setXY(e,ho.x,ho.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ne.fromBufferAttribute(this,e),Ne.applyMatrix3(t),this.setXYZ(e,Ne.x,Ne.y,Ne.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ne.fromBufferAttribute(this,e),Ne.applyMatrix4(t),this.setXYZ(e,Ne.x,Ne.y,Ne.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ne.fromBufferAttribute(this,e),Ne.applyNormalMatrix(t),this.setXYZ(e,Ne.x,Ne.y,Ne.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ne.fromBufferAttribute(this,e),Ne.transformDirection(t),this.setXYZ(e,Ne.x,Ne.y,Ne.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Qn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=xe(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Qn(e,this.array)),e}setX(t,e){return this.normalized&&(e=xe(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Qn(e,this.array)),e}setY(t,e){return this.normalized&&(e=xe(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Qn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=xe(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Qn(e,this.array)),e}setW(t,e){return this.normalized&&(e=xe(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=xe(e,this.array),n=xe(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=xe(e,this.array),n=xe(n,this.array),s=xe(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=xe(e,this.array),n=xe(n,this.array),s=xe(s,this.array),r=xe(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Kc&&(t.usage=this.usage),t}};var Go=class extends Ce{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Ho=class extends Ce{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var ne=class extends Ce{constructor(t,e,n){super(new Float32Array(t),e,n)}},Np=0,Rn=new ee,nc=new In,Ns=new C,yn=new Wn,Mr=new Wn,We=new C,ye=class i extends Bi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Np++}),this.uuid=Fi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Ju(t)?Ho:Go)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Jt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Rn.makeRotationFromQuaternion(t),this.applyMatrix4(Rn),this}rotateX(t){return Rn.makeRotationX(t),this.applyMatrix4(Rn),this}rotateY(t){return Rn.makeRotationY(t),this.applyMatrix4(Rn),this}rotateZ(t){return Rn.makeRotationZ(t),this.applyMatrix4(Rn),this}translate(t,e,n){return Rn.makeTranslation(t,e,n),this.applyMatrix4(Rn),this}scale(t,e,n){return Rn.makeScale(t,e,n),this.applyMatrix4(Rn),this}lookAt(t){return nc.lookAt(t),nc.updateMatrix(),this.applyMatrix4(nc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ns).negate(),this.translate(Ns.x,Ns.y,Ns.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ne(n,3))}else{for(let n=0,s=e.count;n<s;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Wn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new C(-1/0,-1/0,-1/0),new C(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];yn.setFromBufferAttribute(r),this.morphTargetsRelative?(We.addVectors(this.boundingBox.min,yn.min),this.boundingBox.expandByPoint(We),We.addVectors(this.boundingBox.max,yn.max),this.boundingBox.expandByPoint(We)):(this.boundingBox.expandByPoint(yn.min),this.boundingBox.expandByPoint(yn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ni);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new C,1/0);return}if(t){let n=this.boundingSphere.center;if(yn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Mr.setFromBufferAttribute(a),this.morphTargetsRelative?(We.addVectors(yn.min,Mr.min),yn.expandByPoint(We),We.addVectors(yn.max,Mr.max),yn.expandByPoint(We)):(yn.expandByPoint(Mr.min),yn.expandByPoint(Mr.max))}yn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)We.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(We));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let h=0,l=a.count;h<l;h++)We.fromBufferAttribute(a,h),c&&(Ns.fromBufferAttribute(t,h),We.add(Ns)),s=Math.max(s,n.distanceToSquared(We))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ce(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let L=0;L<n.count;L++)a[L]=new C,c[L]=new C;let h=new C,l=new C,u=new C,f=new Pt,p=new Pt,v=new Pt,x=new C,g=new C;function d(L,w,M){h.fromBufferAttribute(n,L),l.fromBufferAttribute(n,w),u.fromBufferAttribute(n,M),f.fromBufferAttribute(r,L),p.fromBufferAttribute(r,w),v.fromBufferAttribute(r,M),l.sub(h),u.sub(h),p.sub(f),v.sub(f);let I=1/(p.x*v.y-v.x*p.y);isFinite(I)&&(x.copy(l).multiplyScalar(v.y).addScaledVector(u,-p.y).multiplyScalar(I),g.copy(u).multiplyScalar(p.x).addScaledVector(l,-v.x).multiplyScalar(I),a[L].add(x),a[w].add(x),a[M].add(x),c[L].add(g),c[w].add(g),c[M].add(g))}let S=this.groups;S.length===0&&(S=[{start:0,count:t.count}]);for(let L=0,w=S.length;L<w;++L){let M=S[L],I=M.start,G=M.count;for(let P=I,F=I+G;P<F;P+=3)d(t.getX(P+0),t.getX(P+1),t.getX(P+2))}let T=new C,_=new C,D=new C,R=new C;function E(L){D.fromBufferAttribute(s,L),R.copy(D);let w=a[L];T.copy(w),T.sub(D.multiplyScalar(D.dot(w))).normalize(),_.crossVectors(R,w);let I=_.dot(c[L])<0?-1:1;o.setXYZW(L,T.x,T.y,T.z,I)}for(let L=0,w=S.length;L<w;++L){let M=S[L],I=M.start,G=M.count;for(let P=I,F=I+G;P<F;P+=3)E(t.getX(P+0)),E(t.getX(P+1)),E(t.getX(P+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ce(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,p=n.count;f<p;f++)n.setXYZ(f,0,0,0);let s=new C,r=new C,o=new C,a=new C,c=new C,h=new C,l=new C,u=new C;if(t)for(let f=0,p=t.count;f<p;f+=3){let v=t.getX(f+0),x=t.getX(f+1),g=t.getX(f+2);s.fromBufferAttribute(e,v),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,g),l.subVectors(o,r),u.subVectors(s,r),l.cross(u),a.fromBufferAttribute(n,v),c.fromBufferAttribute(n,x),h.fromBufferAttribute(n,g),a.add(l),c.add(l),h.add(l),n.setXYZ(v,a.x,a.y,a.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(g,h.x,h.y,h.z)}else for(let f=0,p=e.count;f<p;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),l.subVectors(o,r),u.subVectors(s,r),l.cross(u),n.setXYZ(f+0,l.x,l.y,l.z),n.setXYZ(f+1,l.x,l.y,l.z),n.setXYZ(f+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)We.fromBufferAttribute(t,e),We.normalize(),t.setXYZ(e,We.x,We.y,We.z)}toNonIndexed(){function t(a,c){let h=a.array,l=a.itemSize,u=a.normalized,f=new h.constructor(c.length*l),p=0,v=0;for(let x=0,g=c.length;x<g;x++){a.isInterleavedBufferAttribute?p=c[x]*a.data.stride+a.offset:p=c[x]*l;for(let d=0;d<l;d++)f[v++]=h[p++]}return new Ce(f,l,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],h=t(c,n);e.setAttribute(a,h)}let r=this.morphAttributes;for(let a in r){let c=[],h=r[a];for(let l=0,u=h.length;l<u;l++){let f=h[l],p=t(f,n);c.push(p)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let h=o[a];e.addGroup(h.start,h.count,h.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let h in c)c[h]!==void 0&&(t[h]=c[h]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let h=n[c];t.data.attributes[c]=h.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let h=this.morphAttributes[c],l=[];for(let u=0,f=h.length;u<f;u++){let p=h[u];l.push(p.toJSON(t.data))}l.length>0&&(s[c]=l,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let s=t.attributes;for(let h in s){let l=s[h];this.setAttribute(h,l.clone(e))}let r=t.morphAttributes;for(let h in r){let l=[],u=r[h];for(let f=0,p=u.length;f<p;f++)l.push(u[f].clone(e));this.morphAttributes[h]=l}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let h=0,l=o.length;h<l;h++){let u=o[h];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},iu=new ee,ji=new Bo,uo=new ni,su=new C,fo=new C,po=new C,mo=new C,ic=new C,go=new C,ru=new C,vo=new C,Ie=class extends In{constructor(t=new ye,e=new Vo){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){go.set(0,0,0);for(let c=0,h=r.length;c<h;c++){let l=a[c],u=r[c];l!==0&&(ic.fromBufferAttribute(u,t),o?go.addScaledVector(ic,l):go.addScaledVector(ic.sub(e),l))}e.add(go)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),uo.copy(n.boundingSphere),uo.applyMatrix4(r),ji.copy(t.ray).recast(t.near),!(uo.containsPoint(ji.origin)===!1&&(ji.intersectSphere(uo,su)===null||ji.origin.distanceToSquared(su)>(t.far-t.near)**2))&&(iu.copy(r).invert(),ji.copy(t.ray).applyMatrix4(iu),!(n.boundingBox!==null&&ji.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ji)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,h=r.attributes.uv,l=r.attributes.uv1,u=r.attributes.normal,f=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let v=0,x=f.length;v<x;v++){let g=f[v],d=o[g.materialIndex],S=Math.max(g.start,p.start),T=Math.min(a.count,Math.min(g.start+g.count,p.start+p.count));for(let _=S,D=T;_<D;_+=3){let R=a.getX(_),E=a.getX(_+1),L=a.getX(_+2);s=xo(this,d,t,n,h,l,u,R,E,L),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let v=Math.max(0,p.start),x=Math.min(a.count,p.start+p.count);for(let g=v,d=x;g<d;g+=3){let S=a.getX(g),T=a.getX(g+1),_=a.getX(g+2);s=xo(this,o,t,n,h,l,u,S,T,_),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let v=0,x=f.length;v<x;v++){let g=f[v],d=o[g.materialIndex],S=Math.max(g.start,p.start),T=Math.min(c.count,Math.min(g.start+g.count,p.start+p.count));for(let _=S,D=T;_<D;_+=3){let R=_,E=_+1,L=_+2;s=xo(this,d,t,n,h,l,u,R,E,L),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let v=Math.max(0,p.start),x=Math.min(c.count,p.start+p.count);for(let g=v,d=x;g<d;g+=3){let S=g,T=g+1,_=g+2;s=xo(this,o,t,n,h,l,u,S,T,_),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function Fp(i,t,e,n,s,r,o,a){let c;if(t.side===pn?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,t.side===zi,a),c===null)return null;vo.copy(a),vo.applyMatrix4(i.matrixWorld);let h=e.ray.origin.distanceTo(vo);return h<e.near||h>e.far?null:{distance:h,point:vo.clone(),object:i}}function xo(i,t,e,n,s,r,o,a,c,h){i.getVertexPosition(a,fo),i.getVertexPosition(c,po),i.getVertexPosition(h,mo);let l=Fp(i,t,e,n,fo,po,mo,ru);if(l){let u=new C;rs.getBarycoord(ru,fo,po,mo,u),s&&(l.uv=rs.getInterpolatedAttribute(s,a,c,h,u,new Pt)),r&&(l.uv1=rs.getInterpolatedAttribute(r,a,c,h,u,new Pt)),o&&(l.normal=rs.getInterpolatedAttribute(o,a,c,h,u,new C),l.normal.dot(n.direction)>0&&l.normal.multiplyScalar(-1));let f={a,b:c,c:h,normal:new C,materialIndex:0};rs.getNormal(fo,po,mo,f.normal),l.face=f,l.barycoord=u}return l}var ls=class i extends ye{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],h=[],l=[],u=[],f=0,p=0;v("z","y","x",-1,-1,n,e,t,o,r,0),v("z","y","x",1,-1,n,e,-t,o,r,1),v("x","z","y",1,1,t,n,e,s,o,2),v("x","z","y",1,-1,t,n,-e,s,o,3),v("x","y","z",1,-1,t,e,n,s,r,4),v("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new ne(h,3)),this.setAttribute("normal",new ne(l,3)),this.setAttribute("uv",new ne(u,2));function v(x,g,d,S,T,_,D,R,E,L,w){let M=_/E,I=D/L,G=_/2,P=D/2,F=R/2,J=E+1,V=L+1,st=0,W=0,rt=new C;for(let vt=0;vt<V;vt++){let Et=vt*I-P;for(let Ft=0;Ft<J;Ft++){let ft=Ft*M-G;rt[x]=ft*S,rt[g]=Et*T,rt[d]=F,h.push(rt.x,rt.y,rt.z),rt[x]=0,rt[g]=0,rt[d]=R>0?1:-1,l.push(rt.x,rt.y,rt.z),u.push(Ft/E),u.push(1-vt/L),st+=1}}for(let vt=0;vt<L;vt++)for(let Et=0;Et<E;Et++){let Ft=f+Et+J*vt,ft=f+Et+J*(vt+1),K=f+(Et+1)+J*(vt+1),Y=f+(Et+1)+J*vt;c.push(Ft,ft,Y),c.push(ft,K,Y),W+=6}a.addGroup(p,W,w),p+=W,f+=st}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Js(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function ln(i){let t={};for(let e=0;e<i.length;e++){let n=Js(i[e]);for(let s in n)t[s]=n[s]}return t}function zp(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Qu(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ae.workingColorSpace}var Op={clone:Js,merge:ln},Bp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,kp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,qn=class extends cs{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Bp,this.fragmentShader=kp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Js(t.uniforms),this.uniformsGroups=zp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},Ks=class extends In{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ee,this.projectionMatrix=new ee,this.projectionMatrixInverse=new ee,this.coordinateSystem=di}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ui=new C,ou=new Pt,au=new Pt,en=class extends Ks{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Qc*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(za*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Qc*2*Math.atan(Math.tan(za*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Ui.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ui.x,Ui.y).multiplyScalar(-t/Ui.z),Ui.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ui.x,Ui.y).multiplyScalar(-t/Ui.z)}getViewSize(t,e){return this.getViewBounds(t,ou,au),e.subVectors(au,ou)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(za*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,h=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*n/h,s*=o.width/c,n*=o.height/h}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Fs=-90,zs=1,el=class extends In{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new en(Fs,zs,t,e);s.layers=this.layers,this.add(s);let r=new en(Fs,zs,t,e);r.layers=this.layers,this.add(r);let o=new en(Fs,zs,t,e);o.layers=this.layers,this.add(o);let a=new en(Fs,zs,t,e);a.layers=this.layers,this.add(a);let c=new en(Fs,zs,t,e);c.layers=this.layers,this.add(c);let h=new en(Fs,zs,t,e);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,c]=e;for(let h of e)this.remove(h);if(t===di)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===No)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let h of e)this.add(h),h.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,h,l]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),v=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,h),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,s),t.render(e,l),t.setRenderTarget(u,f,p),t.xr.enabled=v,n.texture.needsPMREMUpdate=!0}},Wo=class extends un{constructor(t,e,n,s,r,o,a,c,h,l){t=t!==void 0?t:[],e=e!==void 0?e:Xs,super(t,e,n,s,r,o,a,c,h,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},nl=class extends Mn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Wo(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:ke}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ls(5,5,5),r=new qn({name:"CubemapFromEquirect",uniforms:Js(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:pn,blending:Ni});r.uniforms.tEquirect.value=e;let o=new Ie(s,r),a=e.minFilter;return e.minFilter===jn&&(e.minFilter=ke),new el(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,s){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},sc=new C,Vp=new C,Gp=new Jt,fi=class{constructor(t=new C(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=sc.subVectors(n,e).cross(Vp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(sc),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Gp.getNormalMatrix(t),s=this.coplanarPoint(sc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},ts=new ni,yo=new C,qo=class{constructor(t=new fi,e=new fi,n=new fi,s=new fi,r=new fi,o=new fi){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=di){let n=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],c=s[3],h=s[4],l=s[5],u=s[6],f=s[7],p=s[8],v=s[9],x=s[10],g=s[11],d=s[12],S=s[13],T=s[14],_=s[15];if(n[0].setComponents(c-r,f-h,g-p,_-d).normalize(),n[1].setComponents(c+r,f+h,g+p,_+d).normalize(),n[2].setComponents(c+o,f+l,g+v,_+S).normalize(),n[3].setComponents(c-o,f-l,g-v,_-S).normalize(),n[4].setComponents(c-a,f-u,g-x,_-T).normalize(),e===di)n[5].setComponents(c+a,f+u,g+x,_+T).normalize();else if(e===No)n[5].setComponents(a,u,x,T).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ts.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ts.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ts)}intersectsSprite(t){return ts.center.set(0,0,0),ts.radius=.7071067811865476,ts.applyMatrix4(t.matrixWorld),this.intersectsSphere(ts)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(yo.x=s.normal.x>0?t.max.x:t.min.x,yo.y=s.normal.y>0?t.max.y:t.min.y,yo.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(yo)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function ju(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Hp(i){let t=new WeakMap;function e(a,c){let h=a.array,l=a.usage,u=h.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,h,l),a.onUploadCallback();let p;if(h instanceof Float32Array)p=i.FLOAT;else if(h instanceof Uint16Array)a.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)p=i.SHORT;else if(h instanceof Uint32Array)p=i.UNSIGNED_INT;else if(h instanceof Int32Array)p=i.INT;else if(h instanceof Int8Array)p=i.BYTE;else if(h instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:p,bytesPerElement:h.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,c,h){let l=c.array,u=c.updateRanges;if(i.bindBuffer(h,a),u.length===0)i.bufferSubData(h,0,l);else{u.sort((p,v)=>p.start-v.start);let f=0;for(let p=1;p<u.length;p++){let v=u[f],x=u[p];x.start<=v.start+v.count+1?v.count=Math.max(v.count,x.start+x.count-v.start):(++f,u[f]=x)}u.length=f+1;for(let p=0,v=u.length;p<v;p++){let x=u[p];i.bufferSubData(h,x.start*l.BYTES_PER_ELEMENT,l,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=t.get(a);c&&(i.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let l=t.get(a);(!l||l.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let h=t.get(a);if(h===void 0)t.set(a,e(a,c));else if(h.version<a.version){if(h.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,a,c),h.version=a.version}}return{get:s,remove:r,update:o}}var Ur=class i extends ye{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(s),h=a+1,l=c+1,u=t/a,f=e/c,p=[],v=[],x=[],g=[];for(let d=0;d<l;d++){let S=d*f-o;for(let T=0;T<h;T++){let _=T*u-r;v.push(_,-S,0),x.push(0,0,1),g.push(T/a),g.push(1-d/c)}}for(let d=0;d<c;d++)for(let S=0;S<a;S++){let T=S+h*d,_=S+h*(d+1),D=S+1+h*(d+1),R=S+1+h*d;p.push(T,_,R),p.push(_,D,R)}this.setIndex(p),this.setAttribute("position",new ne(v,3)),this.setAttribute("normal",new ne(x,3)),this.setAttribute("uv",new ne(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},Wp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,qp=`#ifdef USE_ALPHAHASH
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
#endif`,Xp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Yp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Zp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,$p=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Jp=`#ifdef USE_AOMAP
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
#endif`,Kp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Qp=`#ifdef USE_BATCHING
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
#endif`,jp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,tm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,em=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,nm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,im=`#ifdef USE_IRIDESCENCE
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
#endif`,sm=`#ifdef USE_BUMPMAP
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
#endif`,rm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,om=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,am=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,cm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,lm=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,hm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,um=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,fm=`#if defined( USE_COLOR_ALPHA )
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
#endif`,dm=`#define PI 3.141592653589793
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
} // validated`,pm=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,mm=`vec3 transformedNormal = objectNormal;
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
#endif`,gm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,vm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,xm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ym=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,_m="gl_FragColor = linearToOutputTexel( gl_FragColor );",Mm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,bm=`#ifdef USE_ENVMAP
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
#endif`,Sm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,wm=`#ifdef USE_ENVMAP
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
#endif`,Tm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Am=`#ifdef USE_ENVMAP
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
#endif`,Em=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Rm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Cm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Pm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Im=`#ifdef USE_GRADIENTMAP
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
}`,Lm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Dm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Um=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Nm=`uniform bool receiveShadow;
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
#endif`,Fm=`#ifdef USE_ENVMAP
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
#endif`,zm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Om=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Bm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,km=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Vm=`PhysicalMaterial material;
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
#endif`,Gm=`struct PhysicalMaterial {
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
}`,Hm=`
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
#endif`,Wm=`#if defined( RE_IndirectDiffuse )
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
#endif`,qm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Xm=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Ym=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Zm=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,$m=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Jm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Km=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Qm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,jm=`#if defined( USE_POINTS_UV )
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
#endif`,t0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,e0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,n0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,i0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,s0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,r0=`#ifdef USE_MORPHTARGETS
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
#endif`,o0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,a0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,c0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,l0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,h0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,u0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,f0=`#ifdef USE_NORMALMAP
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
#endif`,d0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,p0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,m0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,g0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,v0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,x0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,y0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,_0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,M0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,b0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,S0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,w0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,T0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,A0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,E0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,R0=`float getShadowMask() {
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
}`,C0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,P0=`#ifdef USE_SKINNING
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
#endif`,I0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,L0=`#ifdef USE_SKINNING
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
#endif`,D0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,U0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,N0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,F0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,z0=`#ifdef USE_TRANSMISSION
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
#endif`,O0=`#ifdef USE_TRANSMISSION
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
#endif`,B0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,k0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,V0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,G0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,H0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,W0=`uniform sampler2D t2D;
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
}`,q0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,X0=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Y0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Z0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,$0=`#include <common>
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
}`,J0=`#if DEPTH_PACKING == 3200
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
}`,K0=`#define DISTANCE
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
}`,Q0=`#define DISTANCE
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
}`,j0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,tg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,eg=`uniform float scale;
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
}`,ng=`uniform vec3 diffuse;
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
}`,ig=`#include <common>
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
}`,sg=`uniform vec3 diffuse;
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
}`,rg=`#define LAMBERT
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
}`,og=`#define LAMBERT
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
}`,ag=`#define MATCAP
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
}`,cg=`#define MATCAP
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
}`,lg=`#define NORMAL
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
}`,hg=`#define NORMAL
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
}`,ug=`#define PHONG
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
}`,fg=`#define PHONG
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
}`,dg=`#define STANDARD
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
}`,pg=`#define STANDARD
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
}`,mg=`#define TOON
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
}`,gg=`#define TOON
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
}`,vg=`uniform float size;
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
}`,xg=`uniform vec3 diffuse;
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
}`,yg=`#include <common>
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
}`,_g=`uniform vec3 color;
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
}`,Mg=`uniform float rotation;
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
}`,bg=`uniform vec3 diffuse;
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
}`,Kt={alphahash_fragment:Wp,alphahash_pars_fragment:qp,alphamap_fragment:Xp,alphamap_pars_fragment:Yp,alphatest_fragment:Zp,alphatest_pars_fragment:$p,aomap_fragment:Jp,aomap_pars_fragment:Kp,batching_pars_vertex:Qp,batching_vertex:jp,begin_vertex:tm,beginnormal_vertex:em,bsdfs:nm,iridescence_fragment:im,bumpmap_pars_fragment:sm,clipping_planes_fragment:rm,clipping_planes_pars_fragment:om,clipping_planes_pars_vertex:am,clipping_planes_vertex:cm,color_fragment:lm,color_pars_fragment:hm,color_pars_vertex:um,color_vertex:fm,common:dm,cube_uv_reflection_fragment:pm,defaultnormal_vertex:mm,displacementmap_pars_vertex:gm,displacementmap_vertex:vm,emissivemap_fragment:xm,emissivemap_pars_fragment:ym,colorspace_fragment:_m,colorspace_pars_fragment:Mm,envmap_fragment:bm,envmap_common_pars_fragment:Sm,envmap_pars_fragment:wm,envmap_pars_vertex:Tm,envmap_physical_pars_fragment:Fm,envmap_vertex:Am,fog_vertex:Em,fog_pars_vertex:Rm,fog_fragment:Cm,fog_pars_fragment:Pm,gradientmap_pars_fragment:Im,lightmap_pars_fragment:Lm,lights_lambert_fragment:Dm,lights_lambert_pars_fragment:Um,lights_pars_begin:Nm,lights_toon_fragment:zm,lights_toon_pars_fragment:Om,lights_phong_fragment:Bm,lights_phong_pars_fragment:km,lights_physical_fragment:Vm,lights_physical_pars_fragment:Gm,lights_fragment_begin:Hm,lights_fragment_maps:Wm,lights_fragment_end:qm,logdepthbuf_fragment:Xm,logdepthbuf_pars_fragment:Ym,logdepthbuf_pars_vertex:Zm,logdepthbuf_vertex:$m,map_fragment:Jm,map_pars_fragment:Km,map_particle_fragment:Qm,map_particle_pars_fragment:jm,metalnessmap_fragment:t0,metalnessmap_pars_fragment:e0,morphinstance_vertex:n0,morphcolor_vertex:i0,morphnormal_vertex:s0,morphtarget_pars_vertex:r0,morphtarget_vertex:o0,normal_fragment_begin:a0,normal_fragment_maps:c0,normal_pars_fragment:l0,normal_pars_vertex:h0,normal_vertex:u0,normalmap_pars_fragment:f0,clearcoat_normal_fragment_begin:d0,clearcoat_normal_fragment_maps:p0,clearcoat_pars_fragment:m0,iridescence_pars_fragment:g0,opaque_fragment:v0,packing:x0,premultiplied_alpha_fragment:y0,project_vertex:_0,dithering_fragment:M0,dithering_pars_fragment:b0,roughnessmap_fragment:S0,roughnessmap_pars_fragment:w0,shadowmap_pars_fragment:T0,shadowmap_pars_vertex:A0,shadowmap_vertex:E0,shadowmask_pars_fragment:R0,skinbase_vertex:C0,skinning_pars_vertex:P0,skinning_vertex:I0,skinnormal_vertex:L0,specularmap_fragment:D0,specularmap_pars_fragment:U0,tonemapping_fragment:N0,tonemapping_pars_fragment:F0,transmission_fragment:z0,transmission_pars_fragment:O0,uv_pars_fragment:B0,uv_pars_vertex:k0,uv_vertex:V0,worldpos_vertex:G0,background_vert:H0,background_frag:W0,backgroundCube_vert:q0,backgroundCube_frag:X0,cube_vert:Y0,cube_frag:Z0,depth_vert:$0,depth_frag:J0,distanceRGBA_vert:K0,distanceRGBA_frag:Q0,equirect_vert:j0,equirect_frag:tg,linedashed_vert:eg,linedashed_frag:ng,meshbasic_vert:ig,meshbasic_frag:sg,meshlambert_vert:rg,meshlambert_frag:og,meshmatcap_vert:ag,meshmatcap_frag:cg,meshnormal_vert:lg,meshnormal_frag:hg,meshphong_vert:ug,meshphong_frag:fg,meshphysical_vert:dg,meshphysical_frag:pg,meshtoon_vert:mg,meshtoon_frag:gg,points_vert:vg,points_frag:xg,shadow_vert:yg,shadow_frag:_g,sprite_vert:Mg,sprite_frag:bg},Mt={common:{diffuse:{value:new de(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Jt},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Jt}},envmap:{envMap:{value:null},envMapRotation:{value:new Jt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Jt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Jt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Jt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Jt},normalScale:{value:new Pt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Jt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Jt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Jt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Jt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new de(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new de(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0},uvTransform:{value:new Jt}},sprite:{diffuse:{value:new de(16777215)},opacity:{value:1},center:{value:new Pt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Jt},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0}}},Kn={basic:{uniforms:ln([Mt.common,Mt.specularmap,Mt.envmap,Mt.aomap,Mt.lightmap,Mt.fog]),vertexShader:Kt.meshbasic_vert,fragmentShader:Kt.meshbasic_frag},lambert:{uniforms:ln([Mt.common,Mt.specularmap,Mt.envmap,Mt.aomap,Mt.lightmap,Mt.emissivemap,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.fog,Mt.lights,{emissive:{value:new de(0)}}]),vertexShader:Kt.meshlambert_vert,fragmentShader:Kt.meshlambert_frag},phong:{uniforms:ln([Mt.common,Mt.specularmap,Mt.envmap,Mt.aomap,Mt.lightmap,Mt.emissivemap,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.fog,Mt.lights,{emissive:{value:new de(0)},specular:{value:new de(1118481)},shininess:{value:30}}]),vertexShader:Kt.meshphong_vert,fragmentShader:Kt.meshphong_frag},standard:{uniforms:ln([Mt.common,Mt.envmap,Mt.aomap,Mt.lightmap,Mt.emissivemap,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.roughnessmap,Mt.metalnessmap,Mt.fog,Mt.lights,{emissive:{value:new de(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Kt.meshphysical_vert,fragmentShader:Kt.meshphysical_frag},toon:{uniforms:ln([Mt.common,Mt.aomap,Mt.lightmap,Mt.emissivemap,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.gradientmap,Mt.fog,Mt.lights,{emissive:{value:new de(0)}}]),vertexShader:Kt.meshtoon_vert,fragmentShader:Kt.meshtoon_frag},matcap:{uniforms:ln([Mt.common,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.fog,{matcap:{value:null}}]),vertexShader:Kt.meshmatcap_vert,fragmentShader:Kt.meshmatcap_frag},points:{uniforms:ln([Mt.points,Mt.fog]),vertexShader:Kt.points_vert,fragmentShader:Kt.points_frag},dashed:{uniforms:ln([Mt.common,Mt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Kt.linedashed_vert,fragmentShader:Kt.linedashed_frag},depth:{uniforms:ln([Mt.common,Mt.displacementmap]),vertexShader:Kt.depth_vert,fragmentShader:Kt.depth_frag},normal:{uniforms:ln([Mt.common,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,{opacity:{value:1}}]),vertexShader:Kt.meshnormal_vert,fragmentShader:Kt.meshnormal_frag},sprite:{uniforms:ln([Mt.sprite,Mt.fog]),vertexShader:Kt.sprite_vert,fragmentShader:Kt.sprite_frag},background:{uniforms:{uvTransform:{value:new Jt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Kt.background_vert,fragmentShader:Kt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Jt}},vertexShader:Kt.backgroundCube_vert,fragmentShader:Kt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Kt.cube_vert,fragmentShader:Kt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Kt.equirect_vert,fragmentShader:Kt.equirect_frag},distanceRGBA:{uniforms:ln([Mt.common,Mt.displacementmap,{referencePosition:{value:new C},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Kt.distanceRGBA_vert,fragmentShader:Kt.distanceRGBA_frag},shadow:{uniforms:ln([Mt.lights,Mt.fog,{color:{value:new de(0)},opacity:{value:1}}]),vertexShader:Kt.shadow_vert,fragmentShader:Kt.shadow_frag}};Kn.physical={uniforms:ln([Kn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Jt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Jt},clearcoatNormalScale:{value:new Pt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Jt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Jt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Jt},sheen:{value:0},sheenColor:{value:new de(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Jt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Jt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Jt},transmissionSamplerSize:{value:new Pt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Jt},attenuationDistance:{value:0},attenuationColor:{value:new de(0)},specularColor:{value:new de(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Jt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Jt},anisotropyVector:{value:new Pt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Jt}}]),vertexShader:Kt.meshphysical_vert,fragmentShader:Kt.meshphysical_frag};var _o={r:0,b:0,g:0},es=new mn,Sg=new ee;function wg(i,t,e,n,s,r,o){let a=new de(0),c=r===!0?0:1,h,l,u=null,f=0,p=null;function v(S){let T=S.isScene===!0?S.background:null;return T&&T.isTexture&&(T=(S.backgroundBlurriness>0?e:t).get(T)),T}function x(S){let T=!1,_=v(S);_===null?d(a,c):_&&_.isColor&&(d(_,1),T=!0);let D=i.xr.getEnvironmentBlendMode();D==="additive"?n.buffers.color.setClear(0,0,0,1,o):D==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||T)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(S,T){let _=v(T);_&&(_.isCubeTexture||_.mapping===sa)?(l===void 0&&(l=new Ie(new ls(1,1,1),new qn({name:"BackgroundCubeMaterial",uniforms:Js(Kn.backgroundCube.uniforms),vertexShader:Kn.backgroundCube.vertexShader,fragmentShader:Kn.backgroundCube.fragmentShader,side:pn,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(D,R,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(l)),es.copy(T.backgroundRotation),es.x*=-1,es.y*=-1,es.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(es.y*=-1,es.z*=-1),l.material.uniforms.envMap.value=_,l.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,l.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Sg.makeRotationFromEuler(es)),l.material.toneMapped=ae.getTransfer(_.colorSpace)!==ve,(u!==_||f!==_.version||p!==i.toneMapping)&&(l.material.needsUpdate=!0,u=_,f=_.version,p=i.toneMapping),l.layers.enableAll(),S.unshift(l,l.geometry,l.material,0,0,null)):_&&_.isTexture&&(h===void 0&&(h=new Ie(new Ur(2,2),new qn({name:"BackgroundMaterial",uniforms:Js(Kn.background.uniforms),vertexShader:Kn.background.vertexShader,fragmentShader:Kn.background.fragmentShader,side:zi,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),Object.defineProperty(h.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(h)),h.material.uniforms.t2D.value=_,h.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,h.material.toneMapped=ae.getTransfer(_.colorSpace)!==ve,_.matrixAutoUpdate===!0&&_.updateMatrix(),h.material.uniforms.uvTransform.value.copy(_.matrix),(u!==_||f!==_.version||p!==i.toneMapping)&&(h.material.needsUpdate=!0,u=_,f=_.version,p=i.toneMapping),h.layers.enableAll(),S.unshift(h,h.geometry,h.material,0,0,null))}function d(S,T){S.getRGB(_o,Qu(i)),n.buffers.color.setClear(_o.r,_o.g,_o.b,T,o)}return{getClearColor:function(){return a},setClearColor:function(S,T=1){a.set(S),c=T,d(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(S){c=S,d(a,c)},render:x,addToRenderList:g}}function Tg(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,o=!1;function a(M,I,G,P,F){let J=!1,V=u(P,G,I);r!==V&&(r=V,h(r.object)),J=p(M,P,G,F),J&&v(M,P,G,F),F!==null&&t.update(F,i.ELEMENT_ARRAY_BUFFER),(J||o)&&(o=!1,_(M,I,G,P),F!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(F).buffer))}function c(){return i.createVertexArray()}function h(M){return i.bindVertexArray(M)}function l(M){return i.deleteVertexArray(M)}function u(M,I,G){let P=G.wireframe===!0,F=n[M.id];F===void 0&&(F={},n[M.id]=F);let J=F[I.id];J===void 0&&(J={},F[I.id]=J);let V=J[P];return V===void 0&&(V=f(c()),J[P]=V),V}function f(M){let I=[],G=[],P=[];for(let F=0;F<e;F++)I[F]=0,G[F]=0,P[F]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:G,attributeDivisors:P,object:M,attributes:{},index:null}}function p(M,I,G,P){let F=r.attributes,J=I.attributes,V=0,st=G.getAttributes();for(let W in st)if(st[W].location>=0){let vt=F[W],Et=J[W];if(Et===void 0&&(W==="instanceMatrix"&&M.instanceMatrix&&(Et=M.instanceMatrix),W==="instanceColor"&&M.instanceColor&&(Et=M.instanceColor)),vt===void 0||vt.attribute!==Et||Et&&vt.data!==Et.data)return!0;V++}return r.attributesNum!==V||r.index!==P}function v(M,I,G,P){let F={},J=I.attributes,V=0,st=G.getAttributes();for(let W in st)if(st[W].location>=0){let vt=J[W];vt===void 0&&(W==="instanceMatrix"&&M.instanceMatrix&&(vt=M.instanceMatrix),W==="instanceColor"&&M.instanceColor&&(vt=M.instanceColor));let Et={};Et.attribute=vt,vt&&vt.data&&(Et.data=vt.data),F[W]=Et,V++}r.attributes=F,r.attributesNum=V,r.index=P}function x(){let M=r.newAttributes;for(let I=0,G=M.length;I<G;I++)M[I]=0}function g(M){d(M,0)}function d(M,I){let G=r.newAttributes,P=r.enabledAttributes,F=r.attributeDivisors;G[M]=1,P[M]===0&&(i.enableVertexAttribArray(M),P[M]=1),F[M]!==I&&(i.vertexAttribDivisor(M,I),F[M]=I)}function S(){let M=r.newAttributes,I=r.enabledAttributes;for(let G=0,P=I.length;G<P;G++)I[G]!==M[G]&&(i.disableVertexAttribArray(G),I[G]=0)}function T(M,I,G,P,F,J,V){V===!0?i.vertexAttribIPointer(M,I,G,F,J):i.vertexAttribPointer(M,I,G,P,F,J)}function _(M,I,G,P){x();let F=P.attributes,J=G.getAttributes(),V=I.defaultAttributeValues;for(let st in J){let W=J[st];if(W.location>=0){let rt=F[st];if(rt===void 0&&(st==="instanceMatrix"&&M.instanceMatrix&&(rt=M.instanceMatrix),st==="instanceColor"&&M.instanceColor&&(rt=M.instanceColor)),rt!==void 0){let vt=rt.normalized,Et=rt.itemSize,Ft=t.get(rt);if(Ft===void 0)continue;let ft=Ft.buffer,K=Ft.type,Y=Ft.bytesPerElement,ot=K===i.INT||K===i.UNSIGNED_INT||rt.gpuType===zl;if(rt.isInterleavedBufferAttribute){let lt=rt.data,Tt=lt.stride,kt=rt.offset;if(lt.isInstancedInterleavedBuffer){for(let Xt=0;Xt<W.locationSize;Xt++)d(W.location+Xt,lt.meshPerAttribute);M.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=lt.meshPerAttribute*lt.count)}else for(let Xt=0;Xt<W.locationSize;Xt++)g(W.location+Xt);i.bindBuffer(i.ARRAY_BUFFER,ft);for(let Xt=0;Xt<W.locationSize;Xt++)T(W.location+Xt,Et/W.locationSize,K,vt,Tt*Y,(kt+Et/W.locationSize*Xt)*Y,ot)}else{if(rt.isInstancedBufferAttribute){for(let lt=0;lt<W.locationSize;lt++)d(W.location+lt,rt.meshPerAttribute);M.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=rt.meshPerAttribute*rt.count)}else for(let lt=0;lt<W.locationSize;lt++)g(W.location+lt);i.bindBuffer(i.ARRAY_BUFFER,ft);for(let lt=0;lt<W.locationSize;lt++)T(W.location+lt,Et/W.locationSize,K,vt,Et*Y,Et/W.locationSize*lt*Y,ot)}}else if(V!==void 0){let vt=V[st];if(vt!==void 0)switch(vt.length){case 2:i.vertexAttrib2fv(W.location,vt);break;case 3:i.vertexAttrib3fv(W.location,vt);break;case 4:i.vertexAttrib4fv(W.location,vt);break;default:i.vertexAttrib1fv(W.location,vt)}}}}S()}function D(){L();for(let M in n){let I=n[M];for(let G in I){let P=I[G];for(let F in P)l(P[F].object),delete P[F];delete I[G]}delete n[M]}}function R(M){if(n[M.id]===void 0)return;let I=n[M.id];for(let G in I){let P=I[G];for(let F in P)l(P[F].object),delete P[F];delete I[G]}delete n[M.id]}function E(M){for(let I in n){let G=n[I];if(G[M.id]===void 0)continue;let P=G[M.id];for(let F in P)l(P[F].object),delete P[F];delete G[M.id]}}function L(){w(),o=!0,r!==s&&(r=s,h(r.object))}function w(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:L,resetDefaultState:w,dispose:D,releaseStatesOfGeometry:R,releaseStatesOfProgram:E,initAttributes:x,enableAttribute:g,disableUnusedAttributes:S}}function Ag(i,t,e){let n;function s(h){n=h}function r(h,l){i.drawArrays(n,h,l),e.update(l,n,1)}function o(h,l,u){u!==0&&(i.drawArraysInstanced(n,h,l,u),e.update(l,n,u))}function a(h,l,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,h,0,l,0,u);let p=0;for(let v=0;v<u;v++)p+=l[v];e.update(p,n,1)}function c(h,l,u,f){if(u===0)return;let p=t.get("WEBGL_multi_draw");if(p===null)for(let v=0;v<h.length;v++)o(h[v],l[v],f[v]);else{p.multiDrawArraysInstancedWEBGL(n,h,0,l,0,f,0,u);let v=0;for(let x=0;x<u;x++)v+=l[x]*f[x];e.update(v,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function Eg(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let E=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(E){return!(E!==hn&&n.convert(E)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(E){let L=E===Br&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(E!==_n&&n.convert(E)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&E!==ti&&!L)}function c(E){if(E==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=e.precision!==void 0?e.precision:"highp",l=c(h);l!==h&&(console.warn("THREE.WebGLRenderer:",h,"not supported, using",l,"instead."),h=l);let u=e.logarithmicDepthBuffer===!0,f=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),d=i.getParameter(i.MAX_VERTEX_ATTRIBS),S=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),T=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),D=v>0,R=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:h,logarithmicDepthBuffer:u,reverseDepthBuffer:f,maxTextures:p,maxVertexTextures:v,maxTextureSize:x,maxCubemapSize:g,maxAttributes:d,maxVertexUniforms:S,maxVaryings:T,maxFragmentUniforms:_,vertexTextures:D,maxSamples:R}}function Rg(i){let t=this,e=null,n=0,s=!1,r=!1,o=new fi,a=new Jt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let p=u.length!==0||f||n!==0||s;return s=f,n=u.length,p},this.beginShadows=function(){r=!0,l(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=l(u,f,0)},this.setState=function(u,f,p){let v=u.clippingPlanes,x=u.clipIntersection,g=u.clipShadows,d=i.get(u);if(!s||v===null||v.length===0||r&&!g)r?l(null):h();else{let S=r?0:n,T=S*4,_=d.clippingState||null;c.value=_,_=l(v,f,T,p);for(let D=0;D!==T;++D)_[D]=e[D];d.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=S}};function h(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function l(u,f,p,v){let x=u!==null?u.length:0,g=null;if(x!==0){if(g=c.value,v!==!0||g===null){let d=p+x*4,S=f.matrixWorldInverse;a.getNormalMatrix(S),(g===null||g.length<d)&&(g=new Float32Array(d));for(let T=0,_=p;T!==x;++T,_+=4)o.copy(u[T]).applyMatrix4(S,a),o.normal.toArray(g,_),g[_+3]=o.constant}c.value=g,c.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,g}}function Cg(i){let t=new WeakMap;function e(o,a){return a===Mc?o.mapping=Xs:a===bc&&(o.mapping=Ys),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Mc||a===bc)if(t.has(o)){let c=t.get(o).texture;return e(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let h=new nl(c.height);return h.fromEquirectangularTexture(i,o),t.set(o,h),o.addEventListener("dispose",s),e(h.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var Nr=class extends Ks{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let h=(this.right-this.left)/this.view.fullWidth/this.zoom,l=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=h*this.view.offsetX,o=r+h*this.view.width,a-=l*this.view.offsetY,c=a-l*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},ks=4,cu=[.125,.215,.35,.446,.526,.582],os=20,rc=new Nr,lu=new de,oc=null,ac=0,cc=0,lc=!1,is=(1+Math.sqrt(5))/2,Os=1/is,hu=[new C(-is,Os,0),new C(is,Os,0),new C(-Os,0,is),new C(Os,0,is),new C(0,is,-Os),new C(0,is,Os),new C(-1,1,-1),new C(1,1,-1),new C(-1,1,1),new C(1,1,1)],Xo=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){oc=this._renderer.getRenderTarget(),ac=this._renderer.getActiveCubeFace(),cc=this._renderer.getActiveMipmapLevel(),lc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=du(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=fu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(oc,ac,cc),this._renderer.xr.enabled=lc,t.scissorTest=!1,Mo(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Xs||t.mapping===Ys?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),oc=this._renderer.getRenderTarget(),ac=this._renderer.getActiveCubeFace(),cc=this._renderer.getActiveMipmapLevel(),lc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:ke,minFilter:ke,generateMipmaps:!1,type:Br,format:hn,colorSpace:Vi,depthBuffer:!1},s=uu(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=uu(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Pg(r)),this._blurMaterial=Ig(r,t,e)}return s}_compileMaterial(t){let e=new Ie(this._lodPlanes[0],t);this._renderer.compile(e,rc)}_sceneToCubeUV(t,e,n,s){let a=new en(90,1,e,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],l=this._renderer,u=l.autoClear,f=l.toneMapping;l.getClearColor(lu),l.toneMapping=ei,l.autoClear=!1;let p=new Vo({name:"PMREM.Background",side:pn,depthWrite:!1,depthTest:!1}),v=new Ie(new ls,p),x=!1,g=t.background;g?g.isColor&&(p.color.copy(g),t.background=null,x=!0):(p.color.copy(lu),x=!0);for(let d=0;d<6;d++){let S=d%3;S===0?(a.up.set(0,c[d],0),a.lookAt(h[d],0,0)):S===1?(a.up.set(0,0,c[d]),a.lookAt(0,h[d],0)):(a.up.set(0,c[d],0),a.lookAt(0,0,h[d]));let T=this._cubeSize;Mo(s,S*T,d>2?T:0,T,T),l.setRenderTarget(s),x&&l.render(v,a),l.render(t,a)}v.geometry.dispose(),v.material.dispose(),l.toneMapping=f,l.autoClear=u,t.background=g}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===Xs||t.mapping===Ys;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=du()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=fu());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Ie(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let c=this._cubeSize;Mo(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(o,rc)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=hu[(s-r-1)%hu.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){let c=this._renderer,h=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let l=3,u=new Ie(this._lodPlanes[s],h),f=h.uniforms,p=this._sizeLods[n]-1,v=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*os-1),x=r/v,g=isFinite(r)?1+Math.floor(l*x):os;g>os&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${os}`);let d=[],S=0;for(let E=0;E<os;++E){let L=E/x,w=Math.exp(-L*L/2);d.push(w),E===0?S+=w:E<g&&(S+=2*w)}for(let E=0;E<d.length;E++)d[E]=d[E]/S;f.envMap.value=t.texture,f.samples.value=g,f.weights.value=d,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:T}=this;f.dTheta.value=v,f.mipInt.value=T-n;let _=this._sizeLods[s],D=3*_*(s>T-ks?s-T+ks:0),R=4*(this._cubeSize-_);Mo(e,D,R,3*_,2*_),c.setRenderTarget(e),c.render(u,rc)}};function Pg(i){let t=[],e=[],n=[],s=i,r=i-ks+1+cu.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let c=1/a;o>i-ks?c=cu[o-i+ks-1]:o===0&&(c=0),n.push(c);let h=1/(a-2),l=-h,u=1+h,f=[l,l,u,l,u,u,l,l,u,u,l,u],p=6,v=6,x=3,g=2,d=1,S=new Float32Array(x*v*p),T=new Float32Array(g*v*p),_=new Float32Array(d*v*p);for(let R=0;R<p;R++){let E=R%3*2/3-1,L=R>2?0:-1,w=[E,L,0,E+2/3,L,0,E+2/3,L+1,0,E,L,0,E+2/3,L+1,0,E,L+1,0];S.set(w,x*v*R),T.set(f,g*v*R);let M=[R,R,R,R,R,R];_.set(M,d*v*R)}let D=new ye;D.setAttribute("position",new Ce(S,x)),D.setAttribute("uv",new Ce(T,g)),D.setAttribute("faceIndex",new Ce(_,d)),t.push(D),s>ks&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function uu(i,t,e){let n=new Mn(i,t,e);return n.texture.mapping=sa,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Mo(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function Ig(i,t,e){let n=new Float32Array(os),s=new C(0,1,0);return new qn({name:"SphericalGaussianBlur",defines:{n:os,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Wl(),fragmentShader:`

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
		`,blending:Ni,depthTest:!1,depthWrite:!1})}function fu(){return new qn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Wl(),fragmentShader:`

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
		`,blending:Ni,depthTest:!1,depthWrite:!1})}function du(){return new qn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Wl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ni,depthTest:!1,depthWrite:!1})}function Wl(){return`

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
	`}function Lg(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let c=a.mapping,h=c===Mc||c===bc,l=c===Xs||c===Ys;if(h||l){let u=t.get(a),f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return e===null&&(e=new Xo(i)),u=h?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{let p=a.image;return h&&p&&p.height>0||l&&p&&s(p)?(e===null&&(e=new Xo(i)),u=h?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let c=0,h=6;for(let l=0;l<h;l++)a[l]!==void 0&&c++;return c===h}function r(a){let c=a.target;c.removeEventListener("dispose",r);let h=t.get(c);h!==void 0&&(t.delete(c),h.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function Dg(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&wr("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Ug(i,t,e,n){let s={},r=new WeakMap;function o(u){let f=u.target;f.index!==null&&t.remove(f.index);for(let v in f.attributes)t.remove(f.attributes[v]);for(let v in f.morphAttributes){let x=f.morphAttributes[v];for(let g=0,d=x.length;g<d;g++)t.remove(x[g])}f.removeEventListener("dispose",o),delete s[f.id];let p=r.get(f);p&&(t.remove(p),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(u,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,e.memory.geometries++),f}function c(u){let f=u.attributes;for(let v in f)t.update(f[v],i.ARRAY_BUFFER);let p=u.morphAttributes;for(let v in p){let x=p[v];for(let g=0,d=x.length;g<d;g++)t.update(x[g],i.ARRAY_BUFFER)}}function h(u){let f=[],p=u.index,v=u.attributes.position,x=0;if(p!==null){let S=p.array;x=p.version;for(let T=0,_=S.length;T<_;T+=3){let D=S[T+0],R=S[T+1],E=S[T+2];f.push(D,R,R,E,E,D)}}else if(v!==void 0){let S=v.array;x=v.version;for(let T=0,_=S.length/3-1;T<_;T+=3){let D=T+0,R=T+1,E=T+2;f.push(D,R,R,E,E,D)}}else return;let g=new(Ju(f)?Ho:Go)(f,1);g.version=x;let d=r.get(u);d&&t.remove(d),r.set(u,g)}function l(u){let f=r.get(u);if(f){let p=u.index;p!==null&&f.version<p.version&&h(u)}else h(u);return r.get(u)}return{get:a,update:c,getWireframeAttribute:l}}function Ng(i,t,e){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function c(f,p){i.drawElements(n,p,r,f*o),e.update(p,n,1)}function h(f,p,v){v!==0&&(i.drawElementsInstanced(n,p,r,f*o,v),e.update(p,n,v))}function l(f,p,v){if(v===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,f,0,v);let g=0;for(let d=0;d<v;d++)g+=p[d];e.update(g,n,1)}function u(f,p,v,x){if(v===0)return;let g=t.get("WEBGL_multi_draw");if(g===null)for(let d=0;d<f.length;d++)h(f[d]/o,p[d],x[d]);else{g.multiDrawElementsInstancedWEBGL(n,p,0,r,f,0,x,0,v);let d=0;for(let S=0;S<v;S++)d+=p[S]*x[S];e.update(d,n,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=h,this.renderMultiDraw=l,this.renderMultiDrawInstances=u}function Fg(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function zg(i,t,e){let n=new WeakMap,s=new me;function r(o,a,c){let h=o.morphTargetInfluences,l=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=l!==void 0?l.length:0,f=n.get(a);if(f===void 0||f.count!==u){let w=function(){E.dispose(),n.delete(a),a.removeEventListener("dispose",w)};f!==void 0&&f.texture.dispose();let p=a.morphAttributes.position!==void 0,v=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],d=a.morphAttributes.normal||[],S=a.morphAttributes.color||[],T=0;p===!0&&(T=1),v===!0&&(T=2),x===!0&&(T=3);let _=a.attributes.position.count*T,D=1;_>t.maxTextureSize&&(D=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize);let R=new Float32Array(_*D*4*u),E=new Lr(R,_,D,u);E.type=ti,E.needsUpdate=!0;let L=T*4;for(let M=0;M<u;M++){let I=g[M],G=d[M],P=S[M],F=_*D*4*M;for(let J=0;J<I.count;J++){let V=J*L;p===!0&&(s.fromBufferAttribute(I,J),R[F+V+0]=s.x,R[F+V+1]=s.y,R[F+V+2]=s.z,R[F+V+3]=0),v===!0&&(s.fromBufferAttribute(G,J),R[F+V+4]=s.x,R[F+V+5]=s.y,R[F+V+6]=s.z,R[F+V+7]=0),x===!0&&(s.fromBufferAttribute(P,J),R[F+V+8]=s.x,R[F+V+9]=s.y,R[F+V+10]=s.z,R[F+V+11]=P.itemSize===4?s.w:1)}}f={count:u,texture:E,size:new Pt(_,D)},n.set(a,f),a.addEventListener("dispose",w)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let p=0;for(let x=0;x<h.length;x++)p+=h[x];let v=a.morphTargetsRelative?1:1-p;c.getUniforms().setValue(i,"morphTargetBaseInfluence",v),c.getUniforms().setValue(i,"morphTargetInfluences",h)}c.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function Og(i,t,e,n){let s=new WeakMap;function r(c){let h=n.render.frame,l=c.geometry,u=t.get(c,l);if(s.get(u)!==h&&(t.update(u),s.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;s.get(f)!==h&&(f.update(),s.set(f,h))}return u}function o(){s=new WeakMap}function a(c){let h=c.target;h.removeEventListener("dispose",a),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:r,dispose:o}}var Qs=class extends un{constructor(t,e,n,s,r,o,a,c,h,l=Gs){if(l!==Gs&&l!==$s)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&l===Gs&&(n=mi),n===void 0&&l===$s&&(n=Zs),super(null,s,r,o,a,c,l,n,h),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:nn,this.minFilter=c!==void 0?c:nn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},tf=new un,pu=new Qs(1,1),ef=new Lr,nf=new Dr,sf=new Wo,mu=[],gu=[],vu=new Float32Array(16),xu=new Float32Array(9),yu=new Float32Array(4);function er(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=mu[s];if(r===void 0&&(r=new Float32Array(s),mu[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function Ve(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Ge(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function aa(i,t){let e=gu[t];e===void 0&&(e=new Int32Array(t),gu[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Bg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function kg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ve(e,t))return;i.uniform2fv(this.addr,t),Ge(e,t)}}function Vg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ve(e,t))return;i.uniform3fv(this.addr,t),Ge(e,t)}}function Gg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ve(e,t))return;i.uniform4fv(this.addr,t),Ge(e,t)}}function Hg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ve(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Ge(e,t)}else{if(Ve(e,n))return;yu.set(n),i.uniformMatrix2fv(this.addr,!1,yu),Ge(e,n)}}function Wg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ve(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Ge(e,t)}else{if(Ve(e,n))return;xu.set(n),i.uniformMatrix3fv(this.addr,!1,xu),Ge(e,n)}}function qg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ve(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Ge(e,t)}else{if(Ve(e,n))return;vu.set(n),i.uniformMatrix4fv(this.addr,!1,vu),Ge(e,n)}}function Xg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Yg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ve(e,t))return;i.uniform2iv(this.addr,t),Ge(e,t)}}function Zg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ve(e,t))return;i.uniform3iv(this.addr,t),Ge(e,t)}}function $g(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ve(e,t))return;i.uniform4iv(this.addr,t),Ge(e,t)}}function Jg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Kg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ve(e,t))return;i.uniform2uiv(this.addr,t),Ge(e,t)}}function Qg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ve(e,t))return;i.uniform3uiv(this.addr,t),Ge(e,t)}}function jg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ve(e,t))return;i.uniform4uiv(this.addr,t),Ge(e,t)}}function t1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(pu.compareFunction=oa,r=pu):r=tf,e.setTexture2D(t||r,s)}function e1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||nf,s)}function n1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||sf,s)}function i1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||ef,s)}function s1(i){switch(i){case 5126:return Bg;case 35664:return kg;case 35665:return Vg;case 35666:return Gg;case 35674:return Hg;case 35675:return Wg;case 35676:return qg;case 5124:case 35670:return Xg;case 35667:case 35671:return Yg;case 35668:case 35672:return Zg;case 35669:case 35673:return $g;case 5125:return Jg;case 36294:return Kg;case 36295:return Qg;case 36296:return jg;case 35678:case 36198:case 36298:case 36306:case 35682:return t1;case 35679:case 36299:case 36307:return e1;case 35680:case 36300:case 36308:case 36293:return n1;case 36289:case 36303:case 36311:case 36292:return i1}}function r1(i,t){i.uniform1fv(this.addr,t)}function o1(i,t){let e=er(t,this.size,2);i.uniform2fv(this.addr,e)}function a1(i,t){let e=er(t,this.size,3);i.uniform3fv(this.addr,e)}function c1(i,t){let e=er(t,this.size,4);i.uniform4fv(this.addr,e)}function l1(i,t){let e=er(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function h1(i,t){let e=er(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function u1(i,t){let e=er(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function f1(i,t){i.uniform1iv(this.addr,t)}function d1(i,t){i.uniform2iv(this.addr,t)}function p1(i,t){i.uniform3iv(this.addr,t)}function m1(i,t){i.uniform4iv(this.addr,t)}function g1(i,t){i.uniform1uiv(this.addr,t)}function v1(i,t){i.uniform2uiv(this.addr,t)}function x1(i,t){i.uniform3uiv(this.addr,t)}function y1(i,t){i.uniform4uiv(this.addr,t)}function _1(i,t,e){let n=this.cache,s=t.length,r=aa(e,s);Ve(n,r)||(i.uniform1iv(this.addr,r),Ge(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||tf,r[o])}function M1(i,t,e){let n=this.cache,s=t.length,r=aa(e,s);Ve(n,r)||(i.uniform1iv(this.addr,r),Ge(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||nf,r[o])}function b1(i,t,e){let n=this.cache,s=t.length,r=aa(e,s);Ve(n,r)||(i.uniform1iv(this.addr,r),Ge(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||sf,r[o])}function S1(i,t,e){let n=this.cache,s=t.length,r=aa(e,s);Ve(n,r)||(i.uniform1iv(this.addr,r),Ge(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||ef,r[o])}function w1(i){switch(i){case 5126:return r1;case 35664:return o1;case 35665:return a1;case 35666:return c1;case 35674:return l1;case 35675:return h1;case 35676:return u1;case 5124:case 35670:return f1;case 35667:case 35671:return d1;case 35668:case 35672:return p1;case 35669:case 35673:return m1;case 5125:return g1;case 36294:return v1;case 36295:return x1;case 36296:return y1;case 35678:case 36198:case 36298:case 36306:case 35682:return _1;case 35679:case 36299:case 36307:return M1;case 35680:case 36300:case 36308:case 36293:return b1;case 36289:case 36303:case 36311:case 36292:return S1}}var il=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=s1(e.type)}},sl=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=w1(e.type)}},rl=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},hc=/(\w+)(\])?(\[|\.)?/g;function _u(i,t){i.seq.push(t),i.map[t.id]=t}function T1(i,t,e){let n=i.name,s=n.length;for(hc.lastIndex=0;;){let r=hc.exec(n),o=hc.lastIndex,a=r[1],c=r[2]==="]",h=r[3];if(c&&(a=a|0),h===void 0||h==="["&&o+2===s){_u(e,h===void 0?new il(a,i,t):new sl(a,i,t));break}else{let u=e.map[a];u===void 0&&(u=new rl(a),_u(e,u)),e=u}}}var Ws=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);T1(r,o,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function Mu(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var A1=37297,E1=0;function R1(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var bu=new Jt;function C1(i){ae._getMatrix(bu,ae.workingColorSpace,i);let t=`mat3( ${bu.elements.map(e=>e.toFixed(4))} )`;switch(ae.getTransfer(i)){case ra:return[t,"LinearTransferOETF"];case ve:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Su(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+R1(i.getShaderSource(t),o)}else return s}function P1(i,t){let e=C1(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function I1(i,t){let e;switch(t){case ep:e="Linear";break;case np:e="Reinhard";break;case ip:e="Cineon";break;case sp:e="ACESFilmic";break;case op:e="AgX";break;case ap:e="Neutral";break;case rp:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var bo=new C;function L1(){ae.getLuminanceCoefficients(bo);let i=bo.x.toFixed(4),t=bo.y.toFixed(4),e=bo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function D1(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Tr).join(`
`)}function U1(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function N1(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Tr(i){return i!==""}function wu(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Tu(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var F1=/^[ \t]*#include +<([\w\d./]+)>/gm;function ol(i){return i.replace(F1,O1)}var z1=new Map;function O1(i,t){let e=Kt[t];if(e===void 0){let n=z1.get(t);if(n!==void 0)e=Kt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return ol(e)}var B1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Au(i){return i.replace(B1,k1)}function k1(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Eu(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function V1(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Ou?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===zd?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===ui&&(t="SHADOWMAP_TYPE_VSM"),t}function G1(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Xs:case Ys:t="ENVMAP_TYPE_CUBE";break;case sa:t="ENVMAP_TYPE_CUBE_UV";break}return t}function H1(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Ys:t="ENVMAP_MODE_REFRACTION";break}return t}function W1(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Bu:t="ENVMAP_BLENDING_MULTIPLY";break;case jd:t="ENVMAP_BLENDING_MIX";break;case tp:t="ENVMAP_BLENDING_ADD";break}return t}function q1(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:n,maxMip:e}}function X1(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=V1(e),h=G1(e),l=H1(e),u=W1(e),f=q1(e),p=D1(e),v=U1(r),x=s.createProgram(),g,d,S=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v].filter(Tr).join(`
`),g.length>0&&(g+=`
`),d=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v].filter(Tr).join(`
`),d.length>0&&(d+=`
`)):(g=[Eu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Tr).join(`
`),d=[Eu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.envMap?"#define "+l:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ei?"#define TONE_MAPPING":"",e.toneMapping!==ei?Kt.tonemapping_pars_fragment:"",e.toneMapping!==ei?I1("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Kt.colorspace_pars_fragment,P1("linearToOutputTexel",e.outputColorSpace),L1(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Tr).join(`
`)),o=ol(o),o=wu(o,e),o=Tu(o,e),a=ol(a),a=wu(a,e),a=Tu(a,e),o=Au(o),a=Au(a),e.isRawShaderMaterial!==!0&&(S=`#version 300 es
`,g=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,d=["#define varying in",e.glslVersion===Uo?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Uo?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let T=S+g+o,_=S+d+a,D=Mu(s,s.VERTEX_SHADER,T),R=Mu(s,s.FRAGMENT_SHADER,_);s.attachShader(x,D),s.attachShader(x,R),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function E(I){if(i.debug.checkShaderErrors){let G=s.getProgramInfoLog(x).trim(),P=s.getShaderInfoLog(D).trim(),F=s.getShaderInfoLog(R).trim(),J=!0,V=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(J=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,D,R);else{let st=Su(s,D,"vertex"),W=Su(s,R,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+G+`
`+st+`
`+W)}else G!==""?console.warn("THREE.WebGLProgram: Program Info Log:",G):(P===""||F==="")&&(V=!1);V&&(I.diagnostics={runnable:J,programLog:G,vertexShader:{log:P,prefix:g},fragmentShader:{log:F,prefix:d}})}s.deleteShader(D),s.deleteShader(R),L=new Ws(s,x),w=N1(s,x)}let L;this.getUniforms=function(){return L===void 0&&E(this),L};let w;this.getAttributes=function(){return w===void 0&&E(this),w};let M=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=s.getProgramParameter(x,A1)),M},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=E1++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=D,this.fragmentShader=R,this}var Y1=0,al=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new cl(t),e.set(t,n)),n}},cl=class{constructor(t){this.id=Y1++,this.code=t,this.usedTimes=0}};function Z1(i,t,e,n,s,r,o){let a=new ko,c=new al,h=new Set,l=[],u=s.logarithmicDepthBuffer,f=s.vertexTextures,p=s.precision,v={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(w){return h.add(w),w===0?"uv":`uv${w}`}function g(w,M,I,G,P){let F=G.fog,J=P.geometry,V=w.isMeshStandardMaterial?G.environment:null,st=(w.isMeshStandardMaterial?e:t).get(w.envMap||V),W=st&&st.mapping===sa?st.image.height:null,rt=v[w.type];w.precision!==null&&(p=s.getMaxPrecision(w.precision),p!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",p,"instead."));let vt=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,Et=vt!==void 0?vt.length:0,Ft=0;J.morphAttributes.position!==void 0&&(Ft=1),J.morphAttributes.normal!==void 0&&(Ft=2),J.morphAttributes.color!==void 0&&(Ft=3);let ft,K,Y,ot;if(rt){let ce=Kn[rt];ft=ce.vertexShader,K=ce.fragmentShader}else ft=w.vertexShader,K=w.fragmentShader,c.update(w),Y=c.getVertexShaderID(w),ot=c.getFragmentShaderID(w);let lt=i.getRenderTarget(),Tt=i.state.buffers.depth.getReversed(),kt=P.isInstancedMesh===!0,Xt=P.isBatchedMesh===!0,se=!!w.map,zt=!!w.matcap,ue=!!st,O=!!w.aoMap,rn=!!w.lightMap,q=!!w.bumpMap,it=!!w.normalMap,et=!!w.displacementMap,at=!!w.emissiveMap,ht=!!w.metalnessMap,A=!!w.roughnessMap,y=w.anisotropy>0,B=w.clearcoat>0,$=w.dispersion>0,j=w.iridescence>0,Z=w.sheen>0,wt=w.transmission>0,dt=y&&!!w.anisotropyMap,xt=B&&!!w.clearcoatMap,Rt=B&&!!w.clearcoatNormalMap,nt=B&&!!w.clearcoatRoughnessMap,ut=j&&!!w.iridescenceMap,Ct=j&&!!w.iridescenceThicknessMap,At=Z&&!!w.sheenColorMap,pt=Z&&!!w.sheenRoughnessMap,Vt=!!w.specularMap,Ot=!!w.specularColorMap,Qt=!!w.specularIntensityMap,U=wt&&!!w.transmissionMap,mt=wt&&!!w.thicknessMap,X=!!w.gradientMap,tt=!!w.alphaMap,St=w.alphaTest>0,yt=!!w.alphaHash,Yt=!!w.extensions,we=ei;w.toneMapped&&(lt===null||lt.isXRRenderTarget===!0)&&(we=i.toneMapping);let De={shaderID:rt,shaderType:w.type,shaderName:w.name,vertexShader:ft,fragmentShader:K,defines:w.defines,customVertexShaderID:Y,customFragmentShaderID:ot,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:p,batching:Xt,batchingColor:Xt&&P._colorsTexture!==null,instancing:kt,instancingColor:kt&&P.instanceColor!==null,instancingMorph:kt&&P.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:lt===null?i.outputColorSpace:lt.isXRRenderTarget===!0?lt.texture.colorSpace:Vi,alphaToCoverage:!!w.alphaToCoverage,map:se,matcap:zt,envMap:ue,envMapMode:ue&&st.mapping,envMapCubeUVHeight:W,aoMap:O,lightMap:rn,bumpMap:q,normalMap:it,displacementMap:f&&et,emissiveMap:at,normalMapObjectSpace:it&&w.normalMapType===fp,normalMapTangentSpace:it&&w.normalMapType===up,metalnessMap:ht,roughnessMap:A,anisotropy:y,anisotropyMap:dt,clearcoat:B,clearcoatMap:xt,clearcoatNormalMap:Rt,clearcoatRoughnessMap:nt,dispersion:$,iridescence:j,iridescenceMap:ut,iridescenceThicknessMap:Ct,sheen:Z,sheenColorMap:At,sheenRoughnessMap:pt,specularMap:Vt,specularColorMap:Ot,specularIntensityMap:Qt,transmission:wt,transmissionMap:U,thicknessMap:mt,gradientMap:X,opaque:w.transparent===!1&&w.blending===Vs&&w.alphaToCoverage===!1,alphaMap:tt,alphaTest:St,alphaHash:yt,combine:w.combine,mapUv:se&&x(w.map.channel),aoMapUv:O&&x(w.aoMap.channel),lightMapUv:rn&&x(w.lightMap.channel),bumpMapUv:q&&x(w.bumpMap.channel),normalMapUv:it&&x(w.normalMap.channel),displacementMapUv:et&&x(w.displacementMap.channel),emissiveMapUv:at&&x(w.emissiveMap.channel),metalnessMapUv:ht&&x(w.metalnessMap.channel),roughnessMapUv:A&&x(w.roughnessMap.channel),anisotropyMapUv:dt&&x(w.anisotropyMap.channel),clearcoatMapUv:xt&&x(w.clearcoatMap.channel),clearcoatNormalMapUv:Rt&&x(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:nt&&x(w.clearcoatRoughnessMap.channel),iridescenceMapUv:ut&&x(w.iridescenceMap.channel),iridescenceThicknessMapUv:Ct&&x(w.iridescenceThicknessMap.channel),sheenColorMapUv:At&&x(w.sheenColorMap.channel),sheenRoughnessMapUv:pt&&x(w.sheenRoughnessMap.channel),specularMapUv:Vt&&x(w.specularMap.channel),specularColorMapUv:Ot&&x(w.specularColorMap.channel),specularIntensityMapUv:Qt&&x(w.specularIntensityMap.channel),transmissionMapUv:U&&x(w.transmissionMap.channel),thicknessMapUv:mt&&x(w.thicknessMap.channel),alphaMapUv:tt&&x(w.alphaMap.channel),vertexTangents:!!J.attributes.tangent&&(it||y),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!J.attributes.uv&&(se||tt),fog:!!F,useFog:w.fog===!0,fogExp2:!!F&&F.isFogExp2,flatShading:w.flatShading===!0,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:Tt,skinning:P.isSkinnedMesh===!0,morphTargets:J.morphAttributes.position!==void 0,morphNormals:J.morphAttributes.normal!==void 0,morphColors:J.morphAttributes.color!==void 0,morphTargetsCount:Et,morphTextureStride:Ft,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:w.dithering,shadowMapEnabled:i.shadowMap.enabled&&I.length>0,shadowMapType:i.shadowMap.type,toneMapping:we,decodeVideoTexture:se&&w.map.isVideoTexture===!0&&ae.getTransfer(w.map.colorSpace)===ve,decodeVideoTextureEmissive:at&&w.emissiveMap.isVideoTexture===!0&&ae.getTransfer(w.emissiveMap.colorSpace)===ve,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===Pn,flipSided:w.side===pn,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:Yt&&w.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Yt&&w.extensions.multiDraw===!0||Xt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return De.vertexUv1s=h.has(1),De.vertexUv2s=h.has(2),De.vertexUv3s=h.has(3),h.clear(),De}function d(w){let M=[];if(w.shaderID?M.push(w.shaderID):(M.push(w.customVertexShaderID),M.push(w.customFragmentShaderID)),w.defines!==void 0)for(let I in w.defines)M.push(I),M.push(w.defines[I]);return w.isRawShaderMaterial===!1&&(S(M,w),T(M,w),M.push(i.outputColorSpace)),M.push(w.customProgramCacheKey),M.join()}function S(w,M){w.push(M.precision),w.push(M.outputColorSpace),w.push(M.envMapMode),w.push(M.envMapCubeUVHeight),w.push(M.mapUv),w.push(M.alphaMapUv),w.push(M.lightMapUv),w.push(M.aoMapUv),w.push(M.bumpMapUv),w.push(M.normalMapUv),w.push(M.displacementMapUv),w.push(M.emissiveMapUv),w.push(M.metalnessMapUv),w.push(M.roughnessMapUv),w.push(M.anisotropyMapUv),w.push(M.clearcoatMapUv),w.push(M.clearcoatNormalMapUv),w.push(M.clearcoatRoughnessMapUv),w.push(M.iridescenceMapUv),w.push(M.iridescenceThicknessMapUv),w.push(M.sheenColorMapUv),w.push(M.sheenRoughnessMapUv),w.push(M.specularMapUv),w.push(M.specularColorMapUv),w.push(M.specularIntensityMapUv),w.push(M.transmissionMapUv),w.push(M.thicknessMapUv),w.push(M.combine),w.push(M.fogExp2),w.push(M.sizeAttenuation),w.push(M.morphTargetsCount),w.push(M.morphAttributeCount),w.push(M.numDirLights),w.push(M.numPointLights),w.push(M.numSpotLights),w.push(M.numSpotLightMaps),w.push(M.numHemiLights),w.push(M.numRectAreaLights),w.push(M.numDirLightShadows),w.push(M.numPointLightShadows),w.push(M.numSpotLightShadows),w.push(M.numSpotLightShadowsWithMaps),w.push(M.numLightProbes),w.push(M.shadowMapType),w.push(M.toneMapping),w.push(M.numClippingPlanes),w.push(M.numClipIntersection),w.push(M.depthPacking)}function T(w,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),w.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reverseDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),w.push(a.mask)}function _(w){let M=v[w.type],I;if(M){let G=Kn[M];I=Op.clone(G.uniforms)}else I=w.uniforms;return I}function D(w,M){let I;for(let G=0,P=l.length;G<P;G++){let F=l[G];if(F.cacheKey===M){I=F,++I.usedTimes;break}}return I===void 0&&(I=new X1(i,M,w,r),l.push(I)),I}function R(w){if(--w.usedTimes===0){let M=l.indexOf(w);l[M]=l[l.length-1],l.pop(),w.destroy()}}function E(w){c.remove(w)}function L(){c.dispose()}return{getParameters:g,getProgramCacheKey:d,getUniforms:_,acquireProgram:D,releaseProgram:R,releaseShaderCache:E,programs:l,dispose:L}}function $1(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function J1(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Ru(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Cu(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(u,f,p,v,x,g){let d=i[t];return d===void 0?(d={id:u.id,object:u,geometry:f,material:p,groupOrder:v,renderOrder:u.renderOrder,z:x,group:g},i[t]=d):(d.id=u.id,d.object=u,d.geometry=f,d.material=p,d.groupOrder=v,d.renderOrder=u.renderOrder,d.z=x,d.group=g),t++,d}function a(u,f,p,v,x,g){let d=o(u,f,p,v,x,g);p.transmission>0?n.push(d):p.transparent===!0?s.push(d):e.push(d)}function c(u,f,p,v,x,g){let d=o(u,f,p,v,x,g);p.transmission>0?n.unshift(d):p.transparent===!0?s.unshift(d):e.unshift(d)}function h(u,f){e.length>1&&e.sort(u||J1),n.length>1&&n.sort(f||Ru),s.length>1&&s.sort(f||Ru)}function l(){for(let u=t,f=i.length;u<f;u++){let p=i[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:l,sort:h}}function K1(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new Cu,i.set(n,[o])):s>=r.length?(o=new Cu,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function Q1(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new C,color:new de};break;case"SpotLight":e={position:new C,direction:new C,color:new de,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new C,color:new de,distance:0,decay:0};break;case"HemisphereLight":e={direction:new C,skyColor:new de,groundColor:new de};break;case"RectAreaLight":e={color:new de,position:new C,halfWidth:new C,halfHeight:new C};break}return i[t.id]=e,e}}}function j1(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var tv=0;function ev(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function nv(i){let t=new Q1,e=j1(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)n.probe.push(new C);let s=new C,r=new ee,o=new ee;function a(h){let l=0,u=0,f=0;for(let w=0;w<9;w++)n.probe[w].set(0,0,0);let p=0,v=0,x=0,g=0,d=0,S=0,T=0,_=0,D=0,R=0,E=0;h.sort(ev);for(let w=0,M=h.length;w<M;w++){let I=h[w],G=I.color,P=I.intensity,F=I.distance,J=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)l+=G.r*P,u+=G.g*P,f+=G.b*P;else if(I.isLightProbe){for(let V=0;V<9;V++)n.probe[V].addScaledVector(I.sh.coefficients[V],P);E++}else if(I.isDirectionalLight){let V=t.get(I);if(V.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let st=I.shadow,W=e.get(I);W.shadowIntensity=st.intensity,W.shadowBias=st.bias,W.shadowNormalBias=st.normalBias,W.shadowRadius=st.radius,W.shadowMapSize=st.mapSize,n.directionalShadow[p]=W,n.directionalShadowMap[p]=J,n.directionalShadowMatrix[p]=I.shadow.matrix,S++}n.directional[p]=V,p++}else if(I.isSpotLight){let V=t.get(I);V.position.setFromMatrixPosition(I.matrixWorld),V.color.copy(G).multiplyScalar(P),V.distance=F,V.coneCos=Math.cos(I.angle),V.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),V.decay=I.decay,n.spot[x]=V;let st=I.shadow;if(I.map&&(n.spotLightMap[D]=I.map,D++,st.updateMatrices(I),I.castShadow&&R++),n.spotLightMatrix[x]=st.matrix,I.castShadow){let W=e.get(I);W.shadowIntensity=st.intensity,W.shadowBias=st.bias,W.shadowNormalBias=st.normalBias,W.shadowRadius=st.radius,W.shadowMapSize=st.mapSize,n.spotShadow[x]=W,n.spotShadowMap[x]=J,_++}x++}else if(I.isRectAreaLight){let V=t.get(I);V.color.copy(G).multiplyScalar(P),V.halfWidth.set(I.width*.5,0,0),V.halfHeight.set(0,I.height*.5,0),n.rectArea[g]=V,g++}else if(I.isPointLight){let V=t.get(I);if(V.color.copy(I.color).multiplyScalar(I.intensity),V.distance=I.distance,V.decay=I.decay,I.castShadow){let st=I.shadow,W=e.get(I);W.shadowIntensity=st.intensity,W.shadowBias=st.bias,W.shadowNormalBias=st.normalBias,W.shadowRadius=st.radius,W.shadowMapSize=st.mapSize,W.shadowCameraNear=st.camera.near,W.shadowCameraFar=st.camera.far,n.pointShadow[v]=W,n.pointShadowMap[v]=J,n.pointShadowMatrix[v]=I.shadow.matrix,T++}n.point[v]=V,v++}else if(I.isHemisphereLight){let V=t.get(I);V.skyColor.copy(I.color).multiplyScalar(P),V.groundColor.copy(I.groundColor).multiplyScalar(P),n.hemi[d]=V,d++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Mt.LTC_FLOAT_1,n.rectAreaLTC2=Mt.LTC_FLOAT_2):(n.rectAreaLTC1=Mt.LTC_HALF_1,n.rectAreaLTC2=Mt.LTC_HALF_2)),n.ambient[0]=l,n.ambient[1]=u,n.ambient[2]=f;let L=n.hash;(L.directionalLength!==p||L.pointLength!==v||L.spotLength!==x||L.rectAreaLength!==g||L.hemiLength!==d||L.numDirectionalShadows!==S||L.numPointShadows!==T||L.numSpotShadows!==_||L.numSpotMaps!==D||L.numLightProbes!==E)&&(n.directional.length=p,n.spot.length=x,n.rectArea.length=g,n.point.length=v,n.hemi.length=d,n.directionalShadow.length=S,n.directionalShadowMap.length=S,n.pointShadow.length=T,n.pointShadowMap.length=T,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=S,n.pointShadowMatrix.length=T,n.spotLightMatrix.length=_+D-R,n.spotLightMap.length=D,n.numSpotLightShadowsWithMaps=R,n.numLightProbes=E,L.directionalLength=p,L.pointLength=v,L.spotLength=x,L.rectAreaLength=g,L.hemiLength=d,L.numDirectionalShadows=S,L.numPointShadows=T,L.numSpotShadows=_,L.numSpotMaps=D,L.numLightProbes=E,n.version=tv++)}function c(h,l){let u=0,f=0,p=0,v=0,x=0,g=l.matrixWorldInverse;for(let d=0,S=h.length;d<S;d++){let T=h[d];if(T.isDirectionalLight){let _=n.directional[u];_.direction.setFromMatrixPosition(T.matrixWorld),s.setFromMatrixPosition(T.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(g),u++}else if(T.isSpotLight){let _=n.spot[p];_.position.setFromMatrixPosition(T.matrixWorld),_.position.applyMatrix4(g),_.direction.setFromMatrixPosition(T.matrixWorld),s.setFromMatrixPosition(T.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(g),p++}else if(T.isRectAreaLight){let _=n.rectArea[v];_.position.setFromMatrixPosition(T.matrixWorld),_.position.applyMatrix4(g),o.identity(),r.copy(T.matrixWorld),r.premultiply(g),o.extractRotation(r),_.halfWidth.set(T.width*.5,0,0),_.halfHeight.set(0,T.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),v++}else if(T.isPointLight){let _=n.point[f];_.position.setFromMatrixPosition(T.matrixWorld),_.position.applyMatrix4(g),f++}else if(T.isHemisphereLight){let _=n.hemi[x];_.direction.setFromMatrixPosition(T.matrixWorld),_.direction.transformDirection(g),x++}}}return{setup:a,setupView:c,state:n}}function Pu(i){let t=new nv(i),e=[],n=[];function s(l){h.camera=l,e.length=0,n.length=0}function r(l){e.push(l)}function o(l){n.push(l)}function a(){t.setup(e)}function c(l){t.setupView(e,l)}let h={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:h,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function iv(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new Pu(i),t.set(s,[a])):r>=o.length?(a=new Pu(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var ll=class extends cs{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=lp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},hl=class extends cs{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},sv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,rv=`uniform sampler2D shadow_pass;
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
}`;function ov(i,t,e){let n=new qo,s=new Pt,r=new Pt,o=new me,a=new ll({depthPacking:hp}),c=new hl,h={},l=e.maxTextureSize,u={[zi]:pn,[pn]:zi,[Pn]:Pn},f=new qn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Pt},radius:{value:4}},vertexShader:sv,fragmentShader:rv}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let v=new ye;v.setAttribute("position",new Ce(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Ie(v,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ou;let d=this.type;this.render=function(R,E,L){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||R.length===0)return;let w=i.getRenderTarget(),M=i.getActiveCubeFace(),I=i.getActiveMipmapLevel(),G=i.state;G.setBlending(Ni),G.buffers.color.setClear(1,1,1,1),G.buffers.depth.setTest(!0),G.setScissorTest(!1);let P=d!==ui&&this.type===ui,F=d===ui&&this.type!==ui;for(let J=0,V=R.length;J<V;J++){let st=R[J],W=st.shadow;if(W===void 0){console.warn("THREE.WebGLShadowMap:",st,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;s.copy(W.mapSize);let rt=W.getFrameExtents();if(s.multiply(rt),r.copy(W.mapSize),(s.x>l||s.y>l)&&(s.x>l&&(r.x=Math.floor(l/rt.x),s.x=r.x*rt.x,W.mapSize.x=r.x),s.y>l&&(r.y=Math.floor(l/rt.y),s.y=r.y*rt.y,W.mapSize.y=r.y)),W.map===null||P===!0||F===!0){let Et=this.type!==ui?{minFilter:nn,magFilter:nn}:{};W.map!==null&&W.map.dispose(),W.map=new Mn(s.x,s.y,Et),W.map.texture.name=st.name+".shadowMap",W.camera.updateProjectionMatrix()}i.setRenderTarget(W.map),i.clear();let vt=W.getViewportCount();for(let Et=0;Et<vt;Et++){let Ft=W.getViewport(Et);o.set(r.x*Ft.x,r.y*Ft.y,r.x*Ft.z,r.y*Ft.w),G.viewport(o),W.updateMatrices(st,Et),n=W.getFrustum(),_(E,L,W.camera,st,this.type)}W.isPointLightShadow!==!0&&this.type===ui&&S(W,L),W.needsUpdate=!1}d=this.type,g.needsUpdate=!1,i.setRenderTarget(w,M,I)};function S(R,E){let L=t.update(x);f.defines.VSM_SAMPLES!==R.blurSamples&&(f.defines.VSM_SAMPLES=R.blurSamples,p.defines.VSM_SAMPLES=R.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),R.mapPass===null&&(R.mapPass=new Mn(s.x,s.y)),f.uniforms.shadow_pass.value=R.map.texture,f.uniforms.resolution.value=R.mapSize,f.uniforms.radius.value=R.radius,i.setRenderTarget(R.mapPass),i.clear(),i.renderBufferDirect(E,null,L,f,x,null),p.uniforms.shadow_pass.value=R.mapPass.texture,p.uniforms.resolution.value=R.mapSize,p.uniforms.radius.value=R.radius,i.setRenderTarget(R.map),i.clear(),i.renderBufferDirect(E,null,L,p,x,null)}function T(R,E,L,w){let M=null,I=L.isPointLight===!0?R.customDistanceMaterial:R.customDepthMaterial;if(I!==void 0)M=I;else if(M=L.isPointLight===!0?c:a,i.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0){let G=M.uuid,P=E.uuid,F=h[G];F===void 0&&(F={},h[G]=F);let J=F[P];J===void 0&&(J=M.clone(),F[P]=J,E.addEventListener("dispose",D)),M=J}if(M.visible=E.visible,M.wireframe=E.wireframe,w===ui?M.side=E.shadowSide!==null?E.shadowSide:E.side:M.side=E.shadowSide!==null?E.shadowSide:u[E.side],M.alphaMap=E.alphaMap,M.alphaTest=E.alphaTest,M.map=E.map,M.clipShadows=E.clipShadows,M.clippingPlanes=E.clippingPlanes,M.clipIntersection=E.clipIntersection,M.displacementMap=E.displacementMap,M.displacementScale=E.displacementScale,M.displacementBias=E.displacementBias,M.wireframeLinewidth=E.wireframeLinewidth,M.linewidth=E.linewidth,L.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let G=i.properties.get(M);G.light=L}return M}function _(R,E,L,w,M){if(R.visible===!1)return;if(R.layers.test(E.layers)&&(R.isMesh||R.isLine||R.isPoints)&&(R.castShadow||R.receiveShadow&&M===ui)&&(!R.frustumCulled||n.intersectsObject(R))){R.modelViewMatrix.multiplyMatrices(L.matrixWorldInverse,R.matrixWorld);let P=t.update(R),F=R.material;if(Array.isArray(F)){let J=P.groups;for(let V=0,st=J.length;V<st;V++){let W=J[V],rt=F[W.materialIndex];if(rt&&rt.visible){let vt=T(R,rt,w,M);R.onBeforeShadow(i,R,E,L,P,vt,W),i.renderBufferDirect(L,null,P,vt,R,W),R.onAfterShadow(i,R,E,L,P,vt,W)}}}else if(F.visible){let J=T(R,F,w,M);R.onBeforeShadow(i,R,E,L,P,J,null),i.renderBufferDirect(L,null,P,J,R,null),R.onAfterShadow(i,R,E,L,P,J,null)}}let G=R.children;for(let P=0,F=G.length;P<F;P++)_(G[P],E,L,w,M)}function D(R){R.target.removeEventListener("dispose",D);for(let L in h){let w=h[L],M=R.target.uuid;M in w&&(w[M].dispose(),delete w[M])}}}var av={[pc]:mc,[gc]:yc,[vc]:_c,[qs]:xc,[mc]:pc,[yc]:gc,[_c]:vc,[xc]:qs};function cv(i,t){function e(){let U=!1,mt=new me,X=null,tt=new me(0,0,0,0);return{setMask:function(St){X!==St&&!U&&(i.colorMask(St,St,St,St),X=St)},setLocked:function(St){U=St},setClear:function(St,yt,Yt,we,De){De===!0&&(St*=we,yt*=we,Yt*=we),mt.set(St,yt,Yt,we),tt.equals(mt)===!1&&(i.clearColor(St,yt,Yt,we),tt.copy(mt))},reset:function(){U=!1,X=null,tt.set(-1,0,0,0)}}}function n(){let U=!1,mt=!1,X=null,tt=null,St=null;return{setReversed:function(yt){if(mt!==yt){let Yt=t.get("EXT_clip_control");mt?Yt.clipControlEXT(Yt.LOWER_LEFT_EXT,Yt.ZERO_TO_ONE_EXT):Yt.clipControlEXT(Yt.LOWER_LEFT_EXT,Yt.NEGATIVE_ONE_TO_ONE_EXT);let we=St;St=null,this.setClear(we)}mt=yt},getReversed:function(){return mt},setTest:function(yt){yt?lt(i.DEPTH_TEST):Tt(i.DEPTH_TEST)},setMask:function(yt){X!==yt&&!U&&(i.depthMask(yt),X=yt)},setFunc:function(yt){if(mt&&(yt=av[yt]),tt!==yt){switch(yt){case pc:i.depthFunc(i.NEVER);break;case mc:i.depthFunc(i.ALWAYS);break;case gc:i.depthFunc(i.LESS);break;case qs:i.depthFunc(i.LEQUAL);break;case vc:i.depthFunc(i.EQUAL);break;case xc:i.depthFunc(i.GEQUAL);break;case yc:i.depthFunc(i.GREATER);break;case _c:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}tt=yt}},setLocked:function(yt){U=yt},setClear:function(yt){St!==yt&&(mt&&(yt=1-yt),i.clearDepth(yt),St=yt)},reset:function(){U=!1,X=null,tt=null,St=null,mt=!1}}}function s(){let U=!1,mt=null,X=null,tt=null,St=null,yt=null,Yt=null,we=null,De=null;return{setTest:function(ce){U||(ce?lt(i.STENCIL_TEST):Tt(i.STENCIL_TEST))},setMask:function(ce){mt!==ce&&!U&&(i.stencilMask(ce),mt=ce)},setFunc:function(ce,gn,Te){(X!==ce||tt!==gn||St!==Te)&&(i.stencilFunc(ce,gn,Te),X=ce,tt=gn,St=Te)},setOp:function(ce,gn,Te){(yt!==ce||Yt!==gn||we!==Te)&&(i.stencilOp(ce,gn,Te),yt=ce,Yt=gn,we=Te)},setLocked:function(ce){U=ce},setClear:function(ce){De!==ce&&(i.clearStencil(ce),De=ce)},reset:function(){U=!1,mt=null,X=null,tt=null,St=null,yt=null,Yt=null,we=null,De=null}}}let r=new e,o=new n,a=new s,c=new WeakMap,h=new WeakMap,l={},u={},f=new WeakMap,p=[],v=null,x=!1,g=null,d=null,S=null,T=null,_=null,D=null,R=null,E=new de(0,0,0),L=0,w=!1,M=null,I=null,G=null,P=null,F=null,J=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),V=!1,st=0,W=i.getParameter(i.VERSION);W.indexOf("WebGL")!==-1?(st=parseFloat(/^WebGL (\d)/.exec(W)[1]),V=st>=1):W.indexOf("OpenGL ES")!==-1&&(st=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),V=st>=2);let rt=null,vt={},Et=i.getParameter(i.SCISSOR_BOX),Ft=i.getParameter(i.VIEWPORT),ft=new me().fromArray(Et),K=new me().fromArray(Ft);function Y(U,mt,X,tt){let St=new Uint8Array(4),yt=i.createTexture();i.bindTexture(U,yt),i.texParameteri(U,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(U,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Yt=0;Yt<X;Yt++)U===i.TEXTURE_3D||U===i.TEXTURE_2D_ARRAY?i.texImage3D(mt,0,i.RGBA,1,1,tt,0,i.RGBA,i.UNSIGNED_BYTE,St):i.texImage2D(mt+Yt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,St);return yt}let ot={};ot[i.TEXTURE_2D]=Y(i.TEXTURE_2D,i.TEXTURE_2D,1),ot[i.TEXTURE_CUBE_MAP]=Y(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ot[i.TEXTURE_2D_ARRAY]=Y(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ot[i.TEXTURE_3D]=Y(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),lt(i.DEPTH_TEST),o.setFunc(qs),q(!1),it(Uh),lt(i.CULL_FACE),O(Ni);function lt(U){l[U]!==!0&&(i.enable(U),l[U]=!0)}function Tt(U){l[U]!==!1&&(i.disable(U),l[U]=!1)}function kt(U,mt){return u[U]!==mt?(i.bindFramebuffer(U,mt),u[U]=mt,U===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=mt),U===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=mt),!0):!1}function Xt(U,mt){let X=p,tt=!1;if(U){X=f.get(mt),X===void 0&&(X=[],f.set(mt,X));let St=U.textures;if(X.length!==St.length||X[0]!==i.COLOR_ATTACHMENT0){for(let yt=0,Yt=St.length;yt<Yt;yt++)X[yt]=i.COLOR_ATTACHMENT0+yt;X.length=St.length,tt=!0}}else X[0]!==i.BACK&&(X[0]=i.BACK,tt=!0);tt&&i.drawBuffers(X)}function se(U){return v!==U?(i.useProgram(U),v=U,!0):!1}let zt={[ss]:i.FUNC_ADD,[Od]:i.FUNC_SUBTRACT,[Bd]:i.FUNC_REVERSE_SUBTRACT};zt[kd]=i.MIN,zt[Vd]=i.MAX;let ue={[Nl]:i.ZERO,[Fl]:i.ONE,[Gd]:i.SRC_COLOR,[Cr]:i.SRC_ALPHA,[Zd]:i.SRC_ALPHA_SATURATE,[Xd]:i.DST_COLOR,[Wd]:i.DST_ALPHA,[Hd]:i.ONE_MINUS_SRC_COLOR,[Pr]:i.ONE_MINUS_SRC_ALPHA,[Yd]:i.ONE_MINUS_DST_COLOR,[qd]:i.ONE_MINUS_DST_ALPHA,[$d]:i.CONSTANT_COLOR,[Jd]:i.ONE_MINUS_CONSTANT_COLOR,[Kd]:i.CONSTANT_ALPHA,[Qd]:i.ONE_MINUS_CONSTANT_ALPHA};function O(U,mt,X,tt,St,yt,Yt,we,De,ce){if(U===Ni){x===!0&&(Tt(i.BLEND),x=!1);return}if(x===!1&&(lt(i.BLEND),x=!0),U!==Ul){if(U!==g||ce!==w){if((d!==ss||_!==ss)&&(i.blendEquation(i.FUNC_ADD),d=ss,_=ss),ce)switch(U){case Vs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Nh:i.blendFunc(i.ONE,i.ONE);break;case Fh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case zh:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}else switch(U){case Vs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Nh:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Fh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case zh:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}S=null,T=null,D=null,R=null,E.set(0,0,0),L=0,g=U,w=ce}return}St=St||mt,yt=yt||X,Yt=Yt||tt,(mt!==d||St!==_)&&(i.blendEquationSeparate(zt[mt],zt[St]),d=mt,_=St),(X!==S||tt!==T||yt!==D||Yt!==R)&&(i.blendFuncSeparate(ue[X],ue[tt],ue[yt],ue[Yt]),S=X,T=tt,D=yt,R=Yt),(we.equals(E)===!1||De!==L)&&(i.blendColor(we.r,we.g,we.b,De),E.copy(we),L=De),g=U,w=!1}function rn(U,mt){U.side===Pn?Tt(i.CULL_FACE):lt(i.CULL_FACE);let X=U.side===pn;mt&&(X=!X),q(X),U.blending===Vs&&U.transparent===!1?O(Ni):O(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),o.setFunc(U.depthFunc),o.setTest(U.depthTest),o.setMask(U.depthWrite),r.setMask(U.colorWrite);let tt=U.stencilWrite;a.setTest(tt),tt&&(a.setMask(U.stencilWriteMask),a.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),a.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),at(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?lt(i.SAMPLE_ALPHA_TO_COVERAGE):Tt(i.SAMPLE_ALPHA_TO_COVERAGE)}function q(U){M!==U&&(U?i.frontFace(i.CW):i.frontFace(i.CCW),M=U)}function it(U){U!==Nd?(lt(i.CULL_FACE),U!==I&&(U===Uh?i.cullFace(i.BACK):U===Fd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Tt(i.CULL_FACE),I=U}function et(U){U!==G&&(V&&i.lineWidth(U),G=U)}function at(U,mt,X){U?(lt(i.POLYGON_OFFSET_FILL),(P!==mt||F!==X)&&(i.polygonOffset(mt,X),P=mt,F=X)):Tt(i.POLYGON_OFFSET_FILL)}function ht(U){U?lt(i.SCISSOR_TEST):Tt(i.SCISSOR_TEST)}function A(U){U===void 0&&(U=i.TEXTURE0+J-1),rt!==U&&(i.activeTexture(U),rt=U)}function y(U,mt,X){X===void 0&&(rt===null?X=i.TEXTURE0+J-1:X=rt);let tt=vt[X];tt===void 0&&(tt={type:void 0,texture:void 0},vt[X]=tt),(tt.type!==U||tt.texture!==mt)&&(rt!==X&&(i.activeTexture(X),rt=X),i.bindTexture(U,mt||ot[U]),tt.type=U,tt.texture=mt)}function B(){let U=vt[rt];U!==void 0&&U.type!==void 0&&(i.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function $(){try{i.compressedTexImage2D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function j(){try{i.compressedTexImage3D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Z(){try{i.texSubImage2D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function wt(){try{i.texSubImage3D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function dt(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function xt(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Rt(){try{i.texStorage2D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function nt(){try{i.texStorage3D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ut(){try{i.texImage2D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Ct(){try{i.texImage3D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function At(U){ft.equals(U)===!1&&(i.scissor(U.x,U.y,U.z,U.w),ft.copy(U))}function pt(U){K.equals(U)===!1&&(i.viewport(U.x,U.y,U.z,U.w),K.copy(U))}function Vt(U,mt){let X=h.get(mt);X===void 0&&(X=new WeakMap,h.set(mt,X));let tt=X.get(U);tt===void 0&&(tt=i.getUniformBlockIndex(mt,U.name),X.set(U,tt))}function Ot(U,mt){let tt=h.get(mt).get(U);c.get(mt)!==tt&&(i.uniformBlockBinding(mt,tt,U.__bindingPointIndex),c.set(mt,tt))}function Qt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),l={},rt=null,vt={},u={},f=new WeakMap,p=[],v=null,x=!1,g=null,d=null,S=null,T=null,_=null,D=null,R=null,E=new de(0,0,0),L=0,w=!1,M=null,I=null,G=null,P=null,F=null,ft.set(0,0,i.canvas.width,i.canvas.height),K.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:lt,disable:Tt,bindFramebuffer:kt,drawBuffers:Xt,useProgram:se,setBlending:O,setMaterial:rn,setFlipSided:q,setCullFace:it,setLineWidth:et,setPolygonOffset:at,setScissorTest:ht,activeTexture:A,bindTexture:y,unbindTexture:B,compressedTexImage2D:$,compressedTexImage3D:j,texImage2D:ut,texImage3D:Ct,updateUBOMapping:Vt,uniformBlockBinding:Ot,texStorage2D:Rt,texStorage3D:nt,texSubImage2D:Z,texSubImage3D:wt,compressedTexSubImage2D:dt,compressedTexSubImage3D:xt,scissor:At,viewport:pt,reset:Qt}}function Iu(i,t,e,n){let s=lv(n);switch(e){case Wu:return i*t;case Xu:return i*t;case Yu:return i*t*2;case kl:return i*t/s.components*s.byteLength;case Vl:return i*t/s.components*s.byteLength;case Zu:return i*t*2/s.components*s.byteLength;case Gl:return i*t*2/s.components*s.byteLength;case qu:return i*t*3/s.components*s.byteLength;case hn:return i*t*4/s.components*s.byteLength;case Hl:return i*t*4/s.components*s.byteLength;case Ro:case Co:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Po:case Io:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Tc:case Ec:return Math.max(i,16)*Math.max(t,8)/4;case wc:case Ac:return Math.max(i,8)*Math.max(t,8)/2;case Rc:case Cc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Pc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ic:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Lc:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Dc:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Uc:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Nc:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Fc:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case zc:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Oc:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Bc:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case kc:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Vc:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Gc:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Hc:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Wc:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Lo:case qc:case Xc:return Math.ceil(i/4)*Math.ceil(t/4)*16;case $u:case Yc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Zc:case $c:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function lv(i){switch(i){case _n:case Vu:return{byteLength:1,components:1};case Ir:case Gu:case Br:return{byteLength:2,components:1};case Ol:case Bl:return{byteLength:2,components:4};case mi:case zl:case ti:return{byteLength:4,components:1};case Hu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function hv(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new Pt,l=new WeakMap,u,f=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function v(A,y){return p?new OffscreenCanvas(A,y):Fo("canvas")}function x(A,y,B){let $=1,j=ht(A);if((j.width>B||j.height>B)&&($=B/Math.max(j.width,j.height)),$<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){let Z=Math.floor($*j.width),wt=Math.floor($*j.height);u===void 0&&(u=v(Z,wt));let dt=y?v(Z,wt):u;return dt.width=Z,dt.height=wt,dt.getContext("2d").drawImage(A,0,0,Z,wt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+j.width+"x"+j.height+") to ("+Z+"x"+wt+")."),dt}else return"data"in A&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+j.width+"x"+j.height+")."),A;return A}function g(A){return A.generateMipmaps}function d(A){i.generateMipmap(A)}function S(A){return A.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?i.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function T(A,y,B,$,j=!1){if(A!==null){if(i[A]!==void 0)return i[A];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let Z=y;if(y===i.RED&&(B===i.FLOAT&&(Z=i.R32F),B===i.HALF_FLOAT&&(Z=i.R16F),B===i.UNSIGNED_BYTE&&(Z=i.R8)),y===i.RED_INTEGER&&(B===i.UNSIGNED_BYTE&&(Z=i.R8UI),B===i.UNSIGNED_SHORT&&(Z=i.R16UI),B===i.UNSIGNED_INT&&(Z=i.R32UI),B===i.BYTE&&(Z=i.R8I),B===i.SHORT&&(Z=i.R16I),B===i.INT&&(Z=i.R32I)),y===i.RG&&(B===i.FLOAT&&(Z=i.RG32F),B===i.HALF_FLOAT&&(Z=i.RG16F),B===i.UNSIGNED_BYTE&&(Z=i.RG8)),y===i.RG_INTEGER&&(B===i.UNSIGNED_BYTE&&(Z=i.RG8UI),B===i.UNSIGNED_SHORT&&(Z=i.RG16UI),B===i.UNSIGNED_INT&&(Z=i.RG32UI),B===i.BYTE&&(Z=i.RG8I),B===i.SHORT&&(Z=i.RG16I),B===i.INT&&(Z=i.RG32I)),y===i.RGB_INTEGER&&(B===i.UNSIGNED_BYTE&&(Z=i.RGB8UI),B===i.UNSIGNED_SHORT&&(Z=i.RGB16UI),B===i.UNSIGNED_INT&&(Z=i.RGB32UI),B===i.BYTE&&(Z=i.RGB8I),B===i.SHORT&&(Z=i.RGB16I),B===i.INT&&(Z=i.RGB32I)),y===i.RGBA_INTEGER&&(B===i.UNSIGNED_BYTE&&(Z=i.RGBA8UI),B===i.UNSIGNED_SHORT&&(Z=i.RGBA16UI),B===i.UNSIGNED_INT&&(Z=i.RGBA32UI),B===i.BYTE&&(Z=i.RGBA8I),B===i.SHORT&&(Z=i.RGBA16I),B===i.INT&&(Z=i.RGBA32I)),y===i.RGB&&B===i.UNSIGNED_INT_5_9_9_9_REV&&(Z=i.RGB9_E5),y===i.RGBA){let wt=j?ra:ae.getTransfer($);B===i.FLOAT&&(Z=i.RGBA32F),B===i.HALF_FLOAT&&(Z=i.RGBA16F),B===i.UNSIGNED_BYTE&&(Z=wt===ve?i.SRGB8_ALPHA8:i.RGBA8),B===i.UNSIGNED_SHORT_4_4_4_4&&(Z=i.RGBA4),B===i.UNSIGNED_SHORT_5_5_5_1&&(Z=i.RGB5_A1)}return(Z===i.R16F||Z===i.R32F||Z===i.RG16F||Z===i.RG32F||Z===i.RGBA16F||Z===i.RGBA32F)&&t.get("EXT_color_buffer_float"),Z}function _(A,y){let B;return A?y===null||y===mi||y===Zs?B=i.DEPTH24_STENCIL8:y===ti?B=i.DEPTH32F_STENCIL8:y===Ir&&(B=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===mi||y===Zs?B=i.DEPTH_COMPONENT24:y===ti?B=i.DEPTH_COMPONENT32F:y===Ir&&(B=i.DEPTH_COMPONENT16),B}function D(A,y){return g(A)===!0||A.isFramebufferTexture&&A.minFilter!==nn&&A.minFilter!==ke?Math.log2(Math.max(y.width,y.height))+1:A.mipmaps!==void 0&&A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?y.mipmaps.length:1}function R(A){let y=A.target;y.removeEventListener("dispose",R),L(y),y.isVideoTexture&&l.delete(y)}function E(A){let y=A.target;y.removeEventListener("dispose",E),M(y)}function L(A){let y=n.get(A);if(y.__webglInit===void 0)return;let B=A.source,$=f.get(B);if($){let j=$[y.__cacheKey];j.usedTimes--,j.usedTimes===0&&w(A),Object.keys($).length===0&&f.delete(B)}n.remove(A)}function w(A){let y=n.get(A);i.deleteTexture(y.__webglTexture);let B=A.source,$=f.get(B);delete $[y.__cacheKey],o.memory.textures--}function M(A){let y=n.get(A);if(A.depthTexture&&(A.depthTexture.dispose(),n.remove(A.depthTexture)),A.isWebGLCubeRenderTarget)for(let $=0;$<6;$++){if(Array.isArray(y.__webglFramebuffer[$]))for(let j=0;j<y.__webglFramebuffer[$].length;j++)i.deleteFramebuffer(y.__webglFramebuffer[$][j]);else i.deleteFramebuffer(y.__webglFramebuffer[$]);y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer[$])}else{if(Array.isArray(y.__webglFramebuffer))for(let $=0;$<y.__webglFramebuffer.length;$++)i.deleteFramebuffer(y.__webglFramebuffer[$]);else i.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&i.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let $=0;$<y.__webglColorRenderbuffer.length;$++)y.__webglColorRenderbuffer[$]&&i.deleteRenderbuffer(y.__webglColorRenderbuffer[$]);y.__webglDepthRenderbuffer&&i.deleteRenderbuffer(y.__webglDepthRenderbuffer)}let B=A.textures;for(let $=0,j=B.length;$<j;$++){let Z=n.get(B[$]);Z.__webglTexture&&(i.deleteTexture(Z.__webglTexture),o.memory.textures--),n.remove(B[$])}n.remove(A)}let I=0;function G(){I=0}function P(){let A=I;return A>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+A+" texture units while this GPU supports only "+s.maxTextures),I+=1,A}function F(A){let y=[];return y.push(A.wrapS),y.push(A.wrapT),y.push(A.wrapR||0),y.push(A.magFilter),y.push(A.minFilter),y.push(A.anisotropy),y.push(A.internalFormat),y.push(A.format),y.push(A.type),y.push(A.generateMipmaps),y.push(A.premultiplyAlpha),y.push(A.flipY),y.push(A.unpackAlignment),y.push(A.colorSpace),y.join()}function J(A,y){let B=n.get(A);if(A.isVideoTexture&&et(A),A.isRenderTargetTexture===!1&&A.version>0&&B.__version!==A.version){let $=A.image;if($===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if($.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{K(B,A,y);return}}e.bindTexture(i.TEXTURE_2D,B.__webglTexture,i.TEXTURE0+y)}function V(A,y){let B=n.get(A);if(A.version>0&&B.__version!==A.version){K(B,A,y);return}e.bindTexture(i.TEXTURE_2D_ARRAY,B.__webglTexture,i.TEXTURE0+y)}function st(A,y){let B=n.get(A);if(A.version>0&&B.__version!==A.version){K(B,A,y);return}e.bindTexture(i.TEXTURE_3D,B.__webglTexture,i.TEXTURE0+y)}function W(A,y){let B=n.get(A);if(A.version>0&&B.__version!==A.version){Y(B,A,y);return}e.bindTexture(i.TEXTURE_CUBE_MAP,B.__webglTexture,i.TEXTURE0+y)}let rt={[Oi]:i.REPEAT,[as]:i.CLAMP_TO_EDGE,[Sc]:i.MIRRORED_REPEAT},vt={[nn]:i.NEAREST,[cp]:i.NEAREST_MIPMAP_NEAREST,[eo]:i.NEAREST_MIPMAP_LINEAR,[ke]:i.LINEAR,[Na]:i.LINEAR_MIPMAP_NEAREST,[jn]:i.LINEAR_MIPMAP_LINEAR},Et={[dp]:i.NEVER,[yp]:i.ALWAYS,[pp]:i.LESS,[oa]:i.LEQUAL,[mp]:i.EQUAL,[xp]:i.GEQUAL,[gp]:i.GREATER,[vp]:i.NOTEQUAL};function Ft(A,y){if(y.type===ti&&t.has("OES_texture_float_linear")===!1&&(y.magFilter===ke||y.magFilter===Na||y.magFilter===eo||y.magFilter===jn||y.minFilter===ke||y.minFilter===Na||y.minFilter===eo||y.minFilter===jn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(A,i.TEXTURE_WRAP_S,rt[y.wrapS]),i.texParameteri(A,i.TEXTURE_WRAP_T,rt[y.wrapT]),(A===i.TEXTURE_3D||A===i.TEXTURE_2D_ARRAY)&&i.texParameteri(A,i.TEXTURE_WRAP_R,rt[y.wrapR]),i.texParameteri(A,i.TEXTURE_MAG_FILTER,vt[y.magFilter]),i.texParameteri(A,i.TEXTURE_MIN_FILTER,vt[y.minFilter]),y.compareFunction&&(i.texParameteri(A,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(A,i.TEXTURE_COMPARE_FUNC,Et[y.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===nn||y.minFilter!==eo&&y.minFilter!==jn||y.type===ti&&t.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||n.get(y).__currentAnisotropy){let B=t.get("EXT_texture_filter_anisotropic");i.texParameterf(A,B.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,s.getMaxAnisotropy())),n.get(y).__currentAnisotropy=y.anisotropy}}}function ft(A,y){let B=!1;A.__webglInit===void 0&&(A.__webglInit=!0,y.addEventListener("dispose",R));let $=y.source,j=f.get($);j===void 0&&(j={},f.set($,j));let Z=F(y);if(Z!==A.__cacheKey){j[Z]===void 0&&(j[Z]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,B=!0),j[Z].usedTimes++;let wt=j[A.__cacheKey];wt!==void 0&&(j[A.__cacheKey].usedTimes--,wt.usedTimes===0&&w(y)),A.__cacheKey=Z,A.__webglTexture=j[Z].texture}return B}function K(A,y,B){let $=i.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&($=i.TEXTURE_2D_ARRAY),y.isData3DTexture&&($=i.TEXTURE_3D);let j=ft(A,y),Z=y.source;e.bindTexture($,A.__webglTexture,i.TEXTURE0+B);let wt=n.get(Z);if(Z.version!==wt.__version||j===!0){e.activeTexture(i.TEXTURE0+B);let dt=ae.getPrimaries(ae.workingColorSpace),xt=y.colorSpace===Hn?null:ae.getPrimaries(y.colorSpace),Rt=y.colorSpace===Hn||dt===xt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Rt);let nt=x(y.image,!1,s.maxTextureSize);nt=at(y,nt);let ut=r.convert(y.format,y.colorSpace),Ct=r.convert(y.type),At=T(y.internalFormat,ut,Ct,y.colorSpace,y.isVideoTexture);Ft($,y);let pt,Vt=y.mipmaps,Ot=y.isVideoTexture!==!0,Qt=wt.__version===void 0||j===!0,U=Z.dataReady,mt=D(y,nt);if(y.isDepthTexture)At=_(y.format===$s,y.type),Qt&&(Ot?e.texStorage2D(i.TEXTURE_2D,1,At,nt.width,nt.height):e.texImage2D(i.TEXTURE_2D,0,At,nt.width,nt.height,0,ut,Ct,null));else if(y.isDataTexture)if(Vt.length>0){Ot&&Qt&&e.texStorage2D(i.TEXTURE_2D,mt,At,Vt[0].width,Vt[0].height);for(let X=0,tt=Vt.length;X<tt;X++)pt=Vt[X],Ot?U&&e.texSubImage2D(i.TEXTURE_2D,X,0,0,pt.width,pt.height,ut,Ct,pt.data):e.texImage2D(i.TEXTURE_2D,X,At,pt.width,pt.height,0,ut,Ct,pt.data);y.generateMipmaps=!1}else Ot?(Qt&&e.texStorage2D(i.TEXTURE_2D,mt,At,nt.width,nt.height),U&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,nt.width,nt.height,ut,Ct,nt.data)):e.texImage2D(i.TEXTURE_2D,0,At,nt.width,nt.height,0,ut,Ct,nt.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){Ot&&Qt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,mt,At,Vt[0].width,Vt[0].height,nt.depth);for(let X=0,tt=Vt.length;X<tt;X++)if(pt=Vt[X],y.format!==hn)if(ut!==null)if(Ot){if(U)if(y.layerUpdates.size>0){let St=Iu(pt.width,pt.height,y.format,y.type);for(let yt of y.layerUpdates){let Yt=pt.data.subarray(yt*St/pt.data.BYTES_PER_ELEMENT,(yt+1)*St/pt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,X,0,0,yt,pt.width,pt.height,1,ut,Yt)}y.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,X,0,0,0,pt.width,pt.height,nt.depth,ut,pt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,X,At,pt.width,pt.height,nt.depth,0,pt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ot?U&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,X,0,0,0,pt.width,pt.height,nt.depth,ut,Ct,pt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,X,At,pt.width,pt.height,nt.depth,0,ut,Ct,pt.data)}else{Ot&&Qt&&e.texStorage2D(i.TEXTURE_2D,mt,At,Vt[0].width,Vt[0].height);for(let X=0,tt=Vt.length;X<tt;X++)pt=Vt[X],y.format!==hn?ut!==null?Ot?U&&e.compressedTexSubImage2D(i.TEXTURE_2D,X,0,0,pt.width,pt.height,ut,pt.data):e.compressedTexImage2D(i.TEXTURE_2D,X,At,pt.width,pt.height,0,pt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ot?U&&e.texSubImage2D(i.TEXTURE_2D,X,0,0,pt.width,pt.height,ut,Ct,pt.data):e.texImage2D(i.TEXTURE_2D,X,At,pt.width,pt.height,0,ut,Ct,pt.data)}else if(y.isDataArrayTexture)if(Ot){if(Qt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,mt,At,nt.width,nt.height,nt.depth),U)if(y.layerUpdates.size>0){let X=Iu(nt.width,nt.height,y.format,y.type);for(let tt of y.layerUpdates){let St=nt.data.subarray(tt*X/nt.data.BYTES_PER_ELEMENT,(tt+1)*X/nt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,tt,nt.width,nt.height,1,ut,Ct,St)}y.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,nt.width,nt.height,nt.depth,ut,Ct,nt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,At,nt.width,nt.height,nt.depth,0,ut,Ct,nt.data);else if(y.isData3DTexture)Ot?(Qt&&e.texStorage3D(i.TEXTURE_3D,mt,At,nt.width,nt.height,nt.depth),U&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,nt.width,nt.height,nt.depth,ut,Ct,nt.data)):e.texImage3D(i.TEXTURE_3D,0,At,nt.width,nt.height,nt.depth,0,ut,Ct,nt.data);else if(y.isFramebufferTexture){if(Qt)if(Ot)e.texStorage2D(i.TEXTURE_2D,mt,At,nt.width,nt.height);else{let X=nt.width,tt=nt.height;for(let St=0;St<mt;St++)e.texImage2D(i.TEXTURE_2D,St,At,X,tt,0,ut,Ct,null),X>>=1,tt>>=1}}else if(Vt.length>0){if(Ot&&Qt){let X=ht(Vt[0]);e.texStorage2D(i.TEXTURE_2D,mt,At,X.width,X.height)}for(let X=0,tt=Vt.length;X<tt;X++)pt=Vt[X],Ot?U&&e.texSubImage2D(i.TEXTURE_2D,X,0,0,ut,Ct,pt):e.texImage2D(i.TEXTURE_2D,X,At,ut,Ct,pt);y.generateMipmaps=!1}else if(Ot){if(Qt){let X=ht(nt);e.texStorage2D(i.TEXTURE_2D,mt,At,X.width,X.height)}U&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,ut,Ct,nt)}else e.texImage2D(i.TEXTURE_2D,0,At,ut,Ct,nt);g(y)&&d($),wt.__version=Z.version,y.onUpdate&&y.onUpdate(y)}A.__version=y.version}function Y(A,y,B){if(y.image.length!==6)return;let $=ft(A,y),j=y.source;e.bindTexture(i.TEXTURE_CUBE_MAP,A.__webglTexture,i.TEXTURE0+B);let Z=n.get(j);if(j.version!==Z.__version||$===!0){e.activeTexture(i.TEXTURE0+B);let wt=ae.getPrimaries(ae.workingColorSpace),dt=y.colorSpace===Hn?null:ae.getPrimaries(y.colorSpace),xt=y.colorSpace===Hn||wt===dt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,xt);let Rt=y.isCompressedTexture||y.image[0].isCompressedTexture,nt=y.image[0]&&y.image[0].isDataTexture,ut=[];for(let tt=0;tt<6;tt++)!Rt&&!nt?ut[tt]=x(y.image[tt],!0,s.maxCubemapSize):ut[tt]=nt?y.image[tt].image:y.image[tt],ut[tt]=at(y,ut[tt]);let Ct=ut[0],At=r.convert(y.format,y.colorSpace),pt=r.convert(y.type),Vt=T(y.internalFormat,At,pt,y.colorSpace),Ot=y.isVideoTexture!==!0,Qt=Z.__version===void 0||$===!0,U=j.dataReady,mt=D(y,Ct);Ft(i.TEXTURE_CUBE_MAP,y);let X;if(Rt){Ot&&Qt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,mt,Vt,Ct.width,Ct.height);for(let tt=0;tt<6;tt++){X=ut[tt].mipmaps;for(let St=0;St<X.length;St++){let yt=X[St];y.format!==hn?At!==null?Ot?U&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,St,0,0,yt.width,yt.height,At,yt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,St,Vt,yt.width,yt.height,0,yt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ot?U&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,St,0,0,yt.width,yt.height,At,pt,yt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,St,Vt,yt.width,yt.height,0,At,pt,yt.data)}}}else{if(X=y.mipmaps,Ot&&Qt){X.length>0&&mt++;let tt=ht(ut[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,mt,Vt,tt.width,tt.height)}for(let tt=0;tt<6;tt++)if(nt){Ot?U&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,0,0,ut[tt].width,ut[tt].height,At,pt,ut[tt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,Vt,ut[tt].width,ut[tt].height,0,At,pt,ut[tt].data);for(let St=0;St<X.length;St++){let Yt=X[St].image[tt].image;Ot?U&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,St+1,0,0,Yt.width,Yt.height,At,pt,Yt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,St+1,Vt,Yt.width,Yt.height,0,At,pt,Yt.data)}}else{Ot?U&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,0,0,At,pt,ut[tt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,Vt,At,pt,ut[tt]);for(let St=0;St<X.length;St++){let yt=X[St];Ot?U&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,St+1,0,0,At,pt,yt.image[tt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,St+1,Vt,At,pt,yt.image[tt])}}}g(y)&&d(i.TEXTURE_CUBE_MAP),Z.__version=j.version,y.onUpdate&&y.onUpdate(y)}A.__version=y.version}function ot(A,y,B,$,j,Z){let wt=r.convert(B.format,B.colorSpace),dt=r.convert(B.type),xt=T(B.internalFormat,wt,dt,B.colorSpace),Rt=n.get(y),nt=n.get(B);if(nt.__renderTarget=y,!Rt.__hasExternalTextures){let ut=Math.max(1,y.width>>Z),Ct=Math.max(1,y.height>>Z);j===i.TEXTURE_3D||j===i.TEXTURE_2D_ARRAY?e.texImage3D(j,Z,xt,ut,Ct,y.depth,0,wt,dt,null):e.texImage2D(j,Z,xt,ut,Ct,0,wt,dt,null)}e.bindFramebuffer(i.FRAMEBUFFER,A),it(y)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,$,j,nt.__webglTexture,0,q(y)):(j===i.TEXTURE_2D||j>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&j<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,$,j,nt.__webglTexture,Z),e.bindFramebuffer(i.FRAMEBUFFER,null)}function lt(A,y,B){if(i.bindRenderbuffer(i.RENDERBUFFER,A),y.depthBuffer){let $=y.depthTexture,j=$&&$.isDepthTexture?$.type:null,Z=_(y.stencilBuffer,j),wt=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,dt=q(y);it(y)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,dt,Z,y.width,y.height):B?i.renderbufferStorageMultisample(i.RENDERBUFFER,dt,Z,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,Z,y.width,y.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,wt,i.RENDERBUFFER,A)}else{let $=y.textures;for(let j=0;j<$.length;j++){let Z=$[j],wt=r.convert(Z.format,Z.colorSpace),dt=r.convert(Z.type),xt=T(Z.internalFormat,wt,dt,Z.colorSpace),Rt=q(y);B&&it(y)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Rt,xt,y.width,y.height):it(y)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Rt,xt,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,xt,y.width,y.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Tt(A,y){if(y&&y.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,A),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let $=n.get(y.depthTexture);$.__renderTarget=y,(!$.__webglTexture||y.depthTexture.image.width!==y.width||y.depthTexture.image.height!==y.height)&&(y.depthTexture.image.width=y.width,y.depthTexture.image.height=y.height,y.depthTexture.needsUpdate=!0),J(y.depthTexture,0);let j=$.__webglTexture,Z=q(y);if(y.depthTexture.format===Gs)it(y)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,j,0,Z):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,j,0);else if(y.depthTexture.format===$s)it(y)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,j,0,Z):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,j,0);else throw new Error("Unknown depthTexture format")}function kt(A){let y=n.get(A),B=A.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==A.depthTexture){let $=A.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),$){let j=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,$.removeEventListener("dispose",j)};$.addEventListener("dispose",j),y.__depthDisposeCallback=j}y.__boundDepthTexture=$}if(A.depthTexture&&!y.__autoAllocateDepthBuffer){if(B)throw new Error("target.depthTexture not supported in Cube render targets");Tt(y.__webglFramebuffer,A)}else if(B){y.__webglDepthbuffer=[];for(let $=0;$<6;$++)if(e.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[$]),y.__webglDepthbuffer[$]===void 0)y.__webglDepthbuffer[$]=i.createRenderbuffer(),lt(y.__webglDepthbuffer[$],A,!1);else{let j=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Z=y.__webglDepthbuffer[$];i.bindRenderbuffer(i.RENDERBUFFER,Z),i.framebufferRenderbuffer(i.FRAMEBUFFER,j,i.RENDERBUFFER,Z)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=i.createRenderbuffer(),lt(y.__webglDepthbuffer,A,!1);else{let $=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,j=y.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,j),i.framebufferRenderbuffer(i.FRAMEBUFFER,$,i.RENDERBUFFER,j)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Xt(A,y,B){let $=n.get(A);y!==void 0&&ot($.__webglFramebuffer,A,A.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),B!==void 0&&kt(A)}function se(A){let y=A.texture,B=n.get(A),$=n.get(y);A.addEventListener("dispose",E);let j=A.textures,Z=A.isWebGLCubeRenderTarget===!0,wt=j.length>1;if(wt||($.__webglTexture===void 0&&($.__webglTexture=i.createTexture()),$.__version=y.version,o.memory.textures++),Z){B.__webglFramebuffer=[];for(let dt=0;dt<6;dt++)if(y.mipmaps&&y.mipmaps.length>0){B.__webglFramebuffer[dt]=[];for(let xt=0;xt<y.mipmaps.length;xt++)B.__webglFramebuffer[dt][xt]=i.createFramebuffer()}else B.__webglFramebuffer[dt]=i.createFramebuffer()}else{if(y.mipmaps&&y.mipmaps.length>0){B.__webglFramebuffer=[];for(let dt=0;dt<y.mipmaps.length;dt++)B.__webglFramebuffer[dt]=i.createFramebuffer()}else B.__webglFramebuffer=i.createFramebuffer();if(wt)for(let dt=0,xt=j.length;dt<xt;dt++){let Rt=n.get(j[dt]);Rt.__webglTexture===void 0&&(Rt.__webglTexture=i.createTexture(),o.memory.textures++)}if(A.samples>0&&it(A)===!1){B.__webglMultisampledFramebuffer=i.createFramebuffer(),B.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,B.__webglMultisampledFramebuffer);for(let dt=0;dt<j.length;dt++){let xt=j[dt];B.__webglColorRenderbuffer[dt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,B.__webglColorRenderbuffer[dt]);let Rt=r.convert(xt.format,xt.colorSpace),nt=r.convert(xt.type),ut=T(xt.internalFormat,Rt,nt,xt.colorSpace,A.isXRRenderTarget===!0),Ct=q(A);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ct,ut,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+dt,i.RENDERBUFFER,B.__webglColorRenderbuffer[dt])}i.bindRenderbuffer(i.RENDERBUFFER,null),A.depthBuffer&&(B.__webglDepthRenderbuffer=i.createRenderbuffer(),lt(B.__webglDepthRenderbuffer,A,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Z){e.bindTexture(i.TEXTURE_CUBE_MAP,$.__webglTexture),Ft(i.TEXTURE_CUBE_MAP,y);for(let dt=0;dt<6;dt++)if(y.mipmaps&&y.mipmaps.length>0)for(let xt=0;xt<y.mipmaps.length;xt++)ot(B.__webglFramebuffer[dt][xt],A,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,xt);else ot(B.__webglFramebuffer[dt],A,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0);g(y)&&d(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(wt){for(let dt=0,xt=j.length;dt<xt;dt++){let Rt=j[dt],nt=n.get(Rt);e.bindTexture(i.TEXTURE_2D,nt.__webglTexture),Ft(i.TEXTURE_2D,Rt),ot(B.__webglFramebuffer,A,Rt,i.COLOR_ATTACHMENT0+dt,i.TEXTURE_2D,0),g(Rt)&&d(i.TEXTURE_2D)}e.unbindTexture()}else{let dt=i.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(dt=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(dt,$.__webglTexture),Ft(dt,y),y.mipmaps&&y.mipmaps.length>0)for(let xt=0;xt<y.mipmaps.length;xt++)ot(B.__webglFramebuffer[xt],A,y,i.COLOR_ATTACHMENT0,dt,xt);else ot(B.__webglFramebuffer,A,y,i.COLOR_ATTACHMENT0,dt,0);g(y)&&d(dt),e.unbindTexture()}A.depthBuffer&&kt(A)}function zt(A){let y=A.textures;for(let B=0,$=y.length;B<$;B++){let j=y[B];if(g(j)){let Z=S(A),wt=n.get(j).__webglTexture;e.bindTexture(Z,wt),d(Z),e.unbindTexture()}}}let ue=[],O=[];function rn(A){if(A.samples>0){if(it(A)===!1){let y=A.textures,B=A.width,$=A.height,j=i.COLOR_BUFFER_BIT,Z=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,wt=n.get(A),dt=y.length>1;if(dt)for(let xt=0;xt<y.length;xt++)e.bindFramebuffer(i.FRAMEBUFFER,wt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+xt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,wt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+xt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,wt.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,wt.__webglFramebuffer);for(let xt=0;xt<y.length;xt++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(j|=i.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(j|=i.STENCIL_BUFFER_BIT)),dt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,wt.__webglColorRenderbuffer[xt]);let Rt=n.get(y[xt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Rt,0)}i.blitFramebuffer(0,0,B,$,0,0,B,$,j,i.NEAREST),c===!0&&(ue.length=0,O.length=0,ue.push(i.COLOR_ATTACHMENT0+xt),A.depthBuffer&&A.resolveDepthBuffer===!1&&(ue.push(Z),O.push(Z),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,O)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ue))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),dt)for(let xt=0;xt<y.length;xt++){e.bindFramebuffer(i.FRAMEBUFFER,wt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+xt,i.RENDERBUFFER,wt.__webglColorRenderbuffer[xt]);let Rt=n.get(y[xt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,wt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+xt,i.TEXTURE_2D,Rt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,wt.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.resolveDepthBuffer===!1&&c){let y=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[y])}}}function q(A){return Math.min(s.maxSamples,A.samples)}function it(A){let y=n.get(A);return A.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function et(A){let y=o.render.frame;l.get(A)!==y&&(l.set(A,y),A.update())}function at(A,y){let B=A.colorSpace,$=A.format,j=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||B!==Vi&&B!==Hn&&(ae.getTransfer(B)===ve?($!==hn||j!==_n)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",B)),y}function ht(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(h.width=A.naturalWidth||A.width,h.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(h.width=A.displayWidth,h.height=A.displayHeight):(h.width=A.width,h.height=A.height),h}this.allocateTextureUnit=P,this.resetTextureUnits=G,this.setTexture2D=J,this.setTexture2DArray=V,this.setTexture3D=st,this.setTextureCube=W,this.rebindTextures=Xt,this.setupRenderTarget=se,this.updateRenderTargetMipmap=zt,this.updateMultisampleRenderTarget=rn,this.setupDepthRenderbuffer=kt,this.setupFrameBufferTexture=ot,this.useMultisampledRTT=it}function uv(i,t){function e(n,s=Hn){let r,o=ae.getTransfer(s);if(n===_n)return i.UNSIGNED_BYTE;if(n===Ol)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Bl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Hu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Vu)return i.BYTE;if(n===Gu)return i.SHORT;if(n===Ir)return i.UNSIGNED_SHORT;if(n===zl)return i.INT;if(n===mi)return i.UNSIGNED_INT;if(n===ti)return i.FLOAT;if(n===Br)return i.HALF_FLOAT;if(n===Wu)return i.ALPHA;if(n===qu)return i.RGB;if(n===hn)return i.RGBA;if(n===Xu)return i.LUMINANCE;if(n===Yu)return i.LUMINANCE_ALPHA;if(n===Gs)return i.DEPTH_COMPONENT;if(n===$s)return i.DEPTH_STENCIL;if(n===kl)return i.RED;if(n===Vl)return i.RED_INTEGER;if(n===Zu)return i.RG;if(n===Gl)return i.RG_INTEGER;if(n===Hl)return i.RGBA_INTEGER;if(n===Ro||n===Co||n===Po||n===Io)if(o===ve)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ro)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Co)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Po)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Io)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ro)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Co)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Po)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Io)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===wc||n===Tc||n===Ac||n===Ec)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===wc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Tc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ac)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ec)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Rc||n===Cc||n===Pc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Rc||n===Cc)return o===ve?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Pc)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Ic||n===Lc||n===Dc||n===Uc||n===Nc||n===Fc||n===zc||n===Oc||n===Bc||n===kc||n===Vc||n===Gc||n===Hc||n===Wc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ic)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Lc)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Dc)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Uc)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Nc)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Fc)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===zc)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Oc)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Bc)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===kc)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Vc)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Gc)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Hc)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Wc)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Lo||n===qc||n===Xc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Lo)return o===ve?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===qc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Xc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===$u||n===Yc||n===Zc||n===$c)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Lo)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Yc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Zc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===$c)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Zs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var ul=class extends en{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},qe=class extends In{constructor(){super(),this.isGroup=!0,this.type="Group"}},fv={type:"move"},Ar=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new qe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new qe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new C,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new C),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new qe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new C,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new C),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,h=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(h&&t.hand){o=!0;for(let x of t.hand.values()){let g=e.getJointPose(x,n),d=this._getHandJoint(h,x);g!==null&&(d.matrix.fromArray(g.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=g.radius),d.visible=g!==null}let l=h.joints["index-finger-tip"],u=h.joints["thumb-tip"],f=l.position.distanceTo(u.position),p=.02,v=.005;h.inputState.pinching&&f>p+v?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!h.inputState.pinching&&f<=p-v&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(fv)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),h!==null&&(h.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new qe;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},dv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,pv=`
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

}`,fl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let s=new un,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new qn({vertexShader:dv,fragmentShader:pv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ie(new Ur(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},dl=class extends Bi{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,h=null,l=null,u=null,f=null,p=null,v=null,x=new fl,g=e.getContextAttributes(),d=null,S=null,T=[],_=[],D=new Pt,R=null,E=new en;E.viewport=new me;let L=new en;L.viewport=new me;let w=[E,L],M=new ul,I=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let Y=T[K];return Y===void 0&&(Y=new Ar,T[K]=Y),Y.getTargetRaySpace()},this.getControllerGrip=function(K){let Y=T[K];return Y===void 0&&(Y=new Ar,T[K]=Y),Y.getGripSpace()},this.getHand=function(K){let Y=T[K];return Y===void 0&&(Y=new Ar,T[K]=Y),Y.getHandSpace()};function P(K){let Y=_.indexOf(K.inputSource);if(Y===-1)return;let ot=T[Y];ot!==void 0&&(ot.update(K.inputSource,K.frame,h||o),ot.dispatchEvent({type:K.type,data:K.inputSource}))}function F(){s.removeEventListener("select",P),s.removeEventListener("selectstart",P),s.removeEventListener("selectend",P),s.removeEventListener("squeeze",P),s.removeEventListener("squeezestart",P),s.removeEventListener("squeezeend",P),s.removeEventListener("end",F),s.removeEventListener("inputsourceschange",J);for(let K=0;K<T.length;K++){let Y=_[K];Y!==null&&(_[K]=null,T[K].disconnect(Y))}I=null,G=null,x.reset(),t.setRenderTarget(d),p=null,f=null,u=null,s=null,S=null,ft.stop(),n.isPresenting=!1,t.setPixelRatio(R),t.setSize(D.width,D.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){r=K,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){a=K,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||o},this.setReferenceSpace=function(K){h=K},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return u},this.getFrame=function(){return v},this.getSession=function(){return s},this.setSession=async function(K){if(s=K,s!==null){if(d=t.getRenderTarget(),s.addEventListener("select",P),s.addEventListener("selectstart",P),s.addEventListener("selectend",P),s.addEventListener("squeeze",P),s.addEventListener("squeezestart",P),s.addEventListener("squeezeend",P),s.addEventListener("end",F),s.addEventListener("inputsourceschange",J),g.xrCompatible!==!0&&await e.makeXRCompatible(),R=t.getPixelRatio(),t.getSize(D),s.renderState.layers===void 0){let Y={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,Y),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),S=new Mn(p.framebufferWidth,p.framebufferHeight,{format:hn,type:_n,colorSpace:t.outputColorSpace,stencilBuffer:g.stencil})}else{let Y=null,ot=null,lt=null;g.depth&&(lt=g.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Y=g.stencil?$s:Gs,ot=g.stencil?Zs:mi);let Tt={colorFormat:e.RGBA8,depthFormat:lt,scaleFactor:r};u=new XRWebGLBinding(s,e),f=u.createProjectionLayer(Tt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),S=new Mn(f.textureWidth,f.textureHeight,{format:hn,type:_n,depthTexture:new Qs(f.textureWidth,f.textureHeight,ot,void 0,void 0,void 0,void 0,void 0,void 0,Y),stencilBuffer:g.stencil,colorSpace:t.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(c),h=null,o=await s.requestReferenceSpace(a),ft.setContext(s),ft.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function J(K){for(let Y=0;Y<K.removed.length;Y++){let ot=K.removed[Y],lt=_.indexOf(ot);lt>=0&&(_[lt]=null,T[lt].disconnect(ot))}for(let Y=0;Y<K.added.length;Y++){let ot=K.added[Y],lt=_.indexOf(ot);if(lt===-1){for(let kt=0;kt<T.length;kt++)if(kt>=_.length){_.push(ot),lt=kt;break}else if(_[kt]===null){_[kt]=ot,lt=kt;break}if(lt===-1)break}let Tt=T[lt];Tt&&Tt.connect(ot)}}let V=new C,st=new C;function W(K,Y,ot){V.setFromMatrixPosition(Y.matrixWorld),st.setFromMatrixPosition(ot.matrixWorld);let lt=V.distanceTo(st),Tt=Y.projectionMatrix.elements,kt=ot.projectionMatrix.elements,Xt=Tt[14]/(Tt[10]-1),se=Tt[14]/(Tt[10]+1),zt=(Tt[9]+1)/Tt[5],ue=(Tt[9]-1)/Tt[5],O=(Tt[8]-1)/Tt[0],rn=(kt[8]+1)/kt[0],q=Xt*O,it=Xt*rn,et=lt/(-O+rn),at=et*-O;if(Y.matrixWorld.decompose(K.position,K.quaternion,K.scale),K.translateX(at),K.translateZ(et),K.matrixWorld.compose(K.position,K.quaternion,K.scale),K.matrixWorldInverse.copy(K.matrixWorld).invert(),Tt[10]===-1)K.projectionMatrix.copy(Y.projectionMatrix),K.projectionMatrixInverse.copy(Y.projectionMatrixInverse);else{let ht=Xt+et,A=se+et,y=q-at,B=it+(lt-at),$=zt*se/A*ht,j=ue*se/A*ht;K.projectionMatrix.makePerspective(y,B,$,j,ht,A),K.projectionMatrixInverse.copy(K.projectionMatrix).invert()}}function rt(K,Y){Y===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(Y.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(s===null)return;let Y=K.near,ot=K.far;x.texture!==null&&(x.depthNear>0&&(Y=x.depthNear),x.depthFar>0&&(ot=x.depthFar)),M.near=L.near=E.near=Y,M.far=L.far=E.far=ot,(I!==M.near||G!==M.far)&&(s.updateRenderState({depthNear:M.near,depthFar:M.far}),I=M.near,G=M.far),E.layers.mask=K.layers.mask|2,L.layers.mask=K.layers.mask|4,M.layers.mask=E.layers.mask|L.layers.mask;let lt=K.parent,Tt=M.cameras;rt(M,lt);for(let kt=0;kt<Tt.length;kt++)rt(Tt[kt],lt);Tt.length===2?W(M,E,L):M.projectionMatrix.copy(E.projectionMatrix),vt(K,M,lt)};function vt(K,Y,ot){ot===null?K.matrix.copy(Y.matrixWorld):(K.matrix.copy(ot.matrixWorld),K.matrix.invert(),K.matrix.multiply(Y.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(Y.projectionMatrix),K.projectionMatrixInverse.copy(Y.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=Qc*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(f===null&&p===null))return c},this.setFoveation=function(K){c=K,f!==null&&(f.fixedFoveation=K),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=K)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(M)};let Et=null;function Ft(K,Y){if(l=Y.getViewerPose(h||o),v=Y,l!==null){let ot=l.views;p!==null&&(t.setRenderTargetFramebuffer(S,p.framebuffer),t.setRenderTarget(S));let lt=!1;ot.length!==M.cameras.length&&(M.cameras.length=0,lt=!0);for(let kt=0;kt<ot.length;kt++){let Xt=ot[kt],se=null;if(p!==null)se=p.getViewport(Xt);else{let ue=u.getViewSubImage(f,Xt);se=ue.viewport,kt===0&&(t.setRenderTargetTextures(S,ue.colorTexture,f.ignoreDepthValues?void 0:ue.depthStencilTexture),t.setRenderTarget(S))}let zt=w[kt];zt===void 0&&(zt=new en,zt.layers.enable(kt),zt.viewport=new me,w[kt]=zt),zt.matrix.fromArray(Xt.transform.matrix),zt.matrix.decompose(zt.position,zt.quaternion,zt.scale),zt.projectionMatrix.fromArray(Xt.projectionMatrix),zt.projectionMatrixInverse.copy(zt.projectionMatrix).invert(),zt.viewport.set(se.x,se.y,se.width,se.height),kt===0&&(M.matrix.copy(zt.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),lt===!0&&M.cameras.push(zt)}let Tt=s.enabledFeatures;if(Tt&&Tt.includes("depth-sensing")){let kt=u.getDepthInformation(ot[0]);kt&&kt.isValid&&kt.texture&&x.init(t,kt,s.renderState)}}for(let ot=0;ot<T.length;ot++){let lt=_[ot],Tt=T[ot];lt!==null&&Tt!==void 0&&Tt.update(lt,Y,h||o)}Et&&Et(K,Y),Y.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Y}),v=null}let ft=new ju;ft.setAnimationLoop(Ft),this.setAnimationLoop=function(K){Et=K},this.dispose=function(){}}},ns=new mn,mv=new ee;function gv(i,t){function e(g,d){g.matrixAutoUpdate===!0&&g.updateMatrix(),d.value.copy(g.matrix)}function n(g,d){d.color.getRGB(g.fogColor.value,Qu(i)),d.isFog?(g.fogNear.value=d.near,g.fogFar.value=d.far):d.isFogExp2&&(g.fogDensity.value=d.density)}function s(g,d,S,T,_){d.isMeshBasicMaterial||d.isMeshLambertMaterial?r(g,d):d.isMeshToonMaterial?(r(g,d),u(g,d)):d.isMeshPhongMaterial?(r(g,d),l(g,d)):d.isMeshStandardMaterial?(r(g,d),f(g,d),d.isMeshPhysicalMaterial&&p(g,d,_)):d.isMeshMatcapMaterial?(r(g,d),v(g,d)):d.isMeshDepthMaterial?r(g,d):d.isMeshDistanceMaterial?(r(g,d),x(g,d)):d.isMeshNormalMaterial?r(g,d):d.isLineBasicMaterial?(o(g,d),d.isLineDashedMaterial&&a(g,d)):d.isPointsMaterial?c(g,d,S,T):d.isSpriteMaterial?h(g,d):d.isShadowMaterial?(g.color.value.copy(d.color),g.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(g,d){g.opacity.value=d.opacity,d.color&&g.diffuse.value.copy(d.color),d.emissive&&g.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(g.map.value=d.map,e(d.map,g.mapTransform)),d.alphaMap&&(g.alphaMap.value=d.alphaMap,e(d.alphaMap,g.alphaMapTransform)),d.bumpMap&&(g.bumpMap.value=d.bumpMap,e(d.bumpMap,g.bumpMapTransform),g.bumpScale.value=d.bumpScale,d.side===pn&&(g.bumpScale.value*=-1)),d.normalMap&&(g.normalMap.value=d.normalMap,e(d.normalMap,g.normalMapTransform),g.normalScale.value.copy(d.normalScale),d.side===pn&&g.normalScale.value.negate()),d.displacementMap&&(g.displacementMap.value=d.displacementMap,e(d.displacementMap,g.displacementMapTransform),g.displacementScale.value=d.displacementScale,g.displacementBias.value=d.displacementBias),d.emissiveMap&&(g.emissiveMap.value=d.emissiveMap,e(d.emissiveMap,g.emissiveMapTransform)),d.specularMap&&(g.specularMap.value=d.specularMap,e(d.specularMap,g.specularMapTransform)),d.alphaTest>0&&(g.alphaTest.value=d.alphaTest);let S=t.get(d),T=S.envMap,_=S.envMapRotation;T&&(g.envMap.value=T,ns.copy(_),ns.x*=-1,ns.y*=-1,ns.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(ns.y*=-1,ns.z*=-1),g.envMapRotation.value.setFromMatrix4(mv.makeRotationFromEuler(ns)),g.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=d.reflectivity,g.ior.value=d.ior,g.refractionRatio.value=d.refractionRatio),d.lightMap&&(g.lightMap.value=d.lightMap,g.lightMapIntensity.value=d.lightMapIntensity,e(d.lightMap,g.lightMapTransform)),d.aoMap&&(g.aoMap.value=d.aoMap,g.aoMapIntensity.value=d.aoMapIntensity,e(d.aoMap,g.aoMapTransform))}function o(g,d){g.diffuse.value.copy(d.color),g.opacity.value=d.opacity,d.map&&(g.map.value=d.map,e(d.map,g.mapTransform))}function a(g,d){g.dashSize.value=d.dashSize,g.totalSize.value=d.dashSize+d.gapSize,g.scale.value=d.scale}function c(g,d,S,T){g.diffuse.value.copy(d.color),g.opacity.value=d.opacity,g.size.value=d.size*S,g.scale.value=T*.5,d.map&&(g.map.value=d.map,e(d.map,g.uvTransform)),d.alphaMap&&(g.alphaMap.value=d.alphaMap,e(d.alphaMap,g.alphaMapTransform)),d.alphaTest>0&&(g.alphaTest.value=d.alphaTest)}function h(g,d){g.diffuse.value.copy(d.color),g.opacity.value=d.opacity,g.rotation.value=d.rotation,d.map&&(g.map.value=d.map,e(d.map,g.mapTransform)),d.alphaMap&&(g.alphaMap.value=d.alphaMap,e(d.alphaMap,g.alphaMapTransform)),d.alphaTest>0&&(g.alphaTest.value=d.alphaTest)}function l(g,d){g.specular.value.copy(d.specular),g.shininess.value=Math.max(d.shininess,1e-4)}function u(g,d){d.gradientMap&&(g.gradientMap.value=d.gradientMap)}function f(g,d){g.metalness.value=d.metalness,d.metalnessMap&&(g.metalnessMap.value=d.metalnessMap,e(d.metalnessMap,g.metalnessMapTransform)),g.roughness.value=d.roughness,d.roughnessMap&&(g.roughnessMap.value=d.roughnessMap,e(d.roughnessMap,g.roughnessMapTransform)),d.envMap&&(g.envMapIntensity.value=d.envMapIntensity)}function p(g,d,S){g.ior.value=d.ior,d.sheen>0&&(g.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),g.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(g.sheenColorMap.value=d.sheenColorMap,e(d.sheenColorMap,g.sheenColorMapTransform)),d.sheenRoughnessMap&&(g.sheenRoughnessMap.value=d.sheenRoughnessMap,e(d.sheenRoughnessMap,g.sheenRoughnessMapTransform))),d.clearcoat>0&&(g.clearcoat.value=d.clearcoat,g.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(g.clearcoatMap.value=d.clearcoatMap,e(d.clearcoatMap,g.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,e(d.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(g.clearcoatNormalMap.value=d.clearcoatNormalMap,e(d.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===pn&&g.clearcoatNormalScale.value.negate())),d.dispersion>0&&(g.dispersion.value=d.dispersion),d.iridescence>0&&(g.iridescence.value=d.iridescence,g.iridescenceIOR.value=d.iridescenceIOR,g.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(g.iridescenceMap.value=d.iridescenceMap,e(d.iridescenceMap,g.iridescenceMapTransform)),d.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=d.iridescenceThicknessMap,e(d.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),d.transmission>0&&(g.transmission.value=d.transmission,g.transmissionSamplerMap.value=S.texture,g.transmissionSamplerSize.value.set(S.width,S.height),d.transmissionMap&&(g.transmissionMap.value=d.transmissionMap,e(d.transmissionMap,g.transmissionMapTransform)),g.thickness.value=d.thickness,d.thicknessMap&&(g.thicknessMap.value=d.thicknessMap,e(d.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=d.attenuationDistance,g.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(g.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(g.anisotropyMap.value=d.anisotropyMap,e(d.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=d.specularIntensity,g.specularColor.value.copy(d.specularColor),d.specularColorMap&&(g.specularColorMap.value=d.specularColorMap,e(d.specularColorMap,g.specularColorMapTransform)),d.specularIntensityMap&&(g.specularIntensityMap.value=d.specularIntensityMap,e(d.specularIntensityMap,g.specularIntensityMapTransform))}function v(g,d){d.matcap&&(g.matcap.value=d.matcap)}function x(g,d){let S=t.get(d).light;g.referencePosition.value.setFromMatrixPosition(S.matrixWorld),g.nearDistance.value=S.shadow.camera.near,g.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function vv(i,t,e,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(S,T){let _=T.program;n.uniformBlockBinding(S,_)}function h(S,T){let _=s[S.id];_===void 0&&(v(S),_=l(S),s[S.id]=_,S.addEventListener("dispose",g));let D=T.program;n.updateUBOMapping(S,D);let R=t.render.frame;r[S.id]!==R&&(f(S),r[S.id]=R)}function l(S){let T=u();S.__bindingPointIndex=T;let _=i.createBuffer(),D=S.__size,R=S.usage;return i.bindBuffer(i.UNIFORM_BUFFER,_),i.bufferData(i.UNIFORM_BUFFER,D,R),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,T,_),_}function u(){for(let S=0;S<a;S++)if(o.indexOf(S)===-1)return o.push(S),S;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(S){let T=s[S.id],_=S.uniforms,D=S.__cache;i.bindBuffer(i.UNIFORM_BUFFER,T);for(let R=0,E=_.length;R<E;R++){let L=Array.isArray(_[R])?_[R]:[_[R]];for(let w=0,M=L.length;w<M;w++){let I=L[w];if(p(I,R,w,D)===!0){let G=I.__offset,P=Array.isArray(I.value)?I.value:[I.value],F=0;for(let J=0;J<P.length;J++){let V=P[J],st=x(V);typeof V=="number"||typeof V=="boolean"?(I.__data[0]=V,i.bufferSubData(i.UNIFORM_BUFFER,G+F,I.__data)):V.isMatrix3?(I.__data[0]=V.elements[0],I.__data[1]=V.elements[1],I.__data[2]=V.elements[2],I.__data[3]=0,I.__data[4]=V.elements[3],I.__data[5]=V.elements[4],I.__data[6]=V.elements[5],I.__data[7]=0,I.__data[8]=V.elements[6],I.__data[9]=V.elements[7],I.__data[10]=V.elements[8],I.__data[11]=0):(V.toArray(I.__data,F),F+=st.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,G,I.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(S,T,_,D){let R=S.value,E=T+"_"+_;if(D[E]===void 0)return typeof R=="number"||typeof R=="boolean"?D[E]=R:D[E]=R.clone(),!0;{let L=D[E];if(typeof R=="number"||typeof R=="boolean"){if(L!==R)return D[E]=R,!0}else if(L.equals(R)===!1)return L.copy(R),!0}return!1}function v(S){let T=S.uniforms,_=0,D=16;for(let E=0,L=T.length;E<L;E++){let w=Array.isArray(T[E])?T[E]:[T[E]];for(let M=0,I=w.length;M<I;M++){let G=w[M],P=Array.isArray(G.value)?G.value:[G.value];for(let F=0,J=P.length;F<J;F++){let V=P[F],st=x(V),W=_%D,rt=W%st.boundary,vt=W+rt;_+=rt,vt!==0&&D-vt<st.storage&&(_+=D-vt),G.__data=new Float32Array(st.storage/Float32Array.BYTES_PER_ELEMENT),G.__offset=_,_+=st.storage}}}let R=_%D;return R>0&&(_+=D-R),S.__size=_,S.__cache={},this}function x(S){let T={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(T.boundary=4,T.storage=4):S.isVector2?(T.boundary=8,T.storage=8):S.isVector3||S.isColor?(T.boundary=16,T.storage=12):S.isVector4?(T.boundary=16,T.storage=16):S.isMatrix3?(T.boundary=48,T.storage=48):S.isMatrix4?(T.boundary=64,T.storage=64):S.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",S),T}function g(S){let T=S.target;T.removeEventListener("dispose",g);let _=o.indexOf(T.__bindingPointIndex);o.splice(_,1),i.deleteBuffer(s[T.id]),delete s[T.id],delete r[T.id]}function d(){for(let S in s)i.deleteBuffer(s[S]);o=[],s={},r={}}return{bind:c,update:h,dispose:d}}var Yo=class{constructor(t={}){let{canvas:e=Mp(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:h=!1,powerPreference:l="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;let v=new Uint32Array(4),x=new Int32Array(4),g=null,d=null,S=[],T=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Cn,this.toneMapping=ei,this.toneMappingExposure=1;let _=this,D=!1,R=0,E=0,L=null,w=-1,M=null,I=new me,G=new me,P=null,F=new de(0),J=0,V=e.width,st=e.height,W=1,rt=null,vt=null,Et=new me(0,0,V,st),Ft=new me(0,0,V,st),ft=!1,K=new qo,Y=!1,ot=!1,lt=new ee,Tt=new ee,kt=new C,Xt=new me,se={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},zt=!1;function ue(){return L===null?W:1}let O=n;function rn(b,N){return e.getContext(b,N)}try{let b={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:h,powerPreference:l,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Dl}`),e.addEventListener("webglcontextlost",tt,!1),e.addEventListener("webglcontextrestored",St,!1),e.addEventListener("webglcontextcreationerror",yt,!1),O===null){let N="webgl2";if(O=rn(N,b),O===null)throw rn(N)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(b){throw console.error("THREE.WebGLRenderer: "+b.message),b}let q,it,et,at,ht,A,y,B,$,j,Z,wt,dt,xt,Rt,nt,ut,Ct,At,pt,Vt,Ot,Qt,U;function mt(){q=new Dg(O),q.init(),Ot=new uv(O,q),it=new Eg(O,q,t,Ot),et=new cv(O,q),it.reverseDepthBuffer&&f&&et.buffers.depth.setReversed(!0),at=new Fg(O),ht=new $1,A=new hv(O,q,et,ht,it,Ot,at),y=new Cg(_),B=new Lg(_),$=new Hp(O),Qt=new Tg(O,$),j=new Ug(O,$,at,Qt),Z=new Og(O,j,$,at),At=new zg(O,it,A),nt=new Rg(ht),wt=new Z1(_,y,B,q,it,Qt,nt),dt=new gv(_,ht),xt=new K1,Rt=new iv(q),Ct=new wg(_,y,B,et,Z,p,c),ut=new ov(_,Z,it),U=new vv(O,at,it,et),pt=new Ag(O,q,at),Vt=new Ng(O,q,at),at.programs=wt.programs,_.capabilities=it,_.extensions=q,_.properties=ht,_.renderLists=xt,_.shadowMap=ut,_.state=et,_.info=at}mt();let X=new dl(_,O);this.xr=X,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){let b=q.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){let b=q.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return W},this.setPixelRatio=function(b){b!==void 0&&(W=b,this.setSize(V,st,!1))},this.getSize=function(b){return b.set(V,st)},this.setSize=function(b,N,k=!0){if(X.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}V=b,st=N,e.width=Math.floor(b*W),e.height=Math.floor(N*W),k===!0&&(e.style.width=b+"px",e.style.height=N+"px"),this.setViewport(0,0,b,N)},this.getDrawingBufferSize=function(b){return b.set(V*W,st*W).floor()},this.setDrawingBufferSize=function(b,N,k){V=b,st=N,W=k,e.width=Math.floor(b*k),e.height=Math.floor(N*k),this.setViewport(0,0,b,N)},this.getCurrentViewport=function(b){return b.copy(I)},this.getViewport=function(b){return b.copy(Et)},this.setViewport=function(b,N,k,H){b.isVector4?Et.set(b.x,b.y,b.z,b.w):Et.set(b,N,k,H),et.viewport(I.copy(Et).multiplyScalar(W).round())},this.getScissor=function(b){return b.copy(Ft)},this.setScissor=function(b,N,k,H){b.isVector4?Ft.set(b.x,b.y,b.z,b.w):Ft.set(b,N,k,H),et.scissor(G.copy(Ft).multiplyScalar(W).round())},this.getScissorTest=function(){return ft},this.setScissorTest=function(b){et.setScissorTest(ft=b)},this.setOpaqueSort=function(b){rt=b},this.setTransparentSort=function(b){vt=b},this.getClearColor=function(b){return b.copy(Ct.getClearColor())},this.setClearColor=function(){Ct.setClearColor.apply(Ct,arguments)},this.getClearAlpha=function(){return Ct.getClearAlpha()},this.setClearAlpha=function(){Ct.setClearAlpha.apply(Ct,arguments)},this.clear=function(b=!0,N=!0,k=!0){let H=0;if(b){let z=!1;if(L!==null){let ct=L.texture.format;z=ct===Hl||ct===Gl||ct===Vl}if(z){let ct=L.texture.type,bt=ct===_n||ct===mi||ct===Ir||ct===Zs||ct===Ol||ct===Bl,Dt=Ct.getClearColor(),Ut=Ct.getClearAlpha(),Gt=Dt.r,Wt=Dt.g,It=Dt.b;bt?(v[0]=Gt,v[1]=Wt,v[2]=It,v[3]=Ut,O.clearBufferuiv(O.COLOR,0,v)):(x[0]=Gt,x[1]=Wt,x[2]=It,x[3]=Ut,O.clearBufferiv(O.COLOR,0,x))}else H|=O.COLOR_BUFFER_BIT}N&&(H|=O.DEPTH_BUFFER_BIT),k&&(H|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),O.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",tt,!1),e.removeEventListener("webglcontextrestored",St,!1),e.removeEventListener("webglcontextcreationerror",yt,!1),xt.dispose(),Rt.dispose(),ht.dispose(),y.dispose(),B.dispose(),Z.dispose(),Qt.dispose(),U.dispose(),wt.dispose(),X.dispose(),X.removeEventListener("sessionstart",Ye),X.removeEventListener("sessionend",zn),$n.stop()};function tt(b){b.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),D=!0}function St(){console.log("THREE.WebGLRenderer: Context Restored."),D=!1;let b=at.autoReset,N=ut.enabled,k=ut.autoUpdate,H=ut.needsUpdate,z=ut.type;mt(),at.autoReset=b,ut.enabled=N,ut.autoUpdate=k,ut.needsUpdate=H,ut.type=z}function yt(b){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function Yt(b){let N=b.target;N.removeEventListener("dispose",Yt),we(N)}function we(b){De(b),ht.remove(b)}function De(b){let N=ht.get(b).programs;N!==void 0&&(N.forEach(function(k){wt.releaseProgram(k)}),b.isShaderMaterial&&wt.releaseShaderCache(b))}this.renderBufferDirect=function(b,N,k,H,z,ct){N===null&&(N=se);let bt=z.isMesh&&z.matrixWorld.determinant()<0,Dt=ws(b,N,k,H,z);et.setMaterial(H,bt);let Ut=k.index,Gt=1;if(H.wireframe===!0){if(Ut=j.getWireframeAttribute(k),Ut===void 0)return;Gt=2}let Wt=k.drawRange,It=k.attributes.position,$t=Wt.start*Gt,re=(Wt.start+Wt.count)*Gt;ct!==null&&($t=Math.max($t,ct.start*Gt),re=Math.min(re,(ct.start+ct.count)*Gt)),Ut!==null?($t=Math.max($t,0),re=Math.min(re,Ut.count)):It!=null&&($t=Math.max($t,0),re=Math.min(re,It.count));let fe=re-$t;if(fe<0||fe===1/0)return;Qt.setup(z,H,Dt,k,Ut);let ze,te=pt;if(Ut!==null&&(ze=$.get(Ut),te=Vt,te.setIndex(ze)),z.isMesh)H.wireframe===!0?(et.setLineWidth(H.wireframeLinewidth*ue()),te.setMode(O.LINES)):te.setMode(O.TRIANGLES);else if(z.isLine){let Nt=H.linewidth;Nt===void 0&&(Nt=1),et.setLineWidth(Nt*ue()),z.isLineSegments?te.setMode(O.LINES):z.isLineLoop?te.setMode(O.LINE_LOOP):te.setMode(O.LINE_STRIP)}else z.isPoints?te.setMode(O.POINTS):z.isSprite&&te.setMode(O.TRIANGLES);if(z.isBatchedMesh)if(z._multiDrawInstances!==null)te.renderMultiDrawInstances(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount,z._multiDrawInstances);else if(q.get("WEBGL_multi_draw"))te.renderMultiDraw(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount);else{let Nt=z._multiDrawStarts,on=z._multiDrawCounts,ie=z._multiDrawCount,vn=Ut?$.get(Ut).bytesPerElement:1,Ei=ht.get(H).currentProgram.getUniforms();for(let an=0;an<ie;an++)Ei.setValue(O,"_gl_DrawID",an),te.render(Nt[an]/vn,on[an])}else if(z.isInstancedMesh)te.renderInstances($t,fe,z.count);else if(k.isInstancedBufferGeometry){let Nt=k._maxInstanceCount!==void 0?k._maxInstanceCount:1/0,on=Math.min(k.instanceCount,Nt);te.renderInstances($t,fe,on)}else te.render($t,fe)};function ce(b,N,k){b.transparent===!0&&b.side===Pn&&b.forceSinglePass===!1?(b.side=pn,b.needsUpdate=!0,Ss(b,N,k),b.side=zi,b.needsUpdate=!0,Ss(b,N,k),b.side=Pn):Ss(b,N,k)}this.compile=function(b,N,k=null){k===null&&(k=b),d=Rt.get(k),d.init(N),T.push(d),k.traverseVisible(function(z){z.isLight&&z.layers.test(N.layers)&&(d.pushLight(z),z.castShadow&&d.pushShadow(z))}),b!==k&&b.traverseVisible(function(z){z.isLight&&z.layers.test(N.layers)&&(d.pushLight(z),z.castShadow&&d.pushShadow(z))}),d.setupLights();let H=new Set;return b.traverse(function(z){if(!(z.isMesh||z.isPoints||z.isLine||z.isSprite))return;let ct=z.material;if(ct)if(Array.isArray(ct))for(let bt=0;bt<ct.length;bt++){let Dt=ct[bt];ce(Dt,k,z),H.add(Dt)}else ce(ct,k,z),H.add(ct)}),T.pop(),d=null,H},this.compileAsync=function(b,N,k=null){let H=this.compile(b,N,k);return new Promise(z=>{function ct(){if(H.forEach(function(bt){ht.get(bt).currentProgram.isReady()&&H.delete(bt)}),H.size===0){z(b);return}setTimeout(ct,10)}q.get("KHR_parallel_shader_compile")!==null?ct():setTimeout(ct,10)})};let gn=null;function Te(b){gn&&gn(b)}function Ye(){$n.stop()}function zn(){$n.start()}let $n=new ju;$n.setAnimationLoop(Te),typeof self<"u"&&$n.setContext(self),this.setAnimationLoop=function(b){gn=b,X.setAnimationLoop(b),b===null?$n.stop():$n.start()},X.addEventListener("sessionstart",Ye),X.addEventListener("sessionend",zn),this.render=function(b,N){if(N!==void 0&&N.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),X.enabled===!0&&X.isPresenting===!0&&(X.cameraAutoUpdate===!0&&X.updateCamera(N),N=X.getCamera()),b.isScene===!0&&b.onBeforeRender(_,b,N,L),d=Rt.get(b,T.length),d.init(N),T.push(d),Tt.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),K.setFromProjectionMatrix(Tt),ot=this.localClippingEnabled,Y=nt.init(this.clippingPlanes,ot),g=xt.get(b,S.length),g.init(),S.push(g),X.enabled===!0&&X.isPresenting===!0){let ct=_.xr.getDepthSensingMesh();ct!==null&&On(ct,N,-1/0,_.sortObjects)}On(b,N,0,_.sortObjects),g.finish(),_.sortObjects===!0&&g.sort(rt,vt),zt=X.enabled===!1||X.isPresenting===!1||X.hasDepthSensing()===!1,zt&&Ct.addToRenderList(g,b),this.info.render.frame++,Y===!0&&nt.beginShadows();let k=d.state.shadowsArray;ut.render(k,b,N),Y===!0&&nt.endShadows(),this.info.autoReset===!0&&this.info.reset();let H=g.opaque,z=g.transmissive;if(d.setupLights(),N.isArrayCamera){let ct=N.cameras;if(z.length>0)for(let bt=0,Dt=ct.length;bt<Dt;bt++){let Ut=ct[bt];dr(H,z,b,Ut)}zt&&Ct.render(b);for(let bt=0,Dt=ct.length;bt<Dt;bt++){let Ut=ct[bt];Ms(g,b,Ut,Ut.viewport)}}else z.length>0&&dr(H,z,b,N),zt&&Ct.render(b),Ms(g,b,N);L!==null&&(A.updateMultisampleRenderTarget(L),A.updateRenderTargetMipmap(L)),b.isScene===!0&&b.onAfterRender(_,b,N),Qt.resetDefaultState(),w=-1,M=null,T.pop(),T.length>0?(d=T[T.length-1],Y===!0&&nt.setGlobalState(_.clippingPlanes,d.state.camera)):d=null,S.pop(),S.length>0?g=S[S.length-1]:g=null};function On(b,N,k,H){if(b.visible===!1)return;if(b.layers.test(N.layers)){if(b.isGroup)k=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(N);else if(b.isLight)d.pushLight(b),b.castShadow&&d.pushShadow(b);else if(b.isSprite){if(!b.frustumCulled||K.intersectsSprite(b)){H&&Xt.setFromMatrixPosition(b.matrixWorld).applyMatrix4(Tt);let bt=Z.update(b),Dt=b.material;Dt.visible&&g.push(b,bt,Dt,k,Xt.z,null)}}else if((b.isMesh||b.isLine||b.isPoints)&&(!b.frustumCulled||K.intersectsObject(b))){let bt=Z.update(b),Dt=b.material;if(H&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),Xt.copy(b.boundingSphere.center)):(bt.boundingSphere===null&&bt.computeBoundingSphere(),Xt.copy(bt.boundingSphere.center)),Xt.applyMatrix4(b.matrixWorld).applyMatrix4(Tt)),Array.isArray(Dt)){let Ut=bt.groups;for(let Gt=0,Wt=Ut.length;Gt<Wt;Gt++){let It=Ut[Gt],$t=Dt[It.materialIndex];$t&&$t.visible&&g.push(b,bt,$t,k,Xt.z,It)}}else Dt.visible&&g.push(b,bt,Dt,k,Xt.z,null)}}let ct=b.children;for(let bt=0,Dt=ct.length;bt<Dt;bt++)On(ct[bt],N,k,H)}function Ms(b,N,k,H){let z=b.opaque,ct=b.transmissive,bt=b.transparent;d.setupLightsView(k),Y===!0&&nt.setGlobalState(_.clippingPlanes,k),H&&et.viewport(I.copy(H)),z.length>0&&bs(z,N,k),ct.length>0&&bs(ct,N,k),bt.length>0&&bs(bt,N,k),et.buffers.depth.setTest(!0),et.buffers.depth.setMask(!0),et.buffers.color.setMask(!0),et.setPolygonOffset(!1)}function dr(b,N,k,H){if((k.isScene===!0?k.overrideMaterial:null)!==null)return;d.state.transmissionRenderTarget[H.id]===void 0&&(d.state.transmissionRenderTarget[H.id]=new Mn(1,1,{generateMipmaps:!0,type:q.has("EXT_color_buffer_half_float")||q.has("EXT_color_buffer_float")?Br:_n,minFilter:jn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ae.workingColorSpace}));let ct=d.state.transmissionRenderTarget[H.id],bt=H.viewport||I;ct.setSize(bt.z,bt.w);let Dt=_.getRenderTarget();_.setRenderTarget(ct),_.getClearColor(F),J=_.getClearAlpha(),J<1&&_.setClearColor(16777215,.5),_.clear(),zt&&Ct.render(k);let Ut=_.toneMapping;_.toneMapping=ei;let Gt=H.viewport;if(H.viewport!==void 0&&(H.viewport=void 0),d.setupLightsView(H),Y===!0&&nt.setGlobalState(_.clippingPlanes,H),bs(b,k,H),A.updateMultisampleRenderTarget(ct),A.updateRenderTargetMipmap(ct),q.has("WEBGL_multisampled_render_to_texture")===!1){let Wt=!1;for(let It=0,$t=N.length;It<$t;It++){let re=N[It],fe=re.object,ze=re.geometry,te=re.material,Nt=re.group;if(te.side===Pn&&fe.layers.test(H.layers)){let on=te.side;te.side=pn,te.needsUpdate=!0,pr(fe,k,H,ze,te,Nt),te.side=on,te.needsUpdate=!0,Wt=!0}}Wt===!0&&(A.updateMultisampleRenderTarget(ct),A.updateRenderTargetMipmap(ct))}_.setRenderTarget(Dt),_.setClearColor(F,J),Gt!==void 0&&(H.viewport=Gt),_.toneMapping=Ut}function bs(b,N,k){let H=N.isScene===!0?N.overrideMaterial:null;for(let z=0,ct=b.length;z<ct;z++){let bt=b[z],Dt=bt.object,Ut=bt.geometry,Gt=H===null?bt.material:H,Wt=bt.group;Dt.layers.test(k.layers)&&pr(Dt,N,k,Ut,Gt,Wt)}}function pr(b,N,k,H,z,ct){b.onBeforeRender(_,N,k,H,z,ct),b.modelViewMatrix.multiplyMatrices(k.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),z.onBeforeRender(_,N,k,H,b,ct),z.transparent===!0&&z.side===Pn&&z.forceSinglePass===!1?(z.side=pn,z.needsUpdate=!0,_.renderBufferDirect(k,N,H,z,b,ct),z.side=zi,z.needsUpdate=!0,_.renderBufferDirect(k,N,H,z,b,ct),z.side=Pn):_.renderBufferDirect(k,N,H,z,b,ct),b.onAfterRender(_,N,k,H,z,ct)}function Ss(b,N,k){N.isScene!==!0&&(N=se);let H=ht.get(b),z=d.state.lights,ct=d.state.shadowsArray,bt=z.state.version,Dt=wt.getParameters(b,z.state,ct,N,k),Ut=wt.getProgramCacheKey(Dt),Gt=H.programs;H.environment=b.isMeshStandardMaterial?N.environment:null,H.fog=N.fog,H.envMap=(b.isMeshStandardMaterial?B:y).get(b.envMap||H.environment),H.envMapRotation=H.environment!==null&&b.envMap===null?N.environmentRotation:b.envMapRotation,Gt===void 0&&(b.addEventListener("dispose",Yt),Gt=new Map,H.programs=Gt);let Wt=Gt.get(Ut);if(Wt!==void 0){if(H.currentProgram===Wt&&H.lightsStateVersion===bt)return to(b,Dt),Wt}else Dt.uniforms=wt.getUniforms(b),b.onBeforeCompile(Dt,_),Wt=wt.acquireProgram(Dt,Ut),Gt.set(Ut,Wt),H.uniforms=Dt.uniforms;let It=H.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(It.clippingPlanes=nt.uniform),to(b,Dt),H.needsLights=gr(b),H.lightsStateVersion=bt,H.needsLights&&(It.ambientLightColor.value=z.state.ambient,It.lightProbe.value=z.state.probe,It.directionalLights.value=z.state.directional,It.directionalLightShadows.value=z.state.directionalShadow,It.spotLights.value=z.state.spot,It.spotLightShadows.value=z.state.spotShadow,It.rectAreaLights.value=z.state.rectArea,It.ltc_1.value=z.state.rectAreaLTC1,It.ltc_2.value=z.state.rectAreaLTC2,It.pointLights.value=z.state.point,It.pointLightShadows.value=z.state.pointShadow,It.hemisphereLights.value=z.state.hemi,It.directionalShadowMap.value=z.state.directionalShadowMap,It.directionalShadowMatrix.value=z.state.directionalShadowMatrix,It.spotShadowMap.value=z.state.spotShadowMap,It.spotLightMatrix.value=z.state.spotLightMatrix,It.spotLightMap.value=z.state.spotLightMap,It.pointShadowMap.value=z.state.pointShadowMap,It.pointShadowMatrix.value=z.state.pointShadowMatrix),H.currentProgram=Wt,H.uniformsList=null,Wt}function Zi(b){if(b.uniformsList===null){let N=b.currentProgram.getUniforms();b.uniformsList=Ws.seqWithValue(N.seq,b.uniforms)}return b.uniformsList}function to(b,N){let k=ht.get(b);k.outputColorSpace=N.outputColorSpace,k.batching=N.batching,k.batchingColor=N.batchingColor,k.instancing=N.instancing,k.instancingColor=N.instancingColor,k.instancingMorph=N.instancingMorph,k.skinning=N.skinning,k.morphTargets=N.morphTargets,k.morphNormals=N.morphNormals,k.morphColors=N.morphColors,k.morphTargetsCount=N.morphTargetsCount,k.numClippingPlanes=N.numClippingPlanes,k.numIntersection=N.numClipIntersection,k.vertexAlphas=N.vertexAlphas,k.vertexTangents=N.vertexTangents,k.toneMapping=N.toneMapping}function ws(b,N,k,H,z){N.isScene!==!0&&(N=se),A.resetTextureUnits();let ct=N.fog,bt=H.isMeshStandardMaterial?N.environment:null,Dt=L===null?_.outputColorSpace:L.isXRRenderTarget===!0?L.texture.colorSpace:Vi,Ut=(H.isMeshStandardMaterial?B:y).get(H.envMap||bt),Gt=H.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,Wt=!!k.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),It=!!k.morphAttributes.position,$t=!!k.morphAttributes.normal,re=!!k.morphAttributes.color,fe=ei;H.toneMapped&&(L===null||L.isXRRenderTarget===!0)&&(fe=_.toneMapping);let ze=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,te=ze!==void 0?ze.length:0,Nt=ht.get(H),on=d.state.lights;if(Y===!0&&(ot===!0||b!==M)){let Ke=b===M&&H.id===w;nt.setState(H,b,Ke)}let ie=!1;H.version===Nt.__version?(Nt.needsLights&&Nt.lightsStateVersion!==on.state.version||Nt.outputColorSpace!==Dt||z.isBatchedMesh&&Nt.batching===!1||!z.isBatchedMesh&&Nt.batching===!0||z.isBatchedMesh&&Nt.batchingColor===!0&&z.colorTexture===null||z.isBatchedMesh&&Nt.batchingColor===!1&&z.colorTexture!==null||z.isInstancedMesh&&Nt.instancing===!1||!z.isInstancedMesh&&Nt.instancing===!0||z.isSkinnedMesh&&Nt.skinning===!1||!z.isSkinnedMesh&&Nt.skinning===!0||z.isInstancedMesh&&Nt.instancingColor===!0&&z.instanceColor===null||z.isInstancedMesh&&Nt.instancingColor===!1&&z.instanceColor!==null||z.isInstancedMesh&&Nt.instancingMorph===!0&&z.morphTexture===null||z.isInstancedMesh&&Nt.instancingMorph===!1&&z.morphTexture!==null||Nt.envMap!==Ut||H.fog===!0&&Nt.fog!==ct||Nt.numClippingPlanes!==void 0&&(Nt.numClippingPlanes!==nt.numPlanes||Nt.numIntersection!==nt.numIntersection)||Nt.vertexAlphas!==Gt||Nt.vertexTangents!==Wt||Nt.morphTargets!==It||Nt.morphNormals!==$t||Nt.morphColors!==re||Nt.toneMapping!==fe||Nt.morphTargetsCount!==te)&&(ie=!0):(ie=!0,Nt.__version=H.version);let vn=Nt.currentProgram;ie===!0&&(vn=Ss(H,N,z));let Ei=!1,an=!1,$i=!1,Me=vn.getUniforms(),An=Nt.uniforms;if(et.useProgram(vn.program)&&(Ei=!0,an=!0,$i=!0),H.id!==w&&(w=H.id,an=!0),Ei||M!==b){et.buffers.depth.getReversed()?(lt.copy(b.projectionMatrix),Sp(lt),wp(lt),Me.setValue(O,"projectionMatrix",lt)):Me.setValue(O,"projectionMatrix",b.projectionMatrix),Me.setValue(O,"viewMatrix",b.matrixWorldInverse);let Bn=Me.map.cameraPosition;Bn!==void 0&&Bn.setValue(O,kt.setFromMatrixPosition(b.matrixWorld)),it.logarithmicDepthBuffer&&Me.setValue(O,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&Me.setValue(O,"isOrthographic",b.isOrthographicCamera===!0),M!==b&&(M=b,an=!0,$i=!0)}if(z.isSkinnedMesh){Me.setOptional(O,z,"bindMatrix"),Me.setOptional(O,z,"bindMatrixInverse");let Ke=z.skeleton;Ke&&(Ke.boneTexture===null&&Ke.computeBoneTexture(),Me.setValue(O,"boneTexture",Ke.boneTexture,A))}z.isBatchedMesh&&(Me.setOptional(O,z,"batchingTexture"),Me.setValue(O,"batchingTexture",z._matricesTexture,A),Me.setOptional(O,z,"batchingIdTexture"),Me.setValue(O,"batchingIdTexture",z._indirectTexture,A),Me.setOptional(O,z,"batchingColorTexture"),z._colorsTexture!==null&&Me.setValue(O,"batchingColorTexture",z._colorsTexture,A));let Jn=k.morphAttributes;if((Jn.position!==void 0||Jn.normal!==void 0||Jn.color!==void 0)&&At.update(z,k,vn),(an||Nt.receiveShadow!==z.receiveShadow)&&(Nt.receiveShadow=z.receiveShadow,Me.setValue(O,"receiveShadow",z.receiveShadow)),H.isMeshGouraudMaterial&&H.envMap!==null&&(An.envMap.value=Ut,An.flipEnvMap.value=Ut.isCubeTexture&&Ut.isRenderTargetTexture===!1?-1:1),H.isMeshStandardMaterial&&H.envMap===null&&N.environment!==null&&(An.envMapIntensity.value=N.environmentIntensity),an&&(Me.setValue(O,"toneMappingExposure",_.toneMappingExposure),Nt.needsLights&&mr(An,$i),ct&&H.fog===!0&&dt.refreshFogUniforms(An,ct),dt.refreshMaterialUniforms(An,H,W,st,d.state.transmissionRenderTarget[b.id]),Ws.upload(O,Zi(Nt),An,A)),H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&(Ws.upload(O,Zi(Nt),An,A),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&Me.setValue(O,"center",z.center),Me.setValue(O,"modelViewMatrix",z.modelViewMatrix),Me.setValue(O,"normalMatrix",z.normalMatrix),Me.setValue(O,"modelMatrix",z.matrixWorld),H.isShaderMaterial||H.isRawShaderMaterial){let Ke=H.uniformsGroups;for(let Bn=0,En=Ke.length;Bn<En;Bn++){let vr=Ke[Bn];U.update(vr,vn),U.bind(vr,vn)}}return vn}function mr(b,N){b.ambientLightColor.needsUpdate=N,b.lightProbe.needsUpdate=N,b.directionalLights.needsUpdate=N,b.directionalLightShadows.needsUpdate=N,b.pointLights.needsUpdate=N,b.pointLightShadows.needsUpdate=N,b.spotLights.needsUpdate=N,b.spotLightShadows.needsUpdate=N,b.rectAreaLights.needsUpdate=N,b.hemisphereLights.needsUpdate=N}function gr(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return R},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return L},this.setRenderTargetTextures=function(b,N,k){ht.get(b.texture).__webglTexture=N,ht.get(b.depthTexture).__webglTexture=k;let H=ht.get(b);H.__hasExternalTextures=!0,H.__autoAllocateDepthBuffer=k===void 0,H.__autoAllocateDepthBuffer||q.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),H.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(b,N){let k=ht.get(b);k.__webglFramebuffer=N,k.__useDefaultFramebuffer=N===void 0},this.setRenderTarget=function(b,N=0,k=0){L=b,R=N,E=k;let H=!0,z=null,ct=!1,bt=!1;if(b){let Ut=ht.get(b);if(Ut.__useDefaultFramebuffer!==void 0)et.bindFramebuffer(O.FRAMEBUFFER,null),H=!1;else if(Ut.__webglFramebuffer===void 0)A.setupRenderTarget(b);else if(Ut.__hasExternalTextures)A.rebindTextures(b,ht.get(b.texture).__webglTexture,ht.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){let It=b.depthTexture;if(Ut.__boundDepthTexture!==It){if(It!==null&&ht.has(It)&&(b.width!==It.image.width||b.height!==It.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");A.setupDepthRenderbuffer(b)}}let Gt=b.texture;(Gt.isData3DTexture||Gt.isDataArrayTexture||Gt.isCompressedArrayTexture)&&(bt=!0);let Wt=ht.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(Wt[N])?z=Wt[N][k]:z=Wt[N],ct=!0):b.samples>0&&A.useMultisampledRTT(b)===!1?z=ht.get(b).__webglMultisampledFramebuffer:Array.isArray(Wt)?z=Wt[k]:z=Wt,I.copy(b.viewport),G.copy(b.scissor),P=b.scissorTest}else I.copy(Et).multiplyScalar(W).floor(),G.copy(Ft).multiplyScalar(W).floor(),P=ft;if(et.bindFramebuffer(O.FRAMEBUFFER,z)&&H&&et.drawBuffers(b,z),et.viewport(I),et.scissor(G),et.setScissorTest(P),ct){let Ut=ht.get(b.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+N,Ut.__webglTexture,k)}else if(bt){let Ut=ht.get(b.texture),Gt=N||0;O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,Ut.__webglTexture,k||0,Gt)}w=-1},this.readRenderTargetPixels=function(b,N,k,H,z,ct,bt){if(!(b&&b.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Dt=ht.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&bt!==void 0&&(Dt=Dt[bt]),Dt){et.bindFramebuffer(O.FRAMEBUFFER,Dt);try{let Ut=b.texture,Gt=Ut.format,Wt=Ut.type;if(!it.textureFormatReadable(Gt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!it.textureTypeReadable(Wt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=b.width-H&&k>=0&&k<=b.height-z&&O.readPixels(N,k,H,z,Ot.convert(Gt),Ot.convert(Wt),ct)}finally{let Ut=L!==null?ht.get(L).__webglFramebuffer:null;et.bindFramebuffer(O.FRAMEBUFFER,Ut)}}},this.readRenderTargetPixelsAsync=async function(b,N,k,H,z,ct,bt){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Dt=ht.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&bt!==void 0&&(Dt=Dt[bt]),Dt){let Ut=b.texture,Gt=Ut.format,Wt=Ut.type;if(!it.textureFormatReadable(Gt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!it.textureTypeReadable(Wt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(N>=0&&N<=b.width-H&&k>=0&&k<=b.height-z){et.bindFramebuffer(O.FRAMEBUFFER,Dt);let It=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,It),O.bufferData(O.PIXEL_PACK_BUFFER,ct.byteLength,O.STREAM_READ),O.readPixels(N,k,H,z,Ot.convert(Gt),Ot.convert(Wt),0);let $t=L!==null?ht.get(L).__webglFramebuffer:null;et.bindFramebuffer(O.FRAMEBUFFER,$t);let re=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await bp(O,re,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,It),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,ct),O.deleteBuffer(It),O.deleteSync(re),ct}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(b,N=null,k=0){b.isTexture!==!0&&(wr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),N=arguments[0]||null,b=arguments[1]);let H=Math.pow(2,-k),z=Math.floor(b.image.width*H),ct=Math.floor(b.image.height*H),bt=N!==null?N.x:0,Dt=N!==null?N.y:0;A.setTexture2D(b,0),O.copyTexSubImage2D(O.TEXTURE_2D,k,0,0,bt,Dt,z,ct),et.unbindTexture()},this.copyTextureToTexture=function(b,N,k=null,H=null,z=0){b.isTexture!==!0&&(wr("WebGLRenderer: copyTextureToTexture function signature has changed."),H=arguments[0]||null,b=arguments[1],N=arguments[2],z=arguments[3]||0,k=null);let ct,bt,Dt,Ut,Gt,Wt,It,$t,re,fe=b.isCompressedTexture?b.mipmaps[z]:b.image;k!==null?(ct=k.max.x-k.min.x,bt=k.max.y-k.min.y,Dt=k.isBox3?k.max.z-k.min.z:1,Ut=k.min.x,Gt=k.min.y,Wt=k.isBox3?k.min.z:0):(ct=fe.width,bt=fe.height,Dt=fe.depth||1,Ut=0,Gt=0,Wt=0),H!==null?(It=H.x,$t=H.y,re=H.z):(It=0,$t=0,re=0);let ze=Ot.convert(N.format),te=Ot.convert(N.type),Nt;N.isData3DTexture?(A.setTexture3D(N,0),Nt=O.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(A.setTexture2DArray(N,0),Nt=O.TEXTURE_2D_ARRAY):(A.setTexture2D(N,0),Nt=O.TEXTURE_2D),O.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,N.flipY),O.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),O.pixelStorei(O.UNPACK_ALIGNMENT,N.unpackAlignment);let on=O.getParameter(O.UNPACK_ROW_LENGTH),ie=O.getParameter(O.UNPACK_IMAGE_HEIGHT),vn=O.getParameter(O.UNPACK_SKIP_PIXELS),Ei=O.getParameter(O.UNPACK_SKIP_ROWS),an=O.getParameter(O.UNPACK_SKIP_IMAGES);O.pixelStorei(O.UNPACK_ROW_LENGTH,fe.width),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,fe.height),O.pixelStorei(O.UNPACK_SKIP_PIXELS,Ut),O.pixelStorei(O.UNPACK_SKIP_ROWS,Gt),O.pixelStorei(O.UNPACK_SKIP_IMAGES,Wt);let $i=b.isDataArrayTexture||b.isData3DTexture,Me=N.isDataArrayTexture||N.isData3DTexture;if(b.isRenderTargetTexture||b.isDepthTexture){let An=ht.get(b),Jn=ht.get(N),Ke=ht.get(An.__renderTarget),Bn=ht.get(Jn.__renderTarget);et.bindFramebuffer(O.READ_FRAMEBUFFER,Ke.__webglFramebuffer),et.bindFramebuffer(O.DRAW_FRAMEBUFFER,Bn.__webglFramebuffer);for(let En=0;En<Dt;En++)$i&&O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,ht.get(b).__webglTexture,z,Wt+En),b.isDepthTexture?(Me&&O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,ht.get(N).__webglTexture,z,re+En),O.blitFramebuffer(Ut,Gt,ct,bt,It,$t,ct,bt,O.DEPTH_BUFFER_BIT,O.NEAREST)):Me?O.copyTexSubImage3D(Nt,z,It,$t,re+En,Ut,Gt,ct,bt):O.copyTexSubImage2D(Nt,z,It,$t,re+En,Ut,Gt,ct,bt);et.bindFramebuffer(O.READ_FRAMEBUFFER,null),et.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else Me?b.isDataTexture||b.isData3DTexture?O.texSubImage3D(Nt,z,It,$t,re,ct,bt,Dt,ze,te,fe.data):N.isCompressedArrayTexture?O.compressedTexSubImage3D(Nt,z,It,$t,re,ct,bt,Dt,ze,fe.data):O.texSubImage3D(Nt,z,It,$t,re,ct,bt,Dt,ze,te,fe):b.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,z,It,$t,ct,bt,ze,te,fe.data):b.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,z,It,$t,fe.width,fe.height,ze,fe.data):O.texSubImage2D(O.TEXTURE_2D,z,It,$t,ct,bt,ze,te,fe);O.pixelStorei(O.UNPACK_ROW_LENGTH,on),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,ie),O.pixelStorei(O.UNPACK_SKIP_PIXELS,vn),O.pixelStorei(O.UNPACK_SKIP_ROWS,Ei),O.pixelStorei(O.UNPACK_SKIP_IMAGES,an),z===0&&N.generateMipmaps&&O.generateMipmap(Nt),et.unbindTexture()},this.copyTextureToTexture3D=function(b,N,k=null,H=null,z=0){return b.isTexture!==!0&&(wr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),k=arguments[0]||null,H=arguments[1]||null,b=arguments[2],N=arguments[3],z=arguments[4]||0),wr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(b,N,k,H,z)},this.initRenderTarget=function(b){ht.get(b).__webglFramebuffer===void 0&&A.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?A.setTextureCube(b,0):b.isData3DTexture?A.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?A.setTexture2DArray(b,0):A.setTexture2D(b,0),et.unbindTexture()},this.resetState=function(){R=0,E=0,L=null,et.reset(),Qt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return di}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=ae._getDrawingBufferColorSpace(t),e.unpackColorSpace=ae._getUnpackColorSpace()}};var js=class extends In{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new mn,this.environmentIntensity=1,this.environmentRotation=new mn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},hs=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Kc,this.updateRanges=[],this.version=0,this.uuid=Fi()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Fi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Fi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},cn=new C,ki=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)cn.fromBufferAttribute(this,e),cn.applyMatrix4(t),this.setXYZ(e,cn.x,cn.y,cn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)cn.fromBufferAttribute(this,e),cn.applyNormalMatrix(t),this.setXYZ(e,cn.x,cn.y,cn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)cn.fromBufferAttribute(this,e),cn.transformDirection(t),this.setXYZ(e,cn.x,cn.y,cn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=Qn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=xe(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=xe(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=xe(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=xe(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=xe(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Qn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Qn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Qn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Qn(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=xe(e,this.array),n=xe(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=xe(e,this.array),n=xe(n,this.array),s=xe(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=xe(e,this.array),n=xe(n,this.array),s=xe(s,this.array),r=xe(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Ce(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};var pl=class extends un{constructor(t=null,e=1,n=1,s,r,o,a,c,h=nn,l=nn,u,f){super(null,o,a,c,h,l,s,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Zo=class extends Ce{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Bs=new ee,Lu=new ee,So=[],Du=new Wn,xv=new ee,br=new Ie,Sr=new ni,$o=class extends Ie{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Zo(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,xv)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Wn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Bs),Du.copy(t.boundingBox).applyMatrix4(Bs),this.boundingBox.union(Du)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ni),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Bs),Sr.copy(t.boundingSphere).applyMatrix4(Bs),this.boundingSphere.union(Sr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(br.geometry=this.geometry,br.material=this.material,br.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Sr.copy(this.boundingSphere),Sr.applyMatrix4(n),t.ray.intersectsSphere(Sr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Bs),Lu.multiplyMatrices(n,Bs),br.matrixWorld=Lu,br.raycast(t,So);for(let o=0,a=So.length;o<a;o++){let c=So[o];c.instanceId=r,c.object=this,e.push(c)}So.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Zo(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new pl(new Float32Array(s*this.count),s,this.count,kl,ti));let r=this.morphTexture.source.data.data,o=0;for(let h=0;h<n.length;h++)o+=n[h];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*t;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var ml=class extends cs{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new de(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Uu=new ee,gl=new Bo,wo=new ni,To=new C,Fr=class extends In{constructor(t=new ye,e=new ml){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),wo.copy(n.boundingSphere),wo.applyMatrix4(s),wo.radius+=r,t.ray.intersectsSphere(wo)===!1)return;Uu.copy(s).invert(),gl.copy(t.ray).applyMatrix4(Uu);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,h=n.index,u=n.attributes.position;if(h!==null){let f=Math.max(0,o.start),p=Math.min(h.count,o.start+o.count);for(let v=f,x=p;v<x;v++){let g=h.getX(v);To.fromBufferAttribute(u,g),Nu(To,g,c,s,t,e,this)}}else{let f=Math.max(0,o.start),p=Math.min(u.count,o.start+o.count);for(let v=f,x=p;v<x;v++)To.fromBufferAttribute(u,v),Nu(To,v,c,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Nu(i,t,e,n,s,r,o){let a=gl.distanceSqToPoint(i);if(a<e){let c=new C;gl.closestPointToPoint(i,c),c.applyMatrix4(n);let h=s.ray.origin.distanceTo(c);if(h<s.near||h>s.far)return;r.push({distance:h,distanceToRay:Math.sqrt(a),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Ln=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,c=r-1,h;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),h=n[s]-o,h<0)a=s+1;else if(h>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);let l=n[s],f=n[s+1]-l,p=(o-l)/f;return(s+p)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=e||(o.isVector2?new Pt:new C);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){let n=new C,s=[],r=[],o=[],a=new C,c=new ee;for(let p=0;p<=t;p++){let v=p/t;s[p]=this.getTangentAt(v,new C)}r[0]=new C,o[0]=new C;let h=Number.MAX_VALUE,l=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);l<=h&&(h=l,n.set(1,0,0)),u<=h&&(h=u,n.set(0,1,0)),f<=h&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let p=1;p<=t;p++){if(r[p]=r[p-1].clone(),o[p]=o[p-1].clone(),a.crossVectors(s[p-1],s[p]),a.length()>Number.EPSILON){a.normalize();let v=Math.acos(Ze(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(c.makeRotationAxis(a,v))}o[p].crossVectors(s[p],r[p])}if(e===!0){let p=Math.acos(Ze(r[0].dot(r[t]),-1,1));p/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(p=-p);for(let v=1;v<=t;v++)r[v].applyMatrix4(c.makeRotationAxis(s[v],p*v)),o[v].crossVectors(s[v],r[v])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},zr=class extends Ln{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new Pt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(a),h=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let l=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=c-this.aX,p=h-this.aY;c=f*l-p*u+this.aX,h=f*u+p*l+this.aY}return n.set(c,h)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},vl=class extends zr{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function ql(){let i=0,t=0,e=0,n=0;function s(r,o,a,c){i=r,t=a,e=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,h){s(o,a,h*(a-r),h*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,h,l,u){let f=(o-r)/h-(a-r)/(h+l)+(a-o)/l,p=(a-o)/l-(c-o)/(l+u)+(c-a)/u;f*=l,p*=l,s(o,a,f,p)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var Ao=new C,uc=new ql,fc=new ql,dc=new ql,xl=class extends Ln{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new C){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let h,l;this.closed||a>0?h=s[(a-1)%r]:(Ao.subVectors(s[0],s[1]).add(s[0]),h=Ao);let u=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?l=s[(a+2)%r]:(Ao.subVectors(s[r-1],s[r-2]).add(s[r-1]),l=Ao),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,v=Math.pow(h.distanceToSquared(u),p),x=Math.pow(u.distanceToSquared(f),p),g=Math.pow(f.distanceToSquared(l),p);x<1e-4&&(x=1),v<1e-4&&(v=x),g<1e-4&&(g=x),uc.initNonuniformCatmullRom(h.x,u.x,f.x,l.x,v,x,g),fc.initNonuniformCatmullRom(h.y,u.y,f.y,l.y,v,x,g),dc.initNonuniformCatmullRom(h.z,u.z,f.z,l.z,v,x,g)}else this.curveType==="catmullrom"&&(uc.initCatmullRom(h.x,u.x,f.x,l.x,this.tension),fc.initCatmullRom(h.y,u.y,f.y,l.y,this.tension),dc.initCatmullRom(h.z,u.z,f.z,l.z,this.tension));return n.set(uc.calc(c),fc.calc(c),dc.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new C().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Fu(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,c=i*a;return(2*e-2*n+r+o)*c+(-3*e+3*n-2*r-o)*a+r*i+e}function yv(i,t){let e=1-i;return e*e*t}function _v(i,t){return 2*(1-i)*i*t}function Mv(i,t){return i*i*t}function Er(i,t,e,n){return yv(i,t)+_v(i,e)+Mv(i,n)}function bv(i,t){let e=1-i;return e*e*e*t}function Sv(i,t){let e=1-i;return 3*e*e*i*t}function wv(i,t){return 3*(1-i)*i*i*t}function Tv(i,t){return i*i*i*t}function Rr(i,t,e,n,s){return bv(i,t)+Sv(i,e)+wv(i,n)+Tv(i,s)}var Jo=class extends Ln{constructor(t=new Pt,e=new Pt,n=new Pt,s=new Pt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new Pt){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Rr(t,s.x,r.x,o.x,a.x),Rr(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},yl=class extends Ln{constructor(t=new C,e=new C,n=new C,s=new C){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new C){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Rr(t,s.x,r.x,o.x,a.x),Rr(t,s.y,r.y,o.y,a.y),Rr(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ko=class extends Ln{constructor(t=new Pt,e=new Pt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Pt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Pt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},_l=class extends Ln{constructor(t=new C,e=new C){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new C){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new C){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Qo=class extends Ln{constructor(t=new Pt,e=new Pt,n=new Pt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Pt){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Er(t,s.x,r.x,o.x),Er(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ml=class extends Ln{constructor(t=new C,e=new C,n=new C){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new C){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Er(t,s.x,r.x,o.x),Er(t,s.y,r.y,o.y),Er(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},jo=class extends Ln{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Pt){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],h=s[o],l=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(Fu(a,c.x,h.x,l.x,u.x),Fu(a,c.y,h.y,l.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new Pt().fromArray(s))}return this}},zu=Object.freeze({__proto__:null,ArcCurve:vl,CatmullRomCurve3:xl,CubicBezierCurve:Jo,CubicBezierCurve3:yl,EllipseCurve:zr,LineCurve:Ko,LineCurve3:_l,QuadraticBezierCurve:Qo,QuadraticBezierCurve3:Ml,SplineCurve:jo}),bl=class extends Ln{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new zu[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],c=a.getLength(),h=c===0?0:1-o/c;return a.getPointAt(h,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,c=o.getPoints(a);for(let h=0;h<c.length;h++){let l=c[h];n&&n.equals(l)||(e.push(l),n=l)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new zu[s.type]().fromJSON(s))}return this}},Or=class extends bl{constructor(t){super(),this.type="Path",this.currentPoint=new Pt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Ko(this.currentPoint.clone(),new Pt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new Qo(this.currentPoint.clone(),new Pt(t,e),new Pt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let a=new Jo(this.currentPoint.clone(),new Pt(t,e),new Pt(n,s),new Pt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new jo(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,c){let h=this.currentPoint.x,l=this.currentPoint.y;return this.absellipse(t+h,e+l,n,s,r,o,a,c),this}absellipse(t,e,n,s,r,o,a,c){let h=new zr(t,e,n,s,r,o,a,c);if(this.curves.length>0){let u=h.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(h);let l=h.getPoint(1);return this.currentPoint.copy(l),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},us=class i extends ye{constructor(t=[new Pt(0,-.5),new Pt(.5,0),new Pt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=Ze(s,0,Math.PI*2);let r=[],o=[],a=[],c=[],h=[],l=1/e,u=new C,f=new Pt,p=new C,v=new C,x=new C,g=0,d=0;for(let S=0;S<=t.length-1;S++)switch(S){case 0:g=t[S+1].x-t[S].x,d=t[S+1].y-t[S].y,p.x=d*1,p.y=-g,p.z=d*0,x.copy(p),p.normalize(),c.push(p.x,p.y,p.z);break;case t.length-1:c.push(x.x,x.y,x.z);break;default:g=t[S+1].x-t[S].x,d=t[S+1].y-t[S].y,p.x=d*1,p.y=-g,p.z=d*0,v.copy(p),p.x+=x.x,p.y+=x.y,p.z+=x.z,p.normalize(),c.push(p.x,p.y,p.z),x.copy(v)}for(let S=0;S<=e;S++){let T=n+S*l*s,_=Math.sin(T),D=Math.cos(T);for(let R=0;R<=t.length-1;R++){u.x=t[R].x*_,u.y=t[R].y,u.z=t[R].x*D,o.push(u.x,u.y,u.z),f.x=S/e,f.y=R/(t.length-1),a.push(f.x,f.y);let E=c[3*R+0]*_,L=c[3*R+1],w=c[3*R+0]*D;h.push(E,L,w)}}for(let S=0;S<e;S++)for(let T=0;T<t.length-1;T++){let _=T+S*t.length,D=_,R=_+t.length,E=_+t.length+1,L=_+1;r.push(D,R,L),r.push(E,L,R)}this.setIndex(r),this.setAttribute("position",new ne(o,3)),this.setAttribute("uv",new ne(a,2)),this.setAttribute("normal",new ne(h,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}},ta=class i extends us{constructor(t=1,e=1,n=4,s=8){let r=new Or;r.absarc(0,-e/2,t,Math.PI*1.5,0),r.absarc(0,e/2,t,0,Math.PI*.5),super(r.getPoints(n),s),this.type="CapsuleGeometry",this.parameters={radius:t,length:e,capSegments:n,radialSegments:s}}static fromJSON(t){return new i(t.radius,t.length,t.capSegments,t.radialSegments)}};var Dn=class i extends ye{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let h=this;s=Math.floor(s),r=Math.floor(r);let l=[],u=[],f=[],p=[],v=0,x=[],g=n/2,d=0;S(),o===!1&&(t>0&&T(!0),e>0&&T(!1)),this.setIndex(l),this.setAttribute("position",new ne(u,3)),this.setAttribute("normal",new ne(f,3)),this.setAttribute("uv",new ne(p,2));function S(){let _=new C,D=new C,R=0,E=(e-t)/n;for(let L=0;L<=r;L++){let w=[],M=L/r,I=M*(e-t)+t;for(let G=0;G<=s;G++){let P=G/s,F=P*c+a,J=Math.sin(F),V=Math.cos(F);D.x=I*J,D.y=-M*n+g,D.z=I*V,u.push(D.x,D.y,D.z),_.set(J,E,V).normalize(),f.push(_.x,_.y,_.z),p.push(P,1-M),w.push(v++)}x.push(w)}for(let L=0;L<s;L++)for(let w=0;w<r;w++){let M=x[w][L],I=x[w+1][L],G=x[w+1][L+1],P=x[w][L+1];(t>0||w!==0)&&(l.push(M,I,P),R+=3),(e>0||w!==r-1)&&(l.push(I,G,P),R+=3)}h.addGroup(d,R,0),d+=R}function T(_){let D=v,R=new Pt,E=new C,L=0,w=_===!0?t:e,M=_===!0?1:-1;for(let G=1;G<=s;G++)u.push(0,g*M,0),f.push(0,M,0),p.push(.5,.5),v++;let I=v;for(let G=0;G<=s;G++){let F=G/s*c+a,J=Math.cos(F),V=Math.sin(F);E.x=w*V,E.y=g*M,E.z=w*J,u.push(E.x,E.y,E.z),f.push(0,M,0),R.x=J*.5+.5,R.y=V*.5*M+.5,p.push(R.x,R.y),v++}for(let G=0;G<s;G++){let P=D+G,F=I+G;_===!0?l.push(F,F+1,P):l.push(F+1,F,P),L+=3}h.addGroup(d,L,_===!0?1:2),d+=L}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ea=class i extends Dn{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var fs=class i extends ye{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),h=0,l=[],u=new C,f=new C,p=[],v=[],x=[],g=[];for(let d=0;d<=n;d++){let S=[],T=d/n,_=0;d===0&&o===0?_=.5/e:d===n&&c===Math.PI&&(_=-.5/e);for(let D=0;D<=e;D++){let R=D/e;u.x=-t*Math.cos(s+R*r)*Math.sin(o+T*a),u.y=t*Math.cos(o+T*a),u.z=t*Math.sin(s+R*r)*Math.sin(o+T*a),v.push(u.x,u.y,u.z),f.copy(u).normalize(),x.push(f.x,f.y,f.z),g.push(R+_,1-T),S.push(h++)}l.push(S)}for(let d=0;d<n;d++)for(let S=0;S<e;S++){let T=l[d][S+1],_=l[d][S],D=l[d+1][S],R=l[d+1][S+1];(d!==0||o>0)&&p.push(T,_,R),(d!==n-1||c<Math.PI)&&p.push(_,D,R)}this.setIndex(p),this.setAttribute("position",new ne(v,3)),this.setAttribute("normal",new ne(x,3)),this.setAttribute("uv",new ne(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var na=class extends qn{static get type(){return"RawShaderMaterial"}constructor(t){super(t),this.isRawShaderMaterial=!0}};function Eo(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Av(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var tr=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Sl=class extends tr{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Oh,endingEnd:Oh}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Bh:r=t,a=2*e-n;break;case kh:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Bh:o=t,c=2*n-e;break;case kh:o=1,c=n+s[1]-s[0];break;default:o=t-1,c=e}let h=(n-e)*.5,l=this.valueSize;this._weightPrev=h/(e-a),this._weightNext=h/(c-n),this._offsetPrev=r*l,this._offsetNext=o*l}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,h=c-a,l=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,p=this._weightNext,v=(n-e)/(s-e),x=v*v,g=x*v,d=-f*g+2*f*x-f*v,S=(1+f)*g+(-1.5-2*f)*x+(-.5+f)*v+1,T=(-1-p)*g+(1.5+p)*x+.5*v,_=p*g-p*x;for(let D=0;D!==a;++D)r[D]=d*o[l+D]+S*o[h+D]+T*o[c+D]+_*o[u+D];return r}},wl=class extends tr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,h=c-a,l=(n-e)/(s-e),u=1-l;for(let f=0;f!==a;++f)r[f]=o[h+f]*u+o[c+f]*l;return r}},Tl=class extends tr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Xn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Eo(e,this.TimeBufferType),this.values=Eo(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Eo(t.times,Array),values:Eo(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Tl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new wl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Sl(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Do:e=this.InterpolantFactoryMethodDiscrete;break;case Jc:e=this.InterpolantFactoryMethodLinear;break;case Fa:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Do;case this.InterpolantFactoryMethodLinear:return Jc;case this.InterpolantFactoryMethodSmooth:return Fa}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(s!==void 0&&Av(s))for(let a=0,c=s.length;a!==c;++a){let h=s[a];if(isNaN(h)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,h),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Fa,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,h=t[a],l=t[a+1];if(h!==l&&(a!==1||h!==t[0]))if(s)c=!0;else{let u=a*n,f=u-n,p=u+n;for(let v=0;v!==n;++v){let x=e[u+v];if(x!==e[f+v]||x!==e[p+v]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let u=a*n,f=o*n;for(let p=0;p!==n;++p)e[f+p]=e[u+p]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,c=o*n,h=0;h!==n;++h)e[c+h]=e[a+h];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};Xn.prototype.TimeBufferType=Float32Array;Xn.prototype.ValueBufferType=Float32Array;Xn.prototype.DefaultInterpolation=Jc;var ds=class extends Xn{constructor(t,e,n){super(t,e,n)}};ds.prototype.ValueTypeName="bool";ds.prototype.ValueBufferType=Array;ds.prototype.DefaultInterpolation=Do;ds.prototype.InterpolantFactoryMethodLinear=void 0;ds.prototype.InterpolantFactoryMethodSmooth=void 0;var Al=class extends Xn{};Al.prototype.ValueTypeName="color";var El=class extends Xn{};El.prototype.ValueTypeName="number";var Rl=class extends tr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-e)/(s-e),h=t*a;for(let l=h+a;h!==l;h+=4)Ae.slerpFlat(r,0,o,h-a,o,h,c);return r}},ia=class extends Xn{InterpolantFactoryMethodLinear(t){return new Rl(this.times,this.values,this.getValueSize(),t)}};ia.prototype.ValueTypeName="quaternion";ia.prototype.InterpolantFactoryMethodSmooth=void 0;var ps=class extends Xn{constructor(t,e,n){super(t,e,n)}};ps.prototype.ValueTypeName="string";ps.prototype.ValueBufferType=Array;ps.prototype.DefaultInterpolation=Do;ps.prototype.InterpolantFactoryMethodLinear=void 0;ps.prototype.InterpolantFactoryMethodSmooth=void 0;var Cl=class extends Xn{};Cl.prototype.ValueTypeName="vector";var Pl=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,c,h=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(l){a++,r===!1&&s.onStart!==void 0&&s.onStart(l,o,a),r=!0},this.itemEnd=function(l){o++,s.onProgress!==void 0&&s.onProgress(l,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(l){s.onError!==void 0&&s.onError(l)},this.resolveURL=function(l){return c?c(l):l},this.setURLModifier=function(l){return c=l,this},this.addHandler=function(l,u){return h.push(l,u),this},this.removeHandler=function(l){let u=h.indexOf(l);return u!==-1&&h.splice(u,2),this},this.getHandler=function(l){for(let u=0,f=h.length;u<f;u+=2){let p=h[u],v=h[u+1];if(p.global&&(p.lastIndex=0),p.test(l))return v}return null}}},Ev=new Pl,Il=class{constructor(t){this.manager=t!==void 0?t:Ev,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};Il.DEFAULT_MATERIAL_NAME="__DEFAULT";var Xl="\\[\\]\\.:\\/",Rv=new RegExp("["+Xl+"]","g"),Yl="[^"+Xl+"]",Cv="[^"+Xl.replace("\\.","")+"]",Pv=/((?:WC+[\/:])*)/.source.replace("WC",Yl),Iv=/(WCOD+)?/.source.replace("WCOD",Cv),Lv=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Yl),Dv=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Yl),Uv=new RegExp("^"+Pv+Iv+Lv+Dv+"$"),Nv=["material","materials","bones","map"],Ll=class{constructor(t,e,n){let s=n||Re.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Re=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Rv,"")}static parseTrackName(t){let e=Uv.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Nv.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=n(a.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let h=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let l=0;l<t.length;l++)if(t[l].name===h){h=l;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(h!==void 0){if(t[h]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[h]}}let o=t[s];if(o===void 0){let h=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+h+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Re.Composite=Ll;Re.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Re.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Re.prototype.GetterByBindingType=[Re.prototype._getValue_direct,Re.prototype._getValue_array,Re.prototype._getValue_arrayElement,Re.prototype._getValue_toArray];Re.prototype.SetterByBindingTypeAndVersioning=[[Re.prototype._setValue_direct,Re.prototype._setValue_direct_setNeedsUpdate,Re.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Re.prototype._setValue_array,Re.prototype._setValue_array_setNeedsUpdate,Re.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Re.prototype._setValue_arrayElement,Re.prototype._setValue_arrayElement_setNeedsUpdate,Re.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Re.prototype._setValue_fromArray,Re.prototype._setValue_fromArray_setNeedsUpdate,Re.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Hx=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Dl}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Dl);var vi=`precision highp float; precision highp int; precision highp sampler2DArray; precision highp sampler3D; precision highp sampler2DShadow;
#define PI 3.14159265
float h11(float p){ p=fract(p*.1031); p*=p+33.33; p*=p+p; return fract(p); }
float h21(vec2 p){ vec3 q=fract(vec3(p.xyx)*.1031); q+=dot(q,q.yzx+33.33); return fract((q.x+q.y)*q.z); }
vec2 h22(vec2 p){ vec3 q=fract(vec3(p.xyx)*vec3(.1031,.1030,.0973)); q+=dot(q,q.yzx+33.33); return fract((q.xx+q.yz)*q.zy); }
float vn(vec2 p,float per){ vec2 i=floor(p),f=fract(p),u=f*f*(3.-2.*f); return mix(mix(h21(mod(i,per)),h21(mod(i+vec2(1.,0.),per)),u.x),mix(h21(mod(i+vec2(0.,1.),per)),h21(mod(i+vec2(1.,1.),per)),u.x),u.y); }
float fb(vec2 p,float per,int n){ float a=.5,s=0.; for(int i=0;i<n;i++){ s+=a*vn(p,per); p*=2.; per*=2.; a*=.5; } return s; }
vec2 eq(vec3 d){ return vec2(atan(d.x,-d.z)/(2.*PI)+.5,acos(clamp(d.y,-1.,1.))/PI); }
`,rf="in vec3 position; void main(){ gl_Position=vec4(position.xy,0.,1.); }",Fv=`vec3 vor(vec2 p,float per){ vec2 i=floor(p),f=fract(p); float d1=9.,d2=9.,id=0.; for(int y=-1;y<=1;y++) for(int x=-1;x<=1;x++){ vec2 g=vec2(x,y),c=mod(i+g,per),r=g+h22(c+7.3)-f; float d=dot(r,r); if(d<d1){ d2=d1; d1=d; id=h21(c+3.1); } else if(d<d2) d2=d; } return vec3(sqrt(d1),sqrt(d2),id); }
vec4 blocks(vec2 p,vec2 s,float cols,float rows,float seed){ float row=floor(p.y/s.y),rr=mod(row,rows),x=p.x/s.x+.5*mod(rr,2.),k=floor(x); vec2 q=vec2(fract(x)*s.x,fract(p.y/s.y)*s.y); float e=min(min(q.x,s.x-q.x),min(q.y,s.y-q.y)); return vec4(e,h21(vec2(rr,mod(k,cols))+seed),q); }
`,of=[2,1.88,4,3.44,3.1,3,4.08,5.12,4,4,2.4,.68,1.44,40,2,4],zv=["a=.82+.36*fb(p*8.,16.,4); h=vn(p*40.,80.)*.001;","vec4 b=blocks(p,vec2(.235,.0783),8.,24.,2.); float j=smoothstep(.003,.008,b.x); a=mix(1.5,.72+.56*b.y,j)*(.85+.3*vn(p*60.,112.8)); h=j*.006+(b.y-.5)*.002;","a=.86+.28*fb(p*1.5,6.,5); a*=mix(1.,.72,smoothstep(.60,.66,fb(p*2.+3.,8.,5))*.6); h=fb(p*12.,48.,4)*.004;","vec4 b=blocks(p,vec2(.86,.43),4.,8.,5.); float j=smoothstep(.002,.011,b.x); a=mix(.52,.82+.32*b.y,j)*(.8+.4*fb(p*8.,27.52,4)); h=j*.008;","float e=abs(fract(p.y/1.55)-.5)*1.55; float e2=abs(fract(p.x/1.55)-.5)*1.55; float j=smoothstep(.772,.764,max(e,e2)); a=mix(.6,1.,j)*(.82+.36*fb(p*4.,12.4,5)); h=j*.006;","a=.74+.5*fb(vec2(p.x*4.,p.y*2.),12.,5); h=fb(p*20.,60.,3)*.003;","vec4 b=blocks(p,vec2(1.02,.408),4.,10.,7.); float j=smoothstep(0.,.006,b.x); a=mix(.62,.84+.28*b.y,j)*(.78+.44*fb(p*7.,28.56,4)); h=j*.005;","vec4 b=blocks(p,vec2(1.28,.64),4.,8.,9.); float j=smoothstep(.004,.030,b.x); a=mix(.24,.84+.28*b.y,j)*(.78+.44*fb(p*7.,35.84,4)); h=j*.030;","float row=floor(p.y/.5),n=h11(row*3.7+1.)>.5?5.:4.,L=4./n,x=p.x+h11(row*9.1+2.)*L,k=floor(x/L); vec2 q=vec2(x-k*L,p.y-row*.5); float e=min(min(q.x,L-q.x),min(q.y,.5-q.y))-(vn(p*30.,120.)-.5)*.006, id=h21(vec2(row,mod(k,n))+4.),j=smoothstep(0.,.010,e-.002); vec3 g=vor(p*90.,360.); a=.80+.42*g.z; a*=mix(.78,1.12,h11(id*31.))*(.78+.44*fb(p*3.,12.,5)); vec3 v=vor(p*2.75,11.); float gm=smoothstep(.040,.030,v.x)*step(.4,v.z); a=mix(a,.28+.6*step(.86,v.z),gm*.8); a=mix(.16,a*mix(.72,1.,smoothstep(0.,.03,e)),j); h=(j-1.)*.007+(id-.5)*.002+(vn(p*60.,240.)-.5)*.0016+(vn(p*7.,28.)-.5)*.002;","vec3 g=vor(p*70.,280.); float s=1.-smoothstep(.2,.6,g.x); a=.62+1.0*s*g.z*g.z+.3*vn(p*110.,440.); a*=.72+.6*fb(p*2.,8.,5); float ck=smoothstep(.006,.002,abs(fb(p*1.5+2.,6.,5)-.47))*smoothstep(.45,.6,vn(p,4.)); a*=1.-.7*ck; h=s*.004*g.z+(fb(p*8.,32.,4)-.5)*.004;","vec4 b=blocks(p,vec2(.3,.1333),8.,18.,3.); a=.7+.6*b.y; a*=smoothstep(0.,.006,b.x)*.5+.5; h=b.w*.05;","float s=fract(p.y/.085); a=(.62+.38*smoothstep(0.,.35,s)*smoothstep(1.,.75,s))*1.05; h=sin(s*PI)*.012;","a=1.;h=0.;","","float n1=vn(p*26.,52.),n2=vn(p*41.,82.); a=.4+1.5*n1*n2+.5*smoothstep(.62,.72,n1); h=n1*.04;","a=.94+.10*fb(p*2.,8.,5); h=fb(p*2.,8.,4)*.05+fb(p*14.,56.,3)*.006;"],af=i=>vi+Fv+`out vec4 o; const float M=${of[i].toFixed(3)}; `+(i===13?"void main(){ vec2 p=gl_FragCoord.xy/512.; o=vec4(fb(p*8.+3.,8.,6),fb(p*16.+9.,16.,6),fb(p*32.+5.,32.,5),fb(p*8.+40.,8.,6)); }":`
void at(vec2 p,out float a,out float h){ a=1.;h=0.; ${zv[i]} }
void main(){ vec2 p=gl_FragCoord.xy/512.*M; float a,h,a1,hx,hy; at(p,a,h); float e=M/512.; at(p+vec2(e,0.),a1,hx); at(p+vec2(0.,e),a1,hy); o=vec4(clamp(a*.5,0.,1.),clamp(vec2(h-hx,h-hy)/e*.7,-1.,1.)*.5+.5,clamp(h*60.+.5,0.,1.)); }`),cf=vi+`uniform vec3 S; uniform float night,mood; out vec4 o;
vec3 sky(vec3 d){ float y=max(d.y,0.),mu=max(dot(d,S),0.); vec2 q=d.xz/(y+.16); float n=fb(q*.9+vec2(3.7,1.2),4096.,5)+.35*fb(q*3.1+9.,4096.,3),cl=smoothstep(.50,.86,n)*smoothstep(0.,.10,y);
  if(night>.5){ vec3 c=mix(vec3(.060,.041,.030),vec3(.0065,.0085,.0165),pow(clamp(y*1.5,0.,1.),.45)); if(mood>.5&&mood<1.5) return mix(vec3(.085,.062,.048),vec3(.050,.040,.036),y)*(.8+.4*n); return mix(c,vec3(.034,.027,.025),cl*(mood>1.5?.2:.75)); }
  if(mood>1.5){ vec3 c=mix(vec3(.62,.70,.78),vec3(.11,.24,.52),pow(clamp(y*1.2,0.,1.),.55)); c+=vec3(1.,.86,.62)*(.25*pow(mu,6.)+.9*pow(mu,60.)); float k=smoothstep(.62,.92,n)*smoothstep(.02,.2,y); return mix(c,vec3(1.05,1.02,.98)*(1.15-.45*smoothstep(.8,1.15,n)),k*.85); }
  if(mood>.5) return mix(vec3(.62,.63,.66),vec3(.46,.48,.53),smoothstep(0.,.8,y))*(.82+.34*n)+vec3(.10,.06,.03)*pow(mu,4.);
  vec3 c=mix(vec3(.50,.47,.46),vec3(.085,.135,.25),sqrt(clamp(y*1.35,0.,1.))); c+=vec3(1.,.50,.20)*(.55*pow(mu,5.)+1.6*pow(mu,40.))*exp(-y*2.6); vec3 lit=mix(vec3(.13,.145,.185),vec3(.95,.50,.30),smoothstep(.1,.98,dot(d,S))*exp(-y*1.4))*(1.2-.5*smoothstep(.75,1.1,n)); return mix(c,lit,cl*.88); }
uniform vec2 res; uniform float street;
void main(){ vec2 u=gl_FragCoord.xy/res; float ph=(u.x-.5)*2.*PI,th=u.y*PI; vec3 d=vec3(sin(ph)*sin(th),cos(th),-cos(ph)*sin(th)); vec3 c=sky(vec3(d.x,street>.5?d.y:abs(d.y),d.z));
  if(street>.5){ float wd=1e5; if(d.x>1e-4) wd=9./d.x; if(d.x<-1e-4) wd=37./-d.x; float hy=1.+d.y*wd,hz=d.z*wd,tall=15.5+3.*h11(floor(hz/11.)+2.);
    if(hy<tall&&abs(hz)<230.&&d.y>-.02){ float id=h21(floor(vec2(hz/3.,hy/3.6))); if(night>.5){ c=mix(vec3(.014,.012,.011),vec3(.05,.035,.02),step(.8,id))+vec3(.42,.29,.17)*smoothstep(4.2,2.5,hy)*(.35+.65*id); c=mix(c,vec3(.055,.04,.03),1.-exp(-abs(hz)*.007)); } else { c=mix(vec3(.055,.056,.062),vec3(.10,.102,.112),id)*(mood>1.5?2.2:1.); if(d.x<0.&&mood!=1.) c+=vec3(.95,.52,.26)*.55*smoothstep(mood>1.5?3.:10.,13.,hy); c=mix(c,vec3(.42,.39,.38),1.-exp(-abs(hz)*.006)); } }
    if(d.y<0.){ vec3 g=night>.5?vec3(.030,.023,.016):vec3(.082,.080,.082); if(mood>.5) g*=mood>1.5?2.2:3.6; c=mix(c,g,smoothstep(0.,.05,-d.y)); } }
  o=vec4(sqrt(clamp(c,0.,4.)*.25),1.); }`,lf=vi+"uniform sampler2D env; out vec4 o; void main(){ int i=int(gl_FragCoord.x); vec3 n=i==0?vec3(1,0,0):i==1?vec3(-1,0,0):i==2?vec3(0,1,0):i==3?vec3(0,-1,0):i==4?vec3(0,0,1):vec3(0,0,-1); vec3 c=vec3(0.); for(int k=0;k<48;k++){ float y=1.-(float(k)+.5)/24.,r=sqrt(1.-y*y),a=float(k)*2.39996; vec3 d=normalize(n*1.001+vec3(r*cos(a),y,r*sin(a))); vec3 e=textureLod(env,eq(d),3.).rgb; c+=e*e*4.; } o=vec4(sqrt(c/48.*.25),1.); }",Gi=vi+`uniform vec3 cam,S,SUN,amb[6]; uniform float night,snow,fogk,cl; uniform vec4 key,area; uniform sampler2D shade; uniform sampler2D env; uniform sampler2DShadow near; uniform mat4 mn; uniform sampler3D vol; uniform sampler2DArray tiles;
vec3 ambient(vec3 N){ vec3 q=N*N; return q.x*(N.x>0.?amb[0]:amb[1])+q.y*(N.y>0.?amb[2]:amb[3])+q.z*(N.z>0.?amb[4]:amb[5]); }
vec3 envAt(vec3 d,float l){ vec3 e=textureLod(env,eq(d),l).rgb; return e*e*4.; }
float nearS(vec3 P){ vec4 q=mn*vec4(P,1.); vec3 c=q.xyz*.5+.5; if(any(lessThan(c.xy,vec2(.01)))||any(greaterThan(c.xy,vec2(.99)))) return 1.; float e=1.2/512.; c.z-=.0016; return (texture(near,c+vec3(e,e*.4,0.))+texture(near,c+vec3(-e*.4,e,0.))+texture(near,c+vec3(-e,-e*.4,0.))+texture(near,c+vec3(e*.4,-e,0.)))*.25; }
float sunS(vec3 P){ if(night>.5) return nearS(P); vec2 u=(P.xz-area.xz)/(area.yw-area.xz); vec2 s=texture(shade,u).rg; float h=s.r*25.5,b=.18+h*.035; return smoothstep(-b,b,P.y-h+.12)*mix(s.g,1.,smoothstep(3.,5.,P.y))*nearS(P); }
float portic(vec3 P,vec3 N){ if(P.x<2.4||P.x>9.4||abs(P.z+4.3)>13.6||P.y>14.6) return 1.; vec3 u=(P+N*.22-vec3(2.4,0.,-17.9))/vec3(7.,14.4,27.2); vec4 t=texture(vol,u); float l=clamp(t.a+2.*dot((t.rgb-.5)/.8,N),.03,1.),e=smoothstep(2.4,3.8,P.x)*smoothstep(13.6,12.6,abs(P.z+4.3))*smoothstep(14.6,13.6,P.y); return mix(1.,pow(min(1.,l/(.93+.07*N.y)),1.9),e); }
vec3 lampOne(vec3 q,vec3 P,vec3 N,vec3 V,vec3 al,float sp,float sh){ vec3 D=q-P; float d2=dot(D,D); vec3 L=D/sqrt(d2); float s=distance(q,key.xyz)<.5?mix(1.,sh,key.w):1.; float nl=max(dot(N,L),0.); vec3 r=al*nl; if(sp>0.){ float nh=max(dot(N,normalize(V+L)),0.); r+=sp*pow(nh,sp*260.+30.)*nl*(sp*9.); } return vec3(80.,64.,44.)/(d2+1.)*smoothstep(.05,.55,L.y)*s*r/PI; }
vec3 lamps(vec3 P,vec3 N,vec3 V,vec3 al,float sp,float sh){ float a=floor((2.-P.z)/18.),b=floor((-7.-P.z)/18.); vec3 c=lampOne(vec3(-2.02,8.1,2.-18.*clamp(a,-3.,15.)),P,N,V,al,sp,sh)+lampOne(vec3(-2.02,8.1,2.-18.*clamp(a+1.,-3.,15.)),P,N,V,al,sp,sh); if(P.x<-4.){ c+=lampOne(vec3(-18.,8.1,-7.-18.*clamp(b,-3.,15.)),P,N,V,al,0.,1.)+lampOne(vec3(-18.,8.1,-7.-18.*clamp(b+1.,-3.,15.)),P,N,V,al,0.,1.); } return c; }
vec3 lit(vec3 P,vec3 N,vec3 V,float D,vec3 al,float ao,float gnd,float sp){ float sh=sunS(P); vec3 c=al*(ambient(N)*ao*gnd+SUN*sh*max(dot(N,S),0.)/PI); if(night>.5){ c+=lamps(P,N,V,al,sp,sh)*mix(1.,ao,.6); c+=vec3(1.,.93,.82)*cl*al*max(dot(N,V),0.)/PI/(D*D+.45); } else if(sp>0.){ float nh=max(dot(N,normalize(V+S)),0.); c+=SUN*sh*sp*pow(nh,60.)*.5; } return c; }
vec4 done(vec3 c,vec3 P,float D,float a){ vec3 rd=(P-cam)/D; float den=fogk*(.0020+.0034*exp(-max(P.y+cam.y,0.)*.35)),T=exp(-min(D,220.)*den); float mu=max(dot(rd,S),0.); vec3 f=night>.5?vec3(.040,.030,.022)*(1.+snow*.9):mix(vec3(.21,.215,.235),vec3(.52,.53,.56),snow)+SUN*.055*pow(mu,5.); c=c*T+f*(1.-T); return vec4(sqrt(clamp(c,0.,4.)*.25),a<0.?0.:D/(D+6.)); }
`,Hi="uniform mat4 modelMatrix,viewMatrix,projectionMatrix; in vec3 position; in vec3 normal; out vec3 P,Ng; ",ca="in vec4 color; in vec2 kind; flat out vec2 K; out vec4 C; "+Hi+"void main(){ vec4 w=modelMatrix*vec4(position,1.); P=w.xyz; Ng=mat3(modelMatrix)*normal; K=vec2(kind.x*255.,kind.y); C=color; gl_Position=projectionMatrix*viewMatrix*w; }",hf="flat out vec2 K; out vec4 C; "+Hi+"void main(){ mat4 m=modelMatrix*instanceMatrix; vec4 w=m*vec4(position,1.); P=w.xyz; Ng=mat3(m)*normal; K=vec2(0.); C=vec4(.308,.286,.257,1.); gl_Position=projectionMatrix*viewMatrix*w; }",Zl=Gi+`in vec3 P,Ng; flat in vec2 K; in vec4 C; out vec4 o; const float SZ[16]=float[16](${of.map(i=>i.toFixed(3)).join(",")});
void main(){ vec3 g=normalize(Ng),V0=cam-P; float D=length(V0); vec3 V=V0/D; if(dot(g,V)<0.) g=-g; vec3 a=abs(g); int L=int(K.x+.5); vec2 q=a.y>.7?P.xz:a.z>.7?P.xy:P.zy; vec4 t=texture(tiles,vec3(q/SZ[L],float(L))); vec4 gr=texture(tiles,vec3(q*vec2(.06,.027),13.)); vec2 n=(t.gb*2.-1.)*.9; vec3 N=normalize(a.y>.7?vec3(n.x,sign(g.y),n.y)+g*.6:a.z>.7?vec3(n.x,n.y,sign(g.z))+g*.6:vec3(sign(g.x),n.y,n.x)+g*.6);
  vec3 al=C.rgb*C.rgb*t.r*2.; float stone=(L>=1&&L<=7)?1.:0.; al*=mix(1.,mix(1.16,.62,smoothstep(.34,.68,gr.r))*(.76+.48*gr.g),stone); if(L==5) al*=mix(.55,1.,smoothstep(-.5,.3,g.y+.2));
  float up=smoothstep(.45,.8,g.y)*snow; al=mix(al,vec3(.80,.82,.86),up*.95); al=mix(al,vec3(.72,.74,.78),snow*stone*smoothstep(.60,.72,gr.b)*.35);
  float ao=mix(1.,C.a,.9)*mix(.72,1.,clamp(P.y/1.2,0.,1.)); vec3 c=lit(P,N,V,D,al,ao,portic(P,g),K.y*(1.-up)*.5);
  if(K.y>.25){ float f=(.04+.5*pow(1.-max(dot(N,V),0.),5.))*K.y; c+=f*envAt(reflect(-V,N),3.)*(1.-up); }
  if(night>.5&&(L>=5&&L<=7)&&abs(P.z+4.3)<34.){ vec3 W=vec3(P.x>7.?7.4:3.4,.15,P.z)-P; float l=length(W); c+=al*vec3(1.,.72,.42)*2.6*max(dot(N,W/l),0.)/(l+.8)*ao; }
  o=done(c,P,D,1.); }`,uf=Gi+`in vec3 P,Ng; flat in vec2 K; in vec4 C; out vec4 o;
const vec3 PC[8]=vec3[8](vec3(.035,.09,.06),vec3(.16,.025,.022),vec3(.022,.035,.085),vec3(.30,.27,.20),vec3(.32,.17,.030),vec3(.05,.13,.15),vec3(.34,.33,.31),vec3(.24,.035,.030)); vec3 paint(float i){ return PC[int(i)%8]; }
vec3 room(vec2 q,vec3 d,float W,float y0,float y1,float dep,float id){ float x=fract(q.x/W)*W,dz=max(d.z,.02),tb=dep/dz,tx=d.x>0.?(W-x)/max(d.x,1e-4):-x/min(d.x,-1e-4),ty=d.y>0.?(y1-q.y)/max(d.y,1e-4):(y0-q.y)/min(d.y,-1e-4),t=min(tb,min(tx,ty)); vec3 p=vec3(x+d.x*t,q.y+d.y*t,dz*t); float h=h11(id*3.7+1.); vec3 wc=mix(vec3(.62,.58,.48),vec3(.42,.50,.52),h),c;
  if(t==ty&&d.y>0.){ float s=step(abs(fract(p.x/1.5)-.5),.07)*step(.15,fract(p.z/1.7))*step(fract(p.z/1.7),.85); c=wc*.30+vec3(1.,.98,.90)*s*3.2; } else if(t==ty) c=vec3(.10,.09,.08); else { vec2 sh=t==tb?vec2(p.x/.55,p.y/.42):vec2(p.z/.6,p.y/.5); float e=h21(floor(sh)+id*7.); vec2 g=fract(sh); c=mix(wc*.33,mix(vec3(.16,.15,.13),paint(floor(e*61.))*1.2+.03,.45),step(.18,g.y)*step(.08,g.x)*step(.25,e)*step(p.y,y0+2.1)); } return c*(1.25-.55*p.z/dep); }
void main(){ vec3 g=normalize(Ng),V0=cam-P; float D=length(V0); vec3 V=V0/D; int k=int(K.x+.5); vec3 a=abs(g); vec2 q=a.z>.7?P.xy:P.zy; vec3 dv=vec3(a.z>.7?-V.x:-V.z,-V.y,abs(dot(V,g))),al=vec3(.012),em=vec3(0.); float sp=1.; vec3 N=g;
  if(k==20){ float b=min(abs(fract(q.x/.36)-.5)*.36,abs(fract(q.y/.52)-.5)*.52),id=h21(floor(vec2(q.x/4.4,P.y/5.))),w=fwidth(q.y)*.7+.004; float bar=smoothstep(.018+w,.018-w,b); vec3 e=vec3(1.,.70,.38)*night*(.10+.42*step(.45,id)*vn(q*1.4,4096.))*(P.y>5.?.35:1.)+vec3(1.,.72,.42)*.010*(1.-night)*step(P.y,5.)*(.3+1.4*vn(q*.8,4096.)); em=e*(1.-bar); al=mix(al,vec3(.075,.058,.040),bar); sp=1.-bar*.8; }
  else if(k==21){ float s=C.r*255.,id=h21(vec2(floor(s/16.)*7.3+floor(q.x/2.6),floor(q.y/3.1))); vec2 u=C.gb; vec2 w=fwidth(u)*.7+.002; float ty=K.y; vec2 e2=min(u,1.-u); float b=max(smoothstep(.045+w.x,.045-w.x,e2.x),smoothstep(.032+w.y,.032-w.y,e2.y)); if(ty<.8){ b=max(b,smoothstep(.018+w.y,.018-w.y,abs(u.y-.5))); if(ty>.2) b=max(b,smoothstep(.012+w.x,.012-w.x,abs(u.x-.5))); if(ty>.5) b=max(b,smoothstep(.008+w.y,.008-w.y,abs(abs(u.y-.5)-.25))); } else b=max(b,smoothstep(.014+w.x,.014-w.x,abs(u.x-.5)));
    if(id>.45&&id<.80) al=mix(vec3(.34,.32,.27),vec3(.22,.12,.10),step(.68,id))*(.6+.4*sin(q.x*46.))*.45; else if(id>=.80) al=vec3(.17,.165,.145); em=mix(vec3(1.,.62,.30),vec3(.75,.85,1.),step(.93,fract(id*17.)))*(.10+.5*al.r*3.)*step(.66,fract(id*7.7))*(night*.85+.05)*(1.-b); al=mix(al,ty>.8?vec3(.05):vec3(.42,.41,.38),b); sp=1.-b; }
  else if(k==22){ float W=4.2,id=floor(q.x/W)+C.r*255.*3.; em=room(q,dv,W,.05,3.,3.6,id)*mix(vec3(1.,.80,.56),vec3(.86,.95,1.),step(.45,h11(id)))*mix(.26,1.05,night)*mix(.35,1.,step(.25,h11(id*5.1))); vec2 bq=q/vec2(.42,.60); if(h21(floor(bq)+id)>.80&&q.y<1.9){ float hh=h21(floor(bq)+id+3.); al=mix(vec3(.55,.53,.46),paint(floor(hh*50.))*2.2,step(.5,fract(bq.y*2.+hh)))*.8; em*=.25; sp=.2; } }
  else if(k==23){ float id=h21(floor(vec2(q.x/3.3,q.y/3.6))+7.); em=vec3(.92,.90,.80)*night*(.05+.40*step(.62,id))*(.6+.4*smoothstep(.2,.9,fract(q.y/3.7))); }
  else { float id=floor(q.x/5.8); em=mix(vec3(1.,.78,.50),vec3(.86,.90,1.),h11(id+3.))*room(q,dv,5.8,.1,3.9,4.5,id+40.)*(1.-.8*smoothstep(.13,.09,length(vec2(fract(q.x/1.1+h11(floor(q.x/1.1)))-.5,(q.y-1.45)*.24))))*mix(.42,1.25,night); }
  N=normalize(N+(vec3(vn(q*2.3,4096.),vn(q*2.1+4.,4096.),vn(q*2.7+8.,4096.))-.5)*.035); float gnd=portic(P,g); vec3 c=lit(P,g,V,D,al,.8,gnd,0.); float nv=max(dot(N,V),.03),F=.04+.96*pow(1.-nv,5.); c+=F*sp*envAt(reflect(-V,N),1.)*gnd*gnd; o=done(c+em,P,D,1.); }`,ff=Gi+"in vec3 P,Ng; flat in vec2 K; in vec4 C; out vec4 o; void main(){ float v=C.g*255.; vec3 k=v>2.5?vec3(.95,.97,1.):v>1.5?vec3(1.,.06,.03):v>.5?vec3(1.,.96,.88):vec3(1.,.80,.55); float D=distance(P,cam); o=vec4(sqrt(clamp(k*C.r*255.*mix(.10,1.,night),0.,4.)*.25),D/(D+6.)); }",df="in vec4 color; in vec3 rp; in vec2 kind; flat out float I; out vec3 R; "+Hi+"void main(){ vec4 w=modelMatrix*vec4(position,1.); P=w.xyz; Ng=normal; I=kind.x*255.; R=vec3(rp.xy,rp.z*16.); gl_Position=projectionMatrix*viewMatrix*w; }",pf=Gi+`in vec3 P,Ng,R; flat in float I; out vec4 o; uniform sampler2D names; const vec3 PC[16]=vec3[16](vec3(.035,.09,.06),vec3(.16,.025,.022),vec3(.022,.035,.085),vec3(.30,.27,.20),vec3(.028,.028,.030),vec3(.32,.17,.030),vec3(.10,.032,.06),vec3(.05,.13,.15),vec3(.34,.33,.31),vec3(.13,.075,.04),vec3(.022,.055,.035),vec3(.24,.035,.030),vec3(.035,.06,.13),vec3(.20,.19,.17),vec3(.05,.045,.04),vec3(.33,.24,.05));
void main(){ float k=floor(R.z+.5); vec2 u=vec2((mod(k,2.)+R.x)*.5,(floor(k*.5)+R.y)/8.); float t=texture(names,u).r; vec3 b=PC[int(I+.5)%16]; float lum=dot(b,vec3(.3,.6,.1)); vec3 ink=lum>.15?vec3(.05,.035,.03):vec3(.62,.56,.40); float w=smoothstep(.35,.60,texture(tiles,vec3(P.zy*vec2(.12,.2),13.)).b); vec3 V=cam-P; float D=length(V); vec3 c=lit(P,normalize(Ng),V/D,D,mix(b*(.75+.4*w),ink,t*(.55+.45*w)),1.,1.,.2)+ink*t*night*.9*step(.45,fract(floor(I+.5)*.37))*step(lum,.15); o=done(c,P,D,1.); }`,mf=Hi+"void main(){ P=position; Ng=vec3(0.,1.,0.); gl_Position=projectionMatrix*viewMatrix*vec4(position,1.); }",gf=Gi+`in vec3 P,Ng; out vec4 o; uniform float wet,tar,mh,time; uniform sampler2D mir; uniform mat4 mv; uniform vec4 balls[8];
void main(){ vec3 V0=cam-P; float D=length(V0); vec3 V=V0/D; vec4 t=texture(tiles,vec3(P.xz*.25,8.+tar)); vec4 g=texture(tiles,vec3(P.xz*.04,13.)),g2=texture(tiles,vec3(P.xz*vec2(.013,.017)+.37,13.)); vec3 al=(tar>.5?vec3(.105,.103,.104):vec3(.40,.39,.37))*t.r*1.9*(.66+.7*g2.r); vec2 n=(t.gb*2.-1.);
  float low=g.r*.72+g.b*.30-(t.a-.6)*.34,damp=clamp(smoothstep(.62-.42*wet,.80-.42*wet,low)+(1.-tar)*wet*.75*smoothstep(.45,.22,t.a),0.,1.)*step(.02,wet),pud=smoothstep(.80-.26*wet,.835-.26*wet,g.r*.78+g.b*.34-(t.a-.6)*.20)*step(.02,wet);
  float white=0.; if(snow>.5){ float way=tar>.5?smoothstep(.25,.62,abs(fract((P.x+(P.x<-15.?22.:2.6))/3.9)-.5)*2.+(g.b-.5)*.9):smoothstep(2.6,.4,abs(P.x-.6+(g2.g-.5)*3.))*.75; white=smoothstep(.28,.60,(tar>.5?1.-way*.95:1.-way*.55)+(g.g-.5)*.9-(t.a<.4?.0:.05)); if(P.x>4.6&&abs(P.z+4.3)<12.4) white*=smoothstep(6.4,4.8,P.x); vec4 s=texture(tiles,vec3(P.xz*.25,15.)); al=mix(al*mix(1.,.55,damp),vec3(.80,.82,.87)*(.80+.24*s.r*2.*.9),white); n=mix(n,(s.gb*2.-1.)*1.3,white); pud*=1.-white; damp*=1.-white; }
  float ro=mix(mix(.75,.36,damp),.045,pud); al*=mix(1.,.50,damp*(1.-white)); n*=mix(1.,.55,damp)*(1.-pud*.97); vec3 N=normalize(vec3(n.x,1.,n.y)); float gnd=portic(P,vec3(0.,1.,0.))*(1.-.35*exp(-max(8.-P.x,0.)*.5)); float ao=1.; vec3 b0=balls[4].xyz; if(distance(P,b0)<2.6) for(int i=0;i<8;i++){ vec3 d=balls[i].xyz-P; float r=balls[i].w,l=max(length(d),r*.6); ao*=1.-clamp(d.y/l*r*r/(l*l),0.,.9); }
  vec3 c=lit(P,N,V,D,al,ao*mix(.55,1.,smoothstep(.1,.5,t.a)),gnd,(damp*.35+pud*.4)*(1.-white)); if(night>.5) c+=al*vec3(1.,.70,.40)*.9*(exp(-max(8.9-P.x,0.)*.30)+exp(-max(P.x+36.9,0.)*.30))*(abs(P.z+4.3)>34.?1.:.3);
  float nv=max(dot(N,V),.03),f0=mix(.040,.022,pud),F=f0+(1.-f0)*pow(1.-nv,5.)*(1.-ro*.75); if(wet>.05&&white<.9){ vec4 m=mv*vec4(P.x,mh,P.z,1.); vec2 mu=m.xy/m.w*.5+.5; float d1=textureLod(mir,clamp(mu,.002,.998),0.).a,dm=d1<.001?D:d1*6./max(1.-d1,.004),gap=max(dm-D,0.),far=gap/(gap+D*.45); mu+=n*vec2(.05,-.10)*(1.-ro)*far; vec3 r=textureLod(mir,clamp(mu,.002,.998),clamp(ro*6.5-.25,0.,5.)*sqrt(far)).rgb; c+=F*r*r*4.*mix(ao,1.,.3)*(1.-white)*smoothstep(.72,.45,ro); } else if(wet<=.05||white>=.9) c+=F*.35*ambient(vec3(0.,1.,0.))*gnd*ao*(1.-white);
  o=done(c,P,D,1.); }`,Ov="uniform vec4 rows[63]; uniform vec3 mk; in vec4 bi,wt; in vec3 p2,n2,rp; in vec2 vc; vec4 row(float r){ return rows[int(bi.x*3.+r)]*wt.x+rows[int(bi.y*3.+r)]*wt.y+rows[int(bi.z*3.+r)]*wt.z+rows[int(bi.w*3.+r)]*wt.w; }",$l=Ov+"out vec3 R; out vec2 M; "+Hi+"void main(){ vec3 g=position*2.; float m=vc.x*12.75,k=m<.9?mk.z:mix(mk.y,mk.x,smoothstep(-.03,.03,g.x)); vec4 p=vec4(mix(g,p2*2.,k),1.); vec3 n=mix(normal,n2,k); vec4 a=row(0.),b=row(1.),c=row(2.); P=vec3(dot(a,p),dot(b,p),dot(c,p)); Ng=vec3(dot(a.xyz,n),dot(b.xyz,n),dot(c.xyz,n)); R=rp*2.; M=vec2(m,vc.y); gl_Position=projectionMatrix*viewMatrix*vec4(P,1.); }",vf=Gi+`in vec3 P,Ng,R; in vec2 M; out vec4 o; uniform sampler2D skin;
void main(){ vec3 V0=cam-P; float D=length(V0); vec3 V=V0/D,N=normalize(Ng); if(dot(N,V)<0.) N=-N; float m=M.x,ao=M.y,sp=0.,sss=0.,fz=0.; vec3 al; vec4 nz=texture(tiles,vec3((R.xy+R.zy)*.9,13.)); float bl=nz.g-.47,e=smoothstep(.9,.35,D);
  if(m<1.9){ bool hood=m<.9; bool rib=fract(m)>.25; al=hood?vec3(.205,.208,.218):vec3(.108,.110,.118); al*=1.+bl*.5+(h21(floor((R.xy+R.zz)*1200.))-.5)*.24*e; if(rib){ float rw=sin((R.x*.75+R.z)*820.); al*=.80+.20*rw; } if(hood&&R.z>.05&&!rib){ vec2 p=vec2(abs(R.x),R.y-.985); float w=.155-.055*smoothstep(-.03,.10,p.y),b=max(p.x-w,max(p.y-.10,-.095-p.y)); al*=1.-.55*smoothstep(.0045,.001,abs(b)); } if(!hood&&!rib){ float s=abs(R.z+.012); al*=1.-.45*smoothstep(.0032,.0008,s); al=mix(al,vec3(.40,.40,.39),smoothstep(.0085,.0062,s)*step(.02,abs(R.x)-.085-.02*R.y)); } fz=1.; }
  else if(m<2.5){ vec3 t=texture(skin,R.xy).rgb; t*=t; al=mix(vec3(dot(t,vec3(.33))),t,.72)*vec3(1.05,.98,.96); sss=1.; sp=.12; }
  else if(m<3.5){ al=vec3(.032,.032,.036)*(1.+bl*1.4); al=mix(al,vec3(.13,.12,.11),smoothstep(.52,.70,nz.b)*smoothstep(.06,.16,R.y)*.6); al=mix(al,vec3(.56,.55,.52),step(.046,R.z)*step(abs(R.x),.0235)*step(.08,R.y)*step(R.y,.152)*step(.45,fract((R.y-.036)/.0145+.25))); }
  else if(m<4.5) al=vec3(.50,.48,.43)*(1.-.45*smoothstep(.0012,.0004,abs(R.z-.018))); else if(m<5.5) al=vec3(.58,.58,.565); else if(m<6.5){ vec4 t=texture(skin,R.xy); if(t.a<.38) discard; al=t.rgb*t.rgb*.75; sp=.15; } else if(m<7.5){ al=texture(skin,R.xy).rgb; al*=al*.85; sp=.8; } else if(m<8.5){ vec4 t=texture(skin,R.xy); if(t.a<.16) discard; al=t.rgb*t.rgb*.32; } else al=vec3(.50);
  al*=.82; vec3 c=lit(P,N,V,D,al,ao*ao,portic(P,N),sp); if(fz>0.) c+=al*ambient(N)*.35*pow(1.-max(dot(N,V),0.),3.); if(sss>0.) c+=al*vec3(.5,.24,.16)*(night>.5?.03:.05); if(sp>.5) c+=.05*envAt(reflect(-V,N),2.); o=done(c,P,D,-1.); }`,Jl="in vec2 vc; out vec3 L; out vec2 M; "+Hi+"void main(){ vec4 w=modelMatrix*vec4(position,1.); P=w.xyz; Ng=mat3(modelMatrix)*normal; L=position; M=vc; gl_Position=projectionMatrix*viewMatrix*w; }",xf=Gi+`in vec3 P,Ng,L; in vec2 M; out vec4 o; void main(){ vec3 V0=cam-P; float D=length(V0); vec3 V=V0/D,N=normalize(Ng); if(dot(N,V)<0.) N=-N; float m=M.x,sp=0.; vec3 al; if(m<.5) al=mix(vec3(.50,.35,.20),vec3(.30,.12,.07),step(.72,fract(L.y*640.))); else if(m<1.5) al=vec3(.022)+.05*vn(L.xz*900.,4096.)+.05*smoothstep(.55,.8,fb(L.xz*7.,4096.,3)); else if(m<2.5){ al=mix(vec3(.03,.12,.085),vec3(.56,.50,.40),step(.5,fract(L.z*2.2+L.x*1.6))); al=mix(al,vec3(.44,.32,.20),smoothstep(.52,.60,vn(vec2(L.x*22.,L.z*130.),4096.))*.8); sp=.2; } else if(m<3.5){ al=vec3(.20); sp=.9; } else if(m<4.5){ al=vec3(.70,.66,.53)*.95; sp=.1; } else { al=vec3(.13); sp=.6; }
  vec3 c=lit(P,N,V,D,al,M.y,portic(P,N),sp); if(sp>.5) c+=.4*envAt(reflect(-V,N),3.); o=done(c,P,D,-1.); }`,yf="in vec3 rp; out vec3 R; "+Hi+"uniform float time; void main(){ P=position+vec3(sin(time*1.3+position.x*2.+position.y),sin(time*1.7+position.z*3.)*.5,cos(time*1.1+position.z*2.))*.02; Ng=normal; R=rp; gl_Position=projectionMatrix*viewMatrix*vec4(P,1.); }",_f=Gi+"in vec3 P,Ng,R; out vec4 o; uniform sampler2D leaf; void main(){ vec4 t=texture(leaf,R.xy); if(t.a<.35) discard; vec3 V0=cam-P; float D=length(V0); vec3 V=V0/D,N=normalize(Ng); float d=fract(R.z),v=floor(R.z)/8.; vec3 al=t.rgb*t.rgb*mix(vec3(.85,1.,.8),vec3(1.25,1.12,.7),v); vec3 c=lit(P,N,V,D,al,d,1.,0.); c+=al*vec3(1.1,1.25,.35)*SUN*.10*d*pow(max(dot(-V,S),0.)*.5+.5,2.); o=done(c,P,D,1.); }",Mf="uniform mat4 viewMatrix,projectionMatrix; uniform float f,night; in vec3 position; out float B; void main(){ gl_Position=projectionMatrix*viewMatrix*vec4(position,1.); float s=.040*f/gl_Position.w; gl_PointSize=max(s,1.6); B=min(1.,s*s/2.56)*mix(.9,9.,night); }",bf=vi+"in float B; out vec4 o; void main(){ vec2 q=gl_PointCoord-.5; if(dot(q,q)>.25) discard; o=vec4(sqrt(clamp(vec3(1.,.90,.72)*B,0.,4.)*.25),.8); }",Sf="uniform mat4 viewMatrix,projectionMatrix; uniform vec3 cam; uniform float f,time; in vec3 position; out float B; void main(){ vec3 bx=vec3(16.,9.,16.),p=position*bx; p+=vec3(sin(time*.7+position.y*40.)*.5+time*.5,-time*(1.1+position.x*.7),cos(time*.6+position.x*40.)*.5); p=mod(p-cam+bx*.5,bx)-bx*.5+cam; gl_Position=projectionMatrix*viewMatrix*vec4(p,1.); float s=(.016+.014*position.z)*f/max(gl_Position.w,.2); gl_PointSize=clamp(s,1.4,40.); B=min(1.,s*s/2.)*step(0.,p.y); }",wf=vi+"uniform float night; in float B; out vec4 o; void main(){ vec2 q=gl_PointCoord-.5; float a=smoothstep(.25,.05,dot(q,q))*B*.85; if(a<.02) discard; o=vec4(vec3(mix(.50,.26,night)),a); }",Tf=vi+"uniform vec3 S,cam; uniform float night,mood; uniform sampler2D dome; in vec3 P; out vec4 o; void main(){ vec3 d=normalize(P-cam),e=textureLod(dome,eq(d),0.).rgb,c=e*e*4.; float k=max(dot(d,S),0.); if(mood!=1.) c+=(1.-night)*vec3(1.,.72,.44)*(4.*smoothstep(.9996,.9999,k)+2.*pow(k,900.)); o=vec4(sqrt(clamp(c,0.,4.)*.25),.99); }",Af=Hi+"void main(){ vec4 w=modelMatrix*vec4(position,1.); P=w.xyz; Ng=normal; gl_Position=projectionMatrix*viewMatrix*w; }",Kl=vi+"out vec4 o; void main(){ o=vec4(1.); }",Ef=vi+`uniform sampler2D scn; uniform vec4 lens,fx,th,thc,g0,g1,g2,g3,sa; uniform vec2 res,tanS; uniform mat4 inv,prev; uniform vec3 cam; uniform float expo,time,noise,night,mode; out vec4 o;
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
  vec2 s=floor(gl_FragCoord.xy)+vec2(fract(time*7.13)*911.,fract(time*3.71)*577.); float n=(h21(vec2(floor(s.x*.5),s.y))*1.3+h21(s+31.)*.35+vn(s*vec2(.22,.45),4096.)*.7-1.175)*noise*(.014+.026*(1.-Y)); vec2 cn=(h22(floor(s*vec2(.16,.5)))-.5)*noise*.040; Y=clamp(Y+n,0.,1.); cb+=cn.x; cr+=cn.y; if(mode>.5) Y*=1.-.02*mod(line,2.); o=vec4(clamp(vec3(Y+cr*1.403,Y-cb*.344-cr*.714,Y+cb*1.773),0.,1.),1.); }`;var bn=Uint8Array,nr=Uint16Array,kv=Int32Array,Rf=new bn([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),Cf=new bn([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),Vv=new bn([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),Pf=function(i,t){for(var e=new nr(31),n=0;n<31;++n)e[n]=t+=1<<i[n-1];for(var s=new kv(e[30]),n=1;n<30;++n)for(var r=e[n];r<e[n+1];++r)s[r]=r-e[n]<<5|n;return{b:e,r:s}},If=Pf(Rf,2),Lf=If.b,Gv=If.r;Lf[28]=258,Gv[258]=28;var Df=Pf(Cf,0),Hv=Df.b,Wx=Df.r,th=new nr(32768);for(pe=0;pe<32768;++pe)xi=(pe&43690)>>1|(pe&21845)<<1,xi=(xi&52428)>>2|(xi&13107)<<2,xi=(xi&61680)>>4|(xi&3855)<<4,th[pe]=((xi&65280)>>8|(xi&255)<<8)>>1;var xi,pe,kr=function(i,t,e){for(var n=i.length,s=0,r=new nr(t);s<n;++s)i[s]&&++r[i[s]-1];var o=new nr(t);for(s=1;s<t;++s)o[s]=o[s-1]+r[s-1]<<1;var a;if(e){a=new nr(1<<t);var c=15-t;for(s=0;s<n;++s)if(i[s])for(var h=s<<4|i[s],l=t-i[s],u=o[i[s]-1]++<<l,f=u|(1<<l)-1;u<=f;++u)a[th[u]>>c]=h}else for(a=new nr(n),s=0;s<n;++s)i[s]&&(a[s]=th[o[i[s]-1]++]>>15-i[s]);return a},Vr=new bn(288);for(pe=0;pe<144;++pe)Vr[pe]=8;var pe;for(pe=144;pe<256;++pe)Vr[pe]=9;var pe;for(pe=256;pe<280;++pe)Vr[pe]=7;var pe;for(pe=280;pe<288;++pe)Vr[pe]=8;var pe,Uf=new bn(32);for(pe=0;pe<32;++pe)Uf[pe]=5;var pe;var Wv=kr(Vr,9,1);var qv=kr(Uf,5,1),Ql=function(i){for(var t=i[0],e=1;e<i.length;++e)i[e]>t&&(t=i[e]);return t},Yn=function(i,t,e){var n=t/8|0;return(i[n]|i[n+1]<<8)>>(t&7)&e},jl=function(i,t){var e=t/8|0;return(i[e]|i[e+1]<<8|i[e+2]<<16)>>(t&7)},Xv=function(i){return(i+7)/8|0},Yv=function(i,t,e){return(t==null||t<0)&&(t=0),(e==null||e>i.length)&&(e=i.length),new bn(i.subarray(t,e))};var Zv=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","extra field too long","date not in range 1980-2099","filename too long","stream finishing","invalid zip data"],Zn=function(i,t,e){var n=new Error(t||Zv[i]);if(n.code=i,Error.captureStackTrace&&Error.captureStackTrace(n,Zn),!e)throw n;return n},$v=function(i,t,e,n){var s=i.length,r=n?n.length:0;if(!s||t.f&&!t.l)return e||new bn(0);var o=!e,a=o||t.i!=2,c=t.i;o&&(e=new bn(s*3));var h=function(se){var zt=e.length;if(se>zt){var ue=new bn(Math.max(zt*2,se));ue.set(e),e=ue}},l=t.f||0,u=t.p||0,f=t.b||0,p=t.l,v=t.d,x=t.m,g=t.n,d=s*8;do{if(!p){l=Yn(i,u,1);var S=Yn(i,u+1,3);if(u+=3,S)if(S==1)p=Wv,v=qv,x=9,g=5;else if(S==2){var R=Yn(i,u,31)+257,E=Yn(i,u+10,15)+4,L=R+Yn(i,u+5,31)+1;u+=14;for(var w=new bn(L),M=new bn(19),I=0;I<E;++I)M[Vv[I]]=Yn(i,u+I*3,7);u+=E*3;for(var G=Ql(M),P=(1<<G)-1,F=kr(M,G,1),I=0;I<L;){var J=F[Yn(i,u,P)];u+=J&15;var T=J>>4;if(T<16)w[I++]=T;else{var V=0,st=0;for(T==16?(st=3+Yn(i,u,3),u+=2,V=w[I-1]):T==17?(st=3+Yn(i,u,7),u+=3):T==18&&(st=11+Yn(i,u,127),u+=7);st--;)w[I++]=V}}var W=w.subarray(0,R),rt=w.subarray(R);x=Ql(W),g=Ql(rt),p=kr(W,x,1),v=kr(rt,g,1)}else Zn(1);else{var T=Xv(u)+4,_=i[T-4]|i[T-3]<<8,D=T+_;if(D>s){c&&Zn(0);break}a&&h(f+_),e.set(i.subarray(T,D),f),t.b=f+=_,t.p=u=D*8,t.f=l;continue}if(u>d){c&&Zn(0);break}}a&&h(f+131072);for(var vt=(1<<x)-1,Et=(1<<g)-1,Ft=u;;Ft=u){var V=p[jl(i,u)&vt],ft=V>>4;if(u+=V&15,u>d){c&&Zn(0);break}if(V||Zn(2),ft<256)e[f++]=ft;else if(ft==256){Ft=u,p=null;break}else{var K=ft-254;if(ft>264){var I=ft-257,Y=Rf[I];K=Yn(i,u,(1<<Y)-1)+Lf[I],u+=Y}var ot=v[jl(i,u)&Et],lt=ot>>4;ot||Zn(3),u+=ot&15;var rt=Hv[lt];if(lt>3){var Y=Cf[lt];rt+=jl(i,u)&(1<<Y)-1,u+=Y}if(u>d){c&&Zn(0);break}a&&h(f+131072);var Tt=f+K;if(f<rt){var kt=r-rt,Xt=Math.min(rt,Tt);for(kt+f<0&&Zn(3);f<Xt;++f)e[f]=n[kt+f]}for(;f<Tt;++f)e[f]=e[f-rt]}}t.l=p,t.p=Ft,t.b=f,t.f=l,p&&(l=1,t.m=x,t.d=v,t.n=g)}while(!l);return f!=e.length&&o?Yv(e,0,f):e.subarray(0,f)};var Jv=new bn(0);var Kv=function(i){(i[0]!=31||i[1]!=139||i[2]!=8)&&Zn(6,"invalid gzip data");var t=i[3],e=10;t&4&&(e+=(i[10]|i[11]<<8)+2);for(var n=(t>>3&1)+(t>>4&1);n>0;n-=!i[e++]);return e+(t&2)},Qv=function(i){var t=i.length;return(i[t-4]|i[t-3]<<8|i[t-2]<<16|i[t-1]<<24)>>>0};function Nf(i,t){var e=Kv(i);return e+8>i.length&&Zn(6,"invalid gzip data"),$v(i.subarray(e,-8),{i:2},t&&t.out||new bn(Qv(i)),t&&t.dictionary)}var jv=typeof TextDecoder<"u"&&new TextDecoder,tx=0;try{jv.decode(Jv,{stream:!0}),tx=1}catch{}var eh=(i,t)=>{let e=i*Math.PI/180,n=t*Math.PI/180;return new C(Math.sin(n)*Math.cos(e),Math.sin(e),-Math.cos(n)*Math.cos(e))},la={afternoon:{sun:eh(5.2,53.5),light:[8.4,4.9,2.5,0],expo:1.55,noise:1,fog:1},night:{sun:eh(60,40),light:[0,0,0,1],expo:1.5,noise:1.35,fog:1}},ha={"Grim tape":{afternoon:[1.38,.95,.8,.72,1,.97,1.02,.045,1.015,1,.955,.06,.08,.066,.08,1.15],night:[1.28,.7,.82,.6,.99,.98,1.05,.045,1.01,1,.97,.05,.07,.058,.07,1.15]},"Worn tape":{afternoon:[1.05,.9,.55,.26,1.1,1.01,.8,.03,1.06,1.02,.85,0,.11,.092,.066,1.2],night:[1.05,.7,.55,.28,1.08,1.02,.82,.035,1.06,1.02,.85,0,.095,.08,.058,1.2]},"Warm tape":{afternoon:[1.36,1.1,.6,1,1.02,1.02,.92,.045,1.04,1,.93,.18,.06,.05,.05,.7],night:[1.22,.8,.62,.85,.94,.99,1.08,.05,1.02,.995,.97,.1,.055,.046,.052,.7]}},ua=Object.keys(ha),yi={wet:{name:"After rain",wet:.62,snow:0,leaf:0,mood:0,fog:1},dry:{name:"Dry",wet:0,snow:0,leaf:0,mood:0,fog:.7},snow:{name:"Snow",wet:.18,snow:1,leaf:0,mood:1,fog:2.2},summer:{name:"Summer",wet:0,snow:0,leaf:1,mood:2,fog:.55}},fa=Object.keys(yi),ex=eh(34,62),Ff=(i,t)=>{let e=la[i]||la.afternoon,n=yi[t]||yi.wet;return e.light[3]<.5?n.mood===2?{sun:ex,light:[9.6,8.2,6.2,0],expo:.84,noise:.85,fog:n.fog}:n.mood===1?{...e,light:[.5,.46,.44,0],expo:.8,noise:1,fog:n.fog}:{...e,fog:e.fog*n.fog}:{...e,fog:e.fog*n.fog,expo:e.expo*(n.snow?.72:1)}};var sn=(i,t,e=1)=>{let n=i.attributes.position.count,s=new Float32Array(n*2);for(let r=0;r<n;r++)s[r*2]=t,s[r*2+1]=e;return i.setAttribute("vc",new Ce(s,2)),i.deleteAttribute("uv"),i},ir=i=>{let t=[],e=[],n=[],s=[],r=0;for(let a of i){let c=a.attributes.position,h=a.attributes.normal,l=a.attributes.vc;for(let u=0;u<c.count;u++)t.push(c.getX(u),c.getY(u),c.getZ(u)),e.push(h.getX(u),h.getY(u),h.getZ(u)),n.push(l.getX(u),l.getY(u));if(a.index)for(let u=0;u<a.index.count;u++)s.push(a.index.getX(u)+r);else for(let u=0;u<c.count;u++)s.push(u+r);r+=c.count}let o=new ye;return o.setAttribute("position",new ne(t,3)),o.setAttribute("normal",new ne(e,3)),o.setAttribute("vc",new ne(n,2)),o.setIndex(s),o},_i=(i,t,e,n,s,r,o=0)=>sn(new ls(i,t,e).translate(n,s,r),o);var Gr={z:-4.3,bay:4.49,wall:9,col:4.9};function Bf(){let r=[],a=f=>{let p=.405-Math.abs(f),v=.205/2*1.25;return p<v?.1025*Math.sqrt(Math.max(0,1-Math.pow(1-p/v,2.3))):.1025},c=(f,p)=>{let v=Math.max(0,Math.abs(p)-.245),x=Math.max(0,1-Math.max(0,Math.abs(p)-.2)/.08);return .118+.36*v*Math.min(1,v/.035)*.95+Math.pow(Math.abs(f)/.1025,2)*.007*x},h=(f,p,v)=>{let x=[],g=[];for(let S=0;S<=72;S++)for(let T=0;T<=14;T++){let _=(S/72-.5)*.81*.9999,D=(T/14-.5)*2*a(_);x.push(D,c(D,_)-f,_)}for(let S=0;S<72;S++)for(let T=0;T<14;T++){let _=S*15+T,D=_+1,R=_+14+1,E=R+1;v?g.push(_,D,R,D,E,R):g.push(_,R,D,D,R,E)}let d=new ye;return d.setAttribute("position",new ne(x,3)),d.setIndex(g),d.computeVertexNormals(),sn(d,p)};r.push(h(0,1,!1),h(.011,2,!0));for(let f of[-1,1]){let p=[],v=[];for(let g=0;g<=72;g++){let d=(g/72-.5)*.81*.9999,S=f*a(d);p.push(S,c(S,d),d,S,c(S,d)-.011,d)}for(let g=0;g<72;g++){let d=g*2;f<0?v.push(d,d+1,d+2,d+1,d+3,d+2):v.push(d,d+2,d+1,d+1,d+2,d+3)}let x=new ye;x.setAttribute("position",new ne(p,3)),x.setIndex(v),x.computeVertexNormals(),r.push(sn(x,0))}let l=(f,p,v,x,g,d,S=28)=>sn(new Dn(f,f,p,S).rotateZ(Math.PI/2).translate(v,x,g),d);for(let f of[-.18,.18]){let p=Math.sign(f);r.push(_i(.055,.008,.08,0,.118-.016,f,3),l(.0042,.222,0,.026,f,3,12)),r.push(sn(new Dn(.011,.013,.125,14).rotateZ(Math.PI/2).scale(1,1.25,1).translate(0,.036,f),3),sn(new Dn(.013,.019,.05,14).rotateX(-p*.45).translate(0,.07,f-p*.008),3),sn(new Dn(.0165,.0165,.022,16).rotateX(p*.5).translate(0,.073,f-p*.022),4))}let u=ir([sn(new us([[.008,-.0165],[.017,-.0165],[.0215,-.0155],[.0255,-.0105],[.026,-.006],[.026,.006],[.0255,.0105],[.0215,.0155],[.017,.0165],[.008,.0165]].map(f=>new Pt(f[0],f[1])),40).rotateZ(Math.PI/2),4),l(.0108,.0335,0,0,0,5),l(.0055,.041,0,0,0,3,6)]);return{deck:ir(r),wheel:u,at:[[-.0895,.026,-.18],[.0895,.026,-.18],[-.0895,.026,.18],[.0895,.026,.18]]}}var ih=-291,sh=72,da=[[31,42],[-48,-39],[-138.5,-126.5],[-231,-219]],Mi=1.5,Hr={w:[[29.7,43],[-51,-38.2],[-138.6,-126.4],[-231.2,-218.6],[-292,-281]],e:[[29.7,43],[-69.6,-62.4],[-138.6,-126.4],[-231.2,-218.6],[-292,-281]]},nh=45,rh=[{n:"larkin",z:-47},{n:"gray",z:-109},{n:"obrien",z:-143},{n:"oconnell",z:-196}],Wi=-18.1,oh=36,Gf=(i,t,e,n,s,r="granite")=>({x0:i,x1:t,z0:e,z1:n,y:s,kind:r}),ms=(i,t,e)=>Gf(Wi-t,Wi+t,i-t,i+t,e,"step"),Pe=(i,t,e,n=0,s=0)=>({k:i,x:t,z:e,l:n,v:s}),Hf=[Pe("pipe",1,-13.5,7),Pe("chips",.3,-27.5),Pe("cases",.5,-35),Pe("sofa",1.25,-62.5,2.1),Pe("mattress",.9,-76,2),Pe("tree",.4,-86),Pe("kegs",.9,-101,4.2),Pe("santa",.6,-114),Pe("pallets",.7,-151,3.6),Pe("sofa",1.3,-166,2.1,1),Pe("chips",.4,-182),Pe("cases",.4,-193),Pe("kegs",.8,-209,4.2),Pe("kayak",.5,-243,4.4),Pe("chips",.8,-263),Pe("santa",.6,-272),Pe("tree",-17.6,-100),Pe("kegs",-16,-118,3.6),Pe("mattress",-19.6,-160,2),Pe("pipe",-8.4,-62,7),Pe("sofa",-26,-90,2.1),Pe("pallets",-34.4,-25,3.6),Pe("kegs",-34.3,-100,4.2)],Wf=[[.1,-8.4],[2.3,-8.8],[2.4,-18.4],[.2,-18.8],[-.1,-119],[1.2,-121],[-.1,-123],[1.2,-125],[-7.2,-57],[-9.7,-57.2],[-7.2,-67],[-9.6,-66.8],[.2,-237],[1.4,-238.6],[-15.4,-114]],qf=[[-.05,-27.2],[.7,-27.9],[.35,-26.9],[.9,-27.2],[0,-182.4],[.75,-181.6],[.5,-182.6],[.4,-263.4],[1.15,-262.6],[.75,-262.4],[Wi,-196.1,11.25],[Wi,-46.95,5.55]],Wr=[ms(-47,1.5,.34),ms(-109,1.9,.2),ms(-109,1.45,.4),ms(-143,1.9,.2),ms(-143,1.45,.4),ms(-196,3.7,.18),ms(-196,3.1,.36)],Fe=[],ah=[],sr=(i,t,e,n,s,r,o,a=!1)=>{let c=Math.hypot(e-i,n-t);ah.push({ax:i,az:t,ux:(e-i)/c,uz:(n-t)/c,len:c,y:s,nx:r,nz:o,rail:a})};{let i=[sh+90,...da.flatMap(t=>[t[1]+Mi,t[0]-Mi]),ih-60];for(let[t,e]of[[-2.4,-1],[-14,1],[-22,-1],[-32,1]])for(let n=0;n<i.length;n+=2)sr(t,i[n],t,i[n+1],0,e,0)}for(let i of Wr)sr(i.x0,i.z1,i.x0,i.z0,i.y,-1,0),i.kind!=="none"&&(sr(i.x1,i.z1,i.x1,i.z0,i.y,1,0),i.x1-i.x0>1.5&&(sr(i.x0,i.z0,i.x1,i.z0,i.y,0,-1),sr(i.x0,i.z1,i.x1,i.z1,i.y,0,1)));for(let i of Hf){let{x:t,z:e,l:n}=i,s=(o,a,c,h,l="prop")=>Wr.push(Gf(t+o,t+a,e-c/2,e+c/2,h,l)),r=(o,a,c,h=-1)=>sr(t+o,e+n/2,t+o,e-n/2,a,h,0,c);i.k==="pipe"&&(s(-.1,.1,n,.335),s(1.9,2.05,4.3,1.05),r(0,.335,!0)),i.k==="kegs"&&(s(-.1,.1,n,.405),r(0,.405,!0)),i.k==="kayak"&&(s(-.12,.12,n*.92,.35),r(0,.35,!0)),i.k==="sofa"&&(s(-.3,.32,n,.41),s(.32,.56,n,.82),r(-.3,.41,!1)),i.k==="pallets"&&(s(-.4,.4,n,.29),r(-.4,.29,!1),r(.4,.29,!1,1)),i.k==="mattress"&&s(-.7,.7,n,.19,"soft"),i.k==="santa"&&s(-.7,.8,.62,.3,"soft"),i.k==="tree"&&s(-.75,.85,.62,.36,"soft"),i.k==="cases"&&s(-.8,1,.44,.25)}var ch=Wr,lh=i=>{ch=Wr.filter(t=>t.z0<i+9&&t.z1>i-9)},Vf=i=>{for(let t of da)if(i>t[0]-Mi&&i<t[1]+Mi)return-.12*Math.max(0,t[0]-i,i-t[1])/Mi;return-.12},_e=(i,t)=>{let e=i>-2.4?0:i>-14?Vf(t):i>-22?0:i>-32?Vf(t):0;for(let n of ch)i>n.x0&&i<n.x1&&t>n.z0&&t<n.z1&&n.y>e&&(e=n.y);return e},qr=(i,t)=>{if(i<=8.45&&i>=-36.45)return!1;if(i>9+nh||i<-37-nh)return!0;for(let e of Hr[i>0?"w":"e"])if(t>e[0]+.15&&t<e[1]-.15)return!1;return!0},gs=(i,t)=>{let e=8.9-t,n=-36.9+t;if(i.x<=e&&i.x>=n)return;let s=i.x>0,r=s?i.x-e:n-i.x;for(let o of Hr[s?"w":"e"]){let a=o[0]+t,c=o[1]-t;if(i.z>=a&&i.z<=c)return;let h=Math.max(a-i.z,i.z-c);if(h<1.2&&h<r){i.z=i.z<a?a:c;return}}i.x=s?e:n},Xf=(i,t)=>ch.some(e=>e.kind==="soft"&&i>e.x0&&i<e.x1&&t>e.z0&&t<e.z1);var pa=180,ma=-345,ga=-231.4,va=-280.6,Yf=i=>{let t=[],e=[],n=[];for(let[r,o,a]of i)for(let c=0;c+1<a.length;c++){let h=t.length/3,[l,u]=a[c],[f,p]=a[c+1];t.push(r,u,l,o,u,l,r,p,f,o,p,f);for(let v=0;v<4;v++)e.push(0,1,0);n.push(h,h+1,h+2,h+1,h+3,h+2)}let s=new ye;return s.setAttribute("position",new ne(t,3)),s.setAttribute("normal",new ne(e,3)),s.setIndex(n),s};function $f(){let i=[],t=[],e=(n,s,r,o,a=0)=>[n,s,[[r,a],[o,a]]];i.push(e(-2.1,90,pa,ga),e(-2.1,9.2,ga,va),e(-2.1,90,va,ma),e(-120,-32.3,pa,ga),e(-37.2,-32.3,ga,va),e(-120,-32.3,va,ma),e(-21.7,-14.3,pa,ma));for(let[n,s]of[[-14,-2.4],[-32,-22]]){let r=pa;for(let[o,a]of da)t.push([n,s,[[r,-.12],[a+Mi,-.12],[a,0]]]),i.push(e(n,s,a,o)),t.push([n,s,[[o,0],[o-Mi,-.12]]]),r=o-Mi;t.push(e(n,s,r,ma,-.12))}for(let n of[1,0])for(let[s,r]of Hr[n?"w":"e"]){let o=(s+r)/2,a=Math.min(3.3,(r-s)/2-1.2);t.push(n?e(14,88,o+a,o-a,.004):e(-118,-42,o+a,o-a,.004))}return{pave:Yf(i),tar:Yf(t)}}var Zf={cap:5,side:12},Jf=(i,t,e,n)=>{let s=new C(...i),r=new C(...t),o=s.distanceTo(r),a=new ta(1,1,Zf.cap,Zf.side),c=a.attributes.position;for(let h=0;h<c.count;h++){let l=c.getY(h),u=Math.min(1,Math.max(0,l+.5)),f=e+(n-e)*u;c.setXYZ(h,c.getX(h)*f,l>.5?o/2+(l-.5)*f:l<-.5?-o/2+(l+.5)*f:l*o,c.getZ(h)*f)}return a.computeVertexNormals(),a.applyQuaternion(new Ae().setFromUnitVectors(new C(0,1,0),r.clone().sub(s).normalize())).translate((s.x+r.x)/2,(s.y+r.y)/2,(s.z+r.z)/2),sn(a,0)};var or=9.81,Ma={kickflip:{roll:1,yaw:0,t:.36},heelflip:{roll:-1,yaw:0,t:.36},shuvit:{roll:0,yaw:.5,t:.34},"360 shuvit":{roll:0,yaw:1,t:.46},"varial kickflip":{roll:1,yaw:.5,t:.4},"varial heelflip":{roll:-1,yaw:.5,t:.4},"360 flip":{roll:1,yaw:1,t:.47},"laser flip":{roll:-1,yaw:1,t:.47}},ix=.07,sx=.46,vs=Math.PI,xa={x:-.7,z:4,h:0,v:4.4},rx={left:0,right:0,up:0,down:0},gt={steer:0,push:!1,brake:!1,crouch:!1,spin:0,on:{...rx},at:{left:-9,right:-9,up:-9,down:-9},now:0},nd={vy:0,lean:0,steer:0,c:0,mode:"ground",push:-1,rest:9,pushed:!1,brake:0,airT:0,airFor:.5,popped:!1,power:0,trick:"",turn:0,spin:0,spun:0,unwind:!1,edge:null,along:0,dir:1,offX:0,offZ:0,slide:0,side:0,tilt:0,man:0,manT:0,landT:9,landHit:0,slamT:0,why:"",combo:[],g:1,par:0,yo:0},m={t:0,take:0,x:xa.x,y:0,z:xa.z,v:xa.v,h:0,th:0,held:!1,last:"",coast:!1,spot:{...xa},...nd},$e=[],ii=i=>{$e.push(i),$e.length>40&&$e.shift()},Xr=i=>Math.atan2(Math.sin(i),Math.cos(i)),bi=(i,t)=>1-Math.exp(-i*t);function ba(){let i=m.spot;lh(i.z),Object.assign(m,nd,{combo:[],x:i.x,z:i.z,y:_e(i.x,i.z),v:i.v,h:i.h,th:i.h,held:gt.crouch,pushed:gt.push,take:m.take+1}),ii("reset")}function rr(i){m.mode!=="slam"&&(m.mode="slam",m.why=i,m.slamT=0,m.push=-1,m.combo=[],m.last="slam",ii("slam"))}var _a=(i,t)=>{m.mode="air",m.vy=i,m.airT=0,m.popped=t,m.push=-1,m.rest=9,m.trick="",m.turn=0,m.spin=0,m.spun=0,m.man=0,m.manT=0;let e=Math.max(0,m.y-_e(m.x+Math.sin(m.th)*m.v*.4,m.z-Math.cos(m.th)*m.v*.4));m.airFor=(i+Math.sqrt(i*i+2*or*e))/or},Qf=i=>{m.power=m.c,_a((1.55+1.6*m.c)*i,!0),m.c=0,ii("pop")},ya=i=>gt.on[i]||gt.now-gt.at[i]<.2,ox=()=>{let i=ya("left"),t=ya("right"),e=ya("up"),n=ya("down");return i&&e?"360 flip":t&&e?"laser flip":i&&n?"varial kickflip":t&&n?"varial heelflip":i?"kickflip":t?"heelflip":e?"360 shuvit":n?"shuvit":""},jf=()=>{m.trick&&Ma[m.trick].yaw===.5&&(m.par^=1);let i=m.spin&&Math.abs(m.spun)>.8*vs,t=(i?(m.spin*m.g<0?"frontside 180":"backside 180")+(m.trick?" "+m.trick:""):m.trick)||"",e=m.h+m.yo;return i&&(m.g*=-1,m.par^=1,m.h=e-vs*m.spin,m.yo=0),m.trick="",m.turn=0,m.spin=0,m.spun=0,t},ax=i=>{let t=m.h+m.yo;m.h=m.h+Xr(i-m.h),m.yo=t-m.h};function id(i){if(m.t+=i,gt.now+=i,m.landT+=i,lh(m.z),m.mode==="slam"){m.slamT+=i,m.slamT>2.6&&ba();return}m.yo*=Math.exp(-i*16);let t=m.held&&!gt.crouch,e=gt.push&&!m.pushed;if(m.pushed=gt.push,m.steer+=(gt.steer-m.steer)*bi(9,i),gt.crouch?(m.c=Math.min(1,m.c+i/.3),(m.push>.5||m.push<.12)&&(m.push=-1)):t||(m.c=Math.max(0,m.c-i/.25)),m.held=gt.crouch,m.mode==="ground"){let a=m.steer*3.3*Math.min(1,m.v)/(1+m.v*.42);m.h+=a*i,m.th=m.h,m.lean+=(Math.atan(m.v*a/or)-m.lean)*bi(12,i);let c=m.y<-.05?.28:.12;if(m.coast||(m.v=Math.max(0,m.v-(c+.009*m.v*m.v)*i)),m.push<0&&(m.rest+=i,gt.push&&!gt.crouch&&!m.man&&m.landT>.18&&(e||m.rest>(m.v<2.2?.15:1.7))&&m.v<6.6&&(m.push=0)),m.push>=0){let l=m.push;m.push+=i/.92,l<.2&&m.push>=.2&&ii("push"),m.push>.2&&m.push<.52&&(m.v+=3.7*Math.max(0,1-m.v/8.2)*i/(.32*.92)),m.push>=1&&(m.push=-1,m.rest=0)}m.brake+=((gt.brake&&m.push<0&&!gt.crouch?1:0)-m.brake)*bi(12,i),m.v=Math.max(0,m.v-3.4*m.brake*i);let h=m.push<0&&!gt.crouch&&m.brake<.1&&m.v>.8?gt.on.down?1:gt.on.up?-1:0:0;if(!m.man&&h&&m.landT>.02&&(m.man=h,m.manT=0),m.man){let l=Math.abs(m.tilt),u=h===m.man;m.manT+=i;let f=u?l<.2?1.5:.32:-.55;m.tilt=m.man*Math.max(0,Math.min(.42,l+f*i)),l>.4&&(m.v=Math.max(0,m.v-3*i)),!u&&m.tilt===0&&(m.manT>.6&&m.combo.push(m.man>0?"manual":"nose manual"),m.man=0,m.landT=.1,ii("land"))}else m.tilt*=Math.exp(-i*14);m.combo.length&&!m.man&&m.landT>.3&&!gt.crouch&&(m.last=m.combo.join(" + "),m.combo=[]),t&&(m.man&&m.manT>.6&&m.combo.push(m.man>0?"manual":"nose manual"),m.brake=0,Qf(1))}else if(m.mode==="air"){if(m.airT+=i,m.vy-=or*i,m.y+=m.vy*i,m.lean*=Math.exp(-i*6),m.tilt*=Math.exp(-i*10),m.popped&&!m.trick&&m.airT>.045&&m.airT<.13){let a=ox();a&&(m.trick=a,ii("flick"))}if(m.popped&&!m.spin&&!m.unwind&&m.airT<.13&&gt.spin&&(m.spin=gt.spin),m.spin){let a=Math.min(1,m.airT/sx),c=m.spin*vs*(a*.6+.4*a*a*(3-2*a));m.h+=c-m.spun,m.spun=c}else if(m.unwind)cx(i);else{let a=m.h+m.steer*1.5*i;Math.abs(Xr(a-m.th))<.45&&(m.h=a)}if(m.trick){let a=m.turn;m.turn=Math.min(1,Math.max(0,(m.airT-ix)/Ma[m.trick].t)),a<1&&m.turn>=1&&ii("catch")}}else if(m.mode==="grind"){let a=m.edge;m.v=Math.max(0,m.v-(m.slide?1.5:1.1)*i);let c=Math.atan2(a.ux*m.dir,-a.uz*m.dir),h=c+m.slide*vs/2;m.th=c,m.h+=Xr(h-m.h)*bi(16,i),m.lean*=Math.exp(-i*8);let l=m.combo[m.combo.length-1],u=l==="5-0"?.19:l==="nosegrind"?-.19:0;m.tilt+=(u-m.tilt)*bi(14,i),m.y+=(a.y-(m.slide?.11:.014)-m.y)*bi(30,i);let f=m.x-(a.ax+a.ux*m.along),p=m.z-(a.az+a.uz*m.along);f+=(m.offX-f)*bi(18,i),p+=(m.offZ-p)*bi(18,i),m.along+=m.dir*m.v*i,m.x=a.ax+a.ux*m.along+f,m.z=a.az+a.uz*m.along+p,m.side=Math.abs(gt.steer)>.5?m.side+i:0;let v=m.side>.16,x=m.along<-.1||m.along>a.len+.1;if(t||v||x||m.v<.3){let g=Math.sign(gt.steer),d=m.slide;m.edge=null,m.slide=0,m.y=a.y+(d?0:.03),v&&(m.th+=g*.22,m.x+=Math.cos(m.th)*g*.06,m.z+=Math.sin(m.th)*g*.06,d||(m.h=m.th)),t?Qf(.85):_a(v?1.1:d?1:.5,!1),m.unwind=!!d,m.side=0}else ed();if(m.mode==="grind"){td();return}}let n=Math.sin(m.th),s=-Math.cos(m.th),r=m.x+n*m.v*i,o=m.z+s*m.v*i;if(m.mode==="ground"){let a=_e(r,o);if(Math.max(a,_e(r+n*.2,o+s*.2))>m.y+.035){if(m.v>1){rr("kerb");return}m.v=0;return}a<m.y-.02?_a(0,!1):m.y=a}else if(m.mode==="air"){let a=_e(r,o);if(m.popped&&m.vy<.3&&(!m.trick||m.turn>.9))for(let c of ah){let h=m.y-c.y;if(h<-.05||h>.065)continue;let l=r-c.ax,u=o-c.az,f=l*c.ux+u*c.uz;if(f<0||f>c.len)continue;let p=l*c.uz-u*c.ux,v=n*c.ux+s*c.uz;if(Math.abs(p)>(c.rail?.2:.17)||Math.abs(v)<.86)continue;let x=m.spin&&Math.abs(m.spun)>.8*vs,g=x?0:m.spin||gt.spin,d=jf();d&&m.combo.push(d),m.dir=Math.sign(v),m.th=Math.atan2(c.ux*m.dir,-c.uz*m.dir),m.slide=g,m.offX=m.offZ=0;let S=gt.on.down?"5-0":gt.on.up?"nosegrind":"50-50";if(g){let T=m.th+g*vs/2,_=Math.sin(T),D=-Math.cos(T),R=0;c.rail?R=gt.on.up?1:gt.on.down?-1:0:R=_*c.nx+D*c.nz<0?1:-1,S=R>0?"noseslide":R<0?"tailslide":"boardslide",m.offX=-R*_*.285,m.offZ=-R*D*.285}m.combo.push(S),m.mode="grind",m.edge=c,m.along=f,m.side=0,m.vy=0,m.landT=0,m.landHit=.5,m.unwind=!1,ii(g?"slide":"grind"),m.x=r,m.z=o;return}if(a>m.y+.06&&_e(m.x,m.z)<a-.03&&!m.unwind){rr("edge");return}if(m.y<=a&&m.vy<=0){let c=-m.vy;if(m.y=a,m.trick&&m.turn<.9){rr("not round in time");return}if(m.spin&&Math.abs(m.spun)<.8*vs){rr("not round in time");return}m.landHit=Math.min(1,c/3.2);let h=m.popped&&!m.trick&&!m.spin,l=jf();if(l?m.combo.push(l):h&&!m.combo.length&&m.combo.push("ollie"),m.v*=Math.max(.7,Math.cos(Xr(m.h-m.th))),ax(m.th),m.mode="ground",m.vy=0,m.landT=0,m.unwind=!1,Xf(r,o)&&m.v>.8){let u=m.landHit;_a(Math.min(3.5,1.9+c*.5),!0),m.power=.6,m.landHit=u,m.combo.push("bounce"),ii("boing")}else ii("land")}}if(m.x=r,m.z=o,ed(),m.mode!=="slam"){if(qr(m.x,m.z)){let a=m.x-n*m.v*i,c=m.z-s*m.v*i,h=!qr(a,m.z),l=m.v*Math.abs(h?n:s);if(h?m.x=a:m.z=c,l>1){rr("wall");return}m.v*=.97}td()}}var cx=i=>{m.h+=Xr(m.th-m.h)*bi(13,i)},td=()=>{(m.z<ih||m.z>sh)&&ba()},ed=()=>{for(let i of Fe){let t=m.x-i.x,e=m.z-i.z;if(Math.abs(t)>4||Math.abs(e)>4)continue;let n=Math.hypot(t,e),s=i.r+(m.mode==="grind"?.1:.17);if(n<s&&m.y<i.h){if(m.v>1.2){rr("post");return}m.v=0,m.x=i.x+t/n*s,m.z=i.z+e/n*s}}};var lx=Math.PI;var wa=6;var hx=8;var Ta=13;var ux=15,Yr=16;var Sa=(i,t,e,n,s,r,o,a=18)=>sn(new fs(1,a,Math.ceil(a*.7)).scale(i,t,e).translate(n,s,r),o);var fx=(i,t,e,n,s)=>{let r=Jf(i,t,e,n),o=r.attributes.vc.array;for(let a=0;a<o.length;a+=2)o[a]=s;return r};var dx=()=>ir([_i(.3,.03,.3,0,.015,0,Ta),sn(new Dn(.022,.115,.46,20).translate(0,.26,0),hx),sn(new Dn(.062,.083,.1,20,1,!0).translate(0,.29,0).scale(1.03,1,1.03),wa)]),px=()=>({body:ir([Sa(.065,.062,.15,0,.17,0,wa,12),Sa(.043,.043,.05,0,.27,-.115,wa,10),fx([0,.2,-.08],[0,.26,-.11],.045,.036,wa),sn(new ea(.014,.06,6).rotateX(-lx/2).translate(0,.262,-.185),Yr),_i(.07,.012,.11,0,.18,.18,Ta),_i(.008,.11,.008,-.025,.055,.01,Yr),_i(.008,.11,.008,.025,.055,.01,Yr),_i(.03,.006,.045,-.025,.003,-.01,Yr),_i(.03,.006,.045,.025,.003,-.01,Yr),Sa(.007,.007,.007,.034,.282,-.14,Ta,5),Sa(.007,.007,.007,-.034,.282,-.14,Ta,5)]),wing:(()=>{let i=[0,0,-.07,.22,.02,-.09,.5,0,.02,.3,.005,.06,0,0,.09],t=new ye;return t.setAttribute("position",new ne(i,3)),t.setIndex([0,1,4,1,3,4,1,2,3]),t.computeVertexNormals(),sn(t,ux)})()}),Aa=class{constructor(t,e){Bt(this,"cones",[]);Bt(this,"gulls",[]);Bt(this,"take",-1);let n=dx(),s=px();for(let[r,o]of Wf){let a=t(n);this.cones.push({m:a,x:r,z:o,p:a.position,v:new C,w:new C,on:!1})}qf.forEach(([r,o,a],c)=>{let h=new qe;e.add(h);let l=[1,-1].map(u=>{let f=new qe;f.position.set(u*.04,.2,-.02);let p=t(s.wing,f);return p.scale.x=u,h.add(f),f});t(s.body,h),this.gulls.push({o:h,wings:l,x:r,z:o,y:a||0,s:c*1.7,fly:-1,v:new C,h:c*2.3})}),this.reset()}reset(){for(let t of this.cones)t.p.set(t.x,_e(t.x,t.z),t.z),t.m.quaternion.identity(),t.on=!1,t.v.set(0,0,0);for(let t of this.gulls)t.fly=-1,t.o.position.set(t.x,t.y||_e(t.x,t.z),t.z),t.o.visible=!0}step(t,e){this.take!==m.take&&(this.take=m.take,this.reset());let n=Math.sin(m.th),s=-Math.cos(m.th),r=new Ae,o=new C;for(let a of this.cones){if(Math.abs(a.p.z-e.z)>14)continue;let c=a.p.x-e.x,h=a.p.z-e.z;if(Math.hypot(c,h)<.33&&e.y<a.p.y+.42&&!a.on&&m.v>.5){a.on=!0;let p=Math.sign(c*-s+h*n)||1;a.v.set(n*m.v*1.05-s*p*1.3,1.5+m.v*.22,s*m.v*1.05+n*p*1.3),a.w.set(s*9,p*4,-n*9),$e.push("cone")}if(!a.on)continue;a.v.y-=9.81*t,a.p.addScaledVector(a.v,t);let u=a.w.length();u>.05&&a.m.quaternion.premultiply(r.setFromAxisAngle(o.copy(a.w).divideScalar(u),u*t)).normalize(),o.set(0,1,0).applyQuaternion(a.m.quaternion);let f=_e(a.p.x,a.p.z)+.11*(1-Math.abs(o.y))+(o.y<0?.46*-o.y:0);if(a.p.y<f){a.p.y=f,a.v.y<-.6?(a.v.y*=-.38,$e.push("tock")):a.v.y=0,a.v.x*=1-3.2*t,a.v.z*=1-3.2*t,a.w.multiplyScalar(1-5*t);let p=new C(o.x,0,o.z);p.lengthSq()>.001&&a.w.addScaledVector(o.clone().cross(p.normalize()),t*30*Math.abs(o.y)),a.v.length()<.06&&a.v.set(0,0,0)}}for(let a of this.gulls){let c=a.o.position;if(Math.abs(c.z-e.z)>40)continue;a.s+=t;let h=c.x-e.x,l=c.z-e.z,u=Math.hypot(h,l);if(a.fly<0){let f=Math.pow(Math.max(0,Math.sin(a.s*2.1+a.h)),6);a.o.rotation.set(-f*.75,a.h+Math.sin(a.s*.4)*.8,0,"YXZ"),a.wings.forEach((p,v)=>p.rotation.set(0,(v?1:-1)*1.35,(v?1:-1)*-.25,"YXZ")),u<2.3&&!a.y&&m.v>.4&&(a.fly=0,a.v.set(h/u*1.6+n*1.8+Math.sin(a.h)*.8,2+Math.sin(a.h*3)*.5,l/u*1.6+s*2.4),$e.push("gull"))}else{a.fly+=t,a.v.y+=(1.6-a.v.y)*t,a.v.x*=1+.25*t,a.v.z*=1+.25*t,c.addScaledVector(a.v,t),a.o.rotation.set(.25,Math.atan2(-a.v.x,-a.v.z),0,"YXZ");let f=Math.sin(a.fly*24+a.h)*.85;a.wings.forEach((p,v)=>p.rotation.set(0,0,(v?-1:1)*(f+.15),"YXZ")),a.fly>9&&(a.o.visible=!1)}}}};var hh=i=>i-Math.floor(i),mx=i=>{let t=hh(i*.1031);return t*=t+33.33,t*=t+t,hh(t)};var gx=[[.035,.09,.06],[.16,.025,.022],[.022,.035,.085],[.3,.27,.2],[.028,.028,.03],[.32,.17,.03],[.1,.032,.06],[.05,.13,.15],[.34,.33,.31],[.13,.075,.04],[.022,.055,.035],[.24,.035,.03],[.035,.06,.13],[.2,.19,.17],[.05,.045,.04],[.33,.24,.05]],Ea=(i,t,e)=>i.map((n,s)=>n+(t[s]-n)*e),vx={1:[.78,.5,.035],2:[.42,.42,.41],3:[.46,.045,.04],4:[.6,.58,.54],5:[.58,.03,.026],6:[.76,.75,.72],7:[.045,.11,.042],8:[.82,.17,.02],10:[.48,.36,.22],11:[.05,.36,.37],12:[.7,.2,.33],13:[.022,.022,.022],14:[.66,.4,.28],15:[.36,.38,.41],16:[.8,.48,.05],17:[.8,.6,.2],18:[.8,.2,.015],19:[.85,.62,.16],20:[.1,.23,.15],21:[.1,.075,.055]},sd=(i,t,e,n)=>{let s=hh(e),r=Math.floor(e)%16,o=(Math.round(t)%20+20)%20,a;if(i===0)a=t>.5?[5,.3,.28,.25,0]:[5,.5,.47,.42,0];else if(i===1)a=[8,.3,.295,.285,.3];else if(i===4){let c=mx(t*1.7);a=c>.62?[1,.2,.125,.1,0]:[4,...Ea([.24,.22,.19],[.34,.32,.29],c),0]}else if(i===5)a=[0,.095,.082,.066,0];else if(i===6)a=[0,.032,.036,.034,.5];else if(i===7)a=[n<4.72?7:6,.38,.37,.355,0];else if(i===12)a=[0,.3,.3,.31,.8];else if(i===11)a=[0,.03,.028,.02,1];else if(i===13)a=[0,...vx[Math.round(t)]||[.3,.3,.3],[1,2,8,11,12,19].includes(Math.round(t))?.5:0];else if(i===10)a=t<.5?[3,.42,.425,.43,.1]:t<1.5?[8,.15,.073,.06,.5]:t<4.5?[14,.22,.17,.09,0]:t<5.5?[4,.33,.325,.316,.2]:[0,.05,.045,.04,.4];else if(i===14){let c=gx[Math.floor(e)%16];o===0?a=r===0||r===3?[1,...r===3?Ea([.27,.215,.14],[.33,.27,.19],s):Ea([.21,.085,.055],[.29,.125,.08],s),0]:r===1?[2,...[[.46,.42,.33],[.36,.37,.36],[.42,.3,.23],[.3,.35,.36],[.5,.49,.45]][Math.floor(s*5.5)%5],0]:r===2?[3,.33,.322,.305,0]:[4,.29,.285,.27,0]:o===1?a=[5,...Ea([.4,.385,.35],[.29,.28,.26],s),0]:o===4||o===9?a=[0,...c,.5]:o===11?a=[0,...c.map(h=>h*1.2+.04),0]:o===5?a=[0,.44,.43,.4,.2]:o===6?a=[10,.075,.08,.09,.3]:o===7?a=[0,.035,.037,.036,.4]:o===8?a=[11,.27,.28,.28,.3]:a=[0,.24,.11,.07,0]}else a=[0,.3,.3,.3,0];return a};var xx=["THE WET GULL","GRAND FRYERS","DAMP & SONS","LAST BUS BAR","CURTAINS CURTAINS","NO BOTHER TRAVEL","SLIGHTLY USED","LUCKY SEVENS","THE OTHER CHIPPER","GRAND SO CAFE","HALF PRICE HATS","SOUND OUT RECORDS","MIND YOUR STEP SHOES","BIG COAT LITTLE COAT","CLOSING DOWN SINCE 91","PHONE CARDS"];function rd(){let i=document.createElement("canvas");i.width=i.height=2048;let t=i.getContext("2d");t.fillStyle="#000",t.fillRect(0,0,2048,2048),t.fillStyle="#fff",t.textAlign="center",t.textBaseline="middle";let e=["bold 92px Georgia, serif",'900 88px "Arial Black", Arial, sans-serif',"italic bold 96px Georgia, serif",'bold 92px "Trebuchet MS", Arial, sans-serif'];return xx.forEach((n,s)=>{t.font=e[s%4],t.fillText(n,512+s%2*1024,Math.floor(s/2)*256+128,940)}),i}var fh=[[-17,52],[-18.6,64],[-16.4,-9],[-18.6,-20],[-16.6,-33],[-18.8,-55],[-17,-64],[-18.6,-73],[-17,-91],[-19,-123],[-17,-157],[-18.6,-165],[-17.2,-180],[-18.4,-212],[-1.1,-57],[-1.1,-71],[-1.1,-92],[-1.1,-111],[-1.1,-158],[-1.1,-190],[-1.1,-204],[20,-49.8],[28,-49.8]],uh=[];for(let i=-3;i<16;i++)uh.push([-2.02,2-18*i]),i!==7&&i!==12&&uh.push([-18,-7-18*i]);function od(){let i=Gr.z;Fe.push({x:-1.65,z:-40.2,r:.16,h:3.3},{x:11,z:-49.3,r:.08,h:7},{x:12.6,z:-49.9,r:.7,h:1.6});for(let t=0;t<8;t++)Fe.push({x:15.4+t*1.56,z:-48.6,r:.7,h:1});for(let[t,e]of uh)Fe.push({x:t,z:e,r:.15,h:8});for(let t=0;t<6;t++)Fe.push({x:-2.1,z:-24.5-t*1.6,r:.07,h:1});for(let[t,e]of fh)Fe.push({x:t,z:e,r:.24,h:5});for(let t=-2.5;t<=2.5;t++)Fe.push({x:Gr.col,z:i+t*Gr.bay,r:.82,h:12});Fe.push({x:Wi,z:oh,r:1.5,h:99});for(let t of rh)Fe.push({x:Wi,z:t.z,r:t.n==="oconnell"?2.5:.95,h:9})}function ad(i,t){let e=9,n=()=>(e=e*16807%2147483647)/2147483647,s=[],r=[],o=[],a=[];for(let[h,l]of fh)for(let u=0;u<i;u++){let f=n()*6.283,p=n(),v=3.3+p*5.9,x=Math.sin(Math.min(1,(v-2.7)/6.8)*2.7),g=(.5+2.5*x)*Math.pow(n(),.42),d=h+Math.cos(f)*g,S=l+Math.sin(f)*g,T=t*(.75+.6*n()),_=new C(Math.cos(f)*.9+n()-.5,.55+(p-.4)*1.2+n()*.4,Math.sin(f)*.9+n()-.5).normalize(),D=new C(n()-.5,n()-.5,n()-.5).cross(_).normalize(),R=_.clone().cross(D),E=s.length/3,L=Math.min(1,.35+.75*g/(.5+2.5*x)*(.55+.55*p)),w=Math.floor(n()*4),M=w%2*.5,I=Math.floor(w/2)*.5;for(let[G,P]of[[-1,-1],[1,-1],[1,1],[-1,1]])s.push(d+(D.x*G+R.x*P)*T,v+(D.y*G+R.y*P)*T,S+(D.z*G+R.z*P)*T),r.push(Math.cos(f)*.7+_.x*.3,.35+(p-.3),Math.sin(f)*.7+_.z*.3),o.push(M+(G+1)*.25,I+(P+1)*.25,L+Math.floor(n()*8));a.push(E,E+1,E+2,E,E+2,E+3)}let c=new ye;return c.setAttribute("position",new ne(s,3)),c.setAttribute("normal",new ne(r,3)),c.setAttribute("rp",new ne(o,3)),c.setAttribute("vc",new ne(new Float32Array(s.length/3*2),2)),c.setIndex(a),c}function cd(i=512){let t=document.createElement("canvas");t.width=t.height=i;let e=t.getContext("2d"),n=77,s=()=>(n=n*16807%2147483647)/2147483647,r=i/2;e.fillStyle="#4a6a2a",e.globalAlpha=.004,e.fillRect(0,0,i,i),e.globalAlpha=1;for(let o=0;o<4;o++){e.save(),e.beginPath(),e.rect(o%2*r,Math.floor(o/2)*r,r,r),e.clip(),e.translate(o%2*r+r/2,Math.floor(o/2)*r+r/2);for(let a=0;a<30;a++){let c=s()*6.283,h=Math.sqrt(s())*r*.4,l=r*(.1+.05*s());e.save(),e.translate(Math.cos(c)*h,Math.sin(c)*h),e.rotate(c+s()*2-1);let u=80+s()*60;e.fillStyle=`rgb(${u*.62|0},${u|0},${u*.34|0})`,e.beginPath(),e.moveTo(-l,0),e.quadraticCurveTo(-l*.1,-l*.72,l,0),e.quadraticCurveTo(-l*.1,l*.72,-l,0),e.fill(),e.strokeStyle="rgba(190,205,120,.45)",e.lineWidth=r*.006,e.beginPath(),e.moveTo(-l,0),e.lineTo(l*.9,0),e.stroke(),e.restore()}e.restore()}return t}var Xe=(i=0,t=0,e=0)=>new C(i,t,e);var qi=()=>new Ae,yx="root spine chest neck head clavL armL foreL handL finL legL shinL footL clavR armR foreR handR finR legR shinR footR".split(" "),dh=[-1,0,1,2,3,2,5,6,7,8,0,10,11,2,13,14,15,16,0,18,19],he={};yx.forEach((i,t)=>he[i]=t);var xs=Xe(0,1,0),ys=Xe(0,0,1),Kr=(i,t=0,e=1)=>Math.min(e,Math.max(t,i)),Se=(i,t,e)=>{let n=Kr((e-i)/(t-i));return n*n*(3-2*n)},Sn=(i,t,e)=>i+(t-i)*e,_x=new ee,Zr=Xe(),ph=Xe(),ld=Xe(),hd=(i,t)=>(Zr.copy(i).normalize(),ph.copy(t).addScaledVector(Zr,-t.dot(Zr)).normalize(),ld.crossVectors(Zr,ph),qi().setFromRotationMatrix(_x.makeBasis(Zr,ph,ld))),$r=(i,t,e,n)=>hd(e,n).multiply(hd(i,t).invert()),Un=(...i)=>i.flat(),Si=[[.52,.85,.15],[-.1,1,.1]],wi=[[.35,-.75,-.5],[-.2,-.6,-.8]],Jr=Un([-.03,-.155,.735],[.04,.3,.95],[.2,.95,-.3],[.08,.56,.83],[.3,.8,-.52],[.12,.5,.86],[.42,.78,-.42],[.24,.34,.91],[.74,.6,-.2],[.13,.05,.99],[.9,.42,-.16],[.27,.26,-.36],[-.42,-.02,-.13],...Si,...wi),Mx=Un([-.02,-.11,.905],[.02,.16,.98],[.2,.97,-.16],[.04,.27,.96],[.28,.9,-.27],[.06,.24,.97],[.4,.88,-.25],[.12,.18,.98],[.72,.66,-.15],[.06,.03,.99],[.92,.38,-.08],[.24,.2,-.42],[-.34,.02,-.34],...Si,...wi),mh=Un([-.02,-.2,.56],[.05,.52,.85],[.18,.86,-.52],[.1,.78,.63],[.26,.62,-.74],[.16,.7,.7],[.4,.62,-.66],[.28,.4,.87],[.76,.55,-.3],[.16,.1,.98],[.92,.34,-.2],[.24,.22,-.44],[-.38,.1,-.32],...Si,...wi),ud=Un([-.02,-.09,.9],[0,.1,.99],[.24,.96,-.1],[0,.16,.98],[.34,.92,-.12],[.02,.16,.98],[.46,.88,-.12],[.12,.24,.96],[.78,.6,-.22],[.1,.1,.98],[.9,.38,-.24],[.34,.3,.1],[-.4,.12,.14],...Si,...wi),gh=Un([-.02,-.14,.6],[.04,.34,.94],[.22,.92,-.34],[.08,.52,.85],[.3,.82,-.48],[.12,.46,.88],[.44,.78,-.42],[.24,.36,.9],[.78,.55,-.34],[.16,.14,.97],[.88,.34,-.36],[.38,.32,.04],[-.46,.06,.1],...Si,...wi),bx=Un([-.02,-.19,.58],[.05,.46,.88],[.2,.88,-.46],[.1,.7,.7],[.28,.7,-.66],[.14,.62,.76],[.42,.68,-.58],[.24,.38,.89],[.78,.54,-.3],[.14,.1,.98],[.9,.36,-.24],[.4,.3,-.2],[-.48,.06,-.1],...Si,...wi),Sx=Un([-.03,-.15,.7],[.04,.32,.94],[.2,.94,-.32],[.06,.52,.85],[.3,.82,-.48],[.08,.46,.88],[.44,.78,-.42],[.2,.34,.92],[.78,.56,-.26],[.12,.08,.99],[.9,.38,-.2],[.38,.34,-.06],[-.48,.12,.02],...Si,...wi),wx=Un([.1,-.03,.8],[.26,.06,.96],[.9,.42,-.24],[.46,.08,.88],[.86,.3,-.4],[.42,.06,.9],[.88,.2,-.4],[.3,.04,.95],[.96,.14,-.24],[.08,.02,.99],[.98,.12,-.06],[-.18,-.16,-.44],[.24,.16,-.4],[1,.25,.15],[1,.15,.1],[-.5,-.5,-.5],[-.6,-.1,-.8]),Tx=Un([.14,-.03,.84],[.34,.04,.94],[.92,.38,-.3],[.54,.06,.84],[.84,.26,-.46],[.48,.04,.88],[.88,.2,-.44],[.32,.04,.94],[.96,.14,-.24],[.08,.02,.99],[.98,.12,-.06],[.3,-.1,-.36],[-.36,.16,-.34],[1,.25,.15],[1,.15,.1],[-.5,-.5,-.5],[-.6,-.1,-.8]),Ax=Un([-.17,-.14,.74],[-.16,.3,.94],[.24,.92,-.3],[-.06,.48,.87],[.34,.82,-.46],[.02,.42,.9],[.48,.78,-.4],[.22,.3,.92],[.8,.54,-.26],[.12,.06,.99],[.92,.36,-.18],[.4,.32,.04],[-.46,.1,.06],...Si,...wi),vh=Un([-.03,-.035,1.035],[0,.07,.99],[.3,.95,-.05],[-.02,.05,.99],[.42,.9,-.03],[.01,.15,.98],[.52,.84,-.12],[.1,.16,.98],[.84,.52,-.08],[.06,.04,.99],[.97,.22,-.06],[.09,.05,-.485],[-.1,.03,-.485],[.45,.88,.1],[.12,1,.1],[.25,-.95,-.1],[-.25,-.95,-.1]),Ex=Un([-.02,-.085,.925],[.02,.22,.97],[.26,.95,-.2],[.04,.32,.95],[.34,.9,-.26],[.06,.28,.95],[.46,.86,-.24],[.14,.22,.96],[.82,.55,-.16],[.08,.04,.99],[.95,.28,-.08],[.44,.2,-.12],[-.46,.04,-.1],...Si,...wi),Ra=[{at:4,b:[.15,-.035,.1],look:[.93,.3,-.12],len:2.2,rub:.018},{at:0,a:[.115,.125,.055],b:[.105,.125,.07],len:6.5},{look:[.1,.98,-.05],len:1.9},{at:0,a:[.155,.06,.115],b:[.155,.06,.115],look:[.55,.62,-.55],len:2,rub:.03},{hip:[-.05,.01,-.02],len:4},{at:4,a:[.085,-.115,.15],look:[.8,.5,-.2],len:1.6,rub:.012},{look:[.62,.42,-.66],len:1.4},{at:0,a:[.2,.05,.015],b:[.2,.05,.015],look:[.8,.45,-.35],len:1.9,rub:.025}],Ca=i=>{let t=Math.max(0,Math.abs(i)-.245);return .342*t*Math.min(1,t/.035)},xh=Jr.length,si=(i,t,e)=>i.map((n,s)=>n+(t[s]-n)*e),Pa=class{constructor(t){Bt(this,"J",[]);Bt(this,"rows",Array.from({length:63},()=>new me));Bt(this,"bend",Xe());Bt(this,"balls",Array.from({length:12},()=>new me(0,-99,0,.01)));Bt(this,"X",Array.from({length:21},()=>Xe()));Bt(this,"R",Array.from({length:21},()=>qi()));Bt(this,"p",[...Jr]);Bt(this,"d",new Array(xh).fill(0));Bt(this,"hold",[1,1]);Bt(this,"yaw",[.55,.05]);Bt(this,"ff",[.125,-.2]);Bt(this,"g",1);Bt(this,"doll",null);Bt(this,"frame",qi());Bt(this,"at",Xe());Bt(this,"ay",0);Bt(this,"bal",0);Bt(this,"calm",0);Bt(this,"wait",2.2);Bt(this,"gt",-1);Bt(this,"gk",0);Bt(this,"gn",0);Bt(this,"hid",0);for(let e=0;e<21;e++)this.J.push(Xe(t[e*3],t[e*3+1],t[e*3+2]));this.ay=this.J[he.footL].y}reset(){this.p=[...vh],this.bal=this.calm=0,this.wait=2.2,this.gt=-1,this.d.fill(0),this.hold=[1,1],this.yaw=[.55,.05],this.ff=[.125,-.2],this.g=1,this.doll=null}swap(){this.g=m.g;for(let t of[this.p,this.d]){for(let e=0;e<xh;e+=3)t[e]=-t[e];for(let[e,n]of[[11,12],[13,14],[15,16]])for(let s=0;s<3;s++){let r=t[e*3+s];t[e*3+s]=t[n*3+s],t[n*3+s]=r}}this.hold.reverse(),this.yaw=[-this.yaw[1],-this.yaw[0]],this.ff=[-this.ff[1],-this.ff[0]]}want(){if(m.mode==="air"){if(!m.popped)return[si(Jr,gh,.4),13];let o=m.airT,a=o/Math.max(.2,m.airFor);return o<.075?[ud,30]:[a<.62?gh:si(gh,si(Jr,ud,.45),Se(.62,.95,a)),17]}if(m.mode==="grind"){let o=si(Sx,mh,m.c*.8);if(o[0]-=m.tilt*.5,m.slide){let a=m.th-m.h,c=Math.cos(a),h=Math.sin(a)*m.g,l=h<-.3?[.8,.1]:[c*.6+.1,h];o[24]=l[0],o[25]=l[1],o[30]=l[0],o[31]=l[1]}return[o,12]}if(m.landT<.16)return[si(Jr,bx,Kr(.35+m.landHit)),24];if(m.push>=0){let o=m.push;return[si(wx,Tx,Se(.22,.5,o)*(1-Se(.62,.85,o))).map((a,c)=>Sn(a,vh[c],Se(.66,1,o))),13]}if(m.man){let o=[...Ax];return m.man<0&&(o[0]=.13,o[3]=.12,o[9]=.1,o[15]=.14),o[2]+=Math.sin(m.t*3.1)*.012,o[35]+=Math.sin(m.t*4.3)*.1,o[38]+=Math.sin(m.t*3.7+1)*.12,[si(o,mh,m.c*.7),11]}let t=m.t,e=si(si(vh,Mx,.4*Se(5,8,m.v)),Ex,this.bal),n=m.lean*m.g,s=1-this.bal;e[0]+=Math.sin(t*.61)*.022*s,e[2]+=Math.sin(t*1.7)*.005-Math.abs(Math.sin(t*.61))*.01,e[4]+=Math.sin(t*.47+1)*.03;for(let[o,a]of[[33,0],[36,1.9]])e[o]+=Math.sin(t*1.23+a)*.022,e[o+1]+=Math.sin(t*.97+a)*.018,e[o+2]+=.02*Math.sin(t*1.7+a)*this.bal;if(e[31]+=.16*Math.sin(t*.39)+.1*Math.sin(t*.83+2),e[32]+=.07*Math.sin(t*.53+1),e[35]+=n*.18*this.bal,e[38]+=n*.2*this.bal,e[34]-=n*.1,e[37]-=n*.1,e[1]-=n*.06,this.gt>=0){let o=Ra[this.gk],a=Se(0,.42,this.gt)*(1-Se(o.len-.5,o.len,this.gt))*this.calm,c=(o.rub||0)*Math.sin(this.gt*9)*Se(.4,.7,this.gt);for(let[h,l]of[[o.a,33],[o.b,36]])if(h){let u=l===33==this.g>0,f=o.at,p=Xe(h[0]*(u?1:-1),h[1]+c,h[2]).applyQuaternion(this.R[f]).add(this.X[f]).sub(this.X[u?he.armL:he.armR]).applyQuaternion(this.frame.clone().invert()),v=[-p.z,p.x*this.g,p.y];for(let x=0;x<3;x++)e[l+x]=Sn(e[l+x],v[x],a);if(f===4){let x=l===33?45:48,g=[l===33?.45:-.55,-.15,-.85];for(let d=0;d<3;d++)e[x+d]=Sn(e[x+d],g[d],Se(0,.3,a))}}if(o.look)for(let h=0;h<3;h++)e[30+h]=Sn(e[30+h],o.look[h],a),e[24+h]=Sn(e[24+h],o.look[h],a*.45);if(o.hip)for(let h=0;h<3;h++)e[h]+=o.hip[h]*a}return e[2]-=m.brake*.07,e[0]-=m.brake*.1,e[33]+=m.brake*.16,e[35]+=m.brake*.14,[si(e,mh,Se(0,.85,m.c)),m.c>.02?14:m.landT<.9?6.5:6+5*this.bal]}idle(t){this.hid=this.gt>=0&&this.gk===1?Se(.55,.95,Se(0,.42,this.gt)*(1-Se(Ra[1].len-.5,Ra[1].len,this.gt))*this.calm):0;let e=m.mode==="ground"&&m.push<0&&m.c<.02&&!m.man&&m.brake<.05&&m.landT>1;this.bal+=(Se(.05,.34,Math.abs(m.lean)+Math.abs(m.steer)*.1+(m.landT<.8?.1:0))-this.bal)*(1-Math.exp(-t*7)),this.calm+=((e&&this.bal<.3?1:0)-this.calm)*(1-Math.exp(-t*(e?4:16))),this.gt>=0?(this.gt+=t,(this.gt>Ra[this.gk].len||this.calm<.05)&&(this.gt=-1,this.wait=1.4+2.8*(this.gn*.618%1))):e&&this.bal<.15&&(this.wait-=t,this.wait<0&&(this.gk=[0,2,1,6,3,4,5,2,7,1,0,4][this.gn++%12],this.gt=0))}update(t,e,n){if(this.doll){this.doll.step(t),this.fromDoll(),this.finish();return}this.idle(t);let[s,r]=this.want();for(let P=0;P<xh;P++){let F=r*r*(s[P]-this.p[P])-2*r*.86*this.d[P];this.d[P]+=F*t,this.p[P]+=this.d[P]*t}this.g!==m.g&&this.swap();let o=this.g,a=m.h+m.yo,c=(P,F,J)=>Xe(F*o,J,-P),h=this.frame.setFromEuler(new mn(0,-a,-m.lean,"YXZ")),l=this.at.copy(n),u=this.p,f=P=>c(u[P*3],u[P*3+1],u[P*3+2]).applyQuaternion(h),p=f(0).add(l),v=qi(),x=Xe(),g=Xe();e.decompose(x,v,g);let d=m.push,S=m.mode==="air",T=d>=0?Se(.02,.16,d)*(1-Se(.72,.95,d)):0,_=d>=0?Se(0,.15,d)*(1-Se(.78,1,d)):0,D=S&&m.trick!=="",R=Math.max(m.c,m.man>0?1:0,S&&m.popped&&m.airT<.2?1:0),E=m.airT/Math.max(.2,m.airFor),L=qi().setFromEuler(new mn(0,-a,0)),w=[],M=[],I=[];for(let P of[0,1]){let F=P?m.man<0?-.17:Sn(-.205,-.285,R):m.man<0?.275:S&&m.popped?Sn(.205,.15,Se(.35,.9,E)):Sn(.125,.115,R),J=P?Sn(.06,0,R)+T*1.3+m.brake*.8:Sn(Sn(.55,.42,R),1.38,_),V=1-Math.exp(-t*(S?22:13));this.ff[P]+=((P?F:Sn(F,.11,_))-this.ff[P])*V,this.yaw[P]+=(J-this.yaw[P])*(1-Math.exp(-t*16));let st=D?1-Se(0,.16,m.turn)+Se(P?.8:.74,1,m.turn):S?1:P?1-Math.max(T,m.brake):1;this.hold[P]=D||d>=0||m.brake>.01?st:this.hold[P]+(st-this.hold[P])*(1-Math.exp(-t*26));let W=this.hold[P],rt=this.ff[P],vt=this.yaw[P],Et=(Ca(rt+.045)-Ca(rt-.045))/.09,Ft=c(-Et,0,1).normalize(),ft=c(Math.sin(vt),Math.cos(vt),0),K=ft.clone().addScaledVector(Ft,-ft.dot(Ft)).normalize(),Y=c(rt,0,.1235+(Ca(rt+.045)+Ca(rt-.045))/2).addScaledVector(Ft,this.ay).addScaledVector(K,-.065).applyMatrix4(e);Ft.applyQuaternion(v),K.applyQuaternion(v);let ot,lt=xs.clone(),Tt=ft.applyQuaternion(L);if(S||d<0&&m.brake<=.01)ot=Y.clone().addScaledVector(xs,P?.15:.17);else{let kt=Se(.18,.56,d),Xt=d>=0?.1*(1-Se(.08,.2,d))+.2*Se(.52,.66,d):0;ot=d<0?c(-.2,.13,0):c(Sn(.16,-.52,kt)+.25*Se(.62,.9,d),.125,0),ot.applyQuaternion(L).add(l),ot.y=_e(ot.x,ot.z)+this.ay+.002+Xt,ot.y>l.y+.32&&(ot.y=l.y+this.ay),d>.5&&lt.add(c(.7*Se(.5,.64,d)*(1-Se(.7,.9,d)),0,0).applyQuaternion(L))}w.push(Y.lerp(ot,1-W)),M.push(lt.lerp(Ft,W).normalize()),I.push(Tt.lerp(K,W).normalize())}let G=(P,F)=>o>0?[P,F]:[F,P];o<0&&(w.reverse(),M.reverse(),I.reverse());for(let P=0;P<3;P++)for(let F of[0,1]){let J=he[F?"legR":"legL"],V=this.J[J].clone().sub(this.J[0]).applyQuaternion($r(xs,ys,f(1),f(2))).add(p),st=this.J[J].distanceTo(this.J[J+1])+this.J[J+1].distanceTo(this.J[J+2]),W=V.distanceTo(w[F])-st*.985;W>0&&p.add(w[F].clone().sub(V).normalize().multiplyScalar(W))}this.solve(p,[1,3,5,7,9].map(P=>[f(P),f(P+1)]),G(f(11),f(12)),!1,G(f(15),f(16)),w,G(f(13),f(14)),M,I),this.finish()}solve(t,e,n,s,r,o,a,c,h){let{J:l,X:u,R:f}=this;e.forEach(([v,x],g)=>f[g].copy($r(xs,ys,v,x))),u[0].copy(t);let p=v=>u[v].copy(l[v]).sub(l[dh[v]]).applyQuaternion(f[dh[v]]).add(u[dh[v]]);for(let v of[1,2,3,4])p(v);for(let v of[0,1]){let x=v?he.clavR:he.clavL,g=x+1;p(x),f[x].copy(f[2]).multiply(qi().setFromAxisAngle(ys,v?.08:-.1)),p(g),this.limb(g,s?n[v].clone():n[v].clone().add(u[g]),r[v],ys);let d=l[g+2].clone().sub(l[g+1]).normalize();f[g+2].copy(f[g+1]).multiply(qi().setFromAxisAngle(d.clone().cross(ys).normalize(),.12)),p(g+3),f[g+3].copy(f[g+2]).multiply(qi().setFromAxisAngle(d.clone().cross(xs).normalize(),-.38));let S=v?he.legR:he.legL;p(S);let T=this.limb(S,o[v],a[v],Xe(0,0,-1));v?this.bend.y=T:this.bend.x=T,f[S+2].copy($r(xs,ys,c[v],h[v]))}}limb(t,e,n,s){let{J:r,X:o,R:a}=this,c=t+1,h=t+2,l=r[c].distanceTo(r[t]),u=r[h].distanceTo(r[c]),f=o[t],p=e.clone().sub(f),v=Kr(p.length(),.12,(l+u)*.995);p.normalize();let x=(l*l-u*u+v*v)/(2*v),g=Math.sqrt(Math.max(l*l-x*x,1e-5)),d=n.clone().addScaledVector(p,-n.dot(p));d.lengthSq()<1e-6&&d.set(p.y,-p.x,.01),d.normalize(),o[c].copy(f).addScaledVector(p,x).addScaledVector(d,g),o[h].copy(f).addScaledVector(p,v);let S=o[c].clone().sub(f).normalize(),T=o[h].clone().sub(o[c]).normalize(),_=S.clone().cross(T).normalize(),D=r[c].clone().sub(r[t]).normalize(),R=r[h].clone().sub(r[c]).normalize();return a[t].copy($r(D,D.clone().cross(s),S,_)),a[c].copy($r(R,R.clone().cross(s),T,_)),Math.acos(Kr(S.dot(T),-1,1))*57.3}finish(){let{J:t,X:e,R:n,rows:s,balls:r}=this,o=new ee,a=Xe(1,1,1);for(let h=0;h<21;h++){let l=h===he.finL||h===he.finR,u=this.doll?0:this.hid;u>0&&(l||h===he.handL||h===he.handR)?o.compose(l?e[h].clone().lerp(e[h-1],.94*u):e[h],n[h],Xe(1,1,1).multiplyScalar(1-.94*u)):o.compose(e[h],n[h],a);let f=o.elements,p=t[h];for(let v=0;v<3;v++)s[h*3+v].set(f[v],f[4+v],f[8+v],f[12+v]-f[v]*p.x-f[4+v]*p.y-f[8+v]*p.z)}let c=(h,l,u,f=0)=>r[h].set(l.x,l.y+f,l.z,u);c(4,e[he.footL],.062,-.04),c(5,e[he.footR],.062,-.04),c(6,e[0],.2),c(7,e[2],.2),c(8,e[4],.12,.08),c(9,e[he.shinL],.085),c(10,e[he.shinR],.085),c(11,e[he.handR],.05)}fall(t){this.doll=new yh(this,t)}fromDoll(){let t=this.doll.p,e=(g,d)=>t[g].clone().sub(t[d]),n=e(1,0).normalize(),s=e(9,12),r=e(3,6),o=s.clone().cross(n).normalize(),a=r.clone().cross(n).normalize(),c=e(2,1).normalize(),h=r.clone().cross(c).normalize(),l=o.clone().add(a).normalize(),u=(g,d,S,T,_)=>t[d].clone().sub(t[g].clone().add(t[S]).multiplyScalar(.5)).addScaledVector(T,_),f=(g,d)=>t[d].clone().sub(t[g]).normalize(),p=f(11,15),v=f(14,16),x=(g,d,S)=>t[g].clone().sub(t[d]).addScaledVector(S,-t[g].clone().sub(t[d]).dot(S)).normalize();this.solve(t[0].clone(),[[n,o],[n,l],[n,a],[c,h],[c,h]],[t[5],t[8]],!0,[u(3,4,5,a,-.03),u(6,7,8,a,-.03)],[t[11],t[14]],[u(9,10,11,o,.05),u(12,13,14,o,.05)],[x(10,11,p),x(13,14,v)],[p,v])}},yh=class{constructor(t,e){Bt(this,"p");Bt(this,"q");Bt(this,"st",[]);Bt(this,"r",[.12,.13,.1,.07,.045,.04,.07,.045,.04,.09,.06,.06,.09,.06,.06,.035,.035]);Bt(this,"hit",0);let n=t.X,s=f=>ys.clone().applyQuaternion(t.R[f]).multiplyScalar(.13).add(n[f]).add(Xe(0,-.02,0)),r=[0,2,4,he.armL,he.foreL,he.handL,he.armR,he.foreR,he.handR,he.legL,he.shinL,he.footL,he.legR,he.shinR,he.footR];this.p=r.map(f=>n[f].clone()),this.p[2].add(xs.clone().applyQuaternion(t.R[4]).multiplyScalar(.09)),this.p.push(s(he.footL),s(he.footR));let o=(f,p)=>this.p[f].distanceTo(this.p[p]),a=(...f)=>f.forEach(([p,v])=>this.st.push([p,v,o(p,v),0])),c=(f,p,v)=>this.st.push([f,p,v,1]),h=(f,p,v)=>this.st.push([f,p,v,2]);a([0,1],[0,9],[0,12],[9,12],[1,3],[1,6],[3,6],[1,2],[3,4],[4,5],[6,7],[7,8],[9,10],[10,11],[12,13],[13,14],[11,15],[14,16],[1,9],[1,12],[0,3],[0,6]),c(2,3,.2),c(2,6,.2),c(2,0,.5),c(3,5,.22),c(6,8,.22),c(9,11,.34),c(12,14,.34),c(10,13,.14),c(11,14,.14),c(1,10,.3),c(1,13,.3),c(10,15,.3),c(13,16,.3),c(5,0,.16),c(8,0,.16),h(10,15,.46),h(13,16,.46);let l=this.p[0].y-.5,u=1/120;this.q=this.p.map((f,p)=>{let v=Kr((f.y-l)/1.1,-.4,1.1),x=.35+.85*v,g=p===5||p===8?1.25:1;return f.clone().addScaledVector(e,-u*x*g).add(Xe(0,-u*.35*v,0))})}step(t){let{p:e,q:n,r:s}=this,r=or*t*t;for(let o=0;o<e.length;o++){let a=e[o],c=n[o],h=a.x+(a.x-c.x)*.9985,l=a.y+(a.y-c.y)*.9985-r,u=a.z+(a.z-c.z)*.9985;c.copy(a),a.set(h,l,u)}for(let o=0;o<14;o++){for(let[l,u,f,p]of this.st){let v=e[l],x=e[u],g=x.x-v.x,d=x.y-v.y,S=x.z-v.z,T=Math.hypot(g,d,S)+1e-9;if(p===1&&T>f||p===2&&T<f)continue;let _=l<2?.35:1,D=u<2?.35:1,R=(T-f)/T/(_+D);v.x+=g*R*_,v.y+=d*R*_,v.z+=S*R*_,x.x-=g*R*D,x.y-=d*R*D,x.z-=S*R*D}let a=e[9].clone().sub(e[12]),c=e[1].clone().sub(e[0]),h=a.cross(c).normalize();for(let[l,u,f,p]of[[9,10,11,1],[12,13,14,1],[3,4,5,-1],[6,7,8,-1]]){let v=(e[u].x-(e[l].x+e[f].x)/2)*h.x+(e[u].y-(e[l].y+e[f].y)/2)*h.y+(e[u].z-(e[l].z+e[f].z)/2)*h.z,x=.02-v*p;x>0&&(e[u].addScaledVector(h,x*p*.3),e[l].addScaledVector(h,-x*p*.1),e[f].addScaledVector(h,-x*p*.1))}for(let l=0;l<e.length;l++){let u=e[l],f=n[l],p=_e(u.x,u.z)+s[l];if(u.y<p){if(p-u.y>.13){u.x=f.x,u.z=f.z;continue}let v=o?0:l<3||l===9||l===12?.03:.045;o===0&&(this.hit=Math.max(this.hit,(f.y-u.y)/t)),u.y=p,f.y<p-.002&&(f.y=p-.002),f.x+=(u.x-f.x)*v,f.z+=(u.z-f.z)*v,f.y>u.y&&(f.y=u.y+(f.y-u.y)*.3)}for(let v of Fe){let x=u.x-v.x,g=u.z-v.z,d=Math.hypot(x,g),S=v.r+s[l];d<S&&u.y<v.h&&(u.x=v.x+x/d*S,u.z=v.z+g/d*S)}gs(u,s[l])}}}};var Je=C,Nn=.055,Fn=.065,wn=.13,cr=1.6,Rx=9.81,Cx=.55,Px=[[-Nn,-Fn,-wn],[Nn,-Fn,-wn],[-Nn,Fn,-wn],[Nn,Fn,-wn],[-Nn,-Fn,wn],[Nn,-Fn,wn],[-Nn,Fn,wn],[Nn,Fn,wn],[0,.165,-.075],[0,.165,.075]].map(i=>new Je(i[0],i[1],i[2])),Ix=new Je(3/(cr*(Fn*Fn+wn*wn)),3/(cr*(Nn*Nn+wn*wn)),3/(cr*(Nn*Nn+Fn*Fn))).multiplyScalar(.8),fn=new Je,_h=new Je,ar=new Je,_s=new Je,Ia=new Je,fd=new Ae,Lx=new Ae,Mh=new Je(0,0,-wn-.005),Xi=class{constructor(){Bt(this,"p",new Je);Bt(this,"v",new Je);Bt(this,"q",new Ae);Bt(this,"w",new Je);Bt(this,"hits",0);Bt(this,"knock",0);Bt(this,"still",0);Bt(this,"soft",1)}copy(t){return this.p.copy(t.p),this.v.copy(t.v),this.q.copy(t.q),this.w.copy(t.w),this.hits=0,this.knock=0,this.still=0,this.soft=t.soft,this}inv(t){return t.applyQuaternion(fd).multiply(Ix).applyQuaternion(this.q)}push(t,e,n){_h.copy(this.w).cross(fn).add(this.v);let s=_h.dot(t);if(s>=0)return 0;ar.copy(fn).cross(t);let r=1/cr+this.inv(ar).cross(fn).dot(t),o=-(1+(s<-.7?e:0))*s/r;Ia.copy(t).multiplyScalar(o),_s.copy(_h).addScaledVector(t,-s);let a=_s.length();if(a>1e-4){_s.divideScalar(a),ar.copy(fn).cross(_s);let c=1/cr+this.inv(ar).cross(fn).dot(_s);Ia.addScaledVector(_s,-Math.min(n*o,a/c))}return this.v.addScaledVector(Ia,1/cr),ar.copy(fn).cross(Ia),this.w.add(this.inv(ar)),-s}step(t,e){let s=t/4;for(let r=0;r<4;r++){this.v.y-=Rx*s,this.p.addScaledVector(this.v,s);let o=this.w.length();o>1e-4&&this.q.premultiply(Lx.setFromAxisAngle(_s.copy(this.w).divideScalar(o),o*s)).normalize(),fd.copy(this.q).invert();let a=0,c=0;for(let u of Px){fn.copy(u).applyQuaternion(this.q);let f=this.p.x+fn.x,p=this.p.y+fn.y,v=this.p.z+fn.z,x=_e(f,v)-p;if(x<=0)continue;if(x>.14){this.p.x-=this.v.x*s*2,this.p.z-=this.v.z*s*2,this.v.x*=-.3,this.v.z*=-.3;break}c++,a=Math.max(a,x);let g=this.push(Dx,.34*this.soft,Cx);g>.7&&(this.hits++,this.knock=Math.max(this.knock,g))}if(a&&(this.p.y+=Math.max(0,a-.001)*.5),c>(this.soft<1?0:2)){let u=Math.exp(-s*(this.soft<1?3:5));this.w.multiplyScalar(u),this.v.multiplyScalar(u)}if(e)for(let u of e){fn.copy(u).sub(this.p);let f=fn.length();if(f>.23||f<.001)continue;let p=dd.copy(fn).divideScalar(-f);fn.setLength(Math.min(f,.09)),this.push(p,.1,.3),this.p.addScaledVector(p,(.23-f)*.3)}for(let u of Fe){let f=this.p.x-u.x,p=this.p.z-u.z;if(Math.abs(p)>2)continue;let v=Math.hypot(f,p),x=u.r+.1;v<x&&this.p.y<u.h&&(fn.set(-f/v*.09,0,-p/v*.09),this.push(dd.set(f/v,0,p/v),.35,.3),this.p.x=u.x+f/v*x,this.p.z=u.z+p/v*x)}let h=this.p.x,l=this.p.z;gs(this.p,.16),this.p.x!==h&&(this.v.x*=-.3),this.p.z!==l&&(this.v.z*=-.3)}this.still=this.v.lengthSq()+this.w.lengthSq()*.01<.004?this.still+t:0}lens(t){return t.copy(Mh).applyQuaternion(this.q).add(this.p)}},Dx=new Je(0,1,0),dd=new Je,bh=(i,t,e,n,s,r)=>{let o=new Xi().copy(i),a=-1e9;t(o,0);let c=new Je,h=new Je,l=new Je,u=new Je,f=new Xi;for(let p=0;p<e;p++){f.copy(i),t(f,p);let v=f.w.clone(),x=f.v.clone();for(let d=0;d<s*60;d++)f.step(1/60);c.set(0,0,-1).applyQuaternion(f.q),h.set(0,1,0).applyQuaternion(f.q),f.lens(u),l.copy(n).sub(u).normalize();let g=c.dot(l)*2-Math.max(0,-c.y-.22)*5-Math.max(0,c.y-.5)*2.5+(Math.abs(h.y)<.8?r:0)-(u.y-_e(u.x,u.z)<.03?3:0)-p*.01;g>a&&(a=g,o=new Xi().copy(i),o.v.copy(x),o.w.copy(v))}return o.score=a,o};function pd({set:i,live:t,body:e,rig:n,boardG:s,deckG:r,wheels:o,cam:a,dome:c,things:h}){let l={p:new C,v:new C,a:new C,h:0,roll:0,kick:0,low:0},u=[],f=new C,p={p:new C,v:new C,w:new C,q:new Ae,down:0},v={follow:{o:[-.58,.24,1.02],l:[.1,.74,-.14],r:-.05},side:{o:[1.1,.22,-.34],l:[0,.78,.02],r:.07},front:{o:[.58,.22,-1.08],l:[.04,.8,.06],r:.05},wide:{o:[-.95,.34,1.75],l:[.35,.62,-.5],r:-.03},gpo:{o:[-17,1.6,-.4],l:[7,5.6,-.4],r:0},corner:{o:[-1.2,1.5,3.2],l:[2.2,2.2,-3],r:0},lane:{o:[-1.6,1.4,1],l:[3,1.9,-1.4],r:0},face:{o:[.38,1.1,-.62],l:[.1,1.36,-.14],r:0},sun:{o:[-1,.5,1],l:[1.5,.75,-1],r:0},near:{o:[-1.5,.95,-1],l:[.9,.1,-3.6],r:0},prop:{o:[-.7,.62,1],l:[1.3,.3,-2.6],r:0},house:{o:[-1.6,1.3,1.5],l:[6,4,-4.5],r:0},over:{o:[-6,1.7,3],l:[-14,3.2,-8],r:0},side2:{o:[-2.5,1.6,1],l:[9,.6,-5],r:0},gest:{o:[.62,1.22,-.34],l:[0,1.22,0],r:0},feet:{o:[.55,.62,-.05],l:[0,.1,-.02],r:0},ground:{o:[-.42,.16,.62],l:[.1,.12,-.6],r:-.04}},x=q=>new C(q[0],q[1],q[2]),g=q=>Math.sin(q*1.7)*.5+Math.sin(q*3.1+1.3)*.3+Math.sin(q*7.3+.4)*.2,d=new C(0,1,0),S=(q,it)=>x(q).applyAxisAngle(d,-it),T=(q,it,et)=>{let at=Math.min(1,Math.max(0,(et-q)/(it-q)));return at*at*(3-2*at)},_=0,D=-1,R=0,E=!1,L=0,w=0,M=new qe,I=new qe,G=new qe;M.add(I),I.add(G),I.position.y=-.075;let P={on:!1,kind:"",t:0,n:0,wait:32,hit:0,box:new Xi,turn:0},F={t:9,s:1,want:0,post:null},J={t:9,s:1},V={on:!1,t:0,v:new C,side:1},st=()=>{let q=Math.sin(m.th),it=-Math.cos(m.th);if(qr(m.x+q*13,m.z+it*13))return!1;for(let et=1;et<14;et+=.35){let at=m.x+q*et,ht=m.z+it*et;if(Math.abs(_e(at,ht)-m.y)>.05||Fe.some(A=>Math.hypot(at-A.x,ht-A.z)<A.r+.4))return!1}return!0},W=(q,it)=>{P.on=!0,P.kind=q,P.t=P.hit=0,P.n++,P.box=it,J.t=9,F.t=9,F.want=0,$e.push("trip")},rt=()=>{let q=new Xi;return q.q.copy(a.quaternion),q.p.copy(l.p).sub(Mh.clone().applyQuaternion(q.q)),q},vt=()=>{if(P.on)return;let q=new C(Math.sin(l.h),0,-Math.cos(l.h)),it=new C(-q.z,0,q.x),et=n.position.clone().addScaledVector(f,2.4);et.y+=.6,W("slip",bh(rt(),(at,ht)=>{let A=ht%2?-1:1,y=ht/24;at.v.copy(l.v).multiplyScalar(.75).addScaledVector(it,A*(.15+.3*y)),at.v.y=2+.7*(ht*7%5)/5,at.w.copy(it).multiplyScalar(-(5.5+5*(ht*5%7)/7)).addScaledVector(q,A*(1.2+3.5*(ht*3%4)/4)).addScaledVector(d,A*.8)},24,et,2.2,.7))},Et=()=>{if(P.on)return;let q=n.position.clone(),it=q.clone().sub(l.p).setY(0),et=Math.max(.3,it.length()),at=it.divideScalar(et),ht=new C(-at.z,0,at.x),A=q.clone();A.y=_e(A.x,A.z)+.2,W("over",bh(rt(),(y,B)=>{let $=B%2?-1:1,j=.6+.03*(B%5),Z=et+.75+.12*(B%4);y.v.copy(at).multiplyScalar(Z/j).addScaledVector(ht,$*.12),y.v.y=Ft*j/2+(.1-l.p.y+_e(q.x,q.z))/j,y.soft=.35,y.w.copy(ht).multiplyScalar(-(.9+.42*(B*5%6))).addScaledVector(at,$*.55*(B%4)).addScaledVector(d,$*.5*(B%3))},24,A,1.9,.5))},Ft=9.81,ft=q=>{let it=P,et=it.box,at=et.hits;it.t+=q,et.knock=0,it.kind==="slip"&&it.t>2.9&&!e.doll?(et.p.y+=q*(it.t-2.9)*4,et.v.y=0,et.w.set(1.4,.5,.3),et.q.premultiply(new Ae().setFromAxisAngle(new C(1,.3,0).normalize(),q*(it.t-2.9)*5)).normalize()):et.step(q,it.kind==="over"&&it.t>.1?e.X:void 0),(et.knock>.8&&et.hits>at&&it.t-it.last>.05||et.hits&&!it.hit)&&(l.kick=Math.min(1,et.knock*.3),$e.push("clack"),it.last=it.t),it.hit=et.hits,et.lens(l.p),l.p.y=Math.max(l.p.y,_e(l.p.x,l.p.z)+.06),l.v.copy(et.v),l.kick*=Math.exp(-q*7),it.t>3.2&&!e.doll&&m.mode==="ground"&&m.push<0&&(se(),t.have=!1)},K=()=>{J.t=0,J.s*=-1,$e.push("thumb")},Y=()=>{let q=Math.sin(l.h),it=-Math.cos(l.h),et=Fe.filter(at=>at.h>.9).map(at=>{let ht=at.x-l.p.x,A=at.z-l.p.z;return{p:at,a:ht*q+A*it,b:Math.abs(-ht*it+A*q)}}).filter(at=>at.a>2.2&&at.a<6&&at.b<at.p.r+1.3&&(at.p.x-n.position.x)*-it+(at.p.z-n.position.z)*q<-.25-at.p.r).sort((at,ht)=>at.a-ht.a)[0];return et?(F.want=2.2,F.post=et.p,!0):!1},ot=()=>{if(P.on||V.on)return;let q=new C(Math.sin(l.h),0,-Math.cos(l.h)),it=Math.max(3.2,Math.min(5,Math.hypot(l.v.x,l.v.z))),et=l.p.x-n.position.x,at=l.p.z-n.position.z;V.on=!0,V.t=0,V.v.copy(q).multiplyScalar(it),V.side=Math.sign(et*-q.z+at*q.x)||-1,$e.push("skid")},lt=["thumb","slip","pole"],Tt=q=>q==="thumb"?(K(),!0):q==="pole"?Y():(vt(),!0),kt=()=>{if(!P.on){if(m.mode==="slam"){(P.alt=!P.alt)?ot():Et();return}for(let q=0;q<3;q++)if(Tt(lt[P.turn++%3]))return}},Xt=q=>{J.t+=q,F.t+=q,F.want-=q;let it=m.mode==="slam";if(it&&!E&&R++,E=it,!i.trip||P.on)return;if(it){let at=R%9;m.slamT<.5&&!V.on&&((at===2||at===7)&&m.slamT>.08?ot():at===5&&m.slamT>.42&&Et());return}if(m.v>2.4&&m.mode==="ground"&&(P.wait-=q),P.wait>0||m.v<3||m.mode!=="ground"||m.c||m.push>=0||m.man||Math.abs(m.lean)>.06)return;let et=lt[P.turn%3];et==="slip"&&!st()||(Tt(et)?(P.turn++,P.wait=30+P.turn*37%35):P.wait<-25&&P.turn++)},se=()=>{P.on=!1,P.last=-1,V.on=!1,F.want=0,F.t=9,u.length=0;let q=v[i.shot]||v.follow;e.reset(),ue(0),f.set(Math.sin(m.th)*m.v,0,-Math.cos(m.th)*m.v);for(let it=0;it<50;it++)ue(1/120);l.h=m.h,l.p.copy(n.position).add(S(q.o,l.h)),l.v.copy(f),l.a.copy(n.position).add(S(q.l,l.h)),l.kick=l.low=0,D=m.take},zt=()=>{ba(),se()},ue=q=>{if(m.mode==="slam"){if(!e.doll){let it=new C(Math.sin(m.th),0,-Math.cos(m.th));e.fall(it.clone().multiplyScalar(m.v*(m.why==="post"||m.why==="wall"||m.why==="edge"?.45:1)).add(new C(0,Math.max(m.vy*.5,.4),0))),p.p.copy(s.position),p.q.copy(s.quaternion),p.v.copy(it).multiplyScalar(m.why==="kerb"||m.why==="post"||m.why==="wall"?-m.v*.18:m.v*.55).add(new C(it.z*-.5,1.5,it.x*.5)),p.w.set(3*it.z,2.2,5),p.down=0}for(let it=0;q>0&&it<1;it++){p.v.y-=9.81*q,p.p.addScaledVector(p.v,q);let et=p.w.length();et>.01&&p.q.premultiply(new Ae().setFromAxisAngle(p.w.clone().divideScalar(et),et*q)).normalize();let at=new C(0,1,0).applyQuaternion(p.q),ht=new C(1,0,0).applyQuaternion(p.q),A=_e(p.p.x,p.p.z),y=A+(at.y>0?.075:.062)*Math.abs(at.y)+.1*Math.abs(ht.y)+.36*Math.abs(new C(0,0,1).applyQuaternion(p.q).y);if(p.p.y<y){p.p.y+=Math.min(y-p.p.y,.02),p.v.y<0&&(p.v.y*=-.32);let B=new C(0,at.y>=-.05?1:-1,0),$=at.clone().cross(B);p.w.multiplyScalar(Math.exp(-q*9)).addScaledVector($,q*90);let j=Math.exp(-q*(at.y>.9?.5:2.6));p.v.x*=j,p.v.z*=j}{let B=p.p.x,$=p.p.z;gs(p.p,.2),p.p.x!==B&&(p.v.x*=-.4),p.p.z!==$&&(p.v.z*=-.4)}}s.position.copy(p.p),s.quaternion.copy(p.q),r.rotation.z*=.9,_+=p.v.length()*q}else{let it=m.airT,et=it/Math.max(.2,m.airFor),at=m.mode==="air"&&m.popped,ht=m.trick?.34:.62,A=at?ht*T(0,.07,it)*(1-T(.1,.52,et))-.05*Math.sin(Math.min(1,Math.max(0,(et-.55)/.45))*Math.PI):0;L+=(A-L)*(1-Math.exp(-q*48)),q===0&&(L=A);let y=at?.24*Math.sin(Math.max(0,L))*Math.exp(-it*7):0,B=m.trick?Ma[m.trick]:null,$=m.turn*m.turn*(3-2*m.turn)*.35+m.turn*.65,j=B?$*6.2832*B.roll*m.g:0,Z=B?$*6.2832*B.yaw*m.g:0,wt=m.h+m.yo,dt=m.mode==="ground"&&m.y>-.05?Math.exp(-((m.z%.8+.8)%.8*m.v*9))*.0022:0,xt=m.mode==="ground"?Math.atan((_e(m.x+Math.sin(m.h)*.18,m.z-Math.cos(m.h)*.18)-_e(m.x-Math.sin(m.h)*.18,m.z+Math.cos(m.h)*.18))/.36):0;w+=((Math.abs(xt)<.2?xt:0)-w)*(1-Math.exp(-q*25)),s.position.set(m.x,m.y+.075+y+dt+Math.sin(Math.abs(m.tilt))*.18,m.z),M.position.copy(s.position),M.rotation.set(L+m.tilt+w,-wt,0,"YXZ"),G.rotation.z=r.rotation.z=-m.lean*.42,M.updateMatrixWorld(!0),s.rotation.set((L+m.tilt+w)*(m.par?-1:1),-wt-Z-m.par*Math.PI,j*(m.par?-1:1),"YXZ"),m.par&&(r.rotation.z*=-1),Z&&(s.rotation.x*=Math.cos(Z)),_+=m.v*q*(m.mode==="grind"?.1:1)*(m.par?-1:1)}s.updateMatrixWorld(!0),o.forEach(it=>it.rotation.x=-_/.026),e.doll||(n.position.set(m.x,m.y,m.z),n.rotation.set(0,-m.h-m.yo,0)),q>0&&e.update(q,G.matrixWorld,new C(m.x,m.y,m.z)),e.doll&&(n.position.copy(e.X[0]),n.position.y-=.3),o.forEach((it,et)=>{let at=it.matrixWorld.elements;e.balls[et].set(at[12],at[13],at[14],.034)})};return{F:l,shots:v,drop:P,bump:F,thumb:J,pass:V,slip:vt,over:Et,past:ot,pole:Y,poke:K,mishap:kt,n1:g,sm:T,recut:se,reset:zt,step:q=>{if(id(q),D!==m.take){se();return}let it=n.position.clone();for(ue(q),h.step(q,n.position),e.doll&&q>0?f.lerp(n.position.clone().sub(it).divideScalar(q),Math.min(1,q*9)):f.set(Math.sin(m.th)*m.v,0,-Math.cos(m.th)*m.v),u.push({t:m.t,p:n.position.clone(),h:m.th});u.length>2&&u[1].t<m.t-.13;)u.shift();if(Xt(q),P.on){ft(q);return}let et=v[i.shot]||v.follow,at=u[0].p.clone().addScaledVector(f,.12);l.h+=Math.atan2(Math.sin(u[0].h-l.h),Math.cos(u[0].h-l.h))*(1-Math.exp(-q*2.4));let ht=m.mode==="ground"?m.c:m.mode==="air"&&m.popped?.7:0;l.low+=(ht-l.low)*(1-Math.exp(-q*7));let A=f.length(),y=Math.pow(Math.max(0,Math.sin(m.t*2.6)),3)*Math.min(1,A/3),B=1-.13*l.low,$=S([et.o[0]*B,0,et.o[2]*B],l.h),j=at.clone().add($),Z=_e(l.p.x,l.p.z);j.y=Math.max(Z,-.12)+et.o[1]-.06*l.low+y*.035+g(m.t*1.1)*.02+Math.max(0,n.position.y)*.18,j.x+=g(m.t*.8+4)*.05,j.z+=g(m.t*.7+9)*.08;let wt=F.want>0?F.post:null;if(wt&&(j.x=wt.x+.04,j.z-=.12),F.t<.55&&j.copy(l.p).addScaledVector(f,-.24),V.on){V.t+=q;let Rt=V.v.clone().normalize(),nt=-Rt.z,ut=Rt.x,Ct=l.p.x-n.position.x,At=l.p.z-n.position.z,pt=Ct*nt+At*ut,Vt=Ct*Rt.x+At*Rt.z;V.v.multiplyScalar(Math.exp(-q*(Vt>.3?1.7:.25))),f.copy(V.v);let Ot=Math.max(0,.62-Math.abs(pt))*V.side*(Math.abs(Vt)<1.6?1:0);j.set(l.p.x+V.v.x*.24+nt*Ot,j.y+.05,l.p.z+V.v.z*.24+ut*Ot)}for(let Rt of Fe){let nt=j.x-Rt.x,ut=j.z-Rt.z;if(Math.abs(ut)>3||Rt.h<.5||Rt===wt)continue;let Ct=Math.hypot(nt,ut),At=Rt.r+.26;Ct<At&&(j.x=Rt.x+nt/Ct*At,j.z=Rt.z+ut/Ct*At)}l.v.addScaledVector(j.clone().sub(l.p).multiplyScalar(46).sub(l.v.clone().sub(f).multiplyScalar(11)),q),l.p.addScaledVector(l.v,q);let dt=Z+.07;l.p.y<dt&&(l.p.y+=(dt-l.p.y)*Math.min(1,q*30),l.v.y=Math.max(l.v.y,0));for(let Rt of Fe){let nt=l.p.x-Rt.x,ut=l.p.z-Rt.z;if(Math.abs(ut)>3||Rt.h<.5)continue;let Ct=Math.hypot(nt,ut),At=Rt.r+.16;if(Ct<At){let pt=nt/Ct,Vt=ut/Ct,Ot=-(l.v.x*pt+l.v.z*Vt);l.p.x=Rt.x+pt*At,l.p.z=Rt.z+Vt*At,Ot>.9&&F.t>1&&i.trip+F.want>0&&(F.t=0,F.want=0,F.post=Rt,F.s=Math.sign(pt)||1,l.v.set(pt*Ot*.22,.5,Vt*Ot*.22),l.kick=1,$e.push("clang"))}}if(gs(l.p,.3),e.doll&&l.p.distanceTo(p.p)<.42){l.kick=1;let nt=l.p.clone().sub(p.p).normalize();p.v.addScaledVector(nt,-1.5),l.v.addScaledVector(nt,1.2)}l.kick*=Math.exp(-q*5);let xt=S(et.l,l.h);e.doll&&(xt.y*=.35);{let Rt=F.want>0||F.t<.5?F.post:null,nt=Rt?Math.hypot(Rt.x-l.p.x,Rt.z-l.p.z):9;if(V.on){let ut=V.v.clone().normalize(),Ct=(l.p.x-n.position.x)*ut.x+(l.p.z-n.position.z)*ut.z,At=T(.15,1.5,Ct),pt=n.position.clone();pt.y+=.22;let Vt=l.p.clone().addScaledVector(ut,2.2);Vt.y=l.p.y-.05;let Ot=l.a.clone().sub(l.p).setY(0),Qt=pt.clone().sub(l.p).setY(0),U=Math.atan2(Ot.x,-Ot.z),mt=Math.atan2(Qt.x,-Qt.z);if(At>0){let X=U+Math.atan2(Math.sin(mt-U),Math.cos(mt-U))*(1-Math.exp(-q*6.5*At)),tt=Math.max(.6,Qt.length());l.a.set(l.p.x+Math.sin(X)*tt,l.a.y+(pt.y-l.a.y)*Math.min(1,q*5),l.p.z-Math.cos(X)*tt)}else l.a.lerp(Vt.lerp(pt,T(-.7,-1.6,Ct)*.6),1-Math.exp(-q*7))}else l.a.lerp(at.add(xt),1-Math.exp(-q*11));Rt&&nt<2.4&&l.a.lerp(new C(Rt.x,l.p.y+.35,Rt.z),1-Math.exp(-q*(F.t<.5?9:5)))}l.roll=et.r+g(m.t*.9+2)*.035+m.lean*.12+Math.sin(m.t*47)*l.kick*.1},aim:()=>{let q=Math.exp(-((l.p.z%.8+.8)%.8*l.v.length()*4)),it=Math.min(1,l.v.length()/3),et=(Math.sin(m.t*191)+Math.sin(m.t*263+1))*.5,at=(.0016+.004*q)*it+l.kick*.03;if(i.rigid){let ht=v[i.shot];l.p.copy(n.position).add(x(ht.o)),l.a.copy(n.position).add(x(ht.l))}if(a.position.copy(l.p),a.position.y+=et*at*.6,a.up.set(Math.sin(l.roll),Math.cos(l.roll),0),P.on?a.quaternion.copy(P.box.q):a.lookAt(l.a.x+et*at,l.a.y+Math.sin(m.t*229)*at*1.4,l.a.z),F.t<1.6&&!P.on){let ht=Math.exp(-F.t*3.6),A=1-Math.exp(-F.t*45);a.rotateZ(F.s*A*ht*(.3+.22*Math.sin(F.t*31))),a.rotateY(F.s*A*ht*.16*Math.cos(F.t*23)),a.rotateX(A*ht*.3*Math.cos(F.t*19))}a.updateMatrixWorld(!0),c.position.set(a.position.x,0,a.position.z)}}}var La=52,Le=null,dn=null,Sh=0,md=-1,gd=-1,ri=new URLSearchParams(location.search).has("phone")||matchMedia("(pointer: coarse)").matches&&navigator.maxTouchPoints>0;function vd(){Le=dn=null}function xd(){if(ri){if(Le){let i=(Le.cx-Le.x)/La,t=(Le.cy-Le.y)/La;Math.abs(i)>.16&&(gt.steer=Math.sign(i)*Math.min(1,(Math.abs(i)-.16)/.84)),t<-.5&&(gt.push=!0),t>.6&&(gt.brake=!0)}if(gt.now<gd&&(gt.push=!0),dn)if(!dn.air)gt.crouch=!0;else{let i=dn.cx-dn.x,t=dn.cy-dn.y;Math.abs(i)>18&&Math.abs(i)>Math.abs(t)&&(gt.spin=Math.sign(i)),Math.abs(t)>18&&Math.abs(t)>=Math.abs(i)&&(gt.on[t>0?"down":"up"]=!0)}gt.now<md&&Sh&&(gt.spin=Sh)}}function yd(i){if(!ri)return;document.body.classList.add("phone");let t=document.createElement("div"),e=document.createElement("div"),n=[0,1].map(()=>{let o=document.createElement("i");return o.className="nub",o.hidden=!0,t.append(o),o});t.id="pad",e.id="bar",document.body.append(t,e);for(let[o,a]of i.buttons){let c=document.createElement("button");c.textContent=o,c.onclick=()=>{i.wake(),a()},e.append(c)}let s=()=>{[Le,dn].forEach((o,a)=>{if(n[a].hidden=!o,o){let c=o.cx-o.x,h=o.cy-o.y,l=Math.hypot(c,h)||1,u=Math.min(1,La/l);n[a].style.cssText=`left:${o.x}px;top:${o.y}px;--x:${c*u}px;--y:${h*u}px`}})};t.addEventListener("pointerdown",o=>{o.preventDefault(),i.wake();try{t.setPointerCapture(o.pointerId)}catch{}let a={id:o.pointerId,x:o.clientX,y:o.clientY,cx:o.clientX,cy:o.clientY,air:m.mode!=="ground"&&m.mode!=="grind",at:o.timeStamp};if(m.mode==="slam"&&m.slamT>.5){i.again();return}o.clientX<innerWidth/2?Le=Le||a:dn=dn||a,setTimeout(()=>{i.help.hidden=!0},5e3),i.read(),s()}),t.addEventListener("pointermove",o=>{let a=Le?.id===o.pointerId?Le:dn?.id===o.pointerId?dn:null;a&&(a.cx=o.clientX,a.cy=o.clientY,s())});let r=o=>{if(i.wake(),Le?.id===o.pointerId)o.timeStamp-Le.at<220&&Math.hypot(Le.cx-Le.x,Le.cy-Le.y)<12&&(gd=gt.now+.06),Le=null;else if(dn?.id===o.pointerId){let a=dn;if(dn=null,!a.air&&o.type==="pointerup"){let c=o.clientX-a.x,h=o.clientY-a.y,l=Math.hypot(c,h);l>26&&(c<-.38*l&&(gt.at.left=gt.now),c>.38*l&&(gt.at.right=gt.now),h<-.38*l&&(gt.at.up=gt.now),h>.38*l&&(gt.at.down=gt.now));let u=Le?(Le.cx-Le.x)/La:0;Math.abs(u)>.95&&(Sh=Math.sign(u),md=gt.now+.14)}}else return;i.read(),s()};t.addEventListener("pointerup",r),t.addEventListener("pointercancel",r);for(let o of["touchstart","touchmove","gesturestart","dblclick","contextmenu"])t.addEventListener(o,a=>a.preventDefault(),{passive:!1})}var Ti=i=>440*Math.pow(2,(i-69)/12),Th=["Last bus","Liffey dub","Wet granite","off"],wh=[87,74,166],Ux=[.17,.1,0],_d=[[[38,53,57,60,64],[43,53,57,59,64],[36,52,55,59,62],[45,55,58,61,64]],[[33,57,60,64],[33,57,60,64],[38,57,62,65],[40,56,59,62]],[[40,55,59,62,66],[40,55,59,62,66],[36,55,59,64,66],[38,54,57,61,64]]],Nx=[[74,0,0,72,0,69,0,0,67,0,69,0,0,0,0,0],[0,0,71,0,0,69,0,67,0,0,64,0,0,0,0,0],[0,0,0,67,0,0,71,0,74,0,0,72,0,71,0,0],[0,0,69,0,0,0,67,0,0,64,0,0,61,0,0,0]],Da=class{constructor(t,e){this.A=t;Bt(this,"tune",0);Bt(this,"step",0);Bt(this,"next",0);Bt(this,"bus");Bt(this,"lp");Bt(this,"echo");Bt(this,"send");Bt(this,"noise");Bt(this,"r",9);Bt(this,"mst");let n=()=>t.createGain();this.mst=n(),this.mst.gain.value=.5,this.lp=t.createBiquadFilter(),this.lp.type="lowpass",this.lp.frequency.value=9e3,this.bus=n(),this.send=n(),this.echo=t.createDelay(2);let s=n(),r=t.createBiquadFilter();s.gain.value=.46,r.type="bandpass",r.frequency.value=1100,r.Q.value=.4,this.send.connect(this.echo).connect(r).connect(s).connect(this.echo),r.connect(this.bus),this.bus.connect(this.lp).connect(this.mst).connect(e),this.noise=t.createBuffer(1,t.sampleRate,t.sampleRate);let o=this.noise.getChannelData(0);for(let a=0;a<o.length;a++)o[a]=this.R()*2-1;this.pick(0)}R(){return this.r=this.r*16807%2147483647,this.r/2147483647}pick(t){this.tune=t,this.step=0,this.next=0,t<3&&this.echo.delayTime.setTargetAtTime(60/wh[t]*(t===1?.75:t?1:.75),this.A.currentTime,.05)}env(t,e,n,s,r=this.bus){let o=this.A.createGain();return o.gain.setValueAtTime(1e-4,t),o.gain.linearRampToValueAtTime(e,t+n),o.gain.exponentialRampToValueAtTime(4e-4,t+n+s),o.connect(r),o}osc(t,e,n,s,r){let o=this.A.createOscillator();return o.type=t,o.frequency.setValueAtTime(e,n),o.connect(r),o.start(n),o.stop(s),o}hiss(t,e,n,s,r,o,a=this.bus){let c=this.A.createBufferSource(),h=this.A.createBiquadFilter();c.buffer=this.noise,h.type=e,h.frequency.value=n,h.Q.value=s,c.connect(h).connect(this.env(t,r,.001,o,a)),c.start(t,this.R()*.6,o+.05)}kick(t,e=1){this.osc("sine",150,t,t+.4,this.env(t,.85*e,.002,.3)).frequency.exponentialRampToValueAtTime(46,t+.09),this.hiss(t,"lowpass",1800,.5,.25*e,.015)}snare(t,e=1){this.hiss(t,"bandpass",1900,.5,.62*e,.15),this.hiss(t,"highpass",5e3,.5,.16*e,.09),this.osc("triangle",215,t,t+.15,this.env(t,.32*e,.001,.1)).frequency.exponentialRampToValueAtTime(150,t+.1)}hat(t,e=1,n=.035){this.hiss(t,"highpass",7800,.7,.24*e,n)}bass(t,e,n,s=1){let r=this.A.createBiquadFilter(),o=this.env(e,.5*s,.012,n);r.type="lowpass",r.frequency.setValueAtTime(620,e),r.frequency.exponentialRampToValueAtTime(190,e+.22),r.connect(o),this.osc("triangle",Ti(t),e,e+n+.1,r),this.osc("sine",Ti(t),e,e+n+.1,r)}keys(t,e,n,s,r=.25){let o=this.A,a=this.env(e,s,.006,n),c=o.createGain(),h=o.createGain(),l=this.osc("sine",Ti(t),e,e+n+.1,a);if(l.detune.value=(this.R()-.5)*9,c.gain.setValueAtTime(Ti(t)*1.3,e),c.gain.exponentialRampToValueAtTime(Ti(t)*.12,e+.5),h.gain.setValueAtTime(Ti(t)*.5,e),h.gain.exponentialRampToValueAtTime(1,e+.06),this.osc("sine",Ti(t),e,e+n+.1,c),this.osc("sine",Ti(t)*7,e,e+.2,h),c.connect(l.frequency),h.connect(l.frequency),r){let u=o.createGain();u.gain.value=r,a.connect(u).connect(this.send)}}pad(t,e,n,s){let r=this.A.createBiquadFilter(),o=this.A.createGain();r.type="lowpass",r.frequency.value=850,o.gain.setValueAtTime(1e-4,e),o.gain.linearRampToValueAtTime(s,e+n*.3),o.gain.linearRampToValueAtTime(1e-4,e+n*1.1),r.connect(o).connect(this.bus);for(let a of[-7,6])this.osc("sawtooth",Ti(t),e,e+n*1.12,r).detune.value=a}play(t,e){let n=this.tune,s=e%16,r=Math.floor(e/16),o=_d[n][r%4],a=60/wh[n]/4,c=Math.floor(r/4)%6,h=r%16===15&&s>=8,l=u=>u[s]!=="."&&u[s]!==void 0;if(n===0){if(r>1&&!h&&(l(r%2?"x.....x..xx.....":"x......x..x.....")&&this.kick(t),l("....x.......x...")&&this.snare(t),l(".......x.x......")&&r%2&&this.snare(t,.16),s%2===0&&this.hat(t,s%4?.8:.5,s===14&&r%4===3?.16:.035)),(s===0||s===10)&&o.slice(1).forEach((f,p)=>this.keys(f,t+p*.012,s?a*5:a*11,s?.055:.085)),r>1&&(s===0&&this.bass(o[0],t,a*6),s===7&&this.bass(o[0]+12,t,a*1.6,.7),s===10&&this.bass(o[0]+7,t,a*3,.85),s===14&&this.bass(_d[0][(r+1)%4][0]+1,t,a*1.7,.7)),c===2||c===3||c===5){let f=Nx[r%4][s];f&&this.keys(f+12,t,a*6,.07,.5)}this.R()<.22&&this.hiss(t+this.R()*a,"highpass",3e3,1,.035*this.R(),.004)}if(n===1){r>0&&!h&&(s===8&&(this.kick(t),this.snare(t,.55)),s%4===2&&this.hat(t,.9,.05),s%4===0&&s&&this.hat(t,.4),s===15&&r%4===3&&(this.snare(t,.4),this.hiss(t,"bandpass",1500,2,.35,.1,this.send))),(s===4||s===12)&&o.slice(1).forEach(p=>{this.keys(p,t,.13,.1,r%4===3?1.1:.35),this.keys(p+12,t,.09,.04,.3)});let f={0:0,3:0,6:7,8:12,11:7,14:3};s in f&&!(r%4===3&&s>8)&&this.bass(o[0]+(o[0]===40&&f[s]===3?4:f[s]),t,a*2.6,1.15),c>1&&s===2&&r%2===0&&this.keys([76,74,72,71][Math.floor(r/2)%4],t,a*7,.075,.9),c>1&&s===7&&r%2===0&&this.keys(69,t,a*7,.065,.9)}n===2&&(r>3&&!h?(l(r%4===3?"x.x.......x..x..":"x.x.......xx....")&&this.kick(t,.9),l(r%4===3?"....x..x.x....x.":"....x..x.x..x..x")&&this.snare(t,s===4||s===12?.85:.28),s%2===0&&this.hat(t,s%4?.75:.45)):s%4===0&&this.hat(t,.4),s===0&&o.slice(1).forEach(f=>this.pad(f,t,a*16,.022)),r>3&&(s===0&&this.bass(o[0],t,a*9,1.1),s===10&&this.bass(o[0]+7,t,a*4,.9)),c>0&&[0,3,6,10,13].includes(s)&&this.keys(o[1+(s+r)%4]+12,t,a*5,.055,.5))}tick(t=.22){if(this.tune>2)return;let e=this.A.currentTime,n=60/wh[this.tune]/4;for(this.next<e&&(this.next=e+.06);this.next<e+t;)this.play(this.next+(this.step%2?n*Ux[this.tune]:0),this.step),this.step++,this.next+=n}mood(t){let e=this.A.currentTime;this.lp.frequency.setTargetAtTime(t?320:9e3,e,t?.05:.25)}};var ge=null,Yi,Eh,bd,Rh,Ua,Md=0,Qr=!1,Ai=null,lr=0,Ah=(i,t,e)=>{let n=ge.createBufferSource(),s=ge.createBiquadFilter(),r=ge.createGain();return n.buffer=Ua,n.loop=!0,s.type=i,s.frequency.value=t,s.Q.value=e,r.gain.value=0,n.connect(s).connect(r).connect(Yi),n.start(),[s,r]};function hr(){if(ge){ge.state==="suspended"&&ge.resume();return}ge=new AudioContext,Yi=ge.createGain(),Yi.gain.value=.5;let i=ge.createDynamicsCompressor();Yi.connect(i).connect(ge.destination),Ua=ge.createBuffer(1,ge.sampleRate*2,ge.sampleRate);let t=Ua.getChannelData(0),e=1;for(let n=0;n<t.length;n++)e=e*16807%2147483647,t[n]=e/1073741823-1;Eh=Ah("bandpass",700,.5),bd=Ah("lowpass",160,.7),Rh=Ah("bandpass",2300,1.4),Ai=new Da(ge,i),Ai.pick(lr)}var Ch=()=>(lr=(lr+1)%Th.length,Ai&&Ai.pick(lr),Th[lr]),Sd=(i,t)=>{lr=i,Ai.pick(i),Ai.step=t},wd=()=>(Qr=!Qr,ge&&(Yi.gain.value=Qr?0:.5,Ai.mst.gain.value=Qr?0:.5),Qr),Ee=(i,t,e,n,s=0,r="bandpass")=>{if(!ge)return;let o=ge.currentTime,a=ge.createBufferSource(),c=ge.createBiquadFilter(),h=ge.createGain();if(a.buffer=Ua,c.type=r,c.frequency.value=i,c.Q.value=t,h.gain.setValueAtTime(e,o),h.gain.exponentialRampToValueAtTime(8e-4,o+n),a.connect(c).connect(h).connect(Yi),a.start(o,m.t*7.3%1.5,n+.02),s){let l=ge.createOscillator(),u=ge.createGain();l.frequency.setValueAtTime(s,o),l.frequency.exponentialRampToValueAtTime(s*.6,o+n),u.gain.setValueAtTime(e*.7,o),u.gain.exponentialRampToValueAtTime(8e-4,o+n),l.connect(u).connect(Yi),l.start(o),l.stop(o+n+.02)}},Fx=()=>{if(!ge)return;let i=2+Math.floor(m.t*7%2);for(let t=0;t<i;t++){let e=ge.currentTime+t*.19+m.t*3.7%1*.1,n=ge.createOscillator(),s=ge.createBiquadFilter(),r=ge.createGain();n.type="sawtooth",n.frequency.setValueAtTime(820,e),n.frequency.linearRampToValueAtTime(1250,e+.05),n.frequency.exponentialRampToValueAtTime(700,e+.17),s.type="bandpass",s.frequency.value=2100,s.Q.value=2.5,r.gain.setValueAtTime(1e-4,e),r.gain.linearRampToValueAtTime(.14,e+.03),r.gain.exponentialRampToValueAtTime(6e-4,e+.18),n.connect(s).connect(r).connect(Yi),n.start(e),n.stop(e+.2)}};function Ph(){let i=$e.splice(0);if(!ge)return i;Ai.tick(),Ai.mood(m.mode==="slam");let t=ge.currentTime,e=m.mode==="ground",n=m.y<-.05,s=m.v,r=(o,a)=>o.setTargetAtTime(a,t,.03);if(r(Eh[1].gain,e?Math.min(.55,s*(n?.1:.055)):0),r(Eh[0].frequency,(n?420:780)+s*90),r(bd[1].gain,e?Math.min(.7,s*.11):0),r(Rh[1].gain,m.mode==="grind"?.34+s*.03:0),r(Rh[0].frequency,m.slide?620+s*60:1700+s*180),e&&!n){let o=Math.floor((m.z+.2)/.8);o!==Md&&(Md=o,s>.4&&Ee(1500,2,.1+s*.02,.035,190))}for(let o of i)o==="pop"&&(Ee(1900,1.1,1,.07,320),Ee(500,.8,.6,.05)),o==="land"&&(Ee(900,.8,.35+m.landHit*.8,.1,130),Ee(2600,2,.3,.04)),o==="catch"&&Ee(1400,2,.4,.04,260),o==="grind"&&Ee(3e3,3,.7,.16,640),o==="slide"&&Ee(700,1,.7,.2,210),o==="trip"&&(Ee(420,.8,.9,.16,120),Ee(1300,.7,.35,.3)),o==="clang"&&(Ee(2100,9,1,.5,430),Ee(760,6,.7,.35,210),Ee(300,1,.8,.09)),o==="skid"&&(Ee(900,.7,.5,.35),Ee(1500,.6,.3,.5)),o==="thumb"&&(Ee(260,.8,.5,.14),Ee(520,.7,.25,.3)),o==="clack"&&(Ee(2600,2.2,1,.05,940),Ee(520,1,.9,.12,210)),o==="cone"&&Ee(620,1.4,.7,.1,170),o==="tock"&&Ee(800,2,.22,.05,240),o==="boing"&&Ee(180,1,.9,.22,95),o==="gull"&&Fx(),o==="push"&&Ee(1100,.6,.28,.13),o==="slam"&&(Ee(240,.7,1.2,.28,80),Ee(1500,1,.6,.12));return i}function Td({set:i,live:t,game:e,looks:n,sharp:s}){let{recut:r,reset:o,mishap:a}=e,c=document.getElementById("panel"),h=[["src","Sharpness",.3,1],["circle","Circle size",.4,.6],["angle","Lens angle",50,74],["wet","Wetness",0,1],["fog","Haze",0,4],["blur","Motion blur",0,2],["ca","Colour fringe",0,.1],["drops","Drops on lens",0,1],["shade","Contact shade",0,2],["noise","Noise",0,3],["lamp","Camera light",0,4],["expo","Exposure",.3,2],["slow","Slow motion",.1,1]];for(let[E,L,w,M]of h){let I=document.createElement("label");I.innerHTML=`<span>${L}</span><input type=range min=${w} max=${M} step=${(M-w)/100} value=${i[E]}><i>${i[E]}</i>`;let G=I.querySelector("input");G.oninput=()=>{i[E]=+G.value,E==="src"&&s?.(),I.querySelector("i").textContent=(+G.value).toFixed(2)},c.append(I)}let l=document.createElement("p");c.append(l);let u=[[-.7,4],[.95,-54],[.9,-70],[.9,-92],[.3,-143],[.4,-187],[.5,-235],[-16,-110]].map(([E,L])=>({x:E,z:L,h:0,v:4.4})),f=0,p=document.getElementById("note"),v=0,x=E=>{p.textContent=E,p.hidden=!1,clearTimeout(v),v=setTimeout(()=>{p.hidden=!0},1800)},g=()=>{let E=fa[(fa.indexOf(i.sky)+1)%fa.length];i.sky=E,i.wet=yi[E].wet;let L=h.findIndex(M=>M[0]==="wet"),w=c.children[L];w&&(w.querySelector("input").value=i.wet,w.querySelector("i").textContent=i.wet.toFixed(2)),x("Weather: "+yi[E].name)},d=document.getElementById("help"),S=new Set,T=null,_=0,D=()=>{let E=L=>S.has(L);gt.steer=(E("KeyD")?1:0)-(E("KeyA")?1:0),gt.push=E("KeyW"),gt.brake=E("KeyS"),gt.crouch=E("Space"),gt.spin=(E("KeyE")?1:0)-(E("KeyQ")?1:0);for(let L of["left","right","up","down"])gt.on[L]=E("Arrow"+L[0].toUpperCase()+L.slice(1))};return addEventListener("keydown",E=>{if(E.metaKey||E.ctrlKey||(hr(),/^(Space|Arrow)/.test(E.code)&&E.preventDefault(),E.repeat))return;S.add(E.code),D(),E.code.startsWith("Arrow")&&(gt.at[E.code.slice(5).toLowerCase()]=gt.now),(E.code==="KeyW"||E.code==="Space")&&(_||(_=1,setTimeout(()=>{_===1&&(d.hidden=!0)},6e3)));let L="follow side front wide ground".split(" ")[+E.key-1];L&&(i.shot=L,r(),t.have=!1),E.key==="p"&&(c.hidden=!c.hidden),E.key==="n"&&(i.hour=i.hour==="night"?"afternoon":"night"),E.key==="c"&&g(),E.key==="t"&&(i.tape=(i.tape+1)%3),E.key==="r"&&o(),E.key==="f"&&a(),E.key==="b"&&m.mode==="ground"&&(m.spot={x:m.x,z:m.z,h:m.h,v:4.4}),E.key==="m"&&x(wd()?"Sound off":"Sound on"),E.key==="k"&&x("Music: "+Ch()),E.key==="g"&&(i.look=(i.look+1)%n.length,x("Look: "+n[i.look])),E.key==="j"&&(m.spot={...u[f=(f+1)%u.length]},o(),t.have=!1),E.key==="Escape"&&(i.pause=!i.pause),E.key==="h"&&(_=2,d.hidden=!d.hidden)}),addEventListener("keyup",E=>{S.delete(E.code),D(),E.code.startsWith("Arrow")&&(gt.at[E.code.slice(5).toLowerCase()]=gt.now)}),addEventListener("blur",()=>{S.clear(),vd(),D()}),ri&&(d.innerHTML="Left thumb: slide to lean, up to push, down to brake<br>Right thumb: hold, then let go to pop. Slide it and let go for a trick<br>In the air, hold right and pull sideways to slide on an edge"),yd({wake:hr,again:o,read:()=>D(),help:d,buttons:[["Again",o],["Place",()=>{m.spot={...u[f=(f+1)%u.length]},o(),t.have=!1}],["Light",()=>{i.hour=i.hour==="night"?"afternoon":"night"}],["Weather",g],["Filmer",a],["Music",()=>x("Music: "+Ch())],["Speed",()=>{c.hidden=!c.hidden}]]}),{pn:c,sl:h,ms:l,readPad:()=>{let E=[...navigator.getGamepads()].find(P=>P&&P.mapping==="standard");if(!E){T&&(T=null,D());return}let L=P=>E.buttons[P]?.pressed,w=E.axes[0],M=E.axes[2],I=E.axes[3],G=T||{};D(),Math.abs(w)>.14&&(gt.steer=w),L(0)&&(gt.push=!0),L(1)&&(gt.brake=!0),(I>.55||G.down&&I>.25)&&(gt.crouch=!0),(G.down&&!gt.crouch||m.mode==="air"&&m.airT<.12)&&Math.abs(M)>.4&&(gt.at[M<0?"left":"right"]=gt.now),L(4)&&(gt.spin=-1),L(5)&&(gt.spin=1),["up","down","left","right"].forEach((P,F)=>{L(12+F)&&(gt.on[P]=!0,gt.at[P]=gt.now)}),L(3)&&!G.y&&o(),T={down:gt.crouch&&!S.has("Space"),y:L(3)}},readKeys:D,tell:x,hasPad:()=>!!T}}var zx=[[0,"M4 34 C16 30 26 24 30 10 C36 14 38 20 37 26 C48 14 46 -8 34 -30 C58 -18 70 2 66 24 C74 18 78 8 76 -4 C90 8 94 20 92 28 L118 24 L112 64 L80 62 L74 176 L38 170 L46 62 L8 70 Z"],[112,"M10 30 C22 24 28 12 24 -4 C38 4 42 14 42 22 C52 10 52 -4 46 -18 C66 -6 74 12 72 26 C96 28 108 44 106 66 C104 86 94 98 80 104 L112 170 L74 176 L52 114 L48 172 L12 170 Z M50 56 L48 88 C62 90 70 84 71 72 C72 60 64 55 50 56 Z"],[222,"M36 34 C46 26 50 14 44 -6 C56 2 60 10 60 18 C72 0 70 -22 58 -46 C84 -30 96 -4 90 24 L118 172 L80 176 L75 140 L46 140 L36 174 L0 168 Z M62 70 L52 112 L71 112 Z"],[340,"M98 34 L92 70 C78 62 60 60 52 64 C44 69 48 76 60 81 C88 92 106 106 104 134 C102 164 74 180 44 176 C28 174 12 168 2 160 L10 122 C26 136 48 142 60 137 C70 132 66 124 54 119 C28 109 10 96 12 70 C14 48 26 38 40 32 C50 26 52 12 44 -4 C60 4 66 14 66 24 C76 14 76 2 72 -10 C88 2 98 18 98 34 Z"],[452,"M8 30 C22 24 28 10 22 -12 C40 0 48 14 46 30 L42 84 L74 84 L78 30 C84 18 82 0 70 -26 C96 -10 108 10 106 32 C116 26 122 16 122 4 C134 18 136 30 130 42 L112 178 L70 172 L74 122 L40 120 L36 172 L0 176 Z"]],Ox=()=>`<svg viewBox="-14 -58 616 250" role="img" aria-label="Trash">${zx.map(([i,t],e)=>`<path transform="translate(${i} ${[6,0,-4,0,6][e]}) rotate(${[-3,-1,0,1,3][e]} 55 90)" d="${t}"/>`).join("")}</svg>`,Tn=(i,t=1)=>`<b class="${t?"on":""}">${i}</b>`,ur=(i,t,e,n=0)=>`<svg class="hand" viewBox="0 0 220 110"><rect x="2" y="2" width="216" height="106" rx="14"/><path class="mid" d="M110 10V100"/><circle cx="${i?165:55}" cy="55" r="${n?24:15}"/>${t||e?`<path class="go" d="M${i?165:55} 55 l${t*34} ${e*34} m${-t*9-e*6} ${-e*9-t*6} l${t*9+e*6} ${e*9+t*6} l${-t*9+e*6} ${-e*9+t*6}"/>`:""}</svg>`,jr=[["Push",Tn("W")+Tn("S"),"W pushes. S brakes.",ur(0,0,-1),"Left thumb. Slide up to push, down to brake."],["Lean",Tn("A")+Tn("D"),"A and D steer.",ur(0,1,0),"Left thumb. Slide sideways to steer."],["Pop",Tn("Space"),"Hold it, then let go. That is an ollie.",ur(1,0,0,1),"Right thumb. Hold, then let go. That is an ollie."],["Tricks",Tn("Space")+Tn("\u2190")+Tn("\u2192")+Tn("\u2193")+Tn("\u2191"),"Press an arrow as you let go of Space. Left kickflip, right heelflip, down shuvit, up 360 shuvit.",ur(1,-1,0),"Right thumb. Hold, slide, let go. Left kickflip, right heelflip, down shuvit, up 360 shuvit."],["Slide",Tn("Q")+Tn("E"),"In the air, hold Q or E near an edge.",ur(1,1,0),"In the air, hold the right thumb and pull sideways near an edge."],["Fall over",Tn("R"),"You will. R puts you back up.",ur(1,0,0,1),"You will. Tap to get back up."]],Bx=`#open{position:fixed;inset:0;z-index:9;display:grid;place-items:center;cursor:pointer;touch-action:manipulation;-webkit-user-select:none;user-select:none;-webkit-tap-highlight-color:transparent;background:radial-gradient(circle,#0003,#000a)}#open svg[role]{width:min(66vw,96vh,760px);overflow:visible;fill:#0000;stroke:#fff;stroke-width:5;stroke-linejoin:round}#open{transition:opacity .45s}#open svg[role]{transition:transform .45s ease-in}#open.off{opacity:0;pointer-events:none}#open.off svg[role]{transform:scale(1.12)}#open .go{position:absolute;left:0;right:0;margin:0;display:flex;gap:12px;align-items:center;justify-content:center;top:calc(50% + min(14vw,20vh,160px));font-size:16px;color:#fff}#open .go b{min-width:40px;height:40px;box-sizing:border-box;border:1.5px solid #fff;border-radius:8px;line-height:37px;text-align:center;font-size:17px;font-weight:600;animation:tapw 1.6s ease-in-out infinite}#open .go svg{width:22px;height:34px;fill:none;stroke:#fff;stroke-width:2;stroke-linecap:round;stroke-linejoin:round;animation:slide 1.6s ease-in-out infinite}#open .go.no{animation:no .3s}@keyframes tapw{0%,55%,100%{transform:none;background:#fff0;color:#fff}70%{transform:translateY(3px);background:#fff;color:#000}}@keyframes slide{0%{transform:translateY(7px);opacity:0}35%,65%{opacity:1}100%{transform:translateY(-7px);opacity:0}}@keyframes no{25%{transform:translateX(-7px)}75%{transform:translateX(7px)}}@media (prefers-reduced-motion:reduce){#open .go *{animation:none}}
#noob{position:absolute;bottom:calc(env(safe-area-inset-bottom) + 18px);left:50%;transform:translateX(-50%);font:inherit;font-size:13px;color:#fff;background:none;border:1.5px solid #fff;border-radius:99px;padding:9px 22px;min-height:40px;cursor:pointer}#noob:focus-visible,#guide button:focus-visible{outline:2px solid #fff;outline-offset:3px}
#guide{width:min(88vw,430px);text-align:center;color:#fff;background:#000c;border:1px solid #fff5;border-radius:6px;padding:26px 24px 20px;box-sizing:border-box;cursor:default}#guide h2{font-size:26px;line-height:1.1;margin:0 0 18px}#guide .k{min-height:112px;display:flex;gap:8px;align-items:center;justify-content:center}#guide b{min-width:44px;height:44px;box-sizing:border-box;padding:0 12px;line-height:42px;border:1px solid #fff;border-radius:5px;font-size:17px;font-weight:500}#guide .t{font-size:16px;line-height:1.45;min-height:70px;margin:16px 0 14px;position:static;opacity:1}#guide .n{display:flex;justify-content:space-between;align-items:center}#guide button{font:inherit;font-size:14px;color:#fff;background:none;border:1.5px solid #fff;border-radius:99px;padding:10px 18px;min-width:88px;cursor:pointer}#guide button.q{border-color:#0000;opacity:.8}.hand{width:220px;fill:none;stroke:#fff8;stroke-width:2}.hand circle{fill:#fff;stroke:none}.hand .go{stroke:#fff;stroke-width:3}`;function Ad({wake:i,reset:t,set:e}){let n=new URLSearchParams(location.search),s={open:!0,start:()=>{},noob:()=>{}};if(n.has("go"))return s.open=!1,s;let r=document.createElement("style");r.textContent=Bx,document.head.append(r);let o=document.createElement("div");o.id="open",document.body.append(o),document.getElementById("help").hidden=!0;let a=document.getElementById("bar");a&&(a.style.visibility="hidden");let c=-1,h=0,l=()=>{c=-1,o.innerHTML=Ox()+`<p class="go">${ri?'<svg viewBox="0 0 22 34"><path d="M11 32V3M3 11l8-8 8 8"/></svg>Slide up to go':"<b>W</b>to go forward"}</p><button id="noob">Noob</button>`,o.querySelector("button").onclick=d=>{d.stopPropagation(),s.noob()}};s.start=()=>{s.open&&(s.open=!1,cancelAnimationFrame(h),i(),e.pause=!1,o.classList.add("off"),setTimeout(()=>o.remove(),500),a&&(a.style.visibility=""),removeEventListener("keydown",v,!0),m.mode!=="ground"&&t())};let u=()=>{if(!s.open)return;s.start();let d=S=>dispatchEvent(new KeyboardEvent(S,{code:"KeyW",key:"w"}));d("keydown"),setTimeout(()=>d("keyup"),450)},f=()=>{let d=o.querySelector(".go");d&&(d.classList.remove("no"),d.offsetWidth,d.classList.add("no"))},p=d=>{c=d;let[S,T,_,D,R]=jr[d];o.innerHTML=`<div id="guide"><h2>${S}</h2><div class="k">${ri?D:T}</div><p class="t">${ri?R:_}</p><div class="n"><button class="q">${d?"Back":"Close"}</button><span>${d+1} / ${jr.length}</span><button>${d<jr.length-1?"Next":"Skate"}</button></div></div>`;let[E,L]=o.querySelectorAll("button");E.onclick=w=>{w.stopPropagation(),d?p(d-1):l()},L.onclick=w=>{w.stopPropagation(),d<jr.length-1?p(d+1):u()},L.focus({preventScroll:!0})};s.noob=()=>{i(),p(0)};let v=d=>{if(d.metaKey||d.ctrlKey||d.altKey||/^(Tab|Shift|Meta|Control|Alt)/.test(d.key))return;let S=document.activeElement,T=d.key==="Enter"||d.code==="Space";if(c<0&&S?.id==="noob"&&T){d.stopImmediatePropagation();return}if(c<0&&d.code==="KeyW"){s.start();return}if(d.preventDefault(),d.stopImmediatePropagation(),!d.repeat){if(c<0){d.key==="ArrowUp"?u():f();return}d.key==="Escape"?l():d.key==="ArrowLeft"||d.key==="Backspace"?c?p(c-1):l():T&&S?.closest("#guide")?S.click():c<jr.length-1?p(c+1):u()}};addEventListener("keydown",v,!0);let x=-1;o.addEventListener("pointerdown",d=>{x=c<0&&!d.target.closest("button")?d.clientY:-1}),o.addEventListener("pointermove",d=>{x>=0&&x-d.clientY>18&&(x=-1,u())}),o.style.touchAction="none",o.addEventListener("click",()=>{c<0&&u()});let g=()=>{h=requestAnimationFrame(g);for(let d of navigator.getGamepads?.()||[])if(d&&c<0&&d.buttons.some(S=>S.pressed)){u();return}};return g(),l(),s}var fr=new URLSearchParams(location.search),Lh=fr.has("test"),jt={src:.34,wet:.62,fog:1,blur:1,ca:.055,drops:.35,trip:Lh?0:1,noise:1.15,expo:1,hour:"afternoon",sky:"wet",lamp:1,rigid:0,circle:.565,angle:68,tape:1,look:0,mirror:.5,shot:"follow",slow:1,pause:!1};for(let[i,t]of fr)i in jt&&(jt[i]=isNaN(+t)?t:+t);var kx=1440,Ed=720,Rd=540,Id=new URL(import.meta.url).search,Cd=async i=>{let t=await fetch(i+Id);if(!t.ok)throw Error(i+" is missing ("+t.status+")");return t.arrayBuffer()},Pd=()=>new Promise(i=>setTimeout(i,0));async function Vx(){let i=document.getElementById("say"),t=Q=>{window.stage=Q},e=document.getElementById("c");t("graphics");let n=new Yo({canvas:e,antialias:!1,alpha:!1,depth:!1,stencil:!1,powerPreference:"high-performance"}),s=n.getContext();e.addEventListener("webglcontextlost",Q=>{Q.preventDefault(),window.stopped?.("the phone took the graphics away")}),n.outputColorSpace=Vi,n.toneMapping=ei,n.setPixelRatio(1),n.setSize(Ed,Rd,!1),n.autoClear=!0,n.info.autoReset=!1,t("files");let[r,o,a,c,h]=await Promise.all([Cd("street-lite.bin"),Cd("skater-lite.bin"),Ih("skin.webp"),Ih("sun-winter.png","none"),Ih("sun-summer.png","none")]);t("street");let l=new js,u=new Ks,f=new Ie(new ye().setAttribute("position",new ne([-1,-1,0,3,-1,0,-1,3,0],3)));f.frustumCulled=!1,l.add(f);let p=(Q,_t,Lt={},Zt={})=>new na({glslVersion:Uo,vertexShader:"precision highp float;"+Q,fragmentShader:_t,uniforms:Lt,...Zt}),v=(Q,_t)=>p(rf,Q,_t,{depthTest:!1,depthWrite:!1}),x=(Q,_t,Lt=0)=>{f.material=Q,n.setRenderTarget(_t,Lt),n.render(l,u)},g=(Q,_t,Lt={})=>new Mn(Q,_t,{depthBuffer:!1,type:_n,format:hn,colorSpace:Hn,minFilter:ke,magFilter:ke,generateMipmaps:!1,...Lt}),d={generateMipmaps:!0,minFilter:jn},S=new Oo(512,512,16,{depthBuffer:!1});Object.assign(S.texture,{type:_n,format:hn,minFilter:ke,magFilter:ke,wrapS:Oi,wrapT:Oi,generateMipmaps:!1,anisotropy:4});for(let Q=0;Q<16;Q++){Q===15&&(S.texture.generateMipmaps=!0,S.texture.minFilter=jn);let _t=v(af(Q),{});x(_t,S,Q),_t.dispose(),Q%4===3&&await Pd()}n.setRenderTarget(null);{let Q=n.properties.get(S.texture);s.activeTexture(s.TEXTURE0),s.bindTexture(s.TEXTURE_2D_ARRAY,Q.__webglTexture),s.generateMipmap(s.TEXTURE_2D_ARRAY),s.texParameteri(s.TEXTURE_2D_ARRAY,s.TEXTURE_MIN_FILTER,s.LINEAR_MIPMAP_LINEAR);let _t=s.getExtension("EXT_texture_filter_anisotropic");_t&&s.texParameterf(s.TEXTURE_2D_ARRAY,_t.TEXTURE_MAX_ANISOTROPY_EXT,4),s.bindTexture(s.TEXTURE_2D_ARRAY,null),n.state.reset()}let T=g(256,128,{...d,wrapS:Oi}),_=g(1024,512,{wrapS:Oi}),D=g(6,1),R=(Q,_t={})=>{let Lt=new un(Q);return Object.assign(Lt,{flipY:!1,colorSpace:Hn,generateMipmaps:!1,minFilter:ke,needsUpdate:!0,..._t}),Lt},E=R(c),L=R(h),w=R(a,{...d,anisotropy:4,flipY:!0}),M=(()=>{let Q=document.createElement("canvas");return Q.width=Q.height=1024,Q.getContext("2d").drawImage(rd(),0,0,1024,1024),R(Q,d)})(),I=Nf(new Uint8Array(r)),G=new DataView(I.buffer,I.byteOffset),P=G.getUint32(0,!0),F=JSON.parse(new TextDecoder().decode(I.subarray(4,4+P))),J=I.byteOffset+4+P,V=I.buffer,[st,W,rt,vt]=F.vol,Et=new Dr(new Uint8Array(V,J+st,W*rt*vt*4),W,rt,vt);Object.assign(Et,{format:hn,type:_n,minFilter:ke,magFilter:ke,unpackAlignment:1,needsUpdate:!0});let Ft=new Mn(512,512,{depthBuffer:!0,minFilter:nn,magFilter:nn});Ft.depthTexture=new Qs(512,512,mi),Ft.depthTexture.compareFunction=oa,Ft.depthTexture.minFilter=Ft.depthTexture.magFilter=ke;let ft=Q=>({value:Q}),K=new C,Y={cam:ft(new C),S:ft(K),SUN:ft(new C),amb:ft(Array.from({length:6},()=>new C)),night:ft(0),snow:ft(0),mood:ft(0),fogk:ft(1),cl:ft(0),key:ft(new me),area:ft(new me(...F.area)),shade:ft(E),env:ft(T.texture),near:ft(Ft.depthTexture),mn:ft(new ee),vol:ft(Et),tiles:ft(S.texture),time:ft(0),f:ft(400),wet:ft(0)},ot=(Q,_t,Lt={},Zt={})=>p(Q,_t,{...Y,...Lt},{side:Pn,...Zt}),lt="",Tt=la.afternoon,kt=v(cf,{S:Y.S,night:Y.night,mood:Y.mood,res:ft(new Pt),street:ft(0)}),Xt=v(lf,{env:Y.env}),se=()=>{let Q=jt.hour+jt.sky;if(Q===lt)return;lt=Q;let _t=yi[jt.sky]||yi.wet;Tt=Ff(jt.hour,jt.sky),K.copy(Tt.sun),Y.SUN.value.set(Tt.light[0],Tt.light[1],Tt.light[2]),Y.night.value=Tt.light[3],Y.snow.value=_t.snow,Y.mood.value=_t.mood,Y.shade.value=_t.mood===2?L:E,A.visible=!!_t.leaf,y.visible=!!_t.snow;for(let[Zt,le]of[[T,1],[_,0]])kt.uniforms.res.value.set(Zt.width,Zt.height),kt.uniforms.street.value=le,x(kt,Zt);x(Xt,D);let Lt=new Uint8Array(24);n.readRenderTargetPixels(D,0,0,6,1,Lt),Y.amb.value.forEach((Zt,le)=>Zt.set((Lt[le*4]/255)**2*4,(Lt[le*4+1]/255)**2*4,(Lt[le*4+2]/255)**2*4)),n.setRenderTarget(null)},zt=new js;zt.matrixWorldAutoUpdate=!0;let ue=ot(ca,Zl),O=ot(ca,uf),rn=ot(ca,ff),q=ot(df,pf,{names:ft(M)}),it=[ue,O,rn,q],et=new Map;for(let Q of F.cells){let _t=Q.m===3?24:16,Lt=Q.n,Zt=new DataView(V,J+Q.at,Lt*_t),le=new Int16Array(Lt*4),qt=new Int8Array(Lt*4),Ht=new Uint8Array(Lt*4),oe=new Uint8Array(Lt*4),Oe=Q.m===3?new Uint16Array(Lt*4):null;for(let Be=0;Be<Lt;Be++){let Ri=Be*_t;for(let He=0;He<3;He++)le[Be*4+He]=Zt.getInt16(Ri+He*2,!0),qt[Be*4+He]=Zt.getInt8(Ri+8+He);for(let He=0;He<4;He++)Ht[Be*4+He]=Zt.getUint8(Ri+12+He);if(oe[Be*4]=Zt.getUint8(Ri+6),oe[Be*4+1]=Zt.getUint8(Ri+7),Oe)for(let He=0;He<3;He++)Oe[Be*4+He]=Zt.getUint16(Ri+16+He*2,!0)}let Ue=new ye,be=(Be,Ri,He)=>{let Ld=new hs(Ri,4);Ue.setAttribute(Be,new ki(Ld,He,0,!0))};be("position",le,3),be("normal",qt,3),be("color",Ht,4),be("kind",oe,2),Oe&&be("rp",Oe,3),Ue.setIndex(new Ce(Q.b?new Uint32Array(V.slice(J+Q.ix,J+Q.ix+Q.i*4)):new Uint16Array(V.slice(J+Q.ix,J+Q.ix+Q.i*2)),1)),Ue.boundingSphere=new ni(new C,Math.hypot(...[0,1,2].map(Be=>(Q.hi[Be]-Q.lo[Be])/2))/Q.s);let Qe=new Ie(Ue,it[Q.m]);Qe.position.fromArray(Q.o),Qe.scale.setScalar(Q.s),Qe.updateMatrixWorld(),Qe.matrixAutoUpdate=!1,zt.add(Qe);let Ji=et.get(Q.key);Ji||et.set(Q.key,Ji={box:new Wn(new C(...Q.lo),new C(...Q.hi)),m:[null,null]}),Ji.m[Q.lod]=Qe}await Pd();let at=Q=>{for(let _t of et.values()){let Lt=_t.box.distanceToPoint(Te.position)<Q,Zt=Lt?_t.m[0]:_t.m[1];for(let le of _t.m)le&&(le.visible=le===Zt)}};{let Q=p(hf.replace("uniform mat4 modelMatrix","in mat4 instanceMatrix; uniform mat4 modelMatrix"),Zl,Y,{side:Pn});F.trees.forEach(([_t,Lt,Zt,le],qt)=>{let Ht=new ye,oe=new hs(new Float32Array(V,J+_t,Lt*6),6);Ht.setAttribute("position",new ki(oe,3,0)),Ht.setAttribute("normal",new ki(oe,3,3)),Ht.setIndex(new Ce(new Uint16Array(V,J+Zt,le),1));let Oe=F.place.filter(be=>be[0]===qt),Ue=new $o(Ht,Q,Oe.length);Oe.forEach((be,Qe)=>Ue.setMatrixAt(Qe,new ee().compose(new C(be[1],be[2],be[3]),new Ae().setFromEuler(new mn(0,be[4],0)),new C(be[5],be[6],be[7])))),Ue.frustumCulled=!1,zt.add(Ue)})}let ht=new Fr(new ye().setAttribute("position",new Ce(new Float32Array(V,J+F.pts[0],F.pts[1]*3),3)),ot(Mf,bf));ht.frustumCulled=!1,zt.add(ht);let A=new Ie(ad(150,.52),ot(yf,_f,{leaf:ft(R(cd(512),{...d,premultiplyAlpha:!1}))}));A.frustumCulled=!1,zt.add(A);let y=(()=>{let Q=new Float32Array(7200),_t=5;for(let Zt=0;Zt<Q.length;Zt++)Q[Zt]=(_t=_t*16807%2147483647)/2147483647;let Lt=new Fr(new ye().setAttribute("position",new Ce(Q,3)),ot(Sf,wf,{},{transparent:!0,depthWrite:!1,blending:Ul,blendSrc:Cr,blendDst:Pr,blendSrcAlpha:Nl,blendDstAlpha:Fl}));return Lt.frustumCulled=!1,Lt.renderOrder=5,zt.add(Lt),Lt})(),B=g(8,8,{...d,depthBuffer:!0}),$=g(8,8,{...d,depthBuffer:!0,samples:fr.has("msaa")?+fr.get("msaa"):4}),j=Array.from({length:8},()=>new me),Z={mir:ft(B.texture),mv:ft(new ee),mh:ft(0),balls:ft(j)},wt=$f(),dt=[wt.pave,wt.tar].map((Q,_t)=>{let Lt=new Ie(Q,ot(mf,gf,{...Z,tar:ft(_t)}));return Lt.frustumCulled=!1,zt.add(Lt),Lt}),xt=new Ie(new fs(390,32,16),ot(Af,Tf,{dome:ft(_.texture)},{depthWrite:!1}));xt.renderOrder=-1,xt.frustumCulled=!1,zt.add(xt),od();let Rt=Q=>{if(Q.attributes.kind)return Q;let _t=Q.attributes.position.count,Lt=Q.attributes.vc.array,Zt=new Uint8Array(_t*4),le=new Uint8Array(_t*4);for(let qt=0;qt<_t;qt++){let Ht=sd(13,Lt[qt*2],0,0);for(let oe=0;oe<3;oe++)Zt[qt*4+oe]=Math.sqrt(Ht[oe+1])*255;Zt[qt*4+3]=255,le[qt*4]=Ht[0],le[qt*4+1]=Ht[4]*255}return Q.setAttribute("color",new Ce(Zt,4,!0)),Q.setAttribute("kind",new Ce(le,4,!0)),Q},nt=new Aa((Q,_t)=>{let Lt=new Ie(Rt(Q),ue);return(_t||zt).add(Lt),Lt},zt);t("skater");let ut=new Uint32Array(o,0,2)[0],Ct=new Uint32Array(o,0,2)[1],At=new Pa(new Float32Array(o,8,63)),pt=new ye,Vt=40;{let Q=(Ht,oe,Oe,Ue,be,Qe)=>pt.setAttribute(Ht,new ki(new hs(oe,be),Ue,Oe,Qe)),_t=o.slice(260,260+ut*Vt),Lt=new Int16Array(_t),Zt=new Int8Array(_t),le=new Uint8Array(_t);Q("position",Lt,0,3,20,!0),Q("p2",Lt,4,3,20,!0),Q("rp",Lt,8,3,20,!0),Q("normal",Zt,24,3,40,!0),Q("n2",Zt,28,3,40,!0),Q("bi",le,32,4,40,!1),Q("wt",le,36,4,40,!0);let qt=new Uint8Array(ut*4);for(let Ht=0;Ht<ut;Ht++)qt[Ht*4]=le[Ht*Vt+27],qt[Ht*4+1]=le[Ht*Vt+31];pt.setAttribute("vc",new ki(new hs(qt,4),2,0,!0)),pt.setIndex(new Ce(new Uint16Array(o.slice(260+ut*Vt,260+ut*Vt+Ct*2)),1))}let Ot={rows:ft(At.rows),mk:ft(new C)},Qt=new Ie(pt,ot($l,vf,{...Ot,skin:ft(w)}));Qt.frustumCulled=!1,zt.add(Qt);let U=ot($l,Kl,Ot),mt=ot(Jl,Kl),X=new qe,tt=new qe,St=new qe,yt=new qe;zt.add(tt),tt.add(yt),yt.add(St),yt.position.y=-.075;let Yt=Bf(),we=ot(Jl,xf),De=[],ce=(Q,_t)=>{let Lt=new Ie(Q,we);return Lt.frustumCulled=!1,_t.add(Lt),De.push(Lt),Lt};ce(Yt.deck,St);let gn=Yt.at.map(Q=>{let _t=ce(Yt.wheel,yt);return _t.position.set(Q[0],Q[1],Q[2]),_t}),Te=new en(100,1,.04,900),Ye=new en(100,1,.04,900),zn=new Nr(-2.6,2.6,2.6,-2.6,.5,60),$n=new js,On={have:!1},Ms=pd({set:jt,live:On,body:At,rig:X,boardG:tt,deckG:St,wheels:gn,cam:Te,dome:xt,things:nt}),{F:dr,shots:bs,drop:pr,bump:Ss,thumb:Zi,n1:to,sm:ws,reset:mr,step:gr,aim:b}=Ms,N=()=>ft(new me),k={cam:Y.cam,night:Y.night,time:Y.time,scn:ft($.texture),lens:N(),fx:N(),th:N(),thc:N(),g0:N(),g1:N(),g2:N(),g3:N(),sa:N(),res:ft(new Pt(Ed,Rd)),tanS:ft(new Pt),inv:ft(new ee),prev:ft(new ee),expo:ft(1),noise:ft(1),mode:ft(1)},H=v(Ef,k),z=()=>{let Q=jt.circle,_t=jt.angle*Math.PI/180,Lt=-.006,Zt=.004;k.lens.value.set(Q,_t,Lt,Zt);let le=Math.tan(_t),qt=(.5+Math.abs(Lt))/Q,Ht=(.375+.75*Math.abs(Zt))/Q,oe=le*Math.min(1,qt)*1.03,Oe=Math.min(1,Ht)*_t,Ue=Math.max(Math.tan(Oe),le*Math.min(1,Ht))*1.03;k.tanS.value.set(oe,Ue);let be=Q*kx/_t,Qe=Math.round(2*oe*be*jt.src),Ji=Math.round(2*Ue*be*jt.src);Y.f.value=be*jt.src,($.width!==Qe||$.height!==Ji)&&($.setSize(Qe,Ji),B.setSize(Math.max(64,Math.round(Qe*jt.mirror)),Math.max(48,Math.round(Ji*jt.mirror))));for(let Be of[Te,Ye])Be.near=pr.on?.014:.04,Be.fov=2*Math.atan(Ue)*180/Math.PI,Be.aspect=oe/Ue,Be.updateProjectionMatrix()},ct=()=>{let Q=X.position,_t=K.clone();if(Y.night.value>.5){let Ht=Math.min(15,Math.max(-3,Math.round((2-Q.z)/18))),oe=new C(-2.02,8.1,2-18*Ht);Y.key.value.set(oe.x,oe.y,oe.z,1-Math.min(1,Math.max(0,(Math.abs(Q.z-oe.z)-7.6)/1.2))),_t.copy(oe).sub(new C(Q.x,.4,Q.z)).normalize()}let Lt=new C(Q.x,.9,Q.z);zn.position.copy(Lt).addScaledVector(_t,30),zn.up.set(0,1,0),zn.lookAt(Lt),zn.updateMatrixWorld(!0),Y.mn.value.multiplyMatrices(zn.projectionMatrix,zn.matrixWorldInverse.copy(zn.matrixWorld).invert());let Zt=tt.parent,le=Qt.material,qt=Y.near.value;Y.near.value=null,$n.add(tt,Qt),Qt.material=U;for(let Ht of De)Ht.material=mt;n.setRenderTarget(Ft),n.render($n,zn),Qt.material=le;for(let Ht of De)Ht.material=we;Zt.add(tt,Qt),Y.near.value=qt},bt=new ee,Dt=new ee,Ut=0,Gt=(Q=1/60)=>{Ut++,n.info.reset(),se(),z(),b(),X.updateMatrixWorld(!0);let _t=Y.night.value;Y.wet.value=jt.wet,Y.fogk.value=jt.fog*Tt.fog,Y.cl.value=jt.lamp*1.5,Y.cam.value.copy(Te.position),Y.time.value=m.t%1e3;{let qt=ha[ua[jt.look]][jt.hour]||ha[ua[0]].afternoon;[k.g0,k.g1,k.g2,k.g3].forEach((be,Qe)=>be.value.fromArray(qt,Qe*4));let Ht=K.clone().transformDirection(Te.matrixWorldInverse.copy(Te.matrixWorld).invert()),oe=Math.acos(Math.max(-1,Math.min(1,-Ht.z))),Oe=k.lens.value,Ue=oe/Oe.y*Oe.x/Math.max(1e-4,Math.hypot(Ht.x,Ht.y));k.sa.value.set(.5+Oe.z+Ht.x*Ue,.5+Oe.w-Ht.y*Ue*4/3,oe<Oe.y*1.02&&_t<.5&&Y.mood.value!==1?1:0,0)}k.expo.value=jt.expo*Tt.expo*(1+to(m.t*.5)*.03),k.noise.value=jt.noise*Tt.noise*(1+(pr.on||Ss.t<1?dr.kick*2.5:0)),k.mode.value=jt.tape;for(let qt=0;qt<8;qt++)j[qt].copy(At.balls[qt]);{let qt=oe=>1-ws(34,98,oe),Ht=At.bend;Ot.mk.value.set(qt(Ht.x),qt(Ht.y),qt((Ht.x+Ht.y)/2))}k.inv.value.copy(Te.matrixWorld);let Lt=new ee().set(1/k.tanS.value.x,0,0,0,0,1/k.tanS.value.y,0,0,0,0,1,0,0,0,-1,0);bt.multiplyMatrices(Lt,Te.matrixWorld.clone().invert());let Zt=!On.have;Zt&&(Dt.copy(bt),On.have=!0),k.prev.value.copy(Dt),Dt.copy(bt),k.fx.value.set(jt.blur*Math.min(1.4,1/60/Math.max(Q,.004))*.8,jt.ca,Y.mood.value===2||!jt.wet?0:jt.drops,0);{let qt=Zi.t,Ht=ws(0,.28,qt)*(1-ws(1.35,1.75,qt)),oe=Math.sin(qt*9)*.02+Math.sin(qt*23)*.006;k.th.value.set(Zi.s*(.5-.3*Ht+oe),.44-.2*Ht+oe*.6,Ht,qt<1.5?ws(.2,.6,qt):Math.max(0,1-(qt-1.5)/5)),_t>.5?k.thc.value.set(.06,.031,.02,Zi.s):k.thc.value.set(.175,.092,.072,Zi.s)}ct();let le=Math.min(0,_e(X.position.x,X.position.z));if(Z.mh.value+=(le-Z.mh.value)*(Zt?1:Math.min(1,Q*14)),jt.wet>.05){let qt=Te.matrixWorld.elements,Ht=new C(-qt[8],-qt[9],-qt[10]);Ye.position.set(Te.position.x,2*Z.mh.value-Te.position.y,Te.position.z),Ye.up.set(qt[4],-qt[5],qt[6]),Ye.lookAt(Ye.position.x+Ht.x,Ye.position.y-Ht.y,Ye.position.z+Ht.z),Ye.updateMatrixWorld(!0),Ye.matrixWorldInverse.copy(Ye.matrixWorld).invert(),Z.mv.value.multiplyMatrices(Ye.projectionMatrix,Ye.matrixWorldInverse),at(14);for(let be of dt)be.visible=!1;let oe=y.visible;y.visible=!1;let Oe=Y.f.value;Y.f.value*=jt.mirror;let Ue=Z.mir.value;Z.mir.value=null,Y.cam.value.copy(Ye.position),n.setRenderTarget(B),n.render(zt,Ye),Y.cam.value.copy(Te.position),Z.mir.value=Ue,Y.f.value=Oe,y.visible=oe;for(let be of dt)be.visible=!0}at(42),n.setRenderTarget($),n.render(zt,Te),x(H,null)};mr(),z(),t("first picture"),Gt();{let Q=s.getError();Q&&console.warn("gl error",Q)}let Wt=window.X={lite:!0,things:nt,sun:K,u:Y,lu:k,scene:zt,ground:dt,sound:Ph,wake:hr,cue:Sd,events:$e,...Ms,set:jt,S:m,F:dr,R:n,cam:Te,render:Gt,input:gt,body:At,boardG:tt,aim:Q=>{bs.film=Q,jt.shot="film"},fresh:()=>{On.have=!1},wait:async()=>{let Q=new Uint8Array(4);s.readPixels(0,0,1,1,s.RGBA,s.UNSIGNED_BYTE,Q)},size:()=>[$.width,$.height],count:()=>n.info.render.triangles,go(Q,_t){jt.shot=Q,m.spot={x:Math.abs(_t+4)<30?-.7:.1,z:_t+5.5,h:0,v:4.4},m.t=3,m.coast=!0,mr();let Lt=0;for(;m.z>_t&&Lt++<2e3;)gr(1/120);On.have=!1,b(),Gt();for(let Zt=0;Zt<2;Zt++)gr(1/60),Gt();m.coast=!1}},It=[[.5,.5],[.42,.5],[.36,.5],[.31,.45],[.27,.4],[.23,.35],[.19,.3]],$t=2,re=[],fe=0,ze=-1,te=!1,Nt=0,on={on:!Lh&&!fr.has("src")},ie=Q=>{$t=Math.max(0,Math.min(It.length-1,Q)),[jt.src,jt.mirror]=It[$t],re=[]};on.on&&ie(fr.has("low")||window.wasKilled?6:2);let vn=Q=>{if(!on.on||Q>250){re=[];return}if(re.push(Q),re.length<50)return;let _t=re.slice(8).sort((Zt,le)=>Zt-le)[21],Lt=te?33.4:16.7;re=[],_t>Lt*1.15?(fe=0,$t<It.length-1?(ze=$t,ie($t+(_t>Lt*1.7?2:1))):!te&&_t>21&&(te=!0,ze=-1,ie(3))):++fe>12&&$t&&$t-1!==ze?(fe=0,ie($t-1)):fe>80&&(fe=0,ze=-1)};Wt.auto=on;let{pn:Ei,ms:an,readPad:$i,readKeys:Me,hasPad:An}=Td({set:jt,live:On,game:Ms,looks:ua,sharp:()=>{on.on=!1}});if(window.ready?.(),i.hidden=!0,Lh){Wt.ready=!0;return}let Jn=performance.now(),Ke=16.7,Bn=m.take,En=0,vr=Ad({set:jt,wake:hr,reset:mr});Wt.start=vr;let Dh=Q=>{if(requestAnimationFrame(Dh),document.hidden||te&&(Nt^=1))return;vn(Q-Jn);let _t=Math.min(.05,(Q-Jn)/1e3);if(Ke+=(Q-Jn-Ke)*.05,Jn=Q,!jt.pause){for(vr.open||($i(),ri&&(An()||Me(),xd())),En+=_t*jt.slow;En>=1/120;)gr(1/120),En-=1/120;Bn!==m.take&&(On.have=!1,Bn=m.take),Ph()}Gt(_t),Ei.hidden||(an.textContent=`light version, ${Ke.toFixed(1)} ms${on.on?", auto step "+($t+1)+" of "+It.length:""}${te?", steady 30":""}, ${$.width} x ${$.height}, ${Math.round(n.info.render.triangles/1e3)}k triangles, ${(m.v*3.6).toFixed(0)} km/h`)};requestAnimationFrame(Dh),Wt.ready=!0}function Ih(i,t){return new Promise((e,n)=>{let s=new Image;s.onload=()=>e(s),s.onerror=()=>n(Error(i+" is missing")),s.src=i+Id})}Vx().catch(i=>{console.error(i),window.stopped?.(i.message||String(i))});export{jt as set};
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
